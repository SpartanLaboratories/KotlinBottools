package com.spartanlabs.bottools.text

/**
 * The codec of both [TextCodecs.enumeration] factories: a constant of the entries it was built over, stored as its
 * spelling exactly and read by [parse] in any ASCII case.
 *
 * The codec does not change when the list passed in changes. Construction refuses a spelling that is blank or has
 * surrounding whitespace, and two spellings equal ignoring ASCII case, a constant listed twice included.
 *
 * @param E the enum type.
 * @param entries the constants held, in the order [expects] names them.
 * @param spelling the stored spelling of a constant: its `name`, or a wire name.
 * @param show the shown form of a spelling, written by [format] and named by [expects].
 * @throws IllegalArgumentException if [entries] is empty, a spelling is blank or has surrounding whitespace, or two
 *   spellings are equal ignoring ASCII case; an exception from [spelling] propagates.
 */
internal class EnumCodec<E : Enum<E>>(
    entries: List<E>,
    spelling: (E) -> String,
    private val show: (String) -> String,
) : TextCodec<E> {

    /** The stored spelling of each constant held. */
    private val spellingOf: Map<E, String>

    /** The constant of each stored spelling. */
    private val byStored: Map<String, E>

    /** The constant of each spelling, folded to ASCII lowercase. */
    private val byFolded: Map<String, E>

    /** `one of ` and the shown spellings joined by `, `. */
    override val expects: String

    init {
        require(entries.isNotEmpty()) { "The entries must not be empty" }
        val spellings = LinkedHashMap<E, String>()
        val stored = HashMap<String, E>()
        val folded = HashMap<String, E>()
        for (entry in entries) {
            val text = spelling(entry)
            require(text.isNotBlank() && text == text.trim()) { "A spelling must not be blank or padded" }
            // A non-null return from put means an earlier spelling folds equal to this one.
            require(folded.put(CodecSupport.asciiLowercase(text), entry) == null) {
                "Two spellings must not be equal ignoring ASCII case"
            }
            spellings[entry] = text
            stored[text] = entry
        }
        spellingOf = spellings.toMap()
        byStored = stored.toMap()
        byFolded = folded.toMap()
        expects = spellingOf.values.joinToString(", ", prefix = "one of ") { show(it) }
    }

    /**
     * The spelling of [value], exactly.
     *
     * @param value the constant to write.
     * @return its stored spelling.
     * @throws IllegalArgumentException if [value] is not one of the entries the codec was built over.
     */
    override fun encode(value: E): String = requireNotNull(spellingOf[value]) { CodecSupport.refusal(expects) }

    /**
     * Reads a spelling exactly.
     *
     * @param text the stored text.
     * @return the constant, or a failure of [expects] for any other text.
     */
    override fun decode(text: String): Result<E> =
        byStored[text]?.let { Result.success(it) } ?: CodecSupport.failure(expects)

    /**
     * Reads the trimmed [input] as a spelling in any ASCII case.
     *
     * @param input the typed text.
     * @return the constant, or a failure of [expects].
     */
    override fun parse(input: String): Result<E> =
        byFolded[CodecSupport.asciiLowercase(input.trim())]?.let { Result.success(it) } ?: CodecSupport.failure(expects)

    /**
     * The shown form of [value]'s spelling.
     *
     * @param value the constant to show.
     * @return its shown text.
     * @throws IllegalArgumentException if [value] is not one of the entries the codec was built over.
     */
    override fun format(value: E): String = show(encode(value))
}
