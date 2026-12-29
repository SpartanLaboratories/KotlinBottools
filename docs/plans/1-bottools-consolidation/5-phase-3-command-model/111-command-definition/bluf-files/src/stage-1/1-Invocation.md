# Invocation.kt (stage 1)

## What

The four ways a command can be invoked: by a slash command, by a typed message, from a person's context menu or from a message's.

## Why

A handler that behaves differently by the way it was called needs a value to branch on, as in `when (invocation) { Invocation.Slash -> …; Invocation.Typed -> …; … }`. All four kinds exist from the start, menus included, because adding a kind to a `sealed` type later (one whose kinds the compiler knows in full) would break every such `when` that has no `else`.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/Invocation.kt`
- **Integration:** the type of `CommandContext.invocation` (stage 2). It uses nothing.
- **Impact:** public, Stable Core. 31 lines of the ABI dump. No existing code changes.

## How

```kotlin
package com.spartanlabs.bottools.command

/**
 * How a command was invoked: by a slash command ([Slash]), by a typed message ([Typed]), from a person's menu
 * ([UserMenu]) or from a message's menu ([MessageMenu]). These four are all there are.
 */
public sealed interface Invocation {

    /** By a slash command. */
    public data object Slash : Invocation

    /** By a typed message. */
    public data object Typed : Invocation

    /** From the menu of a person. */
    public data object UserMenu : Invocation

    /** From the menu of a message. */
    public data object MessageMenu : Invocation
}
```

- `sealed interface` closes the set, so `when` needs no `else`.
- Each kind is a `data object`: one instance, with a readable `toString`.
- `Typed` does not say what triggered it, a mention or a prefix, because nothing a handler does depends on that.
