package com.spartanlabs.testing.component.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.context.CommandContext
import com.spartanlabs.bottools.command.definition.LeafCommand
import com.spartanlabs.bottools.command.option.Option
import com.spartanlabs.bottools.command.option.stringOption
import com.spartanlabs.testing.support.bottools.command.context.invokedWith
import com.spartanlabs.testing.support.bottools.command.definition.faultsOf
import com.spartanlabs.testing.support.bottools.command.definition.leafAt
import com.spartanlabs.testing.support.bottools.command.definition.treeOf
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.coroutines.cancellation.CancellationException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertSame
import kotlinx.coroutines.test.runTest
//endregion

/**
 * Component tests - [LeafCommand]: the options a subclass adds while it is constructed, and one instance that handles
 * several invocations.
 */
class LeafCommandTest {

    //region The options
    @Test
    fun `options stand in the order they are added, a base's before its subclass's`() {
        val leaf = treeOf { add(Ordered()) }.leafAt("a")

        assertEquals(listOf("first", "second", "third", "fourth"), leaf.options.map { it.name })
    }

    @Test
    fun `add returns its argument`() {
        val key = stringOption("text", "d")

        assertSame(key, Echo(key, mutableListOf()).text)
    }

    @Test
    fun `a faulty option throws nothing while the class is constructed, and is a violation of the command`() {
        val twice = object : LeafCommand("a", "d") {
            init {
                repeat(2) { add(stringOption("text", "d")) }
            }

            override suspend fun handle(context: CommandContext) = Unit
        }

        assertEquals(
            listOf(CommandPath("a") to "The option text is declared more than once"),
            faultsOf { add(twice) }.map { it.path to it.message },
        )
    }
    //endregion

    //region The handler
    @Test
    fun `one instance reads the options of each invocation`() = runTest {
        val said = mutableListOf<String>()
        val leaf = treeOf { add(Echo(stringOption("text", "d"), said)) }.leafAt("echo")

        listOf("one", "two").forEach { leaf.invokedWith("text" to it) }

        assertEquals(listOf("one", "two"), said)
    }

    @Test
    fun `what the handler throws passes through`() = runTest {
        val failing = object : LeafCommand("a", "d") {
            override suspend fun handle(context: CommandContext) = error("boom")
        }
        val leaf = treeOf { add(failing) }.leafAt("a")

        assertEquals("boom", assertFailsWith<IllegalStateException> { leaf.invokedWith() }.message)
    }

    @Test
    fun `a cancellation passes through the handler`() = runTest {
        val cancellation = CancellationException("stop")
        val cancelled = object : LeafCommand("a", "d") {
            override suspend fun handle(context: CommandContext) = throw cancellation
        }
        val leaf = treeOf { add(cancelled) }.leafAt("a")

        assertSame(cancellation, assertFailsWith<CancellationException> { leaf.invokedWith() })
    }
    //endregion

    //region Fixtures
    private abstract class Base : LeafCommand("a", "d") {
        init {
            add(stringOption("first", "d"))
        }
    }

    private class Ordered : Base() {

        val second = add(stringOption("second", "d"))

        init {
            add(stringOption("third", "d"))
        }

        val fourth = add(stringOption("fourth", "d"))

        override suspend fun handle(context: CommandContext) = Unit
    }

    // Says the text of its option.
    private class Echo(key: Option<String>, private val said: MutableList<String>) : LeafCommand("echo", "d") {

        val text = add(key)

        override suspend fun handle(context: CommandContext) {
            said += context[text]
        }
    }
    //endregion
}
