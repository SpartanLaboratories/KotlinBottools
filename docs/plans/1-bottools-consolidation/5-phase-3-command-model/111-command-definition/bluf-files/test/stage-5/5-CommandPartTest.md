# CommandPartTest.kt (stage 5)

## What

Component tests for parts: nineteen cases on where their commands stand, when they run and what stops an endless one.

## Why

Parts run at build time and can mount each other, which is where a definition can loop, leak a scope or lose a command. These cases hold each of those shut.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandPartTest.kt`
- **Integration:** tests `CommandPart`, `add` and the expansion. Run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

```kotlin
package com.spartanlabs.testing.component.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.Visibility
import com.spartanlabs.bottools.command.access.Access
import com.spartanlabs.bottools.command.definition.CommandPart
import com.spartanlabs.bottools.command.definition.CommandScope
import com.spartanlabs.bottools.command.definition.CommandTreeBuilder
import com.spartanlabs.bottools.command.definition.CommandViolation
import com.spartanlabs.bottools.command.definition.ContributionScope
import com.spartanlabs.bottools.command.definition.commandTree
import com.spartanlabs.testing.support.bottools.command.definition.APP
import com.spartanlabs.testing.support.bottools.command.definition.MUSIC
import com.spartanlabs.testing.support.bottools.command.definition.faultsOf
import com.spartanlabs.testing.support.bottools.command.definition.leafAt
import com.spartanlabs.testing.support.bottools.command.definition.plainLeaf
import com.spartanlabs.testing.support.bottools.command.definition.treeOf
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertNotEquals
import kotlin.test.assertNotSame
import kotlin.test.assertTrue
//endregion

/**
 * Component tests - [CommandPart]: where its commands stand, when it declares, and what stops a part without an end.
 */
class CommandPartTest {

    private val credits = CommandPart { plainLeaf("credits") }

    //region What a part declares
    @Test
    fun `one part under two parents has its own nodes and paths at each`() {
        val tree = treeOf {
            group("a", "d") { add(credits) }
            group("b", "d") { add(credits) }
        }
        val first = tree.leafAt("a", "credits")
        val second = tree.leafAt("b", "credits")

        assertEquals(listOf(CommandPath("a", "credits"), CommandPath("b", "credits")), listOf(first.path, second.path))
        assertNotSame(first, second)
    }

    @Test
    fun `a part declares several commands, or none, in place and in order`() {
        val two = CommandPart {
            plainLeaf("c")
            plainLeaf("b")
        }
        val none = CommandPart { }

        val tree = treeOf {
            plainLeaf("d")
            add(two, none)
            plainLeaf("a")
        }

        assertEquals(listOf("d", "c", "b", "a").map { CommandPath(it) }, tree.commands.map { it.path })
    }

    @Test
    fun `a part written as a class reaches its own members`() {
        assertEquals("Thanks to Ann", treeOf { add(Thanks("Ann")) }.leafAt("thanks").help)
    }

    @Test
    fun `a part's commands belong to the plugin that mounts it`() {
        val tree = commandTree {
            contribute(APP) { group("a", "d") { add(credits) } }
            contribute(MUSIC) { group("b", "d") { add(credits) } }
        }.getOrThrow()

        assertEquals(APP, tree.leafAt("a", "credits").plugin)
        assertEquals(MUSIC, tree.leafAt("b", "credits").plugin)
    }

    @Test
    fun `a part's commands take the access and the visibility of the group it is mounted in`() {
        val part = CommandPart {
            plainLeaf("silent")
            leaf("open", "d") {
                access(Access.Everyone)
                handler { }
            }
        }
        val tree = treeOf {
            group("a", "d") {
                access(Access.Administrator.locked())
                visibility(Visibility.PRIVATE)
                add(part)
            }
        }

        listOf("silent", "open").map { tree.leafAt("a", it) }.forEach { leaf ->
            assertEquals(Access.Administrator.locked(), leaf.access, "$leaf")
            assertEquals(Visibility.PRIVATE, leaf.visibility, "$leaf")
        }
    }

    @Test
    fun `a part mounted twice in one scope declares its names twice`() {
        val message = "The name is already declared here, by the plugin mybot"

        assertEquals(
            listOf(CommandViolation(CommandPath("credits"), APP, message)),
            faultsOf { add(credits, credits) },
        )
    }

    @Test
    fun `declare runs when the tree is built, once for each place`() {
        var runs = 0
        val counting = CommandPart {
            runs++
            plainLeaf("c")
        }
        val builder = CommandTreeBuilder()
        builder.contribute(APP) {
            group("a", "d") { add(counting) }
            group("b", "d") { add(counting) }
        }

        assertEquals(0, runs)
        assertTrue(builder.build().isSuccess)
        assertEquals(2, runs)
    }
    //endregion

    //region How deep parts nest
    @Test
    fun `sixteen nested parts pass and seventeen fail`() {
        assertEquals(CommandPath("a"), treeOf { add(chain(16)) }.leafAt("a").path)
        assertEquals(listOf(CommandViolation(null, APP, TOO_DEEP)), faultsOf { add(chain(17)) })
    }

    @Test
    fun `a part that mounts itself at the top gives one violation of no command`() {
        assertEquals(listOf(CommandViolation(null, APP, TOO_DEEP)), faultsOf { add(Endless()) })
    }

    @Test
    fun `a part that runs too deep leaves none of its commands behind`() {
        assertEquals(listOf(CommandViolation(null, APP, TOO_DEEP)), faultsOf { add(EndlessWithLeaf()) })
    }

