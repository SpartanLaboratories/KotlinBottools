package com.spartanlabs.testing.component.bottools.setting

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.SettingKey
import com.spartanlabs.bottools.setting.Setting
import com.spartanlabs.bottools.setting.readFormatted
import com.spartanlabs.bottools.setting.writeParsed
import com.spartanlabs.bottools.storage.DataSetName
import com.spartanlabs.bottools.storage.InMemoryStorage
import com.spartanlabs.bottools.storage.StorageException
import com.spartanlabs.bottools.text.TextCodec
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.testing.support.bottools.setting.LoosePercentCodec
import com.spartanlabs.testing.support.bottools.setting.WatchingSettingStore
import com.spartanlabs.testing.support.bottools.setting.asCancelledCaller
import com.spartanlabs.testing.support.bottools.storage.STORABLE_TEXTS
import com.spartanlabs.testing.support.bottools.storage.SuspendingStorage
import com.spartanlabs.testing.support.bottools.storage.UNSTORABLE_TEXTS
import com.spartanlabs.testing.support.bottools.storage.assertCancelled
import com.spartanlabs.testing.support.bottools.storage.assertNotFound
import com.spartanlabs.testing.support.bottools.text.AnyTextCodec
import com.spartanlabs.testing.support.bottools.text.CodecCase
import com.spartanlabs.testing.support.bottools.text.Shade
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration.Companion.seconds
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertIs
import kotlin.test.assertSame
import kotlinx.coroutines.test.runTest
//endregion

/**
 * Component tests - [readFormatted] and [writeParsed] on a settings store: a person's text is stored in the stored
 * form and shown in the shown form, text that does not parse or that no store takes is a failure that stores nothing,
 * and a codec that breaks its contract stores nothing.
 */
class SettingTextAccessTest {

    //region What is stored and shown
    @Test
    fun `every value of every codec case is written from its shown form and shown again`() = runTest {
        CodecCase.ALL.forEach { assertTypedAndShown(it) }
    }

    @Test
    fun `typed text is stored in the stored form and answered in the shown form`() = runTest {
        val storage = InMemoryStorage()
        val role = Setting(SettingKey("role"), TextCodecs.roleId)
        val shade = Setting(SettingKey("shade"), TextCodecs.enumeration(Shade.entries))

        assertEquals(Result.success("42"), storage.writeParsed(GUILD, role, " <@&42> "))
        assertEquals(Result.success("darkblue"), storage.writeParsed(GUILD, shade, "DARKBLUE"))
        assertEquals(Result.success("42"), storage.read(GUILD, role.key))
        assertEquals(Result.success("DarkBlue"), storage.read(GUILD, shade.key))
    }

    @Test
    fun `an unset setting shows its default, and is a miss without one`() = runTest {
        val storage = InMemoryStorage()

        assertEquals(Result.success("5"), storage.readFormatted(GUILD, DEFAULTED))
        assertNotFound(DataSetName.GuildSettings, storage.readFormatted(GUILD, PLAIN))
        assertNotFound(DataSetName.GuildSettings, storage.read(GUILD, KEY))
    }

    @Test
    fun `a stored text that does not decode is not shown`() = runTest {
        val storage = InMemoryStorage()
        storage.set(GUILD, KEY, "ten").getOrThrow()

        listOf(PLAIN, DEFAULTED).forEach {
            assertIs<StorageException.Corrupt>(storage.readFormatted(GUILD, it).exceptionOrNull())
        }
    }
    //endregion

    //region What is refused
    @Test
    fun `text that does not parse is the codec's own failure and never reaches the store`() = runTest {
        val store = WatchingSettingStore()
        val own = ValueFormatException("a text of its own")

        CodecCase.ALL.forEach { store.assertNotParsed(it) }
        assertSame(own, store.writeParsed(GUILD, Setting(KEY, refusing(own)), "text").exceptionOrNull())
        assertEquals(emptyList(), store.calls)
    }

