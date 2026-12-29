# CommandPart.kt (stage 5)

## What

A ready-made piece of a definition, as a value: a function that declares commands into whatever scope it is added to.

## Why

The same commands are often wanted under several parents, and a library or plugin wants to hand them out ready-made. Without parts they would be copied, or written against one fixed parent. With one, `val credits = CommandPart { leaf("credits", "Who made it") { handler { … } } }` can be used by `add(credits)` under `movie` and under `book`.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandPart.kt`
- **Integration:** mounted by `CommandScope.add` and run by the expansion (both this stage). It uses `CommandScope`.
- **Impact:** public, Stable Core, and open: applications implement it. 4 lines of the ABI dump. No existing code changes.

## How

```kotlin
package com.spartanlabs.bottools.command.definition

/**
 * A ready-made part of a definition: commands that are written once and mounted wherever commands are declared, with
 * [CommandScope.add].
 *
 * It is mounted any number of times, and each place gets commands of its own, which belong to the plugin that mounts it
 * there. A part does not state the path of the group it is mounted in: a handler reads its own from its context.
 *
 * ```kotlin
 * val credits = CommandPart {
 *     leaf("credits", "Who made it") {
 *         handler { println("$path, from $plugin") }
 *     }
 * }
 * ```
 */
public fun interface CommandPart {

    /**
     * Declares the commands of the part. Nothing in it can state the settings of the group the part is mounted in.
     *
     * It runs when the tree is built, once for each place the part is mounted in. Where the definition is refused for
     * its depth, it runs at most once for each. What it throws comes out of [CommandTreeBuilder.build].
     *
     * An implementation declares the same commands each time and does nothing else. It keeps nothing of the scope,
     * which refuses each write once this function has returned.
     *
     * @receiver the scope to declare the commands in.
     */
    public fun CommandScope.declare()
}
```

- A `fun interface`, so a lambda is a part; a class can implement it too.
- `declare` is an extension on `CommandScope`, so its body reads like any builder block.
- It runs when the tree is built, not at `add`, and again for each place, so it should declare the same commands each time and do nothing else.
- It has no opt-in gate, which a `fun interface` cannot carry, so it keeps this one function for good.
- It has no builder marker, so a class that is a part can still use its own members inside its blocks.
