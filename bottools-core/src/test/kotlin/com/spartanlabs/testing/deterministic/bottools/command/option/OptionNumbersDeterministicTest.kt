package com.spartanlabs.testing.deterministic.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.option.ArgumentError
import com.spartanlabs.bottools.command.option.RawValue
import com.spartanlabs.bottools.command.option.integerOption
import com.spartanlabs.bottools.command.option.numberOption
import com.spartanlabs.testing.support.bottools.command.option.failedWith
import com.spartanlabs.testing.support.bottools.command.option.sent
import com.spartanlabs.testing.support.bottools.command.option.typed
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
//endregion

/**
 * Deterministic tests - typed and sent numbers: which are read, which are outside their bounds and which are no number.
 */
class OptionNumbersDeterministicTest {

    private val count = integerOption("count", "How many", 1..10)
    private val free = integerOption("a", "d")
    private val ratio = numberOption("ratio", "The ratio", 0.5..2.0)
    private val any = numberOption("a", "d")

    // More digits than a Double holds, so as a number it reads as infinity.
    private val nines = "9".repeat(400)

    @Test
    fun `a typed whole number inside the range is read`() {
        assertEquals(listOf(1, 10, 7, 7), listOf("1", "10", "+7", " 7 ").map { count.typed(it).getOrThrow() })
    }

    @Test
    fun `a typed whole number outside the range is OutOfRange`() {
        listOf(
            // The long ones are Long.MAX_VALUE and numbers that no Long holds.
            "0", "11", "-3", "+0", "9223372036854775807", "9223372036854775808", "+9223372036854775808",
            "-9223372036854775809", "-99999999999999999999",
        ).forEach { assertOutside(count.typed(it), 1L, 10L) }
    }

    @Test
    fun `a text that is no whole number is Unparseable`() {
        // U+0663 is the Arabic-Indic digit three: only ASCII digits are read.
        listOf("007", "1.0", "abc", "", "-0", "+-5", "--5", "+", "\u0663", "1 0")
            .forEach { assertNoNumber(count.typed(it), "a whole number from 1 to 10", 1L, 10L) }
    }

    @Test
    fun `a whole number with no range takes Discord's bounds`() {
        assertEquals(9007199254740991, free.typed("9007199254740991").getOrThrow())
        assertEquals(-9007199254740991, free.typed("-9007199254740991").getOrThrow())
        assertOutside(free.typed("9007199254740992"), -9007199254740991L, 9007199254740991L)
        assertNoNumber(free.typed("x"), "a whole number", null, null)
    }

    @Test
    fun `a sent whole number is held to the range`() {
        assertEquals(5, count.sent(RawValue.WholeNumber(5)).getOrThrow())
        // 4294967297 is 2^32 + 1, which cut down to an Int is 1, a number inside the range.
        listOf(50, 4294967297).forEach { assertOutside(count.sent(RawValue.WholeNumber(it)), 1L, 10L) }
    }

    @Test
    fun `the range's type decides the value's type`() {
        val five = RawValue.WholeNumber(5)

        assertEquals<Result<Any>>(Result.success(5), count.sent(five))
        assertEquals<Result<Any>>(Result.success(5L), integerOption("a", "d", 1L..10L).sent(five))
        assertEquals<Result<Any>>(Result.success(5L), free.sent(five))
    }

    @Test
    fun `a typed number inside the range is read`() {
        assertEquals(
            listOf(0.5, 2.0, 1.25, 0.75, 1.5),
            listOf("0.5", "2", "+1.25", ".75", " 1.5 ").map { ratio.typed(it).getOrThrow() },
        )
    }

    @Test
    fun `a number outside the range is OutOfRange`() {
        listOf("-.5", "2.1", "-0", nines).forEach { assertOutside(ratio.typed(it), 0.5, 2.0) }
        assertOutside(ratio.sent(RawValue.Decimal(Double.NaN)), 0.5, 2.0)
    }

    @Test
    fun `a text that is no number is Unparseable`() {
        listOf("1.", "1e0", "1,5", "NaN", "Infinity", "0x1", "00.5", "1f", "1d", "")
            .forEach { assertNoNumber(ratio.typed(it), "a number from 0.5 to 2.0", 0.5, 2.0) }
    }

    @Test
    fun `a number with no range takes Discord's bounds`() {
        assertOutside(any.typed(nines), -9.007199254740991E15, 9.007199254740991E15)
        assertNoNumber(any.typed("x"), "a number", null, null)
    }

    @Test
    fun `a range with an infinite end refuses a number that is not finite`() {
        val open = numberOption("a", "d", 0.0..Double.POSITIVE_INFINITY)

        listOf(open.typed(nines), open.sent(RawValue.Decimal(Double.POSITIVE_INFINITY)))
            .forEach { assertOutside(it, 0.0, Double.POSITIVE_INFINITY) }
    }

    @Test
    fun `minus zero is read as minus zero`() {
        assertEquals(Result.success(-0.0), numberOption("a", "d", 0.0..1.0).typed("-0"))
    }

    private fun assertOutside(result: Result<*>, minimum: Number, maximum: Number) {
        val error = result.failedWith<ArgumentError.OutOfRange>()

        assertEquals(listOf(minimum, maximum), listOf(error.minimum, error.maximum))
    }

    private fun assertNoNumber(result: Result<*>, expected: String, minimum: Number?, maximum: Number?) {
        val error = result.failedWith<ArgumentError.Unparseable>()

        assertEquals(expected, error.expected)
        assertEquals(listOf(minimum, maximum), listOf(error.minimum, error.maximum))
    }
}
