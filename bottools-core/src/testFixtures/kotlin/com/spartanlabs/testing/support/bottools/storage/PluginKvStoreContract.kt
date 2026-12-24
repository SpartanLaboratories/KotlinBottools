package com.spartanlabs.testing.support.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.PluginId
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.bottools.storage.DataSetName
import com.spartanlabs.bottools.storage.KvEntry
import com.spartanlabs.bottools.storage.KvKey
import com.spartanlabs.bottools.storage.KvOwner
import com.spartanlabs.bottools.storage.MAX_PAGE_LIMIT
import com.spartanlabs.bottools.storage.PluginKvStore
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.concurrent.atomic.AtomicInteger
// 3.2 Kotlin
// 3.2.2 Kotlinx extensions
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertTrue
import kotlinx.coroutines.test.runTest
import org.junit.jupiter.api.Test
//endregion

/**
 * The contract of [PluginKvStore], as tests that every implementation passes: an entry is stored, replaced, read and
 * removed under its plugin, owner and text; texts come back as they were given, and a value that a store could change
 * is refused; `update` runs its transform once, on what is stored, and writes nothing when it throws; the two scans
 * return every entry once, in their order, page by page; and a cancelled caller changes nothing.
 *
 * An implementation runs it with a subclass that overrides [openStore]. Each test opens its own store and none waits
 * for time to pass. The subclass closes what it opened.
 */
abstract class PluginKvStoreContract {

    /**
     * Opens the store under test, empty. Each test calls it once.
     *
     * @return a store that holds nothing.
     */
    protected abstract suspend fun openStore(): PluginKvStore

    //region put, read and remove
    @Test
    fun `a value is read back, and the next one takes its place`() = runTest {
        val store = openStore()

        listOf("first", "").forEach { value ->
            assertEquals(Result.success(Unit), store.put(KEY, value))
            assertEquals(Result.success(value), store.read(KEY))
        }
    }

    @Test
    fun `a key's text and a value are returned as they were given`() = runTest {
        val store = openStore()

        // The pair is one character of two UTF-16 units, so this is the longest key's text: 512 units.
        (STORABLE_TEXTS + "\uD83D\uDE00".repeat(256)).forEach { text ->
            val entry = KvEntry(key(KvOwner.Global, text), text.repeat(100))
            store.put(entry.key, entry.value).getOrThrow()

            assertEquals(Result.success(entry.value), store.read(entry.key))
            assertEquals(Result.success(listOf(entry)), store.entriesOfPlugin(PLUGIN, limit = 2))
            assertEquals(Result.success(true), store.remove(entry.key))
        }
    }

    @Test
    fun `reading an entry that is not there is NotFound in the plugin's dataset`() = runTest {
        val store = openStore()
        store.put(KEY, "value").getOrThrow()

        assertNotFound(DataSetName.ofPlugin(PLUGIN), store.read(key(KvOwner.Global, "other")))
        assertNotFound(DataSetName.ofPlugin(OTHER), store.read(KvKey(OTHER, KvOwner.Global, KEY.text)))
    }

    @Test
    fun `one text under each plugin and owner is an entry of its own`() = runTest {
        val store = openStore()
        val owners = listOf(
            KvOwner.Global,
            KvOwner.Guild(GuildId(1)),
            KvOwner.Guild(GuildId(2)),
            KvOwner.User(UserId(1)),
            KvOwner.User(UserId(2)),
            KvOwner.Member(GuildId(1), UserId(1)),
            KvOwner.Member(GuildId(1), UserId(2)),
            KvOwner.Member(GuildId(2), UserId(1)),
        )
        val keys = listOf(PLUGIN, OTHER).flatMap { plugin -> owners.map { KvKey(plugin, it, "text") } }
        keys.forEachIndexed { index, key -> store.put(key, "value $index").getOrThrow() }

        keys.forEachIndexed { index, key -> assertEquals(Result.success("value $index"), store.read(key)) }
    }

    @Test
    fun `remove says whether there was an entry and leaves every other one`() = runTest {
        val store = openStore()
        val other = key(KvOwner.User(UserId(1)), KEY.text)
        store.put(KEY, "value").getOrThrow()
        store.put(other, "other").getOrThrow()

        assertEquals(Result.success(true), store.remove(KEY))
        assertEquals(Result.success(false), store.remove(KEY))
        assertNotFound(DataSetName.ofPlugin(PLUGIN), store.read(KEY))
        assertEquals(Result.success("other"), store.read(other))
    }

    @Test
    fun `remove for a plugin that never had an entry removes nothing`() = runTest {
        assertEquals(Result.success(false), openStore().remove(KEY))
    }

