# CommandPathTest.kt (stage 1)

## What

Component tests (tests of one class in isolation) for `CommandPath`: five cases on its words, equality, text and immutability.

## Why

Paths are keys of the tree's lookup table. If equality went by the printed text, or a list could be changed after the fact, a command could be found under the wrong name or lost.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/CommandPathTest.kt`
- **Integration:** tests `CommandPath` (stage 1), its internal `plus` included. Run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

```kotlin
package com.spartanlabs.testing.component.bottools.command

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.CommandPath
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertNotEquals
//endregion

/** Component tests - [CommandPath]: its words, its equality, its text and that it cannot be changed. */
class CommandPathTest {

    @Test
    fun `a path holds its words in order`() {
        assertEquals(listOf("movie"), CommandPath("movie").words)
        assertEquals(listOf("movie", "list", "add"), CommandPath("movie", "list", "add").words)
    }

    @Test
    fun `paths are equal by their words and not by their text`() {
        val path = CommandPath("a", "b")
        val alike = CommandPath("a", "b")
        val oneWord = CommandPath("a b")

        assertEquals(path, alike)
        assertEquals(path.hashCode(), alike.hashCode())
        assertNotEquals(path, oneWord)
        assertNotEquals(alike, oneWord)
        assertEquals(List(3) { "a b" }, listOf(path, alike, oneWord).map { it.toString() })
    }

    @Test
    fun `the words cannot be changed`() {
        val below = arrayOf("list", "add")
        val path = CommandPath("movie", *below)

        below[0] = "other"

        assertFailsWith<UnsupportedOperationException> { (path.words as MutableList<String>).add("x") }
        assertEquals(listOf("movie", "list", "add"), path.words)
    }

    @Test
    fun `a path prints its words with a space between them`() {
        assertEquals("movie search", CommandPath("movie", "search").toString())
    }

    @Test
    fun `adding a word leaves the path as it was`() {
        val movie = CommandPath("movie")

        assertEquals(CommandPath("movie", "search"), movie + "search")
        assertEquals(CommandPath("movie"), movie)
    }
}
```

- The words are held in the order given, for one word and for several.
- Equal words give equal paths with one hash; the single word `a b` is not equal to the words `a`, `b`, though all print `a b`.
- Adding to `words` throws, and changing the array a path was built from leaves the path as it was.
- The text is the words with a space between them.
- Adding a word gives a new path and leaves the old one.
