package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.PluginId
import com.spartanlabs.bottools.id.SubscriptionKind
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Instant
// 3.2.2 Kotlinx extensions
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.flow
//endregion

private const val DEFAULT_PAGE_SIZE = 100

/**
 * Every page of [SubscriptionStore.subscriptionsDue]: the due subscriptions of [kind], the most overdue first, all read
 * with the same [now].
 *
 * The flow is cold: nothing is read before it is collected, and each collection starts over. Each page that holds
 * something is emitted as a success, and no empty page is. A failure is emitted once and ends the flow.
 *
 * The position is taken from a page before the page is emitted, so a collector may record the subscriptions it was
 * given. The next page is read when the collector is done with the last one, unless an operator such as `buffer` reads
 * ahead; the positions stay right then too.
 *
 * The flow runs in the coroutine context of its collector. The KDoc of [SubscriptionStore] draws a scan page by page.
 *
 * One collection with a page size of 2, when three subscriptions are due:
 *
 * ```mermaid
 * sequenceDiagram
 *     participant C as Collector
 *     participant F as Flow
 *     participant S as SubscriptionStore
 *     C->>F: collect
 *     F->>S: subscriptionsDue(kind, now, limit = 2)
 *     S-->>F: a, b
 *     Note over F: takes the position of b
 *     F->>C: emit a, b
 *     Note over C: records a and b
 *     C-->>F: done with the page
 *     Note over F: an operator that reads ahead, such as buffer, does not wait for this
 *     F->>S: subscriptionsDue(kind, now, after = position, limit = 2)
 *     S-->>F: c
 *     F->>C: emit c
 *     C-->>F: done with the page
 *     F-->>C: complete, as the page was short
 * ```
 *
 * It is Experimental: it may change incompatibly in a feature release until it graduates.
 *
 * @param kind the kind whose due subscriptions to read.
 * @param now the time to compare the next poll times with.
 * @param pageSize the most elements of a page, from 1 to [MAX_PAGE_LIMIT]; 100 unless given.
 * @return the pages in order, each as the store returned it.
 * @throws IllegalArgumentException if [pageSize] is out of range; the call throws it, not the collection.
 */
@ExperimentalBotToolsApi
public fun SubscriptionStore.dueSubscriptionPages(
    kind: SubscriptionKind,
    now: Instant,
    pageSize: Int = DEFAULT_PAGE_SIZE,
): Flow<Result<List<Subscription>>> =
    pages(pageSize, Subscription::duePosition) { subscriptionsDue(kind, now, it, pageSize) }

/**
 * Every page of [SubscriptionStore.subscriptionsOf]: the subscriptions of [guild], paused ones included, by channel,
 * kind and target.
 *
 * The flow is cold: nothing is read before it is collected, and each collection starts over. Each page that holds
 * something is emitted as a success, and no empty page is. A failure is emitted once and ends the flow.
 *
 * The position is taken from a page before the page is emitted, so a collector may change the subscriptions it was
 * given. The next page is read when the collector is done with the last one, unless an operator such as `buffer` reads
 * ahead; the positions stay right then too.
 *
 * The flow runs in the coroutine context of its collector. The KDoc of [SubscriptionStore] draws a scan page by page.
 *
 * It is Experimental: it may change incompatibly in a feature release until it graduates.
 *
 * @param guild the guild whose subscriptions to read.
 * @param pageSize the most elements of a page, from 1 to [MAX_PAGE_LIMIT]; 100 unless given.
 * @return the pages in order, each as the store returned it.
 * @throws IllegalArgumentException if [pageSize] is out of range; the call throws it, not the collection.
 */
@ExperimentalBotToolsApi
public fun SubscriptionStore.guildSubscriptionPages(
    guild: GuildId,
    pageSize: Int = DEFAULT_PAGE_SIZE,
): Flow<Result<List<Subscription>>> =
    pages(pageSize, Subscription::key) { subscriptionsOf(guild, it, pageSize) }

/**
 * Every page of [PluginKvStore.entriesOfPlugin]: the entries of [plugin], whoever they belong to, by guild, user and
 * text.
 *
 * The flow is cold: nothing is read before it is collected, and each collection starts over. Each page that holds
 * something is emitted as a success, and no empty page is. A failure is emitted once and ends the flow.
 *
 * The position is taken from a page before the page is emitted, so a collector may change the entries it was given. The
 * next page is read when the collector is done with the last one, unless an operator such as `buffer` reads ahead; the
 * positions stay right then too.
 *
 * The flow runs in the coroutine context of its collector. The KDoc of [PluginKvStore] draws a scan page by page.
 *
 * It is Experimental: it may change incompatibly in a feature release until it graduates.
 *
 * @param plugin the plugin whose entries to read.
 * @param pageSize the most elements of a page, from 1 to [MAX_PAGE_LIMIT]; 100 unless given.
 * @return the pages in order, each as the store returned it.
 * @throws IllegalArgumentException if [pageSize] is out of range; the call throws it, not the collection.
 */
@ExperimentalBotToolsApi
public fun PluginKvStore.pluginEntryPages(
    plugin: PluginId,
    pageSize: Int = DEFAULT_PAGE_SIZE,
): Flow<Result<List<KvEntry>>> =
    pages(pageSize, KvEntry::key) { entriesOfPlugin(plugin, it, pageSize) }

/**
 * Every page of [PluginKvStore.entriesOfGuild]: the entries of [plugin] that belong to [guild] or to a member of it, by
 * user and text.
 *
 * The flow is cold: nothing is read before it is collected, and each collection starts over. Each page that holds
 * something is emitted as a success, and no empty page is. A failure is emitted once and ends the flow.
 *
 * The position is taken from a page before the page is emitted, so a collector may change the entries it was given. The
 * next page is read when the collector is done with the last one, unless an operator such as `buffer` reads ahead; the
 * positions stay right then too.
 *
 * The flow runs in the coroutine context of its collector. The KDoc of [PluginKvStore] draws a scan page by page.
 *
 * It is Experimental: it may change incompatibly in a feature release until it graduates.
 *
 * @param plugin the plugin whose entries to read.
 * @param guild the guild whose entries, and whose members' entries, to read.
 * @param pageSize the most elements of a page, from 1 to [MAX_PAGE_LIMIT]; 100 unless given.
 * @return the pages in order, each as the store returned it.
 * @throws IllegalArgumentException if [pageSize] is out of range; the call throws it, not the collection.
 */
@ExperimentalBotToolsApi
public fun PluginKvStore.guildEntryPages(
    plugin: PluginId,
    guild: GuildId,
    pageSize: Int = DEFAULT_PAGE_SIZE,
): Flow<Result<List<KvEntry>>> =
    pages(pageSize, KvEntry::key) { entriesOfGuild(plugin, guild, it, pageSize) }

// Every page of a scan, each read after the position of the last element of the one before it. The size is checked at
// the call and not when the flow is collected.
private fun <T, P : Any> pages(
    size: Int,
    positionOf: (T) -> P,
    read: suspend (after: P?) -> Result<List<T>>,
): Flow<Result<List<T>>> {
    requirePageLimit(size)
    return flow {
        var after: P? = null
        // Only a short page ends the scan, so a full last page costs one more read, which may be empty and is then not
        // emitted.
        do {
            val page = read(after)
            // A failure counts as no elements, so it ends the scan as a last page does.
            val elements = page.getOrDefault(emptyList())

            after = elements.lastOrNull()?.let(positionOf)
            if (page.isFailure || elements.isNotEmpty()) emit(page)
        } while (elements.size == size)
    }
}
