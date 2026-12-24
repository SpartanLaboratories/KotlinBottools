package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.id.GameId
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.JobId
import com.spartanlabs.bottools.id.PluginId
import com.spartanlabs.bottools.id.SettingKey
import com.spartanlabs.bottools.id.UserId
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Arrays
import java.util.TreeMap
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Instant
// 3.2.2 Kotlinx extensions
import kotlinx.coroutines.currentCoroutineContext
import kotlinx.coroutines.ensureActive
//endregion

// One function per operation of the ports.
/**
 * The four keyed stores in memory: for tests, and for a bot that needs no durability. Nothing in it survives the
 * process.
 *
 * It is safe to call from any thread. It runs one call at a time, the transform of an [update] included, so a slow
 * transform holds every other call. A call waits by blocking its thread and never by suspending; every call but an
 * [update] with a slow transform is short.
 *
 * [StorageException.NotFound] is the only failure it returns. It has no clock: every time is passed in.
 *
 * Using it needs no opt-in.
 */
@Suppress("TooManyFunctions")
// Implementing the gated interfaces needs the opt-in. It covers this class alone, and the gate is on implementing them,
// never on using them, so a caller of this class needs none.
@OptIn(ExperimentalForInheritanceBotToolsApi::class)
public class InMemoryStorage : AccountLinkStore, GuildSettingStore, JobStateStore, PluginKvStore {

    // Guards every map below, so each call is one step for every other call.
    private val lock = Any()

    // The rows, grouped by what is listed or erased as one and sorted as a list returns them.
    private val links = HashMap<UserId, TreeMap<GameId, AccountLink>>()
    private val settings = HashMap<GuildId, TreeMap<SettingKey, GuildSetting>>()
    private val jobs = HashMap<JobId, JobState>()
    private val entries = HashMap<PluginId, TreeMap<KvPosition, KvEntry>>()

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

// Where an entry stands in the scan of its plugin: by guild, then user, then the bytes of its text in UTF-8, each taken
// as unsigned. An id the owner lacks counts as 0, which no id is.
private class KvPosition(val guild: Long, private val user: Long, text: String) : Comparable<KvPosition> {

    private val text = text.toByteArray()

    constructor(key: KvKey) : this(guildOf(key.owner), userOf(key.owner), key.text)

    override fun compareTo(other: KvPosition): Int = ORDER.compare(this, other)

    private companion object {
        // The texts are compared byte by byte, each byte as unsigned, which is the order of their UTF-8 bytes. A signed
        // comparison would put every character outside ASCII before the ASCII ones.
        val ORDER: Comparator<KvPosition> = compareBy<KvPosition> { it.guild }
            .thenBy { it.user }
            .thenComparing({ it.text }, Arrays::compareUnsigned)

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
