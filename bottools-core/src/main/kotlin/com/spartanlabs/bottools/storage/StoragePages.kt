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
        do {
            val page = read(after)
            // A failure counts as no elements, so it ends the scan as a last page does.
            val elements = page.getOrDefault(emptyList())

            after = elements.lastOrNull()?.let(positionOf)
            if (page.isFailure || elements.isNotEmpty()) emit(page)
        } while (elements.size == size)
    }
}
