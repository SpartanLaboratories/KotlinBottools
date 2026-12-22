package com.spartanlabs.bottools.text

/**
 * The codec of [TextCodecs.boolean]: stores `true` or `false` exactly, and reads a person's yes-or-no word in any
 * ASCII case.
 */
internal object BooleanCodec : TextCodec<Boolean> {

    /** The words [parse] reads as `true`, lowercase. */
    private val trueWords: Set<String> = setOf("true", "yes", "on", "1", "enable", "enabled")

    /** The words [parse] reads as `false`, lowercase. */
    private val falseWords: Set<String> = setOf("false", "no", "off", "0", "disable", "disabled")

    /** `true or false`. */
    override val expects: String = "true or false"

    /**
     * `true` or `false`.
     *
     * @param value the value to write.
     * @return the stored text of [value].
     */
    override fun encode(value: Boolean): String = value.toString()

    /**
     * Reads `true` or `false`, exactly.
     *
     * @param text the stored text.
     * @return the value, or a failure of [expects] for any other text.
     */
    override fun decode(text: String): Result<Boolean> = when (text) {
        "true" -> Result.success(true)
        "false" -> Result.success(false)
        else -> CodecSupport.failure(expects)
    }

    /**
     * Reads the trimmed [input] as one of the yes-or-no words, in any ASCII case.
     *
     * @param input the typed text.
     * @return the value, or a failure of [expects] for any other text.
     */
    override fun parse(input: String): Result<Boolean> {
        val word = CodecSupport.asciiLowercase(input.trim())
        return when (word) {
            in trueWords -> Result.success(true)
            in falseWords -> Result.success(false)
            else -> CodecSupport.failure(expects)
        }
    }
}
