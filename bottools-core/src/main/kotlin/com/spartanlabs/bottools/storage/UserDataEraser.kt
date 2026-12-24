package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.UserId
//endregion

/**
 * Removes all data of a person or of a guild from every store that the same storage keeps, and reports what went.
 *
 * It is an interface of its own because it spans every store: [AccountLinkStore], [GuildSettingStore], [JobStateStore],
 * [PluginKvStore] and [SubscriptionStore]. [InMemoryStorage] implements it beside them.
 *
 * **What a caller relies on.**
 * - Each erasure is one step over all of the stores, applied whole or not at all: no other call sees a part of the data
 *   gone and a part still there. Calls may be made at the same time from any thread, and of two erasures of the same
 *   data at once, one removes all of it and the other finds nothing.
 * - Where the work of a call runs is the implementation's choice; the caller resumes in its own coroutine context.
 * - Data is found by who it belongs to, never by reading a text: a person who is named only in a target or in a value is
 *   not found there.
 * - The [ErasureReport] always names the fixed sets of data of its operation, with 0 for one that held nothing, and
 *   names the entries of a plugin only when something of them was removed. The state of a job belongs to no person and
 *   no guild, so it stays and is never named.
 * - What a plugin keeps outside the stores it erases itself, and adds its own report with [ErasureReport.plus].
 * - An erasure is final for the stores it covers: no call undoes it or brings anything back.
 * - What is written after an erasure is new data. A change to a subscription that was erased is
 *   [StorageException.NotFound], so a poll that was under way does not bring it back.
 * - An expected failure is in the [Result] and is a [StorageException].
 * - A call from a cancelled coroutine throws its
 *   [CancellationException][kotlin.coroutines.cancellation.CancellationException] and applies nothing. A call cancelled
 *   while it runs may or may not have been applied, so a caller that must know erases again.
 *
 * **What an implementer keeps to.**
 * - All of the above. The eraser and the stores keep one set of data, and an erasure is one transaction over it.
 * - A report is built from the fixed sets of data of the operation and those of the plugins that lost something.
 * - A failure is one of the six kinds of [StorageException] or a subclass of one, never a bare failure of the driver.
 *
 * **Stable Core (call), Experimental (implement).** Implementing or delegating to this interface needs
 * `@OptIn(ExperimentalForInheritanceBotToolsApi::class)`; calling it and passing it are Stable Core, and the supplied
 * [InMemoryStorage] needs no opt-in.
 */
@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface UserDataEraser {

    /**
     * Removes all data of [user]: their account links; every subscription whose subject they are, in any guild; and
     * every entry of a plugin that they own, alone or as a member of a guild.
     *
     * @param user the person whose data to remove.
     * @return `Result.success` of what was removed, or `Result.failure` of a [StorageException]. The report always
     *   names [DataSetName.AccountLinks] and [DataSetName.Subscriptions], and names [DataSetName.ofPlugin] of a plugin
     *   only when an entry of it was removed.
     */
    public suspend fun eraseUser(user: UserId): Result<ErasureReport>

    /**
     * Removes all data of [guild]: its subscriptions, its settings, and every entry of a plugin that the guild or a
     * member of it owns. Account links belong to no guild and stay.
     *
     * @param guild the guild whose data to remove.
     * @return `Result.success` of what was removed, or `Result.failure` of a [StorageException]. The report always
     *   names [DataSetName.Subscriptions] and [DataSetName.GuildSettings], and names [DataSetName.ofPlugin] of a plugin
     *   only when an entry of it was removed.
     */
    public suspend fun eraseGuild(guild: GuildId): Result<ErasureReport>
}
