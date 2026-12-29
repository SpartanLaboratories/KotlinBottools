# CommandContext.kt (stage 2)

## What

What a handler (the function a command runs) is given: one invocation, who made it, where, and the values of its options.

## Why

One command definition serves many invocations at once. If it kept the invoker or the channel in its own fields, two people using it together would read each other's data, and the old `Command` class did keep them there. So everything of one invocation travels in a separate value: a handler writes `this[city]` or `invoker` and always gets its own.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/context/CommandContext.kt`
- **Integration:** the receiver of every handler (stage 3). It uses `Invocation`, `InvocationLocation` and `CommandPath` (stage 1), the option keys, `UserId` and `PluginId`. The library's own implementation is later work; until then only the tests implement it.
- **Impact:** public. Stable Core to call, Experimental to implement. 11 lines of the ABI dump. No existing code changes.

## How

```kotlin
package com.spartanlabs.bottools.command.context

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.BotToolsDsl
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.Invocation
import com.spartanlabs.bottools.command.InvocationLocation
import com.spartanlabs.bottools.command.option.Option
import com.spartanlabs.bottools.command.option.OptionalOption
import com.spartanlabs.bottools.id.PluginId
import com.spartanlabs.bottools.id.UserId
//endregion

/**
 * What the handler of a command is given: one invocation, and the values of its options.
 *
 * A context is made for one invocation and is never shared with another. A handler runs only once every argument given
 * has been bound to its option, so an invocation with a faulty argument never reaches one.
 *
 * Calling its members needs no opt-in. Implementing it, or delegating to it with `by`, needs the opt-in of
 * [ExperimentalForInheritanceBotToolsApi], because later releases add members to it.
 */
@BotToolsDsl
@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface CommandContext {

    /** How the command was invoked. */
    public val invocation: Invocation

    /** The person who invoked the command. */
    public val invoker: UserId

    /** Where the command was invoked. */
    public val location: InvocationLocation

    /** The canonical path of the command, whatever words the person used. */
    public val path: CommandPath

    /** The words the person used to name the command: an alias where one was used, and else the same as [path]. */
    public val invokedAs: CommandPath

    /** The plugin that declared the command. It is the id the command stores its data under. */
    public val plugin: PluginId

    /**
     * The value of an option that always has one.
     *
     * @param T the type of the option's value.
     * @param option an option the command declares: the very key it was declared with.
     * @return what was given, or else what stands in for it.
     * @throws IllegalArgumentException if the command does not declare [option]. The message names the option.
     */
    public operator fun <T : Any> get(option: Option<T>): T

    /**
     * The value of an option that may be absent.
     *
     * @param T the type of the option's value.
     * @param option an option the command declares: the very key it was declared with.
     * @return what was given, or a failure holding
     *   [ArgumentError.Missing][com.spartanlabs.bottools.command.option.ArgumentError.Missing] if nothing was.
     * @throws IllegalArgumentException if the command does not declare [option]. The message names the option.
     */
    public fun <T : Any> optional(option: OptionalOption<T>): Result<T>
}
```

- `@SubclassOptInRequired` is the gate: implementing the interface needs an explicit opt-in, because later releases add members. Calling it needs none.
- `@BotToolsDsl` keeps the calls of the enclosing builder block out of a handler. An explicit `this@leaf.…` still reaches them.
- `path` is the command's own name; `invokedAs` is what the person typed, which differs where an alias was used.
- `plugin` is the plugin that declared the command.
- `get` returns the value of an `Option`, which always has one, so `this[option]` needs no null check. It throws `IllegalArgumentException` for an option the command does not declare.
- `optional` returns a `Result`, because an `OptionalOption` may be absent. The failure is then `ArgumentError.Missing`.
