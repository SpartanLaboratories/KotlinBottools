package com.spartanlabs.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.id.UserId
//endregion

/** Who a mention names: a person ([User]) or a role ([Role]). */
public sealed interface MentionableId {

    /**
     * A person.
     *
     * @property user the person.
     */
    public class User(public val user: UserId) : MentionableId {

        /**
         * Compares by [user].
         *
         * @param other the value to compare with.
         * @return `true` if [other] is a [User] of the same person.
         */
        override fun equals(other: Any?): Boolean = other is User && user == other.user

        /**
         * A hash that agrees with [equals].
         *
         * @return the hash of [user].
         */
        override fun hashCode(): Int = user.hashCode()

        /**
         * The person, for a log or a test.
         *
         * @return a text that holds [user].
         */
        override fun toString(): String = "User(user=$user)"
    }

    /**
     * A role.
     *
     * @property role the role.
     */
    public class Role(public val role: RoleId) : MentionableId {

        /**
         * Compares by [role].
         *
         * @param other the value to compare with.
         * @return `true` if [other] is a [Role] of the same role.
         */
        override fun equals(other: Any?): Boolean = other is Role && role == other.role

        /**
         * A hash that agrees with [equals].
         *
         * @return the hash of [role].
         */
        override fun hashCode(): Int = role.hashCode()

        /**
         * The role, for a log or a test.
         *
         * @return a text that holds [role].
         */
        override fun toString(): String = "Role(role=$role)"
    }
}
