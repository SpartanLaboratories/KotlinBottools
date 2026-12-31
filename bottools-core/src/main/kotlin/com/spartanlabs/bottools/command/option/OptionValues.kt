package com.spartanlabs.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.bottools.text.TextCodec
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.bottools.text.TextParser
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.entities.Message
import net.dv8tion.jda.api.entities.channel.ChannelType
import net.dv8tion.jda.api.interactions.commands.build.OptionData
//endregion

/**
 * Which values an option takes: their kind, their bounds, and how a raw value is read as one of them.
 *
 * @param T the type of a value.
 */
internal sealed interface OptionValues<T : Any> {

    /** What the values are. */
    val kind: OptionKind

    /** Whether a typed value runs to the end of what was typed. */
    val isGreedy: Boolean get() = false

    /**
     * [raw] as a value of [option].
     *
     * @param raw what was given.
     * @param option the option the failure names.
     * @return the value, or an [ArgumentError.Unparseable] for what is no such value or an [ArgumentError.OutOfRange]
     *   for one outside the bounds.
     */
    fun read(raw: RawValue, option: OptionKey<*>): Result<T>

    /**
     * Whether [value] is inside the bounds.
     *
     * @param value the value to test.
     * @return `true` for a value that can be given; always `true` where the values have no bounds.
     */
    fun holds(value: T): Boolean = true

    /**
     * The text Discord is given for [choice], and sends back when it is picked.
     *
     * @param choice one of the option's choices.
     * @return the choice's own value where the values are texts, its name where a parser reads them, or `null` for
     *   values of any other kind, such as numbers, which Discord takes and sends as numbers.
     */
    fun textOf(choice: Choice<T>): String? = null

    //region Texts, numbers, and yes and no
    /**
     * Texts, taken as they are.
     *
     * @property length the lengths taken, in code points, or `null` for Discord's own.
     * @property isGreedy whether a typed value runs to the end of what was typed.
     */
    data class Text(val length: IntRange?, override val isGreedy: Boolean) : OptionValues<String> {

        private val limits: IntRange get() = length ?: DISCORD_LENGTHS

        override val kind: OptionKind get() = OptionKind.TEXT

        override fun read(raw: RawValue, option: OptionKey<*>): Result<String> = when {
            raw !is RawValue.Text -> unparseable(option, A_TEXT)
            holds(raw.text) -> Result.success(raw.text)
            else -> outOfRange(option, limits.first, limits.last)
        }

        override fun holds(value: String): Boolean = value.codePointCount(0, value.length) in limits

        override fun textOf(choice: Choice<String>): String = choice.value
    }

    /**
     * Values read from a text by [parser].
     *
     * @param T the type of a value.
     * @property parser reads the text.
     * @property isGreedy whether a typed value runs to the end of what was typed.
     */
    data class Parsed<T : Any>(val parser: TextParser<T>, override val isGreedy: Boolean) : OptionValues<T> {

        override val kind: OptionKind get() = OptionKind.TEXT

        override fun read(raw: RawValue, option: OptionKey<*>): Result<T> =
            if (raw is RawValue.Text) {
                parser.parse(raw.text).fold({ Result.success(it) }, { unparseable(option, expectedBy(it)) })
            } else {
                unparseable(option, A_TEXT)
            }

        override fun textOf(choice: Choice<T>): String = choice.name

        private fun expectedBy(failure: Throwable): String =
            (failure as? ValueFormatException)?.expected ?: "a valid value"
    }

    /**
     * Whole numbers.
     *
     * @param T `Int` or `Long`.
     * @property range the numbers taken, or `null` for Discord's own.
     * @property narrow converts a number the option takes to a [T].
     */
    data class WholeNumber<T : Number>(val range: LongRange?, val narrow: (Long) -> T) : OptionValues<T> {

        private val limits: LongRange get() = range ?: DISCORD_WHOLE_NUMBERS

