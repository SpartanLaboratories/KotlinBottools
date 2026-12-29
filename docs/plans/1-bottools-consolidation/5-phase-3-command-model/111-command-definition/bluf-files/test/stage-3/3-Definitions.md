# Definitions.kt (stage 3)

## What

Shared helpers for the definition tests: two plugin ids, building a tree, finding a leaf and declaring a plain one.

## Why

Most tests need a tree from one contribution. Without helpers each would repeat the builder and hide what it really tests.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/command/definition/Definitions.kt`
- **Integration:** used by the definition tests from this stage on. It uses the public builder and the internal path table. [Stage 4](../../../plan.md#511-stages) adds two helpers for faults.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

```kotlin
package com.spartanlabs.testing.support.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.definition.CommandNode
import com.spartanlabs.bottools.command.definition.CommandScope
import com.spartanlabs.bottools.command.definition.CommandTree
import com.spartanlabs.bottools.command.definition.ContributionScope
import com.spartanlabs.bottools.command.definition.commandTree
import com.spartanlabs.bottools.id.PluginId
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertIs
//endregion

/** The plugin that stands for the application in the tests. */
internal val APP: PluginId = PluginId("mybot")

/** A second plugin. */
internal val MUSIC: PluginId = PluginId("music")

/**
 * The tree of one contribution for [APP]. The test fails if the definition is refused.
 *
 * @param block declares the commands.
 * @return the tree.
 */
internal fun treeOf(block: ContributionScope.() -> Unit): CommandTree =
    commandTree { contribute(APP, block) }.getOrThrow()

/**
 * The leaf at the path of these words. The test fails if no leaf stands there.
 *
 * @receiver the tree to look in.
 * @param command the name at the top.
 * @param below the names below it, from the top down. None for a leaf at the top.
 * @return the leaf.
 */
internal fun CommandTree.leafAt(command: String, vararg below: String): CommandNode.Leaf =
    assertIs<CommandNode.Leaf>(nodes[CommandPath(command, *below)])

/**
 * Declares a leaf that holds a handler and nothing else.
 *
 * @receiver the scope the leaf is declared in.
 * @param name the leaf's name.
 */
internal fun CommandScope.plainLeaf(name: String): Unit = leaf(name, "d") { handler { } }
```

- `APP` and `MUSIC` stand for two plugins.
- `treeOf` builds one contribution and unwraps the result, so a test that expects a tree fails loudly.
- `leafAt` finds a leaf by its words and fails if it is not a leaf.
- `plainLeaf` declares a leaf where only its name matters.
