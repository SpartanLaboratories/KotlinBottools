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
