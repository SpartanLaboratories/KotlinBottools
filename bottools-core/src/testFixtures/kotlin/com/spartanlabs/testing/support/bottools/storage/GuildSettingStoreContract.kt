package com.spartanlabs.testing.support.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.SettingKey
import com.spartanlabs.bottools.storage.DataSetName
import com.spartanlabs.bottools.storage.GuildSetting
import com.spartanlabs.bottools.storage.GuildSettingStore
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlinx.coroutines.test.runTest
import org.junit.jupiter.api.Test
//endregion

/**
 * The contract of [GuildSettingStore], as tests that every implementation passes: a value is stored, replaced, read and
 * removed; it comes back as it was given; one that a store could change is refused; the list is in its order and a
 * copy; and a cancelled caller changes nothing.
 *
 * An implementation runs it with a subclass that overrides [openStore]. Each test opens its own store and none waits
 * for time to pass. The subclass closes what it opened.
 */
abstract class GuildSettingStoreContract {

    /**
     * Opens the store under test, empty. Each test calls it once.
     *
     * @return a store that holds nothing.
     */
    protected abstract suspend fun openStore(): GuildSettingStore

    //region set and read
    @Test
    fun `a value is read back, and the next one takes its place`() = runTest {
        val store = openStore()

        listOf("first", "second").forEach { value ->
            assertEquals(Result.success(Unit), store.set(GUILD, KEY, value))
            assertEquals(Result.success(value), store.read(GUILD, KEY))
        }
    }

    @Test
    fun `an empty value is a value`() = runTest {
        val store = openStore()
        store.set(GUILD, KEY, "").getOrThrow()

        assertEquals(Result.success(""), store.read(GUILD, KEY))
        assertEquals(Result.success(listOf(GuildSetting(GUILD, KEY, ""))), store.settingsOf(GUILD))
    }

    @Test
    fun `a value is returned as it was given, whatever its length`() = runTest {
        val store = openStore()

        // No limit applies, so the last text is far longer than any key: 100,000 characters, 400,000 bytes in UTF-8.
        (STORABLE_TEXTS + "\uD83D\uDE00".repeat(100_000)).forEach { value ->
            store.set(GUILD, KEY, value).getOrThrow()

            assertEquals(Result.success(value), store.read(GUILD, KEY))
        }
    }

    @Test
    fun `reading a setting that is not there is NotFound`() = runTest {
        val store = openStore()
        store.set(GUILD, KEY, "value").getOrThrow()

        assertNotFound(DataSetName.GuildSettings, store.read(GUILD, SettingKey("other.key")))
        assertNotFound(DataSetName.GuildSettings, store.read(OTHER_GUILD, KEY))
    }

    @Test
    fun `a value that a store could change is refused and the one before it stays`() = runTest {
        val store = openStore()
        store.set(GUILD, KEY, "before").getOrThrow()

        UNSTORABLE_TEXTS.forEach { value ->
            assertFailsWith<IllegalArgumentException> { store.set(GUILD, KEY, value) }
            assertEquals(Result.success("before"), store.read(GUILD, KEY))
        }
    }
    //endregion

    //region clear
    @Test
    fun `clear says whether there was a value and leaves every other one`() = runTest {
        val store = openStore()
        val otherKey = SettingKey("other.key")
        store.set(GUILD, KEY, "value").getOrThrow()
        store.set(GUILD, otherKey, "other").getOrThrow()
        store.set(OTHER_GUILD, KEY, "elsewhere").getOrThrow()

        assertEquals(Result.success(true), store.clear(GUILD, KEY))
        assertEquals(Result.success(false), store.clear(GUILD, KEY))
        assertNotFound(DataSetName.GuildSettings, store.read(GUILD, KEY))
        assertEquals(Result.success("other"), store.read(GUILD, otherKey))
        assertEquals(Result.success("elsewhere"), store.read(OTHER_GUILD, KEY))
    }

    @Test
    fun `clear for a guild that never had a setting removes nothing`() = runTest {
        assertEquals(Result.success(false), openStore().clear(GUILD, KEY))
    }
    //endregion

    //region the list
    @Test
    fun `the settings of a guild come in the order of their keys`() = runTest {
        val store = openStore()
        val keys = listOf("feeds", "feeds.channel", "feeds2", "feeds_channel", "tracker.channel").map { SettingKey(it) }
        keys.outOfOrder().forEach { store.set(GUILD, it, "value of $it").getOrThrow() }
        store.set(OTHER_GUILD, KEY, "elsewhere").getOrThrow()

        assertEquals(keys.map { GuildSetting(GUILD, it, "value of $it") }, store.settingsOf(GUILD).getOrThrow())
    }

    @Test
    fun `a list returned before a write does not change with it`() = runTest {
        val store = openStore()
        store.set(GUILD, KEY, "before").getOrThrow()
        val settings = store.settingsOf(GUILD).getOrThrow()

        store.set(GUILD, KEY, "after").getOrThrow()

        assertEquals(listOf(GuildSetting(GUILD, KEY, "before")), settings)
    }

    @Test
    fun `a guild without settings has an empty list`() = runTest {
        assertEquals(Result.success(emptyList()), openStore().settingsOf(GUILD))
    }
    //endregion

    //region cancellation
    @Test
    fun `a cancelled caller reads nothing and changes nothing`() = runTest {
        val store = openStore()
        store.set(GUILD, KEY, "before").getOrThrow()

        assertCancelled { store.set(GUILD, KEY, "after") }
        assertCancelled { store.clear(GUILD, KEY) }
        assertCancelled { store.read(GUILD, KEY) }
        assertCancelled { store.settingsOf(GUILD) }

        assertEquals(Result.success("before"), store.read(GUILD, KEY))
    }
    //endregion

    private companion object {
        val GUILD = GuildId(10)
        val OTHER_GUILD = GuildId(11)
        val KEY = SettingKey("tracker.channel")
    }
}
