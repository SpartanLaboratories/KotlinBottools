# CommandClassesLinkageTest.kt (stage 2)

## What

An integration test that extends the command classes from another module.

## Why

Inside `bottools-core` a test can use internal members without noticing. Another module cannot, as a consumer cannot.

## Where

- **Location:** `bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/CommandClassesLinkageTest.kt`
- **Integration:** lives in `bottools-data-sqlite`, which uses the compiled `bottools-core`. Run by `:bottools-data-sqlite:integrationTest` and by `check`.
- **Impact:** test code only. No production class of the module is under test.

## How

```kotlin
package com.spartanlabs.testing.integration.bottools.linkage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.context.CommandContext
import com.spartanlabs.bottools.command.context.GuildCommandContext
import com.spartanlabs.bottools.command.definition.CommandNode
import com.spartanlabs.bottools.command.definition.FunctionCommand
import com.spartanlabs.bottools.command.definition.GroupCommand
import com.spartanlabs.bottools.command.definition.GuildLeafCommand
import com.spartanlabs.bottools.command.definition.LeafCommand
import com.spartanlabs.bottools.command.definition.commandTree
import com.spartanlabs.bottools.command.option.stringOption
import com.spartanlabs.bottools.id.PluginId
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertIs
//endregion

/**
 * Integration tests - the command classes link across modules: classes of this module extend the ones compiled in the
 * core module, a base of this module with a final handler among them, and need nothing internal to core. There is no
 * production class of this module under test. No handler runs here: the test covers defining the classes and building
 * their tree from another module.
 */
class CommandClassesLinkageTest {

    @Test
    fun `commands of this module freeze into a tree`() {
        val tree = commandTree { contribute(PluginId("mybot")) { add(Movies()) } }.getOrThrow()
        val movies = assertIs<CommandNode.Group>(tree.commands.single())

        assertEquals("About films", movies.help)
        assertEquals(
            listOf("movies search", "movies announce", "movies rating", "movies credits"),
            movies.children.map { "${it.path}" },
        )
        assertEquals(listOf("title"), assertIs<CommandNode.Leaf>(movies.children.first()).options.map { it.name })
    }
}

private class Movies : GroupCommand("movies", "Films") {
    init {
        settings.help("About films")
        add(Search(), Announce(), Rating(), FunctionCommand("credits", "Who made it") { })
    }
}

private class Search : LeafCommand("search", "Finds a film") {

    private val title = add(stringOption("title", "A part of the title"))

    override suspend fun handle(context: CommandContext) {
        check(context[title].isNotEmpty())
    }
}

private class Announce : GuildLeafCommand("announce", "Announces a film here") {
    override suspend fun handle(context: GuildCommandContext) = Unit
}

// The shape of a ready-made base: its handler is final, and a subclass writes the steps.
private abstract class Fetching<T>(name: String, description: String) : LeafCommand(name, description) {

    protected abstract suspend fun fetch(context: CommandContext): Result<T>

    protected abstract suspend fun show(context: CommandContext, value: T)

    final override suspend fun handle(context: CommandContext) {
        fetch(context).onSuccess { show(context, it) }
    }
}

private class Rating : Fetching<Int>("rating", "How good a film is") {

    override suspend fun fetch(context: CommandContext): Result<Int> = Result.success(5)

    override suspend fun show(context: CommandContext, value: Int) = Unit
}
```

- It extends all three bases and uses `FunctionCommand`.
- `Fetching` shows a base of one's own: its `handle` is final, and its subclasses write the steps.
- It builds the tree and runs no handler: nothing outside `bottools-core` can run one until #122.
