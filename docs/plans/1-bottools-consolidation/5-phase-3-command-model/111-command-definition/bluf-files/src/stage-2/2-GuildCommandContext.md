# GuildCommandContext.kt (stage 2)

## What

The context of a command that runs in servers only. Its `location` is always a server's channel.

## Why

A command that works on a server, such as one that announces something there, would otherwise have to check or cast `location` in every handler. With this type, `location.guild` compiles directly, and only where the server is certain.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/context/GuildCommandContext.kt`
- **Integration:** extends `CommandContext` and narrows `location` to `InvocationLocation.Guild` (stage 1). `guildLeaf` hands it to its handler (stage 3).
- **Impact:** public. Stable Core to call, Experimental to implement. 5 lines of the ABI dump. No existing code changes.

## How

```kotlin
package com.spartanlabs.bottools.command.context

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.command.InvocationLocation
//endregion

/**
 * What the handler of a command that runs in servers alone is given: a [CommandContext] whose server is always there.
 *
 * Calling its members needs no opt-in. Implementing it, or delegating to it with `by`, needs the opt-in of
 * [ExperimentalForInheritanceBotToolsApi], because later releases add members to it.
 */
@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface GuildCommandContext : CommandContext {

    /** The server's channel the command was invoked in, with the server. */
    override val location: InvocationLocation.Guild
}
```

- `override val location` changes only the type, to the narrower one.
- The opt-in gate is written again, because a subtype of a gated interface has to repeat it.
- The builder marker is inherited and not repeated.
