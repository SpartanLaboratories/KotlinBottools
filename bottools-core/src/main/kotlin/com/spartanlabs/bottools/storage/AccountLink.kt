package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.AccountKind
import com.spartanlabs.bottools.id.GameId
import com.spartanlabs.bottools.id.UserId
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

/**
 * One user's account for one game, as an [AccountLinkStore] keeps it.
 *
 * It is a record of what was linked and no proof that the user owns the account: two users can link one account.
 *
 * The account identifies a person in the game's service, so a stored link is data about that person. Neither this type
 * nor a store's contract encrypts it, and [InMemoryStorage] holds it as it was given.
 *
 * @property user the user who linked the account.
 * @property game the game the account is for.
 * @property kind the kind of account, such as the provider it is with.
 * @property account the account in its provider's own form: 1 to 256 characters, counted as Unicode code points, with
 *   no U+0000 and no unpaired surrogate.
 * @throws IllegalArgumentException if [account] breaks that rule; the message never holds it.
 */
public class AccountLink(
    public val user: UserId,
    public val game: GameId,
    public val kind: AccountKind,
    public val account: String,
) {

    init {
        StoredText.requireKey(account, "An account")
    }

    /**
     * Compares by every property.
     *
     * @param other the value to compare with.
     * @return `true` if [other] is an [AccountLink] whose properties all equal this one's.
     */
    override fun equals(other: Any?): Boolean = other is AccountLink &&
        user == other.user && game == other.game && kind == other.kind && account == other.account

    /**
     * A hash that agrees with [equals].
     *
     * @return the hash of every property.
     */
    override fun hashCode(): Int = Objects.hash(user, game, kind, account)

    /**
     * The link without its [account], which says who the user is elsewhere and does not belong in a log.
     *
     * @return a text that holds every property but [account].
     */
    override fun toString(): String = "AccountLink(user=$user, game=$game, kind=$kind)"
}
