# CommandPart.kt (stage 1)

## What

One sentence of KDoc: every command written as a class is a part too.

## Why

A reader who finds `CommandPart` first should learn that the class style exists.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandPart.kt`
- **Integration:** links to `Command`.
- **Impact:** documentation only. No ABI lines.

## How

```diff
@@ -6,6 +6,8 @@
  *
  * It is mounted any number of times, and each place gets commands of its own, which belong to the plugin that mounts it
  * there. A part does not state the path of the group it is mounted in: a handler reads its own from its context.
+ *
+ * Every command written as a class is a part too: see [Command].
  *
  * ```kotlin
  * val credits = CommandPart {
```

- No code changes.
