package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.SubscriptionKind
import com.spartanlabs.bottools.id.UserId
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.TreeMap
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Instant
//endregion

/**
 * The subscriptions of an [InMemoryStorage], one row for each [SubscriptionKey]. [ofGuild] returns the rows of a guild
 * in the order of [SubscriptionStore.subscriptionsOf], and [due] returns the due rows of a kind in the order of
 * [SubscriptionStore.subscriptionsDue].
 *
 * It is not safe for concurrent use: every call is made under the exclusion of the storage that owns it.
 */
internal class SubscriptionRows {

    // Every row, grouped by the guild it is listed and erased with, in the order of a guild's list.
    private val rows = HashMap<GuildId, TreeMap<SubscriptionKey, Subscription>>()

    // The rows that are not paused, grouped by the kind they are read with, in the order of a due read.
    private val unpaused = HashMap<SubscriptionKind, TreeMap<DuePosition, Subscription>>()

    /**
     * The row under [key].
     *
     * @param key the key to look up.
     * @return the row, or `null` when there is none.
     */
    operator fun get(key: SubscriptionKey): Subscription? = rows[key.guild]?.get(key)

    /**
     * Stores [row] in place of the one with its key, if there is one.
     *
     * @param row the row to store.
     */
    fun put(row: Subscription) {
        // The old row leaves both indexes first: its due position, or whether it is paused, may have changed.
        remove(row.key)
        rows.getOrPut(row.key.guild) { TreeMap(LIST_ORDER) }[row.key] = row
        if (!row.health.paused) unpaused.getOrPut(row.key.kind) { TreeMap(DUE_ORDER) }[row.duePosition] = row
    }

    /**
     * Removes the row under [key].
     *
     * @param key the key of the row to remove.
     * @return whether there was one.
     */
    fun remove(key: SubscriptionKey): Boolean {
        val row = rows[key.guild]?.remove(key) ?: return false

        unpaused[key.kind]?.remove(row.duePosition)
        return true
    }

    /**
     * Removes every row of [guild].
     *
     * @param guild the guild whose rows to remove.
     * @return how many were removed.
     */
    fun removeOf(guild: GuildId): Int {
        val removed = rows.remove(guild).orEmpty().values

        removed.forEach { unpaused[it.key.kind]?.remove(it.duePosition) }
        return removed.size
    }

    /**
     * Removes every row whose subject is [user], in any guild. It looks through every row.
     *
     * @param user the person whose rows to remove.
     * @return how many were removed.
     */
    fun removeAbout(user: UserId): Int {
        val subject = SubscriptionSubject.User(user)
        val removed = rows.values.flatMap { ofGuild -> ofGuild.values.filter { it.subject == subject } }

        removed.forEach { remove(it.key) }
        return removed.size
    }

    /**
     * The rows of [guild] that follow [after] in the order of its list.
     *
     * @param guild the guild whose rows to read.
     * @param after the key to go on after, or `null` to start with the first row.
     * @param limit the most rows to return.
     * @return a new list of at most [limit] rows.
     */
    fun ofGuild(guild: GuildId, after: SubscriptionKey?, limit: Int): List<Subscription> =
        rows[guild].after(after).take(limit).toList()

    /**
     * The rows of [kind] that are not paused and are due at [now], and that follow [after] in the order of a due read.
     *
     * @param kind the kind whose rows to read.
     * @param now the time to compare the next poll times with.
     * @param after the position to go on after, or `null` to start with the first row.
     * @param limit the most rows to return.
     * @return a new list of at most [limit] rows.
     */
    fun due(kind: SubscriptionKind, now: Instant, after: DuePosition?, limit: Int): List<Subscription> =
        // The rows are in the order of their next poll time, so the first one that is not due yet ends the read.
        unpaused[kind].after(after).takeWhile { it.health.nextPollAt <= now }.take(limit).toList()

    // The rows that follow [start], or every row without one. They are read as a sequence, because asking the view for
    // its size would walk every row after [start].
    private fun <P : Any> TreeMap<P, Subscription>?.after(start: P?): Sequence<Subscription> = when {
        this == null -> emptySequence()
        start == null -> values.asSequence()
        else -> tailMap(start, false).values.asSequence()
    }

    private companion object {
        val LIST_ORDER: Comparator<SubscriptionKey> = compareBy<SubscriptionKey> { it.channel.value }
            .thenBy { it.kind }
            .thenBy(StoredText.ORDER) { it.target }

        val DUE_ORDER: Comparator<DuePosition> = compareBy<DuePosition> { it.dueAt }
            .thenBy { it.key.guild.value }
            .thenBy { it.key.channel.value }
            .thenBy(StoredText.ORDER) { it.key.target }
    }
}
