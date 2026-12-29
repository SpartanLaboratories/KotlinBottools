# CommandPath.kt (stage 1)

## What

The name of a command as a list of words, from the top down, such as `movie search`. It is a value: two paths with the same words are equal.

## Why

The tree, a handler's context and a reported fault all have to say which command they mean. A plain text cannot: `CommandPath("a b")`, one word with a space, and `CommandPath("a", "b")`, two words, both print `a b` and are different commands. Keeping the words apart keeps them distinct.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/CommandPath.kt`
- **Integration:** used by `CommandContext` (stage 2), by the tree and its path table (stage 3) and by `CommandViolation` (stage 4). It uses the standard library alone.
- **Impact:** public, Stable Core. Eight lines of the ABI dump. No existing code changes.

## How

```kotlin
package com.spartanlabs.bottools.command

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Collections
//endregion

/**
 * The words that name a command, from the top down: one for a command at the top, and one more for each level below it.
 *
 * A path has one word or more. The words are taken as they are given: nothing checks that Discord would take them as
 * names. Equality is by the words. A path is immutable.
 */
public class CommandPath private constructor(words: List<String>) {

    /**
     * Makes the path of a command. The words are copied, and not checked.
     *
     * @param command the name at the top.
     * @param below the names below it, from the top down. None for a command at the top.
     */
    public constructor(command: String, vararg below: String) : this(listOf(command) + below)

    /** The words, from the top down: one or more, in a list that cannot be changed. */
    public val words: List<String> = Collections.unmodifiableList(words)

    /**
     * The path one word further down. This path stays as it is.
     *
     * @param name the word to add.
     * @return a new path.
     */
    internal operator fun plus(name: String): CommandPath = CommandPath(words + name)

    /**
     * Compares by the words, so the path of the one word `a b` is not the path of `a` and `b`, though both print `a b`.
     *
     * @param other the value to compare with.
     * @return `true` if [other] is a [CommandPath] of the same words in the same order.
     */
    override fun equals(other: Any?): Boolean = other is CommandPath && words == other.words

    /**
     * A hash that agrees with [equals].
     *
     * @return the hash of [words].
     */
    override fun hashCode(): Int = words.hashCode()

    /**
     * The words, with a space between them.
     *
     * @return a text such as `movie search`.
     */
    override fun toString(): String = words.joinToString(" ")
}
```

- The public constructor asks for a first word before the `vararg`, so an empty path cannot be written.
- The private constructor takes the ready list. `listOf(command) + below` makes a new list, so a later change to the caller's array does not reach the path.
- `plus` adds one word and returns a new path. It is `internal`: only the library builds paths downward.
- The words are not checked here. Discord's rules for a name are [a later unit's](../../../plan.md#4-non-goals).
