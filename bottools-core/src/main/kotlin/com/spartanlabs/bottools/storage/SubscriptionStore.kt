package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.SubscriptionKind
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Instant
//endregion

/**
 * Keeps what the channels of guilds follow, one [Subscription] for each [SubscriptionKey]: the person it is about, how
 * far its poller has read and how the polling has gone.
 *
 * It holds no list of kinds: the module that polls a kind defines it. A caller holds the store by its interface and an
 * implementation keeps the data; [InMemoryStorage] implements it.
 *
 * **What a caller relies on.**
 * - Each call is one complete unit of work, applied whole or not at all, and calls may be made at the same time from
 *   any thread, so failures recorded at once are each counted.
 * - Where the work of a call runs is the implementation's choice; the caller resumes in its own coroutine context.
 * - An expected failure is in the [Result] and is a [StorageException]. [read] and the four changes, [recordSuccess],
 *   [recordFailure], [pause] and [resume], return [StorageException.NotFound] of [DataSetName.Subscriptions] when the
 *   subscription is not there. A change never makes one, so a poll that was under way cannot bring back a subscription
 *   that was removed, or that a [UserDataEraser] erased. A page with nothing in it is an empty list and a success.
 * - A target has 1 to 2048 characters, counted as Unicode code points. A cursor, an error and a reason have any length,
 *   the empty text included, and are returned as they were given. A text that holds U+0000 or an unpaired surrogate is
 *   refused with [IllegalArgumentException], thrown and never in the [Result], and nothing is written.
 * - The store has no clock: every time is passed in. A time is kept in whole milliseconds; the part below is dropped.
 * - A page that a call returned never changes.
 * - A call from a cancelled coroutine throws its
 *   [CancellationException][kotlin.coroutines.cancellation.CancellationException] and applies nothing, reads included.
 *   A call cancelled while it runs may or may not have been applied, so a caller that must know reads again.
 * - A target, a cursor and an error can hold a secret. No `toString` prints them, and nothing here encrypts them.
 *
 * **Polling.** A subscription changes only through these calls, and never the person it is about:
 * - [subscribe] makes one that was never polled, and leaves one that is there as it is.
 * - [recordSuccess] stores the time of the poll, the next poll time and the cursor, and ends the failures and the last
 *   error. A paused subscription stays paused.
 * - [recordFailure] stores the time of the poll, the next poll time and the error, counts one more failure, and pauses
 *   the subscription when the count reaches the threshold it is given.
 * - [pause] pauses the subscription and keeps the reason as the last error.
 * - [resume] ends the pause, the failures and the last error, and sets the next poll time. Nothing else ends a pause.
 *
 * A paused subscription is in no read of what is due and stays in the list of its guild.
 *
 * **Scans.** [subscriptionsDue] and [subscriptionsOf] read in pages. The first page is read without a position, and
 * each further one after the position of the last subscription received: its [Subscription.duePosition] in a scan of
 * what is due, and its [Subscription.key] in the scan of a guild.
 * - The position is exclusive. Its subscription may be gone meanwhile, and the position is usable after a restart.
 * - A page shorter than the limit is the last. A full page may be the last too, and an empty one then follows it.
 * - A subscription made during a scan is met when it comes after the position. Each page is one step; a scan is no
 *   snapshot.
 * - Within one scan of a guild a subscription is returned at most once, and one that stays for the whole scan exactly
 *   once.
 * - Every page of one scan of what is due is read with the same `now`, so that the scan does not grow with the clock. A
 *   subscription whose next poll time does not change, and that is neither paused nor removed, is returned exactly
 *   once. One recorded during the scan with a next poll time that is already due is met again when its new place is
 *   after the position, and not when it is before it.
 *
 * A scan of what is due, whose rows are recorded as they come:
 *
 * ```mermaid
 * sequenceDiagram
 *     participant P as Poller
 *     participant S as SubscriptionStore
 *     Note over S: a, b and c are due at now, in this order
 *     P->>S: subscriptionsDue(kind, now, limit = 2)
 *     S-->>P: a, b
 *     Note over P: the next position is b.duePosition, from b as the page returned it
 *     P->>S: recordSuccess(a.key, now, later, cursor)
 *     P->>S: recordFailure(b.key, now, later, error, pauseAfter)
 *     P->>S: subscriptionsDue(kind, now, after = position, limit = 2)
 *     S-->>P: c
 *     Note over P: shorter than the limit, so the last page
 * ```
 *
 * **What an implementer keeps to.**
 * - All of the above, and the orders of the scans: ids by their signed [Long], times by their milliseconds, and kinds
 *   and targets by their UTF-8 bytes, each taken as unsigned.
 * - A text is checked by building the [Subscription] or the [SubscriptionHealth] that carries it, before the
 *   subscription is looked up, so a wrong one is refused whether or not the subscription is there; `limit`, `after` and
 *   `pauseAfter` are checked before anything is read or written.
 * - Each change is one step, the pause of a [recordFailure] included, so no other call sees a subscription at its
 *   threshold and not paused.
 * - A stored kind is built through [SubscriptionKind.parse][SubscriptionKind.Companion.parse], and a stored row that a
 *   name, an id or a value type refuses is reported as [StorageException.Corrupt].
 * - A failure is one of the six kinds of [StorageException] or a subclass of one, never a bare failure of the driver.
 *
 * **Stable Core (call), Experimental (implement).** Implementing or delegating to this interface needs
 * `@OptIn(ExperimentalForInheritanceBotToolsApi::class)`; calling it and passing it are Stable Core, and the supplied
 * [InMemoryStorage] needs no opt-in.
 */
