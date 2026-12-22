package com.spartanlabs.bottools.text

/**
 * The codec of [TextCodecs.text]: a text that is not blank and at most [maxLength] Unicode code points long, stored as
 * it is.
 *
 * The length is counted in code points, as JDA counts Discord's limits. A text of at most [maxLength] UTF-16 units is
 * within the maximum without counting, and one of more than twice [maxLength] units is over it without counting, since
 * a code point is at most two units; only the texts between are counted.
 *
 * @property maxLength the longest text held, in code points.
 * @throws IllegalArgumentException if [maxLength] is below `1`.
 */
internal class BoundedTextCodec(private val maxLength: Int) : TextCodec<String> {

    init {
        require(maxLength >= 1) { "The maximum length must be at least 1" }
    }

    /** `a text that is not blank, at most <maxLength> characters long`. */
    override val expects: String = "a text that is not blank, at most $maxLength characters long"

    /**
     * [value] as it is, whitespace kept.
     *
     * @param value the text to write.
     * @return [value].
     * @throws IllegalArgumentException if [value] is blank or longer than [maxLength] code points.
     */
    override fun encode(value: String): String {
        require(holds(value)) { CodecSupport.refusal(expects) }
        return value
    }

    /**
     * [text] as it is, nothing trimmed.
     *
     * @param text the stored text.
     * @return [text], or a failure of [expects] if it is blank or longer than [maxLength] code points.
     */
    override fun decode(text: String): Result<String> =
        if (holds(text)) Result.success(text) else CodecSupport.failure(expects)

    /** Whether [text] is not blank and within [maxLength] code points. */
    private fun holds(text: String): Boolean = text.isNotBlank() && withinMaximum(text)

    /** Whether [text] is at most [maxLength] code points long, counted only when its length in units cannot tell. */
    private fun withinMaximum(text: String): Boolean =
        text.length <= maxLength ||
            (text.length.toLong() <= maxLength.toLong() * 2 && text.codePointCount(0, text.length) <= maxLength)
}
