# DefinitionRulesTest.kt (stage 4)

## What

Component tests for the rules: sixteen cases.

## Why

Each rule must refuse what is wrong and accept what is right next to it. A rule that is too strict stops a sound bot from starting.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionRulesTest.kt`
- **Integration:** tests the rules through `commandTree`, and `violationsOf` directly on an `Expansion`. Run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

```kotlin
package com.spartanlabs.testing.component.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.Acknowledgement
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.definition.CommandPart
import com.spartanlabs.bottools.command.definition.CommandScope
import com.spartanlabs.bottools.command.definition.CommandViolation
import com.spartanlabs.bottools.command.definition.ContributionDeclaration
import com.spartanlabs.bottools.command.definition.DefinitionRule
import com.spartanlabs.bottools.command.definition.ExpandedDefinition
import com.spartanlabs.bottools.command.definition.Expansion
import com.spartanlabs.bottools.command.definition.Fault
import com.spartanlabs.bottools.command.definition.MODEL_RULES
import com.spartanlabs.bottools.command.definition.ScopeRecord
import com.spartanlabs.bottools.command.definition.Seal
import com.spartanlabs.bottools.command.definition.commandTree
import com.spartanlabs.bottools.command.definition.violationsOf
import com.spartanlabs.bottools.command.option.OptionKey
import com.spartanlabs.bottools.command.option.integerOption
import com.spartanlabs.bottools.command.option.stringOption
import com.spartanlabs.testing.support.bottools.command.definition.APP
import com.spartanlabs.testing.support.bottools.command.definition.MUSIC
import com.spartanlabs.testing.support.bottools.command.definition.faultsOf
import com.spartanlabs.testing.support.bottools.command.definition.leafAt
import com.spartanlabs.testing.support.bottools.command.definition.plainLeaf
import com.spartanlabs.testing.support.bottools.command.definition.treeOf
import com.spartanlabs.testing.support.bottools.command.definition.violations
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration
import kotlin.time.Duration.Companion.milliseconds
import kotlin.time.Duration.Companion.seconds
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
//endregion

/**
 * Component tests - the rules of the command model: what each refuses and what it takes, and that the pass reports
 * every fault at once. Each rule is a pure function over the expanded definition.
 */
class DefinitionRulesTest {

    //region Names
    @Test
    fun `a name declared twice under one parent is reported on the later one`() {
        val atTheTop = commandTree {
            contribute(APP) { plainLeaf("a") }
            contribute(MUSIC) { plainLeaf("a") }
        }.violations()
        val inAGroup = faultsOf {
            group("a", "d") {
                plainLeaf("b")
                plainLeaf("b")
            }
        }

        val message = "The name is already declared here, by the plugin mybot"
        assertEquals(listOf(CommandViolation(CommandPath("a"), MUSIC, message)), atTheTop)
        assertEquals(listOf(CommandViolation(CommandPath("a", "b"), APP, message)), inAGroup)
    }

    @Test
    fun `each later node of a name is reported, and names the plugin of the first`() {
        val faults = commandTree {
            contribute(APP) { plainLeaf("a") }
            repeat(2) { contribute(MUSIC) { plainLeaf("a") } }
        }.violations()

        val message = "The name is already declared here, by the plugin mybot"
        assertEquals(List(2) { CommandViolation(CommandPath("a"), MUSIC, message) }, faults)
    }

    @Test
    fun `names that differ in case are two names`() {
        val tree = treeOf {
            plainLeaf("a")
            plainLeaf("A")
        }

        assertEquals(listOf(CommandPath("a"), CommandPath("A")), tree.nodes.keys.toList())
    }

    @Test
    fun `one name under two parents is taken`() {
        val tree = treeOf {
            group("x", "d") { plainLeaf("a") }
            group("y", "d") { plainLeaf("a") }
        }

        assertEquals(listOf("x", "x a", "y", "y a"), tree.nodes.keys.map { it.toString() })
    }
    //endregion

