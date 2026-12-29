# Freeze.kt (stage 3)

## What

Turns the recorded contributions into the tree.

## Why

This is the single step from the writable definition to the unchangeable one. Having one function for it gives the rules of stage 4 one place to stand, so no tree can be made around them.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Freeze.kt`
- **Integration:** called by `CommandTreeBuilder.build`; uses `Expansion`, `ExpandedDefinition` and the tree types. [Stage 4](../../../plan.md#511-stages) adds the rules.
- **Impact:** internal. No ABI lines. No existing code changes.

## How

```kotlin
package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.Acknowledgement
//endregion

/**
 * Lays a definition out and makes its tree.
 *
 * @param contributions what each plugin contributed, in order.
 * @param acknowledgement the mode of every command that states none.
 * @return the tree.
 */
internal fun freeze(
    contributions: List<ContributionDeclaration>,
    acknowledgement: Acknowledgement,
): Result<CommandTree> {
    val definition = ExpandedDefinition(contributions.map(Expansion(acknowledgement)::expanded))
    return Result.success(CommandTree(definition.commands.map { it.frozen() }))
}

private fun ExpandedNode.frozen(): CommandNode = when (this) {
    is ExpandedGroup -> CommandNode.Group(facts, scope.nodes.map { it.frozen() })
    is ExpandedLeaf -> CommandNode.Leaf(facts, options, acknowledgement, functions.single())
}
```

- It expands each contribution, then copies each expanded node into a `Group` or a `Leaf`.
- Nothing is refused yet. A leaf without exactly one handler makes `single()` throw, and other faults give a wrong tree.
- It already returns a `Result`, so the signature does not change in stage 4.
