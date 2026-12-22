package com.spartanlabs.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.SupportedExtension
import com.spartanlabs.bottools.failure.ValueFormatException
//endregion

/**
 * Reads text into a typed value: the parse-only half of [TextCodec].
 *
 * A lambda is a parser, so a type that has no codec of its own reads text in one line:
 *
 * ```kotlin
 * val count: TextParser<Int> = TextParser { text ->
 *     text.toIntOrNull()?.let { Result.success(it) } ?: Result.failure(ValueFormatException("a whole number"))
 * }
 * ```
 *
 * Every supplied codec of [TextCodecs] is one, so a configuration key and a setting of one type read the same
 * spellings.
 *
 * An implementation is pure and thread-safe, and [parse] never throws: every text it cannot read is a failure of a
 * [ValueFormatException] whose `expected` never holds, quotes or reproduces the input.
 *
 * The member set is final: this interface gains no member, so a lambda stays a parser.
 *
 * @param T the type of the value read.
 */
@SupportedExtension
public fun interface TextParser<out T : Any> {

    /**
     * Reads [input] into a [T], or says what was expected.
     *
     * @param input the text to read, as a person typed it or a source supplied it; never `null`.
     * @return `Result.success` of the value, or `Result.failure` of a [ValueFormatException] whose `expected` says what
     *   was expected and never holds the input. It never throws, for any [input].
     */
    public fun parse(input: String): Result<T>
}
