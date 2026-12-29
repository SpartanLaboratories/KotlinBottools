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

public fun interface CommandPart {

    public fun CommandScope.declare()
}
```

- A `fun interface`, so a lambda is a part; a class can implement it too.
- `declare` is an extension on `CommandScope`, so its body reads like any builder block.
- It runs when the tree is built, not at `add`, and again for each place, so it should declare the same commands each time and do nothing else.
- It has no opt-in gate, which a `fun interface` cannot carry, so it keeps this one function for good.
- It has no builder marker, so a class that is a part can still use its own members inside its blocks.
