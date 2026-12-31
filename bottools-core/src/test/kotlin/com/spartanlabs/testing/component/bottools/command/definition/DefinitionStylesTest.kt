package com.spartanlabs.testing.component.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.Acknowledgement
import com.spartanlabs.bottools.command.Visibility
import com.spartanlabs.bottools.command.access.Access
import com.spartanlabs.bottools.command.context.CommandContext
import com.spartanlabs.bottools.command.context.GuildCommandContext
import com.spartanlabs.bottools.command.definition.CommandNode
import com.spartanlabs.bottools.command.definition.CommandPart
import com.spartanlabs.bottools.command.definition.CommandScope
import com.spartanlabs.bottools.command.definition.CommandTree
import com.spartanlabs.bottools.command.definition.FunctionCommand
import com.spartanlabs.bottools.command.definition.GroupCommand
import com.spartanlabs.bottools.command.definition.GuildLeafCommand
import com.spartanlabs.bottools.command.definition.LeafCommand
import com.spartanlabs.bottools.command.definition.LeafSettings
import com.spartanlabs.bottools.command.definition.NodeSettings
import com.spartanlabs.bottools.command.option.integerOption
import com.spartanlabs.bottools.command.option.stringOption
import com.spartanlabs.bottools.command.registration.toCommandData
import com.spartanlabs.testing.support.bottools.command.context.HERE
import com.spartanlabs.testing.support.bottools.command.context.invokedWith
import com.spartanlabs.testing.support.bottools.command.definition.leafAt
import com.spartanlabs.testing.support.bottools.command.definition.plainLeaf
import com.spartanlabs.testing.support.bottools.command.definition.treeOf
import com.spartanlabs.testing.support.bottools.command.option.INVOKER
import com.spartanlabs.testing.support.bottools.command.registration.sent
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertNotEquals
import kotlinx.coroutines.test.runTest
//endregion

/**
 * Component tests - the two styles of definition. Each test of a feature writes it with the builder and as a class,
 * and the nodes of both show the same and are registered alike. A feature that both styles can state has its test here.
 * Two more tests, written with the builder alone, hold the comparison itself.
 */
class DefinitionStylesTest {

    //region Commands with a handler
    @Test
    fun `a name and a description are the same in both styles`() = assertSameInBoth(
        built = { leaf("a", "What it does") { handler { } } },
        written = Leaf("a", "What it does"),
    )

    @Test
    fun `options stand in the same order in both styles`() = assertSameInBoth(
        built = {
            leaf("a", "d") {
                add(CITY)
                add(DAYS)
                handler { }
            }
        },
        written = object : Leaf() {
            init {
                add(CITY)
                add(DAYS)
            }
        },
    )

    @Test
    fun `a leaf has the same settings in both styles`() = assertSameInBoth(
        built = {
            leaf("a", "d") {
                stateLeafSettings()
                handler { }
            }
        },
        written = object : Leaf() {
            init {
                settings.stateLeafSettings()
            }
        },
    )

    @Test
    fun `a server-only command has the same option and settings in both styles`() = assertSameInBoth(
        built = {
            guildLeaf("a", "d") {
                stateLeafSettings()
                add(CITY)
                handler { }
            }
        },
        written = object : GuildLeafCommand("a", "d") {
            init {
                settings.stateLeafSettings()
                add(CITY)
            }

            override suspend fun handle(context: GuildCommandContext) = Unit
        },
    )

    @Test
    fun `a command made from one function is the same as its block`() = assertSameInBoth(
        built = {
            leaf("a", "d") {
                add(CITY)
                add(DAYS)
                handler { }
            }
        },
        written = FunctionCommand("a", "d", CITY, DAYS) { },
    )

    @Test
    fun `a handler does the same in both styles`() = runTest {
        val read = mutableListOf<String>()
        val tree = treeOf {
            leaf("block", "d") {
                val city = add(CITY)
                handler { read += "$invoker ${this[city]}" }
            }
            add(
                object : LeafCommand("class", "d") {
                    private val city = add(CITY)

                    override suspend fun handle(context: CommandContext) {
                        read += "${context.invoker} ${context[city]}"
                    }
                },
                FunctionCommand("function", "d", CITY) { read += "$invoker ${this[CITY]}" },
            )
        }

        tree.runEach()

        assertEquals(List(3) { "$INVOKER Rome" }, read)
    }

    @Test
    fun `the handler of a server-only command does the same in both styles`() = runTest {
        val read = mutableListOf<String>()
        val tree = treeOf {
            guildLeaf("block", "d") {
                val city = add(CITY)
                handler { read += "${location.guild} ${this[city]}" }
            }
            add(
                object : GuildLeafCommand("class", "d") {
                    private val city = add(CITY)

                    override suspend fun handle(context: GuildCommandContext) {
                        read += "${context.location.guild} ${context[city]}"
                    }
                },
            )
        }

        tree.runEach()

        assertEquals(List(2) { "${HERE.guild} Rome" }, read)
    }
    //endregion

