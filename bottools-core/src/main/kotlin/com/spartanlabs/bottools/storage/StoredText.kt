package com.spartanlabs.bottools.storage

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Arrays
//endregion

/**
 * The one rule for a text that a store keeps, checked by the value type that carries it, and the one order of texts.
 *
 * A store has to return a text as it was given. One that holds U+0000 or an unpaired surrogate can come back changed
 * from a database, so it is refused before it is stored. A key's text, an account and a subscription's target also have
 * a length bound. Every store lists texts by their UTF-8 bytes, an order that a database that compares bytes and a
 * store in memory can both keep.
 *
 * No message built here holds the text.
 */
internal object StoredText {

    /** The longest key's text and the longest account, in Unicode code points. */
    const val KEY_MAX_LENGTH: Int = 256

    /** The longest target of a subscription, in Unicode code points. */
    const val TARGET_MAX_LENGTH: Int = 2048

    /** The order of texts in every store: by their UTF-8 bytes, each taken as unsigned. */
    val ORDER: Comparator<String> =
        Comparator { one, other -> Arrays.compareUnsigned(one.toByteArray(), other.toByteArray()) }

    /**
     * Throws [IllegalArgumentException] when [text] holds U+0000 or an unpaired surrogate. Any length is accepted, the
     * empty text included.
     *
     * @param text the text to check.
     * @param what what the text is, such as `A cursor`: the start of the message.
     * @throws IllegalArgumentException if [text] breaks the rule; the message holds [what], never [text].
     */
    fun requireStorable(text: String, what: String) {
        require(isStorable(text)) { "$what must not hold U+0000 or an unpaired surrogate" }
    }

    /**
     * Whether a store returns [text] as it was given: `false` when it holds U+0000 or an unpaired surrogate.
     *
     * @param text the text to ask about, of any length.
     * @return `true` for a text that [requireStorable] accepts, else `false`.
     */
    fun isStorable(text: String): Boolean =
        // codePoints joins a surrogate pair into one code point, so a surrogate it returns is unpaired.
        text.codePoints().noneMatch { it == 0 || it in SURROGATES }

    /**
     * Throws [IllegalArgumentException] when [text] is not storable, is empty or is longer than [maxLength] code
     * points.
     *
     * @param text the text to check.
     * @param what what the text is, such as `An account`: the start of the message.
     * @param maxLength the most code points the text may have; [KEY_MAX_LENGTH] unless another bound is given.
     * @throws IllegalArgumentException if [text] breaks the rule; the message holds [what], never [text].
     */
    fun requireKey(text: String, what: String, maxLength: Int = KEY_MAX_LENGTH) {
        requireStorable(text, what)
        require(text.codePointCount(0, text.length) in 1..maxLength) {
            "$what must be 1 to $maxLength characters long"
        }
    }

    // The UTF-16 surrogate range. codePoints() returns a value in it only for a surrogate that is unpaired.
    private val SURROGATES = 0xD800..0xDFFF
}
