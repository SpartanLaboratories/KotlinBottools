# DefinitionTextsDeterministicTest.kt (stage 6)

## What

Deterministic tests (fixed input, exact expected text) for every message of a faulty definition: fourteen cases.

## Why

These messages are what an author reads when a bot will not start. Pinning them means a wording changes only on purpose.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/definition/DefinitionTextsDeterministicTest.kt`
- **Integration:** builds one faulty definition for each message. Run by `:bottools-core:deterministicTest` and by `check`.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

```kotlin
package com.spartanlabs.testing.deterministic.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.Acknowledgement
import com.spartanlabs.bottools.command.definition.CommandPart
import com.spartanlabs.bottools.command.definition.CommandScope
import com.spartanlabs.bottools.command.definition.CommandTree
import com.spartanlabs.bottools.command.definition.CommandTreeBuilder
import com.spartanlabs.bottools.command.definition.ContributionScope
import com.spartanlabs.bottools.command.definition.commandTree
import com.spartanlabs.bottools.command.option.OptionKey
import com.spartanlabs.bottools.command.option.integerOption
import com.spartanlabs.bottools.command.option.stringOption
import com.spartanlabs.testing.support.bottools.command.definition.APP
import com.spartanlabs.testing.support.bottools.command.definition.MUSIC
import com.spartanlabs.testing.support.bottools.command.definition.faultsOf
import com.spartanlabs.testing.support.bottools.command.definition.plainLeaf
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration.Companion.seconds
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
//endregion

/** Deterministic tests - the exact message of every problem of a definition and of its failure. */
class DefinitionTextsDeterministicTest {

    @Test
    fun `a repeated name names the plugin of the first`() =
        assertProblem("The name is already declared here, by the plugin mybot") {
            plainLeaf("a")
            plainLeaf("a")
        }

    @Test
    fun `parts nested too deep are reported with the depth that is taken`() =
        assertProblem("A part is mounted in itself, or parts are nested more than 16 deep") { add(Endless()) }

    @Test
    fun `a group at the third level is reported with what can stand there`() =
        assertProblem("The group is at the third level, where only a leaf can stand") {
            group("a", "d") { group("b", "d") { group("c", "d") { } } }
        }

    @Test
    fun `an empty group is reported as holding no command`() =
        assertProblem("The group holds no command") { group("a", "d") { } }

    @Test
    fun `a repeated option is named`() = assertOptionProblem(
        "The option a is declared more than once",
        stringOption("a", "d"),
        stringOption("a", "d"),
    )

    @Test
    fun `a greedy option that is not the last is named and told where it has to stand`() = assertOptionProblem(
        "The option a takes the rest of the text, so it has to be the last option",
        stringOption("a", "d", greedy = true),
        stringOption("b", "d"),
    )

    @Test
    fun `a refused default names the option and leaves the value out`() = assertOptionProblem(
        "The option a has a default that it would refuse itself",
        integerOption("a", "d", 1..10).default(11),
    )

    @Test
    fun `a missing handler is reported`() = assertProblem("The command has no handler") { leaf("a", "d") { } }

    @Test
    fun `a second handler is reported`() = assertProblem("The command has more than one handler") {
        leaf("a", "d") {
            handler { }
            handler { }
        }
    }

    @Test
    fun `a deadline out of bounds is reported with the bounds`() = assertProblem(
        "The deadline of its acknowledgement is 3s: it has to be more than 0s and at most 2.5s",
    ) {
        leaf("a", "d") {
            acknowledgement(Acknowledgement.Automatic(3.seconds))
            handler { }
        }
    }

    @Test
    fun `a failure of one problem names its command and plugin`() = assertFailure(
        "The command definition has 1 problem:\n- a (mybot): The command has no handler",
        commandTree { contribute(APP) { leaf("a", "d") { } } },
    )

    @Test
    fun `a failure of several problems counts them and gives each a line`() = assertFailure(
        "The command definition has 2 problems:\n" +
            "- a (mybot): The command has no handler\n" +
            "- b (music): The group holds no command",
        commandTree {
            contribute(APP) { leaf("a", "d") { } }
            contribute(MUSIC) { group("b", "d") { } }
        },
    )

    @Test
    fun `a failure of a problem of no command names the plugin alone`() = assertFailure(
        "The command definition has 1 problem:\n" +
            "- mybot: A part is mounted in itself, or parts are nested more than 16 deep",
        commandTree { contribute(APP) { add(Endless()) } },
    )

    @Test
    fun `a write after the freeze says that the definition is frozen`() {
        val builder = CommandTreeBuilder()
        builder.build()

        assertEquals(
            "The command definition is frozen: it takes nothing more",
            assertFailsWith<IllegalStateException> { builder.build() }.message,
        )
    }

    private fun assertProblem(message: String, block: ContributionScope.() -> Unit) =
        assertEquals(listOf(message), faultsOf(block).map { it.message })

    private fun assertOptionProblem(message: String, vararg options: OptionKey<*>) = assertProblem(message) {
        leaf("leaf", "d") {
            options.forEach { add(it) }
            handler { }
        }
    }

    private fun assertFailure(message: String, result: Result<CommandTree>) =
        assertEquals(message, result.exceptionOrNull()?.message)

    // A part that mounts itself.
    private class Endless : CommandPart {
        override fun CommandScope.declare() = add(this@Endless)
    }
}
```

- One case for each rule's message.
- Three for the failure's message: one problem, several, and a problem of no command.
- One for the text of a write after the freeze.
