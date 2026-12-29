# CommandDefinitionGatingTest.kt (stage 6)

## What

Gating tests (a quick smoke run before committing) for the whole definition: five cases.

## Why

They show in seconds that the pieces work together: a definition becomes a tree, a handler reads its option and its path, and a faulty definition is refused. The detailed behaviour is in the component tests.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/definition/CommandDefinitionGatingTest.kt`
- **Integration:** uses the public builder and the shared test helpers. Run by `:bottools-core:gatingTest` and by `check`.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

```kotlin
package com.spartanlabs.testing.gating.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.access.Access
import com.spartanlabs.bottools.command.definition.CommandPart
import com.spartanlabs.bottools.command.definition.CommandTreeBuilder
import com.spartanlabs.bottools.command.definition.commandTree
import com.spartanlabs.bottools.command.option.stringOption
import com.spartanlabs.testing.support.bottools.command.context.invokedWith
import com.spartanlabs.testing.support.bottools.command.definition.APP
import com.spartanlabs.testing.support.bottools.command.definition.MUSIC
import com.spartanlabs.testing.support.bottools.command.definition.leafAt
import com.spartanlabs.testing.support.bottools.command.definition.plainLeaf
import com.spartanlabs.testing.support.bottools.command.definition.treeOf
import com.spartanlabs.testing.support.bottools.command.definition.violations
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlinx.coroutines.test.runTest
//endregion

/**
 * Gating tests - the smoke cases of the command definitions: a whole definition freezes to its commands, a handler
 * reads its option and its path, a faulty definition names every problem, nothing below a locked group opens it, and a
 * built definition takes nothing more. The component tests hold the rest of their behaviour.
 */
class CommandDefinitionGatingTest {

    @Test
    fun `a definition with a group, an option, a server-only leaf and a part freezes to its paths`() {
        val credits = CommandPart { plainLeaf("credits") }
        val tree = treeOf {
            group("movie", "Films") {
                leaf("search", "Finds a film") {
                    add(stringOption("title", "A part of the title"))
                    handler { }
                }
                guildLeaf("announce", "Announces a film here") { handler { } }
                add(credits)
            }
        }

        assertEquals(
            listOf(
                CommandPath("movie"),
                CommandPath("movie", "search"),
                CommandPath("movie", "announce"),
                CommandPath("movie", "credits"),
            ),
            tree.nodes.keys.toList(),
        )
        assertEquals(
            listOf("search" to false, "announce" to true, "credits" to false),
            listOf("search", "announce", "credits").map { it to tree.leafAt("movie", it).isServerOnly },
        )
    }

    @Test
    fun `a handler reads its option and its path`() = runTest {
        val read = mutableListOf<Any>()
        val tree = treeOf {
            group("movie", "Films") {
                leaf("search", "Finds a film") {
                    val title = add(stringOption("title", "A part of the title"))
                    handler {
                        read += this[title]
                        read += path
                    }
                }
            }
        }

        tree.leafAt("movie", "search").invokedWith("title" to "Alien")

        assertEquals(listOf("Alien", CommandPath("movie", "search")), read)
    }

    @Test
    fun `a faulty definition names the command and the plugin of each problem`() {
        val violations = commandTree {
            contribute(APP) { leaf("a", "d") { } }
            contribute(MUSIC) { group("b", "d") { } }
        }.violations()

        assertEquals(
            listOf(CommandPath("a") to APP, CommandPath("b") to MUSIC),
            violations.map { it.path to it.plugin },
        )
    }

    @Test
    fun `a command cannot open the locked group it stands in`() {
        val tree = treeOf {
            group("admin", "Settings") {
                access(Access.Manager.locked())
                leaf("show", "Shows the settings") {
                    access(Access.Everyone)
                    handler { }
                }
            }
        }

        assertEquals(Access.Manager.locked(), tree.leafAt("admin", "show").access)
    }

    @Test
    fun `a built definition refuses a further write`() {
        val builder = CommandTreeBuilder()
        builder.contribute(APP) { plainLeaf("a") }
        val tree = builder.build().getOrThrow()

        assertFailsWith<IllegalStateException> { builder.contribute(MUSIC) { plainLeaf("b") } }
        assertEquals(listOf(CommandPath("a")), tree.nodes.keys.toList())
    }
}
```

- A definition with a group, an option, a server-only leaf and a part gives the expected paths.
- A handler reads its option and its path.
- Two faults from two plugins are both reported, each with its command and plugin.
- A command cannot open the locked group it stands in.
- A built definition refuses a further write.
