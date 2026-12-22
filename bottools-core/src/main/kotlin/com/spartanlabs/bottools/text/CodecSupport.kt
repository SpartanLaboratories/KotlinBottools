package com.spartanlabs.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
//endregion

/**
 * The helpers every supplied codec shares: the one place a failure is built, the message an unheld value is refused
 * with, the ASCII case fold and the canonical unsigned read.
 *
 * Every failure the supplied codecs return is built here, by [failure], and never carries the input.
 */
internal object CodecSupport {

    /**
     * A failure whose `expected` is [expects]: each call returns a new failure with that phrase and no input.
     *
     * @param T the type of the value the failed read would have produced.
     * @param expects the codec's phrase; never the input.
     * @return `Result.failure` of a new [ValueFormatException] of [expects].
     */
    fun <T> failure(expects: String): Result<T> = Result.failure(ValueFormatException(expects))

    /**
     * The message of the `IllegalArgumentException` an unheld value earns: constant per codec, never the value.
     *
     * @param expects the codec's phrase.
     * @return `The value cannot be held by this codec: expected ` followed by [expects].
     */
    fun refusal(expects: String): String = "The value cannot be held by this codec: expected $expects"

    /**
     * [text] with the ASCII capitals `A`-`Z` lowered and every other character unchanged: an ASCII fold, not a Unicode
     * one.
     *
     * @param text the text to fold.
     * @return [text] with each ASCII capital replaced by its lowercase letter.
     */
    fun asciiLowercase(text: String): String {
        val first = text.indexOfFirst { it in 'A'..'Z' }
        if (first < 0) return text
        val folded = text.toCharArray()
        for (index in first until folded.size) {
            val char = folded[index]
            // 'a' - 'A' is the distance from each ASCII capital to its lowercase letter.
            if (char in 'A'..'Z') folded[index] = char + ('a' - 'A')
        }
        return String(folded)
    }

    /**
     * Whether [char] is `0`-`9`; `Char.isDigit` also accepts non-ASCII digits.
     *
     * @param char the character to test.
     * @return `true` for an ASCII digit, else `false`.
     */
    fun isAsciiDigit(char: Char): Boolean = char in '0'..'9'

    /**
     * The unsigned decimal [text] reads as, or `null` unless [text] is exactly its canonical decimal.
     *
     * The canonical decimal is ASCII digits with no sign and no leading zero, `0` itself aside, up to
     * `18446744073709551615`.
     *
     * @param text the text to read.
     * @return the value, or `null` for a text that is not the canonical decimal of a `ULong`.
     */
    fun canonicalUnsigned(text: String): ULong? =
        // Printing back as the text read rejects a leading "+" and leading zeros.
        text.toULongOrNull()?.takeIf { it.toString() == text }
}
