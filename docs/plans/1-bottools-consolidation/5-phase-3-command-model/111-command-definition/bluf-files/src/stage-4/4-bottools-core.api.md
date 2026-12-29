# bottools-core.api (stage 4)

## What

The ABI dump, the generated list of the public declarations. Stage 4 adds 15 lines for the violation and the failure.

## Why

`apiCheck` fails until the dump matches. The added lines also show that neither type has a public constructor.

## Where

- **Location:** `bottools-core/api/bottools-core.api`
- **Integration:** regenerated with `./gradlew :bottools-core:apiDump`.
- **Impact:** lines are only added: 1079 to 1094. The rules are internal and do not appear.

## How

```diff
+public final class com/spartanlabs/bottools/command/definition/CommandDefinitionFailure : com/spartanlabs/bottools/failure/BotToolsException {
+	public fun equals (Ljava/lang/Object;)Z
+	public final fun getViolations ()Ljava/util/List;
+	public fun hashCode ()I
+}
+
+public final class com/spartanlabs/bottools/command/definition/CommandViolation {
+	public fun equals (Ljava/lang/Object;)Z
+	public final fun getMessage ()Ljava/lang/String;
+	public final fun getPath ()Lcom/spartanlabs/bottools/command/CommandPath;
+	public final fun getPlugin-LuoP7Ww ()Ljava/lang/String;
+	public fun hashCode ()I
+	public fun toString ()Ljava/lang/String;
+}
```

- The failure's block stands before `CommandNode`, the violation's after `CommandTreeBuilderKt`: the dump is sorted by name.
