package com.spartanlabs.testing.gating.bottools.failure

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue
//endregion

/**
 * Gating tests - the smoke case of [ValueFormatException]: a parse failure keeps the phrase for what was expected,
 * names it in its message and carries no stack trace. The component tests hold the rest of its behaviour.
 */
class ValueFormatExceptionGatingTest {

    @Test
    fun `a parse failure names what was expected`() {
        val failure = ValueFormatException("a date")

        assertEquals("The text is not valid: expected a date", failure.message)
        assertEquals("a date", failure.expected)
        assertTrue(failure.stackTrace.isEmpty())
    }
}
