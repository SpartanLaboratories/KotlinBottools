package com.spartanlabs.bottools.logging

/**
 * Returns [text] as one line that is safe to log: it starts no new line, drives no terminal and opens no bidirectional
 * embedding, override or isolate, which would reorder the rest of its line.
 *
 * - A line feed, a carriage return and a tab become `\n`, `\r` and `\t`.
 * - Every other control character, U+2028, U+2029, U+202A to U+202E, U+2066 to U+2069 and an unpaired surrogate become
 *   `\u` and four lower-case hexadecimal digits.
 * - Everything else stays, the backslash and the double quote included, so a text that holds a typed `\n` reads the
 *   same as one that held a line feed.
 * - A result of more than [maxLength] code points is cut to end in the mark `\…`, a backslash and U+2026, which counts
 *   as two code points. No replacement and no surrogate pair is split, so a cut result can be shorter than the limit.
 *
 * It has two limits. On a plain text layout a `"` inside a value can look like the start of a further field, where a
 * JSON encoder keeps the value one string. And it treats only the text it is given: the backend prints an exception's
 * own message as it is.
 *
 * It never throws, for any text and any limit, is pure, and may be called from any thread concurrently.
 *
 * @param text the text to treat.
 * @param maxLength the most code points the result holds; a limit below 2 counts as 2, and the default cuts nothing.
 * @return the treated text, at most [maxLength] code points long, or 2 for a smaller limit.
 */
internal fun logText(text: String, maxLength: Int = Int.MAX_VALUE): String {
    val limit = maxLength.coerceAtLeast(CUT_MARK.length)
    val result = StringBuilder()
    var index = 0
    var width = 0
    var cutAt = 0

    // width counts the code points of result with the next piece, and cutAt is where result still leaves room for the
    // mark. A piece is a code point or its whole replacement, so neither a surrogate pair nor a replacement is split.
    while (index < text.length) {
        val point = text.codePointAt(index)
        val piece = replacementOf(point) ?: Character.toString(point)

        width += piece.codePointCount(0, piece.length)
        if (width > limit) return result.substring(0, cutAt) + CUT_MARK
        result.append(piece)
        if (width <= limit - CUT_MARK.length) cutAt = result.length
        index += Character.charCount(point)
    }
    return result.toString()
}

// What ends a text that was cut: a backslash, as every replacement starts with, and an ellipsis.
private const val CUT_MARK = "\\\u2026"

// Beside the control characters: the line and paragraph separators with the five bidirectional embeddings and
// overrides, the four bidirectional isolates, and the surrogates, which reach this list only when they are unpaired.
private val REPLACED = listOf('\u2028'..'\u202E', '\u2066'..'\u2069', '\uD800'..'\uDFFF')

// The visible escape [point] is logged as, or null for a code point that stays as it is.
private fun replacementOf(point: Int): String? {
    // Every character that is replaced is in the Basic Multilingual Plane, so a code point beyond it stays.
    val char = if (Character.isBmpCodePoint(point)) point.toChar() else return null

    return when {
        char == '\n' -> "\\n"
        char == '\r' -> "\\r"
        char == '\t' -> "\\t"
        // A Short has 16 bits, so its hexadecimal form is exactly four digits, where an Int's is eight.
        char.isISOControl() || REPLACED.any { char in it } -> "\\u" + char.code.toShort().toHexString()
        else -> null
    }
}
