# Visibility.kt (stage 1)

## What

Whether a command's reply is seen by everyone in the channel (`PUBLIC`) or only by the person who invoked it (`PRIVATE`).

## Why

A definition has to be able to say this before any handler runs, for example `visibility(Visibility.PRIVATE)` on a group of commands that show personal data. Discord has these two and no other.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/Visibility.kt`
- **Integration:** stated through `NodeSettings.visibility` and read from `CommandNode.visibility` (both stage 3). It uses nothing.
- **Impact:** public, Stable Core. Eight lines of the ABI dump. No existing code changes.

## How

```kotlin
package com.spartanlabs.bottools.command

/** Who sees what a command replies. */
public enum class Visibility {

    /** Everyone in the channel. */
    PUBLIC,

    /** The person who invoked the command, and nobody else. */
    PRIVATE,
}
```

- An `enum` and not a `sealed` type: the values carry no data.
- The default, `PUBLIC`, is not set here. It is applied when a definition is turned into a tree.
