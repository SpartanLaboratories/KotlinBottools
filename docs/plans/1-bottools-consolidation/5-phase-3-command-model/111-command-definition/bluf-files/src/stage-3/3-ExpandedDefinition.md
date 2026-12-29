# ExpandedDefinition.kt (stage 3)

## What

The middle form between the declarations and the tree: every node with its path and resolved settings, but not yet judged.

## Why

The rules of stage 4 need the whole definition with its settings worked out, and it may be faulty. A tree cannot hold that: a tree exists only for a sound definition, and its leaf has exactly one handler.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/ExpandedDefinition.kt`
- **Integration:** made from `Expansion`'s results; read by `freeze`, and by the rules from stage 4. It uses `NodeFacts` and `LeafFunction`.
- **Impact:** internal. No ABI lines. No existing code changes.

## How

```kotlin
package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.Acknowledgement
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.option.OptionKey
import com.spartanlabs.bottools.id.PluginId
//endregion

internal class ExpandedDefinition(val contributions: List<ExpandedContribution>) {

    val commands: List<ExpandedNode> = contributions.flatMap { it.scope.nodes }

    val places: List<DefinitionPlace> =
        contributions.flatMap { listOf(it) + it.scope.nodes.flatMap(::withDescendants) }

    val groups: List<ExpandedGroup> = places.filterIsInstance<ExpandedGroup>()

    val leaves: List<ExpandedLeaf> = places.filterIsInstance<ExpandedLeaf>()

    private fun withDescendants(node: ExpandedNode): List<ExpandedNode> = when (node) {
        is ExpandedGroup -> listOf(node) + node.scope.nodes.flatMap(::withDescendants)
        is ExpandedLeaf -> listOf(node)
    }
}

internal sealed interface DefinitionPlace {
    val path: CommandPath?
    val plugin: PluginId
}

internal class ExpandedContribution(override val plugin: PluginId, val scope: ExpandedScope) : DefinitionPlace {
    override val path: CommandPath? get() = null
}

internal sealed interface ExpandedNode : DefinitionPlace {
    val facts: NodeFacts
    override val path: CommandPath get() = facts.path
    override val plugin: PluginId get() = facts.plugin
}

internal class ExpandedGroup(override val facts: NodeFacts, val scope: ExpandedScope) : ExpandedNode

internal class ExpandedLeaf(
    override val facts: NodeFacts,
    val options: List<OptionKey<*>>,
    val acknowledgement: Acknowledgement,
    val functions: List<LeafFunction>,
) : ExpandedNode

internal class ExpandedScope(val nodes: List<ExpandedNode>, val cut: String? = null)
```

- `places` lists everything a fault can be reported on, in the order of the definition: each contribution, then its nodes, each before its children.
- The classes compare by identity, so two nodes declared with one name stay two places.
- A contribution has no path: a fault on it belongs to no command.
- `cut` says why a scope's content was left out; `null` if it was not.
