# bottools-core.api (stage 1)

## What

The ABI dump, the generated list of the public declarations. It gains the five classes in 30 lines.

## Why

`apiCheck` compares the compiled classes with it. Reading it shows that nothing internal became public.

## Where

- **Location:** `bottools-core/api/bottools-core.api`
- **Integration:** regenerated with `./gradlew :bottools-core:apiDump`. [Stage 3](../../../plan.md#512-stages) tests the open classes against it.
- **Impact:** lines are only added: 1099 to 1129.

## How

```diff
@@ -132,6 +132,12 @@
 	public synthetic fun getLocation ()Lcom/spartanlabs/bottools/command/InvocationLocation;
 }
 
+public abstract class com/spartanlabs/bottools/command/definition/Command : com/spartanlabs/bottools/command/definition/CommandPart {
+	public final fun declare (Lcom/spartanlabs/bottools/command/definition/CommandScope;)V
+	public final fun getDescription ()Ljava/lang/String;
+	public final fun getName ()Ljava/lang/String;
+}
+
 public final class com/spartanlabs/bottools/command/definition/CommandDefinitionFailure : com/spartanlabs/bottools/failure/BotToolsException {
 	public fun equals (Ljava/lang/Object;)Z
 	public final fun getViolations ()Ljava/util/List;
@@ -199,7 +205,31 @@
 public abstract interface class com/spartanlabs/bottools/command/definition/ContributionScope : com/spartanlabs/bottools/command/definition/CommandScope {
 }
 
+public final class com/spartanlabs/bottools/command/definition/FunctionCommand : com/spartanlabs/bottools/command/definition/Command {
+	public fun <init> (Ljava/lang/String;Ljava/lang/String;[Lcom/spartanlabs/bottools/command/option/OptionKey;Lkotlin/jvm/functions/Function2;)V
+}
+
+public abstract class com/spartanlabs/bottools/command/definition/GroupCommand : com/spartanlabs/bottools/command/definition/Command {
+	public fun <init> (Ljava/lang/String;Ljava/lang/String;)V
+	protected final fun add ([Lcom/spartanlabs/bottools/command/definition/CommandPart;)V
+	protected final fun getSettings ()Lcom/spartanlabs/bottools/command/definition/NodeSettings;
+}
+
 public abstract interface class com/spartanlabs/bottools/command/definition/GroupScope : com/spartanlabs/bottools/command/definition/CommandScope, com/spartanlabs/bottools/command/definition/NodeSettings {
+}
+
+public abstract class com/spartanlabs/bottools/command/definition/GuildLeafCommand : com/spartanlabs/bottools/command/definition/Command {
+	public fun <init> (Ljava/lang/String;Ljava/lang/String;)V
+	protected final fun add (Lcom/spartanlabs/bottools/command/option/OptionKey;)Lcom/spartanlabs/bottools/command/option/OptionKey;
+	protected final fun getSettings ()Lcom/spartanlabs/bottools/command/definition/LeafSettings;
+	protected abstract fun handle (Lcom/spartanlabs/bottools/command/context/GuildCommandContext;Lkotlin/coroutines/Continuation;)Ljava/lang/Object;
+}
+
+public abstract class com/spartanlabs/bottools/command/definition/LeafCommand : com/spartanlabs/bottools/command/definition/Command {
+	public fun <init> (Ljava/lang/String;Ljava/lang/String;)V
+	protected final fun add (Lcom/spartanlabs/bottools/command/option/OptionKey;)Lcom/spartanlabs/bottools/command/option/OptionKey;
+	protected final fun getSettings ()Lcom/spartanlabs/bottools/command/definition/LeafSettings;
+	protected abstract fun handle (Lcom/spartanlabs/bottools/command/context/CommandContext;Lkotlin/coroutines/Continuation;)Ljava/lang/Object;
 }
 
 public abstract interface class com/spartanlabs/bottools/command/definition/LeafScope : com/spartanlabs/bottools/command/definition/LeafSettings {
```

- `handle` ends in a `Continuation` and returns `Object`. That is how a `suspend` function looks to the JVM.
- No getter named `getDeclaration$…` may appear.
