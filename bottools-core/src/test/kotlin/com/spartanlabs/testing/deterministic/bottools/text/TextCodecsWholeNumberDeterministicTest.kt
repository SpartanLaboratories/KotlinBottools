package com.spartanlabs.testing.deterministic.bottools.text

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
import kotlin.test.assertIs
//endregion

/**
 * Deterministic tests - [TextCodecs.int] and [TextCodecs.long]: the literal number or failure `decode` and `parse`
 * give each text, at a small range and at the full range of each type, and the literal text `encode` writes.
 */
class TextCodecsWholeNumberDeterministicTest {

    private val small = TextCodecs.int(-10..10)
    private val fullInt = TextCodecs.int(Int.MIN_VALUE..Int.MAX_VALUE)
    private val fullLong = TextCodecs.long(Long.MIN_VALUE..Long.MAX_VALUE)
    private val digit = TextCodecs.long(0L..9L)

    @Test
    fun `the decode table`() {
        listOf("0" to 0, "7" to 7, "-7" to -7, "10" to 10, "-10" to -10).forEach { (text, value) ->
            assertEquals(Result.success(value), small.decode(text), text)
        }
        // U+0663 is the Arabic-Indic digit three and U+FF11 the fullwidth digit one.
        listOf(
            "11", "-11", "+7", "007", "-0", "00", "", "-", "+", "1.0", "1e1", "1 ", "\n1", " 1", "\u0663", "\uFF11",
            "2147483648", "0x10",
        ).forEach { assertFailure(small, small.decode(it), it) }
    }

    @Test
    fun `the parse table`() {
        listOf("+7" to 7, "+0" to 0, "7" to 7, " 7 " to 7, "+10" to 10).forEach { (text, value) ->
            assertEquals(Result.success(value), small.parse(text), text)
        }
        listOf("+11", "++7", "+-7", "+ 7", "+", "+007", "-+7", "+\u0663", "+0x1").forEach {
            assertFailure(small, small.parse(it), it)
        }
    }

    @Test
    fun `the full range table`() {
        assertEquals(Result.success(Int.MAX_VALUE), fullInt.decode("2147483647"))
        assertEquals(Result.success(Int.MIN_VALUE), fullInt.decode("-2147483648"))
        assertEquals(Result.success(Long.MAX_VALUE), fullLong.decode("9223372036854775807"))
        assertEquals(Result.success(Long.MIN_VALUE), fullLong.decode("-9223372036854775808"))
        assertFailure(fullLong, fullLong.decode("9223372036854775808"), "Long overflow")
        assertFailure(digit, digit.decode("10"), "10")
    }

    @Test
    fun `the encode table`() {
        assertEquals("-10", small.encode(-10))
        assertEquals("0", small.encode(0))
        assertEquals("-9223372036854775808", fullLong.encode(Long.MIN_VALUE))
        assertFailsWith<IllegalArgumentException> { small.encode(11) }
    }

    private fun <T : Any> assertFailure(codec: TextCodec<T>, result: Result<T>, context: String) {
        val failure = result.exceptionOrNull()

        assertIs<ValueFormatException>(failure, context)
        assertEquals(codec.expects, failure.expected, context)
    }
}
