package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.id.JobId
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Instant
//endregion

/**
 * Keeps where each background job stands: one [JobState] for each [JobId].
 *
 * A job's state is made by the first record of it. Until then the job has no due time, no start, no success, no
 * failures and an empty cursor, and each record changes only what it says it does.
 *
 * **What a caller relies on.**
 * - Each call is one complete unit of work, applied whole or not at all, and calls may be made at the same time from
 *   any thread, so failures recorded at once are each counted.
 * - Where the work of a call runs is the implementation's choice; the caller resumes in its own coroutine context.
 * - An expected failure is in the [Result] and is a [StorageException]. Only [read] returns
 *   [StorageException.NotFound].
 * - The store has no clock: every time is passed in. A time is kept in whole milliseconds; the part below is dropped.
 * - A cursor has any length, the empty text included, and is returned as it was given. One that holds U+0000 or an
 *   unpaired surrogate is refused with [IllegalArgumentException], thrown and never in the [Result], and nothing is
 *   written.
 * - A call from a cancelled coroutine throws its
 *   [CancellationException][kotlin.coroutines.cancellation.CancellationException] and applies nothing, reads included.
 *   A call cancelled while it runs may or may not have been applied, so a caller that must know reads again.
 *
 * **What an implementer keeps to.**
 * - All of the above.
 * - A cursor is checked by building the [JobState] that carries it, before anything is written.
 * - A stored job id is built through [JobId.parse][JobId.Companion.parse], and a stored row that a name or [JobState]
 *   refuses is reported as [StorageException.Corrupt].
 * - A failure is one of the six kinds of [StorageException] or a subclass of one, never a bare failure of the driver.
 *
 * **Stable Core (call), Experimental (implement).** Implementing or delegating to this interface needs
 * `@OptIn(ExperimentalForInheritanceBotToolsApi::class)`; calling it and passing it are Stable Core, and the supplied
 * [InMemoryStorage] needs no opt-in.
 */
@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface JobStateStore {

    /**
     * The state of [job].
     *
     * @param job the job whose state to read.
     * @return `Result.success` of the state, or `Result.failure` of a [StorageException]: [StorageException.NotFound]
     *   of [DataSetName.JobStates] when nothing was recorded for the job, as for one that never ran.
     */
    public suspend fun read(job: JobId): Result<JobState>

    /**
     * Records that [job] started. Only [JobState.lastStartedAt] changes.
     *
     * @param job the job that started.
     * @param now when it started.
     * @return a success once the start is recorded, or `Result.failure` of a [StorageException].
     */
    public suspend fun recordStart(job: JobId, now: Instant): Result<Unit>

    /**
     * Records that [job] succeeded: the time, the next due time and the cursor are stored, and
     * [JobState.consecutiveFailures] is 0 again. [JobState.lastStartedAt] stays.
     *
     * @param job the job that succeeded.
     * @param now when it succeeded.
     * @param nextDueAt when the job is due next.
     * @param cursor the cursor from now on. It always takes the place of the one before; the empty text means none.
     * @return a success once all of it is recorded, or `Result.failure` of a [StorageException].
     * @throws IllegalArgumentException if [cursor] holds U+0000 or an unpaired surrogate; the message never holds it.
     */
    public suspend fun recordSuccess(job: JobId, now: Instant, nextDueAt: Instant, cursor: String): Result<Unit>

    /**
     * Records that [job] failed: [JobState.consecutiveFailures] is one more and the next due time is stored, in one
     * step. The last start, the last success and the cursor stay.
     *
     * The due time is stored with the failure, so a bot that restarts waits out the delay after a failure instead of
     * running the job at once.
     *
     * @param job the job that failed. When nothing is recorded for it, its state is made with one failure.
     * @param nextDueAt when the job is due next.
     * @return `Result.success` of the updated state, whose count includes this failure, or `Result.failure` of a
     *   [StorageException].
     */
    public suspend fun recordFailure(job: JobId, nextDueAt: Instant): Result<JobState>

    /**
     * Removes the state of [job]. The next record of the job starts from nothing.
     *
     * @param job the job whose state to remove.
     * @return `Result.success` of `true` when a state was removed and of `false` when there was none, or
     *   `Result.failure` of a [StorageException].
     */
    public suspend fun clear(job: JobId): Result<Boolean>
}
