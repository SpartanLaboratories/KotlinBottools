# Expansion.kt (stage 5)

## What

The expansion now runs mounted parts and puts what they declare where they stood, with a limit on how deep parts can nest.

## Why

A part is only a function until someone calls it. And a part that adds itself would otherwise recurse until the stack overflows, at start-up, with no useful message.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Expansion.kt`
- **Integration:** calls `CommandPart.declare` with a fresh `ScopeRecord` and `Seal` (stage 3).
- **Impact:** internal. No ABI lines. Replaces one function of the stage 3 file and adds three, with two constants.

## How

```diff
@@ -9,7 +9,8 @@ import com.spartanlabs.bottools.id.PluginId
 //endregion
 
 /**
- * Lays a definition out and resolves the settings of each node from its own and those above it.
+ * Lays a definition out: runs its parts, and resolves the settings of each node from its own and those above it. What a
+ * part throws passes through.
  *
  * @param acknowledgement the mode of every command that states none.
  */
@@ -24,8 +25,11 @@ internal class Expansion(private val acknowledgement: Acknowledgement) {
     fun expanded(contribution: ContributionDeclaration): ExpandedContribution =
         ExpandedContribution(contribution.plugin, expanded(contribution.commands, contribution.plugin, within = null))
 
-    private fun expanded(scope: ScopeRecord, plugin: PluginId, within: NodeFacts?): ExpandedScope =
-        ExpandedScope(scope.declarations.map { expanded(it, plugin, within) })
+    private fun expanded(scope: ScopeRecord, plugin: PluginId, within: NodeFacts?): ExpandedScope {
+        val flattened = scope.declarations.map { it.nodes(nesting = 0) }
+        val nodes = flattened.filterNotNull().flatten().map { expanded(it, plugin, within) }
+        return ExpandedScope(nodes, cut = if (null in flattened) NESTED_TOO_DEEP else null)
+    }
 
     private fun expanded(node: NodeDeclaration, plugin: PluginId, within: NodeFacts?): ExpandedNode {
         val facts = facts(node, plugin, within)
@@ -55,8 +59,34 @@ internal class Expansion(private val acknowledgement: Acknowledgement) {
         visibility = node.settings.visibility ?: within?.visibility ?: Visibility.PUBLIC,
         access = within?.access?.combinedWith(node.settings.access) ?: node.settings.access,
     )
+
+    // null where parts nest too deep. That drops the whole outermost part, so a part without an end stops there.
+    private fun Declaration.nodes(nesting: Int): List<NodeDeclaration>? = when (this) {
+        is NodeDeclaration -> listOf(this)
+        is MountedPart -> if (nesting == NESTED_PARTS) null else part.declared().allNodes(nesting + 1)
+    }
+
+    private fun List<Declaration>.allNodes(nesting: Int): List<NodeDeclaration>? =
+        flatMap { it.nodes(nesting) ?: return null }
+
+    private fun CommandPart.declared(): List<Declaration> {
+        val seal = Seal()
+        val scope = ScopeRecord(seal)
+        // The scope closes even when declare throws, so one that the part kept takes nothing more.
+        try {
+            scope.declare()
+        } finally {
+            seal.close()
+        }
+        return scope.declarations
+    }
 }
 
 // Discord nests a command, a group and a subcommand, and nothing deeper.
 private const val LEVELS = 3
+
+// The bound stops a part that mounts itself, or a factory without an end. No real definition is taken to nest so deep.
+private const val NESTED_PARTS = 16
+
+private const val NESTED_TOO_DEEP = "A part is mounted in itself, or parts are nested more than $NESTED_PARTS deep"
 private const val GROUP_TOO_DEEP = "The group is at the third level, where only a leaf can stand"
```

- A scope is flattened first: each part is replaced by what it declared, then each node is expanded.
- `nodes` returns `null` past 16 parts mounted directly in one another. The outermost part is then dropped as a whole and the scope is marked, which a rule reports.
- `allNodes` returns at the first such `null`, so a part that adds itself twice still stops after one chain.
- `declared` gives each run its own seal and closes it in `finally`, so a part that keeps its scope and writes later gets an exception.
- What `declare` throws is not caught and comes out of `build()`.
