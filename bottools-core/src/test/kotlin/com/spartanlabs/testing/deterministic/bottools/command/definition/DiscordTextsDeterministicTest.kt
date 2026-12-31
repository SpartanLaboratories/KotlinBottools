package com.spartanlabs.testing.deterministic.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.definition.CommandViolation
import com.spartanlabs.bottools.command.option.Choice
import com.spartanlabs.bottools.command.option.channelOption
import com.spartanlabs.bottools.command.option.integerOption
import com.spartanlabs.bottools.command.option.numberOption
import com.spartanlabs.bottools.command.option.stringOption
import com.spartanlabs.testing.support.bottools.command.definition.faultsOf
import com.spartanlabs.testing.support.bottools.command.definition.faultsWith
import com.spartanlabs.testing.support.bottools.command.definition.plainLeaf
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
 * Deterministic tests - the exact message of everything in a definition that Discord would refuse, and their order.
 */
class DiscordTextsDeterministicTest {

    //region Commands and groups
    @Test
    fun `at one command, what Discord asks is reported after what the command model asks`() = assertMessages(
        faultsOf { leaf("A", "") { } },
        "The command has no handler",
        "The name has to be in lower case",
        "The description is 0 characters long: it has to be 1 to 100",
    )

    @Test
    fun `a name is reported for its length, its characters and its case, in this order`() = assertMessages(
        faultsOf { plainLeaf("A".repeat(32) + "!") },
        "The name is 33 characters long: it has to be 1 to 32",
        "The name can hold only letters, digits, - and _",
        "The name has to be in lower case",
    )

    @Test
    fun `a blank description is reported as empty, with the bounds`() = assertMessages(
        faultsOf { leaf("a", " ") { handler { } } },
        "The description is 0 characters long: it has to be 1 to 100",
    )

    @Test
    fun `an emoji is one character of a length`() = assertMessages(
        faultsOf { leaf("a", "😀".repeat(101)) { handler { } } },
        "The description is 101 characters long: it has to be 1 to 100",
    )

    @Test
    fun `a command too many is reported with its number and how many can stand there`() = assertMessages(
        faultsOf { repeat(101) { plainLeaf("l$it") } },
        "It is number 101 at the top level, where at most 100 can stand",
    )

    @Test
    fun `a crowded group is reported with how many it holds and can hold`() = assertMessages(
        faultsOf { group("a", "d") { repeat(26) { plainLeaf("l$it") } } },
        "The group holds 26 commands and groups: it can hold at most 25",
    )

    @Test
    fun `a command that is too long is reported with its length and the bound`() {
        val choices = List(25) { "$it".padEnd(100, 'x') }.map { Choice(it, it) }

        // 5 for the leaf's own name and description, then for each option 2 for its own and 25 choices of 200.
        assertMessages(
            faultsWith(stringOption("a", "d", choices), stringOption("b", "d", choices)),
            "It is 10009 characters long with everything in it: it can be at most 8000",
        )
    }
    //endregion

    //region Options
    @Test
    fun `a command with too many options is reported with how many it has and can have`() = assertMessages(
        faultsWith(*Array(26) { stringOption("o$it", "d") }),
        "The command has 26 options: it can have at most 25",
    )

    @Test
    fun `a required option that stands too late is named and told where it has to stand`() = assertMessages(
        faultsWith(stringOption("a", "d").optional(), stringOption("b", "d")),
        "The option b is required, so it has to stand before every option that is not",
    )

    @Test
    fun `the problems of an option name it, in this order, before those of the next`() {
        val refused = List(26) {
            "The value of choice ${it + 1} of the option A is one that the option would refuse itself"
        }

        assertMessages(
            faultsWith(
                integerOption("A", "", LongRange(5, 1), List(26) { Choice("n$it", it.toLong()) }),
                stringOption("B", "d"),
            ),
            "The name of the option A has to be in lower case",
            "The description of the option A is 0 characters long: it has to be 1 to 100",
            "The range of the option A is 5 to 1: it holds nothing",
            "The option A has 26 choices: it can have at most 25",
            *refused.toTypedArray(),
            "The name of the option B has to be in lower case",
        )
    }

    @Test
    fun `the length of an option is reported with the bounds`() = assertMessages(
        faultsWith(stringOption("a", "d", length = IntRange(3, 1)), stringOption("b", "d", length = 0..6001)),
        "The length of the option a is 3 to 1: it holds nothing",
        "The length of the option b is 0 to 6001: it has to start at 0 or more and end at 1 to 6000",
    )

    @Test
    fun `the range of an option is reported with the bounds`() = assertMessages(
        faultsWith(
            integerOption("a", "d", 0L..9007199254740992L),
            numberOption("b", "d", 0.0..Double.POSITIVE_INFINITY),
            numberOption("c", "d", 0.0..Double.NaN),
        ),
        "The range of the option a is 0 to 9007199254740992: " +
            "it has to be within -9007199254740991 to 9007199254740991",
        "The range of the option b is 0.0 to Infinity: it has to be within -9007199254740991 to 9007199254740991",
        "The range of the option c is 0.0 to NaN: it holds nothing",
    )

    @Test
    fun `the kinds of channel that no server has are named`() = assertMessages(
        faultsWith(channelOption("a", "d", setOf(ChannelType.GROUP, ChannelType.TEXT, ChannelType.PRIVATE))),
        "The kinds of channel of the option a include GROUP, PRIVATE, which no server has",
    )

    @Test
    fun `the problems of a choice give its number, in this order, and never its value`() {
        val choices = listOf(Choice("Red", "r"), Choice(" RED", "v".repeat(101)), Choice(" ", "b"))

        assertMessages(
            faultsWith(stringOption("a", "d", choices, length = 1..9)),
            "The name of choice 2 of the option a is that of choice 1, ignoring case",
            "The value of choice 2 of the option a is 101 characters long: it has to be 1 to 100",
            "The value of choice 2 of the option a is one that the option would refuse itself",
            "The name of choice 3 of the option a is 0 characters long: it has to be 1 to 100",
        )
    }
    //endregion

    private fun assertMessages(faults: List<CommandViolation>, vararg messages: String) =
        assertEquals(messages.toList(), faults.map { it.message })
}
