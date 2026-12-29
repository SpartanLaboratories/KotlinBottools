package com.spartanlabs.testing.component.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.option.ArgumentError
import com.spartanlabs.bottools.command.option.Choice
import com.spartanlabs.bottools.command.option.OptionKey
import com.spartanlabs.bottools.command.option.stringOption
import com.spartanlabs.bottools.command.option.textOption
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.text.TextParser
import com.spartanlabs.testing.support.bottools.command.option.failedWith
import com.spartanlabs.testing.support.bottools.command.option.notGiven
import com.spartanlabs.testing.support.bottools.command.option.typed
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertNotSame
import kotlin.test.assertNull
import kotlin.test.assertSame
//endregion

/**
 * Component tests - [ArgumentError]: what each kind holds, that it is stackless, new and without a cause, and that its
 * lists cannot be changed.
 */
class ArgumentErrorTest {

    private val text = stringOption("a", "d")
    private val colour = textOption("a", "d", TextParser<String> { Result.failure(ValueFormatException("a colour")) })
    private val short = stringOption("a", "d", length = 2..3)
    private val size = stringOption("a", "d", listOf(Choice("Small", "s")))

    private val missing = text.notGiven().failedWith<ArgumentError.Missing>()
    private val unparseable = colour.typed("x").failedWith<ArgumentError.Unparseable>()
    private val outOfRange = short.typed("a").failedWith<ArgumentError.OutOfRange>()
    private val notAChoice = size.typed("x").failedWith<ArgumentError.NotAChoice>()

    @Test
    fun `each kind gives what it was made with`() {
        assertSame<OptionKey<*>>(text, missing.option)
        assertSame<OptionKey<*>>(colour, unparseable.option)
        assertEquals("a colour", unparseable.expected)
        assertNull(unparseable.minimum)
        assertNull(unparseable.maximum)
        assertSame<OptionKey<*>>(short, outOfRange.option)
        assertEquals<List<Number>>(listOf(2, 3), listOf(outOfRange.minimum, outOfRange.maximum))
        assertSame<OptionKey<*>>(size, notAChoice.option)
        assertEquals(listOf("Small"), notAChoice.choices)
        assertEquals(3, ArgumentError.TooMany(3).limit)
        assertEquals(listOf("add"), ArgumentError.UnknownSubcommand(listOf("add")).candidates)
    }

    @Test
    fun `every kind is stackless and has no cause`() {
        listOf(
            missing, unparseable, outOfRange, notAChoice, ArgumentError.TooMany(3), ArgumentError.UnclosedQuote(),
            ArgumentError.UnknownSubcommand(listOf("add")),
        ).forEach {
            assertEquals(0, it.stackTrace.size)
            assertNull(it.cause)
        }
    }

    @Test
    fun `every failed binding is a new instance`() {
        assertNotSame(short.typed("a").exceptionOrNull(), short.typed("a").exceptionOrNull())
    }

    @Test
    fun `the lists of names cannot be changed`() {
        listOf(listOf("add"), listOf("add", "remove")).forEach { names ->
            listOf(ArgumentError.NotAChoice(text, names).choices, ArgumentError.UnknownSubcommand(names).candidates)
                .forEach { assertFailsWith<UnsupportedOperationException> { (it as MutableList<String>).add("x") } }
        }
    }

    @Test
    fun `the lists of names are copies of what was given`() {
        val names = mutableListOf("add", "remove")
        val choice = ArgumentError.NotAChoice(text, names)
        val subcommand = ArgumentError.UnknownSubcommand(names)

        names.clear()

        assertEquals(listOf("add", "remove"), choice.choices)
        assertEquals(listOf("add", "remove"), subcommand.candidates)
    }
}
