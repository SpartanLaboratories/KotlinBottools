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
import kotlin.test.assertIs
//endregion

/**
 * Deterministic tests - [TextCodecs.boolean]: the literal value or failure `decode` and `parse` give each text, and
 * the literal text `encode` and `format` write for each value.
 */
class TextCodecsBooleanDeterministicTest {

    private val codec = TextCodecs.boolean

    @Test
    fun `the decode table`() {
        assertEquals(Result.success(true), codec.decode("true"))
        assertEquals(Result.success(false), codec.decode("false"))
        listOf("", "TRUE", "True", "yes", "1", " true", "true ", "on", "t", "truee").forEach {
            assertFailure(codec.decode(it), it)
        }
    }

    @Test
    fun `the parse table`() {
        listOf("true", "TRUE", "True", "tRuE", "yes", "YES", "on", "On", "1", "enable", "ENABLED", "enabled", " yes\n")
            .forEach { assertEquals(Result.success(true), codec.parse(it), it) }
        listOf("false", "FALSE", "no", "No", "off", "OFF", "0", "disable", "disabled", "Disabled")
            .forEach { assertEquals(Result.success(false), codec.parse(it), it) }
        // U+FF59, U+FF45 and U+FF53 are the fullwidth y, e and s.
        listOf("", " ", "y", "n", "2", "-1", "+1", "01", "enable d", "yess", "\uFF59\uFF45\uFF53").forEach {
            assertFailure(codec.parse(it), it)
        }
    }

    @Test
    fun `the encode and format table`() {
        assertEquals("true", codec.encode(true))
        assertEquals("false", codec.encode(false))
        assertEquals("true", codec.format(true))
        assertEquals("false", codec.format(false))
    }

    private fun assertFailure(result: Result<Boolean>, context: String) {
        val failure = result.exceptionOrNull()

        assertIs<ValueFormatException>(failure, context)
        assertEquals("true or false", failure.expected, context)
    }
}
