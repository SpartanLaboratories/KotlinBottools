package com.spartanlabs.testing.component.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.text.TextCodec
import com.spartanlabs.bottools.text.TextParser
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.lang.reflect.Modifier
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertIs
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
//endregion

/**
 * Component tests - [TextCodec] in isolation: a codec that writes only `encode`, `decode` and `expects` gets `parse`
 * as `decode` of the trimmed input and `format` as `encode`, a codec's own `parse` and `format` replace the defaults,
 * a codec is a [TextParser], only `encode`, `decode` and `expects` are abstract, its class file carries the Supported
 * Extension marker, and a codec may refuse a value, the default `format` refusing it too.
 */
class TextCodecTest {

    @Test
    fun `the default parse decodes the trimmed input`() {
        val codec = RecordingCodec()

        assertEquals(Result.success(12), codec.parse("  12\t\n"))
        assertEquals(listOf("12"), codec.decoded)
    }

    @Test
    fun `the default format is encode`() {
        val codec = RecordingCodec()

        assertEquals("12", codec.format(12))
        assertEquals(codec.encode(12), codec.format(12))
    }

    @Test
    fun `a codec's own parse and format replace the defaults`() {
        val codec = object : TextCodec<Int> by RecordingCodec() {
            override fun parse(input: String): Result<Int> = Result.success(-1)
            override fun format(value: Int): String = "shown $value"
        }

        assertEquals(Result.success(-1), codec.parse("12"))
        assertEquals("shown 12", codec.format(12))
        assertEquals("12", codec.encode(12))
    }

    @Test
    fun `a codec is a parser`() {
        val parser: TextParser<Int> = RecordingCodec()

        assertEquals(Result.success(7), parser.parse(" 7 "))
    }

    @Test
    fun `encode, decode and expects are abstract and parse and format are not`() {
        val methods = TextCodec::class.java.declaredMethods
        // The JVM name of a method with an inline-class signature carries a '-' suffix, and expects is the getter
        // getExpects.
        val abstract = methods.filter { Modifier.isAbstract(it.modifiers) }.map { it.name.substringBefore('-') }.toSet()
        val withBody = methods.filterNot { Modifier.isAbstract(it.modifiers) }.map { it.name.substringBefore('-') }

        assertEquals(setOf("encode", "decode", "getExpects"), abstract)
        assertTrue("parse" in withBody, withBody.toString())
        assertTrue("format" in withBody, withBody.toString())
    }

    @Test
    fun `its class file carries SupportedExtension`() {
        assertTrue(
            "Lcom/spartanlabs/bottools/annotation/SupportedExtension;" in classFileText(TextCodec::class.java),
            "no SupportedExtension in the class file",
        )
    }

    @Test
    fun `a codec may refuse a value from encode and the default format refuses it too`() {
        val codec = RecordingCodec()

        assertFailsWith<IllegalArgumentException> { codec.encode(-5) }
        assertFailsWith<IllegalArgumentException> { codec.format(-5) }
    }

    @Test
    fun `a failure of the default parse is the failure decode returns`() {
        val failure = RecordingCodec().parse(" SECRET ").exceptionOrNull()

        assertIs<ValueFormatException>(failure)
        assertEquals("a natural number", failure.expected)
        assertFalse(failure.message.orEmpty().contains("SECRET"))
    }

    /** A codec of natural numbers that writes only the three abstract members and records each text it decodes. */
    private class RecordingCodec : TextCodec<Int> {
        val decoded = mutableListOf<String>()

        override val expects: String = "a natural number"

        override fun encode(value: Int): String {
            require(value >= 0) { "The value cannot be held by this codec: expected $expects" }
            return value.toString()
        }

        override fun decode(text: String): Result<Int> {
            decoded += text
            return text.toIntOrNull()?.takeIf { it >= 0 }?.let { Result.success(it) }
                ?: Result.failure(ValueFormatException(expects))
        }
    }

    private companion object {
        // The class file's bytes as text, so its constant pool can be searched for names that reflection does not show.
        // ISO-8859-1 maps each byte to one char, so a search of the text is an exact search of the bytes.
        fun classFileText(type: Class<*>): String =
            assertNotNull(type.getResourceAsStream("${type.simpleName}.class"))
                .use { String(it.readBytes(), Charsets.ISO_8859_1) }
    }
}
