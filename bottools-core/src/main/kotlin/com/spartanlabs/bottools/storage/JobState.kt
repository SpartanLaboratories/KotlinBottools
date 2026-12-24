package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.JobId
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

/**
 * Where one background job stands, as a [JobStateStore] keeps it.
 *
 * @property job the job.
 * @property nextDueAt when the job is due next; [RecordedTime.NotYet] until a success or a failure is first recorded.
 * @property lastStartedAt when the job last started; [RecordedTime.NotYet] for a job whose start was never recorded.
 * @property lastSucceededAt when the job last succeeded; [RecordedTime.NotYet] for a job that never did.
 * @property consecutiveFailures how many failures were recorded since the last success, or since the beginning for a
 *   job that never succeeded; `0` for a job that never ran.
 * @property cursor a text the job gives meaning to, such as how far it has read: of any length, with no U+0000 and no
 *   unpaired surrogate. The empty text means none, and is what a job that never succeeded has.
 * @throws IllegalArgumentException if [consecutiveFailures] is negative or [cursor] breaks its rule; the message never
 *   holds the cursor.
 */
public class JobState(
    public val job: JobId,
    public val nextDueAt: RecordedTime,
    public val lastStartedAt: RecordedTime,
    public val lastSucceededAt: RecordedTime,
    public val consecutiveFailures: Int,
    public val cursor: String,
) {

    init {
        require(consecutiveFailures >= 0) { "The consecutive failures must not be negative" }
        StoredText.requireStorable(cursor, "A cursor")
    }

    /**
     * Compares by every property.
     *
     * @param other the value to compare with.
     * @return `true` if [other] is a [JobState] whose properties all equal this one's.
     */
    override fun equals(other: Any?): Boolean = other is JobState &&
        job == other.job &&
        nextDueAt == other.nextDueAt &&
        lastStartedAt == other.lastStartedAt &&
        lastSucceededAt == other.lastSucceededAt &&
        consecutiveFailures == other.consecutiveFailures &&
        cursor == other.cursor

    /**
     * A hash that agrees with [equals].
     *
     * @return the hash of every property.
     */
    override fun hashCode(): Int =
        Objects.hash(job, nextDueAt, lastStartedAt, lastSucceededAt, consecutiveFailures, cursor)

    /**
     * The state without its [cursor], whose content only the job knows and which does not belong in a log.
     *
     * @return a text that holds every property but [cursor].
     */
    override fun toString(): String =
        "JobState(job=$job, nextDueAt=$nextDueAt, lastStartedAt=$lastStartedAt, lastSucceededAt=$lastSucceededAt, " +
            "consecutiveFailures=$consecutiveFailures)"
}