    @Test
    fun `a part that mounts itself twice stops at the first run too deep`() {
        val part = EndlessTwice()

        assertEquals(listOf(CommandViolation(null, APP, TOO_DEEP)), faultsOf { add(part) })
        // One run for each level that is followed, where running every mount would take 65535.
        assertEquals(16, part.runs)
    }

    @Test
    fun `a part that mounts itself inside its own group stops at the third level`() {
        assertEquals(
            listOf(
                CommandViolation(
                    CommandPath("a", "a", "a"),
                    APP,
                    "The group is at the third level, where only a leaf can stand",
                ),
            ),
            faultsOf { add(EndlessGroup()) },
        )
    }

    @Test
    fun `a group cut for its parts is not also reported as empty`() {
        assertEquals(
            listOf(CommandViolation(CommandPath("a"), APP, TOO_DEEP)),
            faultsOf { group("a", "d") { add(Endless()) } },
        )
    }

    @Test
    fun `parts too deep are reported once for a group, however many of them run too deep`() {
        val faults = faultsOf {
            group("a", "d") {
                add(Endless())
                plainLeaf("b")
                add(Endless())
            }
        }

        assertEquals(listOf(CommandViolation(CommandPath("a"), APP, TOO_DEEP)), faults)
    }
    //endregion

    //region Closed scopes and a declare that throws
    @Test
    fun `mounting a part after the freeze throws`() {
        lateinit var scope: ContributionScope
        val tree = treeOf {
            scope = this
            plainLeaf("a")
        }

        assertFailsWith<IllegalStateException> { scope.add(credits) }
        assertFailsWith<IllegalStateException> { scope.add() }
        assertEquals(listOf(CommandPath("a")), tree.nodes.keys.toList())
    }

    @Test
    fun `a part that writes outside its own scope, or to a kept one, throws`() {
        val builder = CommandTreeBuilder()
        builder.contribute(APP) {
            val outer = this
            add(CommandPart { outer.plainLeaf("a") })
        }
        assertFailsWith<IllegalStateException> { builder.build() }

        lateinit var kept: CommandScope
        val keeping = CommandPart {
            kept = this
            plainLeaf("a")
        }
        val tree = treeOf { add(keeping) }

        assertFailsWith<IllegalStateException> { kept.plainLeaf("b") }
        assertEquals(listOf(CommandPath("a")), tree.nodes.keys.toList())
    }

    @Test
    fun `what declare throws passes through, and the definition stays frozen`() {
        val builder = CommandTreeBuilder()
        builder.contribute(APP) { add(CommandPart { error("boom") }) }

        assertEquals("boom", assertFailsWith<IllegalStateException> { builder.build() }.message)
        // Both are refused as frozen, and neither runs the part again.
        listOf({ builder.contribute(APP) { } }, { builder.build() }).forEach { write ->
            assertNotEquals("boom", assertFailsWith<IllegalStateException> { write() }.message)
        }
    }

    @Test
    fun `a scope kept by a part that threw takes nothing more`() {
        lateinit var kept: CommandScope
        val throwing = CommandPart {
            kept = this
            error("boom")
        }

        assertEquals("boom", assertFailsWith<IllegalStateException> { treeOf { add(throwing) } }.message)
        assertFailsWith<IllegalStateException> { kept.plainLeaf("a") }
    }
    //endregion

    //region A part that declares nothing
    @Test
    fun `a part that declares nothing leaves its group empty`() {
        assertEquals(
            listOf(CommandViolation(CommandPath("a"), APP, "The group holds no command")),
            faultsOf { group("a", "d") { add(CommandPart { }) } },
        )
    }
    //endregion

    // A chain of `length` parts, each mounting the next. The last declares the leaf `a`.
    private fun chain(length: Int): CommandPart {
        if (length == 1) return CommandPart { plainLeaf("a") }
        val next = chain(length - 1)
        return CommandPart { add(next) }
    }

    // A part with members of its own, which its leaf reads.
    private class Thanks(private val name: String) : CommandPart {

        override fun CommandScope.declare() = leaf("thanks", "d") {
            help(thanksTo(name))
            handler { }
        }

        private fun thanksTo(person: String) = "Thanks to $person"
    }

    // A part that mounts itself.
    private class Endless : CommandPart {
        override fun CommandScope.declare() = add(this@Endless)
    }

    // A part that declares a leaf and mounts itself.
    private class EndlessWithLeaf : CommandPart {
        override fun CommandScope.declare() {
            plainLeaf("a")
            add(this@EndlessWithLeaf)
        }
    }

    // A part that mounts itself twice and counts its runs.
    private class EndlessTwice : CommandPart {

        var runs = 0
            private set

        override fun CommandScope.declare() {
            runs++
            add(this@EndlessTwice, this@EndlessTwice)
        }
    }

    // A part that mounts itself in a group it declares.
    private class EndlessGroup : CommandPart {
        override fun CommandScope.declare() = group("a", "d") { add(this@EndlessGroup) }
    }

    private companion object {
        const val TOO_DEEP = "A part is mounted in itself, or parts are nested more than 16 deep"
    }
}
```

- One part under two parents gives two separate commands; order is kept, and a part may declare several or none.
- A part written as a class reaches its own members; its commands belong to the plugin that mounts it.
- `declare` runs at `build`, once for each place.
- 16 nested parts pass and 17 fail; a part that adds itself, directly or through a group, is stopped with one violation.
- Writing outside the part's own scope, to a kept scope, or with `add` after the freeze throws.
- What `declare` throws passes through.
- A part's commands take the access and the visibility of the group it is mounted in.
- A part mounted twice in one scope declares its names twice, which is reported.
- A part that runs too deep leaves none of its commands behind, and one that mounts itself twice stops after 16 runs.
- A scope kept by a part that threw takes nothing more.
