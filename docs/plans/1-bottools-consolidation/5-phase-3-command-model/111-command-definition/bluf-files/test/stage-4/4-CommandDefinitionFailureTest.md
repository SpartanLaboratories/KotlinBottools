# CommandDefinitionFailureTest.kt (stage 4)

## What

Component tests for the violation and the failure: five cases.

## Why

Both are values that are compared, logged and passed on. A list that could be changed, or a definition that opened again after a refusal, would undermine that.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandDefinitionFailureTest.kt`
- **Integration:** tests `CommandViolation`, `CommandDefinitionFailure` and the seal after a refusal. Run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

```kotlin
package com.spartanlabs.testing.component.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.definition.CommandDefinitionFailure
import com.spartanlabs.bottools.command.definition.CommandTreeBuilder
import com.spartanlabs.bottools.command.definition.CommandViolation
import com.spartanlabs.testing.support.bottools.command.definition.APP
import com.spartanlabs.testing.support.bottools.command.definition.MUSIC
import com.spartanlabs.testing.support.bottools.command.definition.plainLeaf
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertIs
import kotlin.test.assertNotEquals
import kotlin.test.assertNull
import kotlin.test.assertTrue
//endregion

/**
 * Component tests - [CommandDefinitionFailure] and [CommandViolation]: what they are equal by, what cannot change, and
 * that a refused definition stays frozen.
 */
class CommandDefinitionFailureTest {

    private val first = CommandViolation(CommandPath("a"), APP, "m")
    private val second = CommandViolation(CommandPath("b"), APP, "m")

    @Test
    fun `violations are equal by path, plugin and message, and print the three`() {
        val alike = CommandViolation(CommandPath("a"), APP, "m")

        assertEquals(first, alike)
        assertEquals(first.hashCode(), alike.hashCode())
        listOf(
            second,
            CommandViolation(CommandPath("a"), MUSIC, "m"),
            CommandViolation(CommandPath("a"), APP, "n"),
            CommandViolation(null, APP, "m"),
        ).forEach { assertNotEquals(first, it) }
        assertEquals("CommandViolation(path=a, plugin=mybot, message=m)", first.toString())
    }

    @Test
    fun `failures are equal by their violations in their order`() {
        val failure = CommandDefinitionFailure(listOf(first, second))
        val alike = CommandDefinitionFailure(listOf(first, second))

        assertEquals(failure, alike)
        assertEquals(failure.hashCode(), alike.hashCode())
        assertNotEquals(failure, CommandDefinitionFailure(listOf(second, first)))
    }

    @Test
    fun `the list of violations is a copy that cannot be changed`() {
        val violations = mutableListOf(first)
        val failure = CommandDefinitionFailure(violations)

        violations.clear()

        assertFailsWith<UnsupportedOperationException> {
            (failure.violations as MutableList<CommandViolation>).add(second)
        }
        assertEquals(listOf(first), failure.violations)
    }

    @Test
    fun `a failure has no stack trace and no cause`() {
        val failure = assertIs<CommandDefinitionFailure>(refused().build().exceptionOrNull())

        assertTrue(failure.stackTrace.isEmpty())
        assertNull(failure.cause)
    }

    @Test
    fun `a refused definition stays frozen`() {
        val builder = refused()

        assertIs<CommandDefinitionFailure>(builder.build().exceptionOrNull())
        assertFailsWith<IllegalStateException> { builder.build() }
        assertFailsWith<IllegalStateException> { builder.contribute(APP) { plainLeaf("b") } }
    }

    private fun refused() = CommandTreeBuilder().apply { contribute(APP) { leaf("a", "d") { } } }
}
```

- Violations are equal by path, plugin and message, and print all three.
- Failures are equal by their violations in order.
- The list is a copy that cannot be changed.
- A failure has no stack trace and no cause.
- After a refused `build`, both `build` and `contribute` throw.
