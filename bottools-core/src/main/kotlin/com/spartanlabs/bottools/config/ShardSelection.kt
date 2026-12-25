package com.spartanlabs.bottools.config

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

/** Which of the bot's shards this process runs: [BotConfig.shardSelection]. */
public sealed interface ShardSelection {

    /** Every shard of the bot. */
    public data object All : ShardSelection

    /**
     * The shards from [first] to [last], or one shard when the two are equal.
     *
     * It needs a [ShardTotal.Fixed] beside it and lies inside that total, the lower id first. [BotConfig.Builder.build]
     * checks that; the constructor does not.
     *
     * @property first the lowest shard id, included; the first shard of a bot is 0.
     * @property last the highest shard id, included.
     */
    public class Range(public val first: Int, public val last: Int) : ShardSelection {

        /**
         * Whether [other] is the same range.
         *
         * @param other what to compare with.
         * @return `true` for a [Range] with an equal [first] and an equal [last], else `false`.
         */
        override fun equals(other: Any?): Boolean = other is Range && first == other.first && last == other.last

        /**
         * A hash of the two ids.
         *
         * @return the same hash for equal ranges.
         */
        override fun hashCode(): Int = Objects.hash(first, last)

        /**
         * The two ids, by name.
         *
         * @return `Range(first=<first>, last=<last>)`.
         */
        override fun toString(): String = "Range(first=$first, last=$last)"
    }
}
