# CommandTreeBuilderTest.kt (stage 3)

## What

Component tests for contributions and for what a built definition refuses: eight cases.

## Why

The promise is that a tree never changes and never silently lacks a declaration. Each way of writing too late has to throw.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandTreeBuilderTest.kt`
- **Integration:** tests `CommandTreeBuilder`, `commandTree` and, through them, `Seal`. Run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

```kotlin
package com.spartanlabs.testing.component.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.Acknowledgement
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.Visibility
import com.spartanlabs.bottools.command.access.Access
import com.spartanlabs.bottools.command.context.CommandContext
import com.spartanlabs.bottools.command.definition.CommandTree
import com.spartanlabs.bottools.command.definition.CommandTreeBuilder
import com.spartanlabs.bottools.command.definition.ContributionScope
import com.spartanlabs.bottools.command.definition.GroupScope
import com.spartanlabs.bottools.command.definition.LeafScope
import com.spartanlabs.bottools.command.definition.commandTree
import com.spartanlabs.bottools.command.option.stringOption
import com.spartanlabs.testing.support.bottools.command.context.invokedWith
import com.spartanlabs.testing.support.bottools.command.definition.APP
import com.spartanlabs.testing.support.bottools.command.definition.MUSIC
import com.spartanlabs.testing.support.bottools.command.definition.leafAt
import com.spartanlabs.testing.support.bottools.command.definition.plainLeaf
import com.spartanlabs.testing.support.bottools.command.definition.treeOf
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertNull
import kotlin.test.assertSame
import kotlin.test.assertTrue
import kotlinx.coroutines.test.runTest
//endregion

/** Component tests - [CommandTreeBuilder] and [commandTree]: contributions, and what a built definition refuses. */
class CommandTreeBuilderTest {

    private val boom = IllegalArgumentException("boom")

    //region Contributions
    @Test
    fun `the builder and commandTree give one tree`() {
        val commands: ContributionScope.() -> Unit = {
            group("a", "the group") { leaf("b", "the leaf") { handler { } } }
        }
        val built = CommandTreeBuilder(Acknowledgement.Manual).apply { contribute(APP, commands) }.build().getOrThrow()
        val opened = commandTree(Acknowledgement.Manual) { contribute(APP, commands) }.getOrThrow()

        listOf(built, opened).forEach { tree ->
            assertEquals(
                listOf(CommandPath("a") to "the group", CommandPath("a", "b") to "the leaf"),
                tree.nodes.values.map { it.path to it.description },
            )
            assertEquals(Acknowledgement.Manual, tree.leafAt("a", "b").acknowledgement)
        }
    }

    @Test
    fun `the commands of two plugins, and of one plugin twice, stand in the order contributed`() {
        val tree = commandTree {
            contribute(APP) { plainLeaf("c") }
            contribute(MUSIC) { plainLeaf("b") }
            contribute(APP) { plainLeaf("a") }
        }.getOrThrow()

        assertEquals(
            listOf(CommandPath("c") to APP, CommandPath("b") to MUSIC, CommandPath("a") to APP),
            tree.commands.map { it.path to it.plugin },
        )
    }

    @Test
    fun `a definition with no contribution is an empty tree`() {
        assertTrue(commandTree { }.getOrThrow().commands.isEmpty())
    }
    //endregion

    //region After the freeze
    @Test
    fun `a second build throws`() {
        val builder = CommandTreeBuilder()
        assertTrue(builder.build().isSuccess)

        assertFailsWith<IllegalStateException> { builder.build() }
    }

