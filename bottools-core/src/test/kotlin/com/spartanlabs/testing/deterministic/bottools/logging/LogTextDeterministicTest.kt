package com.spartanlabs.testing.deterministic.bottools.logging

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.logging.logText
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Random
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue
//endregion

/**
 * Deterministic tests - [logText]: the literal text each worked example is logged as, the escape of every character it
 * replaces, the neighbours of those characters, which stay, and the properties every treated text keeps, over texts
 * generated from a fixed seed: one line, no character that drives a terminal or reorders text, a length within the
 * limit, and a cut that splits nothing.
 */
class LogTextDeterministicTest {

    //region Worked examples
    // Each row is a limit, an input and its output. The surrogate pairs are U+1F600, U+1F469 and U+1F4BB.
    private val examples = listOf(
        Example(DEFAULT, "hello world", "hello world"),
        Example(DEFAULT, "", ""),
        Example(DEFAULT, "a\nb", """a\nb"""),
        Example(DEFAULT, "a\r\nb", """a\r\nb"""),
        Example(DEFAULT, "a\tb", """a\tb"""),
        Example(DEFAULT, """C:\temp""", """C:\temp"""),
        Example(DEFAULT, """a\nb""", """a\nb"""),
        Example(DEFAULT, """say "hi"""", """say "hi""""),
        Example(DEFAULT, """x" event.name="config.loaded""", """x" event.name="config.loaded"""),
        Example(DEFAULT, "\u001B[31mred", """\u001b[31mred"""),
        Example(DEFAULT, "a\u0000b\u007Fc", """a\u0000b\u007fc"""),
        Example(DEFAULT, "a\u000Bb\u000Cc\u0085d", """a\u000bb\u000cc\u0085d"""),
        Example(DEFAULT, "a\u2028b\u2029c", """a\u2028b\u2029c"""),
        Example(DEFAULT, "abc\u202Edef", """abc\u202edef"""),
        Example(DEFAULT, "\u2066a\u2069", """\u2066a\u2069"""),
        Example(DEFAULT, "\uD83D\uDC69\u200D\uD83D\uDCBB", "\uD83D\uDC69\u200D\uD83D\uDCBB"),
        Example(DEFAULT, "\u05E9\u05DC\u05D5\u05DD\u200F!", "\u05E9\u05DC\u05D5\u05DD\u200F!"),
        Example(DEFAULT, "a\uD800b", """a\ud800b"""),
        Example(DEFAULT, "\uDE00\uD83D", """\ude00\ud83d"""),
        Example(5, "abcde", "abcde"),
        Example(5, "abcdef", "abc$MARK"),
        Example(5, "abcd\n", "abc$MARK"),
        Example(5, "ab\nc", """ab\nc"""),
        Example(5, "ab\ncd", "ab$MARK"),
        Example(4, EMOJI.repeat(4), EMOJI.repeat(4)),
        Example(4, EMOJI.repeat(5), EMOJI + EMOJI + MARK),
        Example(6, "\u001B", """\u001b"""),
        Example(6, "x\u001B", "x$MARK"),
        Example(0, "ab", "ab"),
        Example(0, "abc", MARK),
        Example(DEFAULT, "a".repeat(512), "a".repeat(512)),
        Example(DEFAULT, "a".repeat(513), "a".repeat(510) + MARK),
    )

    @Test
    fun `each worked example gives its listed text`() {
        assertEquals(32, examples.size)
        examples.forEachIndexed { index, example ->
            assertEquals(example.output, logText(example.input, example.limit), "example ${index + 1}")
        }
    }

    @Test
    fun `every replaced character gives its own escape`() {
        val named = mapOf('\n' to "\\n", '\r' to "\\r", '\t' to "\\t")

        // 65 control characters, 11 separators and characters that reorder text, and 2,048 surrogates.
        assertEquals(65 + 11 + 2_048, REPLACED.size)
        REPLACED.forEach { code ->
            val char = code.toChar()
            val escape = named[char] ?: ("\\u" + code.toString(16).padStart(4, '0'))

            assertEquals(escape, logText("$char"), "U+${code.toString(16)} alone")
            assertEquals("a${escape}b", logText("a${char}b"), "U+${code.toString(16)} in a text")
        }
    }

    @Test
    fun `the neighbours of the replaced separators, reordering characters and surrogates stay`() {
        listOf("\u2027", "\u202F", "\u2065", "\u206A", "\uD7FF", "\uE000").forEach {
            assertEquals("a${it}b", logText("a${it}b"))
        }
    }

    @Test
    fun `a text with no limit keeps its length`() {
        val text = "a".repeat(10_000)

        assertEquals(text, logText(text))
    }
    //endregion

    //region Generated texts
    @Test
    fun `generated texts keep the invariants`() {
        // A fixed seed, so every run makes the same texts; any number serves.
        val random = Random(68)

        repeat(200_000) { round ->
            val text = List(random.nextInt(14)) { PIECES[random.nextInt(PIECES.size)] }.joinToString("")
            // From -2 to 13: below 2, which counts as 2, and up to the most pieces a text has.
            val limit = random.nextInt(16) - 2

            assertKeepsInvariants(text, limit, "round $round, limit $limit, ${escaped(text)}")
        }
    }

    private fun assertKeepsInvariants(text: String, limit: Int, context: String) {
        val most = maxOf(limit, 2)
        val whole = logText(text)
        val output = logText(text, limit)

        assertTrue(lengthOf(output) <= most, context)
        assertTrue(output.codePoints().noneMatch { point -> UNSAFE.any { point in it } }, context)
        if (output != whole) {
            val kept = output.removeSuffix(MARK)

            assertTrue(output.endsWith(MARK), context)
            assertTrue(whole.startsWith(kept), context)
            assertTrue(lengthOf(whole) > most, context)
            assertTrue(prefixesOf(text).any { logText(it) == kept }, context)
        }
        assertEquals(output, logText(output, limit), context)
    }

    private fun lengthOf(text: String): Int = text.codePointCount(0, text.length)

    // Every prefix of the text that ends between two of its code points, the empty one and the whole text included.
    private fun prefixesOf(text: String): List<String> =
        (0..lengthOf(text)).map { text.substring(0, text.offsetByCodePoints(0, it)) }

    // The text by its UTF-16 units, so a failure's message shows which text failed.
    private fun escaped(text: String): String = text.map { "U+" + it.code.toShort().toHexString() }.joinToString(" ")
    //endregion

    // One worked example: the text [input] is logged as at a limit of [limit].
    private class Example(val limit: Int, val input: String, val output: String)

    //region Constants
    private companion object {
        // The limit of a text field that sets none.
        const val DEFAULT: Int = 512

        // The end of a text that was cut: a backslash and U+2026, the ellipsis.
        const val MARK: String = "\\\u2026"

        // U+1F600, one code point of two UTF-16 units.
        const val EMOJI: String = "\uD83D\uDE00"

        // Every character that is replaced, written out: the control characters, the line and paragraph separators, the
        // embeddings and overrides, the isolates, and the surrogates, each of which is unpaired on its own.
        val REPLACED: List<Int> = (0x00..0x1F) + (0x7F..0x9F) + listOf(0x2028, 0x2029) +
            listOf(0x202A, 0x202B, 0x202C, 0x202D, 0x202E) + listOf(0x2066, 0x2067, 0x2068, 0x2069) +
            (0xD800..0xDFFF)

        // What a generated text is made of: plain text, and each kind of character the treatment replaces or must keep.
        val PIECES: List<String> = listOf(
            "a", " ", "\"", "\\", "\n", "\r", "\t", "\u0000", "\u001B", "\u0085", "\u2028", "\u202E", "\u2066", EMOJI,
            "\uD800", "\uDE00", "\u200D",
        )

        // The code points no treated text holds: the control characters, the separators and the characters that reorder
        // text, and the surrogates: one is a code point of its own only when it is unpaired.
        val UNSAFE: List<IntRange> = listOf(0..31, 127..159, 0x2028..0x202E, 0x2066..0x2069, 0xD800..0xDFFF)
    }
    //endregion
}
