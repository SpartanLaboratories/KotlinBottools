package com.spartanlabs.testing.support.bottools.setting

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.SettingKey
import com.spartanlabs.bottools.storage.GuildSetting
import com.spartanlabs.bottools.storage.GuildSettingStore
import com.spartanlabs.bottools.storage.InMemoryStorage
//endregion

/**
 * A settings store that notes each call by the operation's name, and then fails it or passes it on.
 *
 * @param store the store that a call is passed on to.
 * @param failure what every call fails with, or `null` to pass each call on to [store].
 */
@OptIn(ExperimentalForInheritanceBotToolsApi::class)
internal class WatchingSettingStore(
    private val store: GuildSettingStore = InMemoryStorage(),
    private val failure: Throwable? = null,
) : GuildSettingStore {

    /** The name of each call made so far, oldest first. */
    val calls: MutableList<String> = mutableListOf()

    override suspend fun read(guild: GuildId, key: SettingKey): Result<String> =
        noted("read") { store.read(guild, key) }

    override suspend fun set(guild: GuildId, key: SettingKey, value: String): Result<Unit> =
        noted("set") { store.set(guild, key, value) }

    override suspend fun clear(guild: GuildId, key: SettingKey): Result<Boolean> =
        noted("clear") { store.clear(guild, key) }

    override suspend fun settingsOf(guild: GuildId): Result<List<GuildSetting>> =
        noted("settingsOf") { store.settingsOf(guild) }

    private suspend fun <T> noted(name: String, call: suspend () -> Result<T>): Result<T> {
        calls += name
        return if (failure == null) call() else Result.failure(failure)
    }
}
