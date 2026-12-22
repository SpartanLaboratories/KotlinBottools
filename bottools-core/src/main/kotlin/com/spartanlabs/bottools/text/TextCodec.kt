package com.spartanlabs.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.SupportedExtension
import com.spartanlabs.bottools.failure.ValueFormatException
//endregion

/**
 * Turns a value into text and back, in three forms: the stored form, the typed form and the shown form.
 *
 * - The **stored form** is what [encode] writes and the only text [decode] reads. A store decodes what it holds and
 *   encodes what it writes.
 * - The **typed form** is what [parse] reads: what a person types into a command, or a source of configuration
 *   supplies. It may be wider than the stored form.
 * - The **shown form** is what [format] writes for a person to read. An administrator's command parses and formats.
 *
 * The contract every implementation keeps:
 * - It is pure and thread-safe.
 * - [decode] and [parse] return a failure for every bad input and never throw, whatever the input.
 * - `decode(encode(v)) == v` for every `v` the codec holds, and the stored form of an existing value never changes.
 * - [encode] is canonical, one text for one value, and [decode] is strict: it reads the stored form only, so a text
 *   [encode] could not have written is a failure. A store may therefore rely on one stored text per value.
 * - A failure is `Result.failure(ValueFormatException(expects))`, built from [expects], and never holds, quotes or
 *   reproduces the text read.
 * - [encode] and [format] may refuse a value outside the codec's domain by throwing [IllegalArgumentException], as an
 *   id's constructor throws for `0`. That is a programming error of the code that built the value: a value that came
 *   from [decode] or [parse] is always held.
 *
 * New members arrive only with defaults, so an implementation compiled today keeps working.
 *
 * A codec for a type of its own delegates to a supplied one:
 *
 * ```kotlin
 * @JvmInline value class Nickname(val value: String)
 *
 * object NicknameCodec : TextCodec<Nickname> {
 *     private val inner = TextCodecs.text(32)
 *     override val expects: String get() = inner.expects
 *     override fun encode(value: Nickname): String = inner.encode(value.value)
 *     override fun decode(text: String): Result<Nickname> = inner.decode(text).map { Nickname(it) }
 * }
 * ```
 *
 * @param T the type of the value the codec holds.
 * @see TextCodecs
 */
@SupportedExtension
public interface TextCodec<T : Any> : TextParser<T> {

    /**
     * The stored form of [value]: canonical, one text for one value, never changed for an existing value.
     *
     * An implementation may refuse a value it cannot hold. That is a programming error of the code that built the
     * value, not a failure of data: a value that came from [decode] or [parse] is always held.
     *
     * @param value the value to write.
     * @return the one stored text of [value], which [decode] reads back as [value].
     * @throws IllegalArgumentException if the codec cannot hold [value]; the message never holds [value].
     */
    public fun encode(value: T): String

    /**
     * Reads the stored form only, strictly: a failure for any text [encode] could not have written.
     *
     * @param text the stored text, read as it is: nothing is trimmed.
     * @return `Result.success` of the value [text] is the stored form of, or `Result.failure` of a
     *   [ValueFormatException] whose `expected` is [expects]. It never throws, for any [text].
     */
    public fun decode(text: String): Result<T>

    /**
     * What a person types; defaults to [decode] of the trimmed [input].
     *
     * @param input the text to read, as a person typed it or a source supplied it.
     * @return `Result.success` of the value, or `Result.failure` of a [ValueFormatException] whose `expected` is
     *   [expects]. It never throws, for any [input].
     */
    override fun parse(input: String): Result<T> = decode(input.trim())

    /**
     * What a person sees; defaults to [encode].
     *
     * An implementation may refuse a value it cannot hold, as [encode] may.
     *
     * @param value the value to show.
     * @return the shown text of [value].
     * @throws IllegalArgumentException if the codec cannot hold [value]; the message never holds [value].
     */
    public fun format(value: T): String = encode(value)

    /**
     * A phrase for help and errors: what a value looks like, never an input. It is the `expected` of every failure the
     * codec returns, and the same text on every read.
     */
    public val expects: String
}
