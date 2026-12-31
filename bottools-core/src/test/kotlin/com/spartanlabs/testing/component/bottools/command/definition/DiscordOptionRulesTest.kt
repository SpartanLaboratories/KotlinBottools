package com.spartanlabs.testing.component.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.option.Choice
import com.spartanlabs.bottools.command.option.OptionKey
import com.spartanlabs.bottools.command.option.channelOption
import com.spartanlabs.bottools.command.option.integerOption
import com.spartanlabs.bottools.command.option.numberOption
import com.spartanlabs.bottools.command.option.orInvoker
import com.spartanlabs.bottools.command.option.stringOption
import com.spartanlabs.bottools.command.option.textOption
import com.spartanlabs.bottools.command.option.userOption
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.bottools.text.TextParser
import com.spartanlabs.testing.support.bottools.command.definition.faultsWith
import com.spartanlabs.testing.support.bottools.command.definition.leafAt
import com.spartanlabs.testing.support.bottools.command.definition.leafWith
import com.spartanlabs.testing.support.bottools.command.definition.treeOf
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.entities.channel.ChannelType
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
//endregion

/**
 * Component tests - what Discord asks of the options of a command: how many and in which order, their names and
 * descriptions, their bounds, and their choices.
 */
class DiscordOptionRulesTest {

    //region How many, and in which order
    @Test
    fun `a command takes up to 25 options`() {
        val options = Array(26) { stringOption("o$it", "d") }

        assertTaken(*options.copyOf(25).requireNoNulls())
        assertProblems(1, *options)
    }

    @Test
    fun `each required option after one that is not is reported`() {
        val first = stringOption("first", "d")
        val a = stringOption("a", "d")
        val b = stringOption("b", "d")
        val notRequired = listOf(
            stringOption("c", "d").optional(),
            stringOption("e", "d").default("m"),
            userOption("f", "d").orInvoker(),
        )

        assertTaken(first, a, b, *notRequired.toTypedArray())
        notRequired.forEach { assertProblems(2, first, it, a, b) }
    }
    //endregion

    //region Names and descriptions
    @Test
    fun `the name of an option is held to what the name of a command is`() {
        listOf("a", "a-b_c9", "地図", "a".repeat(32)).forEach { assertTaken(stringOption(it, "d")) }
        listOf("", "a".repeat(33), "City", "a b", " a", "½").forEach { assertProblems(1, stringOption(it, "d")) }
    }

    @Test
    fun `a description of up to 100 characters is taken, without the spaces around it`() {
        assertTaken(stringOption("a", "  ${"d".repeat(100)}  "))
        listOf("", " \t\n", "d".repeat(101)).forEach { assertProblems(1, stringOption("a", it)) }
    }
    //endregion

    //region Bounds
    @Test
    fun `a length is within 0 to 6000, ends above 0 and holds something`() {
        listOf(0..1, 1..1, 0..6000, 6000..6000).forEach { assertTaken(stringOption("a", "d", length = it)) }
        listOf(-1..5, 0..0, 1..6001, IntRange(3, 1)).forEach {
            assertProblems(1, stringOption("a", "d", length = it))
        }
    }

    @Test
    fun `a range of whole numbers is within what Discord takes, and holds something`() {
        listOf(-MOST..MOST, MOST..MOST).forEach { assertTaken(integerOption("a", "d", it)) }
        listOf(-MOST - 1..0L, 0L..MOST + 1, LongRange(5, 1)).forEach {
            assertProblems(1, integerOption("a", "d", it))
        }
        assertTaken(integerOption("a", "d", Int.MIN_VALUE..Int.MAX_VALUE))
        assertProblems(1, integerOption("a", "d", IntRange(5, 1)))
    }

    @Test
    fun `a range of numbers is finite, within what Discord takes, and holds something`() {
        val most = MOST.toDouble()

        listOf(-most..most, 0.5..0.5).forEach { assertTaken(numberOption("a", "d", it)) }
        listOf(-most..most + 1, 0.0..Double.POSITIVE_INFINITY, 0.0..Double.NaN, 2.0..0.5).forEach {
            assertProblems(1, numberOption("a", "d", it))
        }
    }

    @Test
    fun `a channel can be of the kinds that a server has`() {
        val (inServers, elsewhere) = ChannelType.entries.partition { it.isGuild }

        assertTaken(channelOption("a", "d", inServers.toSet()))
        elsewhere.forEach { assertProblems(1, channelOption("a", "d", setOf(ChannelType.TEXT, it))) }
    }
    //endregion

    //region Choices
    @Test
    fun `an option takes up to 25 choices`() {
        val choices = List(26) { Choice("n$it", "v$it") }

        assertTaken(stringOption("a", "d", choices.take(25)))
        assertProblems(1, stringOption("a", "d", choices))
    }

    @Test
    fun `the name of a choice of up to 100 characters is taken, without the spaces around it`() {
        assertTaken(stringOption("a", "d", listOf(Choice("  ${"n".repeat(100)}  ", "v"))))
        listOf("", " \t\n", "n".repeat(101)).forEach {
            assertProblems(1, stringOption("a", "d", listOf(Choice(it, "v"))))
        }
    }

    @Test
    fun `two choices of one name are reported, in any ASCII case and without the spaces around it`() {
        assertProblems(1, named("Red", "Red"))
        assertProblems(2, named("Red", "Blue", " Red ", "rED"))
        assertTaken(named("Ä", "ä"))
    }

    @Test
    fun `two choices of one value are taken`() {
        assertTaken(stringOption("a", "d", listOf(Choice("Red", "r"), Choice("Crimson", "r"))))
    }

    @Test
    fun `the text of a choice is measured as it is written`() {
        assertTaken(stringOption("a", "d", listOf(Choice("Blank", " "), Choice("Long", "v".repeat(100)))))
        assertProblems(1, stringOption("a", "d", listOf(Choice("Padded", " " + "v".repeat(100)))))
        // The option refuses an empty text too, which is the second problem.
        assertProblems(2, stringOption("a", "d", listOf(Choice("Empty", ""))))
    }

    @Test
    fun `the value of a choice that a parser reads is not measured, since Discord gets the name`() {
        val parser = TextParser { Result.success(it) }

        assertTaken(textOption("a", "d", parser, listOf(Choice("None", ""))))
        assertProblems(1, textOption("a", "d", parser, listOf(Choice("n".repeat(101), "v"))))
    }

    @Test
    fun `a choice outside the bounds of its option is reported`() {
        assertProblems(1, stringOption("a", "d", listOf(Choice("Three", "abc")), length = 1..2))
        assertProblems(1, integerOption("a", "d", 1L..9L, listOf(Choice("Ten", 10L))))
        assertProblems(1, integerOption("a", "d", choices = listOf(Choice("Most", MOST + 1))))
        assertProblems(1, numberOption("a", "d", choices = listOf(Choice("None", Double.NaN))))
        assertTaken(textOption("a", "d", TextCodecs.boolean, listOf(Choice("Yes", true), Choice("No", false))))
    }
    //endregion

    // A text option with a choice of each name, whose values differ.
    private fun named(vararg names: String) =
        stringOption("a", "d", names.mapIndexed { index, name -> Choice(name, "v$index") })

    private fun assertTaken(vararg options: OptionKey<*>) =
        assertEquals(options.toList(), treeOf { leafWith(*options) }.leafAt("leaf").options)

    private fun assertProblems(count: Int, vararg options: OptionKey<*>) =
        assertEquals(count, faultsWith(*options).size)
}

// 2^53 - 1, the largest number Discord takes.
private const val MOST = 9007199254740991L
