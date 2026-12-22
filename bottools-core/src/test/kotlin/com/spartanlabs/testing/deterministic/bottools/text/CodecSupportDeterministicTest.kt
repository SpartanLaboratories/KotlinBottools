package com.spartanlabs.testing.deterministic.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.text.CodecSupport
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertIs
import kotlin.test.assertNull
import kotlin.test.assertTrue
//endregion

/**
 * Deterministic tests - the shared helpers of the supplied codecs: the literal failure and refusal message each builds
 * from a phrase, the literal ASCII fold of each text, the literal value or `null` the canonical unsigned read gives each
 * text, and the characters that are ASCII digits.
 */
class CodecSupportDeterministicTest {

    @Test
    fun `the ASCII fold table`() {
        assertEquals("abc", CodecSupport.asciiLowercase("ABC"))
        assertEquals("abc1_-", CodecSupport.asciiLowercase("aBc1_-"))
        assertEquals("", CodecSupport.asciiLowercase(""))
        // Letters beyond ASCII are left as they are: U+00C0 and U+00C9, U+0130 the dotted capital I, U+212A the Kelvin
        // sign and U+01C5 the titlecase DZ with caron.
        assertEquals("\u00C0\u00C9", CodecSupport.asciiLowercase("\u00C0\u00C9"))
        assertEquals("\u0130", CodecSupport.asciiLowercase("\u0130"))
        assertEquals("\u212A", CodecSupport.asciiLowercase("\u212A"))
        assertEquals("\u01C5", CodecSupport.asciiLowercase("\u01C5"))
    }

    @Test
    fun `the canonical unsigned table`() {
        assertEquals(0uL, CodecSupport.canonicalUnsigned("0"))
        assertEquals(7uL, CodecSupport.canonicalUnsigned("7"))
        assertEquals(ULong.MAX_VALUE, CodecSupport.canonicalUnsigned("18446744073709551615"))
        // U+0663 is the Arabic-Indic digit three and U+FF11 the fullwidth digit one.
        listOf(
            "18446744073709551616", "+7", "007", "-0", "-1", "", "\u0663", "\uFF11", "1 ", " 1", "0x1",
        ).forEach { assertNull(CodecSupport.canonicalUnsigned(it), it) }
    }

    @Test
    fun `the failure row`() {
        val failure = CodecSupport.failure<Int>("a whole number").exceptionOrNull()

        assertIs<ValueFormatException>(failure)
        assertEquals("a whole number", failure.expected)
        assertEquals("The text is not valid: expected a whole number", failure.message)
    }

    @Test
    fun `the refusal row`() {
        assertEquals(
            "The value cannot be held by this codec: expected a whole number",
            CodecSupport.refusal("a whole number"),
        )
    }

    @Test
    fun `the ASCII digit table`() {
        assertTrue(CodecSupport.isAsciiDigit('0'))
        assertTrue(CodecSupport.isAsciiDigit('9'))
        listOf('\u0663', '\uFF11', 'a', '/', ':').forEach { assertFalse(CodecSupport.isAsciiDigit(it), "$it") }
    }
}