    @Test
    fun `a value that a store could change is refused and the one before it stays`() = runTest {
        val store = openStore()
        store.put(KEY, "before").getOrThrow()

        UNSTORABLE_TEXTS.forEach { value ->
            assertFailsWith<IllegalArgumentException> { store.put(KEY, value) }
            assertFailsWith<IllegalArgumentException> { store.update(KEY) { value } }
            assertEquals(Result.success("before"), store.read(KEY))
        }
    }
    //endregion

    //region update
    @Test
    fun `update gives the transform the stored value, or null, and stores what it returns`() = runTest {
        val store = openStore()
        val seen = mutableListOf<String?>()

        listOf("first", "second").forEach { value ->
            val updated = store.update(KEY) {
                seen += it
                value
            }

            assertEquals(Result.success(value), updated)
        }

        assertEquals(listOf(null, "first"), seen)
        assertEquals(Result.success("second"), store.read(KEY))
    }

    @Test
    fun `a transform that throws writes nothing and its exception reaches the caller`() = runTest {
        val store = openStore()

        assertFailsWith<TransformFailed> { store.update(KEY) { throw TransformFailed() } }
        assertNotFound(DataSetName.ofPlugin(PLUGIN), store.read(KEY))

        store.put(KEY, "before").getOrThrow()
        assertFailsWith<TransformFailed> { store.update(KEY) { throw TransformFailed() } }
        assertEquals(Result.success("before"), store.read(KEY))
        assertEquals(Result.success("before, after"), store.update(KEY) { "$it, after" })
    }

    @Test
    fun `updates made at once each run their transform once, on what the one before stored`() = runTest {
        val store = openStore()
        val runs = AtomicInteger()

        withContext(Dispatchers.Default) {
            repeat(UPDATES) {
                launch {
                    val updated = store.update(KEY) { value ->
                        runs.incrementAndGet()
                        ((value?.toInt() ?: 0) + 1).toString()
                    }
                    assertTrue(updated.isSuccess)
                }
            }
        }

        assertEquals(Result.success(UPDATES.toString()), store.read(KEY))
        assertEquals(UPDATES, runs.get())
    }
    //endregion

    //region the scan of a plugin
    @Test
    fun `a plugin's entries come by guild, then user, then text in UTF-8 byte order`() = runTest {
        val store = openStore()
        // An id is ordered by the signed Long it is stored as, and one the owner lacks as 0.
        val owners = listOf(
            KvOwner.Guild(GuildId(-5)),
            KvOwner.Member(GuildId(-5), UserId(3)),
            KvOwner.User(UserId(-7)),
            KvOwner.Global,
            KvOwner.User(UserId(8)),
            KvOwner.Member(GuildId(4), UserId(-1)),
            KvOwner.Guild(GuildId(4)),
            KvOwner.Member(GuildId(4), UserId(2)),
            KvOwner.Guild(GuildId(40)),
        )
        val entries = owners.flatMap { owner -> TEXTS_IN_ORDER.map { KvEntry(key(owner, it), "value of $it") } }
        entries.outOfOrder().forEach { store.put(it.key, it.value).getOrThrow() }
        store.put(KvKey(OTHER, KvOwner.Global, "elsewhere"), "value").getOrThrow()

        assertEquals(entries, store.entriesOfPlugin(PLUGIN, limit = MAX_PAGE_LIMIT).getOrThrow())
    }

    @Test
    fun `a plugin's pages hold every entry once, and a page shorter than the limit is the last`() = runTest {
        val store = openStore()
        val entries = List(6) { KvEntry(key(KvOwner.Global, "text $it"), "value $it") }
        entries.outOfOrder().forEach { store.put(it.key, it.value).getOrThrow() }

        assertEquals(entries.chunked(4), store.pagesOfPlugin(limit = 4))
        // The last page is full, so only the empty one after it shows the end.
        listOf(3, 1).forEach { limit ->
            assertEquals(entries.chunked(limit) + listOf(emptyList()), store.pagesOfPlugin(limit))
        }
        assertEquals(listOf(entries), store.pagesOfPlugin(limit = MAX_PAGE_LIMIT))
    }

    @Test
    fun `a scan goes on after an entry that is gone`() = runTest {
        val store = openStore()
        val keys = List(4) { key(KvOwner.Global, "text $it") }
        keys.forEach { store.put(it, "value").getOrThrow() }

        val last = store.entriesOfPlugin(PLUGIN, limit = 2).getOrThrow().last().key
        assertEquals(Result.success(true), store.remove(last))
        val rest = store.entriesOfPlugin(PLUGIN, after = last, limit = 2).getOrThrow()

        assertEquals(keys.drop(2), rest.map { it.key })
    }

