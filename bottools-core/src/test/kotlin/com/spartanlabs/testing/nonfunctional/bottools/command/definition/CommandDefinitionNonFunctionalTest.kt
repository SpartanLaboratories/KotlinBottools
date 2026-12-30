package com.spartanlabs.testing.nonfunctional.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.Acknowledgement
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.Visibility
import com.spartanlabs.bottools.command.access.Access
import com.spartanlabs.bottools.command.context.CommandContext
import com.spartanlabs.bottools.command.context.GuildCommandContext
import com.spartanlabs.bottools.command.definition.CommandNode
import com.spartanlabs.bottools.command.definition.CommandPart
import com.spartanlabs.bottools.command.definition.CommandTree
import com.spartanlabs.bottools.command.definition.CommandTreeBuilder
import com.spartanlabs.bottools.command.definition.ContributionScope
import com.spartanlabs.bottools.command.definition.FunctionCommand
import com.spartanlabs.bottools.command.definition.GroupCommand
import com.spartanlabs.bottools.command.definition.GuildLeafCommand
import com.spartanlabs.bottools.command.definition.LeafCommand
import com.spartanlabs.bottools.command.definition.Seal
import com.spartanlabs.bottools.command.option.stringOption
import com.spartanlabs.testing.support.bottools.command.definition.APP
import com.spartanlabs.testing.support.bottools.command.definition.MUSIC
import com.spartanlabs.testing.support.bottools.command.definition.plainLeaf
import com.spartanlabs.testing.support.bottools.command.definition.treeOf
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.concurrent.Callable
import java.util.concurrent.CyclicBarrier
import java.util.concurrent.Executors
import java.util.concurrent.TimeUnit
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
//endregion

/**
 * Non-functional tests - what a command definition holds under threads: a built definition refuses a write from any
 * thread, and so does a command written as a class once a tree holds it; many threads started together read one tree
 * alike, and trees that they build together can hold one command; and of many that close one [Seal] together exactly
 * one finds it open. One thread at a time writes a definition, so no case has several write one builder or one command
 * that is still open.
 */
class CommandDefinitionNonFunctionalTest {

    @Test
    fun `a write after the build is refused from every other thread`() {
        lateinit var scope: ContributionScope
        val builder = CommandTreeBuilder()
        builder.contribute(APP) {
            scope = this
            plainLeaf("a")
        }
        val tree = builder.build().getOrThrow()
        val before = tree.reading()

        fromManyThreads {
            assertFailsWith<IllegalStateException> { scope.plainLeaf("b") }
            assertFailsWith<IllegalStateException> { builder.contribute(MUSIC) { plainLeaf("c") } }
            assertFailsWith<IllegalStateException> { builder.build() }
        }

        assertEquals(before, tree.reading())
    }

    @Test
    fun `a write to a command that a tree holds is refused from every other thread`() {
        val late = listOf(LateGroup(), LateLeaf(), LateGuildLeaf())
        val tree = treeOf { late.forEach { add(it) } }
        val before = tree.reading()

        fromManyThreads {
            late.forEach {
                assertFailsWith<IllegalStateException>("add of ${it.name}") { it.addMore() }
                assertFailsWith<IllegalStateException>("a setting of ${it.name}") { it.stateHelp() }
            }
        }

        assertEquals(before, tree.reading())
    }

    @Test
    fun `trees built by many threads can hold one command, and each has all of it`() {
        val films = listOf(CommandPath("films"), "d", APP, "About films", Visibility.PRIVATE, Access.Manager)
        val search = listOf(CommandPath("films", "search"), "d", APP, null, Visibility.PRIVATE, Access.Manager)
        val expected = listOf(films, search + TITLE + Acknowledgement.Immediate)

        // As with the seals below, one build is over before the next thread has woken. Over many commands they meet.
        repeat(ROUNDS) { round ->
            val shared = List(COMMANDS) { Films() }

            fromManyThreads { shared.map { command -> treeOf { add(command) }.facts() } }
                .forEach { trees -> assertEquals(List(COMMANDS) { expected }, trees, "round $round") }
        }
    }

