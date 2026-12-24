package com.spartanlabs.testing.component.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.PluginId
import com.spartanlabs.bottools.id.SubscriptionKind
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.bottools.storage.DuePosition
import com.spartanlabs.bottools.storage.InMemoryStorage
import com.spartanlabs.bottools.storage.KvKey
import com.spartanlabs.bottools.storage.KvOwner
import com.spartanlabs.bottools.storage.StorageException
import com.spartanlabs.bottools.storage.Subscription
import com.spartanlabs.bottools.storage.SubscriptionKey
import com.spartanlabs.bottools.storage.SubscriptionStore
import com.spartanlabs.bottools.storage.SubscriptionSubject
import com.spartanlabs.bottools.storage.dueSubscriptionPages
import com.spartanlabs.bottools.storage.guildEntryPages
import com.spartanlabs.bottools.storage.guildSubscriptionPages
import com.spartanlabs.bottools.storage.pluginEntryPages
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.coroutines.cancellation.CancellationException
import kotlin.time.Duration.Companion.hours
import kotlin.time.Duration.Companion.seconds
import kotlin.time.Instant
// 3.2.2 Kotlinx extensions
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.buffer
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.flow.toList
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertSame
import kotlin.test.assertTrue
import kotlinx.coroutines.test.runTest
//endregion

/**
 * Component tests - the page helpers over [InMemoryStorage]: each emits the pages of its scan in order, reads nothing
 * before it is collected, ends on a short page or a failure, and lets what the store throws reach the collector.
 */
@OptIn(ExperimentalBotToolsApi::class)
class StoragePagesTest {

    //region The pages
    @Test
    fun `each helper emits every page of its scan in order`() = runTest {
        val storage = InMemoryStorage()
        val keys = storage.subscribeAll(5)
        val entries = List(5) { KvKey(PLUGIN, KvOwner.Guild(GUILD), "text $it") }
        entries.forEach { storage.put(it, "value").getOrThrow() }

        assertEquals(keys.chunked(2), storage.dueSubscriptionPages(KIND, T1, 2).keys())
        assertEquals(keys.chunked(2), storage.guildSubscriptionPages(GUILD, 2).keys())
        assertEquals(entries.chunked(2), storage.pluginEntryPages(PLUGIN, 2).map { it.key })
        assertEquals(entries.chunked(2), storage.guildEntryPages(PLUGIN, GUILD, 2).map { it.key })
    }

    @Test
    fun `a full last page is not followed by an empty one, and an empty scan emits nothing`() = runTest {
        val storage = InMemoryStorage()
        assertEquals(emptyList(), storage.dueSubscriptionPages(KIND, T1).toList())

        val keys = storage.subscribeAll(4)

        assertEquals(keys.chunked(2), storage.dueSubscriptionPages(KIND, T1, 2).keys())
    }

    @Test
    fun `a page has 100 elements unless another size is given`() = runTest {
        val storage = InMemoryStorage()
        // One more than the default size of 100, so a second page of one follows; 101 is no bound itself.
        storage.subscribeAll(101)
        repeat(101) { storage.put(KvKey(PLUGIN, KvOwner.Guild(GUILD), "text $it"), "value").getOrThrow() }
        val sizes = listOf(100, 1)

        assertEquals(sizes, storage.dueSubscriptionPages(KIND, T1).keys().map { it.size })
        assertEquals(sizes, storage.guildSubscriptionPages(GUILD).keys().map { it.size })
        assertEquals(sizes, storage.pluginEntryPages(PLUGIN).map { it.key }.map { it.size })
        assertEquals(sizes, storage.guildEntryPages(PLUGIN, GUILD).map { it.key }.map { it.size })
    }

    @Test
    fun `the entry helpers leave out another plugin's entries, and the guild helper another guild's`() = runTest {
        val storage = InMemoryStorage()
        val ofGuild = listOf(
            KvKey(PLUGIN, KvOwner.Guild(GUILD), "a"),
            KvKey(PLUGIN, KvOwner.Member(GUILD, UserId(1)), "b"),
        )
        val elsewhere = KvKey(PLUGIN, KvOwner.Guild(GuildId(2)), "c")
        val ofAnotherPlugin = KvKey(PluginId("trivia"), KvOwner.Guild(GUILD), "d")
        (ofGuild + elsewhere + ofAnotherPlugin).forEach { storage.put(it, "value").getOrThrow() }

        assertEquals(listOf(ofGuild + elsewhere), storage.pluginEntryPages(PLUGIN, 10).map { it.key })
        assertEquals(listOf(ofGuild), storage.guildEntryPages(PLUGIN, GUILD, 10).map { it.key })
    }
    //endregion

    //region The size of a page
    @Test
    fun `a size out of range is refused at the call`() {
        val storage = InMemoryStorage()

        // One below and one above the sizes allowed, 1 to 1000.
        listOf(0, 1001).forEach { size ->
            assertFailsWith<IllegalArgumentException> { storage.dueSubscriptionPages(KIND, T1, size) }
            assertFailsWith<IllegalArgumentException> { storage.guildSubscriptionPages(GUILD, size) }
            assertFailsWith<IllegalArgumentException> { storage.pluginEntryPages(PLUGIN, size) }
            assertFailsWith<IllegalArgumentException> { storage.guildEntryPages(PLUGIN, GUILD, size) }
        }
    }
    //endregion

    //region Failures
    @Test
    fun `a failure is emitted once and ends the scan`() = runTest {
        val storage = InMemoryStorage()
        val failure = StorageException.Busy(5.seconds)
        val store = Watched(storage, failAt = 2, failure)
        storage.subscribeAll(4)

        val pages = store.dueSubscriptionPages(KIND, T1, 2).toList()

        assertEquals(2, pages.size)
        assertTrue(pages.first().isSuccess)
        assertEquals(Result.failure(failure), pages.last())
        assertEquals(2, store.reads.size)
    }

