package com.spartanlabs.testing.nonfunctional.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.JobId
import com.spartanlabs.bottools.id.PluginId
import com.spartanlabs.bottools.id.SubscriptionKind
import com.spartanlabs.bottools.storage.DuePosition
import com.spartanlabs.bottools.storage.InMemoryStorage
import com.spartanlabs.bottools.storage.KvKey
import com.spartanlabs.bottools.storage.KvOwner
import com.spartanlabs.bottools.storage.MAX_PAGE_LIMIT
import com.spartanlabs.bottools.storage.Subscription
import com.spartanlabs.bottools.storage.SubscriptionKey
import com.spartanlabs.bottools.storage.SubscriptionSubject
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.concurrent.Callable
import java.util.concurrent.Executors
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Instant
// 3.2.2 Kotlinx extensions
import kotlinx.coroutines.runBlocking
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue
//endregion

/**
 * Non-functional tests - [InMemoryStorage] under threads and size: calls from eight threads lose nothing and tear no
 * page, and a page costs the same however many rows come after it or before it, and however many paused ones a due read
 * leaves out.
 *
 * The cost cases compare two figures measured in the same rounds, never a time against a fixed limit, so a slower or
 * busier machine slows both.
 */
class InMemoryStorageNonFunctionalTest {

    //region Calls from many threads
    @Test
    fun `calls from many threads lose nothing and tear no page`() {
        val storage = InMemoryStorage()
        // The shared subscription and a page of others, due one millisecond apart.
        runBlocking {
            repeat(PAGE + 1) {
                assertTrue(storage.subscribe(subscription(it), SubscriptionSubject.Nobody, millis(it)).isSuccess)
            }
        }
        val pool = Executors.newFixedThreadPool(THREADS)

        try {
            val work = List(THREADS) { thread -> Callable { runBlocking { storage.useFrom(thread) } } }

            pool.invokeAll(work).forEach { it.get() }
        } finally {
            pool.shutdownNow()
        }

        runBlocking {
            assertEquals(THREADS * CALLS, storage.read(JOB).getOrThrow().consecutiveFailures)
            assertEquals(THREADS * CALLS, storage.read(SHARED).getOrThrow().health.consecutiveFailures)
            // Each thread removes the entry of every second call again, so half of all entries stay.
            assertEquals(THREADS * CALLS / 2, storage.entriesOfPlugin(PLUGIN, limit = MAX_PAGE_LIMIT).getOrThrow().size)
        }
    }
    //endregion

    //region The cost of a page
    @Test
    fun `a page costs the same however many rows come after it`() {
        val pages = listOf<suspend (InMemoryStorage) -> Int>(
            { it.entriesOfPlugin(PLUGIN, limit = PAGE).getOrThrow().size },
            // One more than the guild holds, so that the scan has to notice where the guild ends.
            { it.entriesOfGuild(PLUGIN, GUILD, limit = PAGE + 1).getOrThrow().size },
            // One more than are due, so that the read has to notice where the due rows end.
            { it.subscriptionsDue(KIND, DUE, limit = PAGE + 1).getOrThrow().size },
            { it.subscriptionsOf(GUILD, limit = PAGE).getOrThrow().size },
            { it.subscriptionsDue(KIND, DUE, after = BEFORE_DUE, limit = PAGE).getOrThrow().size },
            { it.subscriptionsOf(GUILD, after = subscription(0), limit = PAGE).getOrThrow().size },
        )
        // A hundred times as many rows after the page: a cost that grew with them would show far above MAX_RATIO.
        val small = storageOf(after = PAGE * 10)
        val large = storageOf(after = PAGE * 1_000)

        pages.forEach { page -> assertCostAlike({ page(small) }, { page(large) }) }
    }

    @Test
    fun `a page costs the same however many rows come before it`() {
        // Each reads the page after a position that has the given number of rows up to and with it.
        val pages = listOf<suspend InMemoryStorage.(Int) -> Int>(
            { entriesOfPlugin(PLUGIN, after = deepKey(it - 1), limit = PAGE).getOrThrow().size },
            { entriesOfGuild(PLUGIN, GUILD, after = deepKey(it - 1), limit = PAGE).getOrThrow().size },
            { subscriptionsDue(KIND, DUE, DuePosition(DUE, subscription(it - 1)), limit = PAGE).getOrThrow().size },
            { subscriptionsOf(GUILD, after = subscription(it - 1), limit = PAGE).getOrThrow().size },
        )
        // A hundred times as many rows before the page: a scan that walked over them would show far above MAX_RATIO.
        val few = PAGE * 10
        val many = PAGE * 1_000
        val small = deepStorageOf(before = few)
        val large = deepStorageOf(before = many)

        pages.forEach { page -> assertCostAlike({ small.page(few) }, { large.page(many) }) }
    }

    @Test
    fun `a due page costs the same however many paused subscriptions it leaves out`() {
        // The paused ones would all come before the page: a read that skipped over them would show far above MAX_RATIO.
        val small = pausedStorageOf(paused = PAGE * 10)
        val large = pausedStorageOf(paused = PAGE * 1_000)

        assertCostAlike(
            { small.subscriptionsDue(KIND, DUE, limit = PAGE).getOrThrow().size },
            { large.subscriptionsDue(KIND, DUE, limit = PAGE).getOrThrow().size },
        )
    }
    //endregion

