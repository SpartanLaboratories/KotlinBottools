package com.spartanlabs.testing.component.bottools.text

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
import kotlin.test.assertSame
//endregion

/**
 * Component tests - [TextCodecs.boolean]: a value read back is the value stored, `decode` reads `true` and `false`
 * only, `parse` trims and reads the twelve spellings in any ASCII case and no Unicode case fold, every failure is a
 * `ValueFormatException` of the codec's phrase, and the property is one shared instance.
 */
class TextCodecsBooleanTest {

    private val codec = TextCodecs.boolean

    @Test
    fun `a value read back is the value stored`() {
        listOf(true, false).forEach { assertEquals(Result.success(it), codec.decode(codec.encode(it))) }
    }

    @Test
    fun `decode reads true and false only`() {
        assertEquals(Result.success(true), codec.decode("true"))
        assertEquals(Result.success(false), codec.decode("false"))
        listOf("TRUE", "False", "yes", "1", "0", " true", "").forEach { assertFailure(codec.decode(it), it) }
    }

    @Test
    fun `parse trims and reads the twelve spellings in any ASCII case`() {
        listOf("true", "yes", "on", "1", "enable", "enabled").forEach { word ->
            listOf(word, word.uppercase(), " $word\t").forEach {
                assertEquals(Result.success(true), codec.parse(it), it)
            }
        }
        listOf("false", "no", "off", "0", "disable", "disabled").forEach { word ->
            listOf(word, word.uppercase(), "\n$word ").forEach {
                assertEquals(Result.success(false), codec.parse(it), it)
            }
        }
    }

    @Test
    fun `parse applies no Unicode case fold`() {
        // U+0130 is the dotted capital I, U+0131 the dotless small i, U+212A the Kelvin sign and U+FF59 the fullwidth y:
        // none of them is an ASCII letter, so none of these spells a word.
        listOf("D\u0130SABLE", "d\u0131sable", "ENABLE\u212A", "\uFF59es", "\u212A").forEach {
            assertFailure(codec.parse(it), it)
        }
    }

    @Test
    fun `every failure is a ValueFormatException of the phrase`() {
        listOf("", "maybe", "2", "y").forEach {
            assertFailure(codec.decode(it), it)
            assertFailure(codec.parse(it), it)
        }
    }

    @Test
    fun `the property is one shared instance`() = assertSame(TextCodecs.boolean, TextCodecs.boolean)

    private fun assertFailure(result: Result<Boolean>, context: String) {
        val failure = result.exceptionOrNull()

        assertIs<ValueFormatException>(failure, context)
        assertEquals(codec.expects, failure.expected, context)
    }
}
