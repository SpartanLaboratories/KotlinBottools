package com.spartanlabs.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.result.flatMap
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Collections
//endregion

/**
 * The codec of [TextCodecs.list]: a list of [size] items, each held by [element], stored as the items' stored forms
 * joined by `,`, with `\` written `\\` and `,` written `\,` inside an item.
 *
 * The empty list is the empty text. An item whose stored form is empty is not held, since `[""]` and `[]` would share
 * that text, and [parse] fails for a typed item read as such a value. A list text with more items than the largest size
 * is refused, and the number of items read is bounded however many the text holds; the cost of one item grows with its
 * length. Every failure carries the list's [expects] alone, whichever item failed.
 *
 * @param T the type of an item.
 * @property element the codec of each item.
 * @property size the numbers of items held.
 * @throws IllegalArgumentException if [size] is empty or starts below `0`.
 */
internal class ListCodec<T : Any>(
    private val element: TextCodec<T>,
    private val size: IntRange,
) : TextCodec<List<T>> {

    init {
        require(!size.isEmpty() && size.first >= 0) { "The size range must not be empty or start below 0" }
    }

    /** `a list of <first> to <last> items separated by commas, each ` and the element's phrase. */
    override val expects: String =
        "a list of ${size.first} to ${size.last} items separated by commas, each ${element.expects}"

    /**
     * The items' escaped stored forms joined by `,`; the empty text for the empty list.
     *
     * @param value the list to write.
     * @return its stored text.
     * @throws IllegalArgumentException if the list's size is outside [size], or an item is refused by [element] or has
     *   an empty stored form.
     */
    override fun encode(value: List<T>): String = join(value, ",", shown = false)

    /**
     * Reads the stored form: the text split on unescaped `,`, each item read by [element]'s `decode` as it is.
     *
     * @param text the stored text.
     * @return an immutable list of the items, or a failure of [expects].
     */
    override fun decode(text: String): Result<List<T>> = read(text, trimItems = false) { element.decode(it) }

    /**
     * Reads the trimmed [input] split on unescaped `,`, each item trimmed and read by [element]'s `parse`. An item whose
     * value [element] stores as the empty text or refuses to encode fails, so [encode] takes every list read.
     *
     * @param input the typed text.
     * @return an immutable list of the items, or a failure of [expects].
     */
    override fun parse(input: String): Result<List<T>> =
        read(input.trim(), trimItems = true) { part ->
            element.parse(part).flatMap { item ->
                // An item encode would refuse fails here, so that encode takes every list parse returns.
                if (element.storesNonEmpty(item)) Result.success(item) else CodecSupport.failure(expects)
            }
        }

    /**
     * The items' escaped shown forms joined by `, `.
     *
     * @param value the list to show.
     * @return its shown text.
     * @throws IllegalArgumentException if the list's size is outside [size], or an item is refused by [element]'s
     *   `encode` or `format` or has an empty stored form; a refusal of the list's own never holds the value.
     */
    override fun format(value: List<T>): String = join(value, ", ", shown = true)

    /** [value]'s items, checked as [encode] checks them, each escaped in its shown or stored form and joined. */
    private fun join(value: List<T>, separator: String, shown: Boolean): String {
        require(value.size in size) { CodecSupport.refusal(expects) }
        return value.joinToString(separator) { item ->
            val stored = element.encode(item)
            require(stored.isNotEmpty()) { CodecSupport.refusal(expects) }
            escape(if (shown) element.format(item) else stored)
        }
    }

    /** The items of [text], each read by [readItem], or a failure of [expects]. */
    private fun read(text: String, trimItems: Boolean, readItem: (String) -> Result<T>): Result<List<T>> =
        split(text, size.last)
            ?.takeIf { it.size >= size.first }
            ?.let { readAll(it, trimItems, readItem) }
            ?.let { Result.success(it) }
            ?: CodecSupport.failure(expects)

    /**
     * Each of [parts], trimmed first when [trimItems] is set, read by [readItem], as an immutable list; `null` at the
     * first part that is empty or that [readItem] fails on.
     */
    private fun readAll(parts: List<String>, trimItems: Boolean, readItem: (String) -> Result<T>): List<T>? {
        val values = ArrayList<T>(parts.size)
        for (part in parts) {
            val item = if (trimItems) part.trim() else part
            values += item.takeIf { it.isNotEmpty() }?.let { readItem(it).getOrNull() } ?: return null
        }
        return Collections.unmodifiableList(values)
    }

    /**
     * The unescaped items of [text], none for the empty text, or `null` at the first empty item, bad escape or item
     * beyond [maxItems]: [text] is read left to right in one pass, which stops there.
     */
    private fun split(text: String, maxItems: Int): List<String>? {
        val parts = ArrayList<String>()
        val current = StringBuilder()
        var index = 0
        var valid = true
        while (valid && index < text.length) {
            when (val char = text[index]) {
                '\\' -> {
                    val escaped = escapedAt(text, index)
                    valid = escaped != null
                    escaped?.let { current.append(it) }
                    // The backslash and the character it escapes are consumed together.
                    index += 2
                }
                ',' -> {
                    valid = endItem(parts, current, maxItems)
                    index++
                }
                else -> {
                    current.append(char)
                    index++
                }
            }
        }
        // The empty text is the empty list; any other text must end its last item.
        return if (valid && (text.isEmpty() || endItem(parts, current, maxItems))) parts else null
    }

    /** The character the `\` at [index] escapes, or `null` unless it is `,` or `\`. */
    private fun escapedAt(text: String, index: Int): Char? =
        text.getOrNull(index + 1)?.takeIf { it == ',' || it == '\\' }

    /** Ends the item in [current] and adds it to [parts]; `false` if it is empty or would be one beyond [maxItems]. */
    private fun endItem(parts: MutableList<String>, current: StringBuilder, maxItems: Int): Boolean {
        val ended = current.isNotEmpty() && parts.size < maxItems
        if (ended) {
            parts += current.toString()
            current.setLength(0)
        }
        return ended
    }

    /** [text] with `\` written `\\` and `,` written `\,`. */
    private fun escape(text: String): String = text.replace("\\", "\\\\").replace(",", "\\,")
}

/** Whether [encode][TextCodec.encode] writes [value] as a text that is not empty; `false` if it refuses [value]. */
private fun <T : Any> TextCodec<T>.storesNonEmpty(value: T): Boolean =
    // TextCodec offers no check that does not throw: encode refuses a value only by its IllegalArgumentException.
    try {
        encode(value).isNotEmpty()
    } catch (ignored: IllegalArgumentException) {
        false
    }
