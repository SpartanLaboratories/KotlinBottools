package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.UserId
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

/**
 * Who an entry of a plugin belongs to: the plugin itself ([Global]), a guild ([Guild]), a user ([User]) or a user in
 * one guild ([Member]).
 */
public sealed interface KvOwner {

    /** The plugin itself: for an entry that is about no guild and no user. */
    public data object Global : KvOwner

    /**
     * A guild: for an entry that is about the guild as a whole.
     *
     * @property guild the guild.
     */
    public class Guild(public val guild: GuildId) : KvOwner {

        /**
         * Compares by [guild].
         *
         * @param other the value to compare with.
         * @return `true` if [other] is a [Guild] of the same guild.
         */
        override fun equals(other: Any?): Boolean = other is Guild && guild == other.guild

        /**
         * A hash that agrees with [equals].
         *
         * @return the hash of [guild].
         */
        override fun hashCode(): Int = guild.hashCode()

        /**
         * The owner, for a log or a test.
         *
         * @return a text that holds [guild].
         */
        override fun toString(): String = "Guild(guild=$guild)"
    }

    /**
     * A user: for an entry that is about the user in every guild alike.
     *
     * @property user the user.
     */
    public class User(public val user: UserId) : KvOwner {

        /**
         * Compares by [user].
         *
         * @param other the value to compare with.
         * @return `true` if [other] is a [User] of the same user.
         */
        override fun equals(other: Any?): Boolean = other is User && user == other.user

        /**
         * A hash that agrees with [equals].
         *
         * @return the hash of [user].
         */
        override fun hashCode(): Int = user.hashCode()

        /**
         * The owner, for a log or a test.
         *
         * @return a text that holds [user].
         */
        override fun toString(): String = "User(user=$user)"
    }

    /**
     * A user in one guild: for an entry that is about the user there and nowhere else.
     *
     * @property guild the guild.
     * @property user the user.
     */
    public class Member(public val guild: GuildId, public val user: UserId) : KvOwner {

        /**
         * Compares by [guild] and [user].
         *
         * @param other the value to compare with.
         * @return `true` if [other] is a [Member] of the same guild and user.
         */
        override fun equals(other: Any?): Boolean = other is Member && guild == other.guild && user == other.user

        /**
         * A hash that agrees with [equals].
         *
         * @return the hash of [guild] and [user].
         */
        override fun hashCode(): Int = Objects.hash(guild, user)

        /**
         * The owner, for a log or a test.
         *
         * @return a text that holds [guild] and [user].
         */
        override fun toString(): String = "Member(guild=$guild, user=$user)"
    }
}
