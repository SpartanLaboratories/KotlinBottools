package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.id.GameId
import com.spartanlabs.bottools.id.UserId
//endregion

/**
 * Keeps the game accounts that users linked: at most one [AccountLink] for each user and game.
 *
 * **What a caller relies on.**
 * - Each call is one complete unit of work, applied whole or not at all, and calls may be made at the same time from
 *   any thread.
 * - Where the work of a call runs is the implementation's choice; the caller resumes in its own coroutine context.
 * - An expected failure is in the [Result] and is a [StorageException]. Only [read] returns
 *   [StorageException.NotFound]; a list with nothing in it is an empty list and a success.
 * - A list that a call returned never changes.
 * - A call from a cancelled coroutine throws its
 *   [CancellationException][kotlin.coroutines.cancellation.CancellationException] and applies nothing, reads included.
 *   A call cancelled while it runs may or may not have been applied, so a caller that must know reads again.
 * - A linked account can identify a person, so a link is data about that person. [AccountLink.toString] leaves the
 *   account out, and nothing here encrypts it.
 *
 * **What an implementer keeps to.**
 * - All of the above, and the order each list states: ids by their signed [Long], names by their text.
 * - A game or an account kind that was stored is built through its `parse`, and a stored row that a name, an id or
 *   [AccountLink] refuses is reported as [StorageException.Corrupt].
 * - A failure is one of the six kinds of [StorageException] or a subclass of one, never a bare failure of the driver.
 *
 * **Stable Core (call), Experimental (implement).** Implementing or delegating to this interface needs
 * `@OptIn(ExperimentalForInheritanceBotToolsApi::class)`; calling it and passing it are Stable Core, and the supplied
 * [InMemoryStorage] needs no opt-in.
 */
@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface AccountLinkStore {

    /**
     * Stores [link] in place of the one its user has for its game, if there is one.
     *
     * Two users can link one account; no store of this library refuses it.
     *
     * @param link the link to store.
     * @return a success once the link is stored, or `Result.failure` of a [StorageException].
     */
    public suspend fun link(link: AccountLink): Result<Unit>

    /**
     * Removes the link that [user] has for [game].
     *
     * @param user the user whose link to remove.
     * @param game the game the link is for.
     * @return `Result.success` of `true` when a link was removed and of `false` when there was none, or
     *   `Result.failure` of a [StorageException].
     */
    public suspend fun unlink(user: UserId, game: GameId): Result<Boolean>

    /**
     * The link that [user] has for [game].
     *
     * @param user the user whose link to read.
     * @param game the game the link is for.
     * @return `Result.success` of the link, or `Result.failure` of a [StorageException]:
     *   [StorageException.NotFound] of [DataSetName.AccountLinks] when the user has no link for the game.
     */
    public suspend fun read(user: UserId, game: GameId): Result<AccountLink>

    /**
     * Every link that [user] has, ordered by game.
     *
     * @param user the user whose links to read.
     * @return `Result.success` of the links, an empty list when there are none, or `Result.failure` of a
     *   [StorageException].
     */
    public suspend fun linksOf(user: UserId): Result<List<AccountLink>>

    /**
     * The links that the given users have for [game], ordered by user id as a signed [Long].
     *
     * A user without a link for the game is left out.
     *
     * @param users the users whose links to read, any number of them. An empty set gives an empty list.
     * @param game the game the links are for.
     * @return `Result.success` of the links, at most one for each user, or `Result.failure` of a [StorageException].
     */
    public suspend fun linksFor(users: Set<UserId>, game: GameId): Result<List<AccountLink>>
}
