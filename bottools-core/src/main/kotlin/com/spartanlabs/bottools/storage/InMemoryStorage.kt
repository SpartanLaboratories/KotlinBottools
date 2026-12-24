package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.id.GameId
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.JobId
import com.spartanlabs.bottools.id.PluginId
import com.spartanlabs.bottools.id.SettingKey
import com.spartanlabs.bottools.id.SubscriptionKind
import com.spartanlabs.bottools.id.UserId
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.TreeMap
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Instant
// 3.2.2 Kotlinx extensions
import kotlinx.coroutines.currentCoroutineContext
import kotlinx.coroutines.ensureActive
//endregion

/**
 * The stores of this package and [UserDataEraser] in memory: for tests, and for a bot that needs no durability. Nothing
 * in it survives the process.
 *
 * It is safe to call from any thread. It runs one call at a time, the transform of an [update] included, so a slow
 * transform holds every other call. A call waits by blocking its thread and never by suspending; every call but an
 * erasure and an [update] with a slow transform is short. An erasure looks through every entry of every plugin, and one
 * of a person through every subscription too, so its time grows with them, and other calls wait meanwhile.
 *
 * [StorageException.NotFound] is the only failure it returns. It has no clock: every time is passed in.
 *
 * Using it needs no opt-in.
 */
