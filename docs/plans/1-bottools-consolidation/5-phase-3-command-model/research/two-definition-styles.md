# Two ways to define a command over one model, and how a ready-made part is reused

- **For:** SpartanLaboratories/KotlinBottools#5, question 1 of this folder's [`README.md`](README.md).
- **Sources read:** 2026-12-28.
- **Applies to** (read from shallow clones at these tags or commits):
  picocli `v4.7.7`; Cloud `2.1.0`; discord.py `v2.7.1`; BotCommands `v3.5.0`; Discord.Net `3.20.2`; Spring Shell
  `v4.0.4` (its wiki at `42541e6`); Clikt `5.2.1`; Brigadier `master` at `9ba4f13` (2026-07-17); JDA `6.7.0`.
- **Tiers:** **Consensus** = several independent mature projects agree. **Practice** = what one or two visibly do.
  **Opinion** = one source's view.

## 1. Question

How are two public ways of defining a command (subclassing an open class, and a builder) kept one model, and in what
form is a ready-made part written so that a class, a builder block and another module can all mount it?

An answer must meet these:

- Both styles yield the same immutable, validated tree, and registration, the typed parser, help and the dispatcher
  read the tree alone.
- A definition error from either style fails start-up with every violation listed.
- A command object holds no data of an invocation.
- No reflection over a consumer's code and no annotation that binds by name.
- A ready-made part is usable from both styles and from another module.
- A second declaration of a top-level name is an error.
- Both styles stay compatible after `1.0.0`.

## 2. Bottom line

- **Have one writer of definitions.** The builder's scope type is the only way into one internal description. The class
  base holds such a description and writes to it through the same functions, so the class style is the builder with
  inheritance on top. Projects with two styles translate the more declarative one into the programmatic one.
- **Freeze once, at start-up, into data and a `suspend` function.** A class-defined command survives only as the
  receiver inside its handler function. The tree has no instance field, no `userObject` and no type that says which
  style a node came from.
- **A ready-made part is a value holding a function over the builder scope** (`fun interface CommandPart`), told what
  it acts on by arguments, expanded anew at every mount, with no parent pointer. A class command is itself such a
  part, so there is one mount operation for every mix of the two styles.
- **Declaration only records. One pass after every contribution checks everything** and returns every violation,
  duplicate names included, before any JDA object is built (JDA throws at the first fault).
- **Parity is not automatic.** Hand-mirrored APIs lose operations, and features appear in one style only. Give the
  class base no capability and no mirrored method of its own, build the library's own parts on the public scope, and
  test that one command written both ways freezes the same.

## 3. Findings

### F1. One model, with the declarative style translated into the programmatic one. Consensus.

