package com.spartanlabs.testing.support.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.JobId
import com.spartanlabs.bottools.storage.DataSetName
import com.spartanlabs.bottools.storage.JobState
import com.spartanlabs.bottools.storage.JobStateStore
import com.spartanlabs.bottools.storage.RecordedTime
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration.Companion.hours
import kotlin.time.Duration.Companion.nanoseconds
import kotlin.time.Instant
// 3.2.2 Kotlinx extensions
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.async
import kotlinx.coroutines.awaitAll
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
 * The contract of [JobStateStore], as tests that every implementation passes: the first record of any kind makes a
 * job's state; each record changes what it says it does and nothing else; failures recorded at once are each counted; a
 * time is kept in whole milliseconds; a cursor comes back as it was given, and one that a store could change is
 * refused; one job's records leave the others alone; and a cancelled caller changes nothing.
 *
 * An implementation runs it with a subclass that overrides [openStore]. Each test opens its own store and none waits
 * for time to pass. The subclass closes what it opened.
 */
abstract class JobStateStoreContract {

    /**
     * Opens the store under test, empty. Each test calls it once.
     *
     * @return a store that holds nothing.
     */
    protected abstract suspend fun openStore(): JobStateStore

    //region recording
    @Test
    fun `reading a job that never ran is NotFound`() = runTest {
        val store = openStore()
        store.recordStart(JobId("other"), T1).getOrThrow()

        assertNotFound(DataSetName.JobStates, store.read(JOB))
    }

    @Test
    fun `the first start makes the state`() = runTest {
        val store = openStore()

        assertEquals(Result.success(Unit), store.recordStart(JOB, T1))
        assertEquals(Result.success(state(lastStartedAt = at(T1))), store.read(JOB))
    }

    @Test
    fun `the first success makes the state`() = runTest {
        val store = openStore()
        val expected = state(nextDueAt = at(T2), lastSucceededAt = at(T1), cursor = "cursor")

        assertEquals(Result.success(Unit), store.recordSuccess(JOB, T1, T2, "cursor"))
        assertEquals(Result.success(expected), store.read(JOB))
    }

    @Test
    fun `the first failure makes the state`() = runTest {
        val store = openStore()
        val expected = state(nextDueAt = at(T2), consecutiveFailures = 1)

        assertEquals(Result.success(expected), store.recordFailure(JOB, T2))
        assertEquals(Result.success(expected), store.read(JOB))
    }

    @Test
    fun `a start changes the last start only`() = runTest {
        val store = openStore()
        store.recordSuccess(JOB, T1, T2, "cursor").getOrThrow()
        assertTrue(store.recordFailure(JOB, T3).isSuccess)

        store.recordStart(JOB, T4).getOrThrow()

        assertEquals(Result.success(state(at(T3), at(T4), at(T1), 1, "cursor")), store.read(JOB))
    }

    @Test
    fun `each failure adds one, stores the next due time and keeps the rest`() = runTest {
        val store = openStore()
        val first = state(at(T4), at(T1), at(T2), 1, "cursor")
        val second = state(at(T5), at(T1), at(T2), 2, "cursor")
        store.recordStart(JOB, T1).getOrThrow()
        store.recordSuccess(JOB, T2, T3, "cursor").getOrThrow()

        assertEquals(Result.success(first), store.recordFailure(JOB, T4))
        assertEquals(Result.success(second), store.recordFailure(JOB, T5))
        assertEquals(Result.success(second), store.read(JOB))
    }

    @Test
    fun `failures recorded at once are each counted, and each call returns its own count`() = runTest {
        val store = openStore()

        val counts = withContext(Dispatchers.Default) {
            List(FAILURES) { async { store.recordFailure(JOB, T1).getOrThrow().consecutiveFailures } }.awaitAll()
        }

        assertEquals((1..FAILURES).toList(), counts.sorted())
        assertEquals(FAILURES, store.read(JOB).getOrThrow().consecutiveFailures)
    }

    @Test
    fun `a success ends the failures and takes the place of the due time and the cursor`() = runTest {
        val store = openStore()
        store.recordStart(JOB, T1).getOrThrow()
        store.recordSuccess(JOB, T1, T2, "before").getOrThrow()
        assertTrue(store.recordFailure(JOB, T3).isSuccess)

        store.recordSuccess(JOB, T4, T5, "").getOrThrow()

        assertEquals(Result.success(state(at(T5), at(T1), at(T4), 0, "")), store.read(JOB))
    }

