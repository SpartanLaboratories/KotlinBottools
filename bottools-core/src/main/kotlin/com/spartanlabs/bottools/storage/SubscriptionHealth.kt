package com.spartanlabs.bottools.storage

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Instant
//endregion

/**
 * How the polling of one subscription of a [SubscriptionStore] has gone, and when it is polled next.
 *
 * @property lastPolledAt when an outcome, a success or a failure, was last recorded; [RecordedTime.NotYet] before the
 *   first.
 * @property lastSucceededAt when a success was last recorded; [RecordedTime.NotYet] before the first.
 * @param nextPollAt the earliest time the subscription is due; its part below a millisecond is dropped.
 * @property consecutiveFailures how many failures were recorded since the last success or resume, or since the
 *   subscription was made when there was neither.
 * @property lastError the error of the last failure, or the reason of a pause: of any length, with no U+0000 and no
 *   unpaired surrogate. The empty text means none. It is stored as it was given, so whoever records it leaves secrets
 *   out.
 * @property paused whether polling is paused. A paused subscription is in no read of what is due and stays in the list
 *   of its guild.
 * @throws IllegalArgumentException if [consecutiveFailures] is negative or [lastError] breaks its rule; the message
 *   never holds the error.
 */
public class SubscriptionHealth(
    public val lastPolledAt: RecordedTime,
    public val lastSucceededAt: RecordedTime,
    nextPollAt: Instant,
    public val consecutiveFailures: Int,
    public val lastError: String,
    public val paused: Boolean,
) {

    /** The earliest time the subscription is due, in whole milliseconds. */
    public val nextPollAt: Instant = nextPollAt.toWholeMilliseconds()

    init {
        require(consecutiveFailures >= 0) { "The consecutive failures must not be negative" }
        StoredText.requireStorable(lastError, "An error")
    }

    /**
     * Compares by every property.
     *
     * @param other the value to compare with.
     * @return `true` if [other] is a [SubscriptionHealth] whose properties all equal this one's.
     */
    override fun equals(other: Any?): Boolean = other is SubscriptionHealth &&
        lastPolledAt == other.lastPolledAt &&
        lastSucceededAt == other.lastSucceededAt &&
        nextPollAt == other.nextPollAt &&
        consecutiveFailures == other.consecutiveFailures &&
        lastError == other.lastError &&
        paused == other.paused

    /**
     * A hash that agrees with [equals].
     *
     * @return the hash of every property.
     */
    override fun hashCode(): Int =
        Objects.hash(lastPolledAt, lastSucceededAt, nextPollAt, consecutiveFailures, lastError, paused)

    /**
     * The health without its [lastError], which can hold a secret and does not belong in a log.
     *
     * @return a text that holds every property but [lastError].
     */
    override fun toString(): String =
        "SubscriptionHealth(lastPolledAt=$lastPolledAt, lastSucceededAt=$lastSucceededAt, nextPollAt=$nextPollAt, " +
            "consecutiveFailures=$consecutiveFailures, paused=$paused)"
}
