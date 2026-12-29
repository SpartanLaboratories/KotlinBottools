# BoundArguments.kt (stage 2)

## What

The holder of one invocation's option values, keyed by the option itself. Every context reads through it.

## Why

The rules for reading a value (always there, maybe absent, or not declared at all) must be the same in the real context and in a test's. Kept in one class, they cannot drift apart. It also gives the clear error for a handler that reads another command's option.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/context/BoundArguments.kt`
- **Integration:** the tests' context delegates to it (stage 3); the library's contexts will. It takes a map that whoever binds the arguments fills. It uses `Option`, `OptionalOption` and `OptionKey`.
- **Impact:** internal, so no tier and no ABI lines. No existing code changes.

## How

```kotlin
package com.spartanlabs.bottools.command.context

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.option.Option
import com.spartanlabs.bottools.command.option.OptionKey
import com.spartanlabs.bottools.command.option.OptionalOption
//endregion

/**
 * The values bound for one invocation, by their option.
 *
 * @param values one entry for each option the command declares, the absent ones included: what binding that very option
 *   gave.
 */
internal class BoundArguments(private val values: Map<OptionKey<*>, Result<Any>>) {

    /**
     * The value of an option that always has one. A binding that failed is thrown as the failure it holds.
     *
     * @param T the type of the option's value.
     * @param option the option.
     * @return its value.
     * @throws IllegalArgumentException if there is no entry for [option].
     */
    operator fun <T : Any> get(option: Option<T>): T = bound(option).getOrThrow()

    /**
     * The value of an option that may be absent.
     *
     * @param T the type of the option's value.
     * @param option the option.
     * @return what binding it gave: its value, or the failure.
     * @throws IllegalArgumentException if there is no entry for [option].
     */
    fun <T : Any> optional(option: OptionalOption<T>): Result<T> = bound(option)

    private fun <T : Any> bound(option: OptionKey<T>): Result<T> {
        val value = requireNotNull(values[option]) { "The option ${option.name} is not declared by this command" }
        // The value was read by this very option: keys compare by identity.
        @Suppress("UNCHECKED_CAST")
        return value as Result<T>
    }
}
```

- The map holds one entry for every declared option, absent ones included. A missing entry therefore means the option belongs to another command, and `requireNotNull` says which.
- `get` calls `getOrThrow`. A failed value never reaches a handler, because an invocation with a faulty argument is not run.
- The unchecked cast is safe: an option is equal only to itself, so the entry found is the value that this very option read.
