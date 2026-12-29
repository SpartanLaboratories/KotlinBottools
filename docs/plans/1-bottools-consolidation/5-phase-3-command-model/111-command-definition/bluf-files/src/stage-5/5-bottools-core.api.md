# bottools-core.api (stage 5)

## What

The ABI dump, the generated list of the public declarations. Stage 5 adds 5 lines: `CommandPart` and `CommandScope.add`.

## Why

`apiCheck` fails until the dump matches. After this stage the dump is complete for this change.

## Where

- **Location:** `bottools-core/api/bottools-core.api`
- **Integration:** regenerated with `./gradlew :bottools-core:apiDump`.
- **Impact:** lines are only added: 1094 to 1099.

## How

```diff
+public abstract interface class com/spartanlabs/bottools/command/definition/CommandPart {
+	public abstract fun declare (Lcom/spartanlabs/bottools/command/definition/CommandScope;)V
+}
+
 public abstract interface class com/spartanlabs/bottools/command/definition/CommandScope {
+	public abstract fun add ([Lcom/spartanlabs/bottools/command/definition/CommandPart;)V
```

- `add` takes an array, which is what `vararg` compiles to.
- The line starting with a space is unchanged; it shows which block `add` joins.
