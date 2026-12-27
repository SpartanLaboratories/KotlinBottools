package com.spartanlabs.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.MessageId
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.id.UserId
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration
//endregion

/**
 * The supplied codecs: booleans, bounded text, whole numbers, the five ids, durations, enums and lists of any of
 * them.
 *
 * Every codec here keeps these properties:
 * - `decode(encode(v)) == v` for every value `v` it holds, and `encode(decode(t)) == t` whenever `decode(t)` succeeds,
 *   so there is one stored text for a value.
 * - `parse(format(v)) == v` for every value a person can type.
 * - Every failure is a [ValueFormatException] whose `expected` is the codec's [TextCodec.expects], and never holds the
 *   input.
 * - A factory throws [IllegalArgumentException] for an invalid argument, when it is called, never later.
 * - [TextCodec.encode] and [TextCodec.format] throw [IllegalArgumentException] for a value the codec cannot hold, with a
 *   message that never holds the value.
 *
 * Every codec is immutable and safe to share between threads. Two codecs built by the same call are two instances
 * with one behaviour: compare behaviour, never instances.
 */
public object TextCodecs {

    /**
     * Booleans. The stored form is `true` or `false`, exactly. [TextCodec.parse] also reads, after trimming and in any
     * ASCII case, `yes`, `on`, `1`, `enable` and `enabled` as `true`, and `no`, `off`, `0`, `disable` and `disabled` as
     * `false`. [TextCodec.format] is the stored form, and [TextCodec.expects] is `true or false`.
     */
    public val boolean: TextCodec<Boolean> = BooleanCodec

    /**
     * Guild ids. The stored form is the id's unsigned 64-bit decimal, canonical, up to `18446744073709551615`, as the
     * id's `toString()` prints it. [TextCodec.parse] reads the same after trimming; a guild id has no mention form.
     * `0`, a sign and a non-canonical decimal are failures. [TextCodec.format] is the stored form, and
     * [TextCodec.expects] is `a guild id`.
     */
    public val guildId: TextCodec<GuildId> = IdCodec("a guild id", emptyList(), { GuildId(it) }, { it.value })

    /**
     * User ids, with the grammar of [guildId]. [TextCodec.parse] also reads, after trimming, the mentions `<@id>` and
     * `<@!id>`. [TextCodec.expects] is `a user id or mention`.
     */
    public val userId: TextCodec<UserId> =
        // The longer opener is listed first, since `<@` also starts `<@!`.
        IdCodec("a user id or mention", listOf("<@!", "<@"), { UserId(it) }, { it.value })

    /**
     * Channel ids, with the grammar of [guildId]. [TextCodec.parse] also reads, after trimming, the mention `<#id>`.
     * [TextCodec.expects] is `a channel id or mention`.
     */
    public val channelId: TextCodec<ChannelId> =
        IdCodec("a channel id or mention", listOf("<#"), { ChannelId(it) }, { it.value })

    /**
     * Role ids, with the grammar of [guildId]. [TextCodec.parse] also reads, after trimming, the mention `<@&id>`.
     * [TextCodec.expects] is `a role id or mention`.
     */
    public val roleId: TextCodec<RoleId> =
        IdCodec("a role id or mention", listOf("<@&"), { RoleId(it) }, { it.value })

    /**
     * Message ids, with the grammar of [guildId]; a message id has no mention form. [TextCodec.expects] is
     * `a message id`.
     */
    public val messageId: TextCodec<MessageId> =
        IdCodec("a message id", emptyList(), { MessageId(it) }, { it.value })

    /**
     * Texts that are not blank and at most [maxLength] Unicode code points long.
     *
     * The stored form is the text as it is, whitespace kept. [TextCodec.parse] reads the same after trimming
     * surrounding whitespace. [TextCodec.format] is the stored form, and [TextCodec.expects] is
     * `a text that is not blank, at most <maxLength> characters long`. A blank text is one of whitespace characters
     * only, as `isBlank` decides.
     *
     * @param maxLength the longest text held, in code points, as JDA counts Discord's limits.
     * @return the codec.
     * @throws IllegalArgumentException if [maxLength] is below `1`.
     */
    public fun text(maxLength: Int): TextCodec<String> = BoundedTextCodec(maxLength)

    /**
     * Whole numbers of type `Int` in [range].
     *
     * The stored form is the canonical decimal: ASCII digits, `-` for a negative, no `+`, no leading zero and no `-0`.
     * [TextCodec.parse] also reads, after trimming, one leading `+` directly before a digit. [TextCodec.format] is the
     * stored form, and [TextCodec.expects] is `a whole number from <first> to <last>`.
     *
     * @param range the numbers held.
     * @return the codec.
     * @throws IllegalArgumentException if [range] is empty.
     */
    public fun int(range: IntRange): TextCodec<Int> = WholeNumberCodec(range) { it.toIntOrNull() }