        override val kind: OptionKind get() = OptionKind.WHOLE_NUMBER

        override fun read(raw: RawValue, option: OptionKey<*>): Result<T> {
            val number = when (raw) {
                is RawValue.WholeNumber -> raw.value
                is RawValue.Text -> ANY_LONG.parse(raw.text).getOrNull()
                else -> null
            }
            return when {
                number != null && number in limits -> Result.success(narrow(number))
                number != null || isTooLong(raw) -> outOfRange(option, limits.first, limits.last)
                else -> noNumber(option, "a whole number", range)
            }
        }

        override fun holds(value: T): Boolean = value.toLong() in limits

        // A whole number with no leading zero that no Long holds. The codec has already read every one that a Long does
        // hold.
        private fun isTooLong(raw: RawValue): Boolean = raw is RawValue.Text && CANONICAL.matches(raw.text.trim())
    }

    /**
     * Numbers.
     *
     * @property range the numbers taken, or `null` for Discord's own.
     */
    data class Decimal(val range: ClosedRange<Double>?) : OptionValues<Double> {

        private val limits: ClosedRange<Double> get() = range ?: DISCORD_NUMBERS

        override val kind: OptionKind get() = OptionKind.NUMBER

        override fun read(raw: RawValue, option: OptionKey<*>): Result<Double> {
            val number = when (raw) {
                is RawValue.Decimal -> raw.value
                // toDouble alone also reads texts such as NaN, Infinity, 1e0, 1f and 1d.
                is RawValue.Text -> raw.text.trim().takeIf(DECIMAL::matches)?.toDouble()
                else -> null
            }
            return when {
                number == null -> noNumber(option, "a number", range)
                holds(number) -> Result.success(number)
                else -> outOfRange(option, limits.start, limits.endInclusive)
            }
        }

        override fun holds(value: Double): Boolean = value.isFinite() && value in limits
    }

    /** Yes and no. */
    data object YesNo : OptionValues<Boolean> {

        override val kind: OptionKind get() = OptionKind.YES_NO

        override fun read(raw: RawValue, option: OptionKey<*>): Result<Boolean> =
            if (raw is RawValue.YesNo) Result.success(raw.value) else TextCodecs.boolean.readTyped(raw, option)
    }
    //endregion

    //region Persons, roles, channels and files
    /** Persons. */
    data object User : OptionValues<UserId> {

        override val kind: OptionKind get() = OptionKind.USER

        override fun read(raw: RawValue, option: OptionKey<*>): Result<UserId> =
            if (raw is RawValue.User) Result.success(raw.id) else TextCodecs.userId.readTyped(raw, option)
    }

    /** Roles. */
    data object Role : OptionValues<RoleId> {

        override val kind: OptionKind get() = OptionKind.ROLE

        override fun read(raw: RawValue, option: OptionKey<*>): Result<RoleId> =
            if (raw is RawValue.Role) Result.success(raw.id) else TextCodecs.roleId.readTyped(raw, option)
    }

    /**
     * Channels.
     *
     * @property types the kinds of channel taken, or an empty set for every kind.
     */
    data class Channel(val types: Set<ChannelType>) : OptionValues<ChannelId> {

        override val kind: OptionKind get() = OptionKind.CHANNEL

        override fun read(raw: RawValue, option: OptionKey<*>): Result<ChannelId> = when {
            raw !is RawValue.Channel -> TextCodecs.channelId.readTyped(raw, option)
            raw.type == null || types.isEmpty() || raw.type in types -> Result.success(raw.id)
            else -> unparseable(option, "a channel of one of these kinds: " + types.joinToString { it.words() })
        }

        // GUILD_NEWS_THREAD reads as "news thread".
        private fun ChannelType.words(): String = name.removePrefix("GUILD_").lowercase().replace('_', ' ')
    }

    /** Persons and roles. */
    data object Mentionable : OptionValues<MentionableId> {

