package com.spartanlabs.testing.component.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.text.TextParser
import com.spartanlabs.testing.support.bottools.annotation.classFileText
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.lang.reflect.Modifier
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertSame
import kotlin.test.assertTrue
//endregion

/**
 * Component tests - [TextParser] in isolation: a lambda is a parser and its result is returned as the lambda made it,
 * the type parameter is covariant, the interface has one abstract method, and its class file carries the Supported
 * Extension marker.
 */
class TextParserTest {

    @Test
    fun `a lambda is a parser and its success is returned as the lambda made it`() {
        val parser = TextParser { Result.success(it.length) }

        assertEquals(Result.success(3), parser.parse("abc"))
    }

    @Test
    fun `a lambda's failure is the same instance it returned`() {
        val failure = ValueFormatException("a whole number")
        val parser = TextParser<Int> { Result.failure(failure) }

        assertSame(failure, parser.parse("x").exceptionOrNull())
    }

    @Test
    fun `a parser of Int is a parser of Any`() {
        val parser: TextParser<Int> = TextParser { Result.success(it.length) }
        val widened: TextParser<Any> = parser

        assertEquals(Result.success<Any>(2), widened.parse("ab"))
    }

    @Test
    fun `the interface has exactly one abstract method, parse`() {
        val abstract = TextParser::class.java.declaredMethods.filter { Modifier.isAbstract(it.modifiers) }

        assertEquals(1, abstract.size, abstract.toString())
        assertTrue(abstract.single().name.startsWith("parse"), abstract.single().name)
    }

    @Test
    fun `its class file carries SupportedExtension`() {
        assertTrue(
            "Lcom/spartanlabs/bottools/annotation/SupportedExtension;" in classFileText(TextParser::class.java),
            "no SupportedExtension in the class file",
        )
    }
}
