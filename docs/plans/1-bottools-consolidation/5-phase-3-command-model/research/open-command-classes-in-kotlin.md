# An open class hierarchy of command definitions in Kotlin

- **For:** SpartanLaboratories/KotlinBottools#5
- **Date read:** 2026-12-28
- **Applies to:** Kotlin 2.5.0 (language and API version 2.5), released 2026-12-02; consumers on Kotlin 2.4.0 or newer;
  Java 21; binary-compatibility-validator 0.18.2; detekt 2.0.0-alpha.7.
- **Not measured:** no Kotlin compiler was available. Behaviour read from specifications and compiler sources is cited;
  anything derived from them is marked **inference**.

## 1. Question

How is the public, consumer-extended hierarchy of command definitions (a base command, a property command, a
one-function command, the context-menu commands) made safe, idiomatic and able to evolve?

An answer meets these requirements: no open member is read, and `this` is handed to no other object, before the
subclass's constructor has finished; a subclass adds ready-made parts in its `init`; a command object holds a definition
and never an invocation; a name Discord shows is explicit text; and it is known which later additions to a released
class break a subclass at compile time, at link time or silently.

## 2. Bottom line

- **Name and description are base-constructor arguments; everything else is a call in property initialisers or `init`
  to `final` base members that write only into base state.** The base reads nothing open during construction. The one
  overridable member is an `abstract suspend` handler that takes the context as a **parameter**. A constructor cannot
  call a `suspend` function, so the compiler itself stops the base from calling it too early.
- **Close the member set of the open classes at `1.0.0`.** A member added later can stop a consumer's class compiling,
  stop it loading (`IncompatibleClassChangeError`), or, if `open`, be silently overridden by an unrelated method of the
  same signature. Put later growth on a `final` object reached through one `protected` property (`settings.…`), on
  top-level factories, or in extensions. Add no constructor parameter and no second abstract member.
- **Spell the addition as a named function, `add(get, set, clear)`,** the same verb for options. `this + clear` can be
  written, but `plus` reads as making a new value; `+clear` is lost without a trace if the `+` is dropped;
  `this += clear` is the best operator form if an operator is wanted.
- **Options are plain `val`s initialised through `add(factory(...))`,** with explicit names. Delegates are not used.
- **Offer the classes plainly `abstract`, with no `@SubclassOptInRequired`,** and close the common root with an
  `internal` constructor. `add` and settings calls throw after the tree is frozen. No compiler or detekt check keeps
  invocation data off the object or guards initialisation order in a consumer's code; the design and a test do.
- **Tier:** not Supported Extension, since defining commands is core. Stable Core can be honoured if the member set is
  closed. Whether the classes start Experimental until something has been built on them is not settled by evidence.

## 3. Findings

Tiers: **consensus** = specification, standard or official documentation; **practice** = what mature libraries visibly
do; **opinion** = one source; **inference** = derived here, untested.

### F1. The old classes break exactly the initialisation rules (the repository at `265db47`)

- `Command`'s `init` calls `setHelpMessage()`, which writes the `open var helpMessage`, and the open
  `generateSlashCommandData()`, which reads the `open val description`.
- `SubCommand`'s first `init` hands `this` to the parent (`parent.addSubCommand(this)`), whose method reads it; its second
  reads the open `description` before a leaf subclass is built.
- `PropertyCommand` calls `add()` from `init` only `if (this::class == PropertyCommand::class)`, and
  `TargetablePropertyCommand` calls it again from its own `init`: registration ran before the subclass had finished
  configuring.
- `Command` keeps the invocation (`guild`, `member`, `channel`, `args`, `reply`, events) in its fields.

### F2. Initialisation order, and what checks it (consensus; the tool survey is practice)

