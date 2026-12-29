# CommandDefinitionNonFunctionalTest.kt (stage 6)

## What

Non-functional tests for what a definition holds under threads: three cases.

## Why

The documentation says that threads can share a tree and that any thread may use the seal. These cases hold both.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/command/definition/CommandDefinitionNonFunctionalTest.kt`
- **Integration:** tests `CommandTree`, `CommandTreeBuilder` and `Seal` from eight threads started together. Run by `:bottools-core:nonfunctionalTest` and by `check`.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

```kotlin
package com.spartanlabs.testing.nonfunctional.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.definition.CommandNode
import com.spartanlabs.bottools.command.definition.CommandTree
import com.spartanlabs.bottools.command.definition.CommandTreeBuilder
import com.spartanlabs.bottools.command.definition.ContributionScope
import com.spartanlabs.bottools.command.definition.Seal
import com.spartanlabs.bottools.command.option.stringOption
import com.spartanlabs.testing.support.bottools.command.definition.APP
import com.spartanlabs.testing.support.bottools.command.definition.MUSIC
import com.spartanlabs.testing.support.bottools.command.definition.plainLeaf
import com.spartanlabs.testing.support.bottools.command.definition.treeOf
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.concurrent.Callable
import java.util.concurrent.CyclicBarrier
import java.util.concurrent.Executors
import java.util.concurrent.TimeUnit
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
//endregion

/**
 * Non-functional tests - what a command definition holds under threads: a built definition refuses a write from any
 * thread, many threads started together read one tree alike, and of many that close one [Seal] together exactly one
 * finds it open. One thread at a time writes a definition, so no case has several write one builder.
 */
class CommandDefinitionNonFunctionalTest {

    @Test
    fun `a write after the build is refused from every other thread`() {
        lateinit var scope: ContributionScope
        val builder = CommandTreeBuilder()
        builder.contribute(APP) {
            scope = this
            plainLeaf("a")
        }
        val tree = builder.build().getOrThrow()
        val before = tree.reading()

        fromManyThreads {
            assertFailsWith<IllegalStateException> { scope.plainLeaf("b") }
            assertFailsWith<IllegalStateException> { builder.contribute(MUSIC) { plainLeaf("c") } }
            assertFailsWith<IllegalStateException> { builder.build() }
        }

        assertEquals(before, tree.reading())
    }

    @Test
    fun `many threads read one tree and see the same nodes`() {
        val tree = treeOf {
            repeat(GROUPS) { group ->
                group("g$group", "d") {
                    leaf("l", "d") {
                        add(stringOption("o", "d"))
                        handler { }
                    }
                    plainLeaf("m")
                }
            }
        }
        val expected = tree.reading()

        fromManyThreads { List(ROUNDS) { tree.reading() } }
            .forEach { readings -> assertEquals(List(ROUNDS) { expected }, readings) }
    }

    @Test
    fun `of many threads that close one seal, exactly one finds it open`() {
        // One close is over before the next thread has woken. Over many seals the threads run side by side and meet.
        repeat(ROUNDS) { round ->
            val seals = List(SEALS) { Seal() }

            val foundOpen = fromManyThreads { seals.map { it.close() } }

            val timesOpen = seals.indices.map { seal -> foundOpen.count { it[seal] } }
            assertEquals(mapOf(1 to SEALS), timesOpen.groupingBy { it }.eachCount(), "times open, round $round")
        }
    }

    // Everything the tree gives out. Nodes and options compare by identity, so equal readings saw the very same ones.
    private fun CommandTree.reading(): List<Any?> = commands + nodes.toList() + nodes.values.flatMap { node ->
        listOf(node.path, node.description, node.plugin, node.help, node.visibility, node.access) + when (node) {
            is CommandNode.Group -> node.children
            is CommandNode.Leaf -> node.options + node.acknowledgement
        }
    }

    // What the work gives in each of the threads, which start it together. A failure in one of them is thrown here.
    private fun <T> fromManyThreads(work: () -> T): List<T> {
        val pool = Executors.newFixedThreadPool(THREADS)
        val start = CyclicBarrier(THREADS)
        return try {
            pool.invokeAll(
                List(THREADS) {
                    Callable {
                        start.await(PATIENCE_SECONDS, TimeUnit.SECONDS)
                        work()
                    }
                },
            ).map { it.get() }
        } finally {
            pool.shutdownNow()
        }
    }

    private companion object {
        const val THREADS = 8
        const val ROUNDS = 100
        const val GROUPS = 10
        const val SEALS = 10_000
        const val PATIENCE_SECONDS = 30L
    }
}
```

- A write after the build is refused from every other thread, and the tree stays as it was.
- Many threads read one tree and see the same nodes.
- Of many threads that close one seal, exactly one finds it open.
  The threads close the same 10,000 seals in order, 100 times over, because a single close is over before the next thread has woken.
- No case has several threads write one builder: one thread at a time writes a definition.
