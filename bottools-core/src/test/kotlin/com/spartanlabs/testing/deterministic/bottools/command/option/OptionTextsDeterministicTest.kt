package com.spartanlabs.testing.deterministic.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.option.ArgumentError
import com.spartanlabs.bottools.command.option.Choice
import com.spartanlabs.bottools.command.option.RawValue
import com.spartanlabs.bottools.command.option.integerOption
import com.spartanlabs.bottools.command.option.numberOption
import com.spartanlabs.bottools.command.option.stringOption
import com.spartanlabs.bottools.command.option.textOption
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.testing.support.bottools.command.option.failedWith
import com.spartanlabs.testing.support.bottools.command.option.sent
import com.spartanlabs.testing.support.bottools.command.option.typed
//endregion

//region 3. Utility / Catch-all
// 3.2.1 Standard library
import kotlin.time.Duration.Companion.hours
import kotlin.time.Duration.Companion.minutes
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
//endregion

/** Deterministic tests - texts, their lengths and the matching of choices. */
class OptionTextsDeterministicTest {

    private val text = stringOption("a", "d")
    private val size = stringOption("size", "d", listOf(Choice("Small size", "s"), Choice("Large size", "L")))
    private val hours = textOption(
        "a", "d", TextCodecs.duration(1.minutes..24.hours),
        listOf(Choice("an hour", 1.hours), Choice("a day", 24.hours)),
    )

    @Test
    fun `a text is taken as it is`() {
        assertEquals(" a ", text.typed(" a ").getOrThrow())
    }

    @Test
    fun `a text with no declared length has 1 to 6000 code points`() {
        val longest = "x".repeat(6000)

        assertEquals(longest, text.typed(longest).getOrThrow())
        // U+1F600 is one code point of two UTF-16 units.
        assertEquals("\uD83D\uDE00", text.typed("\uD83D\uDE00").getOrThrow())
        assertOutside(text.typed(""), 1, 6000)
        assertOutside(text.typed(longest + "x"), 1, 6000)
        assertOutside(stringOption("a", "d", length = 2..3).typed("\uD83D\uDE00"), 2, 3)
    }

    @Test
    fun `a declared length is the only bound`() {
        val option = stringOption("a", "d", length = 0..3)

        assertEquals("", option.typed("").getOrThrow())
        assertEquals("abc", option.typed("abc").getOrThrow())
        assertOutside(option.typed("abcd"), 0, 3)
    }

    @Test
    fun `a choice of a text is found by its text or its name`() {
        assertEquals(
            listOf("s", "L", "s", "L", "s", "L"),
            listOf("s", "L", "S", "l", "small size", " LARGE SIZE ").map { size.typed(it).getOrThrow() },
        )
    }

    @Test
    fun `a text that is no choice is NotAChoice`() {
        listOf("medium", "").forEach { assertNoChoice(size.typed(it), "Small size", "Large size") }
    }

    @Test
    fun `a choice's name is matched in any case of its ASCII letters alone`() {
        val option = stringOption("a", "d", listOf(Choice("É", "e")))

        assertEquals("e", option.typed("É").getOrThrow())
        assertNoChoice(option.typed("é"), "É")
    }

    @Test
    fun `the exact text wins over another choice's name`() {
        val option = stringOption("a", "d", listOf(Choice("b", "a"), Choice("a", "b")))

        assertEquals(listOf("a", "b", "b", "a"), listOf("a", "b", "A", "B").map { option.typed(it).getOrThrow() })
    }

    @Test
    fun `a parsed choice is found by its name or by the value its text reads as`() {
        listOf("an hour", "AN HOUR", "1h", "60m").forEach { assertEquals(1.hours, hours.typed(it).getOrThrow()) }
        listOf("2h", "x").forEach { assertNoChoice(hours.typed(it), "an hour", "a day") }
    }

    @Test
    fun `of two names equal in ASCII case the first wins`() {
        val choices = listOf(Choice("Red", "r"), Choice("RED", "x"))
        val plain = stringOption("a", "d", choices)
        val parsed = textOption("a", "d", TextCodecs.text(3), choices)

        assertEquals(listOf("r", "r", "x"), listOf("red", "RED", "x").map { plain.typed(it).getOrThrow() })
        assertEquals(listOf("r", "x"), listOf("red", "RED").map { parsed.typed(it).getOrThrow() })
    }

    @Test
    fun `a text's choice is matched whatever the length says`() {
        val option = stringOption("a", "d", listOf(Choice("Long", "abcdef")), 1..2)

        assertEquals("abcdef", option.typed("abcdef").getOrThrow())
    }

    @Test
    fun `a choice of a number is found by its name or its value`() {
        val days = integerOption("a", "d", choices = listOf(Choice("One day", 1L), Choice("A week", 7L)))
        val half = numberOption("a", "d", choices = listOf(Choice("Half", 0.5)))

        assertEquals(listOf(1L, 7L, 7L), listOf("1", "+7", "a week").map { days.typed(it).getOrThrow() })
        listOf("2", "x", "99999999999999999999").forEach { assertNoChoice(days.typed(it), "One day", "A week") }
        assertEquals(7L, days.sent(RawValue.WholeNumber(7)).getOrThrow())
        assertNoChoice(days.sent(RawValue.WholeNumber(2)), "One day", "A week")
        assertEquals(0.5, half.typed("0.50").getOrThrow())
        assertEquals(0.5, half.sent(RawValue.Decimal(0.5)).getOrThrow())
    }

    @Test
    fun `a choice of zero is found by 0 and not by -0`() {
        val option = numberOption("a", "d", choices = listOf(Choice("Zero", 0.0)))

        assertEquals(0.0, option.typed("0").getOrThrow())
        assertNoChoice(option.typed("-0"), "Zero")
    }

    @Test
    fun `a number choice outside the range is found by its name alone`() {
        val option = integerOption("a", "d", 1..5, listOf(Choice("Ten", 10)))

        assertNoChoice(option.typed("10"), "Ten")
        assertNoChoice(option.sent(RawValue.WholeNumber(10)), "Ten")
        listOf("Ten", "ten").forEach { assertEquals(10, option.typed(it).getOrThrow()) }
    }

    private fun assertOutside(result: Result<*>, minimum: Number, maximum: Number) {
        val error = result.failedWith<ArgumentError.OutOfRange>()

        assertEquals(listOf(minimum, maximum), listOf(error.minimum, error.maximum))
    }

    private fun assertNoChoice(result: Result<*>, vararg names: String) {
        assertEquals(names.toList(), result.failedWith<ArgumentError.NotAChoice>().choices)
    }
}
