package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.GuildId
//endregion

/** Where the bot's slash commands are registered: [BotConfig.commandRegistration]. */
public sealed interface CommandRegistration {

    /** In every guild the bot is in. */
    public data object Global : CommandRegistration

    /**
     * In one guild only, to try commands out.
     *
     * @property guild the one guild that gets the commands.
     */
    public class Guild(public val guild: GuildId) : CommandRegistration {

        /**
         * Whether [other] is a registration in the same guild.
         *
         * @param other what to compare with.
         * @return `true` for a [Guild] with an equal [guild], else `false`.
         */
        override fun equals(other: Any?): Boolean = other is Guild && guild == other.guild

        /**
         * A hash of the guild's id.
         *
         * @return the same hash for equal registrations.
         */
        override fun hashCode(): Int = guild.hashCode()

        /**
         * The guild's id, by name.
         *
         * @return `Guild(guild=<id>)`.
         */
        override fun toString(): String = "Guild(guild=$guild)"
    }
}
