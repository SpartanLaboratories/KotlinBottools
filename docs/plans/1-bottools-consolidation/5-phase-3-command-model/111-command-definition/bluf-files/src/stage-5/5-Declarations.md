# Declarations.kt (stage 5)

## What

A scope can now also record a mounted part, beside the nodes it declares.

## Why

`add` must only record, like every declaration, and the part has to keep its place among the nodes around it. One list of both does that.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Declarations.kt`
- **Integration:** adds `MountedPart` and `ScopeRecord.add`; the expansion (this stage) runs what was recorded.
- **Impact:** internal. No ABI lines. Changes the stage 3 file: the list's type widens from node declarations to all declarations.

## How

```diff
@@ -9,8 +9,18 @@ import com.spartanlabs.bottools.command.option.OptionKey
 import com.spartanlabs.bottools.id.PluginId
 //endregion
 
+/** What a scope records: a command or a group, or a part that was mounted. */
+internal sealed interface Declaration
+
+/**
+ * A ready-made part as it was mounted. It has not declared anything yet.
+ *
+ * @property part the part.
+ */
+internal class MountedPart(val part: CommandPart) : Declaration
+
 /** A command or a group as it was declared. */
-internal sealed interface NodeDeclaration {
+internal sealed interface NodeDeclaration : Declaration {
 
     /** The last word of its path. */
     val name: String
@@ -30,10 +40,10 @@ internal sealed interface NodeDeclaration {
 @OptIn(ExperimentalForInheritanceBotToolsApi::class)
 internal class ScopeRecord(private val seal: Seal) : CommandScope {
 
-    private val declared = mutableListOf<NodeDeclaration>()
+    private val declared = mutableListOf<Declaration>()
 
     /** What was declared so far. */
-    val declarations: List<NodeDeclaration> get() = declared
+    val declarations: List<Declaration> get() = declared
 
     override fun leaf(name: String, description: String, block: LeafScope<CommandContext>.() -> Unit) =
         declare(LeafDeclaration(name, description, seal, LeafFunction::AnyPlace), block)
@@ -44,6 +54,11 @@ internal class ScopeRecord(private val seal: Seal) : CommandScope {
     override fun group(name: String, description: String, block: GroupScope.() -> Unit) =
         declare(GroupDeclaration(name, description, seal), block)
 
+    override fun add(vararg parts: CommandPart) {
+        seal.checkOpen()
+        parts.mapTo(declared, ::MountedPart)
+    }
+
     // Recorded once its block has returned: a block that throws leaves nothing behind.
     private fun <N : NodeDeclaration> declare(node: N, block: N.() -> Unit) {
         declared += seal.whileOpen { node.apply(block) }
```

- `Declaration` is the new common root of a node declaration and a mounted part.
- `NodeDeclaration` now extends it.
- `add` asks the seal first, then wraps each part without running it.