- The base is initialised first; then the derived class's property initialisers and `init` blocks run in textual order
  ([inheritance](https://github.com/JetBrains/kotlin-web-site/blob/1c0bacf795bdbe9f3f652bb071b6d2e36355c2ea/docs/topics/inheritance.md),
  [spec, classifier initialization](https://github.com/Kotlin/kotlin-spec/blob/0f762a2314a9304e4b3fc386b1aceef1d56c7e4c/docs/src/md/kotlin.core/declarations.md)).
  A property read early, directly or through a method, has an unspecified value.
- So base state is ready for every call a subclass's initialiser makes, and calls in `init` that write into it are safe.
  The hazard left inside one class is declaration order: a helper called in `init` that reads a property declared below.
- **Compiler:** the FIR diagnostic list at `v2.5.0` has `UNINITIALIZED_VARIABLE` (direct access) and nothing for a leaked
  `this` or an open member used in a constructor
  ([`FirErrors.kt`](https://github.com/JetBrains/kotlin/blob/v2.5.0/compiler/fir/checkers/gen/org/jetbrains/kotlin/fir/analysis/diagnostics/FirErrors.kt)).
- **IDE:** IntelliJ describes a "Leaking 'this' in constructor" inspection covering non-final access, non-final calls and
  `this` as an argument. Its description is in the tree, but its name is not in the K2 inspection descriptor at the commit
  read ([description](https://github.com/JetBrains/intellij-community/blob/ad9470b2654ccf0c1f52b28f965689f8049c54eb/plugins/kotlin/code-insight/descriptions/resources-en/inspectionDescriptions/LeakingThis.html)).
  Do not count on a consumer's IDE to warn.
- **detekt 2.0.0-alpha.7:** no rule for a leaked `this` or an open member in a constructor. `PropertyUsedBeforeDeclaration`
  catches the declaration-order hazard, including through private functions; it is off by default and needs type
  resolution ([source](https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-rules-potential-bugs/src/main/kotlin/dev/detekt/rules/potentialbugs/PropertyUsedBeforeDeclaration.kt)).
  `2.0.0-alpha.8` (2026-12-11) adds one rule, unrelated.

### F3. Where a subclass states its definition

| Form | Order safety | Evolution | Verdict |
|---|---|---|---|
| Base-constructor arguments | Safe: values | A new parameter breaks old binaries (F6) | Name and description only |
| Calls in initialisers and `init` to final members | Safe: base is built | Growth can go elsewhere | **Recommended** |
| Overridable members read at freeze | Safe only if the base never reads them in its constructor, which nothing enforces | Every one is a name in the consumer's class; a later one can be overridden by accident | Handler only |
| Hook called after construction (`setup()`) | Safe | One more open member | Not needed: parts are added in `init` |
| Lambda passed to the base constructor and run there | **Unsafe**: runs before the subclass exists, and reaches the base's open members | | Rejected |

A lambda that the base only **stores** (the one-function command's handler) is safe.

### F4. The spelling of adding a part

| Spelling | For | Against |
|---|---|---|
| `this + clear` (`operator fun plus` that changes `this`) | Short; matches the old `this + Option(...)` | `plus` is what `a += b` falls back to as `a = a + b`, so it reads as producing a value (inference). Needs the written `this`. A `Unit` result makes an odd `plus`; a returned `this` invites `val x = this + clear` as if a copy. One part per operator. |
| `this += clear` (`plusAssign`) | The operator Kotlin defines for in-place addition; must return `Unit`; with no `plus` declared there is no ambiguity and `this` needs not be assignable (spec expansion; inference, not compiled) | Looks like reassigning `this`; rare in a class body; one part per line |
| `+clear` (`unaryPlus` declared in the base for parts) | Familiar from HTML-style builders | A dropped `+` leaves a bare expression that adds nothing (whether the compiler warns for a property read is unverified). detekt's `UnusedUnaryOperator` covers the opposite slip, a `+` stranded from its expression. One more member. |
| `add(clear)` | Says what it does; `vararg`; overloads for options and child commands; no operator rules to learn | One word longer; reserves the name `add` |

Sources: [augmented assignment](https://github.com/JetBrains/kotlin-web-site/blob/1c0bacf795bdbe9f3f652bb071b6d2e36355c2ea/docs/topics/operator-overloading.md),
[spec, operator assignments](https://github.com/Kotlin/kotlin-spec/blob/0f762a2314a9304e4b3fc386b1aceef1d56c7e4c/docs/src/md/kotlin.core/statements.md).
No official rule forbids a mutating `plus`; the nearest is the convention against mutating `infix` functions
([coding conventions](https://github.com/JetBrains/kotlin-web-site/blob/1c0bacf795bdbe9f3f652bb071b6d2e36355c2ea/docs/topics/coding-conventions.md)).
New in 2.5.0: the unused-return-value checker is stable and on in `check` mode, reporting ignored results of marked
functions ([release notes](https://github.com/JetBrains/kotlin-web-site/blob/1c0bacf795bdbe9f3f652bb071b6d2e36355c2ea/docs/topics/whatsnew/whatsnew25.md)).
`add(option)` returns its argument, so the library must not mark it as must-use.

### F5. The handler: parameter, not member extension

- `protected abstract suspend fun CommandContext.handle()` puts two implicit receivers in the body: the context and the
  command. `this` means the context, and the command's members stay reachable, `add` included.
- If both types ever carry the same `@DslMarker`, only the highest-priority implicit receiver is available
  ([spec](https://github.com/Kotlin/kotlin-spec/blob/0f762a2314a9304e4b3fc386b1aceef1d56c7e4c/docs/src/md/kotlin.core/overload-resolution.md)),
  so the handler could no longer name the class's own option properties without `this@Name` (inference). The context is
  to carry a marker (`idiomatic-kotlin-api-shape.md` §3 F2).
- `handle(context: CommandContext)` has none of this, and the builder's `suspend CommandContext.() -> Unit` still
  adapts to it: `handler(context)`.

### F6. What a later addition does to a consumer's subclass (consensus for the rules; the cases are inference from them)

"Same signature" is the same name and parameters.

| Added to a released open class | Consumer recompiles | Old consumer binary on the new library |
|---|---|---|
| `final` public or protected function, same signature and return type as a subclass's | Error: hides a member; `override` then hits "is final" | `IncompatibleClassChangeError` when the class loads (not if the subclass's method is private) |
| `open` function, same signature and return type | Error: needs `override` | **Silent:** the subclass's method now overrides; library calls run consumer code |
| `abstract` member | Error: not implemented | `AbstractMethodError` when called |
| Function with the same signature, another return type | Error | Links: the descriptors differ |
| Property `title` | Error against a `title` or `getTitle()` in the subclass | As the first two rows, by the getter's signature |
| Member matching nothing in the class, but matching a top-level name the class body uses unqualified | **Silent:** the member now wins | Unaffected |
| Constructor parameter, even with a default | Compiles if appended | `NoSuchMethodError` on construction |
| `internal` (name-mangled) or `private` member | None | None |
| Extension function on the base | None; a consumer's member of that signature wins | None |
| `open` changed to `final` | Error | `IncompatibleClassChangeError` |

Sources: [JVMS 21 §5.3.5, §5.4.5](https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-5.html),
[JLS 21 §13.4.17](https://docs.oracle.com/javase/specs/jls/se21/html/jls-13.html),
[`FirOverrideChecker.kt`](https://github.com/JetBrains/kotlin/blob/v2.5.0/compiler/fir/checkers/src/org/jetbrains/kotlin/fir/analysis/checkers/declaration/FirOverrideChecker.kt),
[overload priority](https://github.com/Kotlin/kotlin-spec/blob/0f762a2314a9304e4b3fc386b1aceef1d56c7e4c/docs/src/md/kotlin.core/overload-resolution.md),
[internal mangling](https://github.com/JetBrains/kotlin-web-site/blob/1c0bacf795bdbe9f3f652bb071b6d2e36355c2ea/docs/topics/jvm/java-to-kotlin-interop.md),
[library guidelines, backward compatibility](https://github.com/Kotlin/api-guidelines/blob/2f1eec4daebb3fc48d44c701fcaaa23cd0d19996/docs/topics/api-guidelines-backward-compatibility.md).

- `@IntroducedAt`, stable since 2.5.0, generates the hidden overloads for a new optional parameter
  ([source](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/stdlib/src/kotlin/annotations/VersionOverloads.kt)).
  It is not allowed on non-final methods. Whether it covers a subclass's defaulted `super(...)` call is unverified.
- **Validator 0.18.2** records public and protected members with their `final`/`abstract` flags and descriptors, and
  `apiCheck` fails on any difference until the dump is renewed. It does not say which additions break subclasses: an
  added line inside an open class looks like any other. Its README's list of binary-incompatible changes does not
  mention adding a member ([README](https://github.com/Kotlin/binary-compatibility-validator/blob/0.18.2/README.md)).
  The dump records nothing of `@SubclassOptInRequired`
  (`implementation-opt-in-and-binary-surface.md` §3 F3).

### F7. Options as members of the class

- A factory call in a property initialiser enters the option into an already-built base list, in declaration order. No
  `this` leaves the object and nothing open is read.
- A **delegate** adds nothing once the name is explicit, makes the property look as if it held a value, and with
  `by lazy` would never register. Clikt's delegates do hold the parsed value on the command object, which is why its
  command objects cannot serve two invocations at once (§4).
- A **separate registration call** (`val city = stringOption(...)` then `options(city)`) can be forgotten, and then
  `context[city]` fails only when the command runs. `val city = add(stringOption(...))` cannot be half done.

### F8. Keeping invocation data off the shared object

- Kotlin cannot forbid a `var` in a subclass, and no detekt rule listed at `2.0.0-alpha.7` does. A rule written for this
  repository would not run on a consumer's code.
- A handler object per invocation moves the problem only if the library controls its construction; Kord Extensions does
  this for `Arguments` (`idiomatic-kotlin-api-shape.md` §3 F3). A definition object plus a context gets the same result
  with less surface.
- What remains: the context carries all invocation data and is the only thing the library hands out; the definition is
  sealed at freeze, so `add` inside a handler throws; KDoc states the rule; and a test runs many invocations of one
  definition at once.

### F9. How subclassing is offered

- `@SubclassOptInRequired` applies to open and abstract classes
  ([`OptIn.kt`](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/stdlib/src/kotlin/annotations/OptIn.kt)). On a
  class every command extends it would put an opt-in on every command a consumer writes, to warn of a risk the closed
  member set removes. It stays right for `CommandContext`.
- `@SupportedExtension` marks a likely but non-core need with the Stable Core promise (organisation rule R-131). Defining
  commands is core, so the marker does not describe these classes.

## 4. How comparable projects do it

| Project | Shape | What it shows |
|---|---|---|
| **Clikt 5.2.1** | `abstract class BaseCliktCommand<T>(name: String? = null)`; `open fun help(context)`, several `open val`s; `val x by option()`; children by the **extension** `subcommands(vararg)` | Named function for children. Options register through `provideDelegate` calling `registerOption`, which stays open for calls at any time. Parsed values are written into the delegates (`OptionWithValues.finalize` sets `value`), so a command object is per-parse state. 5.0.0 moved `help`, `epilog` and others out of the constructor into overridable members, as a breaking change. |
| **Exposed 1.6.2** | `open class Table(name: String = "")`; `val id = integer("id")`; `open val primaryKey` | Factories with explicit names enter the column into a base list. Column types added by other modules are **extensions** (`fun Table.datetime(name) = registerColumn(...)`). 1.0.0-rc-4 renamed `Transaction.id` "to avoid collisions and shadowing with user's code". |
| **Kotest 6.3.0** | `abstract class FunSpec(body: FunSpec.() -> Unit = {}) : AbstractSpec() { init { body() } }` | A lambda run in the base `init`, the form rejected in F3. A `sealed` flag makes late registration throw. `DslDrivenSpec` is deprecated: "Was never intended as a public API". |
| **kotlinx-cli 0.3.6** | `abstract class Subcommand(name, actionDescription)` with `abstract fun execute()`; `subcommands(vararg)` | One abstract member; explicit names; named function. The API is `@ExperimentalCli`. |
| **Kord Extensions 2.6.0** | `abstract class Extension` with `abstract val name` and `abstract suspend fun setup()` | A post-construction suspend hook, recommended over `init` because registration needs `suspend`. Its many `open val` lists are the wide open surface to avoid. |
| **Gradle 9.9** | Abstract base types that plugins subclass | Its upgrade guide warns that a new property or method "may clash with names already used in user code"; adding methods to `GradleException` stopped some subclasses compiling. |

Links: [`BaseCliktCommand.kt`](https://github.com/ajalt/clikt/blob/5.2.1/clikt/src/commonMain/kotlin/com/github/ajalt/clikt/core/BaseCliktCommand.kt),
[`OptionWithValues.kt`](https://github.com/ajalt/clikt/blob/5.2.1/clikt/src/commonMain/kotlin/com/github/ajalt/clikt/parameters/options/OptionWithValues.kt),
[Clikt changelog](https://github.com/ajalt/clikt/blob/5.2.1/CHANGELOG.md),
[`Table.kt`](https://github.com/JetBrains/Exposed/blob/1.6.2/exposed-core/src/main/kotlin/org/jetbrains/exposed/v1/core/Table.kt),
[`KotlinDateColumnType.kt`](https://github.com/JetBrains/Exposed/blob/1.6.2/exposed-kotlin-datetime/src/main/kotlin/org/jetbrains/exposed/v1/datetime/KotlinDateColumnType.kt),
[Exposed breaking changes](https://github.com/JetBrains/Exposed/blob/1.6.2/documentation-website/Writerside/topics/Breaking-Changes.md),
[`funSpec.kt`](https://github.com/kotest/kotest/blob/v6.3.0/kotest-framework/kotest-framework-engine/src/commonMain/kotlin/io/kotest/core/spec/style/funSpec.kt),
[`DslDrivenSpec.kt`](https://github.com/kotest/kotest/blob/v6.3.0/kotest-framework/kotest-framework-engine/src/commonMain/kotlin/io/kotest/core/spec/DslDrivenSpec.kt),
[`ArgParser.kt`](https://github.com/Kotlin/kotlinx-cli/blob/v0.3.6/core/commonMain/src/ArgParser.kt),
[Kord Extensions 2.6.0 sources jar](https://repo.kordex.dev/releases/dev/kordex/kord-extensions/2.6.0/kord-extensions-2.6.0-sources.jar) (`Extension.kt`),
[Gradle 8.x upgrade guide](https://github.com/gradle/gradle/blob/v9.9.4/platforms/documentation/docs/src/docs/userguide/releases/upgrading/upgrading_version_8.adoc),
[Gradle 9.x upgrade guide](https://github.com/gradle/gradle/blob/v9.9.4/platforms/documentation/docs/src/docs/userguide/releases/upgrading/upgrading_version_9.adoc).

## 5. Pitfalls and regrets

- **A "harmless" new member.** It is the usual way a base class breaks consumers, and an `open` one does it silently.
- **Ready-made parts that take `this`.** `val clear by lazy { ClearPart(this) }` hands `this` out during the subclass's
  `init`. A part is a value with no parent; the library binds it when the tree is frozen.
- **The five ready-made names are taken.** `get`, `set`, `clear`, `enable` and `disable` are common command names. A
  subclass cannot name its own property `clear`; neither can it use `name`, `description`, `add` or the handler's name
  for anything else. These are costs paid at `1.0.0`; KDoc should list them.
- **Declaration order.** `init { add(children) }` above the property it uses through a function reads an unfilled field.
- **Throwing from constructors or `add`** for a bad name would stop at the first fault, and in an `object` command would
  surface as `ExceptionInInitializerError` (inference). Collect violations and report them at freeze.
- **Late registration.** An option or part created inside a handler must throw, not change a shared definition.
- **A consumer's own intermediate class** (`MyBase : LeafCommand`) is safe with the library's base, but if `MyBase`
  declares an open member and reads it in its `init`, the old fault returns in their code. Say so in KDoc.
- **A marker on the base classes** would hide a command's members inside nested builder blocks and member extensions.

## 6. Recommendation for this repo

Illustrative signatures, not final names:

```kotlin
public abstract class CommandDefinition internal constructor(
    public val name: String,
    public val description: String,
) {
    protected val settings: CommandSettings      // final class; every optional attribute, now and later
    // internal: the entries, the sealed flag, freeze()
}

public abstract class LeafCommand(name: String, description: String) : CommandDefinition(name, description) {
    protected fun <O : Option<*>> add(option: O): O
    protected abstract suspend fun handle(context: CommandContext)
}

public abstract class GroupCommand(name: String, description: String) : CommandDefinition(name, description) {
    protected val get: CommandPart               // likewise set, clear, enable, disable; none holds `this`
    protected fun add(vararg parts: CommandPart)
    protected fun add(vararg children: CommandDefinition)
}

class Weather : LeafCommand("weather", "Current weather") {
    private val city = add(stringOption("city", "Which city"))   // top-level factory
    init { settings.cooldown = 10.seconds }
    override suspend fun handle(context: CommandContext) { context.reply(forecast(context[city])) }
}
```

1. **Keep the base constructor at two arguments for good.** Optional attributes are members of the final
   `CommandSettings`, reached through an explicit receiver, so adding one breaks nothing and changes no name resolution.
2. **Exactly one abstract member per extendable class, `suspend`, with the context as a parameter.** No other `open`
   member. The property command adds `get` and `set` in its own `init`; the context-menu classes follow the same rule.
3. **Root closed by an `internal` constructor,** so the library can add `internal abstract` members later. The
   extendable classes are `abstract`, ungated. The one-function command is `final` (a factory or a class storing the
   lambda), so it can grow freely.
4. **`add(...)`** for parts, children and options. Option kinds are top-level factories, not members, so a new kind
   reserves no name in any subclass and the builder can use the same ones.
5. **Two bases, group and leaf,** so a missing handler is a compile error and a group cannot have one. With a single base
   the handler would need a default body, and the check would move to start-up.
6. **After `1.0.0`, treat every added public or protected member of an open class as a breaking change.** New ready-made
   parts or verbs arrive on `settings`, as top-level values passed to `add`, or as extensions. Guard this with a test or
   review rule over the open classes' blocks in the `.api` file, because `apiCheck` cannot tell the difference.
7. **Tests and lint:** a concurrent-invocation test on one definition (nonfunctional set); a test that `add` after freeze
   throws; switch on detekt's `PropertyUsedBeforeDeclaration` for this repository's own commands.

Rejected: overridable `name`/`description`/`options` members (the obvious Kotlin shape), because each one is a read the
base must postpone without compiler help and a permanent name in consumers' classes; a constructor lambda, because it
runs before the subclass exists; delegates, for F7's reasons.

## 7. Load-bearing claims

Web-site, spec and guideline links are at the commits given in the findings (`1c0bacf`, 2026-12-24; `0f762a2`,
2026-09-02; `2f1eec4`, 2026-12-02).

1. "This means that when the base class constructor is executed, the properties declared or overridden in the derived
   class have not yet been initialized."
   [inheritance.md](https://github.com/JetBrains/kotlin-web-site/blob/1c0bacf795bdbe9f3f652bb071b6d2e36355c2ea/docs/topics/inheritance.md)
2. "If any of the properties are accessed before they are initialized w.r.t initialization order […], the value of the
   property is unspecified."
   [declarations.md](https://github.com/Kotlin/kotlin-spec/blob/0f762a2314a9304e4b3fc386b1aceef1d56c7e4c/docs/src/md/kotlin.core/declarations.md)
3. "As one can call a suspending function only from another suspending function, we need a way to bootstrap this process
   from a non-suspending context."
   [coroutines.md](https://github.com/Kotlin/kotlin-spec/blob/0f762a2314a9304e4b3fc386b1aceef1d56c7e4c/docs/src/md/kotlin.core/coroutines.md)
4. "if C is a class and some instance method declared in C can override (§5.4.5) a final instance method declared in a
   superclass of C, derivation throws an IncompatibleClassChangeError."
   [JVMS SE 21 §5.3.5](https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-5.html)
5. "An instance method mC can override another instance method mA iff all of the following are true: mC has the same name
   and descriptor as mA. mC is not marked ACC_PRIVATE." (and `mA` public or protected)
   [JVMS SE 21 §5.4.5](https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-5.html)
6. "''{0}'' hides member of supertype ''{1}'' and needs an ''override'' modifier." and "''{0}'' in ''{1}'' is final and
   cannot be overridden."
   [`FirErrorsDefaultMessages.kt`, v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/compiler/fir/checkers/src/org/jetbrains/kotlin/fir/analysis/diagnostics/FirErrorsDefaultMessages.kt)
7. "The Kotlin compiler mangles the names of `internal` members in bytecode. This prevents accidental overrides across
   modules".
   [java-to-kotlin-interop.md](https://github.com/JetBrains/kotlin-web-site/blob/1c0bacf795bdbe9f3f652bb071b6d2e36355c2ea/docs/topics/jvm/java-to-kotlin-interop.md)
8. "The overload candidate sets for each pair of implicit receivers `e` and `d` available in the current scope […] in
   order of the receiver priority", listed before "Top-level non-extension functions named `f`".
   [overload-resolution.md](https://github.com/Kotlin/kotlin-spec/blob/0f762a2314a9304e4b3fc386b1aceef1d56c7e4c/docs/src/md/kotlin.core/overload-resolution.md)
9. "for all types marked with a particular DSL-specific annotation, only the highest priority implicit receiver is
   available in a given scope."
   [overload-resolution.md](https://github.com/Kotlin/kotlin-spec/blob/0f762a2314a9304e4b3fc386b1aceef1d56c7e4c/docs/src/md/kotlin.core/overload-resolution.md)
10. "If a class has a member function and there's an extension function with the same receiver type, the same name, and
    compatible arguments, the member function takes precedence."
    [extensions.md](https://github.com/JetBrains/kotlin-web-site/blob/1c0bacf795bdbe9f3f652bb071b6d2e36355c2ea/docs/topics/extensions.md)
11. "You add a parameter but give it a default value of zero to preserve the existing behavior" […] "But if you try this,
    a `NoSuchMethodError` occurs".
    [backward compatibility](https://github.com/Kotlin/api-guidelines/blob/2f1eec4daebb3fc48d44c701fcaaa23cd0d19996/docs/topics/api-guidelines-backward-compatibility.md)
12. "`apiCheck` — builds the project and checks that project's public API is the same as golden value".
    [validator README, 0.18.2](https://github.com/Kotlin/binary-compatibility-validator/blob/0.18.2/README.md)
13. "`A.plusAssign(B)` if a suitable `plusAssign` operator function exists and is available" (the spec writes it in
    TeX), and "Make sure its return type is `Unit`, and report an error otherwise."
    [statements.md](https://github.com/Kotlin/kotlin-spec/blob/0f762a2314a9304e4b3fc386b1aceef1d56c7e4c/docs/src/md/kotlin.core/statements.md),
    [operator-overloading.md](https://github.com/JetBrains/kotlin-web-site/blob/1c0bacf795bdbe9f3f652bb071b6d2e36355c2ea/docs/topics/operator-overloading.md)
14. "Uses of this annotation are limited to open and abstract classes, and non-`fun` interfaces."
    [`OptIn.kt`, v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/stdlib/src/kotlin/annotations/OptIn.kt)
15. "Properties before declaration should not be used." (`PropertyUsedBeforeDeclaration`, `active: false` by default)
    [detekt, v2.0.0-alpha.7](https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-rules-potential-bugs/src/main/kotlin/dev/detekt/rules/potentialbugs/PropertyUsedBeforeDeclaration.kt)
16. "When a new property or method is added to an existing type in the Gradle DSL, it may clash with names already used
    in user code."
    [Gradle 8.x upgrade guide, v9.9.4](https://github.com/gradle/gradle/blob/v9.9.4/platforms/documentation/docs/src/docs/userguide/releases/upgrading/upgrading_version_8.adoc)

## 8. Gaps

- **Tier of the hierarchy.** The evidence rules out Supported Extension and shows what Stable Core would require (a
  closed member set). It does not show whether the shape counts as proven at `1.0.0`: R-131 puts a seam no real consumer
  has built against in Experimental, and whether the library's own plugins and first application count as that consumer
  is a judgement to be made, not a fact found. An Experimental tier here would put an opt-in on every class-style command.
- **Nothing was compiled.** To confirm with a small probe: `this += x` with `this` as the receiver; the hidden-member
  errors of F6 for `private` subclass members and property/getter clashes; the `IncompatibleClassChangeError` case end to
  end; the `@DslMarker` effect in F5; whether a bare `clear` statement draws a warning.
- **`@IntroducedAt` on the constructor of an open class** is unverified for defaulted `super(...)` calls. The
  recommendation does not depend on it.
- **The K2 status of the IDE's leaking-`this` inspection** is read from the K2 inspection descriptor and three
  neighbouring ones, not from a running IDE or an issue.
- **No tracker report of an initialisation-order fault** in Exposed, Clikt or Kotest was read, so how often consumers hit
  one is not established. The mechanism rests on the specification and on this repository's own classes.
- **Kord Extensions** was read from the published 2.6.0 sources jar; its repository host refused the clone, so its
  tracker was not read.
- **Other sections' subjects:** how this class style and the builder share one model, and how a mounted part learns what
  it acts on, are in `two-definition-styles.md`; the fake context and concurrency test tooling in
  `testing-without-discord.md`.
