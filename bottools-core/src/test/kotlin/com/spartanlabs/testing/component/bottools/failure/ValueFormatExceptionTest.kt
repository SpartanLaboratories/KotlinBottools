package com.spartanlabs.testing.component.bottools.failure

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.BotToolsException
import com.spartanlabs.bottools.failure.ValueFormatException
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
import kotlin.test.assertNull
import kotlin.test.assertTrue
//endregion

/**
 * Component tests - [ValueFormatException] in isolation: it keeps the phrase for what was expected and builds its
 * message from that phrase alone, it has no cause and no constructor that takes one, a blank phrase is refused, and it
 * is a stackless [BotToolsException] that is open to refinement.
 */
class ValueFormatExceptionTest {

    private val phrase = "a whole number from 1 to 10"
    private val failure = ValueFormatException(phrase)

    @Test fun `keeps what was expected`() = assertEquals(phrase, failure.expected)

    @Test
    fun `its message names what was expected`() =
        assertEquals("The text is not valid: expected a whole number from 1 to 10", failure.message)

    @Test
    fun `two messages differ only by what was expected`() {
        val other = ValueFormatException("a date")

        assertEquals(
            failure.message?.removeSuffix(phrase),
            other.message?.removeSuffix("a date"),
        )
    }

    @Test fun `has no cause`() = assertNull(failure.cause)

    @Test
    fun `its only public constructor takes one String`() {
        val constructors = ValueFormatException::class.java.constructors

        assertEquals(1, constructors.size)
        assertEquals(listOf<Class<*>>(String::class.java), constructors.single().parameterTypes.toList())
    }

    @Test
    fun `a blank phrase throws IllegalArgumentException`() {
        listOf("", "   ", "\t", "\n").forEach { blank ->
            assertFailsWith<IllegalArgumentException> { ValueFormatException(blank) }
        }
    }

    @Test fun `is a BotToolsException`() { assertIs<BotToolsException>(failure) }
    @Test fun `has an empty stack trace`() = assertTrue(failure.stackTrace.isEmpty())
    @Test fun `is not final`() = assertFalse(Modifier.isFinal(ValueFormatException::class.java.modifiers))
    @Test fun `is not abstract`() = assertFalse(Modifier.isAbstract(ValueFormatException::class.java.modifiers))

    @Test
    fun `a subclass keeps what was expected and the message`() {
        val refined = object : ValueFormatException(phrase) {}

        assertEquals(phrase, refined.expected)
        assertEquals(failure.message, refined.message)
    }
}
