# CommandDefinitionGatingTest.kt (stage 2)

## What

One more smoke case: a small definition written as classes builds, and its handler reads its option.

## Why

The gating set shows in seconds that the main path works. Classes are now half of that path.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/definition/CommandDefinitionGatingTest.kt`
- **Integration:** adds a group with a leaf, a server-only leaf and a function command. Run by `:bottools-core:gatingTest` and by `check`.
- **Impact:** test code only. The class's KDoc names both styles; the other cases stay as they are.

## How

```diff
@@ -4,8 +4,14 @@
 // 1.1 Spartan Laboratories
 import com.spartanlabs.bottools.command.CommandPath
 import com.spartanlabs.bottools.command.access.Access
+import com.spartanlabs.bottools.command.context.CommandContext
+import com.spartanlabs.bottools.command.context.GuildCommandContext
 import com.spartanlabs.bottools.command.definition.CommandPart
 import com.spartanlabs.bottools.command.definition.CommandTreeBuilder
+import com.spartanlabs.bottools.command.definition.FunctionCommand
+import com.spartanlabs.bottools.command.definition.GroupCommand
+import com.spartanlabs.bottools.command.definition.GuildLeafCommand
+import com.spartanlabs.bottools.command.definition.LeafCommand
 import com.spartanlabs.bottools.command.definition.commandTree
 import com.spartanlabs.bottools.command.option.stringOption
 import com.spartanlabs.testing.support.bottools.command.context.invokedWith
@@ -26,9 +32,10 @@
 //endregion
 
 /**
- * Gating tests - the smoke cases of the command definitions: a whole definition freezes to its commands, a handler
- * reads its option and its path, a faulty definition names every problem, nothing below a locked group opens it, and a
- * built definition takes nothing more. The component tests hold the rest of their behaviour.
+ * Gating tests - the smoke cases of the command definitions: a whole definition, written in blocks or as classes,
+ * freezes to its commands, a handler reads its option and its path, a faulty definition names every problem, nothing
+ * below a locked group opens it, and a built definition takes nothing more. The component tests hold the rest of their
+ * behaviour.
  */
 class CommandDefinitionGatingTest {
 
@@ -82,6 +89,44 @@
     }
 
     @Test
+    fun `a definition written as classes freezes to its paths, and a handler reads its option`() = runTest {
+        val read = mutableListOf<String>()
+        val search = object : LeafCommand("search", "Finds a film") {
+            private val title = add(stringOption("title", "A part of the title"))
+
+            override suspend fun handle(context: CommandContext) {
+                read += context[title]
+            }
+        }
+        val announce = object : GuildLeafCommand("announce", "Announces a film here") {
+            override suspend fun handle(context: GuildCommandContext) = Unit
+        }
+        val movie = object : GroupCommand("movie", "Films") {
+            init {
+                add(search, announce, FunctionCommand("credits", "Who made it") { })
+            }
+        }
+        val tree = treeOf { add(movie) }
+
+        tree.leafAt("movie", "search").invokedWith("title" to "Alien")
+
+        assertEquals(
+            listOf(
+                CommandPath("movie"),
+                CommandPath("movie", "search"),
+                CommandPath("movie", "announce"),
+                CommandPath("movie", "credits"),
+            ),
+            tree.nodes.keys.toList(),
+        )
+        assertEquals(
+            listOf("search" to false, "announce" to true, "credits" to false),
+            listOf("search", "announce", "credits").map { it to tree.leafAt("movie", it).isServerOnly },
+        )
+        assertEquals(listOf("Alien"), read)
+    }
+
+    @Test
     fun `a faulty definition names the command and the plugin of each problem`() {
         val violations = commandTree {
             contribute(APP) { leaf("a", "d") { } }
```

- The paths are compared in order: `movie`, `movie search`, `movie announce`, `movie credits`.
- Of the three commands, only `announce` is server-only.
