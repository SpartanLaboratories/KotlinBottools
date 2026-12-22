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
import kotlin.test.assertIs
//endregion

/**
 * Component tests - [TextCodecs.int] and [TextCodecs.long]: the factories refuse an empty range and build for a single
 * value, `encode` refuses a number outside the range, `decode` reads the canonical decimal only, `parse` adds only a
 * `+` directly before a digit, and every text that decodes is written back unchanged.
 */
class TextCodecsWholeNumberTest {

    @Test
    fun `the factories refuse an empty range and build for a single value`() {
        assertFailsWith<IllegalArgumentException> { TextCodecs.int(IntRange(5, 1)) }
        assertFailsWith<IllegalArgumentException> { TextCodecs.long(LongRange(5L, 1L)) }
        assertEquals(Result.success(3), TextCodecs.int(3..3).decode("3"))
        assertEquals(Result.success(3L), TextCodecs.long(3L..3L).decode("3"))
    }

    @Test
    fun `encode refuses a number outside the range, at both ends and at the type's bounds`() {
        val ints = TextCodecs.int(-10..10)
        val longs = TextCodecs.long(-10L..10L)

        listOf(11, -11, Int.MAX_VALUE, Int.MIN_VALUE).forEach { value ->
            val thrown = assertFailsWith<IllegalArgumentException>("$value") { ints.encode(value) }
            assertEquals("The value cannot be held by this codec: expected ${ints.expects}", thrown.message)
        }
        listOf(11L, -11L, Long.MAX_VALUE, Long.MIN_VALUE).forEach { value ->
            assertFailsWith<IllegalArgumentException>("$value") { longs.encode(value) }
        }
    }

    @Test
    fun `decode reads the canonical decimal only`() {
        val ints = TextCodecs.int(Int.MIN_VALUE..Int.MAX_VALUE)
        val longs = TextCodecs.long(Long.MIN_VALUE..Long.MAX_VALUE)
        // U+0663 is the Arabic-Indic digit three and U+FF11 the fullwidth digit one.
        val nonCanonical = listOf("+7", "07", "-0", "\u0663", "\uFF11", "1 ", "")

        nonCanonical.forEach {
            assertFailure(ints, ints.decode(it), it)
            assertFailure(longs, longs.decode(it), it)
        }
        assertFailure(ints, ints.decode("2147483648"), "Int overflow")
        assertFailure(longs, longs.decode("9223372036854775808"), "Long overflow")
        assertEquals(Result.success(-7), ints.decode("-7"))
        assertEquals(Result.success(-7L), longs.decode("-7"))
    }

    @Test
    fun `parse adds only a plus directly before a digit`() {
        val ints = TextCodecs.int(-10..10)

        assertEquals(Result.success(7), ints.parse("+7"))
        assertEquals(Result.success(0), ints.parse("+0"))
        assertEquals(Result.success(7), ints.parse(" +7 "))
        listOf("++7", "+-7", "+ 7", "+", "+\u0663").forEach { assertFailure(ints, ints.parse(it), it) }
    }

    @Test
    fun `every text that decodes is written back unchanged`() {
        val ints = TextCodecs.int(-10..10)
        val longs = TextCodecs.long(Long.MIN_VALUE..Long.MAX_VALUE)

        listOf("-10", "-1", "0", "7", "10").forEach { assertEquals(it, ints.encode(ints.decode(it).getOrThrow())) }
        listOf("-9223372036854775808", "0", "9223372036854775807").forEach {
            assertEquals(it, longs.encode(longs.decode(it).getOrThrow()))
        }
    }

    private fun <T : Any> assertFailure(codec: TextCodec<T>, result: Result<T>, context: String) {
        val failure = result.exceptionOrNull()

        assertIs<ValueFormatException>(failure, context)
        assertEquals(codec.expects, failure.expected, context)
    }
}
