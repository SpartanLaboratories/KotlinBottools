package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.UserId
//endregion

/**
 * The person a subscription is about, if there is one: [Nobody], or a [User].
 *
 * [UserDataEraser.eraseUser] of that person removes the subscription. A person who is named only in the target of the
 * [SubscriptionKey] does not count, so a subscription that is about a person names them here.
 */
public sealed interface SubscriptionSubject {

    /** The subscription is about no person. */
    public data object Nobody : SubscriptionSubject

    /**
     * The subscription is about [user], and [UserDataEraser.eraseUser] of that person removes it.
     *
     * @property user the person.
     */
    public class User(public val user: UserId) : SubscriptionSubject {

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
         * The subject, for a log or a test.
         *
         * @return a text that holds [user].
         */
        override fun toString(): String = "User(user=$user)"
    }
}
