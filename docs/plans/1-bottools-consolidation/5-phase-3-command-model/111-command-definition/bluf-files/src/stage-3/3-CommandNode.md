# CommandNode.kt (stage 3)

## What

One entry of the tree: a `Group` with children, or a `Leaf` with options, an acknowledgement mode and a handler.

## Why

Everything after the definition asks what a command is and what holds for it. A node answers with the settings already resolved: a leaf under a private group says `PRIVATE` itself, so no reader has to look upwards.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandNode.kt`
- **Integration:** made by `freeze`, held by `CommandTree`. It uses `LeafFunction` (this stage), `CommandPath`, `Visibility`, `Access` and `Acknowledgement` (stage 1) and `OptionKey`.
- **Impact:** public, Stable Core, with internal constructors. 20 lines of the ABI dump. No existing code changes.

## How

```kotlin
package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.Acknowledgement
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.Visibility
import com.spartanlabs.bottools.command.access.Access
import com.spartanlabs.bottools.command.option.OptionKey
import com.spartanlabs.bottools.id.PluginId
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Collections
//endregion

/**
 * A command ([Leaf]) or a group of commands ([Group]) in a [CommandTree].
 *
 * Its settings are those that hold for it, with what the groups above it state taken in. It cannot change, and threads
 * can share it freely. Equality is identity.
 */
public sealed class CommandNode {

    /** What every node has. */
    internal abstract val facts: NodeFacts

    /** Where it stands: the names from the top down to its own. */
    public val path: CommandPath get() = facts.path

    /** What it is for, in short. */
    public val description: String get() = facts.description

    /** The plugin that declared it. */
    public val plugin: PluginId get() = facts.plugin

    /** Its own long help, or `null` where it states none. That of a group above it is not taken in. */
    public val help: String? get() = facts.help

    /** Who sees the replies: what it states, or else the nearest group above it that states one, or else everyone. */
    public val visibility: Visibility get() = facts.visibility

    /** Who may run it: what it states, combined with what every group above it states. */
    public val access: Access get() = facts.access

    /**
     * A group of commands.
     *
     * @property facts what every node has.
     * @param children the commands and groups in it, in order.
     */
    public class Group internal constructor(
        internal override val facts: NodeFacts,
        children: List<CommandNode>,
    ) : CommandNode() {

        /** The commands and groups in it, in the order they were declared in. The list cannot be changed. */
        public val children: List<CommandNode> = Collections.unmodifiableList(children.toList())

        /**
         * The group's path.
         *
         * @return `Group(<path>)`.
         */
        override fun toString(): String = "Group($path)"
    }

    /**
     * A command with a handler.
     *
     * @property facts what every node has.
     * @param options its options, in order.
     * @property acknowledgement how it answers Discord's deadline: what it states, or else the mode its tree was opened
     *   with.
     * @property function its handler.
     */
    public class Leaf internal constructor(
        internal override val facts: NodeFacts,
        options: List<OptionKey<*>>,
        public val acknowledgement: Acknowledgement,
        internal val function: LeafFunction,
    ) : CommandNode() {

        /** Its options, in the order they were declared in. The list cannot be changed. */
        public val options: List<OptionKey<*>> = Collections.unmodifiableList(options.toList())

        /** Whether it runs in servers alone. */
        internal val isServerOnly: Boolean get() = function is LeafFunction.ServerOnly

        /**
         * The command's path.
         *
         * @return `Leaf(<path>)`.
         */
        override fun toString(): String = "Leaf($path)"
    }
}

/**
 * What every node of a definition has, with its settings as they hold for it.
 *
 * @property path the names from the top down to its own.
 * @property description what it is for, in short.
 * @property plugin the plugin that declared it.
 * @property help its own long help, or `null` where it states none.
 * @property visibility who sees the replies.
 * @property access who may run it.
 */
internal class NodeFacts(
    val path: CommandPath,
    val description: String,
    val plugin: PluginId,
    val help: String?,
    val visibility: Visibility,
    val access: Access,
)
```

- `sealed class`: a `when` over the two kinds needs no `else`.
- `facts` holds what every node has. It is an internal abstract property and not a constructor parameter, which would put the internal `NodeFacts` into the ABI dump.
- `children` and `options` are unmodifiable copies.
- The handler (`function`) is internal: only the library runs it.
- Nothing on a node says how it was written.
