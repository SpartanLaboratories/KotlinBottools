# FunctionCommandTest.kt (stage 1)

## What

Component tests for `FunctionCommand`: two cases, on the four kinds of function it can be made from and on an option given twice.

## Why

Function references and `suspend` types convert in ways that are easy to break by changing the parameter's type.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/FunctionCommandTest.kt`
- **Integration:** tests `FunctionCommand` with a lambda, a member, an extension and a top-level function. Run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only. No existing test changes.

## How

```kotlin
package com.spartanlabs.testing.component.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.context.CommandContext
import com.spartanlabs.bottools.command.definition.FunctionCommand
import com.spartanlabs.bottools.command.option.stringOption
import com.spartanlabs.testing.support.bottools.command.context.invokedWith
import com.spartanlabs.testing.support.bottools.command.definition.faultsOf
import com.spartanlabs.testing.support.bottools.command.definition.leafAt
import com.spartanlabs.testing.support.bottools.command.definition.treeOf
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.2 Kotlinx extensions
import kotlinx.coroutines.yield
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlinx.coroutines.test.runTest
//endregion

/** Component tests - [FunctionCommand]: the kinds of function it can be made from, and a faulty list of options. */
class FunctionCommandTest {

    @Test
    fun `it runs a lambda, a member, an extension and a top-level function`() = runTest {
        val tree = treeOf {
            add(
                FunctionCommand("lambda", "d", TEXT) { error("lambda: ${this[TEXT]}") },
                FunctionCommand("member", "d", TEXT, handler = ::member),
                FunctionCommand("extension", "d", TEXT, handler = CommandContext::extension),
                FunctionCommand("top-level", "d", TEXT, handler = ::topLevel),
            )
        }

        // Each throws what it read, so its message says which function ran.
        val ran = tree.commands.map { command ->
            assertFailsWith<IllegalStateException> { tree.leafAt("${command.path}").invokedWith("text" to "x") }.message
        }

        assertEquals(listOf("lambda: x", "member: x", "extension: x", "top-level: x"), ran)
    }

    @Test
    fun `an option given twice is a violation of the definition`() {
        val twice = FunctionCommand("a", "d", TEXT, TEXT) { }

        assertEquals(
            listOf(CommandPath("a") to "The option text is declared more than once"),
            faultsOf { add(twice) }.map { it.path to it.message },
        )
    }

    private suspend fun member(context: CommandContext) {
        yield()
        error("member: ${context[TEXT]}")
    }
}

private val TEXT = stringOption("text", "d")

private suspend fun CommandContext.extension() {
    yield()
    error("extension: ${this[TEXT]}")
}

private suspend fun topLevel(context: CommandContext) {
    yield()
    error("top-level: ${context[TEXT]}")
}
```

- Each function throws what it read, so the message shows which one ran and that it got the option.
- The three referenced functions suspend with `yield()` before they throw.
- An option given twice throws nothing when the command is made. It is a violation when the tree is built.
