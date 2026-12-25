package com.spartanlabs.testing.component.bottools.setting

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.SettingKey
import com.spartanlabs.bottools.setting.Setting
import com.spartanlabs.bottools.setting.read
import com.spartanlabs.bottools.setting.write
import com.spartanlabs.bottools.storage.DataSetName
import com.spartanlabs.bottools.storage.InMemoryStorage
import com.spartanlabs.bottools.storage.StorageException
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.testing.support.bottools.setting.LoosePercentCodec
import com.spartanlabs.testing.support.bottools.setting.WatchingSettingStore
import com.spartanlabs.testing.support.bottools.setting.asCancelledCaller
import com.spartanlabs.testing.support.bottools.storage.SuspendingStorage
import com.spartanlabs.testing.support.bottools.storage.UNSTORABLE_TEXTS
import com.spartanlabs.testing.support.bottools.storage.assertCancelled
import com.spartanlabs.testing.support.bottools.storage.assertNotFound
import com.spartanlabs.testing.support.bottools.text.AnyTextCodec
import com.spartanlabs.testing.support.bottools.text.CodecCase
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
 * Component tests - [read] and [write] on a settings store: a written value is read back, an unset setting reads as
 * its default or as a miss, a stored text that does not decode is reported and never replaced by the default, a value
 * that the codec cannot hold reaches no store, and the store's failures pass through.
 */
class SettingAccessTest {

    //region What is read
    @Test
    fun `every value of every codec case is written and read back`() = runTest {
        CodecCase.ALL.forEach { assertWrittenAndRead(it) }
    }

    @Test
    fun `an unset setting with a default reads as the default, which is not stored`() = runTest {
        val storage = InMemoryStorage()

        assertEquals(Result.success(5), storage.read(GUILD, DEFAULTED))
        assertNotFound(DataSetName.GuildSettings, storage.read(GUILD, KEY))
    }

    @Test
    fun `an unset setting without a default reads as the store's own miss`() = runTest {
        val miss = StorageException.NotFound(DataSetName.GuildSettings)

        assertNotFound(DataSetName.GuildSettings, InMemoryStorage().read(GUILD, PLAIN))
        assertSame(miss, WatchingSettingStore(failure = miss).read(GUILD, PLAIN).exceptionOrNull())
    }

    @Test
    fun `a stored value wins over the default, which is back once the value is cleared`() = runTest {
        val storage = InMemoryStorage()
        storage.write(GUILD, DEFAULTED, 7).getOrThrow()

        assertEquals(Result.success(7), storage.read(GUILD, DEFAULTED))
        assertEquals(Result.success(true), storage.clear(GUILD, KEY))
        assertEquals(Result.success(5), storage.read(GUILD, DEFAULTED))
    }

    @Test
    fun `a refined miss is a miss`() = runTest {
        val miss = RefinedNotFound()
        val store = WatchingSettingStore(failure = miss)

        assertEquals(Result.success(5), store.read(GUILD, DEFAULTED))
        assertSame(miss, store.read(GUILD, PLAIN).exceptionOrNull())
    }

    @Test
    fun `a value belongs to one guild and one setting`() = runTest {
        val storage = InMemoryStorage()
        storage.write(GUILD, PLAIN, 7).getOrThrow()

        assertNotFound(DataSetName.GuildSettings, storage.read(GuildId(2), PLAIN))
        assertNotFound(
            DataSetName.GuildSettings,
            storage.read(GUILD, Setting(SettingKey("other"), TextCodecs.int(0..9))),
        )
    }

    @Test
    fun `a second write replaces the first`() = runTest {
        val storage = InMemoryStorage()
        storage.write(GUILD, PLAIN, 1).getOrThrow()
        storage.write(GUILD, PLAIN, 2).getOrThrow()

        assertEquals(Result.success(2), storage.read(GUILD, PLAIN))
    }

    @Test
    fun `a stored text that does not decode is Corrupt, with a default or without one`() = runTest {
        CodecCase.ALL.forEach { assertCorrupt(it) }
    }
    //endregion

    //region What is refused
    @Test
    fun `a value that the codec cannot hold is thrown and never reaches the store`() = runTest {
        CodecCase.ALL.forEach { assertRefused(it) }
    }

    @Test
    fun `a value that encodes and does not decode is thrown and never reaches the store`() = runTest {
        val store = WatchingSettingStore()

        assertFailsWith<IllegalArgumentException> { store.write(GUILD, Setting(KEY, LoosePercentCodec), 101) }
        assertEquals(emptyList(), store.calls)
    }

