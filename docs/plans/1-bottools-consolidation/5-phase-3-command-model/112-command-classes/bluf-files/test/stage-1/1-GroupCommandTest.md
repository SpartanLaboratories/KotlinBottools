# GroupCommandTest.kt (stage 1)

## What

Component tests for `GroupCommand`: five cases on its commands, its faults, and a group that delegates to an interface.

## Why

The delegation case matters most: a handler written in a group must call the function the group provides, not a top-level one that looks the same.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/GroupCommandTest.kt`
- **Integration:** tests `GroupCommand` with parts and function commands inside it. Run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only. No existing test changes.

## How

```kotlin
package com.spartanlabs.testing.component.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.context.CommandContext
import com.spartanlabs.bottools.command.definition.CommandPart
import com.spartanlabs.bottools.command.definition.CommandViolation
import com.spartanlabs.bottools.command.definition.FunctionCommand
import com.spartanlabs.bottools.command.definition.GroupCommand
import com.spartanlabs.testing.support.bottools.command.context.invokedWith
import com.spartanlabs.testing.support.bottools.command.definition.APP
import com.spartanlabs.testing.support.bottools.command.definition.faultsOf
import com.spartanlabs.testing.support.bottools.command.definition.leafAt
import com.spartanlabs.testing.support.bottools.command.definition.treeOf
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlinx.coroutines.test.runTest
//endregion

/**
 * Component tests - [GroupCommand]: the commands a subclass adds while it is constructed, and which function a handler
 * inside it calls.
 */
class GroupCommandTest {

    //region The commands
    @Test
    fun `commands stand in the order they are added, a base's before its subclass's`() {
        val further = object : Setting() {
            init {
                add(command("reset"))
            }
        }

        assertEquals(listOf("show", "set"), wordsOf(Setting()))
        assertEquals(listOf("show", "set", "clear"), wordsOf(Clearable()))
        assertEquals(listOf("show", "set", "reset"), wordsOf(further))
    }

    @Test
    fun `a group that adds nothing is refused as an empty group is`() {
        assertEquals(
            listOf(CommandViolation(CommandPath("a"), APP, "The group holds no command")),
            faultsOf { add(object : GroupCommand("a", "d") { }) },
        )
    }

    @Test
    fun `a group added to itself stops at the third level`() {
        val self = object : GroupCommand("a", "d") {
            init {
                add(this)
            }
        }

        assertEquals(
            listOf(CommandPath("a", "a", "a") to "The group is at the third level, where only a leaf can stand"),
            faultsOf { add(self) }.map { it.path to it.message },
        )
    }

    @Test
    fun `a command read above its own property fails while the group is constructed`() {
        assertFailsWith<NullPointerException> { ReadsBelow() }
    }
    //endregion

    //region A group that delegates to an interface
    @Test
    fun `a handler inside calls the function its group delegates to, and not a top-level one of that name`() = runTest {
        val said = mutableListOf<String>()
        val tree = treeOf { add(Delegating(said), NotDelegating(said)) }

        listOf("part", "function", "reference").forEach { tree.leafAt("delegating", it).invokedWith() }
        tree.leafAt("delegating", "deeper", "leaf").invokedWith()
        tree.leafAt("plain", "part").invokedWith()

        assertEquals(
            listOf(
                "delegate: delegating part",
                "delegate: delegating function",
                "delegate: delegating reference",
                "delegate: delegating deeper leaf",
                "top level: plain part",
            ),
            said,
        )
    }
    //endregion

    //region Fixtures
    private fun wordsOf(group: GroupCommand): List<String> =
        treeOf { add(group) }.nodes.keys.drop(1).map { it.words.last() }

    // An open group with commands of its own.
    private open class Setting : GroupCommand("setting", "d") {
        init {
            add(command("show"), command("set"))
        }
    }

    private class Clearable : Setting() {
        init {
            add(command("clear"))
        }
    }

    // Reads `below` above its declaration on purpose: the case pins the NullPointerException that such a read gives.
    @Suppress("PropertyUsedBeforeDeclaration")
    private class ReadsBelow : GroupCommand("a", "d") {
        init {
            addBelow()
        }

        private val below = command("b")

        private fun addBelow() = add(below)
    }

    // The shape of a ready-made behaviour: a function on any context, with a fetch and what to do with its value.
    private interface Loading {

        suspend fun <C : CommandContext, T> C.fetchAndShow(
            fetch: suspend C.() -> Result<T>,
            show: suspend C.(T) -> Unit,
        )
    }

    private class Loader(private val said: MutableList<String>) : Loading {

        override suspend fun <C : CommandContext, T> C.fetchAndShow(
            fetch: suspend C.() -> Result<T>,
            show: suspend C.(T) -> Unit,
        ) {
            said += "delegate: $path"
            fetch().onSuccess { show(it) }
        }
    }

    private class Delegating(said: MutableList<String>) :
        GroupCommand("delegating", "d"), Loading by Loader(said) {

        init {
            add(
                CommandPart { leaf("part", "d") { handler { fetchAndShow({ Result.success(1) }) { } } } },
                FunctionCommand("function", "d") { fetchAndShow({ Result.success(1) }) { } },
                FunctionCommand("reference", "d", handler = ::referenced),
                CommandPart {
                    group("deeper", "d") {
                        guildLeaf("leaf", "d") { handler { fetchAndShow({ Result.success(location.guild) }) { } } }
                    }
                },
            )
        }

        private suspend fun referenced(context: CommandContext) = context.fetchAndShow({ Result.success(1) }) { }
    }

    // The control: the same call in a group that has no such function.
    private class NotDelegating(private val said: MutableList<String>) : GroupCommand("plain", "d") {
        init {
            val part = CommandPart {
                leaf("part", "d") {
                    handler { fetchAndShow({ Result.success(1) }) { said += "top level: $path" } }
                }
            }
            add(part)
        }
    }
    //endregion
}

private fun command(name: String) = FunctionCommand(name, "d") { }

// Has the name and the parameters of the interface's function above.
private suspend fun <C : CommandContext, T> C.fetchAndShow(
    fetch: suspend C.() -> Result<T>,
    show: suspend C.(T) -> Unit,
) {
    fetch().onSuccess { show(it) }
}
```

- Commands keep the order of the calls, a base's before its subclass's.
- An empty group is refused, and a group added to itself stops at the third level, both with the messages a block gets.
- `ReadsBelow` reads a property above its declaration on purpose and fails with a `NullPointerException`. It suppresses the detekt rule that stage 4 switches on.
- `NotDelegating` is the control: with no such function in the group, the same call reaches the top-level one.
