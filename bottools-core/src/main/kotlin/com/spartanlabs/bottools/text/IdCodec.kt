package com.spartanlabs.bottools.text

/**
 * The codec of the five ids of [TextCodecs]: an id stored as its unsigned 64-bit decimal, and read by [parse] also as
 * the matching mention.
 *
 * `0` is a failure, and [decode] never throws.
 *
 * @param T the id type.
 * @property expects the phrase of every failure, such as `a role id or mention`.
 * @property mentionOpeners the openings of the mentions [parse] reads, each closed by `>`, the longer before the
 *   shorter where one starts the other; empty for an id with no mention form.
 * @property wrap builds the id from its non-zero `Long`.
 * @property unwrap reads the id's `Long`.
 */
internal class IdCodec<T : Any>(
    override val expects: String,
    private val mentionOpeners: List<String>,
    private val wrap: (Long) -> T,
    private val unwrap: (T) -> Long,
) : TextCodec<T> {

    /**
     * The unsigned decimal of the id's `Long`, which is the id's `toString()`.
     *
     * @param value the id to write; an id is never `0`, so every id is held.
     * @return its stored text.
     */
    override fun encode(value: T): String =
        // An unsigned 64-bit id is carried as the Long of the same bits, so an id above Long.MAX_VALUE is negative.
        unwrap(value).toULong().toString()

    /**
     * Reads the canonical unsigned decimal, up to `18446744073709551615`, other than `0`.
     *
     * @param text the stored text.
     * @return the id, or a failure of [expects] for any other text.
     */
    override fun decode(text: String): Result<T> =
        // The Long of the same bits: an id above Long.MAX_VALUE becomes a negative Long.
        CodecSupport.canonicalUnsigned(text)?.toLong()?.takeIf { it != 0L }?.let { Result.success(wrap(it)) }
            ?: CodecSupport.failure(expects)

    /**
     * Reads the trimmed [input] as the stored decimal, or as a mention opened by one of [mentionOpeners] and closed by
     * `>` around the stored decimal.
     *
     * @param input the typed text.
     * @return the id, or a failure of [expects].
     */
    override fun parse(input: String): Result<T> = decode(withoutMention(input.trim()))

    /** What lies inside the mention [text] is, when it is opened by one of [mentionOpeners] and closed by `>`. */
    private fun withoutMention(text: String): String {
        // A text no longer than its opener is the opener alone, not a mention.
        val opener = mentionOpeners.firstOrNull { text.length > it.length && text.startsWith(it) && text.endsWith('>') }
        return if (opener == null) text else text.substring(opener.length, text.length - 1)
    }
}
