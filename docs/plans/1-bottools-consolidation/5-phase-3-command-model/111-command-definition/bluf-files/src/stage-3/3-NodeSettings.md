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

/**
 * What every command and every group can state about itself. Each setting may be left out.
 *
 * Calling its members needs no opt-in. Implementing it, or delegating to it with `by`, needs the opt-in of
 * [ExperimentalForInheritanceBotToolsApi], because later releases add members to it.
 */
@BotToolsDsl
@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface NodeSettings {

    /**
     * States the long help. Stated more than once, the last holds. It stays with its own command or group and does not
     * reach what is below. When nothing is stated, there is none.
     *
     * @param text the help.
     * @throws IllegalStateException if the definition has been built.
     */
    public fun help(text: String)

    /**
     * States who sees the replies. Stated more than once, the last holds.
     *
     * On a group it holds for everything below, down to where another is stated. When nothing is stated here or above,
     * it is [Visibility.PUBLIC].
     *
     * @param visibility who sees them.
     * @throws IllegalStateException if the definition has been built.
     */
    public fun visibility(visibility: Visibility)

    /**
     * States who may run the command, or on a group the commands below.
     *
     * It combines with every other access: those stated here before and those of the groups above. The strictest level
     * holds, and the result is locked if any of them is. So no later statement and nothing below opens what is closed.
     * When nothing is stated here or above, it is [Access.Everyone].
     *
     * @param access who may run it.
     * @throws IllegalStateException if the definition has been built.
     */
    public fun access(access: Access)
}

/**
 * What a command with a handler can state about itself: what every node can, and how it is acknowledged.
 *
 * Calling its members needs no opt-in. Implementing it, or delegating to it with `by`, needs the opt-in of
 * [ExperimentalForInheritanceBotToolsApi], because later releases add members to it.
 */
@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface LeafSettings : NodeSettings {

    /**
     * States how the command answers Discord's deadline. Stated more than once, the last holds. A command that states
     * nothing has the mode its tree was opened with.
     *
     * @param mode how it answers.
     * @throws IllegalStateException if the definition has been built.
     */
    public fun acknowledgement(mode: Acknowledgement)
}
```

- The settings are calls, not properties: a call can be combined with an earlier one (`access`) and can be refused once the definition is built.
- Of `help`, `visibility` and `acknowledgement` stated twice, the last holds. `access` keeps the stricter of all.
- `@BotToolsDsl` on the root keeps a nested block from setting something on its group by accident.
