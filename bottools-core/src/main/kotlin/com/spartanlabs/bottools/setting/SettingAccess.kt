package com.spartanlabs.bottools.setting

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.result.flatMap
import com.spartanlabs.bottools.storage.GuildSettingStore
import com.spartanlabs.bottools.storage.StorageException
import com.spartanlabs.bottools.storage.StoredText
//endregion

/**
 * The value of a guild's setting: the stored one, else the setting's default.
 *
 * The default of an unset setting is returned and not stored. A stored text that does not decode is a failure, with a
 * default or without one: the default never takes its place.
 *
 * To unset a setting on purpose, call the store's [clear][GuildSettingStore.clear] with [setting]'s
 * [key][Setting.key]: the next read gives the default. [readFormatted] gives the same value as a person sees it.
 *
 * A call from a cancelled coroutine throws its
 * [CancellationException][kotlin.coroutines.cancellation.CancellationException] and reads nothing.
 *
 * Where the store's work runs is the store's choice; the caller resumes in its own coroutine context.
 * This function holds no state of its own, so calls may be made at the same time from any thread, as the store allows.
 *
 * @param T the type of the setting's value.
 * @receiver the store that holds the guild's settings.
 * @param guild the guild whose setting to read.
 * @param setting which setting to read.
 * @return `Result.success` of the value, or `Result.failure` of a [StorageException]:
 *   [StorageException.NotFound] of
 *   [DataSetName.GuildSettings][com.spartanlabs.bottools.storage.DataSetName.GuildSettings] when the guild has no value
 *   for the setting and the setting has no default; [StorageException.Corrupt], with the codec's failure as its cause,
 *   when the stored text does not decode; any other failure of the store, unchanged. No message of these failures holds
 *   the stored text. A failure of the store can have a cause, whose message is that of the layer below the store.
 * @throws kotlin.coroutines.cancellation.CancellationException if the calling coroutine is already cancelled. Nothing
 *   is read.
 */
public suspend fun <T : Any> GuildSettingStore.read(guild: GuildId, setting: Setting<T>): Result<T> =
    read(guild, setting.key).fold(
        { text -> setting.decodeStored(text) },
        { failure ->
            if (failure is StorageException.NotFound && setting.hasDefault) {
                setting.defaultValue()
            } else {
                Result.failure(failure)
            }
        },
    )

/**
 * Stores [value], in place of the one the guild has for the setting, if there is one.
 *
 * A value that the codec refuses is refused before the store is called, whether or not the caller is cancelled. What a
 * person typed goes through [writeParsed], which returns a failure where this function throws.
 *
 * Any other call from a cancelled coroutine throws its
 * [CancellationException][kotlin.coroutines.cancellation.CancellationException] and stores nothing. A call cancelled
 * while it runs may or may not have stored the value.
 *
 * Where the store's work runs is the store's choice; the caller resumes in its own coroutine context.
 * This function holds no state of its own, so calls may be made at the same time from any thread, as the store allows.
 *
 * @param T the type of the setting's value.
 * @receiver the store that holds the guild's settings.
 * @param guild the guild whose setting to write.
 * @param setting which setting to write.
 * @param value the value to store.
 * @return a success once the value is stored, or `Result.failure` of the store's [StorageException], unchanged. A
 *   refused value and a cancellation are thrown, never returned.
 * @throws IllegalArgumentException if the setting's codec cannot hold [value] or cannot read it back, or if the stored
 *   text of [value] holds U+0000 or an unpaired surrogate. Nothing is stored, and the message never holds [value].
 * @throws kotlin.coroutines.cancellation.CancellationException if the calling coroutine is already cancelled and the
 *   codec does not refuse [value]. Nothing is stored.
 */
public suspend fun <T : Any> GuildSettingStore.write(guild: GuildId, setting: Setting<T>, value: T): Result<Unit> =
    set(guild, setting.key, setting.codec.encodeChecked(value))

