package com.spartanlabs.bottools.storage

/**
 * The one rule for a text that a store keeps, checked by the value type that carries it.
 *
 * A store has to return a text as it was given. One that holds U+0000 or an unpaired surrogate can come back changed
 * from a database, so it is refused before it is stored. A key's text and an account also have a length bound.
 *
 * No message built here holds the text.
 */
internal object StoredText {

    /** The longest key's text and the longest account, in Unicode code points. */
    const val KEY_MAX_LENGTH: Int = 256

    /**
     * Throws [IllegalArgumentException] when [text] holds U+0000 or an unpaired surrogate. Any length is accepted, the
     * empty text included.
     *
     * @param text the text to check.
     * @param what what the text is, such as `A cursor`: the start of the message.
     * @throws IllegalArgumentException if [text] breaks the rule; the message holds [what], never [text].
     */
    fun requireStorable(text: String, what: String) {
        // codePoints joins a surrogate pair into one code point, so a surrogate it returns is unpaired.
        require(text.codePoints().noneMatch { it == 0 || it in SURROGATES }) {
            "$what must not hold U+0000 or an unpaired surrogate"
        }
    }

    /**
     * Throws [IllegalArgumentException] when [text] is not storable, is empty or is longer than [KEY_MAX_LENGTH] code
     * points.
     *
     * @param text the text to check.
     * @param what what the text is, such as `An account`: the start of the message.
     * @throws IllegalArgumentException if [text] breaks the rule; the message holds [what], never [text].
     */
    fun requireKey(text: String, what: String) {
        requireStorable(text, what)
        require(text.codePointCount(0, text.length) in 1..KEY_MAX_LENGTH) {
            "$what must be 1 to $KEY_MAX_LENGTH characters long"
        }
    }

    private val SURROGATES = 0xD800..0xDFFF
}
