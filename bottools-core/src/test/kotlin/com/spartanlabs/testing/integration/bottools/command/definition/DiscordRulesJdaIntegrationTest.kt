package com.spartanlabs.testing.integration.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.definition.ContributionScope
import com.spartanlabs.bottools.command.definition.nameProblems
import com.spartanlabs.bottools.command.option.Choice
import com.spartanlabs.bottools.command.option.channelOption
import com.spartanlabs.bottools.command.option.integerOption
import com.spartanlabs.bottools.command.option.numberOption
import com.spartanlabs.bottools.command.option.stringOption
import com.spartanlabs.bottools.command.registration.toCommandData
import com.spartanlabs.testing.support.bottools.command.definition.plainLeaf
import com.spartanlabs.testing.support.bottools.command.definition.treeOf
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.entities.channel.ChannelType
import net.dv8tion.jda.api.interactions.commands.build.Commands
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue
//endregion

/**
 * Integration tests - Discord's rules against the JDA on the classpath. JDA throws at the first thing it refuses, so
 * whatever the rules take has to pass it.
 */
class DiscordRulesJdaIntegrationTest {

    @Test
    fun `JDA takes every character that the rules take in a name`() {
        val taken = (Character.MIN_CODE_POINT..Character.MAX_CODE_POINT).asSequence()
            .map { Character.toString(it) }
            .filter { nameProblems("The name", it).isEmpty() }
            .onEach { assertEquals(it, Commands.slash(it, "d").name) }
            .count()

        // Without a floor, the case would also pass if the rules took hardly any character and JDA was asked of few.
        assertTrue(taken > 100_000, "$taken characters are taken")
    }

    @Test
    fun `JDA takes a definition that stands at every limit`() {
        val tree = treeOf {
            longTexts()
            fullGroup()
            widestBounds()
            fullChoices()
            // With the four above, 100 commands at the top.
            repeat(96) { plainLeaf("l$it") }
        }

        assertEquals(100, tree.commands.size)
        assertEquals(tree.commands.map { it.path.toString() }, tree.toCommandData().map { it.name })
    }

    private fun ContributionScope.longTexts() = leaf("𠮷".repeat(32), EMOJI) {
        repeat(25) { add(stringOption("$it".padEnd(32, 'o'), "d".repeat(100))) }
        handler { }
    }

    private fun ContributionScope.fullGroup() = group("group", "d") {
        repeat(24) { plainLeaf("l$it") }
        group("below", "d") { repeat(25) { plainLeaf("l$it") } }
    }

    private fun ContributionScope.widestBounds() = leaf("bounds", "d") {
        listOf(0..1, 0..6000, 6000..6000).forEachIndexed { index, length ->
            add(stringOption("text$index", "d", length = length))
        }
        add(integerOption("whole", "d", -MOST..MOST))
        add(numberOption("number", "d", -MOST.toDouble()..MOST.toDouble()))
        add(channelOption("channel", "d", ChannelType.entries.filter { it.isGuild }.toSet()))
        handler { }
    }

    private fun ContributionScope.fullChoices() = leaf("choices", "d") {
        val texts = List(23) { "$it".padEnd(100, 'x') } + EMOJI
        add(stringOption("text", "d", texts.map { Choice(it, it) } + Choice("Blank", " ")))
        add(integerOption("whole", "d", choices = listOf(Choice("Most", MOST), Choice("Least", -MOST))))
        handler { }
    }
}

// 100 characters of two UTF-16 units each.
private val EMOJI = "😀".repeat(100)

// 2^53 - 1, the largest number Discord takes.
private const val MOST = 9007199254740991L
