package com.spartanlabs.testing.deterministic.bottools.failure

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
//endregion

/**
 * Deterministic tests - pure input-to-output checks over [ValueFormatException]: whatever the phrase for what was
 * expected holds, it is kept verbatim in `expected` and at the end of the message.
 */
class ValueFormatExceptionDeterministicTest {

    private val phrases = listOf(
        "a time of day",
        // A space before and after is kept, so the message holds two spaces after "expected".
        " a time of day ",
        "une heure à venir",
        "a number\nfrom 1 to 10",
        "x",
        // Over 300 characters.
        "a " + "very ".repeat(60) + "long phrase",
    )

    @Test
    fun `each phrase is kept verbatim in expected and at the end of the message`() {
        phrases.forEach { phrase ->
            val failure = ValueFormatException(phrase)

            assertEquals(phrase, failure.expected)
            assertEquals("The text is not valid: expected $phrase", failure.message)
        }
    }
}
