# NodeSettings.kt (stage 3)

## What

What a definition can state about a command besides its name and options: long help, visibility and access on every node (`NodeSettings`), and the acknowledgement on a leaf alone (`LeafSettings`).

## Why

A group has no handler, so it has nothing to acknowledge. With two types, `acknowledgement(…)` on a group does not compile, instead of being accepted and silently ignored.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/NodeSettings.kt`
- **Integration:** `GroupScope` extends `NodeSettings` and `LeafScope` extends `LeafSettings` (this stage). It uses `Visibility`, `Acknowledgement` and `Access` (stage 1). A later class style uses the same two types.
- **Impact:** public. Stable Core to call, Experimental to implement. 10 lines of the ABI dump. No existing code changes.

## How

```kotlin
package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.BotToolsDsl
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.command.Acknowledgement
import com.spartanlabs.bottools.command.Visibility
import com.spartanlabs.bottools.command.access.Access
//endregion

@BotToolsDsl
@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface NodeSettings {

    public fun help(text: String)

    public fun visibility(visibility: Visibility)

    public fun access(access: Access)
}

@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface LeafSettings : NodeSettings {

    public fun acknowledgement(mode: Acknowledgement)
}
```

- The settings are calls, not properties: a call can be combined with an earlier one (`access`) and can be refused once the definition is built.
- Of `help`, `visibility` and `acknowledgement` stated twice, the last holds. `access` keeps the stricter of all.
- `@BotToolsDsl` on the root keeps a nested block from setting something on its group by accident.