@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface SubscriptionStore {

    //region Subscribing and reading
    /**
     * Makes the subscription under [key], unless there is one. One that is there is kept and returned as it is,
     * whatever the other arguments are, so a caller that must know compares what comes back with what it gave.
     *
     * A new subscription has no recorded poll, no failures and no error, and is not paused.
     *
     * @param key what is followed, and where.
     * @param subject the person the subscription is about, or [SubscriptionSubject.Nobody]; stored for a new one only.
     * @param nextPollAt the earliest time the subscription is due; stored for a new one only.
     * @param cursor the cursor to start from; stored for a new one only. The empty text, the default, means none.
     * @return `Result.success` of the stored subscription, the new one or the one that was there, or `Result.failure`
     *   of a [StorageException].
     * @throws IllegalArgumentException if [cursor] holds U+0000 or an unpaired surrogate, whether or not the
     *   subscription is there; the message never holds it.
     */
    public suspend fun subscribe(
        key: SubscriptionKey,
        subject: SubscriptionSubject,
        nextPollAt: Instant,
        cursor: String = "",
    ): Result<Subscription>

    /**
     * Removes the subscription under [key]. One made again under the key starts from nothing.
     *
     * @param key the key of the subscription to remove.
     * @return `Result.success` of `true` when a subscription was removed and of `false` when there was none, or
     *   `Result.failure` of a [StorageException].
     */
    public suspend fun unsubscribe(key: SubscriptionKey): Result<Boolean>

    /**
     * The subscription under [key].
     *
     * @param key the key of the subscription to read.
     * @return `Result.success` of the subscription, or `Result.failure` of a [StorageException]:
     *   [StorageException.NotFound] of [DataSetName.Subscriptions] when there is none.
     */
    public suspend fun read(key: SubscriptionKey): Result<Subscription>
    //endregion

    //region Scans
    /**
     * One page of the subscriptions of [guild], paused ones included, ordered by channel id, then by kind, then by
     * target. An id is ordered as a signed [Long], a kind and a target by their UTF-8 bytes.
     *
     * @param guild the guild whose subscriptions to read.
     * @param after the key of the last subscription received, or `null` for the first page. It is exclusive.
     * @param limit the most subscriptions to return, from 1 to [MAX_PAGE_LIMIT].
     * @return `Result.success` of the subscriptions that follow [after], fewer than [limit] only when no more follow
     *   them, or `Result.failure` of a [StorageException].
     * @throws IllegalArgumentException if [limit] is out of range or [after] is a key of another guild.
     */
    public suspend fun subscriptionsOf(
        guild: GuildId,
        after: SubscriptionKey? = null,
        limit: Int,
    ): Result<List<Subscription>>

    /**
     * One page of the subscriptions of [kind] that are due: those that are not paused and whose next poll time is at or
     * before [now]. The most overdue comes first: they are ordered by next poll time, then by guild id, then by channel
     * id, then by target. An id is ordered as a signed [Long], a target by its UTF-8 bytes.
     *
     * @param kind the kind whose due subscriptions to read.
     * @param now the time to compare the next poll times with; the same one for every page of a scan.
     * @param after the [Subscription.duePosition] of the last subscription received, as the page returned it, or `null`
     *   for the first page. It is exclusive.
     * @param limit the most subscriptions to return, from 1 to [MAX_PAGE_LIMIT].
     * @return `Result.success` of the subscriptions that follow [after], fewer than [limit] only when no more follow
     *   them, or `Result.failure` of a [StorageException].
     * @throws IllegalArgumentException if [limit] is out of range or [after] is a position of another kind.
     */
    public suspend fun subscriptionsDue(
        kind: SubscriptionKind,
        now: Instant,
        after: DuePosition? = null,
        limit: Int,
    ): Result<List<Subscription>>
    //endregion

    //region Recording, pausing and resuming
    /**
     * Records that a poll of the subscription under [key] succeeded: [now] is the time of the last poll and of the last
     * success, the next poll time and the cursor are stored, the count of failures is 0 again and the last error is
     * empty. A paused subscription stays paused, and the reason of its pause is cleared.
     *
     * @param key the key of the subscription that was polled. When it is not there, nothing is written.
     * @param now when the poll succeeded.
     * @param nextPollAt the earliest time the subscription is due next.
     * @param cursor the cursor from now on. It always takes the place of the one before; the empty text means none.
     * @return a success once all of it is recorded, or `Result.failure` of a [StorageException]:
     *   [StorageException.NotFound] of [DataSetName.Subscriptions] when there is no such subscription.
     * @throws IllegalArgumentException if [cursor] holds U+0000 or an unpaired surrogate, whether or not the
     *   subscription is there; the message never holds it.
     */
    public suspend fun recordSuccess(
        key: SubscriptionKey,
        now: Instant,
        nextPollAt: Instant,
        cursor: String,
    ): Result<Unit>

    /**
     * Records that a poll of the subscription under [key] failed: [now] is the time of the last poll, the next poll
     * time and the error are stored, and the count of failures is one more. The last success and the cursor stay.
     *
     * The subscription is paused in the same step when its new count reaches [pauseAfter] or is past it. One that is
     * paused already stays paused, and the error takes the place of the reason.
     *
     * @param key the key of the subscription that was polled. When it is not there, nothing is written.
     * @param now when the poll failed.
     * @param nextPollAt the earliest time the subscription is due next.
     * @param error what went wrong. It is stored as it is given, so the caller leaves secrets out.
     * @param pauseAfter how many failures in a row pause the subscription, at least 1.
     * @return `Result.success` of the updated subscription, whose count includes this failure, or `Result.failure` of a
     *   [StorageException]: [StorageException.NotFound] of [DataSetName.Subscriptions] when there is no such
     *   subscription.
     * @throws IllegalArgumentException if [error] holds U+0000 or an unpaired surrogate, or [pauseAfter] is below 1,
     *   whether or not the subscription is there; the message never holds the error.
     */
    public suspend fun recordFailure(
        key: SubscriptionKey,
        now: Instant,
        nextPollAt: Instant,
        error: String,
        pauseAfter: Int,
    ): Result<Subscription>

    /**
     * Pauses the subscription under [key] and keeps [reason] as its last error. Nothing else of it changes. Pausing a
     * paused one again replaces the reason, and only [resume] ends a pause.
     *
     * @param key the key of the subscription to pause. When it is not there, nothing is written.
     * @param reason why it is paused. It is stored as it is given, so the caller leaves secrets out.
     * @return a success once the pause is stored, or `Result.failure` of a [StorageException]:
     *   [StorageException.NotFound] of [DataSetName.Subscriptions] when there is no such subscription.
     * @throws IllegalArgumentException if [reason] holds U+0000 or an unpaired surrogate, whether or not the
     *   subscription is there; the message never holds it.
     */
    public suspend fun pause(key: SubscriptionKey, reason: String): Result<Unit>

    /**
     * Ends the pause of the subscription under [key]: it is polled again from [nextPollAt] on, its count of failures is
     * 0 and its last error is empty. The recorded times and the cursor stay. The same is done to a subscription that is
     * not paused.
     *
     * @param key the key of the subscription to resume. When it is not there, nothing is written.
     * @param nextPollAt the earliest time the subscription is due next.
     * @return a success once all of it is stored, or `Result.failure` of a [StorageException]:
     *   [StorageException.NotFound] of [DataSetName.Subscriptions] when there is no such subscription.
     */
    public suspend fun resume(key: SubscriptionKey, nextPollAt: Instant): Result<Unit>
    //endregion
}
