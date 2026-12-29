# Acknowledgement.kt (stage 1)

## What

How a command answers Discord's deadline for a first answer: `Automatic`, `Manual` or `Immediate`.

## Why

Discord drops a command that gets no first answer within 3 seconds. A slow handler needs someone to say "working on it" (a deferral) in time, and a few handlers need to control that themselves. `Automatic` lets the library defer when the handler is late, `Manual` leaves it to the handler, and `Immediate` defers at once. A definition states which with `acknowledgement(Acknowledgement.Manual)`.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/Acknowledgement.kt`
- **Integration:** stated on a leaf and as the tree's default (stage 3), and read from `CommandNode.Leaf.acknowledgement`. It uses `kotlin.time.Duration`. Nothing defers yet: that is later work.
- **Impact:** public, Stable Core. 27 lines of the ABI dump. No existing code changes.

## How

```kotlin
package com.spartanlabs.bottools.command

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration
//endregion

/**
 * How a command answers Discord's deadline for a first answer: the library defers the answer when the handler is slow
 * ([Automatic]), never does ([Manual]), or does so at once ([Immediate]).
 */
public sealed interface Acknowledgement {

    /**
     * The library defers the answer when the handler has not replied by the deadline, and the handler replies when it is
     * ready.
     *
     * @property after the deadline, or `null` for the one the bot uses for every command that states none. It has to be
     *   above zero and at most 2.5 seconds. Nothing is checked here: a command definition with a deadline out of these
     *   bounds is refused when it is built.
     */
    public class Automatic(public val after: Duration? = null) : Acknowledgement {

        /**
         * Compares by [after].
         *
         * @param other the value to compare with.
         * @return `true` if [other] is an [Automatic] of the same deadline, or if neither states one.
         */
        override fun equals(other: Any?): Boolean = other is Automatic && after == other.after

        /**
         * A hash that agrees with [equals].
         *
         * @return the hash of [after].
         */
        override fun hashCode(): Int = after.hashCode()

        /**
         * The mode with its deadline, for a log or a test.
         *
         * @return `Automatic(after=<after>)`.
         */
        override fun toString(): String = "Automatic(after=$after)"
    }

    /** The library sends nothing on its own. Answering in time is the handler's to do. */
    public data object Manual : Acknowledgement

    /** The library defers the answer as soon as the command arrives, and the handler replies when it is ready. */
    public data object Immediate : Acknowledgement
}
```

- `after = null` means the deadline the bot uses for every command that states none.
- `Automatic` is not a `data class`, so a property can be added later.
- A deadline out of bounds is accepted here. The rules of stage 4 refuse it (above zero, at most 2.5 seconds), together with every other fault.
