package com.spartanlabs.testing.nonfunctional.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.JobId
import com.spartanlabs.bottools.id.PluginId
import com.spartanlabs.bottools.storage.InMemoryStorage
import com.spartanlabs.bottools.storage.KvKey
import com.spartanlabs.bottools.storage.KvOwner
import com.spartanlabs.bottools.storage.MAX_PAGE_LIMIT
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
 * page, and a page costs the same however many entries come after it.
 *
 * The cost case compares two figures measured in the same rounds, never a time against a fixed limit, so a slower or
 * busier machine slows both.
 */
class InMemoryStorageNonFunctionalTest {

    @Test
    fun `calls from many threads lose nothing and tear no page`() {
        val storage = InMemoryStorage()
        val pool = Executors.newFixedThreadPool(THREADS)

        try {
            val work = List(THREADS) { thread -> Callable { runBlocking { storage.useFrom(thread) } } }

            pool.invokeAll(work).forEach { it.get() }
        } finally {
            pool.shutdownNow()
        }

        runBlocking {
            assertEquals(THREADS * CALLS, storage.read(JOB).getOrThrow().consecutiveFailures)
            // Each thread removes the entry of every second call again, so half of all entries stay.
            assertEquals(THREADS * CALLS / 2, storage.entriesOfPlugin(PLUGIN, limit = MAX_PAGE_LIMIT).getOrThrow().size)
        }
    }

    @Test
    fun `a page costs the same however many entries come after it`() {
        val pages = listOf<suspend (InMemoryStorage) -> Int>(
            { it.entriesOfPlugin(PLUGIN, limit = PAGE).getOrThrow().size },
            // One more than the guild holds, so that the scan has to notice where the guild ends.
            { it.entriesOfGuild(PLUGIN, GUILD, limit = PAGE + 1).getOrThrow().size },
        )
        // A hundred times as many entries after the page: a cost that grew with them would show far above MAX_RATIO.
        val small = storageOf(after = PAGE * 10)
        val large = storageOf(after = PAGE * 1_000)

        pages.forEach { page ->
            repeat(WARM_UP) {
                measure(small, page)
                measure(large, page)
            }
            // The smallest of many rounds, taken in turns, is the least disturbed by whatever else the machine does.
            val rounds = List(MEASURED) { measure(small, page) to measure(large, page) }
            val ofSmall = rounds.minOf { it.first }
            val ofLarge = rounds.minOf { it.second }

            assertTrue(ofLarge <= MAX_RATIO * ofSmall, "$ofSmall ns before few entries, $ofLarge ns before many")
        }
    }

    // One thread's share: a job's failure, an entry that stays and one that goes, and a page read between them.
    private suspend fun InMemoryStorage.useFrom(thread: Int) {
        repeat(CALLS) { call ->
            val key = key(GUILD, "$thread.$call")

            assertTrue(recordFailure(JOB, DUE).isSuccess)
            put(key, "value").getOrThrow()
            val page = entriesOfPlugin(PLUGIN, limit = PAGE).getOrThrow().map { it.key.text }
            assertEquals(page.distinct().sorted(), page)
            if (call % 2 == 0) assertEquals(Result.success(true), remove(key))
        }
    }

    // A store with one page of [GUILD]'s entries before [after] entries of another guild.
    private fun storageOf(after: Int): InMemoryStorage = InMemoryStorage().also { storage ->
        runBlocking {
            repeat(PAGE) { storage.put(key(GUILD, "text $it"), "value").getOrThrow() }
            repeat(after) { storage.put(key(NEXT_GUILD, "text $it"), "value").getOrThrow() }
        }
    }

    // How long a batch of the same page takes, in nanoseconds.
    private fun measure(storage: InMemoryStorage, page: suspend (InMemoryStorage) -> Int): Long = runBlocking {
        val start = System.nanoTime()
        repeat(BATCH) { assertEquals(PAGE, page(storage)) }
        System.nanoTime() - start
    }

    private companion object {
        val PLUGIN = PluginId("trivia")
        val GUILD = GuildId(1)
        val NEXT_GUILD = GuildId(2)
        val JOB = JobId("poll")
        val DUE = Instant.fromEpochMilliseconds(0)

        const val THREADS = 8
        const val CALLS = 200

        const val PAGE = 100
        const val BATCH = 200
        const val WARM_UP = 10
        const val MEASURED = 20

        // Far above what noise makes of two equal costs, and far below what a walk over every entry after it costs.
        const val MAX_RATIO = 10

        fun key(guild: GuildId, text: String): KvKey = KvKey(PLUGIN, KvOwner.Guild(guild), text)
    }
}
