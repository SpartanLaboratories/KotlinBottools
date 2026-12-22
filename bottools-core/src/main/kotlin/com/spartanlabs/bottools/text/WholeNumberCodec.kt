package com.spartanlabs.bottools.text

/**
 * The codec of [TextCodecs.int] and [TextCodecs.long]: a whole number in [range], stored as its canonical decimal.
 *
 * The canonical decimal is ASCII digits with `-` for a negative, no `+`, no leading zero and no `-0`. A text is held
 * only when it is the canonical decimal of a number in [range].
 *
 * @param T `Int` or `Long`.
 * @property range the numbers held.
 * @property read the standard library's lenient reader of the type, such as `String.toIntOrNull`.
 * @throws IllegalArgumentException if [range] is empty.
 */
internal class WholeNumberCodec<T>(
    private val range: ClosedRange<T>,
    private val read: (String) -> T?,
) : TextCodec<T> where T : Any, T : Comparable<T> {

    init {
        require(!range.isEmpty()) { "The range must not be empty" }
    }

    /** `a whole number from <start> to <end>`. */
    override val expects: String = "a whole number from ${range.start} to ${range.endInclusive}"

    /**
     * The canonical decimal of [value].
     *
     * @param value the number to write.
     * @return its decimal.
     * @throws IllegalArgumentException if [value] is outside [range].
     */
    override fun encode(value: T): String {
        require(value in range) { CodecSupport.refusal(expects) }
        return value.toString()
    }

    /**
     * Reads the canonical decimal only.
     *
     * @param text the stored text.
     * @return the number, or a failure of [expects] for a text that is not the canonical decimal of a number in [range].
     */
    override fun decode(text: String): Result<T> =
        // Printing back as the text read rejects the lenient reader's other spellings, such as "+7", "07" and "-0".
        read(text)?.takeIf { it.toString() == text && it in range }?.let { Result.success(it) }
            ?: CodecSupport.failure(expects)

    /**
     * Reads the trimmed [input], with one leading `+` allowed directly before a digit.
     *
     * @param input the typed text.
     * @return the number, or a failure of [expects].
     */
    override fun parse(input: String): Result<T> = decode(withoutLeadingPlus(input.trim()))

    /** [text] without its leading `+` when a digit follows it, else [text] unchanged. */
    private fun withoutLeadingPlus(text: String): String =
        if (text.length > 1 && text[0] == '+' && CodecSupport.isAsciiDigit(text[1])) text.substring(1) else text
}