/**
 * The value of a guild's setting as a person sees it: what [read] gives, in the codec's
 * [shown form][com.spartanlabs.bottools.text.TextCodec.format].
 *
 * **An unset setting shows its default.** The store's own [read][GuildSettingStore.read] with [setting]'s
 * [key][Setting.key] tells a default from a stored value.
 *
 * A call from a cancelled coroutine throws its
 * [CancellationException][kotlin.coroutines.cancellation.CancellationException] and reads nothing.
 *
 * Where the store's work runs is the store's choice; the caller resumes in its own coroutine context.
 * This function holds no state of its own, so calls may be made at the same time from any thread, as the store allows.
 *
 * @receiver the store that holds the guild's settings.
 * @param guild the guild whose setting to show.
 * @param setting which setting to show.
 * @return `Result.success` of the shown form, or `Result.failure` of a [StorageException], as [read] returns it.
 * @throws kotlin.coroutines.cancellation.CancellationException if the calling coroutine is already cancelled. Nothing
 *   is read.
 * @throws Throwable if the setting's codec breaks its contract by throwing, for example from
 *   [format][com.spartanlabs.bottools.text.TextCodec.format]: what the codec threw, unchanged.
 */
public suspend fun GuildSettingStore.readFormatted(guild: GuildId, setting: Setting<*>): Result<String> =
    readAndFormat(guild, setting)

/**
 * Parses what a person typed and stores the value's stored form, in place of the one the guild has for the setting, if
 * there is one.
 *
 * Text that does not parse, or whose stored form no store takes, is refused before the store is called, whether or not
 * the caller is cancelled.
 *
 * Any other call from a cancelled coroutine throws its
 * [CancellationException][kotlin.coroutines.cancellation.CancellationException] and stores nothing. A call cancelled
 * while it runs may or may not have stored the value.
 *
 * Where the store's work runs is the store's choice; the caller resumes in its own coroutine context.
 * This function holds no state of its own, so calls may be made at the same time from any thread, as the store allows.
 *
 * @receiver the store that holds the guild's settings.
 * @param guild the guild whose setting to change.
 * @param setting which setting to change.
 * @param input the text as the person typed it.
 * @return `Result.success` of the **shown form of what was stored,** so that a caller can echo it, or `Result.failure`:
 *   the codec's [ValueFormatException] when [input] does not parse; a [ValueFormatException] whose phrase adds
 *   `with no U+0000 and no unpaired surrogate` when no store takes the stored form; or the store's
 *   [StorageException], unchanged. No message of these failures holds [input] or the stored form. A failure of the
 *   store can have a cause, whose message is that of the layer below the store.
 * @throws IllegalArgumentException only for a codec that breaks its contract, whose
 *   [parse][com.spartanlabs.bottools.text.TextCodec.parse] accepts a value that it cannot hold or cannot read back.
 *   Nothing is stored.
 * @throws kotlin.coroutines.cancellation.CancellationException if the calling coroutine is already cancelled and
 *   [input] is not refused. Nothing is stored.
 * @throws Throwable if the setting's codec breaks its contract by throwing, for example from
 *   [format][com.spartanlabs.bottools.text.TextCodec.format]: what the codec threw, unchanged. Nothing is stored.
 */
public suspend fun GuildSettingStore.writeParsed(guild: GuildId, setting: Setting<*>, input: String): Result<String> =
    parseAndWrite(guild, setting, input)

private fun <T : Any> Setting<T>.decodeStored(text: String): Result<T> =
    codec.decode(text).fold(
        { Result.success(it) },
        { Result.failure(StorageException.Corrupt("the value of the setting $key", it)) },
    )

// This function and the next name the type that a Setting<*> leaves open: a value goes back into the codec it came
// from.
private suspend fun <T : Any> GuildSettingStore.readAndFormat(guild: GuildId, setting: Setting<T>): Result<String> =
    read(guild, setting).map { setting.codec.format(it) }

private suspend fun <T : Any> GuildSettingStore.parseAndWrite(
    guild: GuildId,
    setting: Setting<T>,
    input: String,
): Result<String> =
    setting.codec.parse(input).flatMap { value ->
        val text = setting.codec.encodeChecked(value)
        // Formatted before the write: a codec that throws here has stored nothing.
        val shown = setting.codec.format(value)
        if (StoredText.isStorable(text)) {
            set(guild, setting.key, text).map { shown }
        } else {
            // A store throws for such a text; this branch returns the failure.
            Result.failure(
                ValueFormatException("${setting.codec.expects}, with no U+0000 and no unpaired surrogate"),
            )
        }
    }
