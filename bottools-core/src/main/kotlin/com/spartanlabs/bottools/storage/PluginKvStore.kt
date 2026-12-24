package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.PluginId
//endregion

/**
 * Keeps the entries of plugins: one text for each [KvKey], which names the plugin, who the entry belongs to and the
 * plugin's own text.
 *
 * It is one of the stores of this package, beside [AccountLinkStore], [GuildSettingStore], [JobStateStore] and
 * [SubscriptionStore]. A caller holds a store by its interface and an implementation keeps the data; [InMemoryStorage]
 * implements them all.
 *
 * **What a caller relies on.**
 * - Each call is one complete unit of work, applied whole or not at all, and calls may be made at the same time from
 *   any thread.
 * - Where the work of a call runs is the implementation's choice; the caller resumes in its own coroutine context.
 * - An expected failure is in the [Result] and is a [StorageException]. Only [read] returns
 *   [StorageException.NotFound]; a page with nothing in it is an empty list and a success.
 * - A value has any length, the empty text included, and is returned as it was given. One that holds U+0000 or an
 *   unpaired surrogate is refused with [IllegalArgumentException], thrown and never in the [Result], and nothing is
 *   written.
 * - A page that a call returned never changes.
 * - A call from a cancelled coroutine throws its
 *   [CancellationException][kotlin.coroutines.cancellation.CancellationException] and applies nothing, reads included.
 *   A call cancelled while it runs may or may not have been applied, so a caller that must know reads again.
 *
 * **Scans.** [entriesOfPlugin] and [entriesOfGuild] read in pages. The first page is read without a position, and each
 * further one after the key of the last entry received:
 * - The position is exclusive. Its entry may be gone meanwhile, and the position is usable after a restart.
 * - A page shorter than the limit is the last. A full page may be the last too, and an empty one then follows it.
 * - Within one scan an entry is returned at most once, and one that stays for the whole scan exactly once. An entry
 *   written during a scan is met when it comes after the position. Each page is one step; a scan is no snapshot.
 *
 * A scan of two pages, with an entry written between them:
 *
 * ```mermaid
 * sequenceDiagram
 *     participant S as Scanning caller
 *     participant K as PluginKvStore
 *     participant W as Another caller
 *     Note over K: holds the keys a, b and d
 *     S->>K: entriesOfPlugin(plugin, limit = 2)
 *     K-->>S: a, b
 *     Note over S: a full page, so go on after b
 *     W->>K: put(c, value)
 *     K-->>W: success
 *     S->>K: entriesOfPlugin(plugin, after = b, limit = 3)
 *     K-->>S: c, d
 *     Note over S: shorter than the limit, so the last page
 * ```
 *
 * **What an implementer keeps to.**
 * - All of the above, and the order of the scans: ids by their signed [Long], an id the owner lacks counting as 0,
 *   which no id is; and texts by their UTF-8 bytes, each taken as unsigned.
 * - A value, and what a transform returns, is checked by building the [KvEntry] that carries it, before anything is
 *   written; a scan's `limit` and `after` are checked before anything is read.
 * - A stored plugin id is built through [PluginId.parse][PluginId.Companion.parse], and a stored row that a name, an
 *   id, [KvKey] or [KvEntry] refuses is reported as [StorageException.Corrupt].
 * - A failure is one of the six kinds of [StorageException] or a subclass of one, never a bare failure of the driver.
 *
 * **Stable Core (call), Experimental (implement).** Implementing or delegating to this interface needs
 * `@OptIn(ExperimentalForInheritanceBotToolsApi::class)`; calling it and passing it are Stable Core, and the supplied
 * [InMemoryStorage] needs no opt-in.
 */
