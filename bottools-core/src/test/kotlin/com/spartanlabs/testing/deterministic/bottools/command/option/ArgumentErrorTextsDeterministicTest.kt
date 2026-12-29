package com.spartanlabs.testing.deterministic.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.option.ArgumentError
import com.spartanlabs.bottools.command.option.Choice
import com.spartanlabs.bottools.command.option.integerOption
import com.spartanlabs.bottools.command.option.numberOption
import com.spartanlabs.bottools.command.option.stringOption
import com.spartanlabs.testing.support.bottools.command.option.notGiven
import com.spartanlabs.testing.support.bottools.command.option.typed
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
//endregion

/** Deterministic tests - the exact message of every failure of an argument. */
class ArgumentErrorTextsDeterministicTest {

    private val count = integerOption("count", "How many", 1..10)

    @Test
    fun `a missing option is named`() = assertMessage("The option count is missing", count.notGiven())

    @Test
    fun `an unparseable value names the option and what it expects`() =
        assertMessage("The option count is not valid: expected a whole number from 1 to 10", count.typed("abc"))

    @Test
    fun `a number out of range names the bounds`() =
        assertMessage("The option count is out of range: expected 1 to 10", count.typed("11"))

    @Test
    fun `a text out of range names the bounds in characters`() = assertMessage(
        "The option note is out of range: expected 1 to 6000 characters",
        stringOption("note", "A note").typed(""),
    )

    @Test
    fun `a number with no range of its own names the bounds of Discord`() = assertMessage(
        "The option ratio is out of range: expected -9.007199254740991E15 to 9.007199254740991E15",
        // More digits than a Double holds, so the text reads as infinity.
        numberOption("ratio", "The ratio").typed("9".repeat(400)),
    )

    @Test
    fun `a value that is no choice names the choices`() = assertMessage(
        "The option size is not valid: expected one of Small size, Large size",
        stringOption("size", "The size", listOf(Choice("Small size", "s"), Choice("Large size", "L"))).typed("x"),
    )

    @Test
    fun `too many arguments names the limit`() =
        assertEquals("Too many arguments were given: expected at most 3", ArgumentError.TooMany(3).message)

    @Test
    fun `an unclosed quote says the quote is not closed`() =
        assertEquals("A quote is not closed", ArgumentError.UnclosedQuote().message)

    @Test
    fun `an unknown subcommand names the candidates`() = assertEquals(
        "The subcommand is not known: expected one of add, remove",
        ArgumentError.UnknownSubcommand(listOf("add", "remove")).message,
    )

    @Test
    fun `an unknown subcommand without candidates says only that it is not known`() =
        assertEquals("The subcommand is not known", ArgumentError.UnknownSubcommand(emptyList()).message)

    private fun assertMessage(expected: String, result: Result<*>) {
        assertEquals(expected, result.exceptionOrNull()?.message)
    }
}