| Project | What both styles write to | The conversion |
|---|---|---|
| picocli 4.7.7 | `CommandSpec`, the programmatic model | `CommandSpec.forAnnotatedObject(Object)` extracts a spec from an annotated object ([`CommandLine.java`](https://github.com/remkop/picocli/blob/v4.7.7/src/main/java/picocli/CommandLine.java)) |
| Cloud 2.1.0 | `Command`, made by an immutable `Command.Builder` | [`AnnotationParser`](https://github.com/Incendo/cloud/blob/2.1.0/cloud-annotations/src/main/java/org/incendo/cloud/annotations/AnnotationParser.java) and the class style [`CommandBean.createCommands`](https://github.com/Incendo/cloud/blob/2.1.0/cloud-core/src/main/java/org/incendo/cloud/bean/CommandBean.java) both call `commandBuilder(...)` |
| BotCommands 3.5.0 | the declarative DSL | [`SlashCommandAutoBuilder.declareTopLevel`](https://github.com/freya022/BotCommands/blob/v3.5.0/BotCommands-core/src/main/kotlin/io/github/freya022/botcommands/internal/commands/application/autobuilder/SlashCommandAutoBuilder.kt) turns annotations into `manager.slashCommand(name, function) { }` |
| Discord.Net 3.20.2 | `ModuleBuilder`, then `ModuleInfo` | [`ModuleClassBuilder`](https://github.com/discord-net/Discord.Net/blob/3.20.2/src/Discord.Net.Interactions/Builders/ModuleClassBuilder.cs) builds a `ModuleBuilder` from a class; `InteractionService.CreateModuleAsync` hands one to the caller |
| Spring Shell 4.0.4 | the `Command` interface in `CommandRegistry` | the annotation model wraps a method in [`MethodInvokerCommandAdapter`](https://github.com/spring-projects/spring-shell/blob/v4.0.4/spring-shell-core/src/main/java/org/springframework/shell/core/command/adapter/MethodInvokerCommandAdapter.java) |

Kotlin's library guidelines say the same in general terms: define a small set of core operations and build further
ones on them ([Simplicity](https://kotlinlang.org/docs/api-guidelines-simplicity.html)).

None of the projects read does the reverse (a builder that manufactures instances of the class style).

### F2. Where two styles drifted apart. Practice, several independent instances.

- **A hand-mirrored wrapper loses operations.** Cloud's Kotlin
  [`MutableCommandBuilder`](https://github.com/Incendo/cloud/blob/2.1.0/cloud-kotlin/cloud-kotlin-extensions/src/main/kotlin/org/incendo/cloud/kotlin/MutableCommandBuilder.kt)
  restates the Java builder method by method. At 2.1.0 it has no `proxies`, `apply` or `requiredArgumentPair`; they are
  reached only through its escape hatch `mutate`.
- **A feature exists in one style only.** BotCommands' `forceGuildCommands` "only works on **annotated** commands"
  ([`BApplicationConfig`](https://github.com/freya022/BotCommands/blob/v3.5.0/BotCommands-core/src/main/kotlin/io/github/freya022/botcommands/api/core/config/BApplicationConfig.kt)).
  In Cloud, optional-wrapped parameters in annotated methods were still an open request
  ([#768](https://github.com/Incendo/cloud/issues/768), opened 2024-08-30).
- **The less-used path breaks.** picocli 4.3.1 fixed a `NullPointerException` in help rendering that occurred "for
  programmatically built models" ([#1043](https://github.com/remkop/picocli/blob/v4.7.7/RELEASE-NOTES.md)).
- **Copying a class-declared definition lost data.** discord.py 2.3.0 fixed custom attributes not being copied when
  inheriting from `app_commands.Group`
  ([`whats_new.rst`, #9383](https://github.com/Rapptz/discord.py/blob/v2.7.1/docs/whats_new.rst)).
- **Two contracts side by side were rewritten.** Spring Shell 4's migration guide says of version 3's APIs that
  "the contract of these APIs and the relation between them was unclear and confusing"
  ([v4 migration guide](https://github.com/spring-projects/spring-shell/wiki/v4-migration-guide)).

### F3. What the finished model keeps of a class. Practice; the projects divide.

- Cloud keeps the bean only as the command's handler: `.handler(this)` in `CommandBean.createCommands`.
- picocli keeps the instance in the spec (`CommandSpec.userObject()`), runs a method on it to execute, and lets mixins
  reach it by casting. Code after parsing can therefore depend on which style made a command.
- discord.py keeps one `Command` object per group instance. `Group.__init__` copies each class-level command and sets
  `parent` and `binding` (the instance) on the copy
  ([`commands.py`](https://github.com/Rapptz/discord.py/blob/v2.7.1/discord/app_commands/commands.py)).
- Discord.Net turns the class into builder calls and then an info object; the class may add to its own builder through
  an `instance.Construct(this, interactionService)` hook
  ([`ModuleBuilder.Build`](https://github.com/discord-net/Discord.Net/blob/3.20.2/src/Discord.Net.Interactions/Builders/ModuleBuilder.cs)).

### F4. Forms of reuse: shared or made anew, and the parent. Practice.

| Form | Instances | Knows its parent | Where |
|---|---|---|---|
| Mixin | the mixin's options, positionals and subcommands are added into the receiving spec | looked up (`@Spec(MIXEE)`) | picocli `CommandSpec.addMixin` |
| Subcommand object added to a parent | the object given | yes, one mutable slot, overwritten by each add (`this.parent = parent`) | picocli `CommandSpec.addSubcommand` / `parent` |
| Object added to a group | the object given | yes, one slot (`command.parent = self`) | discord.py `Group.add_command` |
| Class-level declaration | copied for each group instance | yes, set on the copy | discord.py `_copy_with` |
| Immutable builder prefix | each method returns a new builder, so a prefix is reused freely | no | Cloud `Command.Builder` |
| Handler and options borrowed | components copied into a new command | no | Cloud `Builder.proxies(command)` |
| List of instances | the instances given, shareable between parents | through a context made at parse, stored on the command | Clikt `subcommands(...)` |
| Node mounted by reference | shared and mutable | no | Brigadier `then(CommandNode)` |
| Extension function over the builder | runs again at each call site | no | Ktor `fun Route.customerRoutes()` ([Ktor docs](https://ktor.io/docs/server-routing-organization.html)) |

picocli's own documentation shows the cost of looking up what a mixin acts on: it reads
`((MyApp) mixee.root().userObject()).loggingMixin.verbosity`
([manual source](https://github.com/remkop/picocli/blob/v4.7.7/docs/index.adoc), "Reuse").

discord.py collects a group subclass's commands from `cls.__dict__` alone, so commands declared on an intermediate
base class are not mounted; its owner answered "This is intended"
([#9979](https://github.com/Rapptz/discord.py/issues/9979), 2024-10-21).

### F5. A name declared twice. Practice; the behaviour varies, and the quiet ones are faults.

| Behaviour | Project and place |
|---|---|
| Throws at the first one | picocli `DuplicateNameException`; Cloud `CommandTree.insertCommand` ("Duplicate command chains detected"); discord.py `CommandAlreadyRegistered`, and `TypeError` inside one class; Discord.Net `CommandMapNode.AddCommand`; JDA `Checks.checkUnique` |
| Lists all shared paths of one kind, with both declaration sites | BotCommands: the annotated path groups all functions by path before declaring; [`NamedCommandMap`](https://github.com/freya022/BotCommands/blob/v3.5.0/BotCommands-core/src/main/kotlin/io/github/freya022/botcommands/internal/commands/application/NamedCommandMap.kt) names both sites |
| Last one wins, silently | Clikt: `command._subcommands.associateBy { it.commandName }` ([`ParserInternals.kt`](https://github.com/ajalt/clikt/blob/5.2.1/clikt/src/commonMain/kotlin/com/github/ajalt/clikt/parsers/ParserInternals.kt)) |
| Merged into one node, silently | Brigadier `CommandNode.addChild`; `register` then returns a node that is not in the tree ([#166](https://github.com/Mojang/brigadier/issues/166), open, 2026-10-19) |
| Second one dropped, silently (read from the source, not run) | Spring Shell 4.0.4 `CommandRegistry` is a `HashSet<Command>` and `AbstractCommand.equals` compares names |

No project read reports every violation of every kind together. This repository already does so for configuration:
`ConfigFailure` carries the whole list of `ConfigProblem`s.

### F6. When a definition is frozen and checked. Practice.

- Cloud builds each command as it is registered and checks it on insertion; after the registration state closes,
  `CommandManager.command` throws.
- Discord.Net builds and loads each module as it is added.
- discord.py keeps a mutable tree and checks each addition.
- BotCommands checks annotated paths when its services are constructed, and documents that a declaration function
  "may be called more than once"
  ([`GlobalApplicationCommandProvider`](https://github.com/freya022/BotCommands/blob/v3.5.0/BotCommands-core/src/main/kotlin/io/github/freya022/botcommands/api/commands/application/provider/GlobalApplicationCommandProvider.kt)).

### F7. What the documentation says about choosing. Practice; mostly little.

- picocli: "For most applications the annotations API is a better fit than the programmatic API", and everything the
  annotations can do the programmatic API can do
  ([Programmatic API](https://github.com/remkop/picocli/blob/v4.7.7/docs/picocli-programmatic-api.adoc)).
- Spring Shell 4 calls the programmatic model "a lower-level approach"
  ([`registration.adoc`](https://github.com/spring-projects/spring-shell/blob/v4.0.4/spring-shell-docs/modules/ROOT/pages/commands/registration.adoc)).
- discord.py says of `Group`: "These are usually inherited rather than created manually."
- Cloud's core and annotations pages give no rule for choosing. BotCommands' README names both styles without one.

## 4. How comparable projects do it

```java
// picocli 4.7.7: annotated object -> the programmatic model; a mixin is added into the receiver
static CommandSpec forAnnotatedObject(Object userObject)
CommandSpec addMixin(String name, CommandSpec mixin)
CommandSpec addSubcommand(String name, CommandSpec subcommand)   // sets the subcommand's parent

// Cloud 2.1.0: the class style is a factory over the builder
public abstract class CommandBean<C> implements CommandExecutionHandler<C>, CommandFactory<C> {
    protected abstract Command.Builder<? extends C> configure(Command.Builder<C> builder);
}
```

```python
# discord.py 2.7.1: class declarations are Command objects, copied per instance
class Group:
    def add_command(self, command, /, *, override=False): ...   # raises CommandAlreadyRegistered
```

```csharp
// Discord.Net 3.20.2: one builder behind classes and code
public Task<ModuleInfo> CreateModuleAsync(string name, IServiceProvider services, Action<ModuleBuilder> buildFunc)
public ModuleBuilder AddModule(Action<ModuleBuilder> configure)     // a new child builder each call
```

Mixing styles: picocli's `addSubcommand` accepts an annotated object, a `CommandSpec` or a `CommandLine` with its own
subcommands, so the two styles nest in either direction. That works because mounting takes the common model, not one
style's type.

## 5. Pitfalls and regrets

- **A shared node with a parent pointer.** A second mount rewrites the first one's parent (picocli, discord.py). The
  old code here shows the same coupling: `SubCommand` took `parent` in its constructor, and `sendNoIDMessage` in
  `GameStatsCommand` spells its own path.
- **A shared node that mounting mutates.** Brigadier's merge changes the node already mounted, which may be mounted
  elsewhere.
- **A second public model.** picocli's `CommandSpec` is public, so annotations, spec and every model class are all
  compatibility surface.
- **A second hand-written facade.** Every new builder operation then has to be written twice (F2, Cloud).
- **Behaviour keyed on the class.** Anything that asks `is PropertyCommand` makes the styles differ. The old
  `PropertyCommand.init` compared `this::class == PropertyCommand::class` to decide whether to mount itself.
- **Superclass as the only unit of reuse.** A builder block cannot use it, Kotlin allows one superclass, and what an
  intermediate base declares needs its own rule (F4, discord.py #9979).
- **Checks inside declaration calls.** The first `require` or JDA `Checks` failure hides the rest.
- **Overwrite or merge on a repeated name** (F5). Group by name before building any map.

## 6. Recommendation for this repo

The names below are illustrative.

### 6.1 One writer, one description, one freeze

```kotlin
@BotToolsDsl
public interface CommandScope {                       // the builder: all that either style can write
    public fun include(part: CommandPart)
    public fun leaf(name: String, description: String, block: LeafScope.() -> Unit)
    public fun group(name: String, description: String, block: CommandScope.() -> Unit)
}

public fun interface CommandPart {                    // anything that can be mounted
    public fun CommandScope.declare()
}

public abstract class Command(name: String, description: String) : CommandPart {
    private val record = NodeRecord(name, description) // internal; the class the builder also writes to

    protected operator fun plus(part: CommandPart) { record.include(part) }

    final override fun CommandScope.declare() { /* replays the record as one node */ }
}
```

- The description (`NodeRecord`) stays `internal`. `CommandScope` is the public write surface.
- `include(MyCommand())` mounts a class in a builder block; `this + somePart` mounts a builder-made part in a class.
  Neither direction needs its own function.
- `CommandScope` is for calling (implementing it behind the opt-in marker, as for other core interfaces), and
  `CommandPart` is the seam others implement.

A builder that manufactures class instances is not used: every builder block would become an anonymous subclass under
the class style's initialisation rules, and the tree would be made of consumer-extensible objects. A public third
model is not used either: it is a third surface to keep compatible.

### 6.2 The tree keeps data and a function

`Leaf` already is defined with `handler: suspend CommandContext.() -> Unit`
([architecture §7.1](../../architecture.md#71-command-model)). At the freeze, a class command's handler is a lambda
that calls its method. So the instance lives on (constructor-injected collaborators keep working), but no node exposes
it. Anything a class can state (visibility, checks, acknowledgement mode, a suggestion source) must be a field of the
node, set through the scope, so that the builder can state it too.

### 6.3 A ready-made part

```kotlin
// in bottools-stats, using only the public scope of core
public fun gameCommands(registration: GameRegistration): CommandPart = CommandPart {
    group("link", "Your game account") { /* set, get, remove */ }
    // if (registration offers match history) leaf("lastmatch", ...) { ... }
}

// in an application
group("dota2", "Dota 2") {
    include(gameCommands(dota))       // beside the application's own subcommands
}
```

- A part is a value with **no mutable state and no parent**. What it acts on arrives through the factory's or
  constructor's arguments, so the compiler checks it. A lookup at mount needs casts or a registry; a value supplied at
  the freeze hides the dependency and loses its type.
- It runs once for each mount and yields fresh nodes. Its function must have no side effect beyond declaring.
- It may declare one node or many, so the game subcommands are one part, and an application adds its own beside them.
- A handler learns the path it was invoked by from its context. No part spells or stores a path.
- The library's `get`, `set`, `clear`, `enable`, `disable` and the group for a setting are factories returning
  `CommandPart`, written only against public API. If one needs an internal hook, another module's part would need it
  too. `Setting<T>` holds a key, a codec and an optional default and no display text, so the setting group takes the
  name, the description and the option factory as arguments.
- A plugin may still write `CommandScope` extension functions for its own structure. The value form is what a class
  can add with `this + part`, so it is the form the library publishes.

### 6.4 Where the checks run

1. Declaration calls, in both styles, **only record**. They throw for no definition fault.
2. After every plugin and the application have contributed, one `build()` expands the parts, checks the whole
   description and returns `Result`: either the tree or a failure listing every violation, shaped like
   `ConfigFailure`. Each violation names the command path, and the plugin that contributed the node where one did.
3. Children are grouped by name before any map is made, so a repeat is a violation and never a merge or an overwrite.
   This covers top-level names across plugins and two parts that declare one name under one parent.
4. Expansion stops past the depth limit, so a part that includes itself is a violation and not a stack overflow.
5. JDA `CommandData` is built from the validated tree only.
6. The tree is a copy. A write to a class command's record after the freeze is a programming error: seal the record
   and throw.

A check at construction cannot work (the subclass is not finished), and a check at mount cannot see a duplicate that
another plugin adds later.

### 6.5 Keeping two public styles in step

- The class base gets **no capability of its own** and no copy of the builder's methods beyond the one way to add a
  part and whatever single door question 2 gives it to the scope.
- One table in the deterministic set writes each feature both ways and compares the registration JSON, the help page
  and the node's declared fields. Handlers are compared by invoking them with the fake context.
- Each ready-made part is tested mounted from a class, from a builder block and from a module other than the one that
  declares it.
- The documentation names one default and the reason for the other. A suitable rule: the builder for a single command
  and for a shape that depends on runtime facts (a provider's capabilities); a class for a command with several
  subcommands and collaborators passed to its constructor.

## 7. Load-bearing claims

1. Kotlin's guidelines favour a few core operations with others built on them. "Another route to simplicity is to
   define a small conceptual model based around a limited set of core operations. Once the behavior of these
   operations is clearly documented, you can expand the API by developing new operations that build directly on or
   combine these core functions."
   [Simplicity](https://kotlinlang.org/docs/api-guidelines-simplicity.html), read 2026-12-28.
2. picocli's two styles are equivalent by intent. "everything that can be done with the annotations API can also be
   done via the programmatic API" (in bold in the source).
   [`picocli-programmatic-api.adoc`](https://github.com/remkop/picocli/blob/v4.7.7/docs/picocli-programmatic-api.adoc),
   v4.7.7.
3. Cloud's class style is written in terms of the builder and keeps the instance as the handler. "The command builder
   has been created by using the {@link #properties()} and {@link #meta()} of this bean. The builder has been
   pre-configured to use {@code this} instance as the {@link CommandExecutionHandler}."
   [`CommandBean`](https://github.com/Incendo/cloud/blob/2.1.0/cloud-core/src/main/java/org/incendo/cloud/bean/CommandBean.java),
   documentation of `configure`, 2.1.0.
4. BotCommands turns annotated functions into DSL declarations.
   `manager.slashCommand(name, metadata.func.castFunction()) {`
   [`SlashCommandAutoBuilder`](https://github.com/freya022/BotCommands/blob/v3.5.0/BotCommands-core/src/main/kotlin/io/github/freya022/botcommands/internal/commands/application/autobuilder/SlashCommandAutoBuilder.kt),
   v3.5.0.
5. Discord.Net's class modules go through the same builder as programmatic ones.
   `var builder = new ModuleBuilder(commandService);`
   [`ModuleClassBuilder.BuildAsync`](https://github.com/discord-net/Discord.Net/blob/3.20.2/src/Discord.Net.Interactions/Builders/ModuleClassBuilder.cs),
   3.20.2.
6. A mirrored wrapper carries its own list of operations. `public fun mutate(mutator: (Command.Builder<C>) ->
   Command.Builder<C>): MutableCommandBuilder<C>` is how the Java builder's other operations are reached.
   [`MutableCommandBuilder`](https://github.com/Incendo/cloud/blob/2.1.0/cloud-kotlin/cloud-kotlin-extensions/src/main/kotlin/org/incendo/cloud/kotlin/MutableCommandBuilder.kt),
   2.1.0. The absence of `proxies` and `apply` wrappers is from a search of `cloud-kotlin/` at that tag.
7. A one-way feature exists in BotCommands. "**Note:** This only works on **annotated** commands, you will need to
   handle code-declared commands."
   [`BApplicationConfig.forceGuildCommands`](https://github.com/freya022/BotCommands/blob/v3.5.0/BotCommands-core/src/main/kotlin/io/github/freya022/botcommands/api/core/config/BApplicationConfig.kt),
   v3.5.0.
8. A shared object has one parent slot. `self._children[command.name] = command` followed by `command.parent = self`.
   [`Group.add_command`](https://github.com/Rapptz/discord.py/blob/v2.7.1/discord/app_commands/commands.py), v2.7.1.
9. discord.py copies class declarations per instance. `copy = shallow_copy(self)`, `copy.parent = parent` and, for a
   command, `copy.binding = bindings.get(self.binding) if self.binding is not None else binding`. `_copy_with`, same
   file, v2.7.1.
10. Brigadier merges a repeated name. "// We've found something to merge onto", then
    `if (node.getCommand() != null) { child.command = node.getCommand(); }`.
    [`CommandNode.addChild`](https://github.com/Mojang/brigadier/blob/9ba4f13c0fe82b07c08c2dc2d8043f075ffd0d98/src/main/java/com/mojang/brigadier/tree/CommandNode.java),
    commit `9ba4f13`.
11. Clikt keys subcommands by name without a check.
    `private val localSubcommands = command._subcommands.associateBy { it.commandName }`
    [`ParserInternals.kt`](https://github.com/ajalt/clikt/blob/5.2.1/clikt/src/commonMain/kotlin/com/github/ajalt/clikt/parsers/ParserInternals.kt),
    5.2.1.
12. JDA refuses a definition fault by throwing at that call. `Checks.checkUnique(... "Cannot have multiple
    subcommands with the same name. Name: \"%s\" appeared %d times!" ...)`.
    [`CommandDataImpl.addSubcommands`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/interactions/CommandDataImpl.java),
    6.7.0.
13. Kotlin allows a `fun interface` whose one method is an extension on a scope. `public fun interface MeasurePolicy`
    declares `public fun MeasureScope.measure(...)`.
    [`MeasurePolicy.kt`](https://github.com/androidx/androidx/blob/343371e80a44f6a8c4611f678046d84c4ec68741/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/layout/MeasurePolicy.kt),
    commit `343371e`.

## 8. Gaps

- **What a plain command's ready-made `get`, `set`, `enable` and `disable` act on is not stated.** A property command
  and a setting give `get`, `set` and `clear` a target. For the base class, each factory needs a named target (a
  `Setting<T>`, a `Setting<Boolean>`, or functions passed in) before its signature can be fixed. The old members were
  grouping commands (`OrganizationCommand`), not actions.
- **Whether a handler and subcommands on one class is possible** follows from "a group has no handler": such a
  definition is a violation at `build()`. How the class base states a handler, so that a group needs none, belongs to
  [question 2](open-command-classes-in-kotlin.md), as does keeping a part added in `init` from reading the unfinished
  subclass.
- **The sketch in §6 was not compiled.** Claim 13 shows the `fun interface` shape; how it reads at this project's
  language version, and under `@DslMarker`, is for the first build to confirm.
- **Structural equality of two trees cannot include handlers,** which are functions. The parity test compares
  projections and behaviour, as in §6.5.
- **Not read:** hikari-tanjun, hikari-lightbulb and interactions.py. Kord Extensions, Sapphire, Chewtils and DIH4JDA
  were not re-read for reuse.
- **No documentation rule for choosing** was found for Cloud or BotCommands (BotCommands' wiki points to a
  documentation site whose pages tried here returned 404). §6.5's rule is a proposal, not a practice.
- **The duplicate behaviour of Spring Shell 4.0.4** is read from its source and was not run.
