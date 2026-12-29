# LeafScope.kt (stage 3)

## What

The block of one command: it declares the command's options with `add` and gives its `handler`, on top of the leaf's settings.

## Why

A handler has to read the options it declared, with their types. `add` returns the option it is given, so the handler can use it: `val city = add(stringOption("city", "Which city")); handler { this[city] }`. `this[city]` is then a `String`.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/LeafScope.kt`
- **Integration:** what `CommandScope.leaf` and `guildLeaf` hand their block. It extends `LeafSettings` and uses `CommandContext` (stage 2) and `OptionKey`.
- **Impact:** public. Stable Core to call, Experimental to implement. 5 lines of the ABI dump. No existing code changes.

## How

```kotlin
package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.command.context.CommandContext
import com.spartanlabs.bottools.command.option.OptionKey
//endregion

@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface LeafScope<out C : CommandContext> : LeafSettings {

    public fun <O : OptionKey<*>> add(option: O): O

    public fun handler(block: suspend C.() -> Unit)
}
```

- The type parameter `O` keeps the option's own type, `Option` or `OptionalOption`, through `add`.
- `C` is the context the handler gets. `out C` lets a helper written for `LeafScope<CommandContext>` be used in a server-only leaf too.
- `handler` takes a `suspend` block, so it can call suspending functions. A leaf needs exactly one; that is checked from stage 4.