    //region Helpers
    // Asserts that a page of a large store costs no more than MAX_RATIO times the same page of a small one.
    private fun assertCostAlike(small: suspend () -> Int, large: suspend () -> Int) {
        repeat(WARM_UP) {
            measure(small)
            measure(large)
        }
        // The smallest of many rounds, taken in turns, is the least disturbed by whatever else the machine does.
        val rounds = List(MEASURED) { measure(small) to measure(large) }
        val ofSmall = rounds.minOf { it.first }
        val ofLarge = rounds.minOf { it.second }

        assertTrue(ofLarge <= MAX_RATIO * ofSmall, "$ofSmall ns beside few rows, $ofLarge ns beside many")
    }

    // One thread's share: a failure of a job and of the shared subscription, a page of due subscriptions, an entry that
    // stays and one that goes, and a page of entries read between them.
    private suspend fun InMemoryStorage.useFrom(thread: Int) {
        repeat(CALLS) { call ->
            val key = key(GUILD, "$thread.$call")

            assertTrue(recordFailure(JOB, DUE).isSuccess)
            // The next poll time moves the shared row among the others. It never pauses, so it stays due.
            assertTrue(recordFailure(SHARED, DUE, millis(call), "error", pauseAfter = Int.MAX_VALUE).isSuccess)
            val due = subscriptionsDue(KIND, millis(CALLS), limit = PAGE).getOrThrow()
            assertEquals(PAGE, due.size)
            assertEquals(due.map { it.key }.distinct(), due.map { it.key })
            val order = compareBy<Subscription>({ it.health.nextPollAt }, { it.key.channel.value })
            assertEquals(due.sortedWith(order), due)
            put(key, "value").getOrThrow()
            val page = entriesOfPlugin(PLUGIN, limit = PAGE).getOrThrow().map { it.key.text }
            assertEquals(page.distinct().sorted(), page)
            if (call % 2 == 0) assertEquals(Result.success(true), remove(key))
        }
    }

    // A store with one page of [GUILD]'s entries before [after] entries of another guild, and one page of its due
    // subscriptions before [after] more that are not due and are listed after them.
    private fun storageOf(after: Int): InMemoryStorage = InMemoryStorage().also { storage ->
        runBlocking {
            repeat(PAGE) { storage.put(key(GUILD, "text $it"), "value").getOrThrow() }
            repeat(after) { storage.put(key(NEXT_GUILD, "text $it"), "value").getOrThrow() }
            repeat(PAGE + after) {
                val nextPollAt = if (it < PAGE) DUE else LATER
                assertTrue(storage.subscribe(subscription(it), SubscriptionSubject.Nobody, nextPollAt).isSuccess)
            }
        }
    }

    // A store with [before] entries of [GUILD] and one page more, and as many due subscriptions.
    private fun deepStorageOf(before: Int): InMemoryStorage = InMemoryStorage().also { storage ->
        runBlocking {
            repeat(before + PAGE) {
                storage.put(deepKey(it), "value").getOrThrow()
                assertTrue(storage.subscribe(subscription(it), SubscriptionSubject.Nobody, DUE).isSuccess)
            }
        }
    }

    // A store with [paused] paused subscriptions, and one page of due ones that come after them in every order.
    private fun pausedStorageOf(paused: Int): InMemoryStorage = InMemoryStorage().also { storage ->
        runBlocking {
            repeat(paused + PAGE) {
                assertTrue(storage.subscribe(subscription(it), SubscriptionSubject.Nobody, DUE).isSuccess)
                if (it < paused) storage.pause(subscription(it), "reason").getOrThrow()
            }
        }
    }

    // How long a batch of the same page takes, in nanoseconds.
    private fun measure(page: suspend () -> Int): Long = runBlocking {
        val start = System.nanoTime()
        repeat(BATCH) { assertEquals(PAGE, page()) }
        System.nanoTime() - start
    }
    //endregion

    private companion object {
        val PLUGIN = PluginId("trivia")
        val GUILD = GuildId(1)
        val NEXT_GUILD = GuildId(2)
        val JOB = JobId("poll")
        val KIND = SubscriptionKind("news")
        val DUE = Instant.fromEpochMilliseconds(0)
        val LATER = Instant.fromEpochMilliseconds(1)
        val SHARED = subscription(0)

        // Just before the first due row, as an id is ordered by its signed Long, so that a whole page follows it.
        val BEFORE_DUE = DuePosition(DUE, SubscriptionKey(GUILD, ChannelId(-1), KIND, "target"))

        const val THREADS = 8
        const val CALLS = 200

        const val PAGE = 100
        const val BATCH = 200
        const val WARM_UP = 10
        const val MEASURED = 20

        // Far above what noise makes of two equal costs, and far below what a walk over every row after it costs.
        const val MAX_RATIO = 10

        fun key(guild: GuildId, text: String): KvKey = KvKey(PLUGIN, KvOwner.Guild(guild), text)

        // An entry of GUILD whose text is padded, so that a higher index is listed later.
        fun deepKey(index: Int): KvKey = key(GUILD, index.toString().padStart(length = 6, padChar = '0'))

        // A subscription of GUILD in a channel of its own; a higher index is listed later.
        fun subscription(index: Int): SubscriptionKey = SubscriptionKey(GUILD, ChannelId(1L + index), KIND, "target")

        fun millis(value: Int): Instant = Instant.fromEpochMilliseconds(value.toLong())
    }
}
