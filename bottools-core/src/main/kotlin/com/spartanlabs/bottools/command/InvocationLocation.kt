package com.spartanlabs.bottools.command

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.GuildId
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

/**
 * Where a command was invoked: in a channel of a server ([Guild]) or in a direct message ([DirectMessage]).
 */
public sealed interface InvocationLocation {

    /** The channel the command was invoked in. */
    public val channel: ChannelId

    /**
     * A channel of a server.
     *
     * @property guild the server.
     * @property channel the channel, in that server.
     */
    public class Guild(public val guild: GuildId, override val channel: ChannelId) : InvocationLocation {

        /**
         * Compares by [guild] and [channel]. It never equals a [DirectMessage].
         *
         * @param other the value to compare with.
         * @return `true` if [other] is a [Guild] of the same server and channel.
         */
        override fun equals(other: Any?): Boolean = other is Guild && guild == other.guild && channel == other.channel

        /**
         * A hash that agrees with [equals].
         *
         * @return the hash of [guild] and [channel].
         */
        override fun hashCode(): Int = Objects.hash(guild, channel)

        /**
         * The place, for a log or a test.
         *
         * @return `Guild(guild=<guild>, channel=<channel>)`.
         */
        override fun toString(): String = "Guild(guild=$guild, channel=$channel)"
    }

    /**
     * A direct message.
     *
     * @property channel the channel of the direct message.
     */
    public class DirectMessage(override val channel: ChannelId) : InvocationLocation {

        /**
         * Compares by [channel]. It never equals a [Guild], not even one of the same channel.
         *
         * @param other the value to compare with.
         * @return `true` if [other] is a [DirectMessage] of the same channel.
         */
        override fun equals(other: Any?): Boolean = other is DirectMessage && channel == other.channel

        /**
         * A hash that agrees with [equals].
         *
         * @return the hash of [channel].
         */
        override fun hashCode(): Int = channel.hashCode()

        /**
         * The place, for a log or a test.
         *
         * @return `DirectMessage(channel=<channel>)`.
         */
        override fun toString(): String = "DirectMessage(channel=$channel)"
    }
}
