package com.spartanlabs.testing.deterministic.bottools.setting

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.SettingKey
import com.spartanlabs.bottools.setting.Setting
import com.spartanlabs.bottools.setting.read
import com.spartanlabs.bottools.setting.write
import com.spartanlabs.bottools.setting.writeParsed
import com.spartanlabs.bottools.storage.InMemoryStorage
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.testing.support.bottools.setting.LoosePercentCodec
import com.spartanlabs.testing.support.bottools.text.AnyTextCodec
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlinx.coroutines.test.runTest
//endregion

/**
 * Deterministic tests - the exact texts of the typed settings: how a setting prints, and the message of a miss, of a
 * refused value, of a stored text that does not decode and of typed text that no store takes.
 */
class SettingTextsDeterministicTest {

    private val guild = GuildId(1)
    private val key = SettingKey("reactionroles.default_role")

    @Test
    fun `a setting prints its key and nothing else`() {
        val shown = "Setting(reactionroles.default_role)"

        assertEquals(shown, Setting(key, TextCodecs.text(9)).toString())
        assertEquals(shown, Setting(key, TextCodecs.text(9), "default").toString())
    }

    @Test
    fun `a refused value names what the codec holds`() = runTest {
        val message = "The value cannot be held by this codec: expected a percentage from 0 to 100"
        val made = assertFailsWith<IllegalArgumentException> { Setting(key, LoosePercentCodec, 101) }
        val written = assertFailsWith<IllegalArgumentException> {
            InMemoryStorage().write(guild, Setting(key, LoosePercentCodec), 101)
        }

        assertEquals(message, made.message)
        assertEquals(message, written.message)
    }

    @Test
    fun `a stored text that does not decode names the setting`() = runTest {
        val storage = InMemoryStorage()
        storage.set(guild, key, "text").getOrThrow()

        assertEquals(
            "The stored data cannot be read: the value of the setting reactionroles.default_role",
            storage.read(guild, Setting(key, TextCodecs.roleId)).exceptionOrNull()?.message,
        )
    }

    @Test
    fun `typed text that no store takes names both rules`() = runTest {
        assertEquals(
            "The text is not valid: expected any text, with no U+0000 and no unpaired surrogate",
            InMemoryStorage().writeParsed(guild, Setting(key, AnyTextCodec), "\u0000").exceptionOrNull()?.message,
        )
    }

    @Test
    fun `a miss names the guild settings`() = runTest {
        val message = "Nothing is stored under this key in core.guild_settings"
        val setting = Setting(key, TextCodecs.roleId)

        assertEquals(message, setting.defaultValue().exceptionOrNull()?.message)
        assertEquals(message, InMemoryStorage().read(guild, setting).exceptionOrNull()?.message)
    }
}
