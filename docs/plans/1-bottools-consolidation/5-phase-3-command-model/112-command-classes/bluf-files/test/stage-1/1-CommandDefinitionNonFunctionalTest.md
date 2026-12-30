# CommandDefinitionNonFunctionalTest.kt (stage 1)

## What

Two more cases on threads: many threads build trees that hold one command, and a late write to a held command is refused from every thread.

## Why

One command object can be shared by trees that are built at the same time. Each tree must get all of it, and none may be changed afterwards.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/command/definition/CommandDefinitionNonFunctionalTest.kt`
- **Integration:** mounts a group, a leaf and a server-only leaf written as classes. Run by `:bottools-core:nonfunctionalTest` and by `check`.
- **Impact:** test code only. The three landed cases compare what they did before.

## How

```diff
@@ -2,10 +2,21 @@
 
 //region 1. Organization Internal
 // 1.1 Spartan Laboratories
+import com.spartanlabs.bottools.command.Acknowledgement
+import com.spartanlabs.bottools.command.CommandPath
+import com.spartanlabs.bottools.command.Visibility
+import com.spartanlabs.bottools.command.access.Access
+import com.spartanlabs.bottools.command.context.CommandContext
+import com.spartanlabs.bottools.command.context.GuildCommandContext
 import com.spartanlabs.bottools.command.definition.CommandNode
+import com.spartanlabs.bottools.command.definition.CommandPart
 import com.spartanlabs.bottools.command.definition.CommandTree
 import com.spartanlabs.bottools.command.definition.CommandTreeBuilder
 import com.spartanlabs.bottools.command.definition.ContributionScope
+import com.spartanlabs.bottools.command.definition.FunctionCommand
+import com.spartanlabs.bottools.command.definition.GroupCommand
+import com.spartanlabs.bottools.command.definition.GuildLeafCommand
+import com.spartanlabs.bottools.command.definition.LeafCommand
 import com.spartanlabs.bottools.command.definition.Seal
 import com.spartanlabs.bottools.command.option.stringOption
 import com.spartanlabs.testing.support.bottools.command.definition.APP
@@ -31,8 +42,10 @@
 
 /**
  * Non-functional tests - what a command definition holds under threads: a built definition refuses a write from any
- * thread, many threads started together read one tree alike, and of many that close one [Seal] together exactly one
- * finds it open. One thread at a time writes a definition, so no case has several write one builder.
+ * thread, and so does a command written as a class once a tree holds it; many threads started together read one tree
+ * alike, and trees that they build together can hold one command; and of many that close one [Seal] together exactly
+ * one finds it open. One thread at a time writes a definition, so no case has several write one builder or one command
+ * that is still open.
  */
 class CommandDefinitionNonFunctionalTest {
 
@@ -54,6 +67,37 @@
         }
 
         assertEquals(before, tree.reading())
+    }
+
+    @Test
+    fun `a write to a command that a tree holds is refused from every other thread`() {
+        val late = listOf(LateGroup(), LateLeaf(), LateGuildLeaf())
+        val tree = treeOf { late.forEach { add(it) } }
+        val before = tree.reading()
+
+        fromManyThreads {
+            late.forEach {
+                assertFailsWith<IllegalStateException>("add of ${it.name}") { it.addMore() }
+                assertFailsWith<IllegalStateException>("a setting of ${it.name}") { it.stateHelp() }
+            }
+        }
+
+        assertEquals(before, tree.reading())
+    }
+
+    @Test
+    fun `trees built by many threads can hold one command, and each has all of it`() {
+        val films = listOf(CommandPath("films"), "d", APP, "About films", Visibility.PRIVATE, Access.Manager)
+        val search = listOf(CommandPath("films", "search"), "d", APP, null, Visibility.PRIVATE, Access.Manager)
+        val expected = listOf(films, search + TITLE + Acknowledgement.Immediate)
+
+        // As with the seals below, one build is over before the next thread has woken. Over many commands they meet.
+        repeat(ROUNDS) { round ->
+            val shared = List(COMMANDS) { Films() }
+
+            fromManyThreads { shared.map { command -> treeOf { add(command) }.facts() } }
+                .forEach { trees -> assertEquals(List(COMMANDS) { expected }, trees, "round $round") }
+        }
     }
 
     @Test
@@ -89,9 +133,13 @@
     }
 
     // Everything the tree gives out. Nodes and options compare by identity, so equal readings saw the very same ones.
-    private fun CommandTree.reading(): List<Any?> = commands + nodes.toList() + nodes.values.flatMap { node ->
+    private fun CommandTree.reading(): List<Any?> =
+        commands + nodes.toList() + nodes.values.filterIsInstance<CommandNode.Group>().flatMap { it.children } + facts()
+
+    // What each node states, without the nodes themselves, so two trees of one definition give the same.
+    private fun CommandTree.facts(): List<List<Any?>> = nodes.values.map { node ->
         listOf(node.path, node.description, node.plugin, node.help, node.visibility, node.access) + when (node) {
-            is CommandNode.Group -> node.children
+            is CommandNode.Group -> emptyList()
             is CommandNode.Leaf -> node.options + node.acknowledgement
         }
     }
@@ -114,11 +162,73 @@
         }
     }
 
+    //region Fixtures
+    private class Films : GroupCommand("films", "d") {
+        init {
+            settings.help("About films")
+            settings.visibility(Visibility.PRIVATE)
+            settings.access(Access.Manager)
+            add(Search())
+        }
+    }
+
+    private class Search : LeafCommand("search", "d") {
+        init {
+            add(TITLE)
+            settings.acknowledgement(Acknowledgement.Immediate)
+        }
+
+        override suspend fun handle(context: CommandContext) = Unit
+    }
+
+    // A command that a test can write to after it was constructed.
+    private interface Late : CommandPart {
+        val name: String
+
+        fun addMore()
+
+        fun stateHelp()
+    }
+
+    private class LateGroup : GroupCommand("group", "d"), Late {
+        init {
+            add(FunctionCommand("a", "d") { })
+        }
+
+        override fun addMore() = add(FunctionCommand("b", "d") { })
+
+        override fun stateHelp() = settings.help("late")
+    }
+
+    private class LateLeaf : LeafCommand("leaf", "d"), Late {
+        override fun addMore() {
+            add(TITLE)
+        }
+
+        override fun stateHelp() = settings.help("late")
+
+        override suspend fun handle(context: CommandContext) = Unit
+    }
+
+    private class LateGuildLeaf : GuildLeafCommand("guild-leaf", "d"), Late {
+        override fun addMore() {
+            add(TITLE)
+        }
+
+        override fun stateHelp() = settings.help("late")
+
+        override suspend fun handle(context: GuildCommandContext) = Unit
+    }
+    //endregion
+
     private companion object {
+        val TITLE = stringOption("title", "d")
+
         const val THREADS = 8
         const val ROUNDS = 100
         const val GROUPS = 10
         const val SEALS = 10_000
+        const val COMMANDS = 1_000
         const val PATIENCE_SECONDS = 30L
     }
 }
```

- One build is over before the next thread wakes, so the first case shares 1,000 commands in each of 100 rounds.
- The second case names the class and the write in its failure message.
- `reading` is split: `facts` gives what the nodes state without the nodes themselves, so that two trees of one definition can be compared.
