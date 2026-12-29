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

public sealed class CommandNode {

    internal abstract val facts: NodeFacts

    public val path: CommandPath get() = facts.path

    public val description: String get() = facts.description

    public val plugin: PluginId get() = facts.plugin

    public val help: String? get() = facts.help

    public val visibility: Visibility get() = facts.visibility

    public val access: Access get() = facts.access

    public class Group internal constructor(
        internal override val facts: NodeFacts,
        children: List<CommandNode>,
    ) : CommandNode() {

        public val children: List<CommandNode> = Collections.unmodifiableList(children.toList())

        override fun toString(): String = "Group($path)"
    }

    public class Leaf internal constructor(
        internal override val facts: NodeFacts,
        options: List<OptionKey<*>>,
        public val acknowledgement: Acknowledgement,
        internal val function: LeafFunction,
    ) : CommandNode() {

        public val options: List<OptionKey<*>> = Collections.unmodifiableList(options.toList())

        internal val isServerOnly: Boolean get() = function is LeafFunction.ServerOnly

        override fun toString(): String = "Leaf($path)"
    }
}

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