    @Test
    fun `many threads read one tree and see the same nodes`() {
        val tree = treeOf {
            repeat(GROUPS) { group ->
                group("g$group", "d") {
                    leaf("l", "d") {
                        add(stringOption("o", "d"))
                        handler { }
                    }
                    plainLeaf("m")
                }
            }
        }
        val expected = tree.reading()

        fromManyThreads { List(ROUNDS) { tree.reading() } }
            .forEach { readings -> assertEquals(List(ROUNDS) { expected }, readings) }
    }

    @Test
    fun `of many threads that close one seal, exactly one finds it open`() {
        // One close is over before the next thread has woken. Over many seals the threads run side by side and meet.
        repeat(ROUNDS) { round ->
            val seals = List(SEALS) { Seal() }

            val foundOpen = fromManyThreads { seals.map { it.close() } }

            val timesOpen = seals.indices.map { seal -> foundOpen.count { it[seal] } }
            assertEquals(mapOf(1 to SEALS), timesOpen.groupingBy { it }.eachCount(), "times open, round $round")
        }
    }

    // Everything the tree gives out. Nodes and options compare by identity, so equal readings saw the very same ones.
    private fun CommandTree.reading(): List<Any?> =
        commands + nodes.toList() + nodes.values.filterIsInstance<CommandNode.Group>().flatMap { it.children } + facts()

    // What each node states, without the nodes themselves, so two trees of one definition give the same.
    private fun CommandTree.facts(): List<List<Any?>> = nodes.values.map { node ->
        listOf(node.path, node.description, node.plugin, node.help, node.visibility, node.access) + when (node) {
            is CommandNode.Group -> emptyList()
            is CommandNode.Leaf -> node.options + node.acknowledgement
        }
    }

    // What the work gives in each of the threads, which start it together. A failure in one of them is thrown here.
    private fun <T> fromManyThreads(work: () -> T): List<T> {
        val pool = Executors.newFixedThreadPool(THREADS)
        val start = CyclicBarrier(THREADS)
        return try {
            pool.invokeAll(
                List(THREADS) {
                    Callable {
                        start.await(PATIENCE_SECONDS, TimeUnit.SECONDS)
                        work()
                    }
                },
            ).map { it.get() }
        } finally {
            pool.shutdownNow()
        }
    }

    //region Fixtures
    private class Films : GroupCommand("films", "d") {
        init {
            settings.help("About films")
            settings.visibility(Visibility.PRIVATE)
            settings.access(Access.Manager)
            add(Search())
        }
    }

    private class Search : LeafCommand("search", "d") {
        init {
            add(TITLE)
            settings.acknowledgement(Acknowledgement.Immediate)
        }

        override suspend fun handle(context: CommandContext) = Unit
    }

    // A command that a test can write to after it was constructed.
    private interface Late : CommandPart {
        val name: String

        fun addMore()

        fun stateHelp()
    }

    private class LateGroup : GroupCommand("group", "d"), Late {
        init {
            add(FunctionCommand("a", "d") { })
        }

        override fun addMore() = add(FunctionCommand("b", "d") { })

        override fun stateHelp() = settings.help("late")
    }

    private class LateLeaf : LeafCommand("leaf", "d"), Late {
        override fun addMore() {
            add(TITLE)
        }

        override fun stateHelp() = settings.help("late")

        override suspend fun handle(context: CommandContext) = Unit
    }

    private class LateGuildLeaf : GuildLeafCommand("guild-leaf", "d"), Late {
        override fun addMore() {
            add(TITLE)
        }

        override fun stateHelp() = settings.help("late")

        override suspend fun handle(context: GuildCommandContext) = Unit
    }
    //endregion

    private companion object {
        val TITLE = stringOption("title", "d")

        const val THREADS = 8
        const val ROUNDS = 100
        const val GROUPS = 10
        const val SEALS = 10_000
        const val COMMANDS = 1_000
        const val PATIENCE_SECONDS = 30L
    }
}
