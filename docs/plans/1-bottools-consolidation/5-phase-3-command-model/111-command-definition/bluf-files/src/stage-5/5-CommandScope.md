# CommandScope.kt (stage 5)

## What

`CommandScope` gains `add`, which mounts ready-made parts.

## Why

Without it a part can be written and not used. Because `add` is on the common scope, a part fits at the top of a plugin's block, in a group, or inside another part.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandScope.kt`
- **Integration:** takes `CommandPart`; implemented by `ScopeRecord`, and by the group and contribution declarations through delegation.
- **Impact:** public, Stable Core to call, Experimental to implement. 1 line of the ABI dump. A new abstract member on a gated interface of stage 3; nothing is released, so nothing breaks.

## How

```diff
@@ -50,6 +50,17 @@ public interface CommandScope {
      * @throws IllegalStateException if the definition has been built, or if [block] builds it.
      */
     public fun group(name: String, description: String, block: GroupScope.() -> Unit)
+
+    /**
+     * Mounts ready-made parts, in order. The commands of a part stand where it is mounted. A part can be mounted any
+     * number of times, here and elsewhere.
+     *
+     * A part declares its commands when the tree is built, and not in this call.
+     *
+     * @param parts the parts.
+     * @throws IllegalStateException if the definition has been built.
+     */
+    public fun add(vararg parts: CommandPart)
 }
 
 /**
```

- The line joins `leaf`, `guildLeaf` and `group` inside the interface.
- `vararg` takes several parts at once, mounted in the order given.