    /**
     * Whole numbers of type `Long` in [range], with the grammar of [int].
     *
     * @param range the numbers held.
     * @return the codec.
     * @throws IllegalArgumentException if [range] is empty.
     */
    public fun long(range: LongRange): TextCodec<Long> = WholeNumberCodec(range) { it.toLongOrNull() }

    /**
     * Durations in [range].
     *
     * The stored form is exactly what `Duration.toIsoString()` writes, such as `PT1H30M`, `PT24H` for a day or
     * `PT1.500S`. [TextCodec.parse] reads, after trimming, every form `Duration.parseOrNull` reads, such as `10s`,
     * `1h 30m`, `PT1H30M` or `P1D`, and [range] then rejects what it does not hold. [TextCodec.format] writes
     * `Duration.toString()`, such as `1h 30m`, and [TextCodec.expects] is `a duration from <start> to <end>`, the
     * bounds written the same way.
     *
     * @param range the durations held; above zero and finite, so zero, a negative and the infinite duration are never
     *   held.
     * @return the codec.
     * @throws IllegalArgumentException if [range] is empty, its lower bound is not above zero or its upper bound is
     *   infinite.
     */
    public fun duration(range: ClosedRange<Duration>): TextCodec<Duration> = DurationCodec(range)

    /**
     * The constants of [entries], by name.
     *
     * The stored form is the constant's `name`, exactly. [TextCodec.parse] reads that spelling in any ASCII case, after
     * trimming, and nothing else. [TextCodec.format] is the name with its ASCII letters lowered, and
     * [TextCodec.expects] is `one of ` and the formatted names joined by `, `. A constant outside [entries] is not held.
     *
     * The entries are read once, when the codec is built: a later change to the list passed in does not change the
     * codec. Renaming a constant changes its stored form; [enumeration] with a wire name keeps the stored form apart
     * from the name.
     *
     * @param E the enum type.
     * @param entries the constants held, such as `Shade.entries`.
     * @return the codec.
     * @throws IllegalArgumentException if [entries] is empty, or two names are equal ignoring ASCII case, a constant
     *   listed twice included.
     */
    public fun <E : Enum<E>> enumeration(entries: List<E>): TextCodec<E> =
        EnumCodec(entries, { it.name }, CodecSupport::asciiLowercase)

    /**
     * The constants of [entries], by wire name.
     *
     * The stored form is `wireName(constant)`, exactly. [TextCodec.parse] reads that wire name in any ASCII case, after
     * trimming; the constant's name is not read. [TextCodec.format] is the wire name exactly as given, and
     * [TextCodec.expects] is `one of ` and the wire names joined by `, `. A constant outside [entries] is not held.
     *
     * The entries are read once, when the codec is built, and [wireName] is called once for each of them then, and
     * never again.
     *
     * @param E the enum type.
     * @param entries the constants held.
     * @param wireName the stored spelling of each constant; non-blank, free of surrounding whitespace, and the same for a
     *   constant on every call.
     * @return the codec.
     * @throws IllegalArgumentException if [entries] is empty, a wire name is blank or has surrounding whitespace, or two
     *   wire names are equal ignoring ASCII case, a constant listed twice included; an exception from [wireName]
     *   propagates.
     */
    public fun <E : Enum<E>> enumeration(entries: List<E>, wireName: (E) -> String): TextCodec<E> =
        EnumCodec(entries, wireName) { it }

    /**
     * Lists of [size] items, each held by [element].
     *
     * The stored form is the items' stored forms joined by `,`, with `\` written `\\` and `,` written `\,` inside an
     * item; the empty list is the empty text, held only when [size] includes `0`. An item whose stored form is empty is
     * not held. [TextCodec.decode] reads each item with [element]'s `decode`, as it is. [TextCodec.parse] trims the
     * text, splits it on unescaped `,`, trims each item and reads it with [element]'s `parse`, so a list of role ids
     * reads mentions. [TextCodec.format] joins each item's `format` by `, `, with `,` and `\` still escaped, and
     * [TextCodec.expects] is `a list of <first> to <last> items separated by commas, each ` and [element]'s phrase.
     *
     * A `\` before anything but `,` or `\`, a trailing lone `\` and an empty item are failures. [TextCodec.parse] also
     * fails for an item whose value [element] stores as the empty text or refuses to encode. Every failure, of the size
     * or of any item, carries the list's phrase alone. The lists read are immutable.
     *
     * @param T the type of an item.
     * @param element the codec of each item.
     * @param size the numbers of items held.
     * @return the codec.
     * @throws IllegalArgumentException if [size] is empty or starts below `0`.
     */
    public fun <T : Any> list(element: TextCodec<T>, size: IntRange): TextCodec<List<T>> = ListCodec(element, size)
}
