# Expansion.kt (stage 3)

## What

Walks the declarations from the top down and works out each node's path and settings.

## Why

What holds at a node depends on the groups above it: a leaf in a private group is private, and a group's access binds everything inside. Resolving this once, on the way down, means no later reader has to repeat it or can get it wrong.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Expansion.kt`
- **Integration:** called by `freeze`; reads the declarations and settings records and produces the `ExpandedDefinition` types. [Stage 5](../../../plan.md#511-stages) adds mounted parts.
- **Impact:** internal. No ABI lines. No existing code changes.

## How

```kotlin
package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.Acknowledgement
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.Visibility
import com.spartanlabs.bottools.id.PluginId
//endregion

/**
 * Lays a definition out and resolves the settings of each node from its own and those above it.
 *
 * @param acknowledgement the mode of every command that states none.
 */
internal class Expansion(private val acknowledgement: Acknowledgement) {

    /**
     * Lays out what one plugin contributed.
     *
     * @param contribution what was declared.
     * @return its nodes, with their settings as they hold.
     */
    fun expanded(contribution: ContributionDeclaration): ExpandedContribution =
        ExpandedContribution(contribution.plugin, expanded(contribution.commands, contribution.plugin, within = null))

    private fun expanded(scope: ScopeRecord, plugin: PluginId, within: NodeFacts?): ExpandedScope =
        ExpandedScope(scope.declarations.map { expanded(it, plugin, within) })

    private fun expanded(node: NodeDeclaration, plugin: PluginId, within: NodeFacts?): ExpandedNode {
        val facts = facts(node, plugin, within)
        return when (node) {
            is GroupDeclaration -> ExpandedGroup(facts, children(node, facts))
            is LeafDeclaration<*> -> ExpandedLeaf(
                facts,
                node.options.toList(),
                node.settings.acknowledgement ?: acknowledgement,
                node.functions.toList(),
            )
        }
    }

    private fun children(group: GroupDeclaration, facts: NodeFacts): ExpandedScope =
        if (facts.path.words.size < LEVELS) {
            expanded(group.children, facts.plugin, facts)
        } else {
            ExpandedScope(emptyList(), cut = GROUP_TOO_DEEP)
        }

    private fun facts(node: NodeDeclaration, plugin: PluginId, within: NodeFacts?) = NodeFacts(
        path = within?.path?.plus(node.name) ?: CommandPath(node.name),
        description = node.description,
        plugin = plugin,
        help = node.settings.help,
        visibility = node.settings.visibility ?: within?.visibility ?: Visibility.PUBLIC,
        access = within?.access?.combinedWith(node.settings.access) ?: node.settings.access,
    )
}

// Discord nests a command, a group and a subcommand, and nothing deeper.
private const val LEVELS = 3
private const val GROUP_TOO_DEEP = "The group is at the third level, where only a leaf can stand"
```

- The path is the group's path plus the node's name.
- Visibility is the node's own, else the group's, else `PUBLIC`.
- Access is the group's combined with the node's, so it only gets stricter on the way down.
- A leaf without its own acknowledgement takes the tree's.
- Discord allows three levels. A group at the third is marked as cut and its content is not looked at; stage 4 reports it.
