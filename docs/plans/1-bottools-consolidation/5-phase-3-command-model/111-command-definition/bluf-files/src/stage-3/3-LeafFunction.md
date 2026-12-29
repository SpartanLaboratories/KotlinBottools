# LeafFunction.kt (stage 3)

## What

A command's handler, kept with the kind of context it needs: any place, or a server only.

## Why

A server-only handler may only be given a context that has a server. Storing the two kinds apart keeps that checked by the compiler after the definition is frozen, when the types of the builder are gone.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/LeafFunction.kt`
- **Integration:** created by `ScopeRecord`, held by `CommandNode.Leaf`. It uses `CommandContext` and `GuildCommandContext` (stage 2). A later dispatcher runs it.
- **Impact:** internal. No ABI lines. No existing code changes.

## How

```kotlin
package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.context.CommandContext
import com.spartanlabs.bottools.command.context.GuildCommandContext
//endregion

/** The handler of a command, with the type of the context it gets. */
internal sealed interface LeafFunction {

    /**
     * The handler of a command that runs in servers and in direct messages.
     *
     * @property handle the handler.
     */
    class AnyPlace(val handle: suspend CommandContext.() -> Unit) : LeafFunction

    /**
     * The handler of a command that runs in servers alone.
     *
     * @property handle the handler.
     */
    class ServerOnly(val handle: suspend GuildCommandContext.() -> Unit) : LeafFunction
}
```

- A `sealed interface`, so whoever runs a handler has to deal with both kinds.
- `handle` is a `suspend` function with the context as receiver.