    @Test
    fun `an entry written during a scan is met when it comes after the position`() = runTest {
        val store = openStore()
        val (before, position, after) = List(3) { key(KvOwner.Global, "text $it") }
        store.put(position, "value").getOrThrow()

        assertEquals(listOf(position), store.entriesOfPlugin(PLUGIN, limit = 1).getOrThrow().map { it.key })
        store.put(before, "value").getOrThrow()
        store.put(after, "value").getOrThrow()
        val rest = store.entriesOfPlugin(PLUGIN, after = position, limit = 2).getOrThrow()

        assertEquals(listOf(after), rest.map { it.key })
    }

    @Test
    fun `a page returned before a write does not change with it`() = runTest {
        val store = openStore()
        store.put(KEY, "before").getOrThrow()
        val page = store.entriesOfPlugin(PLUGIN, limit = 1).getOrThrow()

        store.put(KEY, "after").getOrThrow()

        assertEquals(listOf(KvEntry(KEY, "before")), page)
    }

    @Test
    fun `a plugin without entries has an empty page`() = runTest {
        val store = openStore()

        assertEquals(Result.success(emptyList()), store.entriesOfPlugin(PLUGIN, limit = 1))
        assertEquals(Result.success(emptyList()), store.entriesOfPlugin(PLUGIN, after = KEY, limit = 1))
    }

    @Test
    fun `a plugin's scan refuses a limit out of range and a position of another plugin`() = runTest {
        val store = openStore()
        val elsewhere = KvKey(OTHER, KvOwner.Global, "text")

        LIMITS_OUT_OF_RANGE.forEach { limit ->
            assertFailsWith<IllegalArgumentException> { store.entriesOfPlugin(PLUGIN, limit = limit) }
        }
        assertFailsWith<IllegalArgumentException> { store.entriesOfPlugin(PLUGIN, after = elsewhere, limit = 1) }
    }
    //endregion

    //region the scan of a guild
    @Test
    fun `a guild's entries are its own and its members', by user and then text in UTF-8 byte order`() = runTest {
        val store = openStore()
        val owners = listOf(
            KvOwner.Member(GUILD, UserId(-1)),
            KvOwner.Guild(GUILD),
            KvOwner.Member(GUILD, UserId(2)),
            KvOwner.Member(GUILD, UserId(10)),
        )
        val entries = owners.flatMap { owner -> TEXTS_IN_ORDER.map { KvEntry(key(owner, it), "value of $it") } }
        val elsewhere = listOf(
            key(KvOwner.Global, "a"),
            key(KvOwner.User(UserId(2)), "a"),
            key(KvOwner.Guild(GuildId(GUILD.value - 1)), "a"),
            key(KvOwner.Member(GuildId(GUILD.value + 1), UserId(2)), "a"),
            KvKey(OTHER, KvOwner.Guild(GUILD), "a"),
        ).map { KvEntry(it, "elsewhere") }
        (entries + elsewhere).outOfOrder().forEach { store.put(it.key, it.value).getOrThrow() }

        assertEquals(entries, store.entriesOfGuild(PLUGIN, GUILD, limit = MAX_PAGE_LIMIT).getOrThrow())
    }

    @Test
    fun `a guild's pages hold every entry once and end at the guild's last`() = runTest {
        val store = openStore()
        val entries = List(6) { KvEntry(key(KvOwner.Member(GUILD, UserId(it + 1L)), "text"), "value $it") }
        entries.outOfOrder().forEach { store.put(it.key, it.value).getOrThrow() }
        store.put(key(KvOwner.Guild(GuildId(GUILD.value + 1)), "text"), "elsewhere").getOrThrow()

        assertEquals(entries.chunked(4), store.pagesOfGuild(limit = 4))
        assertEquals(entries.chunked(3) + listOf(emptyList()), store.pagesOfGuild(limit = 3))
    }

    @Test
    fun `a guild's scan goes on after an entry that is gone`() = runTest {
        val store = openStore()
        val keys = List(4) { key(KvOwner.Guild(GUILD), "text $it") }
        keys.forEach { store.put(it, "value").getOrThrow() }

        val last = store.entriesOfGuild(PLUGIN, GUILD, limit = 2).getOrThrow().last().key
        assertEquals(Result.success(true), store.remove(last))
        val rest = store.entriesOfGuild(PLUGIN, GUILD, after = last, limit = 2).getOrThrow()

        assertEquals(keys.drop(2), rest.map { it.key })
    }