    @Test
    fun `a time is stored in whole milliseconds`() = runTest {
        val store = openStore()
        // The most that can stand below a millisecond, so a store that rounds it up is a millisecond off.
        val finer = 999_999.nanoseconds
        store.recordStart(JOB, T1 + finer).getOrThrow()
        store.recordSuccess(JOB, T2 + finer, T3 + finer, "").getOrThrow()

        assertEquals(Result.success(state(at(T3), at(T1), at(T2))), store.read(JOB))
    }

    @Test
    fun `a cursor is returned as it was given, whatever its length`() = runTest {
        val store = openStore()

        // No limit applies, so the last text is far longer than any key: 100,000 characters, 400,000 bytes in UTF-8.
        (STORABLE_TEXTS + "\uD83D\uDE00".repeat(100_000)).forEach { cursor ->
            store.recordSuccess(JOB, T1, T2, cursor).getOrThrow()

            assertEquals(cursor, store.read(JOB).getOrThrow().cursor)
        }
    }

    @Test
    fun `a cursor that a store could change is refused and the state stays`() = runTest {
        val store = openStore()
        store.recordSuccess(JOB, T1, T2, "before").getOrThrow()
        val before = store.read(JOB)

        UNSTORABLE_TEXTS.forEach { cursor ->
            assertFailsWith<IllegalArgumentException> { store.recordSuccess(JOB, T3, T4, cursor) }
            assertEquals(before, store.read(JOB))
        }
    }

    @Test
    fun `a job's records change no other job`() = runTest {
        val store = openStore()
        val other = JobId("other")
        store.recordStart(other, T1).getOrThrow()
        val before = store.read(other)

        store.recordStart(JOB, T2).getOrThrow()
        assertTrue(store.recordFailure(JOB, T3).isSuccess)

        assertEquals(before, store.read(other))
    }
    //endregion

    //region clear
    @Test
    fun `clear says whether there was a state and leaves every other one`() = runTest {
        val store = openStore()
        val other = JobId("other")
        listOf(JOB, other).forEach { assertTrue(store.recordFailure(it, T1).isSuccess) }

        assertEquals(Result.success(true), store.clear(JOB))
        assertEquals(Result.success(false), store.clear(JOB))
        assertNotFound(DataSetName.JobStates, store.read(JOB))
        assertEquals(1, store.read(other).getOrThrow().consecutiveFailures)
        assertEquals(1, store.recordFailure(JOB, T2).getOrThrow().consecutiveFailures)
    }
    //endregion

    //region cancellation
    @Test
    fun `a cancelled caller reads nothing and changes nothing`() = runTest {
        val store = openStore()
        val expected = state(nextDueAt = at(T2), lastSucceededAt = at(T1), cursor = "cursor")
        store.recordSuccess(JOB, T1, T2, "cursor").getOrThrow()

        assertCancelled { store.recordStart(JOB, T3) }
        assertCancelled { store.recordSuccess(JOB, T3, T4, "") }
        assertCancelled { store.recordFailure(JOB, T3) }
        assertCancelled { store.clear(JOB) }
        assertCancelled { store.read(JOB) }

        assertEquals(Result.success(expected), store.read(JOB))
    }
    //endregion

    private companion object {
        val JOB = JobId("poll.dota2")

        // How many failures are recorded at once.
        const val FAILURES = 100

        val T1 = Instant.parse("2026-12-24T10:00:00.123Z")
        val T2 = T1 + 1.hours
        val T3 = T2 + 1.hours
        val T4 = T3 + 1.hours
        val T5 = T4 + 1.hours

        fun at(time: Instant): RecordedTime = RecordedTime.At(time)

        fun state(
            nextDueAt: RecordedTime = RecordedTime.NotYet,
            lastStartedAt: RecordedTime = RecordedTime.NotYet,
            lastSucceededAt: RecordedTime = RecordedTime.NotYet,
            consecutiveFailures: Int = 0,
            cursor: String = "",
        ): JobState = JobState(JOB, nextDueAt, lastStartedAt, lastSucceededAt, consecutiveFailures, cursor)
    }
}
