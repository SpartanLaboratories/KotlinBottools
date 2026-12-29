# CommandTree.kt (stage 3)

## What

The finished, unchangeable set of commands, with a table that finds any node by its path.

## Why

Registration, dispatch and help, all built later, must read one thing that no one can still change. The table lets them find `movie search` without walking the tree.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandTree.kt`
- **Integration:** made by `freeze`; holds `CommandNode`s keyed by `CommandPath`.
- **Impact:** public, Stable Core, with an internal constructor and table. 5 lines of the ABI dump. No existing code changes.

## How

```kotlin
package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.CommandPath
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Collections
//endregion

/**
 * The commands of a bot as they were built: groups, and commands with a handler.
 *
 * It cannot change, and threads can share it freely. Equality is identity.
 *
 * @param commands the commands and groups at the top, in order.
 */
public class CommandTree internal constructor(commands: List<CommandNode>) {

    /** The commands and groups at the top, in the order they were declared in. The list cannot be changed. */
    public val commands: List<CommandNode> = Collections.unmodifiableList(commands.toList())

    /** Every command and group by its path, a group before its children. */
    internal val nodes: Map<CommandPath, CommandNode> =
        commands.flatMap { it.withDescendants() }.associateBy { it.path }

    /**
     * The number of commands and groups at the top.
     *
     * @return `CommandTree(commands=<n>)`.
     */
    override fun toString(): String = "CommandTree(commands=${commands.size})"
}

private fun CommandNode.withDescendants(): List<CommandNode> = when (this) {
    is CommandNode.Group -> listOf(this) + children.flatMap { it.withDescendants() }
    is CommandNode.Leaf -> listOf(this)
}
```

- `commands` is an unmodifiable copy, safe to share between threads.
- `nodes` lists every node, a parent before its children; `associateBy` keeps that order.
- Equality is identity: there is no `equals`.