    @Test
    fun `a failure of the first page is the only element`() = runTest {
        val storage = InMemoryStorage()
        val failure = StorageException.Busy(5.seconds)
        val store = Watched(storage, failAt = 1, failure)
        storage.subscribeAll(4)

        assertEquals(listOf(Result.failure(failure)), store.dueSubscriptionPages(KIND, T1, 2).toList())
        assertEquals(1, store.reads.size)
    }

    @Test
    fun `what the store throws reaches the collector after the pages before it`() = runTest {
        val storage = InMemoryStorage()
        val keys = storage.subscribeAll(4)

        listOf(CancellationException("cancelled"), IllegalStateException("broken")).forEach { thrown ->
            val met = mutableListOf<SubscriptionKey>()

            val caught = assertFailsWith<IllegalStateException> {
                ThrowingAfterOnePage(storage, thrown).dueSubscriptionPages(KIND, T1, 2).collect { page ->
                    met += page.getOrThrow().map { it.key }
                }
            }

            assertSame(thrown, caught)
            assertEquals(keys.take(2), met)
        }
    }
    //endregion

    //region Collecting
    @Test
    fun `nothing is read before the flow is collected, each collection starts over and one that stops reads no more`() =
        runTest {
            val storage = InMemoryStorage()
            val store = Watched(storage)
            val keys = storage.subscribeAll(4)

            val pages = store.dueSubscriptionPages(KIND, T1, 2)
            assertEquals(emptyList(), store.reads)

            repeat(2) { assertEquals(keys.take(2), pages.first().getOrThrow().map(Subscription::key)) }
            assertEquals(listOf<DuePosition?>(null, null), store.reads)
        }

    @Test
    fun `a collector that records each row meets every row once`() = runTest {
        val storage = InMemoryStorage()
        val keys = storage.subscribeAll(5)
        val met = mutableListOf<SubscriptionKey>()

        storage.dueSubscriptionPages(KIND, T1, 2).collect { page ->
            page.getOrThrow().forEach {
                met += it.key
                storage.recordSuccess(it.key, T1, T1 + 1.hours, "").getOrThrow()
            }
        }

        assertEquals(keys, met)
    }

    @Test
    fun `a buffered collector that records each row meets every row once`() = runTest {
        val storage = InMemoryStorage()
        val store = Watched(storage)
        val keys = storage.subscribeAll(5)
        val met = mutableListOf<SubscriptionKey>()
        val readBefore = mutableListOf<Int>()

        store.dueSubscriptionPages(KIND, T1, 2).buffer().collect { page ->
            readBefore += store.reads.size
            page.getOrThrow().forEach {
                met += it.key
                storage.recordSuccess(it.key, T1, T1 + 1.hours, "").getOrThrow()
            }
        }

        assertEquals(keys, met)
        // The buffer read every page before the first one was collected.
        assertEquals(listOf(3, 3, 3), readBefore)
    }

    @Test
    fun `every page of a due scan is read with the now that was given`() = runTest {
        val storage = InMemoryStorage()
        val store = Watched(storage)
        val now = T1 + 1.hours
        storage.subscribeAll(5)

        assertEquals(3, store.dueSubscriptionPages(KIND, now, 2).toList().size)

        assertEquals(listOf(now, now, now), store.readAt)
    }
    //endregion

    // Passes every call on to [storage], notes each due read, and fails the one numbered [failAt] with [failure].
    @OptIn(ExperimentalForInheritanceBotToolsApi::class)
    private class Watched(
        private val storage: SubscriptionStore,
        private val failAt: Int = 0,
        private val failure: Throwable = IllegalStateException(),
    ) : SubscriptionStore by storage {

        val reads = mutableListOf<DuePosition?>()
        val readAt = mutableListOf<Instant>()

        override suspend fun subscriptionsDue(
            kind: SubscriptionKind,
            now: Instant,
            after: DuePosition?,
            limit: Int,
        ): Result<List<Subscription>> {
            readAt += now
            reads += after
            if (reads.size == failAt) return Result.failure(failure)
            return storage.subscriptionsDue(kind, now, after, limit)
        }
    }

    // Passes every call on to [storage], and throws [thrown] from a due read that has a position.
    @OptIn(ExperimentalForInheritanceBotToolsApi::class)
    private class ThrowingAfterOnePage(
        private val storage: SubscriptionStore,
        private val thrown: Throwable,
    ) : SubscriptionStore by storage {

        override suspend fun subscriptionsDue(
            kind: SubscriptionKind,
            now: Instant,
            after: DuePosition?,
            limit: Int,
        ): Result<List<Subscription>> =
            if (after == null) storage.subscriptionsDue(kind, now, limit = limit) else throw thrown
    }

    private companion object {
        val T1 = Instant.parse("2026-12-24T10:00:00Z")
        val GUILD = GuildId(1)
        val KIND = SubscriptionKind("news")
        val PLUGIN = PluginId("reputation")

        suspend fun InMemoryStorage.subscribeAll(count: Int): List<SubscriptionKey> {
            val keys = List(count) { SubscriptionKey(GUILD, ChannelId(1L + it), KIND, "target") }
            keys.forEach { assertTrue(subscribe(it, SubscriptionSubject.Nobody, T1).isSuccess) }
            return keys
        }

        suspend fun Flow<Result<List<Subscription>>>.keys(): List<List<SubscriptionKey>> = map { it.key }

        suspend fun <T, R> Flow<Result<List<T>>>.map(of: (T) -> R): List<List<R>> =
            toList().map { page -> page.getOrThrow().map(of) }
    }
}
