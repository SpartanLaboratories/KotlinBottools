package com.spartanlabs.bottools.storage

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

/**
 * One subscription, as a [SubscriptionStore] keeps it: what a channel of a guild follows, the person it is about, how
 * far its poller has read and how the polling has gone.
 *
 * Neither this type nor a store's contract encrypts its texts, and [InMemoryStorage] holds them as they were given.
 *
 * @property key what the subscription is stored under.
 * @property subject the person it is about, if there is one.
 * @property cursor a text the poller gives meaning to, such as how far it has read: of any length, with no U+0000 and
 *   no unpaired surrogate. The empty text means none.
 * @property health how the polling has gone, and when the subscription is polled next.
 * @throws IllegalArgumentException if [cursor] breaks its rule; the message never holds it.
 */
public class Subscription(
    public val key: SubscriptionKey,
    public val subject: SubscriptionSubject,
    public val cursor: String,
    public val health: SubscriptionHealth,
) {

    init {
        StoredText.requireStorable(cursor, "A cursor")
    }

    /**
     * Where this subscription stands in the scan of [SubscriptionStore.subscriptionsDue]: its next poll time and its
     * [key].
     *
     * Take it from the subscription as the page returned it, before recording a poll of it. A recording moves the next
     * poll time, so the position of a subscription that was read again after it lies further on, and a scan that goes
     * on from there skips others.
     */
    public val duePosition: DuePosition get() = DuePosition(health.nextPollAt, key)

    /**
     * Compares by every property.
     *
     * @param other the value to compare with.
     * @return `true` if [other] is a [Subscription] whose properties all equal this one's.
     */
    override fun equals(other: Any?): Boolean = other is Subscription &&
        key == other.key &&
        subject == other.subject &&
        cursor == other.cursor &&
        health == other.health

    /**
     * A hash that agrees with [equals].
     *
     * @return the hash of every property.
     */
    override fun hashCode(): Int = Objects.hash(key, subject, cursor, health)

    /**
     * The subscription without its [cursor], and without the target of its key and the error of its health: each can
     * hold a secret and does not belong in a log.
     *
     * @return a text that holds the [subject], and the [key] and the [health] as they print themselves.
     */
    override fun toString(): String = "Subscription(key=$key, subject=$subject, health=$health)"
}
