# OpenCommandClassesGatingTest.kt (stage 3)

## What

A gating test that holds the open command classes to the members written in it.

## Why

A member added to an open class can break a subclass that a consumer has already compiled. `apiCheck` does not stop that, since a new line is accepted once `apiDump` is run.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/definition/OpenCommandClassesGatingTest.kt`
- **Integration:** reads `bottools-core/api/bottools-core.api`. Run by `:bottools-core:gatingTest` and by `check`.
- **Impact:** test code only. From now on a change to these members fails the build.

## How

```kotlin
package com.spartanlabs.testing.gating.bottools.command.definition

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
//endregion

/**
 * Gating tests - the member set of the open command classes is closed: the ABI dump holds the members written here and
 * no other. A member added to one of these classes can break a subclass that a consumer has already compiled, and the
 * check of the dump takes it like any other addition.
 */
class OpenCommandClassesGatingTest {

    // The build's test task sets bottools.root.dir to the root of the repository, where the dump is read.
    private val root = Path.of(checkNotNull(System.getProperty(ROOT_PROPERTY)) { "$ROOT_PROPERTY is not set" })
    private val dump = blocksOf(Files.readString(root.resolve("bottools-core/api/bottools-core.api")))

    @Test
    fun `the open command classes have the members written here and no other`() {
        val open = openFrom("$PACKAGE/Command") + "$PACKAGE/CommandPart"

        assertEquals(
            blocksOf(MEMBERS).joinToString("\n\n") { it.text },
            dump.filter { it.name in open }.joinToString("\n\n") { it.text },
            "An open command class gains no member. A setting goes onto NodeSettings or LeafSettings, anything else " +
                "becomes a top-level function or an extension, and only the block of a new open class is added here.",
        )
    }

    //region Helpers
    // The class [name] and every class below it that a consumer can extend.
    private fun openFrom(name: String): Set<String> =
        dump.filter { it.isOpen && name in it.supertypes }.flatMap { openFrom(it.name) }.toSet() + name

    // Its lines are trimmed, so a block is copied here from the dump whatever its indentation.
    private fun blocksOf(text: String): List<Block> =
        text.lines().joinToString("\n") { it.trim() }.trim().split("\n\n").map(::Block)

    // One class of the dump: the line that declares it, a line for each member, and a closing brace.
    private class Block(val text: String) {

        private val declaration = text.lineSequence().first()

        val name = declaration.substringAfter(" class ").substringBefore(' ')
        val supertypes = declaration.substringAfter(" : ", "").removeSuffix(" {").split(", ")
        val isOpen = " final class " !in declaration
    }

    private companion object {
        const val ROOT_PROPERTY = "bottools.root.dir"
        const val PACKAGE = "com/spartanlabs/bottools/command/definition"

        // The blocks as the dump writes them, in its order.
        const val MEMBERS = """
            public abstract class com/spartanlabs/bottools/command/definition/Command : com/spartanlabs/bottools/command/definition/CommandPart {
                public final fun declare (Lcom/spartanlabs/bottools/command/definition/CommandScope;)V
                public final fun getDescription ()Ljava/lang/String;
                public final fun getName ()Ljava/lang/String;
            }

            public abstract interface class com/spartanlabs/bottools/command/definition/CommandPart {
                public abstract fun declare (Lcom/spartanlabs/bottools/command/definition/CommandScope;)V
            }

            public abstract class com/spartanlabs/bottools/command/definition/GroupCommand : com/spartanlabs/bottools/command/definition/Command {
                public fun <init> (Ljava/lang/String;Ljava/lang/String;)V
                protected final fun add ([Lcom/spartanlabs/bottools/command/definition/CommandPart;)V
                protected final fun getSettings ()Lcom/spartanlabs/bottools/command/definition/NodeSettings;
            }

            public abstract class com/spartanlabs/bottools/command/definition/GuildLeafCommand : com/spartanlabs/bottools/command/definition/Command {
                public fun <init> (Ljava/lang/String;Ljava/lang/String;)V
                protected final fun add (Lcom/spartanlabs/bottools/command/option/OptionKey;)Lcom/spartanlabs/bottools/command/option/OptionKey;
                protected final fun getSettings ()Lcom/spartanlabs/bottools/command/definition/LeafSettings;
                protected abstract fun handle (Lcom/spartanlabs/bottools/command/context/GuildCommandContext;Lkotlin/coroutines/Continuation;)Ljava/lang/Object;
            }

            public abstract class com/spartanlabs/bottools/command/definition/LeafCommand : com/spartanlabs/bottools/command/definition/Command {
                public fun <init> (Ljava/lang/String;Ljava/lang/String;)V
                protected final fun add (Lcom/spartanlabs/bottools/command/option/OptionKey;)Lcom/spartanlabs/bottools/command/option/OptionKey;
                protected final fun getSettings ()Lcom/spartanlabs/bottools/command/definition/LeafSettings;
                protected abstract fun handle (Lcom/spartanlabs/bottools/command/context/CommandContext;Lkotlin/coroutines/Continuation;)Ljava/lang/Object;
            }
        """
    }
    //endregion
}
```

- It covers `CommandPart`, `Command` and every class below `Command` that is not final, found in the dump itself. A new open class fails until its block is written here.
- `FunctionCommand` is final, so it is left out.
- The failure message says where a new capability goes: a setting, a top-level function or an extension.
