package com.spartanlabs.testing.deterministic.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.text.TextCodecs
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertIs
//endregion

/**
 * Deterministic tests - [TextCodecs.text] at a maximum of five: the literal text or failure `decode` and `parse` give
 * each text, and the literal text `encode` writes or its refusal.
 */
class TextCodecsTextDeterministicTest {

    private val codec = TextCodecs.text(5)

    // U+1F600, one code point of two UTF-16 units.
    private val emoji = "\uD83D\uDE00"

    @Test
    fun `the decode table`() {
        listOf("a", "abcde", " a ", emoji.repeat(5), "a" + emoji.repeat(4)).forEach {
            assertEquals(Result.success(it), codec.decode(it), it)
        }
        // Six emoji are 12 units and five emoji and an a are 11, both over twice the maximum.
        listOf("", " ", "\t\n", "abcdef", emoji.repeat(6), emoji.repeat(5) + "a").forEach {
            assertFailure(codec.decode(it), it)
        }
    }

    @Test
    fun `the parse table`() {
        assertEquals(Result.success("a"), codec.parse(" a "))
        assertEquals(Result.success("abcde"), codec.parse("  abcde  "))
        // U+00A0, the no-break space.
        assertEquals(Result.success("a"), codec.parse("\u00A0a\u00A0"))
        listOf(" ", "  abcdef ").forEach { assertFailure(codec.parse(it), it) }
    }

    @Test
    fun `the encode table`() {
        assertEquals("a", codec.encode("a"))
        assertEquals(" a ", codec.encode(" a "))
        listOf("", "   ", "abcdef", emoji.repeat(6)).forEach {
            assertFailsWith<IllegalArgumentException>(it) { codec.encode(it) }
        }
    }

    private fun assertFailure(result: Result<String>, context: String) {
        val failure = result.exceptionOrNull()

        assertIs<ValueFormatException>(failure, context)
        assertEquals("a text that is not blank, at most 5 characters long", failure.expected, context)
    }
}
