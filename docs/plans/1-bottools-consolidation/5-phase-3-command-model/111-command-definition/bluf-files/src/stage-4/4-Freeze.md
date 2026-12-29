# Freeze.kt (stage 4)

## What

`freeze` now applies the rules first, and makes a tree only if nothing is broken.

## Why

Until this stage a faulty definition gives a wrong tree or an exception. From here on, a tree that exists is a sound one, and everything built on it can rely on that.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Freeze.kt`
- **Integration:** uses `violationsOf`, `MODEL_RULES` and `CommandDefinitionFailure` (this stage). `CommandTreeBuilder.build` calls it unchanged.
- **Impact:** internal. No ABI lines. Only this function of the stage 3 file changes; `frozen` gains a comment saying why `single()` is now safe.

## How

```diff
@@ -6,20 +6,26 @@ import com.spartanlabs.bottools.command.Acknowledgement
 //endregion
 
 /**
- * Lays a definition out and makes its tree.
+ * Lays a definition out, applies the rules and makes its tree.
  *
  * @param contributions what each plugin contributed, in order.
  * @param acknowledgement the mode of every command that states none.
- * @return the tree.
+ * @return the tree, or a failure holding a [CommandDefinitionFailure] with every violation found.
  */
 internal fun freeze(
     contributions: List<ContributionDeclaration>,
     acknowledgement: Acknowledgement,
 ): Result<CommandTree> {
     val definition = ExpandedDefinition(contributions.map(Expansion(acknowledgement)::expanded))
-    return Result.success(CommandTree(definition.commands.map { it.frozen() }))
+    val violations = violationsOf(definition, MODEL_RULES)
+    return if (violations.isEmpty()) {
+        Result.success(CommandTree(definition.commands.map { it.frozen() }))
+    } else {
+        Result.failure(CommandDefinitionFailure(violations))
+    }
 }
 
+// Only a definition that keeps every rule is frozen, so a leaf has exactly one function here.
 private fun ExpandedNode.frozen(): CommandNode = when (this) {
     is ExpandedGroup -> CommandNode.Group(facts, scope.nodes.map { it.frozen() })
     is ExpandedLeaf -> CommandNode.Leaf(facts, options, acknowledgement, functions.single())
```

- The whole definition is expanded before any rule runs, so all faults are found in one pass.
- The result is either the tree or the failure with every violation, never a partial tree.
