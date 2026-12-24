package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.SubscriptionKind
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

/**
 * What one subscription is stored under in a [SubscriptionStore]. One [target] under each guild, channel and kind is a
 * subscription of its own.
 *
 * A key is also the position of [SubscriptionStore.subscriptionsOf]: the scan of a guild goes on after the key of the
 * last subscription it returned.
 *
 * @property guild the guild that follows the target.
 * @property channel the channel of the guild that follows the target.
 * @property kind what is polled: a name that the module which polls it defines.
 * @property target which source of the kind is followed, free text to which a store gives no meaning: 1 to 2048
 *   characters, counted as Unicode code points, with no U+0000 and no unpaired surrogate. It can hold credentials, as
 *   the address of a feed does.
 * @throws IllegalArgumentException if [target] breaks that rule; the message never holds it.
 */
public class SubscriptionKey(
    public val guild: GuildId,
    public val channel: ChannelId,
    public val kind: SubscriptionKind,
    public val target: String,
) {

    init {
        StoredText.requireKey(target, "A target", StoredText.TARGET_MAX_LENGTH)
    }

    /**
     * Compares by every property.
     *
     * @param other the value to compare with.
     * @return `true` if [other] is a [SubscriptionKey] whose properties all equal this one's.
     */
    override fun equals(other: Any?): Boolean = other is SubscriptionKey &&
        guild == other.guild &&
        channel == other.channel &&
        kind == other.kind &&
        target == other.target

    /**
     * A hash that agrees with [equals].
     *
     * @return the hash of every property.
     */
    override fun hashCode(): Int = Objects.hash(guild, channel, kind, target)

    /**
     * The key without its [target], which can hold a secret and does not belong in a log.
     *
     * @return a text that holds every property but [target].
     */
    override fun toString(): String = "SubscriptionKey(guild=$guild, channel=$channel, kind=$kind)"
}