    @Test
    fun `an entry written during a guild's scan is met when it comes after the position`() = runTest {
        val store = openStore()
        val (before, position, after) = List(3) { key(KvOwner.Guild(GUILD), "text $it") }
        store.put(position, "value").getOrThrow()

        assertEquals(listOf(position), store.entriesOfGuild(PLUGIN, GUILD, limit = 1).getOrThrow().map { it.key })
        store.put(before, "value").getOrThrow()
        store.put(after, "value").getOrThrow()
        val rest = store.entriesOfGuild(PLUGIN, GUILD, after = position, limit = 2).getOrThrow()

        assertEquals(listOf(after), rest.map { it.key })
    }

    @Test
    fun `a guild's page returned before a write does not change with it`() = runTest {
        val store = openStore()
        val key = key(KvOwner.Guild(GUILD), "text")
        store.put(key, "before").getOrThrow()
        val page = store.entriesOfGuild(PLUGIN, GUILD, limit = 1).getOrThrow()

        store.put(key, "after").getOrThrow()

        assertEquals(listOf(KvEntry(key, "before")), page)
    }

    @Test
    fun `a guild without entries has an empty page`() = runTest {
        assertEquals(Result.success(emptyList()), openStore().entriesOfGuild(PLUGIN, GUILD, limit = 1))
    }

    @Test
    fun `a guild's scan refuses a limit out of range and a position from outside the guild`() = runTest {
        val store = openStore()
        val outside = listOf(
            KvKey(OTHER, KvOwner.Guild(GUILD), "text"),
            key(KvOwner.Global, "text"),
            key(KvOwner.User(UserId(1)), "text"),
            key(KvOwner.Guild(GuildId(GUILD.value + 1)), "text"),
            key(KvOwner.Member(GuildId(GUILD.value + 1), UserId(1)), "text"),
        )

        LIMITS_OUT_OF_RANGE.forEach { limit ->
            assertFailsWith<IllegalArgumentException> { store.entriesOfGuild(PLUGIN, GUILD, limit = limit) }
        }
        outside.forEach { after ->
            assertFailsWith<IllegalArgumentException> { store.entriesOfGuild(PLUGIN, GUILD, after = after, limit = 1) }
        }
    }
    //endregion

    //region cancellation
    @Test
    fun `a cancelled caller reads nothing and changes nothing`() = runTest {
        val store = openStore()
        val runs = AtomicInteger()
        store.put(KEY, "before").getOrThrow()

        assertCancelled { store.put(KEY, "after") }
        assertCancelled { store.remove(KEY) }
        assertCancelled { store.update(KEY) { runs.incrementAndGet().toString() } }
        assertCancelled { store.read(KEY) }
        assertCancelled { store.entriesOfPlugin(PLUGIN, limit = 1) }
        assertCancelled { store.entriesOfGuild(PLUGIN, GUILD, limit = 1) }

        assertEquals(0, runs.get())
        assertEquals(Result.success("before"), store.read(KEY))
    }
    //endregion

    // Nothing but a transform throws this. Its class is compared and not the instance, because the coroutine library
    // can hand the caller of a store on another dispatcher a copy.
    private class TransformFailed : RuntimeException()

    private companion object {
        val PLUGIN = PluginId("reactionroles")
        val OTHER = PluginId("trivia")
        val GUILD = GuildId(20)
        val KEY = KvKey(PLUGIN, KvOwner.Global, "text")

        // How many updates run at once.
        const val UPDATES = 100

        val LIMITS_OUT_OF_RANGE = listOf(Int.MIN_VALUE, -1, 0, MAX_PAGE_LIMIT + 1, Int.MAX_VALUE)

        // In UTF-8 byte order. The last two are where UTF-16 order differs: U+FF5E sorts before U+1F600, whose first
        // UTF-16 unit is the smaller one.
        val TEXTS_IN_ORDER = listOf("A", "a", "a1", "ab", "b", "\u00E9", "\uFF5E", "\uD83D\uDE00")

        fun key(owner: KvOwner, text: String): KvKey = KvKey(PLUGIN, owner, text)

        // Every page of a scan of [PLUGIN], up to and with the first one shorter than [limit].
        suspend fun PluginKvStore.pagesOfPlugin(limit: Int): List<List<KvEntry>> =
            pages(limit) { entriesOfPlugin(PLUGIN, it, limit) }

        // Every page of a scan of [GUILD], up to and with the first one shorter than [limit].
        suspend fun PluginKvStore.pagesOfGuild(limit: Int): List<List<KvEntry>> =
            pages(limit) { entriesOfGuild(PLUGIN, GUILD, it, limit) }

        suspend fun pages(limit: Int, read: suspend (KvKey?) -> Result<List<KvEntry>>): List<List<KvEntry>> =
            buildList {
                do {
                    val page = read(lastOrNull()?.last()?.key).getOrThrow()
                    add(page)
                } while (page.size == limit)
            }
    }
}