    @Test
    fun `typed text whose stored text no store takes is a failure and never reaches the store`() = runTest {
        val store = WatchingSettingStore()

        UNSTORABLE_TEXTS.forEach {
            val failure = store.writeParsed(GUILD, Setting(KEY, AnyTextCodec), it).exceptionOrNull()

            assertEquals(
                "any text, with no U+0000 and no unpaired surrogate",
                assertIs<ValueFormatException>(failure).expected,
            )
        }
        assertEquals(emptyList(), store.calls)
    }

    @Test
    fun `a cancelled caller is still told that typed text cannot be stored`() = runTest {
        val store = WatchingSettingStore()

        asCancelledCaller {
            val unparsed = store.writeParsed(GUILD, PLAIN, "ten").exceptionOrNull()
            val unstorable = store.writeParsed(GUILD, Setting(KEY, AnyTextCodec), "a\u0000b").exceptionOrNull()

            assertEquals(PLAIN.codec.expects, assertIs<ValueFormatException>(unparsed).expected)
            assertEquals(
                "any text, with no U+0000 and no unpaired surrogate",
                assertIs<ValueFormatException>(unstorable).expected,
            )
        }
        assertEquals(emptyList(), store.calls)
    }

    @Test
    fun `the rule for a stored text is asked of the stored text, not of the typed text`() = runTest {
        val storage = InMemoryStorage()

        assertEquals(Result.success("ab"), storage.writeParsed(GUILD, Setting(KEY, CleaningCodec), "a\u0000b"))
        assertEquals(Result.success("ab"), storage.read(GUILD, KEY))
    }

    @Test
    fun `every storable text is stored and shown as it was typed`() = runTest {
        val storage = InMemoryStorage()
        val setting = Setting(KEY, AsTypedCodec)

        STORABLE_TEXTS.forEach {
            assertEquals(Result.success(it), storage.writeParsed(GUILD, setting, it))
            assertEquals(Result.success(it), storage.read(GUILD, KEY))
            assertEquals(Result.success(it), storage.readFormatted(GUILD, setting))
        }
    }

    @Test
    fun `a format that throws has stored nothing`() = runTest {
        val store = WatchingSettingStore()

        assertFailsWith<IllegalStateException> { store.writeParsed(GUILD, Setting(KEY, UnshownCodec), "text") }
        assertEquals(emptyList(), store.calls)
    }

    @Test
    fun `a parse that accepts what decode refuses has stored nothing`() = runTest {
        val store = WatchingSettingStore()

        assertFailsWith<IllegalArgumentException> { store.writeParsed(GUILD, Setting(KEY, LoosePercentCodec), "101") }
        assertEquals(emptyList(), store.calls)
    }
    //endregion

    //region The store beneath
    @Test
    fun `settings of different types are changed and shown through one list`() = runTest {
        val storage = InMemoryStorage()
        val settings: List<Setting<*>> = listOf(
            Setting(SettingKey("enabled"), TextCodecs.boolean),
            Setting(SettingKey("role"), TextCodecs.roleId),
            Setting(SettingKey("numbers"), TextCodecs.list(TextCodecs.int(1..9), 0..3)),
        )
        val typed = listOf("yes", "<@&42>", "1,2")
        val shown = listOf("true", "42", "1, 2").map { Result.success(it) }

        assertEquals(shown, settings.zip(typed).map { (setting, text) -> storage.writeParsed(GUILD, setting, text) })
        assertEquals(shown, settings.map { storage.readFormatted(GUILD, it) })
    }

    @Test
    fun `every other failure of the store comes back as it is`() = runTest {
        val failures = listOf(
            StorageException.Conflict(DataSetName.GuildSettings, "a reason"),
            StorageException.Busy(1.seconds),
            StorageException.SchemaTooNew(found = 2, supported = 1),
            StorageException.Corrupt("a row"),
            StorageException.Unexpected(IllegalStateException()),
        )

        failures.forEach {
            val store = WatchingSettingStore(failure = it)

            assertSame(it, store.readFormatted(GUILD, PLAIN).exceptionOrNull())
            assertSame(it, store.readFormatted(GUILD, DEFAULTED).exceptionOrNull())
            assertSame(it, store.writeParsed(GUILD, PLAIN, "1").exceptionOrNull())
        }
    }

