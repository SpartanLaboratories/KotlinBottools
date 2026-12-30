# Declarations.kt (stage 1)

## What

`ScopeRecord` gains one internal function, `record`, which takes a finished declaration.

## Why

A block creates its declaration inside the scope. A class arrives with one already filled, and there was no way to put that in.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Declarations.kt`
- **Integration:** called by `Command.declare` while the tree is built.
- **Impact:** internal. No ABI lines. This is the only code added to an existing file of the definitions.

## How

```diff
@@ -59,6 +59,17 @@
         parts.mapTo(declared, ::MountedPart)
     }
 
+    /**
+     * Records a command that holds its own declaration: one written as a class.
+     *
+     * @param node what the command declared.
+     * @throws IllegalStateException if the seal is closed.
+     */
+    fun record(node: NodeDeclaration) {
+        seal.checkOpen()
+        declared += node
+    }
+
     // Recorded once its block has returned: a block that throws leaves nothing behind.
     private fun <N : NodeDeclaration> declare(node: N, block: N.() -> Unit) {
         declared += seal.whileOpen { node.apply(block) }
@@ -66,7 +77,7 @@
 }
 
 /**
- * A group as it was declared. It is the scope its block writes to.
+ * A group as it was declared. It is the scope its block writes to, and it holds what a [GroupCommand] states.
  *
  * @property children what was declared in it.
  */
@@ -90,7 +101,8 @@
 }
 
 /**
- * A command with a handler as it was declared. It is the scope its block writes to.
+ * A command with a handler as it was declared. It is the scope its block writes to, and it holds what a command written
+ * as a class states.
  *
  * @param C the context its handler gets.
  */
```

- `record` refuses a write once the scope is closed, as `add` does.
- The other two edits are KDoc: the group and leaf records also hold what a class states.
