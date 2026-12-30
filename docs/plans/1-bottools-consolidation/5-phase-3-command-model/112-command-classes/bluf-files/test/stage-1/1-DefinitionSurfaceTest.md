# DefinitionSurfaceTest.kt (stage 1)

## What

One more case: the five command classes need no opt-in and carry no builder marker.

## Why

With the marker, a handler inside a class could not reach the class's own members without a label. A marker added by mistake would not show in the ABI dump.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionSurfaceTest.kt`
- **Integration:** reads the class files with `classFileText`, as the other cases do. Run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only. The other three cases stay as they are.

## How

```diff
@@ -3,11 +3,16 @@
 //region 1. Organization Internal
 // 1.1 Spartan Laboratories
 import com.spartanlabs.bottools.command.context.CommandContext
+import com.spartanlabs.bottools.command.definition.Command
 import com.spartanlabs.bottools.command.definition.CommandPart
 import com.spartanlabs.bottools.command.definition.CommandScope
 import com.spartanlabs.bottools.command.definition.CommandTreeBuilder
 import com.spartanlabs.bottools.command.definition.ContributionScope
+import com.spartanlabs.bottools.command.definition.FunctionCommand
+import com.spartanlabs.bottools.command.definition.GroupCommand
 import com.spartanlabs.bottools.command.definition.GroupScope
+import com.spartanlabs.bottools.command.definition.GuildLeafCommand
+import com.spartanlabs.bottools.command.definition.LeafCommand
 import com.spartanlabs.bottools.command.definition.LeafScope
 import com.spartanlabs.bottools.command.definition.LeafSettings
 import com.spartanlabs.bottools.command.definition.NodeSettings
@@ -61,6 +66,21 @@
     }
 
     @Test
+    fun `a command class needs no opt-in to extend and carries no marker`() {
+        listOf(
+            Command::class.java,
+            GroupCommand::class.java,
+            LeafCommand::class.java,
+            GuildLeafCommand::class.java,
+            FunctionCommand::class.java,
+        ).forEach { type ->
+            val text = classFileText(type)
+
+            listOf(GATE, OPT_IN, DSL).forEach { assertFalse(it in text, "${type.simpleName}: $it") }
+        }
+    }
+
+    @Test
     fun `a leaf can state an acknowledgement and a group cannot`() {
         listOf(LeafSettings::class.java, LeafScope::class.java)
             .forEach { assertTrue(it.statesAcknowledgement(), it.simpleName) }
```

- The case checks for all three names at once: the gate, the opt-in marker and `@BotToolsDsl`.