// One function per operation of the ports.
@Suppress("TooManyFunctions")
// Implementing the gated interfaces needs the opt-in. It covers this class alone, and the gate is on implementing them,
// never on using them, so a caller of this class needs none.
@OptIn(ExperimentalForInheritanceBotToolsApi::class)
public class InMemoryStorage :
    AccountLinkStore, GuildSettingStore, JobStateStore, PluginKvStore, SubscriptionStore, UserDataEraser {

    // Guards every map below, so each call is one step for every other call.
    private val lock = Any()

    // The rows, grouped by what is listed or erased as one and sorted as a list returns them.
    private val links = HashMap<UserId, TreeMap<GameId, AccountLink>>()
    private val settings = HashMap<GuildId, TreeMap<SettingKey, GuildSetting>>()
    private val jobs = HashMap<JobId, JobState>()
    private val entries = HashMap<PluginId, TreeMap<KvPosition, KvEntry>>()
    private val subscriptions = SubscriptionRows()

    //region Account links
    override suspend fun link(link: AccountLink): Result<Unit> = atomically {
        links.getOrPut(link.user) { TreeMap() }[link.game] = link
        Result.success(Unit)
    }

    override suspend fun unlink(user: UserId, game: GameId): Result<Boolean> = atomically {
        Result.success(links[user]?.remove(game) != null)
    }

    override suspend fun read(user: UserId, game: GameId): Result<AccountLink> = atomically {
        links[user]?.get(game).orNotFound(DataSetName.AccountLinks)
    }

    override suspend fun linksOf(user: UserId): Result<List<AccountLink>> = atomically {
        Result.success(links[user]?.values.orEmpty().toList())
    }

    override suspend fun linksFor(users: Set<UserId>, game: GameId): Result<List<AccountLink>> = atomically {
        Result.success(users.sortedBy { it.value }.mapNotNull { links[it]?.get(game) })
    }
    //endregion

    //region Guild settings
    override suspend fun read(guild: GuildId, key: SettingKey): Result<String> = atomically {
        settings[guild]?.get(key)?.value.orNotFound(DataSetName.GuildSettings)
    }

    override suspend fun set(guild: GuildId, key: SettingKey, value: String): Result<Unit> = atomically {
        val setting = GuildSetting(guild, key, value)

        settings.getOrPut(guild) { TreeMap() }[key] = setting
        Result.success(Unit)
    }

    override suspend fun clear(guild: GuildId, key: SettingKey): Result<Boolean> = atomically {
        Result.success(settings[guild]?.remove(key) != null)
    }

    override suspend fun settingsOf(guild: GuildId): Result<List<GuildSetting>> = atomically {
        Result.success(settings[guild]?.values.orEmpty().toList())
    }
    //endregion

    //region Job states
    override suspend fun read(job: JobId): Result<JobState> = atomically {
        jobs[job].orNotFound(DataSetName.JobStates)
    }

    override suspend fun recordStart(job: JobId, now: Instant): Result<Unit> = atomically {
        val before = jobs[job] ?: neverRun(job)

        jobs[job] = JobState(
            job = job,
            nextDueAt = before.nextDueAt,
            lastStartedAt = RecordedTime.At(now),
            lastSucceededAt = before.lastSucceededAt,
            consecutiveFailures = before.consecutiveFailures,
            cursor = before.cursor,
        )
        Result.success(Unit)
    }

    override suspend fun recordSuccess(
        job: JobId,
        now: Instant,
        nextDueAt: Instant,
        cursor: String,
    ): Result<Unit> = atomically {
        val before = jobs[job] ?: neverRun(job)

        jobs[job] = JobState(
            job = job,
            nextDueAt = RecordedTime.At(nextDueAt),
            lastStartedAt = before.lastStartedAt,
            lastSucceededAt = RecordedTime.At(now),
            consecutiveFailures = 0,
            cursor = cursor,
        )
        Result.success(Unit)
    }

    override suspend fun recordFailure(job: JobId, nextDueAt: Instant): Result<JobState> = atomically {
        val before = jobs[job] ?: neverRun(job)
        val after = JobState(
            job = job,
            nextDueAt = RecordedTime.At(nextDueAt),
            lastStartedAt = before.lastStartedAt,
            lastSucceededAt = before.lastSucceededAt,
            consecutiveFailures = before.consecutiveFailures + 1,
            cursor = before.cursor,
        )

        jobs[job] = after
        Result.success(after)
    }

    override suspend fun clear(job: JobId): Result<Boolean> = atomically {
        Result.success(jobs.remove(job) != null)
    }
    //endregion

    //region Plugins' entries
    override suspend fun read(key: KvKey): Result<String> = atomically {
        entries[key.plugin]?.get(KvPosition(key))?.value.orNotFound(DataSetName.ofPlugin(key.plugin))
    }

    override suspend fun put(key: KvKey, value: String): Result<Unit> = atomically {
        store(KvEntry(key, value))
        Result.success(Unit)
    }

    override suspend fun remove(key: KvKey): Result<Boolean> = atomically {
        Result.success(entries[key.plugin]?.remove(KvPosition(key)) != null)
    }

    override suspend fun update(key: KvKey, transform: (String?) -> String): Result<String> = atomically {
        val entry = KvEntry(key, transform(entries[key.plugin]?.get(KvPosition(key))?.value))

        store(entry)
        Result.success(entry.value)
    }

    override suspend fun entriesOfPlugin(plugin: PluginId, after: KvKey?, limit: Int): Result<List<KvEntry>> {
        requirePageLimit(limit)
        require(after == null || after.plugin == plugin) { "The position is from the scan of another plugin" }

        // Without a position, start below every entry: no id is less than Long.MIN_VALUE, and no key's text is empty.
        val start = after?.let { KvPosition(it) } ?: KvPosition(Long.MIN_VALUE, Long.MIN_VALUE, "")
        return atomically { Result.success(page(plugin, start, limit) { true }) }
    }

    override suspend fun entriesOfGuild(
        plugin: PluginId,
        guild: GuildId,
        after: KvKey?,
        limit: Int,
    ): Result<List<KvEntry>> {
        requirePageLimit(limit)

        // Without a position, start below every entry of the guild: no user id is less, and no key's text is empty.
        val start = after?.let { KvPosition(it) } ?: KvPosition(guild.value, Long.MIN_VALUE, "")
        require(after == null || after.plugin == plugin && start.guild == guild.value) {
            "The position is from the scan of another plugin or guild"
        }
        return atomically { Result.success(page(plugin, start, limit) { it.guild == guild.value }) }
    }

    // Stores [entry] in place of the one with its key. The caller holds the lock.
    private fun store(entry: KvEntry) {
        entries.getOrPut(entry.key.plugin) { TreeMap() }[KvPosition(entry.key)] = entry
    }

    // The entries of [plugin] after [start] up to the first one that is not [inScan], at most [limit] of them. The
    // caller holds the lock. A start with an empty text comes before every entry of its ids, as no key's text is empty.
    // The view is read as a sequence, because asking it for its size would walk every entry after [start].
    private fun page(
        plugin: PluginId,
        start: KvPosition,
        limit: Int,
        inScan: (KvPosition) -> Boolean,
    ): List<KvEntry> =
        entries[plugin]?.tailMap(start, false).orEmpty().asSequence()
            .takeWhile { inScan(it.key) }
            .take(limit)
            .map { it.value }
            .toList()
    //endregion

    //region Subscriptions
    override suspend fun subscribe(
        key: SubscriptionKey,
        subject: SubscriptionSubject,
        nextPollAt: Instant,
        cursor: String,
    ): Result<Subscription> {
        // Built before the lookup, so that a cursor which breaks its rule is refused for a row that is there too.
        val added = Subscription(key, subject, cursor, neverPolled(nextPollAt))

        return atomically { Result.success(subscriptions[key] ?: added.also { subscriptions.put(it) }) }
    }

    override suspend fun unsubscribe(key: SubscriptionKey): Result<Boolean> = atomically {
        Result.success(subscriptions.remove(key))
    }

    override suspend fun read(key: SubscriptionKey): Result<Subscription> = atomically {
        subscriptions[key].orNotFound(DataSetName.Subscriptions)
    }

    override suspend fun subscriptionsOf(
        guild: GuildId,
        after: SubscriptionKey?,
        limit: Int,
    ): Result<List<Subscription>> {
        requirePageLimit(limit)
        require(after == null || after.guild == guild) { "The position is from the scan of another guild" }

        return atomically { Result.success(subscriptions.ofGuild(guild, after, limit)) }
    }

    override suspend fun subscriptionsDue(
        kind: SubscriptionKind,
        now: Instant,
        after: DuePosition?,
        limit: Int,
    ): Result<List<Subscription>> {
        requirePageLimit(limit)
        require(after == null || after.key.kind == kind) { "The position is from the scan of another kind" }

        return atomically { Result.success(subscriptions.due(kind, now, after, limit)) }
    }

    override suspend fun recordSuccess(
        key: SubscriptionKey,
        now: Instant,
        nextPollAt: Instant,
        cursor: String,
    ): Result<Unit> {
        StoredText.requireStorable(cursor, "A cursor")

        return changeRow(key) { before ->
            val health = SubscriptionHealth(
                lastPolledAt = RecordedTime.At(now),
                lastSucceededAt = RecordedTime.At(now),
                nextPollAt = nextPollAt,
                consecutiveFailures = 0,
                lastError = "",
                paused = before.health.paused,
            )

            Subscription(key, before.subject, cursor, health)
        }.map { }
    }

    override suspend fun recordFailure(
        key: SubscriptionKey,
        now: Instant,
        nextPollAt: Instant,
        error: String,
        pauseAfter: Int,
    ): Result<Subscription> {
        require(pauseAfter >= 1) { "The number of failures that pauses is at least 1, not $pauseAfter" }
        StoredText.requireStorable(error, "An error")

        return changeRow(key) { before ->
            val failures = before.health.consecutiveFailures + 1
            val health = SubscriptionHealth(
                lastPolledAt = RecordedTime.At(now),
                lastSucceededAt = before.health.lastSucceededAt,
                nextPollAt = nextPollAt,
                consecutiveFailures = failures,
                lastError = error,
                paused = before.health.paused || failures >= pauseAfter,
            )

            Subscription(key, before.subject, before.cursor, health)
        }
    }

    override suspend fun pause(key: SubscriptionKey, reason: String): Result<Unit> {
        StoredText.requireStorable(reason, "A reason")

        return changeRow(key) { before ->
            val health = SubscriptionHealth(
                lastPolledAt = before.health.lastPolledAt,
                lastSucceededAt = before.health.lastSucceededAt,
                nextPollAt = before.health.nextPollAt,
                consecutiveFailures = before.health.consecutiveFailures,
                lastError = reason,
                paused = true,
            )

            Subscription(key, before.subject, before.cursor, health)
        }.map { }
    }

    override suspend fun resume(key: SubscriptionKey, nextPollAt: Instant): Result<Unit> = changeRow(key) { before ->
        val health = SubscriptionHealth(
            lastPolledAt = before.health.lastPolledAt,
            lastSucceededAt = before.health.lastSucceededAt,
            nextPollAt = nextPollAt,
            consecutiveFailures = 0,
            lastError = "",
            paused = false,
        )

        Subscription(key, before.subject, before.cursor, health)
    }.map { }

    // Stores what [change] makes of the row under [key] and returns it. A row that is not there stays away.
    private suspend fun changeRow(
        key: SubscriptionKey,
        change: (Subscription) -> Subscription,
    ): Result<Subscription> = atomically {
        subscriptions[key].orNotFound(DataSetName.Subscriptions).map { row ->
            change(row).also { subscriptions.put(it) }
        }
    }
    //endregion

    //region Erasure
    override suspend fun eraseUser(user: UserId): Result<ErasureReport> = atomically {
        val counts = mapOf(
            DataSetName.AccountLinks to links.remove(user).orEmpty().size,
            DataSetName.Subscriptions to subscriptions.removeAbout(user),
        )

        Result.success(ErasureReport(counts + removeEntries { it.user == user.value }))
    }

    override suspend fun eraseGuild(guild: GuildId): Result<ErasureReport> = atomically {
        val counts = mapOf(
            DataSetName.Subscriptions to subscriptions.removeOf(guild),
            DataSetName.GuildSettings to settings.remove(guild).orEmpty().size,
        )

        Result.success(ErasureReport(counts + removeEntries { it.guild == guild.value }))
    }

    // Removes every entry whose position is [erased], and returns how many each plugin lost, without the plugins that
    // lost none. The caller holds the lock.
    private fun removeEntries(erased: (KvPosition) -> Boolean): Map<DataSetName, Int> = entries
        .mapValues { (_, ofPlugin) ->
            val before = ofPlugin.size

            ofPlugin.keys.removeAll(erased)
            before - ofPlugin.size
        }
        .filterValues { it > 0 }
        .mapKeys { (plugin, _) -> DataSetName.ofPlugin(plugin) }
    //endregion

    // Runs [block] as one step for every other call, unless the caller is cancelled. [block] is no suspend function, so
    // the compiler refuses a suspension while the lock is held.
    private suspend fun <T> atomically(block: () -> Result<T>): Result<T> {
        currentCoroutineContext().ensureActive()
        return synchronized(lock, block)
    }
}

