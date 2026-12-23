package com.spartanlabs.bottools.logging

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.JobId
import com.spartanlabs.bottools.id.MessageId
import com.spartanlabs.bottools.id.NameSyntax
import com.spartanlabs.bottools.id.PluginId
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.id.UserId
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration
//endregion

/**
 * The fields of one event, as the block of an [EventLog] call adds them: each a key with a typed value, logged in the
 * order they are added.
 *
 * **The key rule.** A key is in the grammar of [EventName], at most 64 characters in all, the `_ms` of a [duration]
 * included. It does not equal a key the event already has, is not the start of one up to a dot, and is not continued
 * from one at a dot: beside `poll.id`, neither `poll` nor `poll.id.kind` can be added. `message` and [EventName.KEY]
 * are taken from the start. The first use of a key wins. A field with a wrong key is left out and the event is logged
 * with the others; no function here throws.
 *
 * **Choosing a key.** Name a key for what it holds, under a first segment of your own: `poll.votes`, `poll.option.id`.
 *
 * - Do not start a key with `message`, `log`, `error`, `process`, `service`, `event`, `tags` or `ecs`. Log formats use
 *   these for the record itself, and a record that carries both can be refused or lost. A failure's kind goes under
 *   `failure.kind`, not `error.kind`.
 * - Do not name a key `msg`, `level`, `severity`, `status`, `time`, `timestamp`, `date`, `host`, `hostname`, `source`,
 *   `trace_id`, `span_id`, `logger_name`, `thread_name`, `level_value`, `stack_trace`, `id` or `duration`. A log format
 *   or store reads these as its own.
 * - Do not let one key be the start of another, as `poll` is of `poll.id`.
 * - Do not tell two keys apart only by `.` and `_`. Some stores keep both as `_`.
 * - Give a key one type and one meaning in every event.
 * - Leave the unit of a duration to [duration], which adds `_ms`. Put any other unit in the key, as in
 *   `export.size_bytes`.
 * - Keep a key under 50 characters.
 * - Give a second id of one kind a key of its own: `user.target.id` for a second user.
 *
 * **What a field may hold.** The functions admit the ids of guilds, users, channels, roles, messages, plugins and jobs,
 * counts, flags, durations and texts, and no other kind of value. A user's id identifies a person and a message's id
 * what a person wrote, so a record that has one is data about that person. No field may carry a secret. Only [text]
 * takes a free text, and it has a stricter rule of its own.
 *
 * A set of fields used more than once is an extension function of the module:
 *
 * ```kotlin
 * fun EventFields.member(guild: GuildId, user: UserId) {
 *     guild(guild)
 *     user(user)
 * }
 * ```
 *
 * An instance belongs to the one call that made it and is not thread-safe: the block fills it on the calling thread.
 *
 * It is Experimental: it may change incompatibly in a feature release until it graduates.
 */
// One function per kind of value, and none for any other object.
@Suppress("TooManyFunctions")
@ExperimentalBotToolsApi
public class EventFields internal constructor() {

    private val accepted = LinkedHashMap<String, Any>()
    private val refused = mutableListOf<String>()

    //region What the emitter reads
    /** The fields added so far, in the order they were added, without the ones left out: a live view, not a copy. */
    internal val entries: Map<String, Any>
        get() = accepted

    /**
     * One phrase per field left out, in the order of the calls: the field's position in the block, counted from 1, and
     * why its key is wrong. No phrase holds a key or a value.
     */
    internal val mistakes: List<String>
        get() = refused
    //endregion

    //region Ids
    /**
     * Adds a guild's id, as unsigned decimal text.
     *
     * @param id the guild.
     * @param key the field's key, `guild.id` unless the call says otherwise.
     */
    public fun guild(id: GuildId, key: String = "guild.id") {
        put(key, id.toString())
    }

    /**
     * Adds a user's id, as unsigned decimal text.
     *
     * @param id the user.
     * @param key the field's key, `user.id` unless the call says otherwise.
     */
    public fun user(id: UserId, key: String = "user.id") {
        put(key, id.toString())
    }

    /**
     * Adds a channel's id, as unsigned decimal text.
     *
     * @param id the channel.
     * @param key the field's key, `channel.id` unless the call says otherwise.
     */
    public fun channel(id: ChannelId, key: String = "channel.id") {
        put(key, id.toString())
    }

    /**
     * Adds a role's id, as unsigned decimal text.
     *
     * @param id the role.
     * @param key the field's key, `role.id` unless the call says otherwise.
     */
    public fun role(id: RoleId, key: String = "role.id") {
        put(key, id.toString())
    }