    //region Groups
    @Test
    fun `a group at the third level is reported, and its content is not looked at`() {
        val faults = faultsOf {
            group("a", "d") {
                group("b", "d") {
                    group("c", "d") { leaf("unhandled", "d") { } }
                }
            }
        }
        val tree = treeOf { group("a", "d") { group("b", "d") { plainLeaf("c") } } }

        assertEquals(
            listOf(violation("The group is at the third level, where only a leaf can stand", "a", "b", "c")),
            faults,
        )
        assertEquals(CommandPath("a", "b", "c"), tree.leafAt("a", "b", "c").path)
    }

    @Test
    fun `an empty group is reported`() {
        assertEquals(listOf(violation("The group holds no command", "a")), faultsOf { group("a", "d") { } })
        assertEquals(2, treeOf { group("a", "d") { plainLeaf("b") } }.nodes.size)
    }
    //endregion

    //region Options
    @Test
    fun `an option name used twice in a leaf is reported for each later one, in the order declared`() {
        val shared = stringOption("a", "d")
        val tree = treeOf {
            listOf("x", "y").forEach { name ->
                leaf(name, "d") {
                    add(stringOption("a", "d"))
                    handler { }
                }
            }
        }

        assertEquals(
            listOf("b", "a", "a").map { violation("The option $it is declared more than once", "leaf") },
            faultsWith(*listOf("a", "b", "b", "a", "a").map { stringOption(it, "d") }.toTypedArray()),
        )
        assertEquals(
            listOf(violation("The option a is declared more than once", "leaf")),
            faultsWith(shared, shared),
        )
        assertEquals(2, tree.commands.size)
    }

    @Test
    fun `a greedy option that is not the last is reported`() {
        val greedy = stringOption("a", "d", greedy = true)
        val plain = stringOption("b", "d")

        assertEquals(
            listOf(violation("The option a takes the rest of the text, so it has to be the last option", "leaf")),
            faultsWith(greedy, plain),
        )
        assertTakes(plain, greedy)
    }

    @Test
    fun `a default its option would refuse is reported without its value`() {
        val count = integerOption("a", "d", 1..10)
        val faults = faultsWith(count.default(11))

        assertEquals(listOf(violation("The option a has a default that it would refuse itself", "leaf")), faults)
        assertFalse("11" in faults.single().message)
        assertTakes(count.default(5))
    }
    //endregion

    //region Handlers and deadlines
    @Test
    fun `a leaf with no handler or with two is reported`() {
        val faults = faultsOf {
            leaf("none", "d") { }
            leaf("two", "d") {
                handler { }
                handler { }
            }
            plainLeaf("one")
        }

        assertEquals(
            listOf(
                violation("The command has no handler", "none"),
                violation("The command has more than one handler", "two"),
            ),
            faults,
        )
    }

    @Test
    fun `a deadline that is not above zero or is above two and a half seconds is reported`() {
        mapOf(Duration.ZERO to "0s", -1.milliseconds to "-1ms", 2501.milliseconds to "2.501s")
            .forEach { (after, text) ->
                val faults = faultsOf {
                    leaf("a", "d") {
                        acknowledgement(Acknowledgement.Automatic(after))
                        handler { }
                    }
                }

                assertEquals(listOf(violation(deadline(text), "a")), faults)
            }
        listOf(1.milliseconds, 2500.milliseconds, null).forEach { after ->
            val tree = treeOf {
                leaf("a", "d") {
                    acknowledgement(Acknowledgement.Automatic(after))
                    handler { }
                }
            }

            assertEquals(Acknowledgement.Automatic(after), tree.leafAt("a").acknowledgement)
        }
    }

    @Test
    fun `the tree's own mode is judged at a leaf that takes it`() {
        val tooLong = Acknowledgement.Automatic(3.seconds)
        val stated = commandTree(tooLong) {
            contribute(APP) {
                leaf("a", "d") {
                    acknowledgement(Acknowledgement.Manual)
                    handler { }
                }
            }
        }

        assertEquals(
            listOf(violation(deadline("3s"), "a")),
            commandTree(tooLong) { contribute(APP) { plainLeaf("a") } }.violations(),
        )
        assertEquals(Acknowledgement.Manual, stated.getOrThrow().leafAt("a").acknowledgement)
        assertTrue(commandTree(tooLong) { }.getOrThrow().commands.isEmpty())
    }
    //endregion

