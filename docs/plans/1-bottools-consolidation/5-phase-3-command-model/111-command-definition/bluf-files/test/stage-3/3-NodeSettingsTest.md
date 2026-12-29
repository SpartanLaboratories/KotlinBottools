# NodeSettingsTest.kt (stage 3)

## What

Component tests for what holds at a node, from its own settings and from those above: nine cases.

## Why

A wrong inheritance would show a private reply to everyone, or open a command that its group restricts. Nothing else would notice.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/NodeSettingsTest.kt`
- **Integration:** tests `NodeSettings` and `LeafSettings` through the built tree. Run by `:bottools-core:componentTest` and by `check`.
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
import com.spartanlabs.bottools.command.definition.CommandNode
import com.spartanlabs.bottools.command.definition.CommandTree
import com.spartanlabs.bottools.command.definition.ContributionScope
import com.spartanlabs.bottools.command.definition.LeafSettings
import com.spartanlabs.bottools.command.definition.NodeSettings
import com.spartanlabs.bottools.command.definition.commandTree
import com.spartanlabs.testing.support.bottools.command.definition.APP
import com.spartanlabs.testing.support.bottools.command.definition.leafAt
import com.spartanlabs.testing.support.bottools.command.definition.plainLeaf
import com.spartanlabs.testing.support.bottools.command.definition.treeOf
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertNull
//endregion

/**
 * Component tests - [NodeSettings] and [LeafSettings]: what holds at a node, from its own statements and from those
 * above it.
 */
class NodeSettingsTest {

    @Test
    fun `a node that states nothing is public, open to everyone and without help`() {
        val bare: ContributionScope.() -> Unit = { group("a", "d") { plainLeaf("b") } }
        val byDefault = treeOf(bare)
        val manual = commandTree(Acknowledgement.Manual) { contribute(APP, bare) }.getOrThrow()

        (byDefault.nodes.values + manual.nodes.values).forEach { node ->
            assertEquals(Visibility.PUBLIC, node.visibility)
            assertEquals(Access.Everyone, node.access)
            assertNull(node.help)
        }
        assertEquals(Acknowledgement.Automatic(), byDefault.leafAt("a", "b").acknowledgement)
        assertEquals(Acknowledgement.Manual, manual.leafAt("a", "b").acknowledgement)
    }

    @Test
    fun `a leaf's visibility wins over its group's, and else the nearest group's holds`() {
        val tree = treeOf {
            group("a", "d") {
                visibility(Visibility.PRIVATE)
                plainLeaf("silent")
                leaf("own", "d") {
                    visibility(Visibility.PUBLIC)
                    handler { }
                }
                group("inner", "d") {
                    visibility(Visibility.PUBLIC)
                    plainLeaf("b")
                }
            }
        }

        assertEquals(Visibility.PRIVATE, tree.nodeAt("a", "silent").visibility)
        assertEquals(Visibility.PUBLIC, tree.nodeAt("a", "own").visibility)
        assertEquals(Visibility.PUBLIC, tree.nodeAt("a", "inner").visibility)
        assertEquals(Visibility.PUBLIC, tree.nodeAt("a", "inner", "b").visibility)
    }

    @Test
    fun `a visibility reaches a leaf through a group that states none`() {
        val tree = treeOf {
            group("a", "d") {
                visibility(Visibility.PRIVATE)
                group("b", "d") { plainLeaf("c") }
            }
        }

        assertEquals(Visibility.PRIVATE, tree.nodeAt("a", "b").visibility)
        assertEquals(Visibility.PRIVATE, tree.nodeAt("a", "b", "c").visibility)
    }

    @Test
    fun `access combines through two groups and is never opened below`() {
        val tree = treeOf {
            group("a", "d") {
                access(Access.Manager.locked())
                group("b", "d") {
                    access(Access.Everyone)
                    leaf("strict", "d") {
                        access(Access.Administrator)
                        handler { }
                    }
                    leaf("open", "d") {
                        access(Access.Everyone)
                        handler { }
                    }
                }
            }
        }

        assertEquals(Access.Manager.locked(), tree.nodeAt("a", "b").access)
        assertEquals(Access.Administrator.locked(), tree.nodeAt("a", "b", "strict").access)
        assertEquals(Access.Manager.locked(), tree.nodeAt("a", "b", "open").access)
    }

    @Test
    fun `help stays with its node`() {
        val tree = treeOf {
            group("a", "d") {
                help("of the group")
                leaf("b", "d") {
                    help("of the leaf")
                    handler { }
                }
                plainLeaf("c")
            }
        }

        assertEquals("of the group", tree.nodeAt("a").help)
        assertEquals("of the leaf", tree.nodeAt("a", "b").help)
        assertNull(tree.nodeAt("a", "c").help)
    }

    @Test
    fun `a leaf's acknowledgement wins over the tree's, which holds elsewhere`() {
        val tree = commandTree(Acknowledgement.Manual) {
            contribute(APP) {
                leaf("a", "d") {
                    acknowledgement(Acknowledgement.Immediate)
                    handler { }
                }
                plainLeaf("b")
            }
        }.getOrThrow()

        assertEquals(Acknowledgement.Immediate, tree.leafAt("a").acknowledgement)
        assertEquals(Acknowledgement.Manual, tree.leafAt("b").acknowledgement)
    }

    @Test
    fun `of help, visibility and acknowledgement the last statement holds`() {
        val leaf = treeOf {
            leaf("a", "d") {
                help("first")
                help("second")
                visibility(Visibility.PUBLIC)
                visibility(Visibility.PRIVATE)
                acknowledgement(Acknowledgement.Manual)
                acknowledgement(Acknowledgement.Immediate)
                handler { }
            }
        }.leafAt("a")

        assertEquals("second", leaf.help)
        assertEquals(Visibility.PRIVATE, leaf.visibility)
        assertEquals(Acknowledgement.Immediate, leaf.acknowledgement)
    }

    @Test
    fun `access stated twice is the stricter, locked if any is, in either order`() {
        val statements = listOf(Access.Administrator, Access.Manager.locked())

        listOf(statements, statements.reversed()).forEach { stated ->
            val leaf = treeOf {
                leaf("a", "d") {
                    stated.forEach { access(it) }
                    handler { }
                }
            }.leafAt("a")

            assertEquals(Access.Administrator.locked(), leaf.access, "$stated")
        }
    }

    @Test
    fun `what one branch states does not reach its sibling`() {
        val tree = treeOf {
            group("a", "d") {
                visibility(Visibility.PRIVATE)
                access(Access.Administrator)
                plainLeaf("b")
            }
            group("c", "d") { plainLeaf("b") }
        }

        listOf(tree.nodeAt("c"), tree.nodeAt("c", "b")).forEach { node ->
            assertEquals(Visibility.PUBLIC, node.visibility)
            assertEquals(Access.Everyone, node.access)
        }
    }

    private fun CommandTree.nodeAt(command: String, vararg below: String): CommandNode =
        nodes.getValue(CommandPath(command, *below))
}
```

- The defaults: public, open to everyone, no help, and the tree's acknowledgement.
- Visibility: the node's own, else the nearest group's.
- Access: combined through two groups and never loosened below; stated twice, the stricter holds in either order.
- Help stays with its node. A leaf's acknowledgement wins over the tree's.
- Of the other settings the last statement holds, and one branch does not affect its sibling.
- A visibility reaches a leaf through a group that states none.
