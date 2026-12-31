package com.spartanlabs.testing.component.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.definition.CommandScope
import com.spartanlabs.bottools.command.definition.CommandViolation
import com.spartanlabs.bottools.command.definition.commandTree
import com.spartanlabs.bottools.command.option.Choice
import com.spartanlabs.bottools.command.option.integerOption
import com.spartanlabs.bottools.command.option.numberOption
import com.spartanlabs.bottools.command.option.stringOption
import com.spartanlabs.bottools.command.option.textOption
import com.spartanlabs.bottools.text.TextParser
import com.spartanlabs.testing.support.bottools.command.definition.APP
import com.spartanlabs.testing.support.bottools.command.definition.MUSIC
import com.spartanlabs.testing.support.bottools.command.definition.faultsOf
import com.spartanlabs.testing.support.bottools.command.definition.plainLeaf
import com.spartanlabs.testing.support.bottools.command.definition.treeOf
import com.spartanlabs.testing.support.bottools.command.definition.violations
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
//endregion

/**
 * Component tests - what Discord asks of the commands and groups of a definition: their names, their descriptions, how
 * many can stand at one place, and how long a command can be with everything in it.
 */
class DiscordRulesTest {

    //region Names
    @Test
    fun `a name of up to 32 letters, digits, hyphens and underscores in lower case is taken`() {
        // The last name is 32 characters of two UTF-16 units each.
        val names = listOf("a", "a-b_c9", "привет", "地図", "नमस्ते", "สวัสดี", "a".repeat(32), "𠮷".repeat(32))

        val tree = treeOf { names.forEach { plainLeaf(it) } }

        assertEquals(names, tree.commands.map { it.path.toString() })
    }

    @Test
    fun `any other name is reported, and never changed`() {
        val names = listOf("", "a".repeat(33), "Ping", "Ä", "a b", "a.b", "½", "a\u200Db", " a")

        assertEquals(names, faultsOf { names.forEach { plainLeaf(it) } }.paths())
    }

    @Test
    fun `a name is held to the same at every level`() {
        val faults = faultsOf { group("A", "d") { group("B", "d") { plainLeaf("C") } } }

        assertEquals(listOf("A", "A B", "A B C"), faults.paths())
    }
    //endregion

    //region Descriptions
    @Test
    fun `a description of up to 100 characters is taken, without the spaces around it`() {
        val longest = "d".repeat(100)

        val nodes = treeOf {
            group("a", " \n$longest\n ") { leaf("b", "\n  $longest  \n") { handler { } } }
        }.nodes

        assertEquals(List(2) { longest }, nodes.values.map { it.description })
    }

    @Test
    fun `an empty, a blank and a longer description are reported`() {
        val faults = faultsOf {
            leaf("a", "") { handler { } }
            leaf("b", "  \t\n") { handler { } }
            group("c", "d".repeat(101)) { plainLeaf("x") }
        }

        assertEquals(listOf("a", "b", "c"), faults.paths())
    }
    //endregion

    //region How many, and how long
    @Test
    fun `each command or group past the hundredth is reported, whichever plugin declared it`() {
        val faults = commandTree {
            contribute(APP) { repeat(99) { plainLeaf("l$it") } }
            contribute(MUSIC) { listOf("x", "y", "z").forEach { group(it, "d") { plainLeaf("a") } } }
        }.violations()

        assertEquals(listOf("y", "z"), faults.paths())
        assertEquals(100, treeOf { repeat(100) { plainLeaf("l$it") } }.commands.size)
    }

    @Test
    fun `a group with more than 25 commands and groups is reported`() {
        val faults = faultsOf {
            group("a", "d") {
                repeat(24) { plainLeaf("l$it") }
                group("b", "d") { repeat(26) { plainLeaf("l$it") } }
                group("c", "d") { repeat(25) { plainLeaf("l$it") } }
            }
        }
        val taken = treeOf { group("a", "d") { repeat(25) { plainLeaf("l$it") } } }

        assertEquals(listOf("a", "a b"), faults.paths())
        assertEquals(26, taken.nodes.size)
    }

    @Test
    fun `a command with more than 8000 characters in it is reported`() {
        // The group's name, then in each leaf 3 characters of its own, 202 of the text option and 111 of the other.
        val rest = 1 + 25 * (3 + 202 + 111)

        assertEquals(26, treeOf { longGroup("d".repeat(8000 - rest)) }.nodes.size)
        assertEquals(listOf("a"), faultsOf { longGroup("d".repeat(8001 - rest)) }.paths())
    }

    @Test
    fun `a choice that a parser reads counts with its name as its text, and one of a number with its digits`() {
        // The leaf's name, then two parsed options, whose 39 choices count 100 characters for the name and 100 for the
        // text, and a number option, whose one choice counts 100 and the 3 of 0.5. Each option's own name and
        // description count 2.
        val rest = 1 + (2 + 25 * 200) + (2 + 14 * 200) + (2 + 100 + 3)

        assertEquals(1, treeOf { longLeaf("d".repeat(8000 - rest)) }.nodes.size)
        assertEquals(listOf("a"), faultsOf { longLeaf("d".repeat(8001 - rest)) }.paths())
    }
    //endregion

    // The group a of 25 leaves, each with a text of one choice and a whole number of one choice.
    private fun CommandScope.longGroup(description: String) = group("a", description) {
        val text = "x".repeat(100)
        (10..34).forEach { name ->
            leaf("$name", "d") {
                add(stringOption("t", "d", listOf(Choice(text, text))))
                add(integerOption("w", "d", choices = listOf(Choice(text, 123456789L))))
                handler { }
            }
        }
    }

    // The leaf a of two parsed options, whose choices have names of 100 characters and values of one or two, and of a
    // number option.
    private fun CommandScope.longLeaf(description: String) = leaf("a", description) {
        val parser = TextParser { Result.success(it) }
        val choices = List(25) { Choice("$it".padEnd(100, 'x'), "$it") }
        add(textOption("p", "d", parser, choices))
        add(textOption("q", "d", parser, choices.take(14)))
        add(numberOption("n", "d", choices = listOf(Choice("x".repeat(100), 0.5))))
        handler { }
    }

    private fun List<CommandViolation>.paths(): List<String> = map { it.path.toString() }
}
