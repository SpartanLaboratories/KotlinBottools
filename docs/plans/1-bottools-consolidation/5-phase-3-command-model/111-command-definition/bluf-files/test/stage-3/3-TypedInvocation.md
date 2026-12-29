# TypedInvocation.kt (stage 3)

## What

A hand-written context for tests, and `invokedWith`, which runs a leaf's handler with it.

## Why

The library has no context implementation yet, and a handler cannot be tested without one. With this, a test types the option values and runs the real handler: `leaf.invokedWith("title" to "Alien")`.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/command/context/TypedInvocation.kt`
- **Integration:** implements `GuildCommandContext` over `BoundArguments` (stage 2), using the option tests' `typed` and `notGiven`. A later fake context takes its place.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

```kotlin
package com.spartanlabs.testing.support.bottools.command.context

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.Invocation
import com.spartanlabs.bottools.command.InvocationLocation
import com.spartanlabs.bottools.command.context.BoundArguments
import com.spartanlabs.bottools.command.context.GuildCommandContext
import com.spartanlabs.bottools.command.definition.CommandNode
import com.spartanlabs.bottools.command.definition.LeafFunction
import com.spartanlabs.bottools.command.option.Option
import com.spartanlabs.bottools.command.option.OptionalOption
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.PluginId
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.testing.support.bottools.command.option.INVOKER
import com.spartanlabs.testing.support.bottools.command.option.notGiven
import com.spartanlabs.testing.support.bottools.command.option.typed
//endregion

/** The channel every invocation of the tests comes from. */
internal val HERE: InvocationLocation.Guild = InvocationLocation.Guild(GuildId(1), ChannelId(2))

/**
 * One typed invocation of a leaf, in a server's channel. An option is bound from the text [texts] holds under its name,
 * and one with no text there was not given.
 *
 * @param leaf the leaf that is invoked.
 * @param texts what the person typed for each option, by the option's name.
 */
@OptIn(ExperimentalForInheritanceBotToolsApi::class)
internal class TypedInvocation(leaf: CommandNode.Leaf, texts: Map<String, String>) : GuildCommandContext {

    private val arguments = BoundArguments(
        leaf.options.associateWith { option -> texts[option.name]?.let { option.typed(it) } ?: option.notGiven() },
    )

    override val invocation: Invocation = Invocation.Typed

    override val invoker: UserId = INVOKER

    override val location: InvocationLocation.Guild = HERE

    override val path: CommandPath = leaf.path

    override val invokedAs: CommandPath = leaf.path

    override val plugin: PluginId = leaf.plugin

    override fun <T : Any> get(option: Option<T>): T = arguments[option]

    override fun <T : Any> optional(option: OptionalOption<T>): Result<T> = arguments.optional(option)
}

/**
 * Runs the leaf's function in a [TypedInvocation] of its own. What the function throws passes through.
 *
 * @receiver the leaf to run.
 * @param texts what the person typed for each option, by the option's name. An option with none was not given.
 */
internal suspend fun CommandNode.Leaf.invokedWith(vararg texts: Pair<String, String>) {
    val context = TypedInvocation(this, texts.toMap())
    when (val function = function) {
        is LeafFunction.AnyPlace -> function.handle(context)
        is LeafFunction.ServerOnly -> function.handle(context)
    }
}
```

- One class serves both kinds of leaf, because a server context is also a plain context.
- Each option is bound from the text given under its name, or as not given.
- `invocation` is `Typed`, and the place is the fixed `HERE`.
- `@OptIn` is needed to implement the gated interface.
- `invokedWith` picks the handler's kind and calls it with a fresh context.
