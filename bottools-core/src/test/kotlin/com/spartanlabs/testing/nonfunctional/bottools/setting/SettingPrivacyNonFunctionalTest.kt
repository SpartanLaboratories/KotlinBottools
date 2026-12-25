package com.spartanlabs.testing.nonfunctional.bottools.setting

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.SettingKey
import com.spartanlabs.bottools.setting.Setting
import com.spartanlabs.bottools.setting.read
import com.spartanlabs.bottools.setting.readFormatted
import com.spartanlabs.bottools.setting.write
import com.spartanlabs.bottools.setting.writeParsed
import com.spartanlabs.bottools.storage.InMemoryStorage
import com.spartanlabs.bottools.storage.StorageException
import com.spartanlabs.bottools.text.TextCodec
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.testing.support.bottools.text.AnyTextCodec
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertIs
import kotlinx.coroutines.test.runTest
//endregion

/**
 * Non-functional tests - the privacy of the typed settings: no failure, refusal or printed setting holds a stored, a
 * typed or a default value.
 */
class SettingPrivacyNonFunctionalTest {

    private val guild = GuildId(1)
    private val key = SettingKey("sample")

    @Test
    fun `a Corrupt read holds no stored text`() = runTest {
        val storage = InMemoryStorage()
        val setting = Setting(key, TextCodecs.boolean)
        storage.set(guild, key, SECRET).getOrThrow()

        listOf(storage.read(guild, setting), storage.readFormatted(guild, setting)).forEach {
            val corrupt = assertIs<StorageException.Corrupt>(it.exceptionOrNull())
            val cause = assertIs<ValueFormatException>(corrupt.cause)

            listOf(corrupt.toString(), corrupt.detail, cause.toString(), cause.expected)
                .forEach { shown -> assertHoldsNoSecret(shown) }
        }
    }

    @Test
    fun `a refused value and a refused default are not in the refusal`() = runTest {
        listOf(TextCodecs.text(5), UnreadableCodec).forEach {
            val made = assertFailsWith<IllegalArgumentException> { Setting(key, it, SECRET) }
            val written = assertFailsWith<IllegalArgumentException> {
                InMemoryStorage().write(guild, Setting(key, it), SECRET)
            }

            assertHoldsNoSecret(made.toString())
            assertHoldsNoSecret(written.toString())
        }
    }

    @Test
    fun `a value that the store refuses is not in the refusal`() = runTest {
        val refused = assertFailsWith<IllegalArgumentException> {
            InMemoryStorage().write(guild, Setting(key, AnyTextCodec), "$SECRET\u0000")
        }

        assertHoldsNoSecret(refused.toString())
    }

    @Test
    fun `a failure of typed text holds none of it`() = runTest {
        val storage = InMemoryStorage()
        val unparsed = storage.writeParsed(guild, Setting(key, TextCodecs.boolean), SECRET)
        val unstorable = storage.writeParsed(guild, Setting(key, AnyTextCodec), "$SECRET\u0000")

        listOf(unparsed, unstorable).forEach {
            val failure = assertIs<ValueFormatException>(it.exceptionOrNull())

            assertHoldsNoSecret(failure.toString())
            assertHoldsNoSecret(failure.expected)
        }
    }

    @Test
    fun `a setting prints none of its default`() {
        assertHoldsNoSecret(Setting(key, TextCodecs.text(40), SECRET).toString())
    }

    private fun assertHoldsNoSecret(shown: String) = assertFalse(SECRET in shown, shown)

    // Writes what it cannot read back.
    private object UnreadableCodec : TextCodec<String> by AnyTextCodec {
        override fun decode(text: String): Result<String> = Result.failure(ValueFormatException(expects))
    }
}

// A text that no message may hold.
private const val SECRET = "sentinel-Zx9"