    @Test
    fun `a cancelled caller is still told that the codec cannot hold a value`() = runTest {
        val store = WatchingSettingStore()

        asCancelledCaller {
            assertFailsWith<IllegalArgumentException> { store.write(GUILD, PLAIN, 10) }
            assertFailsWith<IllegalArgumentException> { store.write(GUILD, Setting(KEY, LoosePercentCodec), 101) }
        }
        assertEquals(emptyList(), store.calls)
    }

    @Test
    fun `a value whose stored text no store takes is refused by the store`() = runTest {
        val storage = InMemoryStorage()

        UNSTORABLE_TEXTS.forEach {
            assertFailsWith<IllegalArgumentException> { storage.write(GUILD, Setting(KEY, AnyTextCodec), it) }
        }
        assertEquals(Result.success(emptyList()), storage.settingsOf(GUILD))
    }
    //endregion

    //region The store beneath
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

            assertSame(it, store.read(GUILD, PLAIN).exceptionOrNull())
            assertSame(it, store.read(GUILD, DEFAULTED).exceptionOrNull())
            assertSame(it, store.write(GUILD, PLAIN, 1).exceptionOrNull())
        }
    }

    @Test
    fun `a read and a write each make one call to the store`() = runTest {
        val store = WatchingSettingStore()

        assertEquals(Result.success(5), store.read(GUILD, DEFAULTED))
        assertEquals(Result.success(Unit), store.write(GUILD, DEFAULTED, 1))
        assertEquals(Result.success(1), store.read(GUILD, DEFAULTED))
        assertEquals(listOf("read", "set", "read"), store.calls)
    }

    @Test
    fun `a cancelled caller reads and writes nothing`() = runTest {
        val storage = InMemoryStorage()

        assertCancelled { storage.read(GUILD, DEFAULTED) }
        assertCancelled { storage.write(GUILD, DEFAULTED, 1) }
        assertNotFound(DataSetName.GuildSettings, storage.read(GUILD, KEY))
    }

    @Test
    fun `a store that answers on another dispatcher gives the same results`() = runTest {
        val storage = SuspendingStorage()

        assertEquals(Result.success(5), storage.read(GUILD, DEFAULTED))
        assertNotFound(DataSetName.GuildSettings, storage.read(GUILD, PLAIN))
        assertEquals(Result.success(Unit), storage.write(GUILD, PLAIN, 7))
        assertEquals(Result.success(7), storage.read(GUILD, PLAIN))
    }
    //endregion

    //region Helpers
    // Writes each value and reads it back, the store holding the codec's stored form.
    private suspend fun <T : Any> assertWrittenAndRead(case: CodecCase<T>) {
        val storage = InMemoryStorage()
        val setting = Setting(KEY, case.codec)
        case.values.forEach {
            assertEquals(Result.success(Unit), storage.write(GUILD, setting, it), "$case of $it")
            assertEquals(Result.success(case.codec.encode(it)), storage.read(GUILD, KEY), "$case of $it")
            assertEquals(Result.success(it), storage.read(GUILD, setting), "$case of $it")
        }
    }

    // Puts each invalid text in the store through the port, and reads it with a default and without one.
    private suspend fun <T : Any> assertCorrupt(case: CodecCase<T>) {
        val storage = InMemoryStorage()
        val settings = listOf(Setting(KEY, case.codec), Setting(KEY, case.codec, case.values.first()))
        case.invalid.forEach { text ->
            storage.set(GUILD, KEY, text).getOrThrow()
            settings.forEach {
                val failure = storage.read(GUILD, it).exceptionOrNull()
                val corrupt = assertIs<StorageException.Corrupt>(failure, "$case of $text")

                assertEquals("the value of the setting sample", corrupt.detail)
                assertEquals(case.codec.expects, assertIs<ValueFormatException>(corrupt.cause).expected)
            }
        }
    }

    private suspend fun <T : Any> assertRefused(case: CodecCase<T>) {
        val store = WatchingSettingStore()
        case.unheld.forEach {
            assertFailsWith<IllegalArgumentException>("$case of $it") {
                store.write(GUILD, Setting(KEY, case.codec), it)
            }
        }
        assertEquals(emptyList(), store.calls, "$case")
    }

    private class RefinedNotFound : StorageException.NotFound(DataSetName.GuildSettings)
    //endregion

    private companion object {
        val GUILD: GuildId = GuildId(1)
        val KEY: SettingKey = SettingKey("sample")
        val PLAIN: Setting<Int> = Setting(KEY, TextCodecs.int(0..9))
        val DEFAULTED: Setting<Int> = Setting(KEY, TextCodecs.int(0..9), 5)
    }
}
