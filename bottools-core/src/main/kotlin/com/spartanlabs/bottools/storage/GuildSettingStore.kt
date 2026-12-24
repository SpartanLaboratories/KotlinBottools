package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.SettingKey
//endregion

/**
 * Keeps the settings of guilds: one text for each guild and [SettingKey]. What a text means is its reader's to say.
 *
 * **What a caller relies on.**
 * - Each call is one complete unit of work, applied whole or not at all, and calls may be made at the same time from
 *   any thread.
 * - Where the work of a call runs is the implementation's choice; the caller resumes in its own coroutine context.
 * - An expected failure is in the [Result] and is a [StorageException]. Only [read] returns
 *   [StorageException.NotFound]; a list with nothing in it is an empty list and a success.
 * - A value has any length, the empty text included, and is returned as it was given. One that holds U+0000 or an
 *   unpaired surrogate is refused with [IllegalArgumentException], thrown and never in the [Result], and nothing is
 *   written.
 * - A list that a call returned never changes.
 * - A call from a cancelled coroutine throws its
 *   [CancellationException][kotlin.coroutines.cancellation.CancellationException] and applies nothing, reads included.
 *   A call cancelled while it runs may or may not have been applied, so a caller that must know reads again.
 *
 * **What an implementer keeps to.**
 * - All of the above, and the order the list states.
 * - A value is checked by building the [GuildSetting] that carries it, before anything is written.
 * - A key that was stored is built through [SettingKey.parse][SettingKey.Companion.parse], and a stored row that a
 *   name, an id or [GuildSetting] refuses is reported as [StorageException.Corrupt].
 * - A failure is one of the six kinds of [StorageException] or a subclass of one, never a bare failure of the driver.
 *
 * **Stable Core (call), Experimental (implement).** Implementing or delegating to this interface needs
 * `@OptIn(ExperimentalForInheritanceBotToolsApi::class)`; calling it and passing it are Stable Core, and the supplied
 * [InMemoryStorage] needs no opt-in.
 */
@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface GuildSettingStore {

    /**
     * The value of a guild's setting.
     *
     * @param guild the guild whose setting to read.
     * @param key which setting to read.
     * @return `Result.success` of the stored text, or `Result.failure` of a [StorageException]:
     *   [StorageException.NotFound] of [DataSetName.GuildSettings] when the guild has no value for the setting.
     */
    public suspend fun read(guild: GuildId, key: SettingKey): Result<String>

    /**
     * Stores [value] in place of the one the guild has for the setting, if there is one.
     *
     * @param guild the guild whose setting to write.
     * @param key which setting to write.
     * @param value the text to store.
     * @return a success once the value is stored, or `Result.failure` of a [StorageException].
     * @throws IllegalArgumentException if [value] holds U+0000 or an unpaired surrogate; the message never holds it.
     */
    public suspend fun set(guild: GuildId, key: SettingKey, value: String): Result<Unit>

    /**
     * Removes the value of a guild's setting.
     *
     * @param guild the guild whose setting to remove.
     * @param key which setting to remove.
     * @return `Result.success` of `true` when a value was removed and of `false` when there was none, or
     *   `Result.failure` of a [StorageException].
     */
    public suspend fun clear(guild: GuildId, key: SettingKey): Result<Boolean>

    /**
     * Every setting that [guild] has a value for, ordered by key.
     *
     * @param guild the guild whose settings to read.
     * @return `Result.success` of the settings, an empty list when there are none, or `Result.failure` of a
     *   [StorageException].
     */
    public suspend fun settingsOf(guild: GuildId): Result<List<GuildSetting>>
}
