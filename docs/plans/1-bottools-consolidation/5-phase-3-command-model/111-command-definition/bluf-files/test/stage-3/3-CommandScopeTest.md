# CommandScopeTest.kt (stage 3)

## What

Component tests (one group of classes in isolation) for what a declaration records: six cases.

## Why

These calls are what every command author uses. The cases show that names, order, plugin, options and handlers reach the tree as written.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandScopeTest.kt`
- **Integration:** tests `CommandScope` and `LeafScope` through the built tree, with the helpers of `Definitions.kt` and `TypedInvocation.kt`. Run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

```kotlin
package com.spartanlabs.testing.component.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.context.CommandContext
import com.spartanlabs.bottools.command.definition.CommandNode
import com.spartanlabs.bottools.command.definition.CommandScope
import com.spartanlabs.bottools.command.definition.CommandTreeBuilder
import com.spartanlabs.bottools.command.definition.LeafScope
import com.spartanlabs.bottools.command.option.OptionKey
import com.spartanlabs.bottools.command.option.integerOption
import com.spartanlabs.bottools.command.option.stringOption
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.testing.support.bottools.command.context.invokedWith
import com.spartanlabs.testing.support.bottools.command.definition.APP
import com.spartanlabs.testing.support.bottools.command.definition.leafAt
import com.spartanlabs.testing.support.bottools.command.definition.plainLeaf
import com.spartanlabs.testing.support.bottools.command.definition.treeOf
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertIs
import kotlin.test.assertTrue
import kotlinx.coroutines.test.runTest
//endregion

/** Component tests - [CommandScope] and [LeafScope]: what a declaration records, as the tree shows it. */
class CommandScopeTest {

    @Test
    fun `leaves and groups keep their names, descriptions and plugin, in the order declared`() {
        val tree = treeOf {
            leaf("a", "first") { handler { } }
            group("b", "second") {
                leaf("d", "third") { handler { } }
                leaf("c", "fourth") { handler { } }
            }
            leaf("e", "fifth") { handler { } }
        }
        val group = assertIs<CommandNode.Group>(tree.commands[1])

        assertEquals(
            listOf(CommandPath("a") to "first", CommandPath("b") to "second", CommandPath("e") to "fifth"),
            tree.commands.map { it.path to it.description },
        )
        assertEquals(
            listOf(CommandPath("b", "d") to "third", CommandPath("b", "c") to "fourth"),
            group.children.map { it.path to it.description },
        )
        assertEquals(List(5) { APP }, tree.nodes.values.map { it.plugin })
    }

    @Test
    fun `a node's path is the names from the top down`() {
        val tree = treeOf { group("a", "d") { group("b", "d") { plainLeaf("c") } } }

        assertEquals(
            listOf(CommandPath("a"), CommandPath("a", "b"), CommandPath("a", "b", "c")),
            tree.nodes.values.map { it.path },
        )
    }

    @Test
    fun `a leaf's options are in the order declared, and add returns its argument`() {
        val second = stringOption("b", "d")
        val first = integerOption("a", "d").optional()
        val returned = mutableListOf<OptionKey<*>>()

        val tree = treeOf {
            leaf("a", "d") {
                returned += add(second)
                returned += add(first)
                handler { }
            }
        }

        // Keys compare by identity, so equal lists hold the very same instances.
        assertEquals(listOf<OptionKey<*>>(second, first), returned)
        assertEquals(listOf<OptionKey<*>>(second, first), tree.leafAt("a").options)
    }

    @Test
    fun `a block runs once, at once`() {
        var groupRuns = 0
        var leafRuns = 0
        val builder = CommandTreeBuilder()

        builder.contribute(APP) {
            group("a", "d") {
                groupRuns++
                leaf("b", "d") {
                    leafRuns++
                    handler { }
                }
                assertEquals(1, leafRuns)
            }
            assertEquals(1, groupRuns)
        }
        assertTrue(builder.build().isSuccess)

        assertEquals(1 to 1, groupRuns to leafRuns)
    }

    @Test
    fun `both kinds of leaf run their handler, and only a guildLeaf is server-only`() = runTest {
        val ran = mutableListOf<CommandPath>()
        val servers = mutableListOf<GuildId>()
        val tree = treeOf {
            leaf("a", "d") { handler { ran += path } }
            guildLeaf("b", "d") {
                handler {
                    ran += path
                    servers += location.guild
                }
            }
        }

        tree.leafAt("a").invokedWith()
        tree.leafAt("b").invokedWith()

        assertEquals(listOf(CommandPath("a"), CommandPath("b")), ran)
        assertEquals(listOf(GuildId(1)), servers)
        assertFalse(tree.leafAt("a").isServerOnly)
        assertTrue(tree.leafAt("b").isServerOnly)
    }

    @Test
    fun `a helper on a leaf scope of the plain context serves a server-only leaf`() = runTest {
        val ran = mutableListOf<CommandPath>()
        val leaf = treeOf { guildLeaf("a", "d") { answering(ran) } }.leafAt("a")

        leaf.invokedWith()

        assertEquals(listOf(CommandPath("a")), ran)
        assertTrue(leaf.isServerOnly)
    }

    private fun LeafScope<CommandContext>.answering(ran: MutableList<CommandPath>) = handler { ran += path }
}
```

- Leaves and groups keep names, descriptions, plugin and order; a path is the names from the top down.
- Options keep their order and `add` returns the very option given.
- A block runs once, when it is declared and not again at `build`.
- Both kinds of leaf run their handler, and only `guildLeaf` is server-only.
- A helper written for the plain context also serves a server-only leaf.