    //region Groups
    @Test
    fun `a group has the same commands, groups and parts, in the same order, in both styles`() {
        val part = CommandPart {
            plainLeaf("e")
            plainLeaf("f")
        }

        assertSameInBoth(
            built = {
                group("a", "What is in it") {
                    plainLeaf("d")
                    group("b", "d") { plainLeaf("c") }
                    add(part)
                }
            },
            written = object : GroupCommand("a", "What is in it") {
                init {
                    add(Leaf("d"), object : GroupCommand("b", "d") { init { add(Leaf("c")) } })
                    add(part)
                }
            },
        )
    }

    @Test
    fun `the settings of a group, and what its commands take of them, are the same in both styles`() = assertSameInBoth(
        built = {
            group("a", "d") {
                stateNodeSettings()
                plainLeaf("b")
            }
        },
        written = object : GroupCommand("a", "d") {
            init {
                settings.stateNodeSettings()
                add(Leaf("b"))
            }
        },
    )
    //endregion

    @Test
    fun `the comparison sees every value of a node`() {
        val plain = shownBy { plainLeaf("a") }

        listOf<CommandScope.() -> Unit>(
            { plainLeaf("b") },
            { leaf("a", "other") { handler { } } },
            { leaf("a", "d") { help("long"); handler { } } },
            { leaf("a", "d") { visibility(Visibility.PRIVATE); handler { } } },
            { leaf("a", "d") { access(Access.Manager); handler { } } },
            { leaf("a", "d") { acknowledgement(Acknowledgement.Manual); handler { } } },
            { leaf("a", "d") { add(CITY); handler { } } },
            { guildLeaf("a", "d") { handler { } } },
        ).forEach { assertNotEquals(plain, shownBy(it)) }
        assertNotEquals(
            shownBy { group("a", "d") { plainLeaf("b"); plainLeaf("c") } },
            shownBy { group("a", "d") { plainLeaf("c"); plainLeaf("b") } },
        )
    }

    @Test
    fun `the comparison sees every part of a registration`() {
        val plain = registeredBy { plainLeaf("a") }

        listOf<CommandScope.() -> Unit>(
            { plainLeaf("b") },
            { leaf("a", "other") { handler { } } },
            { leaf("a", "d") { access(Access.Manager); handler { } } },
            { leaf("a", "d") { add(CITY); handler { } } },
            { guildLeaf("a", "d") { handler { } } },
        ).forEach { assertNotEquals(plain, registeredBy(it)) }
        assertNotEquals(
            registeredBy { group("a", "d") { plainLeaf("b"); plainLeaf("c") } },
            registeredBy { group("a", "d") { plainLeaf("c"); plainLeaf("b") } },
        )
    }

    //region Helpers
    private fun assertSameInBoth(built: CommandScope.() -> Unit, written: CommandPart) {
        assertEquals(shownBy(built), shownBy { add(written) })
        assertEquals(registeredBy(built), registeredBy { add(written) })
    }

    private fun shownBy(block: CommandScope.() -> Unit) = treeOf(block).commands.map { it.shown() }

    private fun registeredBy(block: CommandScope.() -> Unit) = treeOf(block).toCommandData().sent()

    private suspend fun CommandTree.runEach() =
        commands.forEach { leafAt("${it.path}").invokedWith("city" to "Rome") }

    // What a node shows: each public property by the name of its getter, whether the command runs in servers alone, and
    // the same for the nodes below. A getter with a `$` in its name is that of an internal member, and `getClass` is
    // no property.
    private fun CommandNode.shown(): Map<String, Any?> {
        val getters = javaClass.methods.filter { it.name.startsWith("get") && '$' !in it.name && it.name != "getClass" }
        val shown = getters.associate { it.name to it.invoke(this) }
        return when (this) {
            is CommandNode.Group -> shown + ("getChildren" to children.map { it.shown() })
            is CommandNode.Leaf -> shown + ("isServerOnly" to isServerOnly)
        }
    }

    private fun NodeSettings.stateNodeSettings() {
        help("What it is for, at length")
        visibility(Visibility.PRIVATE)
        access(Access.Manager.locked())
    }

    private fun LeafSettings.stateLeafSettings() {
        stateNodeSettings()
        acknowledgement(Acknowledgement.Immediate)
    }

    // The class form of the command that `plainLeaf` declares in a block.
    private open class Leaf(name: String = "a", description: String = "d") : LeafCommand(name, description) {
        override suspend fun handle(context: CommandContext) = Unit
    }

    private companion object {
        val CITY = stringOption("city", "Which city")
        val DAYS = integerOption("days", "How many days").optional()
    }
    //endregion
}