@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface PluginKvStore {

    /**
     * The value stored under [key].
     *
     * @param key the key of the entry to read.
     * @return `Result.success` of the stored text, or `Result.failure` of a [StorageException]:
     *   [StorageException.NotFound] of the plugin's dataset, [DataSetName.ofPlugin], when there is no such entry.
     */
    public suspend fun read(key: KvKey): Result<String>

    /**
     * Stores [value] in place of the one under [key], if there is one.
     *
     * @param key the key of the entry to write.
     * @param value the text to store.
     * @return a success once the value is stored, or `Result.failure` of a [StorageException].
     * @throws IllegalArgumentException if [value] holds U+0000 or an unpaired surrogate; the message never holds it.
     */
    public suspend fun put(key: KvKey, value: String): Result<Unit>

    /**
     * Removes the entry under [key].
     *
     * @param key the key of the entry to remove.
     * @return `Result.success` of `true` when an entry was removed and of `false` when there was none, or
     *   `Result.failure` of a [StorageException].
     */
    public suspend fun remove(key: KvKey): Result<Boolean>

    /**
     * Changes the value under [key] in one step: gives [transform] the stored value, stores what it returns and returns
     * that. No other call on the store comes between the read and the write.
     *
     * [transform] runs while every other call on the store waits, so it is short, does no I/O and does not call the
     * store. A call to the store from inside it is unsupported and is not detected. It runs at most once, exactly once
     * when the call succeeds, and is never retried.
     *
     * A [transform] that throws writes nothing. Its exception reaches the caller as a throw, never wrapped in a
     * [StorageException] and never as a failure in the [Result]. A store that runs the call on another dispatcher can
     * hand its caller a copy of the exception, of the same class.
     *
     * To remove an entry, call [remove].
     *
     * @param key the key of the entry to change.
     * @param transform makes the new value from the stored one, or from `null` when there is no entry.
     * @return `Result.success` of the value now stored, or `Result.failure` of a [StorageException].
     * @throws IllegalArgumentException if what [transform] returns holds U+0000 or an unpaired surrogate; nothing is
     *   written, and the message never holds the text.
     * @throws Throwable whatever [transform] throws, not wrapped; nothing is written.
     */
    public suspend fun update(key: KvKey, transform: (String?) -> String): Result<String>

    /**
     * One page of the entries of [plugin], whoever they belong to, ordered by guild id, then by user id, then by the
     * UTF-8 bytes of the key's text. An id is ordered as a signed [Long], and one the owner lacks counts as 0.
     *
     * @param plugin the plugin whose entries to read.
     * @param after the key of the last entry received, or `null` for the first page.
     * @param limit the most entries to return, from 1 to [MAX_PAGE_LIMIT].
     * @return `Result.success` of the entries that follow [after], fewer than [limit] only when no more follow them, or
     *   `Result.failure` of a [StorageException].
     * @throws IllegalArgumentException if [limit] is out of range or [after] is a key of another plugin.
     */
    public suspend fun entriesOfPlugin(plugin: PluginId, after: KvKey? = null, limit: Int): Result<List<KvEntry>>

    /**
     * One page of the entries of [plugin] that belong to [guild] or to a member of it, ordered by user id, then by the
     * UTF-8 bytes of the key's text. An id is ordered as a signed [Long], and the guild's own entries count as user 0.
     *
     * @param plugin the plugin whose entries to read.
     * @param guild the guild whose entries, and whose members' entries, to read.
     * @param after the key of the last entry received, or `null` for the first page.
     * @param limit the most entries to return, from 1 to [MAX_PAGE_LIMIT].
     * @return `Result.success` of the entries that follow [after], fewer than [limit] only when no more follow them, or
     *   `Result.failure` of a [StorageException].
     * @throws IllegalArgumentException if [limit] is out of range, or [after] is a key of another plugin or belongs
     *   neither to [guild] nor to a member of it.
     */
    public suspend fun entriesOfGuild(
        plugin: PluginId,
        guild: GuildId,
        after: KvKey? = null,
        limit: Int,
    ): Result<List<KvEntry>>
}