    //region The pass over the rules
    @Test
    fun `a repeated node is still checked for its own faults`() {
        val faults = faultsOf {
            plainLeaf("a")
            leaf("a", "d") { }
        }

        assertEquals(
            listOf(
                violation("The name is already declared here, by the plugin mybot", "a"),
                violation("The command has no handler", "a"),
            ),
            faults,
        )
    }

    @Test
    fun `every fault is reported at once, in the order of the definition`() {
        val faults = commandTree {
            contribute(APP) {
                leaf("a", "d") {
                    acknowledgement(Acknowledgement.Automatic(3.seconds))
                    add(stringOption("x", "d", greedy = true))
                    add(stringOption("x", "d"))
                    add(integerOption("n", "d", 1..10).default(11))
                }
                group("b", "d") { group("c", "d") { group("e", "d") { } } }
            }
            contribute(MUSIC) {
                group("a", "d") { }
                leaf("f", "d") {
                    handler { }
                    handler { }
                }
            }
        }.violations()

        assertEquals(
            listOf(
                violation("The option x is declared more than once", "a"),
                violation("The option x takes the rest of the text, so it has to be the last option", "a"),
                violation("The option n has a default that it would refuse itself", "a"),
                violation("The command has no handler", "a"),
                violation(deadline("3s"), "a"),
                violation("The group is at the third level, where only a leaf can stand", "b", "c", "e"),
                CommandViolation(
                    CommandPath("a"),
                    MUSIC,
                    "The name is already declared here, by the plugin mybot",
                ),
                CommandViolation(CommandPath("a"), MUSIC, "The group holds no command"),
                CommandViolation(CommandPath("f"), MUSIC, "The command has more than one handler"),
            ),
            faults,
        )
    }

    @Test
    fun `a fault of no command stands before the nodes of its contribution, which are still checked`() {
        val faults = commandTree {
            contribute(APP) { leaf("a", "d") { } }
            contribute(MUSIC) {
                leaf("b", "d") { }
                add(Endless())
            }
        }.violations()

        assertEquals(
            listOf(
                violation("The command has no handler", "a"),
                CommandViolation(
                    null,
                    MUSIC,
                    "A part is mounted in itself, or parts are nested more than 16 deep",
                ),
                CommandViolation(CommandPath("b"), MUSIC, "The command has no handler"),
            ),
            faults,
        )
    }

    @Test
    fun `a rule added to the list joins the pass`() {
        val contribution = ContributionDeclaration(APP, ScopeRecord(Seal())).apply { plainLeaf("a") }
        val definition = ExpandedDefinition(listOf(Expansion(Acknowledgement.Automatic()).expanded(contribution)))
        val noLeaf: DefinitionRule = { expanded -> expanded.leaves.map { Fault(it, "No leaf is wanted") } }

        assertEquals(listOf(violation("No leaf is wanted", "a")), violationsOf(definition, MODEL_RULES + noLeaf))
    }
    //endregion

    private fun violation(message: String, command: String, vararg below: String) =
        CommandViolation(CommandPath(command, *below), APP, message)

    private fun deadline(text: String) =
        "The deadline of its acknowledgement is $text: it has to be more than 0s and at most 2.5s"

    private fun faultsWith(vararg options: OptionKey<*>): List<CommandViolation> = faultsOf {
        leaf("leaf", "d") {
            options.forEach { add(it) }
            handler { }
        }
    }

    private fun assertTakes(vararg options: OptionKey<*>) {
        val tree = treeOf {
            leaf("leaf", "d") {
                options.forEach { add(it) }
                handler { }
            }
        }

        assertEquals(options.toList(), tree.leafAt("leaf").options)
    }

    // A part that mounts itself.
    private class Endless : CommandPart {
        override fun CommandScope.declare() = add(this@Endless)
    }
}
```

- Each rule has its refused and its accepted side, the limits of the deadline included.
- Repeated option names are reported in declared order; a default's value is in no message.
- The tree's own mode is judged only where a leaf takes it; a repeated node is still checked for its own faults.
- One definition breaks every rule, and the whole list of violations is compared, order included.
- A rule added to the list joins the pass, which is how later work will add rules.
- Of three nodes of one name, each later one is reported with the plugin of the first; names that differ only in case are two names.
- A fault of no command stands before the nodes of its contribution, which are still checked.
