# CommandTreeTest.kt (stage 3)

## What

Component tests for the finished tree: four cases on its lists, path table, equality and texts.

## Why

Later work shares the tree between threads and looks commands up by path. It must not be changeable through a cast, and the table must hold every node.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandTreeTest.kt`
- **Integration:** tests `CommandTree` and `CommandNode`. Run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

```kotlin
package com.spartanlabs.testing.component.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.definition.CommandNode
import com.spartanlabs.bottools.command.definition.CommandTree
import com.spartanlabs.bottools.command.definition.ContributionScope
import com.spartanlabs.bottools.command.option.stringOption
import com.spartanlabs.testing.support.bottools.command.definition.leafAt
import com.spartanlabs.testing.support.bottools.command.definition.plainLeaf
import com.spartanlabs.testing.support.bottools.command.definition.treeOf
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertIs
import kotlin.test.assertNotEquals
//endregion

/** Component tests - [CommandTree] and [CommandNode]: lists, the path table, equality and texts. */
class CommandTreeTest {

    @Test
    fun `the lists of a tree cannot be changed`() {
        // A list of one element can be of another class than a longer one, so both sizes are tried.
        listOf(1, 2).forEach { size ->
            val tree = treeOf {
                repeat(size) { command ->
                    group("g$command", "d") {
                        repeat(size) { child ->
                            leaf("l$child", "d") {
                                repeat(size) { add(stringOption("o$it", "d")) }
                                handler { }
                            }
                        }
                    }
                }
            }
            val children = assertIs<CommandNode.Group>(tree.commands.first()).children

            listOf(tree.commands, children, tree.leafAt("g0", "l0").options).forEach { list ->
                assertEquals(size, list.size)
                // The cast to a list that can be written is on purpose: the write has to be refused.
                @Suppress("UNCHECKED_CAST")
                assertFailsWith<UnsupportedOperationException> { (list as MutableList<Any>).add(list.first()) }
            }
        }
    }

    @Test
    fun `the path table holds every node, a parent before its children`() {
        val nodes = treeOf {
            group("b", "d") {
                plainLeaf("z")
                plainLeaf("y")
            }
            group("a", "d") { plainLeaf("x") }
        }.nodes

        assertEquals(
            listOf(
                CommandPath("b"), CommandPath("b", "z"), CommandPath("b", "y"),
                CommandPath("a"), CommandPath("a", "x"),
            ),
            nodes.keys.toList(),
        )
        nodes.forEach { (path, node) -> assertEquals(path, node.path) }
    }

    @Test
    fun `a tree and each node are equal to themselves alone`() {
        val definition: ContributionScope.() -> Unit = { group("a", "d") { plainLeaf("b") } }
        val first = treeOf(definition)
        val second = treeOf(definition)

        assertEquals(first, first)
        assertNotEquals(first, second)
        first.nodes.forEach { (path, node) ->
            assertEquals(node, node)
            assertNotEquals(node, second.nodes.getValue(path))
        }
    }

    @Test
    fun `a tree and its nodes print what they are`() {
        val tree = treeOf {
            group("movie", "d") { plainLeaf("search") }
            plainLeaf("ping")
        }

        assertEquals("CommandTree(commands=2)", tree.toString())
        assertEquals("Group(movie)", tree.commands.first().toString())
        assertEquals("Leaf(movie search)", tree.leafAt("movie", "search").toString())
    }
}
```

- Adding to `commands`, `children` or `options` throws.
- The path table holds every node, each parent before its children.
- Trees and nodes are equal only to themselves.
- The texts are `CommandTree(commands=2)`, `Group(movie)` and `Leaf(movie search)`.
