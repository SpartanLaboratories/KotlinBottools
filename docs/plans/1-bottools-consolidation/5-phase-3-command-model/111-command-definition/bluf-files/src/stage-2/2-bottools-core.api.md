# bottools-core.api (stage 2)

## What

The ABI dump, the generated list of the public declarations. Stage 2 adds 16 lines for the two contexts.

## Why

`apiCheck` fails until the dump matches the compiled classes, and the diff shows whether the handler's public surface is what was meant.

## Where

- **Location:** `bottools-core/api/bottools-core.api`
- **Integration:** regenerated with `./gradlew :bottools-core:apiDump` after stage 1's lines are in.
- **Impact:** lines are only added: 998 to 1014. `BoundArguments` is internal and does not appear.

## How

```diff
+public abstract interface class com/spartanlabs/bottools/command/context/CommandContext {
+	public abstract fun get (Lcom/spartanlabs/bottools/command/option/Option;)Ljava/lang/Object;
+	public abstract fun getInvocation ()Lcom/spartanlabs/bottools/command/Invocation;
+	public abstract fun getInvokedAs ()Lcom/spartanlabs/bottools/command/CommandPath;
+	public abstract fun getInvoker-3dRE99s ()J
+	public abstract fun getLocation ()Lcom/spartanlabs/bottools/command/InvocationLocation;
+	public abstract fun getPath ()Lcom/spartanlabs/bottools/command/CommandPath;
+	public abstract fun getPlugin-LuoP7Ww ()Ljava/lang/String;
+	public abstract fun optional-IoAF18A (Lcom/spartanlabs/bottools/command/option/OptionalOption;)Ljava/lang/Object;
+}
+
+public abstract interface class com/spartanlabs/bottools/command/context/GuildCommandContext : com/spartanlabs/bottools/command/context/CommandContext {
+	public abstract fun getLocation ()Lcom/spartanlabs/bottools/command/InvocationLocation$Guild;
+	public synthetic fun getLocation ()Lcom/spartanlabs/bottools/command/InvocationLocation;
+}
```

- The second `getLocation` of `GuildCommandContext`, marked `synthetic`, is the bridge the compiler makes for a narrowed return type.
- `optional-IoAF18A` carries a suffix because it returns a `Result`, which changes the name in the compiled class.