    /**
     * Adds a message's id, as unsigned decimal text.
     *
     * The default key is `message_id`: `message` is taken from the start, so no key can be `message` or begin with
     * `message.`.
     *
     * @param id the message.
     * @param key the field's key, `message_id` unless the call says otherwise.
     */
    public fun message(id: MessageId, key: String = "message_id") {
        put(key, id.toString())
    }

    /**
     * Adds a plugin's id, as its text.
     *
     * @param id the plugin.
     * @param key the field's key, `plugin.id` unless the call says otherwise.
     */
    public fun plugin(id: PluginId, key: String = "plugin.id") {
        put(key, id.value)
    }

    /**
     * Adds a job's id, as its text.
     *
     * @param id the job.
     * @param key the field's key, `job.id` unless the call says otherwise.
     */
    public fun job(id: JobId, key: String = "job.id") {
        put(key, id.value)
    }
    //endregion

    //region Counts, flags, durations and texts
    /**
     * Adds a count, recorded as a [Long].
     *
     * @param key the field's key.
     * @param value the count.
     */
    public fun count(key: String, value: Int) {
        put(key, value.toLong())
    }

    /**
     * Adds a count, recorded as a [Long].
     *
     * @param key the field's key.
     * @param value the count.
     */
    public fun count(key: String, value: Long) {
        put(key, value)
    }

    /**
     * Adds a yes or no, recorded as a [Boolean].
     *
     * @param key the field's key.
     * @param value the flag.
     */
    public fun flag(key: String, value: Boolean) {
        put(key, value)
    }

    /**
     * Adds a duration, recorded as a [Long] of whole milliseconds under a key that ends in `_ms`.
     *
     * The suffix is added once: `elapsed` becomes `elapsed_ms`, and `wait_ms` stays. The fraction of a millisecond is
     * dropped. [Duration.INFINITE] is recorded as [Long.MAX_VALUE], and its negation as [Long.MIN_VALUE].
     *
     * @param key the field's key, with or without its `_ms`.
     * @param value the duration.
     */
    public fun duration(key: String, value: Duration) {
        put(key.removeSuffix(MILLISECONDS) + MILLISECONDS, value.inWholeMilliseconds)
    }

    /**
     * Adds a text, made safe to log on one line and cut at a limit.
     *
     * A line feed, a carriage return and a tab are recorded as `\n`, `\r` and `\t`; every other control character, the
     * line and paragraph separators, the bidirectional embeddings, overrides and isolates and an unpaired surrogate as
     * `\u` and four hexadecimal digits. Everything else stays, the backslash and the double quote included. A recorded
     * text of more than [maxLength] code points is cut to end in the mark `\…`, which counts as two of them.
     *
     * On a plain text layout a `"` inside a value can look like the start of a further field; a JSON encoder keeps the
     * value one string.
     *
     * No secret and no person's name goes into a text: the function takes any string and cannot tell.
     *
     * @param key the field's key.
     * @param value the text, from any source.
     * @param maxLength the most code points recorded, 512 unless the call says otherwise; a limit below 2 counts as 2.
     */
    public fun text(key: String, value: String, maxLength: Int = TEXT_MAX_LENGTH) {
        put(key, logText(value, maxLength))
    }
    //endregion

    private fun put(key: String, value: Any) {
        val mistake = mistakeIn(key, RECORD_KEYS + accepted.keys)
        // Every field before this one is either accepted or refused, so the two sizes count them all.
        val position = accepted.size + refused.size + 1

        if (mistake == null) accepted[key] = value else refused += "field $position, whose $mistake"
    }
}

// The code points a text field holds unless the call says otherwise.
private const val TEXT_MAX_LENGTH = 512

// The unit a duration's key ends in.
private const val MILLISECONDS = "_ms"

// The keys every record has: the text of the event, as log formats name it, and the event's name.
@OptIn(ExperimentalBotToolsApi::class)
private val RECORD_KEYS = setOf("message", EventName.KEY)

// What is wrong with [key] beside the keys already [taken], or null. The phrase never holds a key.
private fun mistakeIn(key: String, taken: Set<String>): String? = when {
    !NameSyntax.isValid(key, NameSyntax.NAME_MAX_LENGTH) ->
        "key is not valid: expected ${NameSyntax.expected(NameSyntax.NAME_MAX_LENGTH)}"
    // A store that reads a dot as nesting holds a value or further keys at one place, never both.
    taken.any { it == key || it.startsWith("$key.") || key.startsWith("$it.") } ->
        "key equals another key of the event, or one is the start of the other up to a dot"
    else -> null
}
