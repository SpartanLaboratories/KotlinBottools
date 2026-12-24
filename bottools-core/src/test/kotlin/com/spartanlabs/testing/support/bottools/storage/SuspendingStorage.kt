package com.spartanlabs.testing.support.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.id.GameId
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.JobId
import com.spartanlabs.bottools.id.PluginId
import com.spartanlabs.bottools.id.SettingKey
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.bottools.storage.AccountLink
import com.spartanlabs.bottools.storage.AccountLinkStore
import com.spartanlabs.bottools.storage.GuildSetting
import com.spartanlabs.bottools.storage.GuildSettingStore
import com.spartanlabs.bottools.storage.InMemoryStorage
import com.spartanlabs.bottools.storage.JobState
import com.spartanlabs.bottools.storage.JobStateStore
import com.spartanlabs.bottools.storage.KvEntry
import com.spartanlabs.bottools.storage.KvKey
import com.spartanlabs.bottools.storage.PluginKvStore
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Instant
// 3.2.2 Kotlinx extensions
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
//endregion

/**
 * The four stores over one [InMemoryStorage], each call run on another dispatcher, as the calls of a store over a
 * database are, so that each result reaches its caller through a resumed coroutine.
 */
@OptIn(ExperimentalForInheritanceBotToolsApi::class)
internal class SuspendingStorage : AccountLinkStore, GuildSettingStore, JobStateStore, PluginKvStore {

    private val storage = InMemoryStorage()

    //region Account links
    override suspend fun link(link: AccountLink): Result<Unit> = dispatched { storage.link(link) }

    override suspend fun unlink(user: UserId, game: GameId): Result<Boolean> = dispatched { storage.unlink(user, game) }

    override suspend fun read(user: UserId, game: GameId): Result<AccountLink> = dispatched { storage.read(user, game) }

    override suspend fun linksOf(user: UserId): Result<List<AccountLink>> = dispatched { storage.linksOf(user) }

    override suspend fun linksFor(users: Set<UserId>, game: GameId): Result<List<AccountLink>> =
        dispatched { storage.linksFor(users, game) }
    //endregion

    //region Guild settings
    override suspend fun read(guild: GuildId, key: SettingKey): Result<String> = dispatched { storage.read(guild, key) }

    override suspend fun set(guild: GuildId, key: SettingKey, value: String): Result<Unit> =
        dispatched { storage.set(guild, key, value) }

    override suspend fun clear(guild: GuildId, key: SettingKey): Result<Boolean> =
        dispatched { storage.clear(guild, key) }

    override suspend fun settingsOf(guild: GuildId): Result<List<GuildSetting>> =
        dispatched { storage.settingsOf(guild) }
    //endregion

    //region Job states
    override suspend fun read(job: JobId): Result<JobState> = dispatched { storage.read(job) }

    override suspend fun recordStart(job: JobId, now: Instant): Result<Unit> =
        dispatched { storage.recordStart(job, now) }

    override suspend fun recordSuccess(job: JobId, now: Instant, nextDueAt: Instant, cursor: String): Result<Unit> =
        dispatched { storage.recordSuccess(job, now, nextDueAt, cursor) }

    override suspend fun recordFailure(job: JobId, nextDueAt: Instant): Result<JobState> =
        dispatched { storage.recordFailure(job, nextDueAt) }

    override suspend fun clear(job: JobId): Result<Boolean> = dispatched { storage.clear(job) }
    //endregion

    //region Plugins' entries
    override suspend fun read(key: KvKey): Result<String> = dispatched { storage.read(key) }

    override suspend fun put(key: KvKey, value: String): Result<Unit> = dispatched { storage.put(key, value) }

    override suspend fun remove(key: KvKey): Result<Boolean> = dispatched { storage.remove(key) }

    override suspend fun update(key: KvKey, transform: (String?) -> String): Result<String> =
        dispatched { storage.update(key, transform) }

    override suspend fun entriesOfPlugin(plugin: PluginId, after: KvKey?, limit: Int): Result<List<KvEntry>> =
        dispatched { storage.entriesOfPlugin(plugin, after, limit) }

    override suspend fun entriesOfGuild(
        plugin: PluginId,
        guild: GuildId,
        after: KvKey?,
        limit: Int,
    ): Result<List<KvEntry>> = dispatched { storage.entriesOfGuild(plugin, guild, after, limit) }
    //endregion

    private suspend fun <T> dispatched(call: suspend () -> Result<T>): Result<T> =
        withContext(Dispatchers.Default) { call() }
}
