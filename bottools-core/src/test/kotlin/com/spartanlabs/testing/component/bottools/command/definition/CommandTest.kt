package com.spartanlabs.testing.component.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.context.CommandContext
import com.spartanlabs.bottools.command.context.GuildCommandContext
import com.spartanlabs.bottools.command.definition.Command
import com.spartanlabs.bottools.command.definition.CommandPart
import com.spartanlabs.bottools.command.definition.CommandScope
import com.spartanlabs.bottools.command.definition.CommandTreeBuilder
import com.spartanlabs.bottools.command.definition.FunctionCommand
import com.spartanlabs.bottools.command.definition.GroupCommand
import com.spartanlabs.bottools.command.definition.GuildLeafCommand
import com.spartanlabs.bottools.command.definition.LeafCommand
import com.spartanlabs.bottools.command.definition.commandTree
import com.spartanlabs.bottools.command.option.stringOption
import com.spartanlabs.testing.support.bottools.command.context.invokedWith
import com.spartanlabs.testing.support.bottools.command.definition.APP
import com.spartanlabs.testing.support.bottools.command.definition.MUSIC
import com.spartanlabs.testing.support.bottools.command.definition.faultsOf
import com.spartanlabs.testing.support.bottools.command.definition.leafAt
import com.spartanlabs.testing.support.bottools.command.definition.plainLeaf
import com.spartanlabs.testing.support.bottools.command.definition.treeOf
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertNotSame
import kotlinx.coroutines.test.runTest
//endregion

/**
 * Component tests - [Command]: where one instance can stand, how it mounts itself, and what it refuses once a tree holds
 * it.
 */
class CommandTest {

    //region Where one instance stands
    @Test
    fun `one instance under two groups has its own leaf at each, and one handler`() = runTest {
        val said = mutableListOf<String>()
        val echo = FunctionCommand("echo", "d") { said += "$path" }
        val tree = treeOf {
            group("a", "d") { add(echo) }
            group("b", "d") { add(echo) }
        }
        val leaves = listOf("a", "b").map { tree.leafAt(it, "echo") }

        leaves.forEach { it.invokedWith() }

        assertNotSame(leaves[0], leaves[1])
        assertEquals(listOf("a echo", "b echo"), said)
    }

    @Test
    fun `one instance in two trees, and from two plugins, is the same command in each`() {
        val music = LateGroup("music").apply { addCommand("play") }
        val both = commandTree {
            contribute(APP) { group("a", "d") { add(music) } }
            contribute(MUSIC) { add(music) }
        }.getOrThrow()

        assertEquals(
            listOf(CommandPath("a", "music", "play") to APP, CommandPath("music", "play") to MUSIC),
            listOf(both.leafAt("a", "music", "play"), both.leafAt("music", "play")).map { it.path to it.plugin },
        )
        assertEquals(CommandPath("music", "play"), treeOf { add(music) }.leafAt("music", "play").path)
    }
    //endregion

    //region How it mounts itself
    @Test
    fun `declare mounts it in place, in a block and in a part`() {
        val echo = FunctionCommand("echo", "d") { }
        val tree = treeOf {
            plainLeaf("a")
            with(echo) { declare() }
            group("b", "d") { add(CommandPart { with(echo) { declare() } }, FunctionCommand("c", "d") { }) }
        }

        assertEquals(listOf("a", "echo", "b", "b echo", "b c"), tree.nodes.keys.map { "$it" })
    }

    @Test
    fun `a scope that takes nothing more refuses it, and leaves it open`() {
        val late = LateLeaf("late")
        lateinit var block: CommandScope
        lateinit var part: CommandScope
        treeOf {
            block = this
            add(CommandPart { part = this })
        }

        listOf(block, part).forEach { scope ->
            assertFailsWith<IllegalStateException> { with(late) { scope.declare() } }
        }
        late.addOption("a")
        assertEquals(listOf("a"), treeOf { add(late) }.leafAt("late").options.map { it.name })
    }
    //endregion

    //region The freeze
    @Test
    fun `a leaf takes options and settings until a tree holds it, and none after`() {
        val late = LateLeaf("late")
        val builder = CommandTreeBuilder()
        builder.contribute(APP) { add(late) }

        late.addOption("a")
        late.stateHelp("early")
        val leaf = builder.build().getOrThrow().leafAt("late")

        assertFailsWith<IllegalStateException> { late.addOption("b") }
        assertFailsWith<IllegalStateException> { late.stateHelp("late") }
        assertEquals(listOf("a"), leaf.options.map { it.name })
        assertEquals("early", leaf.help)
    }

    @Test
    fun `a server-only leaf takes options and settings until a tree holds it, and none after`() {
        val late = LateGuildLeaf("late")
        val builder = CommandTreeBuilder()
        builder.contribute(APP) { add(late) }

        late.addOption("a")
        late.stateHelp("early")
        val leaf = builder.build().getOrThrow().leafAt("late")

        assertFailsWith<IllegalStateException> { late.addOption("b") }
        assertFailsWith<IllegalStateException> { late.stateHelp("late") }
        assertEquals(listOf("a"), leaf.options.map { it.name })
        assertEquals("early", leaf.help)
    }

    @Test
    fun `a group takes commands and settings until a tree holds it, and none after`() {
        val late = LateGroup("late")
        val builder = CommandTreeBuilder()
        builder.contribute(APP) { add(late) }

        late.addCommand("a")
        late.stateHelp("early")
        val tree = builder.build().getOrThrow()

        assertFailsWith<IllegalStateException> { late.addCommand("b") }
        assertFailsWith<IllegalStateException> { late.stateHelp("late") }
        assertEquals(listOf("late", "late a"), tree.nodes.keys.map { "$it" })
        assertEquals("early", tree.commands.single().help)
    }

    @Test
    fun `a refused definition closes its commands too`() {
        val late = LateLeaf("late")

        faultsOf { add(late, late) }

        assertFailsWith<IllegalStateException> { late.addOption("a") }
    }
    //endregion

    //region Fixtures
    // Each lets a test write to it after it was constructed.
    private class LateLeaf(name: String) : LeafCommand(name, "d") {

        fun addOption(name: String) {
            add(stringOption(name, "d"))
        }

        fun stateHelp(text: String) = settings.help(text)

        override suspend fun handle(context: CommandContext) = Unit
    }

    private class LateGuildLeaf(name: String) : GuildLeafCommand(name, "d") {

        fun addOption(name: String) {
            add(stringOption(name, "d"))
        }

        fun stateHelp(text: String) = settings.help(text)

        override suspend fun handle(context: GuildCommandContext) = Unit
    }

    private class LateGroup(name: String) : GroupCommand(name, "d") {

        fun addCommand(name: String) = add(FunctionCommand(name, "d") { })

        fun stateHelp(text: String) = settings.help(text)
    }
    //endregion
}