// This value, or a failure that says [dataSet] holds none.
private fun <T : Any> T?.orNotFound(dataSet: DataSetName): Result<T> =
    if (this == null) Result.failure(StorageException.NotFound(dataSet)) else Result.success(this)

// What a job that the store holds nothing of starts from.
private fun neverRun(job: JobId): JobState =
    JobState(job, RecordedTime.NotYet, RecordedTime.NotYet, RecordedTime.NotYet, consecutiveFailures = 0, cursor = "")

// What a subscription that was never polled starts from.
private fun neverPolled(nextPollAt: Instant): SubscriptionHealth = SubscriptionHealth(
    lastPolledAt = RecordedTime.NotYet,
    lastSucceededAt = RecordedTime.NotYet,
    nextPollAt = nextPollAt,
    consecutiveFailures = 0,
    lastError = "",
    paused = false,
)

// Where an entry stands in the scan of its plugin: by guild, then user, then text. An id the owner lacks counts as 0,
// which no id is.
private class KvPosition(val guild: Long, val user: Long, private val text: String) : Comparable<KvPosition> {
    constructor(key: KvKey) : this(guildOf(key.owner), userOf(key.owner), key.text)

    override fun compareTo(other: KvPosition): Int = ORDER.compare(this, other)

    private companion object {
        val ORDER: Comparator<KvPosition> = compareBy<KvPosition> { it.guild }
            .thenBy { it.user }
            .thenBy(StoredText.ORDER) { it.text }

        fun guildOf(owner: KvOwner): Long = when (owner) {
            KvOwner.Global, is KvOwner.User -> 0
            is KvOwner.Guild -> owner.guild.value
            is KvOwner.Member -> owner.guild.value
        }

        fun userOf(owner: KvOwner): Long = when (owner) {
            KvOwner.Global, is KvOwner.Guild -> 0
            is KvOwner.User -> owner.user.value
            is KvOwner.Member -> owner.user.value
        }
    }
}
