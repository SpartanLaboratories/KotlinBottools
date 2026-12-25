package com.spartanlabs.bottools.config

/** How many shards the bot has, over all its processes: [BotConfig.shardTotal]. */
public sealed interface ShardTotal {

    /** The number Discord recommends when the bot starts. */
    public data object Recommended : ShardTotal

    /**
     * A number the operator chose.
     *
     * @property count the number of shards, one or more. [BotConfig.Builder.build] checks that; the constructor does
     *   not.
     */
    public class Fixed(public val count: Int) : ShardTotal {

        /**
         * Whether [other] is the same number of shards.
         *
         * @param other what to compare with.
         * @return `true` for a [Fixed] with an equal [count], else `false`.
         */
        override fun equals(other: Any?): Boolean = other is Fixed && count == other.count

        /**
         * A hash of the number.
         *
         * @return the same hash for equal totals.
         */
        override fun hashCode(): Int = count.hashCode()

        /**
         * The number, by name.
         *
         * @return `Fixed(count=<count>)`.
         */
        override fun toString(): String = "Fixed(count=$count)"
    }
}
