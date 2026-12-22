package com.spartanlabs.testing.component.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.text.TextCodec
import com.spartanlabs.bottools.text.TextCodecs
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertIs
//endregion

/**
 * Component tests - [TextCodecs.text]: the factory refuses a maximum below one, `encode` refuses a blank or
 * over-maximum text with a constant message, the maximum counts code points, the text is stored as it is, `parse`
 * trims and `decode` does not, and whitespace beyond ASCII is whitespace for both the blank rule and `parse`.
 */
class TextCodecsTextTest {

    @Test
    fun `the factory refuses a maximum below one and builds from one up`() {
        assertFailsWith<IllegalArgumentException> { TextCodecs.text(0) }
        assertFailsWith<IllegalArgumentException> { TextCodecs.text(-1) }
        TextCodecs.text(1)
        TextCodecs.text(Int.MAX_VALUE)
    }

    @Test
    fun `encode refuses a blank or over-maximum text with a message that holds none of it`() {
        val codec = TextCodecs.text(5)

        listOf("", "   ", "\t\n", "SECRET").forEach { value ->
            val thrown = assertFailsWith<IllegalArgumentException>(value) { codec.encode(value) }

            assertEquals("The value cannot be held by this codec: expected ${codec.expects}", thrown.message)
            if (value.isNotBlank()) assertFalse(thrown.message.orEmpty().contains(value), value)
        }
    }

    @Test
    fun `the maximum counts code points`() {
        // U+1F600 is one code point of two UTF-16 units; a lone surrogate is one code point of one unit.
        val emoji = "\uD83D\uDE00"

        assertSuccess(TextCodecs.text(1), emoji)
        assertSuccess(TextCodecs.text(1), "\uD83D")
        assertSuccess(TextCodecs.text(5), emoji.repeat(5))
        assertFailure(TextCodecs.text(5), emoji.repeat(6))
        assertFailure(TextCodecs.text(2), "a".repeat(5))
        assertFailure(TextCodecs.text(2), "abc")
    }

    @Test
    fun `the text is stored as it is, whitespace kept`() {
        val codec = TextCodecs.text(10)

        assertEquals(" a b ", codec.encode(" a b "))
        assertEquals(Result.success(" a b "), codec.decode(" a b "))
    }

    @Test
    fun `parse trims and decode does not`() {
        val codec = TextCodecs.text(3)

        assertEquals(Result.success("abc"), codec.parse("  abc  "))
        assertFailure(codec, "  abc  ")
    }

    @Test
    fun `whitespace beyond ASCII is whitespace for the blank rule and for parse`() {
        val codec = TextCodecs.text(5)

        // U+00A0 is the no-break space and U+2003 the em space; U+200B, the zero width space, is no whitespace.
        assertFailure(codec, "\u00A0")
        assertFailure(codec, "\u2003\u2003")
        assertEquals(Result.success("a"), codec.parse("\u00A0a\u2003"))
        assertSuccess(codec, "\u200B")
        assertEquals(Result.success("\u200Ba"), codec.parse("\u200Ba"))
    }

    private fun assertSuccess(codec: TextCodec<String>, text: String) =
        assertEquals(Result.success(text), codec.decode(text))

    private fun assertFailure(codec: TextCodec<String>, text: String) {
        val failure = codec.decode(text).exceptionOrNull()

        assertIs<ValueFormatException>(failure, text)
        assertEquals(codec.expects, failure.expected, text)
    }
}
