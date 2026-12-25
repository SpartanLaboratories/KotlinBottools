package com.spartanlabs.testing.gating.bottools.setting

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.id.SettingKey
import com.spartanlabs.bottools.setting.Setting
import com.spartanlabs.bottools.setting.read
import com.spartanlabs.bottools.setting.readFormatted
import com.spartanlabs.bottools.setting.write
import com.spartanlabs.bottools.setting.writeParsed
import com.spartanlabs.bottools.storage.InMemoryStorage
import com.spartanlabs.bottools.storage.StorageException
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.testing.support.bottools.setting.LoosePercentCodec
import com.spartanlabs.testing.support.bottools.text.AnyTextCodec
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertIs
import kotlinx.coroutines.test.runTest
//endregion

/**
 * Gating tests - the smoke cases of the typed settings over [InMemoryStorage]: a setting is read, written, shown and
 * changed by typed text; a value that the codec cannot read back is refused by a thrown [IllegalArgumentException]; and
 * a miss, a stored text that does not decode and a typed text that no store takes are each reported as a failure. The
 * component tests hold the rest of their behaviour.
 */
class SettingGatingTest {

    @Test
    fun `a setting is read, written, shown and changed by typed text`() = runTest {
        val storage = InMemoryStorage()
        val guild = GuildId(1)
        val setting = Setting(SettingKey("reactionroles.default_role"), TextCodecs.roleId, RoleId(1))

        assertEquals(Result.success(RoleId(1)), storage.read(guild, setting))
        assertEquals(Result.success(Unit), storage.write(guild, setting, RoleId(2)))
        assertEquals(Result.success(RoleId(2)), storage.read(guild, setting))
        assertEquals(Result.success("2"), storage.readFormatted(guild, setting))
        assertEquals(Result.success("3"), storage.writeParsed(guild, setting, "<@&3>"))
        assertEquals(Result.success(RoleId(3)), storage.read(guild, setting))
    }

    @Test
    fun `what cannot be stored or read is refused or reported`() = runTest {
        val storage = InMemoryStorage()
        val guild = GuildId(1)
        val key = SettingKey("sample")

        assertIs<StorageException.NotFound>(storage.read(guild, Setting(key, TextCodecs.roleId)).exceptionOrNull())
        assertFailsWith<IllegalArgumentException> { storage.write(guild, Setting(key, LoosePercentCodec), 101) }
        assertIs<ValueFormatException>(
            storage.writeParsed(guild, Setting(key, AnyTextCodec), "\u0000").exceptionOrNull(),
        )
        storage.set(guild, key, "text").getOrThrow()
        assertIs<StorageException.Corrupt>(
            storage.read(guild, Setting(key, TextCodecs.roleId, RoleId(1))).exceptionOrNull(),
        )
    }
}
