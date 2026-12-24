package com.spartanlabs.bottools.storage

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Instant
//endregion

/**
 * A position in the scan of [SubscriptionStore.subscriptionsDue]: a time and a key. [Subscription.duePosition] gives
 * that of a subscription.
 *
 * It need not be the position of a stored subscription, so a scan goes on from it when the subscription is gone, and
 * after a restart.
 *
 * @param dueAt the next poll time to go on after; its part below a millisecond is dropped.
 * @property key the key to go on after, among the subscriptions with that next poll time.
 */
public class DuePosition(dueAt: Instant, public val key: SubscriptionKey) {

    /** The next poll time to go on after, in whole milliseconds. */
    public val dueAt: Instant = dueAt.toWholeMilliseconds()

    /**
     * Compares by every property.
     *
     * @param other the value to compare with.
     * @return `true` if [other] is a [DuePosition] whose properties all equal this one's.
     */
    override fun equals(other: Any?): Boolean = other is DuePosition && dueAt == other.dueAt && key == other.key

    /**
     * A hash that agrees with [equals].
     *
     * @return the hash of every property.
     */
    override fun hashCode(): Int = Objects.hash(dueAt, key)

    /**
     * The position without the target of its [key], which can hold a secret and does not belong in a log.
     *
     * @return a text that holds [dueAt], and the [key] as it prints itself.
     */
    override fun toString(): String = "DuePosition(dueAt=$dueAt, key=$key)"
}
