# Definitions.kt (stage 4)

## What

Two more shared helpers: the violations of one contribution, and the violations of a refused result.

## Why

Almost every rule test has to get from a result to its list of violations. In one place, the helper also asserts that the failure is of the right type.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/command/definition/Definitions.kt`
- **Integration:** used by the rule, failure, part and message tests. It needs `CommandViolation` and `CommandDefinitionFailure`, which is why it could not come in stage 3.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

```diff
@@ -3,9 +3,11 @@ package com.spartanlabs.testing.support.bottools.command.definition
 //region 1. Organization Internal
 // 1.1 Spartan Laboratories
 import com.spartanlabs.bottools.command.CommandPath
+import com.spartanlabs.bottools.command.definition.CommandDefinitionFailure
 import com.spartanlabs.bottools.command.definition.CommandNode
 import com.spartanlabs.bottools.command.definition.CommandScope
 import com.spartanlabs.bottools.command.definition.CommandTree
+import com.spartanlabs.bottools.command.definition.CommandViolation
 import com.spartanlabs.bottools.command.definition.ContributionScope
 import com.spartanlabs.bottools.command.definition.commandTree
 import com.spartanlabs.bottools.id.PluginId
@@ -31,6 +33,24 @@ internal val MUSIC: PluginId = PluginId("music")
 internal fun treeOf(block: ContributionScope.() -> Unit): CommandTree =
     commandTree { contribute(APP, block) }.getOrThrow()
 
+/**
+ * The violations of one contribution for [APP]. The test fails if the definition is taken.
+ *
+ * @param block declares the commands.
+ * @return the violations, in the order they are reported.
+ */
+internal fun faultsOf(block: ContributionScope.() -> Unit): List<CommandViolation> =
+    commandTree { contribute(APP, block) }.violations()
+
+/**
+ * The violations a refused definition lists. The test fails if the definition was taken.
+ *
+ * @receiver what building the definition gave.
+ * @return the violations, in the order they are reported.
+ */
+internal fun Result<CommandTree>.violations(): List<CommandViolation> =
+    assertIs<CommandDefinitionFailure>(exceptionOrNull()).violations
+
 /**
  * The leaf at the path of these words. The test fails if no leaf stands there.
  *
```

- The two imports join the others at the top of the file.
- `violations` fails the test if the result is a success or holds another failure.
