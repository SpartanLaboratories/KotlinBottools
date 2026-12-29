# CommandScope.kt (stage 3)

## What

A scope is the object a builder block writes into. `CommandScope` is any place where commands are declared (`leaf`, `guildLeaf`, `group`), and `GroupScope` and `ContributionScope` are the two such blocks.

## Why

These calls are the only way to declare a command. With one way in, the builder and the later class style cannot drift apart. A leaf is a command with a handler and a group holds commands: `group("movie", "Films") { leaf("search", "Finds a film") { handler { … } } }`.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandScope.kt`
- **Integration:** `ContributionScope` is what `contribute` hands its block; `GroupScope` is what `group` hands its block, and it also carries `NodeSettings` (both this stage). `leaf` and `guildLeaf` open a `LeafScope`. `add`, which mounts ready-made parts, comes in [stage 5](../../../plan.md#511-stages).
- **Impact:** public. Stable Core to call, Experimental to implement. 12 lines of the ABI dump in this stage. No existing code changes.

## How

```kotlin
package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.BotToolsDsl
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.command.context.CommandContext
import com.spartanlabs.bottools.command.context.GuildCommandContext
//endregion

@BotToolsDsl
@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface CommandScope {

    public fun leaf(name: String, description: String, block: LeafScope<CommandContext>.() -> Unit)

    public fun guildLeaf(name: String, description: String, block: LeafScope<GuildCommandContext>.() -> Unit)

    public fun group(name: String, description: String, block: GroupScope.() -> Unit)
}

@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface GroupScope : CommandScope, NodeSettings

@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface ContributionScope : CommandScope
```

- Each block is a lambda with the new scope as receiver, so the calls inside it read as a nested definition.
- `guildLeaf` differs from `leaf` only in the context its handler gets: a server is always there.
- `@BotToolsDsl` sits on `CommandScope`, and the two other interfaces inherit it. The opt-in gate has to be written on each.
- `ContributionScope` adds nothing yet. It is its own type so that a contribution can later declare more than commands.