    @Test
    fun `every write after the freeze throws`() {
        lateinit var contribution: ContributionScope
        lateinit var group: GroupScope
        lateinit var leaf: LeafScope<CommandContext>
        val builder = CommandTreeBuilder()
        builder.contribute(APP) {
            contribution = this
            group("a", "d") {
                group = this
                leaf("b", "d") {
                    leaf = this
                    handler { }
                }
            }
        }
        val tree = builder.build().getOrThrow()
        val writes = mapOf<String, () -> Unit>(
            "contribute" to { builder.contribute(MUSIC) { } },
            "leaf" to { contribution.leaf("x", "d") { } },
            "guildLeaf" to { contribution.guildLeaf("x", "d") { } },
            "group" to { contribution.group("x", "d") { } },
            "a group's leaf" to { group.leaf("x", "d") { } },
            "a group's help" to { group.help("x") },
            "a group's visibility" to { group.visibility(Visibility.PRIVATE) },
            "a group's access" to { group.access(Access.Manager) },
            "a leaf's help" to { leaf.help("x") },
            "a leaf's visibility" to { leaf.visibility(Visibility.PRIVATE) },
            "a leaf's access" to { leaf.access(Access.Manager) },
            "acknowledgement" to { leaf.acknowledgement(Acknowledgement.Manual) },
            "add" to { leaf.add(stringOption("x", "d")) },
            "handler" to { leaf.handler { } },
        )

        writes.forEach { (name, write) -> assertFailsWith<IllegalStateException>(name) { write() } }

        assertEquals(listOf(CommandPath("a"), CommandPath("a", "b")), tree.nodes.keys.toList())
        tree.nodes.values.forEach { node ->
            assertNull(node.help)
            assertEquals(Visibility.PUBLIC, node.visibility)
            assertEquals(Access.Everyone, node.access)
        }
        assertEquals(Acknowledgement.Automatic(), tree.leafAt("a", "b").acknowledgement)
        assertTrue(tree.leafAt("a", "b").options.isEmpty())
    }

    @Test
    fun `a handler's labelled add after the freeze throws`() = runTest {
        val leaf = treeOf {
            leaf("a", "d") {
                handler { this@leaf.add(stringOption("b", "d")) }
            }
        }.leafAt("a")

        assertFailsWith<IllegalStateException> { leaf.invokedWith() }
        assertTrue(leaf.options.isEmpty())
    }
    //endregion

    //region A block that throws or builds
    @Test
    fun `a block that throws leaves nothing and its exception passes`() {
        val builder = CommandTreeBuilder()

        builder.contribute(APP) {
            plainLeaf("a")
            val fromGroup = assertFailsWith<IllegalArgumentException> {
                group("b", "d") {
                    plainLeaf("c")
                    explode()
                }
            }
            val fromLeaf = assertFailsWith<IllegalArgumentException> {
                leaf("d", "d") {
                    handler { }
                    explode()
                }
            }
            plainLeaf("e")

            assertSame(boom, fromGroup)
            assertSame(boom, fromLeaf)
        }
        val fromContribution = assertFailsWith<IllegalArgumentException> {
            builder.contribute(MUSIC) {
                plainLeaf("f")
                explode()
            }
        }

        assertSame(boom, fromContribution)
        assertEquals(listOf(CommandPath("a"), CommandPath("e")), builder.build().getOrThrow().nodes.keys.toList())
    }

    @Test
    fun `a definition built from inside a block refuses what that block declares`() {
        lateinit var tree: CommandTree
        val first = CommandTreeBuilder().apply { contribute(APP) { plainLeaf("a") } }

        assertFailsWith<IllegalStateException> {
            first.contribute(MUSIC) {
                plainLeaf("b")
                tree = first.build().getOrThrow()
            }
        }
        assertEquals(listOf(CommandPath("a")), tree.nodes.keys.toList())

        lateinit var scope: ContributionScope
        val second = CommandTreeBuilder()
        second.contribute(APP) {
            scope = this
            plainLeaf("a")
        }

        assertFailsWith<IllegalStateException> {
            scope.group("b", "d") {
                plainLeaf("c")
                tree = second.build().getOrThrow()
            }
        }
        assertEquals(listOf(CommandPath("a")), tree.nodes.keys.toList())
    }
    //endregion

    private fun explode(): Nothing = throw boom
}
```

- The builder and `commandTree` give the same result; several plugins keep their order; no contribution gives an empty tree.
- A second `build` throws.
- Every write after the freeze throws, on the builder and on kept scopes, and from a handler with `this@leaf.add(…)`.
- A block that throws leaves nothing behind and its exception passes through.
- A block that calls `build()` itself makes the call that took the block throw.