        override val kind: OptionKind get() = OptionKind.MENTIONABLE

        override fun read(raw: RawValue, option: OptionKey<*>): Result<MentionableId> =
            idOf(raw)?.let { Result.success(it) } ?: unparseable(option, "a user or role mention")

        private fun idOf(raw: RawValue): MentionableId? = when (raw) {
            is RawValue.User -> MentionableId.User(raw.id)
            is RawValue.Role -> MentionableId.Role(raw.id)
            is RawValue.Text -> mentioned(raw.text.trim())
            else -> null
        }

        // A bare id says neither that it is a person's nor that it is a role's, so only a mention is read.
        private fun mentioned(text: String): MentionableId? = when {
            text.startsWith("<@&") -> TextCodecs.roleId.parse(text).getOrNull()?.let { MentionableId.Role(it) }
            text.startsWith("<@") -> TextCodecs.userId.parse(text).getOrNull()?.let { MentionableId.User(it) }
            else -> null
        }
    }

    /** Files. */
    data object Attachment : OptionValues<Message.Attachment> {

        override val kind: OptionKind get() = OptionKind.ATTACHMENT

        override fun read(raw: RawValue, option: OptionKey<*>): Result<Message.Attachment> =
            if (raw is RawValue.Attachment) {
                Result.success(raw.attachment)
            } else {
                unparseable(option, "an attached file")
            }
    }
    //endregion
}

//region What Discord takes
private val DISCORD_LENGTHS: IntRange = 1..OptionData.MAX_STRING_OPTION_LENGTH

/** The numbers Discord takes: those of an option without a range, and the most that a range can hold. */
internal val DISCORD_NUMBERS: ClosedRange<Double> = OptionData.MIN_NEGATIVE_NUMBER..OptionData.MAX_POSITIVE_NUMBER

/** The whole numbers Discord takes: those of an option without a range, and the most that a range can hold. */
internal val DISCORD_WHOLE_NUMBERS: LongRange =
    OptionData.MIN_NEGATIVE_NUMBER.toLong()..OptionData.MAX_POSITIVE_NUMBER.toLong()
//endregion

//region Typed numbers
// The whole Long range, so that a number outside an option's own range is out of range, not unparseable.
private val ANY_LONG: TextCodec<Long> = TextCodecs.long(Long.MIN_VALUE..Long.MAX_VALUE)

// A whole number other than zero, with no leading zero and an optional sign.
//language=RegExp
private val CANONICAL = Regex("[+-]?[1-9][0-9]*")

// Digits with an optional sign and an optional decimal part after ".", or a decimal part alone.
//language=RegExp
private val DECIMAL = Regex("[+-]?(?:(?:0|[1-9][0-9]*)(?:\\.[0-9]+)?|\\.[0-9]+)")
//endregion

//region Failures
private const val A_TEXT = "a text"

private fun unparseable(option: OptionKey<*>, expected: String): Result<Nothing> =
    Result.failure(ArgumentError.Unparseable(option, expected))

private fun outOfRange(option: OptionKey<*>, minimum: Number, maximum: Number): Result<Nothing> =
    Result.failure(ArgumentError.OutOfRange(option, minimum, maximum))

private fun <N> noNumber(option: OptionKey<*>, expected: String, range: ClosedRange<N>?): Result<Nothing>
    where N : Number, N : Comparable<N> {
    val phrase = if (range == null) expected else "$expected from ${range.start} to ${range.endInclusive}"
    return Result.failure(ArgumentError.Unparseable(option, phrase, range?.start, range?.endInclusive))
}

private fun <T : Any> TextCodec<T>.readTyped(raw: RawValue, option: OptionKey<*>): Result<T> =
    (raw as? RawValue.Text)?.let { parse(it.text).getOrNull() }?.let { Result.success(it) }
        ?: unparseable(option, expects)
//endregion
