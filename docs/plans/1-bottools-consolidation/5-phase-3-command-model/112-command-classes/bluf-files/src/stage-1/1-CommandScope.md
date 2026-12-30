# CommandScope.kt (stage 1)

## What

The KDoc of `add` now says that it also mounts commands written as classes.

## Why

`add` is how a class gets into a definition, so its own page has to say it.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandScope.kt`
- **Integration:** describes `CommandScope.add`; no signature changes.
- **Impact:** documentation only. No ABI lines.

## How

```diff
@@ -52,8 +52,8 @@
     public fun group(name: String, description: String, block: GroupScope.() -> Unit)
 
     /**
-     * Mounts ready-made parts, in order. The commands of a part stand where it is mounted. A part can be mounted any
-     * number of times, here and elsewhere.
+     * Mounts ready-made parts, and commands written as classes, in order. The commands of a part stand where it is
+     * mounted. A part can be mounted any number of times, here and elsewhere.
      *
      * A part declares its commands when the tree is built, and not in this call.
      *
```

- No code changes.
