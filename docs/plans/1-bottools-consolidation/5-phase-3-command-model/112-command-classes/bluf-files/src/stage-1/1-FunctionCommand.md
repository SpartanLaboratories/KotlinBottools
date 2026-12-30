# FunctionCommand.kt (stage 1)

## What

A command made from one function, with its options as arguments.

## Why

A small command inside a group class should not need a class of its own. It can be one line that points at a member function.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/FunctionCommand.kt`
- **Integration:** extends `Command` over a `LeafDeclaration`; usually added in a `GroupCommand`.
- **Impact:** public, Stable Core. 3 lines of the ABI dump. Final, so it can gain another constructor later.

## How

```kotlin
package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.context.CommandContext
import com.spartanlabs.bottools.command.option.OptionKey
//endregion

/**
 * A command made from one function. It runs in servers and in direct messages.
 *
 * ```kotlin
 * class Stats(private val records: Records) : GroupCommand("stats", "The statistics of a player") {
 *
 *     private val player = stringOption("player", "The player's name")
 *
 *     init {
 *         add(FunctionCommand("show", "Shows them", player, handler = ::show))
 *     }
 *
 *     private suspend fun show(context: CommandContext) {
 *         println(records.of(context[player]))
 *     }
 * }
 * ```
 *
 * Nothing is checked before the definition is built, so a fault of the definition, such as an option declared twice,
 * throws nothing while the class is constructed. Building the tree reports it in a [CommandDefinitionFailure].
 *
 * One instance handles every invocation, and several can run at once. So what belongs to one invocation stays in its
 * context and in local variables, and never in a property or in a variable that the handler captures.
 *
 * A command with settings of its own is a [LeafCommand], or a [CommandScope.leaf].
 *
 * @param name the last word of the command's path.
 * @param description what the command is for, in short.
 * @param options its options, in order. One key can serve several commands.
 * @param handler what the command does: a lambda, or a reference to a function that takes a [CommandContext]. It runs
 *   for each invocation, with the invocation's own context. What it throws, a cancellation included, passes unchanged
 *   to what runs the command.
 */
public class FunctionCommand(
    name: String,
    description: String,
    vararg options: OptionKey<*>,
    handler: suspend CommandContext.() -> Unit,
) : Command(name, description) {

    private val leaf = LeafDeclaration<CommandContext>(name, description, seal, LeafFunction::AnyPlace)

    init {
        options.forEach { leaf.add(it) }
        leaf.handler(handler)
    }

    internal override val declaration: NodeDeclaration get() = leaf
}
```

- The handler is a lambda, or a reference by name: `handler = ::show`. It fits a function with the context as its parameter or as its receiver.
- The key is held outside the command, since the handler reads its value by it.
- It has no settings and no server-only form. A command that needs either uses a leaf class or the builder.