    @Test
    fun `showing and changing each make one call to the store`() = runTest {
        val store = WatchingSettingStore()

        assertEquals(Result.success("5"), store.readFormatted(GUILD, DEFAULTED))
        assertEquals(Result.success("1"), store.writeParsed(GUILD, DEFAULTED, "1"))
        assertEquals(Result.success("1"), store.readFormatted(GUILD, DEFAULTED))
        assertEquals(listOf("read", "set", "read"), store.calls)
    }

    @Test
    fun `a cancelled caller is shown nothing and changes nothing`() = runTest {
        val storage = InMemoryStorage()

        assertCancelled { storage.readFormatted(GUILD, DEFAULTED) }
        assertCancelled { storage.writeParsed(GUILD, DEFAULTED, "1") }
        assertNotFound(DataSetName.GuildSettings, storage.read(GUILD, KEY))
    }

    @Test
    fun `a store that answers on another dispatcher gives the same results`() = runTest {
        val storage = SuspendingStorage()

        assertEquals(Result.success("5"), storage.readFormatted(GUILD, DEFAULTED))
        assertNotFound(DataSetName.GuildSettings, storage.readFormatted(GUILD, PLAIN))
        assertEquals(Result.success("7"), storage.writeParsed(GUILD, PLAIN, " +7 "))
        assertEquals(Result.success("7"), storage.readFormatted(GUILD, PLAIN))
    }
    //endregion

    //region Helpers
    // Types the shown form of each value, and reads the stored and the shown form back.
    private suspend fun <T : Any> assertTypedAndShown(case: CodecCase<T>) {
        val storage = InMemoryStorage()
        val setting = Setting(KEY, case.codec)
        case.values.forEach {
            val shown = Result.success(case.codec.format(it))

            assertEquals(shown, storage.writeParsed(GUILD, setting, case.codec.format(it)), "$case of $it")
            assertEquals(Result.success(case.codec.encode(it)), storage.read(GUILD, KEY), "$case of $it")
            assertEquals(shown, storage.readFormatted(GUILD, setting), "$case of $it")
        }
    }

    private suspend fun <T : Any> WatchingSettingStore.assertNotParsed(case: CodecCase<T>) {
        case.invalid.forEach {
            val failure = writeParsed(GUILD, Setting(KEY, case.codec), it).exceptionOrNull()

            assertEquals(case.codec.expects, assertIs<ValueFormatException>(failure, "$case of $it").expected)
        }
    }

    // Takes every text as it is typed, where AnyTextCodec's inherited parse trims it.
    private object AsTypedCodec : TextCodec<String> by AnyTextCodec {
        override fun parse(input: String): Result<String> = Result.success(input)
    }

    // Takes U+0000 out of a typed text, so that the typed text breaks the store's rule and the stored text does not.
    private object CleaningCodec : TextCodec<String> by AnyTextCodec {
        override fun parse(input: String): Result<String> = Result.success(input.replace("\u0000", ""))
    }

    private object UnshownCodec : TextCodec<String> by AnyTextCodec {
        override fun format(value: String): String = error("no shown form")
    }

    // Fails every typed text with [failure] itself.
    private fun refusing(failure: ValueFormatException): TextCodec<String> =
        object : TextCodec<String> by AnyTextCodec {
            override fun parse(input: String): Result<String> = Result.failure(failure)
        }
    //endregion

    private companion object {
        val GUILD: GuildId = GuildId(1)
        val KEY: SettingKey = SettingKey("sample")
        val PLAIN: Setting<Int> = Setting(KEY, TextCodecs.int(0..9))
        val DEFAULTED: Setting<Int> = Setting(KEY, TextCodecs.int(0..9), 5)
    }
}
