# Command definitions: one description, the builder's scope, parts and the freeze

## Association

- **Covers:** [SpartanLaboratories/KotlinBottools#111](https://github.com/SpartanLaboratories/KotlinBottools/issues/111),
  *"Phase 3 · 2 — Command definitions: one description, the builder's scope, parts and the freeze"*, a sub-issue of
  [#5](https://github.com/SpartanLaboratories/KotlinBottools/issues/5), *"Phase 3 — Command model: definitions,
  validation, typed invocation, dispatch and help"*, which is a sub-issue of
  [#1](https://github.com/SpartanLaboratories/KotlinBottools/issues/1).
- **Architecture:** [`../architecture.md`](../architecture.md), the phase design, unit `command-definition`
  ([§13.1](../architecture.md#131-the-units), row 2), with the system it implements in
  [§7.2](../architecture.md#72-definitions), the declared value of [§7.5](../architecture.md#75-access), the packages in
  [§5.1](../architecture.md#51-packages), the edges in [§5.2](../architecture.md#52-dependency-direction), the tiers in
  [§10](../architecture.md#10-extension-and-stability), the contracts with the other units in
  [§13.2](../architecture.md#132-the-contracts-between-the-units) and the route in
  [§13.5](../architecture.md#135-the-route), and what [§7.3](../architecture.md#73-the-open-command-classes),
  [§7.8](../architecture.md#78-the-context-and-its-replies) and
  [§8.3](../architecture.md#83-the-seam-to-the-bot-runtime) ask of this unit. The parent design draws the command model
  in [its §7.1](../../architecture.md#71-command-model), with the tiers of
  [its §12](../../architecture.md#12-extension-and-stability).
- **Research:** this unit has no research of its own. It rests on the phase's,
  [`../research/README.md`](../research/README.md), above all
  [`two-definition-styles.md`](../research/two-definition-styles.md),
  [`open-command-classes-in-kotlin.md`](../research/open-command-classes-in-kotlin.md) and
  [`acknowledgement-on-a-deadline.md`](../research/acknowledgement-on-a-deadline.md), and on
  [`../../research/idiomatic-kotlin-api-shape.md`](../../research/idiomatic-kotlin-api-shape.md) and
  [`../../research/discord-platform-rules.md`](../../research/discord-platform-rules.md).
- **Branch:** `feat/issue-111-command-definition`, cut from `main`; this plan is committed on it with the work it
  describes ([§10](#10-version-control)).
- **What this plans:** in `bottools-core`, the words of an invocation, the declared value `Access`, the two contexts a
  handler receives, and the definitions of commands: the builder's scopes, ready-made parts, the freeze with the
  command model's own rules and the immutable tree; the tests; and the README, CHANGELOG and CONTRIBUTING lines that
  describe it.
- **Status:** planning only.
- **Version:** unchanged, `1.0.0-SNAPSHOT`; nothing is published.

---

## 1. Requirements

**Goals.**

1. **One description, one writer.** Commands are declared through the builder's scopes alone. A declaration only
   records, and throws for no fault of the definition.
2. **The shared vocabulary** in `com.spartanlabs.bottools.command`: `CommandPath`, `Invocation` with its four kinds,
   `InvocationLocation`, `Visibility` and `Acknowledgement`. The marker `BotToolsDsl` is in `annotation`.
3. **`Access` as a declared value** in `command.access`: `Everyone`, `Manager`, `Administrator` and `locked()`.
4. **`CommandContext` and `GuildCommandContext`** in `command.context` are the types a handler receives, with the
   members that name an invocation and read its options, and no others.
5. **Settings are calls:** `help(…)`, `visibility(…)` and `access(…)` on every node, and `acknowledgement(…)` on a leaf
   alone, so that on a group it does not compile. A command written as a class makes the same calls on its `settings`:
   `settings.access(…)`.
6. **Visibility carries down as a default:** a leaf's own, else that of the nearest group above it that states one, else
   public.
7. **Access carries down by combination:** the stricter level, and locked when any is. Stated more than once on one
   node, it is the stricter of all statements, locked if any is. Of every other setting stated more than once, the last
   holds.
8. **`CommandPart` and `add`:** a ready-made part is a value, mounted anywhere commands are declared, any number of
   times.
9. **`commandTree`, and `CommandTreeBuilder` with `contribute` and `build()`.** Every contribution names its plugin, and
   every node knows it.
10. **One freeze:** `build()` returns the immutable `CommandTree`, or a `CommandDefinitionFailure` that lists every
    `CommandViolation` at once, each with its command and its plugin. The rules are pure functions over the expanded
    description, and a later unit's rules join the same pass.
11. **A write after the freeze throws `IllegalStateException`.**
12. **The tree** has `Group` and `Leaf` nodes, with their settings as they hold at the node, and an internal path table.
    Nothing in it says how a node was written.
13. **Tests:** the model's rules as a pure function; every violation at once; a part under two parents; a part that
    includes itself; a write after the freeze. This meets, for the model's own rules, the criterion of
    [#5](https://github.com/SpartanLaboratories/KotlinBottools/issues/5) that the validator is a pure function in the
    component set.

**What a caller gets.**

- **One description of the commands,** written as nested blocks, with ready-made parts put wherever they are wanted.
- **Every fault of it at once,** at start-up, each with the command and the plugin it belongs to.
- **A value that cannot change** once built, which every later system reads.

**Acceptance criteria.**

- The types and the functions behave as [§5](#5-design) states, and each behaviour has a test in [§8](#8-the-tests);
  what is not automated is named in [§8.6](#86-what-to-run-r-1025).
- `./gradlew :bottools-core:check` passes with the dump of [§6.29](#629-the-abi-dump-and-the-version).
- `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` carry the text of
  [§6.28](#628-readme-changelog-and-contributing).

---

## 2. Current state

### 2.1 Baseline

The baseline is `main` at `5ba6990`. [#110](https://github.com/SpartanLaboratories/KotlinBottools/issues/110) is the
only landed unit of the phase.

Paths without a module are under `bottools-core/src/main/kotlin/com/spartanlabs/bottools/`.

- `command.option` holds ten files, and no other package under `command` exists: none of the four this unit makes,
  `command`, `command.access`, `command.context` and `command.definition`, holds a file. `annotation` holds the two
  experimental markers.
- `bottools-core/api/bottools-core.api` has 886 lines. The module's `test` task runs 867 tests in 121 classes: gating
  75, component 594, deterministic 142, integration 26, nonfunctional 30
  ([#110 as built](../110-command-options/final-implementation.md#31-the-verification-runs)).
- **What this unit consumes of #110, as built:**
  - the sealed `OptionKey<T>` (`command/option/OptionKey.kt:20`), with `name`, `description`, `kind` (`:26-32`), the
    internal `spec` (`:23`) and `isRequired` (`:35`);
  - `Option<T>` (`:47`) and `OptionalOption<T>` (`:83`). Equality of a key is identity;
  - the internal `OptionSpec.holdsDefault` (`command/option/OptionSpec.kt:30`), `true` with no default, with the
    invoker, and always for a `textOption`;
  - `OptionSpec.values.isGreedy` (`command/option/OptionValues.kt:31`);
  - the internal `OptionKey<T>.bind(raw, invoker): Result<T>` (`command/option/OptionBinding.kt:18`);
  - `ArgumentError.Missing(option)` (`command/option/ArgumentError.kt:33`).
- **The forms this unit follows:** one failure that lists every problem, equal by them (`config/ConfigFailure.kt:29`), a
  problem as a final class with an internal constructor and a place that can be `null` (`config/ConfigProblem.kt:19`),
  the stackless base of expected failures (`failure/BotToolsException.kt:23`), and a gate read from the class files
  (`bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoragePortsGateTest.kt`).
- **No built module has a call site** that could take a definition today
  ([phase design §9.4](../architecture.md#94-adoption-verdicts)), and no existing source or test changes.

**What it sits beside.** This unit takes over three roles of the unbuilt `legacy/`, whose files do not change and leave
with that folder.

| Existing file | What it does | Verdict |
|---|---|---|
| `legacy/src/main/kotlin/bottools/commands/SubCommand.kt:10` | a child enters itself in its parent | replaced: a parent declares its children. Here a `group` block and `add` do; the class style is [#112](https://github.com/SpartanLaboratories/KotlinBottools/issues/112)'s (`command-classes`) |
| `legacy/src/main/kotlin/bottools/commands/MethodCommand.kt:5` | a child made from one function | replaced: here `leaf { handler { } }`; `FunctionCommand` is #112's |
| `legacy/src/main/kotlin/bottools/main/Bot.kt:186` | a registry that silently replaces a command of the same name | in scope: a second declaration of a name is a violation ([§5.8](#58-the-freeze-and-its-rules)) |
| `StoragePortsGateTest.kt` | reads the gate of each gated interface from its class bytes | in scope: tests of the same kind for the new gated types, as [the phase design asks](../architecture.md#94-adoption-verdicts) |

### 2.2 Outside-world facts this unit rests on

| Fact | Source |
|---|---|
| Discord nests a command, a group and a subcommand, and nothing deeper | [`discord-platform-rules.md`](../../research/discord-platform-rules.md), the row "Depth" and point 5 |
| An acknowledgement's own deadline is above zero and at most 2.5 seconds. The ceiling is an engineering margin under Discord's 3 seconds | [`acknowledgement-on-a-deadline.md`](../research/acknowledgement-on-a-deadline.md); [phase design §7.8](../architecture.md#78-the-context-and-its-replies) and [§3](../architecture.md#3-assumptions) |
| `@SubclassOptInRequired` does not apply to a `fun interface` | [phase design §10](../architecture.md#10-extension-and-stability) |
| Without a `@DslMarker` on the context, the outer builder's members resolve inside a handler | [`idiomatic-kotlin-api-shape.md`](../../research/idiomatic-kotlin-api-shape.md) §3, F2 |

### 2.3 What has been compiled

With Kotlin 2.5.0's compiler, in strict explicit-API mode, against the repository's own sources of `command.option`,
`id`, `failure`, `text`, `annotation` and `result`, with stand-ins for JDA's types:

- **Every listing of [§6](#6-file-by-file-changes), both support files of [§8.1](#81-shared-support) and the sample of
  [§5.1](#51-shape) compile** with no error and no warning, and no line is longer than 120 characters. A `fun interface`
  with an extension member compiles under the marker, and a lambda makes a `CommandPart`, which is the first assumption
  of [the phase design §3](../architecture.md#3-assumptions).
- **The sources as they are after each of the stages s1 to s5** ([§5.11](#511-stages)) compile in the same way.
- **The behaviour [§5](#5-design) describes** was run and holds. So does every case of [§8](#8-the-tests), run as a plain
  function: those of a stage against the sources of that stage.
- **The compiler refuses:** `acknowledgement` on a group; `handler` on a group; `access` on a contribution; `leaf` or
  `group` inside a leaf; `add`, `visibility` and every other call of a scope inside `handler { }`; `contribute` inside
  `contribute`; implementing or delegating to a scope, a settings type or a context without the opt-in.
- **The validator library the build uses,** 0.18.2
  ([as built](../../../89-library-on-the-framework/final-implementation.md), lines 20-23), writes the 213 new lines of
  the dump from the compiled classes, and writes the existing blocks exactly as they stand.

Detekt, Dokka and the module's own build have not run on these sources ([§3](#3-assumptions)).

---

## 3. Assumptions

| Assumption | If it turns out false |
|---|---|
| The sources pass detekt and Dokka, and build in the module, as they pass the compiler | Private names or the split of a file change. Nothing public does |
| No real definition nests 16 parts in one another | The number rises |
| A ceiling of 2.5 seconds leaves Discord's 3 seconds enough room | The number changes |
| A part's `declare` declares the same nodes each time and has no other effect | Each place holds what `declare` declared when it ran for it, and the freeze still checks each |
| One thread writes a definition at a time | Declarations are lost or misordered. A builder shared between threads needs a lock that it does not have |

---

## 4. Non-goals

Each with its owner, where it has one:

- **The class style:** `Command`, `GroupCommand`, `LeafCommand`, `GuildLeafCommand` and `FunctionCommand`
  ([#112](https://github.com/SpartanLaboratories/KotlinBottools/issues/112)).
- **Discord's rules and the projection** to JDA's command data: the pattern, case, lengths and totals of names among
  them ([#113](https://github.com/SpartanLaboratories/KotlinBottools/issues/113)).
- **Who may run a command:** the decision over an `Access`
  ([#114](https://github.com/SpartanLaboratories/KotlinBottools/issues/114)).
- **Checks and the cooldown** ([#115](https://github.com/SpartanLaboratories/KotlinBottools/issues/115)).
- **Aliases and path resolution** ([#116](https://github.com/SpartanLaboratories/KotlinBottools/issues/116)).
- **Replies, stores, messages and the locale** on the context
  ([#119](https://github.com/SpartanLaboratories/KotlinBottools/issues/119)).
- **JDA's event on the context** ([#120](https://github.com/SpartanLaboratories/KotlinBottools/issues/120),
  [#121](https://github.com/SpartanLaboratories/KotlinBottools/issues/121)).
- **Running a tree:** nothing here invokes a handler outside a test (#120).
- **Menus** ([#127](https://github.com/SpartanLaboratories/KotlinBottools/issues/127)).
- **Component routes** ([#128](https://github.com/SpartanLaboratories/KotlinBottools/issues/128)).
- **A default visibility for a whole tree.** It can be added later without a break.
- **Public reading of an access's level or lock, and a public lookup by path,** until a unit needs them.
- **A kind on a violation.** Nothing branches on one.
- **Names and descriptions in several languages.**

---

## 5. Design

### 5.1 Shape

A definition is written like this:

```kotlin
val credits = CommandPart {
    leaf("credits", "Who made it") {
        handler { println("$path, from $plugin") }
    }
}

val tree: Result<CommandTree> = commandTree {
    contribute(PluginId("mybot")) {
        group("movie", "Films") {
            visibility(Visibility.PRIVATE)
            leaf("search", "Finds a film") {
                help("Looks the title up and lists what fits it best.")
                val title = add(stringOption("title", "A part of the title"))
                val year = add(integerOption("year", "The year it came out").optional())
                handler { println("${this[title]}, ${optional(year).getOrNull() ?: "any year"}") }
            }
            guildLeaf("announce", "Announces the film of the evening here") {
                visibility(Visibility.PUBLIC)
                access(Access.Manager.locked())
                acknowledgement(Acknowledgement.Manual)
                handler { println(location.guild) }
            }
            add(credits)
        }
        group("book", "Books") { add(credits) }
    }
}
```

The description is written once and read once: declarations, then the expanded definition, then the tree.

```mermaid
flowchart TD
    write[blocks of leaf, guildLeaf, group and add] -- only record --> declarations[declarations]
    declarations --> build[build]
    build --> close[closes the definition to every further write]
    close --> expand[runs the parts and lays out the expanded definition]
    expand --> resolve[resolves each node's settings]
    resolve --> rules[applies the rules]
    rules -- no fault --> tree[CommandTree]
    rules -- one or more faults --> failure[CommandDefinitionFailure with every violation]
```

Four packages, with no cycle among them and no JDA type anywhere:

| Package under `com.spartanlabs.bottools` | Holds | Uses |
|---|---|---|
| `command` | the words | `id` |
| `command.access` | `Access` | no other package of `command` |
| `command.context` | the two contexts and the bound arguments | `annotation`, `command`, `command.option`, `id` |
| `command.definition` | the scopes, the parts, the builder, the freeze and the tree | `annotation`, the three above, `command.option`, `failure`, `id` |

### 5.2 The shared vocabulary

- **`CommandPath(command, vararg below)`** has one word or more by its constructor. It checks no grammar: Discord's
  pattern for a name is a rule of [#113](https://github.com/SpartanLaboratories/KotlinBottools/issues/113). Equality is
  by the words, so `CommandPath("a b")` is not `CommandPath("a", "b")`, though both print `a b`. Adding a word is
  internal.
- **`Invocation`:** `Slash`, `Typed`, `UserMenu`, `MessageMenu`. All four stand from the start, because a kind added to
  a sealed type later breaks an exhaustive `when`. `Typed` does not say what triggered it: nothing a handler does
  depends on that.
- **`InvocationLocation`:** `Guild(guild, channel)` or `DirectMessage(channel)`, with `channel` on the root.
- **`Visibility`:** `PUBLIC`, `PRIVATE`. Discord has two.
- **`Acknowledgement`:** `Automatic(after: Duration? = null)`, where `null` is the bot's own deadline, `Manual` and
  `Immediate`.

### 5.3 Access as a declared value

`Access` is a final class with a private constructor, so that a level added later breaks no `when`. The three values are
properties of its companion, in PascalCase, as a definition reads them: `Access.Manager.locked()`.

- `Manager` is Discord's Manage Server, and `Administrator` its Administrator.
- `locked()` gives a new value of the same level, which a server cannot loosen.
- Equality is by level and lock.
- The level (`AccessLevel`, in order of strictness), the lock and the combination are internal.
- **Combining gives the same in either order,** and serves both an ancestor's access and a second statement on one node,
  so no later statement and no nested node opens what is closed.

### 5.4 What a handler receives

`CommandContext` names one invocation and reads its options:

| Member | What it is |
|---|---|
| `invocation` | how the command was invoked |
| `invoker` | who invoked it |
| `location` | a server's channel, or a direct message |
| `path` | the canonical path of the command |
| `invokedAs` | the words the person used: an alias, else the path |
| `plugin` | the plugin that declared the command |
| `context[option]` | the value of an `Option` |
| `context.optional(option)` | the value of an `OptionalOption`, as a `Result<T>` |

`GuildCommandContext` narrows `location` to `InvocationLocation.Guild`, so its server is always there.

- **An `Option`'s value is always there when a handler runs,** because an invocation with a faulty argument never
  reaches one.
- **An absent optional value** is `Result.failure(ArgumentError.Missing)`.
- **Reading an option the command does not declare is a mistake in the code:** `IllegalArgumentException`, which names
  the option.
- **Both contexts are gated** by `ExperimentalForInheritanceBotToolsApi`, because later units add members.
- **Both carry `@BotToolsDsl`,** so a handler does not reach its leaf's scope by accident. `this@leaf.add(…)` still
  compiles, and throws after the freeze. The cost: a function that takes the steps of a handler has to keep the
  handler's own context type, `suspend fun <C : CommandContext> C.steps(show: suspend C.() -> Unit)`, or a step in a
  server-only leaf cannot read the server.

`BoundArguments` (internal) is the one holder of bound values, keyed by the option itself. Every context delegates its
two reads to it.

### 5.5 The scopes and a node's settings

| Type | What it adds |
|---|---|
| `CommandScope` | `leaf`, `guildLeaf`, `group`, `add(vararg parts)` |
| `GroupScope` | a `CommandScope` and a `NodeSettings` |
| `ContributionScope` | a `CommandScope`; a type of its own, because a contribution later also declares aliases and routes |
| `LeafScope<out C>` | a `LeafSettings`, with `add(option)`, which returns the option it is given, and `handler` |

`guildLeaf` gives its handler a `GuildCommandContext`. The `out` of `LeafScope<out C>` lets a helper on
`LeafScope<CommandContext>` serve a server-only leaf too, which stays server-only.

**Two settings types.** `NodeSettings` is what every node can state: its long help, its visibility and its access.
`LeafSettings` extends it with what a leaf alone can: its acknowledgement. An acknowledgement is how one handler answers
Discord's deadline, and a group has no handler. Each is one type for both styles, so an attribute added later reaches
both at once. This differs from the one type for a group and a leaf, the acknowledgement included, of the phase design's
[§7.2](../architecture.md#72-definitions) ("A node's settings") and
[§7.3](../architecture.md#73-the-open-command-classes) (the row "Every optional attribute").

**What `settings` is in the class style** ([#112](https://github.com/SpartanLaboratories/KotlinBottools/issues/112)):

- in a group class, and so in every base built on `GroupCommand`, `PropertyCommand<T>` among them, a `NodeSettings`;
- in `LeafCommand` and `GuildLeafCommand`, a `LeafSettings`.

A class writes `settings.access(…)`, and `settings.acknowledgement(…)` does not compile in a group class. Whether the
root `Command` declares the member is that unit's, and shows in no call.

| Setting | Where | Stated more than once | Below the node | When nothing is stated |
|---|---|---|---|---|
| Help | every node | the last | stays with its node | none |
| Visibility | every node | the last | holds below until a node states its own | public |
| Access | every node | the stricter, locked if any is | combined all the way down | `Everyone` |
| Acknowledgement | a leaf | the last | no node is below | the mode the tree was opened with |

- **Settings are calls and not properties,** because a statement can combine with the one before it and can be refused
  after the freeze, and nothing has a use for reading a half-written definition.
- **The scopes and the settings are gated interfaces and not sealed:** members are added to them, and a decorator by
  delegation stays possible behind the opt-in.
- **The marker** is on `CommandScope`, `NodeSettings`, `CommandTreeBuilder` and `CommandContext`, which their subtypes
  inherit, and on no part.

### 5.6 A ready-made part

```kotlin
public fun interface CommandPart { public fun CommandScope.declare() }
```

- **`add` only records the part.** `build()` runs `declare`, once for each place the part is mounted in, so every mount
  has fresh nodes: one, several or none. Where a definition is refused for its depth, places can be left out: a part in
  a group at the third level does not run, since the content of that group is not looked at
  ([§5.8](#58-the-freeze-and-its-rules)), and parts nested too deep run only as far as the last point says.
- **The nodes stand where the part was mounted,** in order, and belong to the contribution they are mounted in. A
  handler learns its path from its context. A part declares nodes and cannot state the settings of the group around it.
- **Each run has a scope of its own,** which closes when `declare` returns: a part that kept it, or that writes to a
  scope outside its own, gets `IllegalStateException`. What `declare` throws comes out of `build()`.
- **It is ungated,** since a `fun interface` cannot carry the gate, **and unmarked,** so that a builder block inside a
  class that is a part reaches the class's own members. Its one function is its member set for good.
- **Parts mounted directly in one another are followed 16 deep.** At the seventeenth the whole outermost part is dropped
  with one violation, and nothing more in it runs: neither the seventeenth, nor a part that comes after that one, nor a
  part in any of its groups. So a part that mounts itself, or a factory without an end, stops after 16 runs. Parts
  nested through groups stop at the third level.

### 5.7 Contributions and the builder

- **`CommandTreeBuilder(acknowledgement = Automatic())`** has `contribute(plugin) { }` and `build()`.
  **`commandTree(acknowledgement) { }`** opens one, runs the block and builds. The bot runtime uses the class, since it
  calls `contribute` once for each plugin; a small bot or a test uses the function.
- **The mode given to the builder holds for every leaf that states none,** so every leaf of a tree has a definite one.
- **The parameter and the property are `plugin`,** core's word for a `PluginId` (`KvKey.plugin`): an `owner` is a
  `KvOwner` there. The phase design writes `contribute(owner)`; its names are illustrative where
  [its §15](../architecture.md#15-considerations) does not settle them.
- **A block runs at once,** when it is given. A node, and a contribution, is recorded once its block has returned, so a
  block that throws leaves nothing behind, and its exception passes through.
- **Recording is a write like any other.** Where a block has called `build()` itself, the call that took the block
  throws once the block returns, so no tree leaves a declaration out without an error.
- **One plugin may contribute more than once.** A definition with no contribution freezes to an empty tree. A definition
  is written by one thread at a time.

### 5.8 The freeze and its rules

`build()` first closes the seal, then expands, then checks. After it, whatever the outcome, every write and a second
`build()` throw `IllegalStateException` with `The command definition is frozen: it takes nothing more`. The seal is an
atomic flag, since a late write can come from a handler on another thread.

A rule is a function from the expanded definition to its faults, and `MODEL_RULES` is the list the pass applies. The
violations stand in the order of the definition, and at one place in the order of the rules. A repeated node is still
checked for its own faults.

| Rule, in `MODEL_RULES` order | What it refuses | Where the violation stands | Message |
|---|---|---|---|
| `repeatedNames` | a name declared again under one parent, across contributions at the top | on each later node | `The name is already declared here, by the plugin <the first's>` |
| `cutScopes` | parts nested too deep | on the group or the contribution they are mounted in, once for each, however many of its parts are nested too deep | `A part is mounted in itself, or parts are nested more than 16 deep` |
| `cutScopes` | a group at the third level, whose content is not looked at | on the group | `The group is at the third level, where only a leaf can stand` |
| `emptyGroups` | a group with nothing in it, unless its content was cut by one of the two above | on the group | `The group holds no command` |
| `repeatedOptions` | an option name declared again in a leaf | on the leaf, once for each later option of a name | `The option <name> is declared more than once` |
| `greedyOptions` | a greedy option that is not the last | on the leaf, for each | `The option <name> takes the rest of the text, so it has to be the last option` |
| `refusedDefaults` | a default its option would refuse (`spec.holdsDefault` is `false`) | on the leaf, for each | `The option <name> has a default that it would refuse itself` |
| `handlers` | a leaf with no handler, or with more than one | on the leaf | `The command has no handler`, or `The command has more than one handler` |
| `deadlines` | a leaf whose mode, its own or the tree's, is `Automatic` with a deadline out of bounds | on the leaf | `The deadline of its acknowledgement is <d>: it has to be more than 0s and at most 2.5s` |

No message holds the value of a default. The default of a `textOption` cannot be tested, so nothing reports it.

**The violation.** `CommandViolation(path, plugin, message)` has a `path` that is `null` for a fault of no command, as
`ConfigProblem.key` is for a problem of no key. Parts nested too deep at the top of a contribution are one; a plugin's
id that is too long for the key of its switch ([phase design §7.6](../architecture.md#76-checks-and-messages)) will be
another. This differs from the phase design's [§7.2](../architecture.md#72-definitions), by which each violation names a
command path. The violation has no kind: nothing branches on one.

**The failure.** `CommandDefinitionFailure` extends `BotToolsException`, is equal by its violations, and has the shape
of `ConfigFailure`. Its message is `The command definition has 1 problem:` or
`The command definition has <n> problems:`, then for each a line `- <path> (<plugin>): <message>`, or
`- <plugin>: <message>` where there is no path.

**Where a later unit's rule stands.** The list is in `command.definition`, and `command.registration`, `command.typed`
and `command.reservation` use that package ([phase design §5.2](../architecture.md#52-dependency-direction)). A rule
function kept in one of them would make two packages use each other, so a rule is a file of `command.definition` named
after its subject, and the other package keeps the rest: the projection, the parser, the store. The phase design's
[§5.1](../architecture.md#51-packages) lists Discord's rules under `command.registration`;
[#113](https://github.com/SpartanLaboratories/KotlinBottools/issues/113) settles it when it builds them.

**Not checked here:** Discord's pattern, case, lengths and totals for names (#113). Names are compared exactly as
written.

### 5.9 The tree

| Type | Public members |
|---|---|
| `CommandTree` | `commands` |
| `CommandNode` | `path`, `description`, `plugin`, `help`, `visibility`, `access` |
| `CommandNode.Group` | `children` |
| `CommandNode.Leaf` | `options`, in order; `acknowledgement` |

- Every public list is a copy that cannot be changed.
- **Internal:** `CommandTree.nodes`, the path table, a parent before its children; `Leaf.function`, a `suspend` function
  for any place or for a server alone; `Leaf.isServerOnly`; `CommandNode.facts`.
- The tree is shared freely between threads. Equality of a tree and of a node is identity.
- `CommandNode` is a sealed class with an internal abstract `facts`, as `OptionKey` is with `spec`.
- The texts are `CommandTree(commands=2)`, `Group(movie)` and `Leaf(movie search)`.

### 5.10 Tiers and linkage

- **Everything public is Stable Core** and carries no marker of a tier.
- **Gated, so stable to call and Experimental to implement:** `CommandContext`, `GuildCommandContext`, `CommandScope`,
  `GroupScope`, `ContributionScope`, `LeafScope`, `NodeSettings`, `LeafSettings`.
- **`CommandPart` is open** and keeps its one function. Everything else is sealed, final or an enum.
- **Neither the compiler nor the dump notices when a gate goes,** so tests read it from the class files.
- No public function is `inline`, `reified` or itself `suspend`, so no test from another module is needed.
- `internal` constructors are not in the dump.

### 5.11 Stages

The stages are vertical slices. Each stands on the ones before it and needs nothing of a later one, so the work can stop
after any stage and go on from there. A stage is done when its KDoc ([§7](#7-documentation-impact)) and its tests are
written and `./gradlew :bottools-core:check` passes. s1 to s5 each end with `./gradlew :bottools-core:apiDump` and a
review of the dump. A KDoc names a declaration of a later stage in backticks until that stage makes it a link, because
Dokka fails on a link that does not resolve.

| id | name | brief | kind | steps |
|---|---|---|---|---|
| s1 | Shared words and access | The words of an invocation and the access of a command are values with their own equality and text | work | marker: BotToolsDsl; words: CommandPath, Invocation, InvocationLocation, Visibility and Acknowledgement; access: Access, its lock and its combination; tests: the classes for the words and for access |
| s2 | What a handler receives | A handler's context names its invocation and reads the options bound for it | work | contexts: CommandContext and GuildCommandContext; arguments: BoundArguments; tests: the bound arguments and the contexts' gate |
| s3 | Definitions into a tree | A definition is written in scopes and frozen into a tree that cannot change | work | scopes: the scopes and the settings; records: the seal, the settings and the declarations; tree: CommandTree, its nodes and its path table; freeze: the expansion, the builder and commandTree; tests: the shared support and the classes for scopes, settings, builder and tree |
| s4 | The rules | A faulty definition is refused with every problem at once, each with its command and its plugin | work | failure: CommandViolation and CommandDefinitionFailure; rules: the model's rules and the pass over them; freeze: the rules applied before a tree is made; tests: the classes for the rules and the failure |
| s5 | Ready-made parts | A ready-made part is mounted in any scope and gives fresh commands at each place | work | part: CommandPart and add; expansion: mounted parts and their bound; tests: CommandPartTest |
| s6 | Smoke, surface and texts | A whole definition passes a smoke run, the gates and the marker are in place, and every message is fixed | work | smoke: the gating class; surface: the gates, the marker and the settings; texts: the messages |
| s7 | Documents | The repository's documents describe the definitions | work | documents: README.md, CHANGELOG.md and CONTRIBUTING.md |
| s8 | Proof | The module and the API reference pass with the change | check | core: check bottools-core; sets: run each set's task; reference: check the umbrella's jars and the aggregated reference |

What each stage writes, and what shows it. The dump is the number of lines of `bottools-core/api/bottools-core.api`,
which has 886 before s1.

| Stage | Files | Test classes | Cases | Dump |
|---|---|---|---|---|
| s1 | [§6.1](#61-annotationbottoolsdslkt) to [§6.7](#67-commandaccessaccesskt) | `CommandPathTest`, `InvocationLocationTest`, `AcknowledgementTest`, `AccessTest`, `AccessCombinationDeterministicTest` | 16 | 998 |
| s2 | [§6.8](#68-commandcontextcommandcontextkt) to [§6.10](#610-commandcontextboundargumentskt) | `BoundArgumentsTest`, `CommandContextGateTest` | 6 | 1014 |
| s3 | [§6.11](#611-commanddefinitioncommandscopekt) to [§6.13](#613-commanddefinitionleafscopekt), [§6.15](#615-commanddefinitioncommandtreebuilderkt) to [§6.17](#617-commanddefinitioncommandnodekt), [§6.20](#620-commanddefinitionsealkt) to [§6.25](#625-commanddefinitionexpansionkt), [§6.27](#627-commanddefinitionfreezekt), and the support of [§8.1](#81-shared-support); five of these files in part | `CommandScopeTest`, `NodeSettingsTest`, `CommandTreeBuilderTest`, `CommandTreeTest` | 26 | 1079 |
| s4 | [§6.18](#618-commanddefinitioncommandviolationkt), [§6.19](#619-commanddefinitioncommanddefinitionfailurekt), [§6.26](#626-commanddefinitiondefinitionruleskt), and the rest of `Freeze.kt` and of `Definitions.kt` | `DefinitionRulesTest`, `CommandDefinitionFailureTest` | 18 | 1094 |
| s5 | [§6.14](#614-commanddefinitioncommandpartkt), and the rest of `CommandScope.kt`, `Declarations.kt` and `Expansion.kt` | `CommandPartTest` | 14 | 1099 |
| s6 | none but its tests | `CommandDefinitionGatingTest`, `DefinitionSurfaceTest`, `DefinitionTextsDeterministicTest` | 20 | 1099 |
| s7 | [§6.28](#628-readme-changelog-and-contributing) | none | — | 1099 |
| s8 | none | the runs of [§8.6](#86-what-to-run-r-1025) | — | 1099 |

Five files are written in two stages, and every other file whole in its one stage:

| File | s3 | Later |
|---|---|---|
| `CommandScope.kt` | `CommandScope` without `add`, `GroupScope`, `ContributionScope` | s5: `CommandScope.add` |
| `Declarations.kt` | `NodeDeclaration`, with no supertype; `ScopeRecord`, which records node declarations alone; `GroupDeclaration`, `LeafDeclaration`, `ContributionDeclaration` | s5: the common root `Declaration`, `MountedPart` and `ScopeRecord.add` |
| `Expansion.kt` | each node declaration of a scope expanded; the facts of a node; the cut at the third level, with `LEVELS` and `GROUP_TOO_DEEP` | s5: the flattening of parts, its bound with `NESTED_PARTS` and `NESTED_TOO_DEEP`, and a part's own seal |
| `Freeze.kt` | `freeze`, which lays the definition out and returns its tree; `frozen` | s4: `freeze` applies the rules first, and returns the failure where one is broken |
| `support/bottools/command/definition/Definitions.kt` | all but `faultsOf` and `violations` | s4: these two |

Two functions have a shorter body in s3 than in their listing:

```kotlin
// Expansion.kt, until s5
private fun expanded(scope: ScopeRecord, plugin: PluginId, within: NodeFacts?): ExpandedScope =
    ExpandedScope(scope.declarations.map { expanded(it, plugin, within) })

// Freeze.kt, until s4
internal fun freeze(
    contributions: List<ContributionDeclaration>,
    acknowledgement: Acknowledgement,
): Result<CommandTree> {
    val definition = ExpandedDefinition(contributions.map(Expansion(acknowledgement)::expanded))
    return Result.success(CommandTree(definition.commands.map { it.frozen() }))
}
```

Until s4 nothing is refused: a definition that breaks a rule gives a wrong tree, or an exception where a leaf has not
exactly one handler. `cutScopes` is written whole in s4, where only a group at the third level is cut.

### 5.12 Logging

Nothing here logs, and no event name is added. The failure of a definition is a value handed to whoever starts the bot,
who reports it.

### 5.13 Error handling, signature by signature

An expected failure is in the `Result`: a faulty definition from `build()`, an absent optional value from
`context.optional`. A mistake in the code throws: a write after the freeze, a read of an option the command does not
declare. Nothing here suspends, so there is no cancellation to carry; a handler is a `suspend` function that this unit
stores and does not call.

**Threads.** A definition is written by one thread at a time. A late write is refused from any thread. An `Access`, a
`CommandPath`, the other words, a `CommandTree` with its nodes, a violation and a failure are immutable and are shared
freely. A context is made for one invocation and is never shared.

| Signature | On failure | Expected failures | Programmer errors | Where a `Result` is unwrapped |
|---|---|---|---|---|
| `CommandPath(command, vararg below)`, `words`, `equals`, `hashCode`, `toString`, `plus` (internal) | cannot fail | — | a name that Discord refuses, not checked | — |
| the values of `Invocation`, `InvocationLocation`, `Visibility`, `Acknowledgement` | cannot fail | — | a deadline out of bounds, reported by `build()` | — |
| `Access.Everyone`, `Manager`, `Administrator`, `locked()`, `combinedWith` (internal) | cannot fail | — | — | — |
| `context[option]` | the value | — | an option the command does not declare: `IllegalArgumentException`, which names it | — |
| `context.optional(option)` | `Result.failure(ArgumentError.Missing)` for an absent value | absent | the same | by the handler |
| `BoundArguments[option]` (internal) | the value; a binding that failed is thrown as its `ArgumentError`, and a dispatch never hands one over | — | an option with no entry: `IllegalArgumentException` | — |
| `BoundArguments.optional(option)` (internal) | the binding's `Result` | absent | the same | by the handler |
| `leaf`, `guildLeaf`, `group` | cannot fail for a fault of the definition; what the block throws passes through | — | after the freeze, or where the block has built the definition: `IllegalStateException` | — |
| `add(vararg parts)`, `LeafScope.add(option)`, `handler` | cannot fail for a fault of the definition | — | after the freeze: `IllegalStateException` | — |
| `help`, `visibility`, `access`, `acknowledgement` | cannot fail for a fault of the definition | — | after the freeze: `IllegalStateException` | — |
| `CommandPart.declare` | declares; what it throws comes out of `build()` | — | a write outside its own scope: `IllegalStateException` | — |
| `CommandTreeBuilder(acknowledgement)` | cannot fail | — | — | — |
| `contribute(plugin, block)` | cannot fail for a fault of the definition; what the block throws passes through | — | after the freeze, or where the block has built the definition: `IllegalStateException` | — |
| `build()` | `Result.failure(CommandDefinitionFailure)` | a definition that breaks a rule | a second call: `IllegalStateException`; what a part throws passes through | by whoever starts the bot |
| `commandTree(acknowledgement, block)` | as `build()` | the same | what the block or a part throws passes through | by whoever starts the bot |
| `CommandTree.commands`, the members of `CommandNode`, their `toString` | cannot fail; a write to a list throws `UnsupportedOperationException` | — | — | — |
| `CommandViolation`, `CommandDefinitionFailure` and their members | cannot fail | — | — | — |
| `Seal.checkOpen` (internal) | throws | — | a closed seal: `IllegalStateException` | — |
| `Seal.whileOpen` (internal) | what its block gives; what the block throws passes through | — | a seal closed before the block or by it: `IllegalStateException` | — |
| `Seal.close` (internal) | returns `false` when it was closed already, and throws nothing | — | — | — |
| `Expansion.expanded`, `freeze` (internal) | `freeze` returns the `Result` of `build()` | as `build()` | what a part throws passes through | — |
| `violationsOf(definition, rules)`, the rules (internal) | cannot fail | — | a rule that faults a place outside the definition: `NoSuchElementException` | — |
| `Leaf.function` (internal) | a `suspend` function; nothing here calls it | — | — | — |

No `Result` is unwrapped in this unit's main code.

---

## 6. File-by-file changes

Main paths are under `bottools-core/src/main/kotlin/com/spartanlabs/bottools/`, and test paths under
`bottools-core/src/test/kotlin/com/spartanlabs/testing/`. The tests are specified in [§8](#8-the-tests).

| File | Change | Stage |
|---|---|---|
| `annotation/BotToolsDsl.kt` | new | s1 |
| `command/CommandPath.kt` | new | s1 |
| `command/Invocation.kt` | new | s1 |
| `command/InvocationLocation.kt` | new | s1 |
| `command/Visibility.kt` | new | s1 |
| `command/Acknowledgement.kt` | new | s1 |
| `command/access/Access.kt` | new | s1 |
| `command/context/CommandContext.kt` | new | s2 |
| `command/context/GuildCommandContext.kt` | new | s2 |
| `command/context/BoundArguments.kt` | new | s2 |
| `command/definition/CommandScope.kt` | new | s3, s5 |
| `command/definition/NodeSettings.kt` | new | s3 |
| `command/definition/LeafScope.kt` | new | s3 |
| `command/definition/CommandPart.kt` | new | s5 |
| `command/definition/CommandTreeBuilder.kt` | new | s3 |
| `command/definition/CommandTree.kt` | new | s3 |
| `command/definition/CommandNode.kt` | new | s3 |
| `command/definition/CommandViolation.kt` | new | s4 |
| `command/definition/CommandDefinitionFailure.kt` | new | s4 |
| `command/definition/Seal.kt` | new | s3 |
| `command/definition/SettingsRecords.kt` | new | s3 |
| `command/definition/Declarations.kt` | new | s3, s5 |
| `command/definition/LeafFunction.kt` | new | s3 |
| `command/definition/ExpandedDefinition.kt` | new | s3 |
| `command/definition/Expansion.kt` | new | s3, s5 |
| `command/definition/DefinitionRules.kt` | new | s4 |
| `command/definition/Freeze.kt` | new | s3, s4 |
| `bottools-core/api/bottools-core.api` | regenerated | s1 to s5 |
| `support/bottools/command/definition/Definitions.kt` | new | s3, s4 |
| `support/bottools/command/context/TypedInvocation.kt` | new | s3 |
| `gating/bottools/command/definition/CommandDefinitionGatingTest.kt` | new | s6 |
| `component/bottools/command/CommandPathTest.kt` | new | s1 |
| `component/bottools/command/InvocationLocationTest.kt` | new | s1 |
| `component/bottools/command/AcknowledgementTest.kt` | new | s1 |
| `component/bottools/command/access/AccessTest.kt` | new | s1 |
| `component/bottools/command/context/BoundArgumentsTest.kt` | new | s2 |
| `component/bottools/command/context/CommandContextGateTest.kt` | new | s2 |
| `component/bottools/command/definition/CommandScopeTest.kt` | new | s3 |
| `component/bottools/command/definition/NodeSettingsTest.kt` | new | s3 |
| `component/bottools/command/definition/DefinitionRulesTest.kt` | new | s4 |
| `component/bottools/command/definition/CommandTreeBuilderTest.kt` | new | s3 |
| `component/bottools/command/definition/CommandTreeTest.kt` | new | s3 |
| `component/bottools/command/definition/CommandDefinitionFailureTest.kt` | new | s4 |
| `component/bottools/command/definition/CommandPartTest.kt` | new | s5 |
| `component/bottools/command/definition/DefinitionSurfaceTest.kt` | new | s6 |
| `deterministic/bottools/command/access/AccessCombinationDeterministicTest.kt` | new | s1 |
| `deterministic/bottools/command/definition/DefinitionTextsDeterministicTest.kt` | new | s6 |
| `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md` | as [§6.28](#628-readme-changelog-and-contributing) | s7 |

No landed source file changes, no build file changes and no dependency is added. The listings below are the files as
they are after s5; [§5.11](#511-stages) says which part comes in which stage. They leave KDoc out, which
[§7](#7-documentation-impact) specifies. Their line comments go into the files, and main source files carry the
repository's `//region` import layout. No file logs anything.

### 6.1 `annotation/BotToolsDsl.kt`

```kotlin
package com.spartanlabs.bottools.annotation

@DslMarker
@Target(AnnotationTarget.CLASS)
@Retention(AnnotationRetention.BINARY)
@MustBeDocumented
public annotation class BotToolsDsl
```

`BINARY` retention puts the marker into the class files, where a test reads it, and the ABI dump lists the annotation
class.

### 6.2 `command/CommandPath.kt`

```kotlin
package com.spartanlabs.bottools.command

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Collections
//endregion

public class CommandPath private constructor(words: List<String>) {

    public constructor(command: String, vararg below: String) : this(listOf(command) + below)

    public val words: List<String> = Collections.unmodifiableList(words)

    internal operator fun plus(name: String): CommandPath = CommandPath(words + name)

    override fun equals(other: Any?): Boolean = other is CommandPath && words == other.words

    override fun hashCode(): Int = words.hashCode()

    override fun toString(): String = words.joinToString(" ")
}
```

The private constructor takes the list; the public one asks for a first word, so an empty path cannot be written. The
list of the public constructor is a new one, so a change to the array that was passed does not reach the path.

### 6.3 `command/Invocation.kt`

```kotlin
package com.spartanlabs.bottools.command

public sealed interface Invocation {

    public data object Slash : Invocation

    public data object Typed : Invocation

    public data object UserMenu : Invocation

    public data object MessageMenu : Invocation
}
```

### 6.4 `command/InvocationLocation.kt`

```kotlin
package com.spartanlabs.bottools.command

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.GuildId
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

public sealed interface InvocationLocation {

    public val channel: ChannelId

    public class Guild(public val guild: GuildId, override val channel: ChannelId) : InvocationLocation {

        override fun equals(other: Any?): Boolean = other is Guild && guild == other.guild && channel == other.channel

        override fun hashCode(): Int = Objects.hash(guild, channel)

        override fun toString(): String = "Guild(guild=$guild, channel=$channel)"
    }

    public class DirectMessage(override val channel: ChannelId) : InvocationLocation {

        override fun equals(other: Any?): Boolean = other is DirectMessage && channel == other.channel

        override fun hashCode(): Int = channel.hashCode()

        override fun toString(): String = "DirectMessage(channel=$channel)"
    }
}
```

The classes are written as `KvOwner` is: plain classes with their own `equals`, `hashCode` and `toString`, so that a
property can be added.

### 6.5 `command/Visibility.kt`

```kotlin
package com.spartanlabs.bottools.command

public enum class Visibility {

    PUBLIC,

    PRIVATE,
}
```

### 6.6 `command/Acknowledgement.kt`

```kotlin
package com.spartanlabs.bottools.command

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration
//endregion

public sealed interface Acknowledgement {

    public class Automatic(public val after: Duration? = null) : Acknowledgement {

        override fun equals(other: Any?): Boolean = other is Automatic && after == other.after

        override fun hashCode(): Int = after.hashCode()

        override fun toString(): String = "Automatic(after=$after)"
    }

    public data object Manual : Acknowledgement

    public data object Immediate : Acknowledgement
}
```

`Automatic` is a class and not a `data class`, so that a property can be added. Its deadline is not checked here: a
value out of bounds is a violation of the freeze.

### 6.7 `command/access/Access.kt`

```kotlin
package com.spartanlabs.bottools.command.access

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

public class Access private constructor(internal val level: AccessLevel, internal val isLocked: Boolean) {

    public fun locked(): Access = Access(level, isLocked = true)

    internal fun combinedWith(other: Access): Access =
        Access(maxOf(level, other.level), isLocked = isLocked || other.isLocked)

    override fun equals(other: Any?): Boolean =
        other is Access && level == other.level && isLocked == other.isLocked

    override fun hashCode(): Int = Objects.hash(level, isLocked)

    override fun toString(): String = if (isLocked) "Access(${level.word}, locked)" else "Access(${level.word})"

    public companion object {

        public val Everyone: Access = Access(AccessLevel.EVERYONE, isLocked = false)

        public val Manager: Access = Access(AccessLevel.MANAGER, isLocked = false)

        public val Administrator: Access = Access(AccessLevel.ADMINISTRATOR, isLocked = false)
    }
}

// In order of strictness: the stricter of two levels is the greater one.
internal enum class AccessLevel(val word: String) {
    EVERYONE("Everyone"),
    MANAGER("Manager"),
    ADMINISTRATOR("Administrator"),
}
```

`combinedWith` takes the greater level and either lock, so it gives the same in either order. `AccessLevel.word` is the
level as `toString` writes it.

### 6.8 `command/context/CommandContext.kt`

```kotlin
package com.spartanlabs.bottools.command.context

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.BotToolsDsl
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.Invocation
import com.spartanlabs.bottools.command.InvocationLocation
import com.spartanlabs.bottools.command.option.Option
import com.spartanlabs.bottools.command.option.OptionalOption
import com.spartanlabs.bottools.id.PluginId
import com.spartanlabs.bottools.id.UserId
//endregion

@BotToolsDsl
@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface CommandContext {

    public val invocation: Invocation

    public val invoker: UserId

    public val location: InvocationLocation

    public val path: CommandPath

    public val invokedAs: CommandPath

    public val plugin: PluginId

    public operator fun <T : Any> get(option: Option<T>): T

    public fun <T : Any> optional(option: OptionalOption<T>): Result<T>
}
```

The gate keeps implementing the interface Experimental, so a later unit adds members. The marker is what keeps the calls
of an enclosing scope out of a handler.

### 6.9 `command/context/GuildCommandContext.kt`

```kotlin
package com.spartanlabs.bottools.command.context

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.command.InvocationLocation
//endregion

@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface GuildCommandContext : CommandContext {

    override val location: InvocationLocation.Guild
}
```

The marker is inherited. The gate is stated again, because a gated supertype asks it of each subtype.

### 6.10 `command/context/BoundArguments.kt`

```kotlin
package com.spartanlabs.bottools.command.context

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.option.Option
import com.spartanlabs.bottools.command.option.OptionKey
import com.spartanlabs.bottools.command.option.OptionalOption
//endregion

internal class BoundArguments(private val values: Map<OptionKey<*>, Result<Any>>) {

    operator fun <T : Any> get(option: Option<T>): T = bound(option).getOrThrow()

    fun <T : Any> optional(option: OptionalOption<T>): Result<T> = bound(option)

    private fun <T : Any> bound(option: OptionKey<T>): Result<T> {
        val value = requireNotNull(values[option]) { "The option ${option.name} is not declared by this command" }
        // The value was read by this very option: keys compare by identity.
        @Suppress("UNCHECKED_CAST")
        return value as Result<T>
    }
}
```

The map has one entry for each option the command declares, the absent ones included, so a missing entry means an option
of another command. The unchecked cast is safe because keys compare by identity: an entry is found only for the very
option that read it.

### 6.11 `command/definition/CommandScope.kt`

```kotlin
package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.BotToolsDsl
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.command.context.CommandContext
import com.spartanlabs.bottools.command.context.GuildCommandContext
//endregion

@BotToolsDsl
@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface CommandScope {

    public fun leaf(name: String, description: String, block: LeafScope<CommandContext>.() -> Unit)

    public fun guildLeaf(name: String, description: String, block: LeafScope<GuildCommandContext>.() -> Unit)

    public fun group(name: String, description: String, block: GroupScope.() -> Unit)

    public fun add(vararg parts: CommandPart)
}

@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface GroupScope : CommandScope, NodeSettings

@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface ContributionScope : CommandScope
```

Each of the three interfaces states the gate. `add` comes in s5, with `CommandPart`.

### 6.12 `command/definition/NodeSettings.kt`

```kotlin
package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.BotToolsDsl
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.command.Acknowledgement
import com.spartanlabs.bottools.command.Visibility
import com.spartanlabs.bottools.command.access.Access
//endregion

@BotToolsDsl
@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface NodeSettings {

    public fun help(text: String)

    public fun visibility(visibility: Visibility)

    public fun access(access: Access)
}

@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface LeafSettings : NodeSettings {

    public fun acknowledgement(mode: Acknowledgement)
}
```

### 6.13 `command/definition/LeafScope.kt`

```kotlin
package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.command.context.CommandContext
import com.spartanlabs.bottools.command.option.OptionKey
//endregion

@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface LeafScope<out C : CommandContext> : LeafSettings {

    public fun <O : OptionKey<*>> add(option: O): O

    public fun handler(block: suspend C.() -> Unit)
}
```

`add` returns its argument in its own type, so `val place = add(stringOption("place", "…"))` is an `Option<String>`.
`out C` is legal because `C` stands only as the receiver of the handler that `handler` takes.

### 6.14 `command/definition/CommandPart.kt`

```kotlin
package com.spartanlabs.bottools.command.definition

public fun interface CommandPart {

    public fun CommandScope.declare()
}
```

### 6.15 `command/definition/CommandTreeBuilder.kt`

```kotlin
package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.BotToolsDsl
import com.spartanlabs.bottools.command.Acknowledgement
import com.spartanlabs.bottools.id.PluginId
//endregion

@BotToolsDsl
public class CommandTreeBuilder(acknowledgement: Acknowledgement = Acknowledgement.Automatic()) {

    private val defaultMode = acknowledgement
    private val seal = Seal()
    private val contributions = mutableListOf<ContributionDeclaration>()

    public fun contribute(plugin: PluginId, block: ContributionScope.() -> Unit) {
        contributions += seal.whileOpen { ContributionDeclaration(plugin, ScopeRecord(seal)).apply(block) }
    }

    public fun build(): Result<CommandTree> {
        check(seal.close()) { FROZEN }
        return freeze(contributions, defaultMode)
    }
}

public fun commandTree(
    acknowledgement: Acknowledgement = Acknowledgement.Automatic(),
    block: CommandTreeBuilder.() -> Unit,
): Result<CommandTree> = CommandTreeBuilder(acknowledgement).apply(block).build()
```

- `contribute` adds the declaration once its block has returned, and only where the definition still takes writes then.
- `build` closes the seal in one atomic step, so of two calls one wins and the other throws.
- The private property is not named `acknowledgement`: with that name, the compiler refuses `acknowledgement(…)` on a
  group as a private property of the builder that cannot be reached, and not as a name that does not exist there.
- `commandTree` and `CommandTreeBuilder.build` are the two entries, and the file facade `CommandTreeBuilderKt` is part
  of the binary surface from the first release on, so the file is never renamed.

### 6.16 `command/definition/CommandTree.kt`

```kotlin
package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.CommandPath
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Collections
//endregion

public class CommandTree internal constructor(commands: List<CommandNode>) {

    public val commands: List<CommandNode> = Collections.unmodifiableList(commands.toList())

    internal val nodes: Map<CommandPath, CommandNode> =
        commands.flatMap { it.withDescendants() }.associateBy { it.path }

    override fun toString(): String = "CommandTree(commands=${commands.size})"
}

private fun CommandNode.withDescendants(): List<CommandNode> = when (this) {
    is CommandNode.Group -> listOf(this) + children.flatMap { it.withDescendants() }
    is CommandNode.Leaf -> listOf(this)
}
```

`associateBy` keeps the order of the list it reads, which is a parent before its children. A tree is made from a
definition that keeps every rule, so no two nodes share a path.

### 6.17 `command/definition/CommandNode.kt`

```kotlin
package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.Acknowledgement
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.Visibility
import com.spartanlabs.bottools.command.access.Access
import com.spartanlabs.bottools.command.option.OptionKey
import com.spartanlabs.bottools.id.PluginId
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Collections
//endregion

public sealed class CommandNode {

    internal abstract val facts: NodeFacts

    public val path: CommandPath get() = facts.path

    public val description: String get() = facts.description

    public val plugin: PluginId get() = facts.plugin

    public val help: String? get() = facts.help

    public val visibility: Visibility get() = facts.visibility

    public val access: Access get() = facts.access

    public class Group internal constructor(
        internal override val facts: NodeFacts,
        children: List<CommandNode>,
    ) : CommandNode() {

        public val children: List<CommandNode> = Collections.unmodifiableList(children.toList())

        override fun toString(): String = "Group($path)"
    }

    public class Leaf internal constructor(
        internal override val facts: NodeFacts,
        options: List<OptionKey<*>>,
        public val acknowledgement: Acknowledgement,
        internal val function: LeafFunction,
    ) : CommandNode() {

        public val options: List<OptionKey<*>> = Collections.unmodifiableList(options.toList())

        internal val isServerOnly: Boolean get() = function is LeafFunction.ServerOnly

        override fun toString(): String = "Leaf($path)"
    }
}

internal class NodeFacts(
    val path: CommandPath,
    val description: String,
    val plugin: PluginId,
    val help: String?,
    val visibility: Visibility,
    val access: Access,
)
```

`facts` is an abstract internal member and not a constructor parameter of the sealed base: a sealed class's synthetic
constructor is recorded in the ABI dump with its parameter types, and would put the internal `NodeFacts` in the public
surface. `NodeFacts` carries what every node has, from the expansion to the frozen node.

### 6.18 `command/definition/CommandViolation.kt`

```kotlin
package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.id.PluginId
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

public class CommandViolation internal constructor(
    public val path: CommandPath?,
    public val plugin: PluginId,
    public val message: String,
) {

    override fun equals(other: Any?): Boolean =
        other is CommandViolation && path == other.path && plugin == other.plugin && message == other.message

    override fun hashCode(): Int = Objects.hash(path, plugin, message)

    override fun toString(): String = "CommandViolation(path=$path, plugin=$plugin, message=$message)"
}
```

### 6.19 `command/definition/CommandDefinitionFailure.kt`

```kotlin
package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.BotToolsException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Collections
//endregion

public class CommandDefinitionFailure internal constructor(
    violations: List<CommandViolation>,
) : BotToolsException(listing(violations)) {

    public val violations: List<CommandViolation> = Collections.unmodifiableList(violations.toList())

    override fun equals(other: Any?): Boolean = other is CommandDefinitionFailure && violations == other.violations

    override fun hashCode(): Int = violations.hashCode()
}

private fun listing(violations: List<CommandViolation>): String {
    val heading = if (violations.size == 1) "1 problem" else "${violations.size} problems"
    return violations.joinToString(separator = "", prefix = "The command definition has $heading:") { "\n- ${it.line}" }
}

private val CommandViolation.line: String
    get() = if (path == null) "$plugin: $message" else "$path ($plugin): $message"
```

The message is built before the copy of the list is stored, from the list that was passed.

### 6.20 `command/definition/Seal.kt`

```kotlin
package com.spartanlabs.bottools.command.definition

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.concurrent.atomic.AtomicBoolean
//endregion

internal class Seal {

    private val isClosed = AtomicBoolean()

    fun checkOpen() = check(!isClosed.get()) { FROZEN }

    fun <T> whileOpen(block: () -> T): T {
        checkOpen()
        return block().also { checkOpen() }
    }

    fun close(): Boolean = isClosed.compareAndSet(false, true)
}

internal const val FROZEN = "The command definition is frozen: it takes nothing more"
```

One seal serves a builder with every scope its blocks open. Each run of a part has one of its own. `whileOpen` checks
before its block and again after it, because a block can build the definition itself.

### 6.21 `command/definition/SettingsRecords.kt`

```kotlin
package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.command.Acknowledgement
import com.spartanlabs.bottools.command.Visibility
import com.spartanlabs.bottools.command.access.Access
//endregion

@OptIn(ExperimentalForInheritanceBotToolsApi::class)
internal open class NodeSettingsRecord(private val seal: Seal) : NodeSettings {

    var help: String? = null
        private set

    var visibility: Visibility? = null
        private set

    var access: Access = Access.Everyone
        private set

    override fun help(text: String) = write { help = text }

    override fun visibility(visibility: Visibility) = write { this.visibility = visibility }

    override fun access(access: Access) = write { this.access = this.access.combinedWith(access) }

    protected fun write(change: () -> Unit) {
        seal.checkOpen()
        change()
    }
}

@OptIn(ExperimentalForInheritanceBotToolsApi::class)
internal class LeafSettingsRecord(seal: Seal) : NodeSettingsRecord(seal), LeafSettings {

    var acknowledgement: Acknowledgement? = null
        private set

    override fun acknowledgement(mode: Acknowledgement) = write { acknowledgement = mode }
}
```

`access` combines with what was stated before, and starts from `Everyone`, which combines to the other value. `help`,
`visibility` and `acknowledgement` keep the last statement, and `null` means none was made.

### 6.22 `command/definition/Declarations.kt`

```kotlin
package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.command.context.CommandContext
import com.spartanlabs.bottools.command.context.GuildCommandContext
import com.spartanlabs.bottools.command.option.OptionKey
import com.spartanlabs.bottools.id.PluginId
//endregion

internal sealed interface Declaration

internal class MountedPart(val part: CommandPart) : Declaration

internal sealed interface NodeDeclaration : Declaration {
    val name: String
    val description: String
    val settings: NodeSettingsRecord
}

@OptIn(ExperimentalForInheritanceBotToolsApi::class)
internal class ScopeRecord(private val seal: Seal) : CommandScope {

    private val declared = mutableListOf<Declaration>()

    val declarations: List<Declaration> get() = declared

    override fun leaf(name: String, description: String, block: LeafScope<CommandContext>.() -> Unit) =
        declare(LeafDeclaration(name, description, seal, LeafFunction::AnyPlace), block)

    override fun guildLeaf(name: String, description: String, block: LeafScope<GuildCommandContext>.() -> Unit) =
        declare(LeafDeclaration(name, description, seal, LeafFunction::ServerOnly), block)

    override fun group(name: String, description: String, block: GroupScope.() -> Unit) =
        declare(GroupDeclaration(name, description, seal), block)

    override fun add(vararg parts: CommandPart) {
        seal.checkOpen()
        parts.mapTo(declared, ::MountedPart)
    }

    // Recorded once its block has returned: a block that throws leaves nothing behind.
    private fun <N : NodeDeclaration> declare(node: N, block: N.() -> Unit) {
        declared += seal.whileOpen { node.apply(block) }
    }
}

@OptIn(ExperimentalForInheritanceBotToolsApi::class)
internal class GroupDeclaration private constructor(
    override val name: String,
    override val description: String,
    override val settings: NodeSettingsRecord,
    val children: ScopeRecord,
) : NodeDeclaration, GroupScope, CommandScope by children, NodeSettings by settings {

    constructor(name: String, description: String, seal: Seal) :
        this(name, description, NodeSettingsRecord(seal), ScopeRecord(seal))
}

@OptIn(ExperimentalForInheritanceBotToolsApi::class)
internal class LeafDeclaration<C : CommandContext> private constructor(
    override val name: String,
    override val description: String,
    override val settings: LeafSettingsRecord,
    private val seal: Seal,
    private val asFunction: (suspend C.() -> Unit) -> LeafFunction,
) : NodeDeclaration, LeafScope<C>, LeafSettings by settings {

    constructor(name: String, description: String, seal: Seal, asFunction: (suspend C.() -> Unit) -> LeafFunction) :
        this(name, description, LeafSettingsRecord(seal), seal, asFunction)

    private val keys = mutableListOf<OptionKey<*>>()
    private val handlers = mutableListOf<LeafFunction>()

    val options: List<OptionKey<*>> get() = keys

    val functions: List<LeafFunction> get() = handlers

    override fun <O : OptionKey<*>> add(option: O): O {
        seal.checkOpen()
        keys += option
        return option
    }

    override fun handler(block: suspend C.() -> Unit) {
        seal.checkOpen()
        handlers += asFunction(block)
    }
}

@OptIn(ExperimentalForInheritanceBotToolsApi::class)
internal class ContributionDeclaration(
    val plugin: PluginId,
    val commands: ScopeRecord,
) : ContributionScope, CommandScope by commands
```

- **The declarations are the scopes.** A `GroupDeclaration` is the `GroupScope` its block writes to, and a
  `LeafDeclaration` the `LeafScope`, so nothing is copied from a scope into a record.
- **Delegation joins the two halves of a group:** the children through a `ScopeRecord`, the settings through a
  `NodeSettingsRecord`.
- `MountedPart`, the common root `Declaration` and `ScopeRecord.add` come in s5 ([§5.11](#511-stages)).

### 6.23 `command/definition/LeafFunction.kt`

```kotlin
package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.context.CommandContext
import com.spartanlabs.bottools.command.context.GuildCommandContext
//endregion

internal sealed interface LeafFunction {

    class AnyPlace(val handle: suspend CommandContext.() -> Unit) : LeafFunction

    class ServerOnly(val handle: suspend GuildCommandContext.() -> Unit) : LeafFunction
}
```

The two classes keep the handler's receiver type, so whoever runs a server-only leaf has to hand it a
`GuildCommandContext`.

### 6.24 `command/definition/ExpandedDefinition.kt`

```kotlin
package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.Acknowledgement
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.option.OptionKey
import com.spartanlabs.bottools.id.PluginId
//endregion

internal class ExpandedDefinition(val contributions: List<ExpandedContribution>) {

    val commands: List<ExpandedNode> = contributions.flatMap { it.scope.nodes }

    val places: List<DefinitionPlace> =
        contributions.flatMap { listOf(it) + it.scope.nodes.flatMap(::withDescendants) }

    val groups: List<ExpandedGroup> = places.filterIsInstance<ExpandedGroup>()

    val leaves: List<ExpandedLeaf> = places.filterIsInstance<ExpandedLeaf>()

    private fun withDescendants(node: ExpandedNode): List<ExpandedNode> = when (node) {
        is ExpandedGroup -> listOf(node) + node.scope.nodes.flatMap(::withDescendants)
        is ExpandedLeaf -> listOf(node)
    }
}

internal sealed interface DefinitionPlace {
    val path: CommandPath?
    val plugin: PluginId
}

internal class ExpandedContribution(override val plugin: PluginId, val scope: ExpandedScope) : DefinitionPlace {
    override val path: CommandPath? get() = null
}

internal sealed interface ExpandedNode : DefinitionPlace {
    val facts: NodeFacts
    override val path: CommandPath get() = facts.path
    override val plugin: PluginId get() = facts.plugin
}

internal class ExpandedGroup(override val facts: NodeFacts, val scope: ExpandedScope) : ExpandedNode

internal class ExpandedLeaf(
    override val facts: NodeFacts,
    val options: List<OptionKey<*>>,
    val acknowledgement: Acknowledgement,
    val functions: List<LeafFunction>,
) : ExpandedNode

internal class ExpandedScope(val nodes: List<ExpandedNode>, val cut: String? = null)
```

`places` holds everything a violation can stand on, in the order of the definition: each contribution, followed by its
nodes, each node before its children. The classes compare by identity, so two nodes of one path are two places.

### 6.25 `command/definition/Expansion.kt`

```kotlin
package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.Acknowledgement
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.Visibility
import com.spartanlabs.bottools.id.PluginId
//endregion

internal class Expansion(private val acknowledgement: Acknowledgement) {

    fun expanded(contribution: ContributionDeclaration): ExpandedContribution =
        ExpandedContribution(contribution.plugin, expanded(contribution.commands, contribution.plugin, within = null))

    private fun expanded(scope: ScopeRecord, plugin: PluginId, within: NodeFacts?): ExpandedScope {
        val flattened = scope.declarations.map { it.nodes(nesting = 0) }
        val nodes = flattened.filterNotNull().flatten().map { expanded(it, plugin, within) }
        return ExpandedScope(nodes, cut = if (null in flattened) NESTED_TOO_DEEP else null)
    }

    private fun expanded(node: NodeDeclaration, plugin: PluginId, within: NodeFacts?): ExpandedNode {
        val facts = facts(node, plugin, within)
        return when (node) {
            is GroupDeclaration -> ExpandedGroup(facts, children(node, facts))
            is LeafDeclaration<*> -> ExpandedLeaf(
                facts,
                node.options.toList(),
                node.settings.acknowledgement ?: acknowledgement,
                node.functions.toList(),
            )
        }
    }

    private fun children(group: GroupDeclaration, facts: NodeFacts): ExpandedScope =
        if (facts.path.words.size < LEVELS) {
            expanded(group.children, facts.plugin, facts)
        } else {
            ExpandedScope(emptyList(), cut = GROUP_TOO_DEEP)
        }

    private fun facts(node: NodeDeclaration, plugin: PluginId, within: NodeFacts?) = NodeFacts(
        path = within?.path?.plus(node.name) ?: CommandPath(node.name),
        description = node.description,
        plugin = plugin,
        help = node.settings.help,
        visibility = node.settings.visibility ?: within?.visibility ?: Visibility.PUBLIC,
        access = within?.access?.combinedWith(node.settings.access) ?: node.settings.access,
    )

    // null where parts nest too deep. That drops the whole outermost part, so a part without an end stops at once.
    private fun Declaration.nodes(nesting: Int): List<NodeDeclaration>? = when (this) {
        is NodeDeclaration -> listOf(this)
        is MountedPart -> if (nesting == NESTED_PARTS) null else part.declared().allNodes(nesting + 1)
    }

    private fun List<Declaration>.allNodes(nesting: Int): List<NodeDeclaration>? =
        flatMap { it.nodes(nesting) ?: return null }

    private fun CommandPart.declared(): List<Declaration> {
        val seal = Seal()
        val scope = ScopeRecord(seal)
        try {
            scope.declare()
        } finally {
            seal.close()
        }
        return scope.declarations
    }
}

private const val LEVELS = 3
private const val NESTED_PARTS = 16
private const val NESTED_TOO_DEEP = "A part is mounted in itself, or parts are nested more than $NESTED_PARTS deep"
private const val GROUP_TOO_DEEP = "The group is at the third level, where only a leaf can stand"
```

- **A scope is flattened first:** each mounted part is run and replaced by what it declared. Then each node is expanded,
  which runs the parts inside it.
- **`nodes(nesting)` returns `null`** where parts nest too deep, and `allNodes` returns at the first such part, so a
  part that mounts itself more than once still stops after one chain of 16.
- **The facts of a node** are resolved on the way down: its path, its visibility and its access come from the group
  above it.
- A group at the third level is not expanded, so what stands in it is neither run nor checked.

### 6.26 `command/definition/DefinitionRules.kt`

```kotlin
package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.Acknowledgement
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration
import kotlin.time.Duration.Companion.seconds
//endregion

internal typealias DefinitionRule = (ExpandedDefinition) -> List<Fault>

internal class Fault(val place: DefinitionPlace, val message: String)

internal val MODEL_RULES: List<DefinitionRule> = listOf(
    ::repeatedNames,
    ::cutScopes,
    ::emptyGroups,
    ::repeatedOptions,
    ::greedyOptions,
    ::refusedDefaults,
    ::handlers,
    ::deadlines,
)

private val LONGEST_DEADLINE: Duration = 2.5.seconds

internal fun violationsOf(definition: ExpandedDefinition, rules: List<DefinitionRule>): List<CommandViolation> {
    val order = definition.places.withIndex().associate { (index, place) -> place to index }
    return rules.flatMap { it(definition) }
        .sortedBy { order.getValue(it.place) }
        .map { CommandViolation(it.place.path, it.place.plugin, it.message) }
}

private fun repeatedNames(definition: ExpandedDefinition): List<Fault> =
    (listOf(definition.commands) + definition.groups.map { it.scope.nodes }).flatMap { siblings ->
        siblings.groupBy { it.path }.values.flatMap { same ->
            same.drop(1).map { Fault(it, "The name is already declared here, by the plugin ${same.first().plugin}") }
        }
    }

private fun cutScopes(definition: ExpandedDefinition): List<Fault> =
    definition.contributions.mapNotNull { place -> place.scope.cut?.let { Fault(place, it) } } +
        definition.groups.mapNotNull { place -> place.scope.cut?.let { Fault(place, it) } }

private fun emptyGroups(definition: ExpandedDefinition): List<Fault> = definition.groups
    .filter { it.scope.nodes.isEmpty() && it.scope.cut == null }
    .map { Fault(it, "The group holds no command") }

private fun repeatedOptions(definition: ExpandedDefinition): List<Fault> = definition.leaves.flatMap { leaf ->
    val names = mutableSetOf<String>()
    leaf.options.filterNot { names.add(it.name) }
        .map { Fault(leaf, "The option ${it.name} is declared more than once") }
}

private fun greedyOptions(definition: ExpandedDefinition): List<Fault> = definition.leaves.flatMap { leaf ->
    leaf.options.dropLast(1).filter { it.spec.values.isGreedy }
        .map { Fault(leaf, "The option ${it.name} takes the rest of the text, so it has to be the last option") }
}

private fun refusedDefaults(definition: ExpandedDefinition): List<Fault> = definition.leaves.flatMap { leaf ->
    leaf.options.filterNot { it.spec.holdsDefault }
        .map { Fault(leaf, "The option ${it.name} has a default that it would refuse itself") }
}

private fun handlers(definition: ExpandedDefinition): List<Fault> = definition.leaves.mapNotNull { leaf ->
    when (leaf.functions.size) {
        0 -> Fault(leaf, "The command has no handler")
        1 -> null
        else -> Fault(leaf, "The command has more than one handler")
    }
}

private fun deadlines(definition: ExpandedDefinition): List<Fault> = definition.leaves.mapNotNull { leaf ->
    val after = (leaf.acknowledgement as? Acknowledgement.Automatic)?.after ?: return@mapNotNull null
    if (after > Duration.ZERO && after <= LONGEST_DEADLINE) {
        null
    } else {
        Fault(
            leaf,
            "The deadline of its acknowledgement is $after: it has to be more than 0s and at most $LONGEST_DEADLINE",
        )
    }
}
```

`violationsOf` takes its list of rules as an argument, so a test runs one rule, or the model's rules with one more.
`sortedBy` is stable, which gives the order of the rules at one place.

### 6.27 `command/definition/Freeze.kt`

```kotlin
package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.Acknowledgement
//endregion

internal fun freeze(
    contributions: List<ContributionDeclaration>,
    acknowledgement: Acknowledgement,
): Result<CommandTree> {
    val definition = ExpandedDefinition(contributions.map(Expansion(acknowledgement)::expanded))
    val violations = violationsOf(definition, MODEL_RULES)
    return if (violations.isEmpty()) {
        Result.success(CommandTree(definition.commands.map { it.frozen() }))
    } else {
        Result.failure(CommandDefinitionFailure(violations))
    }
}

// Only a definition that keeps every rule is frozen, so a leaf has exactly one function here.
private fun ExpandedNode.frozen(): CommandNode = when (this) {
    is ExpandedGroup -> CommandNode.Group(facts, scope.nodes.map { it.frozen() })
    is ExpandedLeaf -> CommandNode.Leaf(facts, options, acknowledgement, functions.single())
}
```

`functions.single()` cannot fail here, because a leaf with another number of handlers is a violation.

### 6.28 README, CHANGELOG and CONTRIBUTING

The README needs this update, because what `bottools-core` holds grows. `README.md:12`, the build files,
`docs/logging-events.md`, `docs/dokka` and `website/` need no change.

**`README.md`.** In the paragraph "Today `bottools-core` holds …", the text from line 32, which starts with
`` `com.spartanlabs.bottools.command.option` holds the first part ``, to "is an `ArgumentError`." on line 35 becomes the
following. The sentence after it, "A seam an application may implement carries …", stays.

```markdown
Commands can be declared and checked, and nothing runs them yet. `com.spartanlabs.bottools.command.option` holds their options: an
option of a command is declared once as a typed key, by `stringOption`, `textOption`, `integerOption`, `numberOption`,
`booleanOption`, `userOption`, `roleOption`, `channelOption`, `mentionableOption` or `attachmentOption`; its value is always there
(`Option`) or may be absent (`OptionalOption`), and what is wrong with a given argument is an `ArgumentError`.
`com.spartanlabs.bottools.command.definition` holds their definitions: `commandTree` takes the commands each plugin contributes,
declared as groups and leaves or mounted as ready-made `CommandPart`s, and gives one immutable `CommandTree`, or one
`CommandDefinitionFailure` with every problem of the definition. A command can state its long help, its `Visibility` and its `Access`;
a leaf also has its options, its `Acknowledgement` and its handler, which receives a `CommandContext`, or a `GuildCommandContext` in a
server-only leaf.
```

**`CHANGELOG.md`,** `[Unreleased]` → `### Added`. In the bullet on the options (from line 118), the words
", which nothing takes yet" go. After that bullet, a new one:

```markdown
- Command definitions in `bottools-core`, the second part of the command model, which nothing runs yet. In
  `com.spartanlabs.bottools.command.definition`, `commandTree` opens a `CommandTreeBuilder`, and `contribute` takes the
  commands of one plugin. A `CommandScope` declares them with `leaf`, `guildLeaf`, whose handler gets a
  `GuildCommandContext`, `group`, and `add`, which mounts ready-made `CommandPart`s. Every command can state its long
  help, its `Visibility` and its `Access`; a leaf also has its options, its `Acknowledgement` and its handler. A
  visibility holds for the commands below that state none, and an access combines with every access above it, so nothing
  opens what encloses it. `build` returns the immutable `CommandTree`, or one `CommandDefinitionFailure` that lists
  every `CommandViolation` with its command and its plugin: a name declared twice, a group that is empty or at the third
  level, parts nested without end, an option declared twice, a greedy option that is not the last, a default its option
  would refuse, a missing or a second handler, and an acknowledgement's deadline that is not above zero and at most 2.5
  seconds. A definition takes nothing more once it is built. `com.spartanlabs.bottools.command` holds the words of an
  invocation, `CommandPath`, `Invocation` and `InvocationLocation`, with `Visibility` and `Acknowledgement`; `Access` is
  in its `access` package, and the two contexts are in `context`. All of it is Stable Core to use. Implementing a scope,
  a node's settings or a context needs the opt-in of `ExperimentalForInheritanceBotToolsApi`.
```

**`CONTRIBUTING.md`,** line 50, the `bottools-core` cell of "Contents today": append
"; the definition of commands: the scopes, the ready-made parts, the freeze and the tree".

### 6.29 The ABI dump and the version

`bottools-core/api/bottools-core.api` grows from 886 to 1099 lines, 213 more, and no line changes. `BotToolsDsl` becomes
lines 1 to 3, and the command blocks become lines 10 to 219, before `command/option/ArgumentError`. It has 998 lines
after s1 (112 more), 1014 after s2 (16), 1079 after s3 (65, `CommandScope` without its `add`), 1094 after s4 (15: the
failure 6, the violation 9) and 1099 after s5 (5: `CommandPart` 4, `add` 1).

| Class | Lines of the new dump | Lines added in s1, s2, s3, s4, s5 |
|---|---|---|
| `annotation/BotToolsDsl` | 1-3 | 3, 0, 0, 0, 0 |
| `command/Acknowledgement` | 10-12 | 3, 0, 0, 0, 0 |
| `command/Acknowledgement$Automatic` | 13-22 | 10, 0, 0, 0, 0 |
| `command/Acknowledgement$Immediate` | 23-29 | 7, 0, 0, 0, 0 |
| `command/Acknowledgement$Manual` | 30-36 | 7, 0, 0, 0, 0 |
| `command/CommandPath` | 37-44 | 8, 0, 0, 0, 0 |
| `command/Invocation` | 45-47 | 3, 0, 0, 0, 0 |
| `command/Invocation$MessageMenu` | 48-54 | 7, 0, 0, 0, 0 |
| `command/Invocation$Slash` | 55-61 | 7, 0, 0, 0, 0 |
| `command/Invocation$Typed` | 62-68 | 7, 0, 0, 0, 0 |
| `command/Invocation$UserMenu` | 69-75 | 7, 0, 0, 0, 0 |
| `command/InvocationLocation` | 76-79 | 4, 0, 0, 0, 0 |
| `command/InvocationLocation$DirectMessage` | 80-87 | 8, 0, 0, 0, 0 |
| `command/InvocationLocation$Guild` | 88-96 | 9, 0, 0, 0, 0 |
| `command/Visibility` | 97-104 | 8, 0, 0, 0, 0 |
| `command/access/Access` | 105-112 | 8, 0, 0, 0, 0 |
| `command/access/Access$Companion` | 113-118 | 6, 0, 0, 0, 0 |
| `command/context/CommandContext` | 119-129 | 0, 11, 0, 0, 0 |
| `command/context/GuildCommandContext` | 130-134 | 0, 5, 0, 0, 0 |
| `command/definition/CommandDefinitionFailure` | 135-140 | 0, 0, 0, 6, 0 |
| `command/definition/CommandNode` | 141-149 | 0, 0, 9, 0, 0 |
| `command/definition/CommandNode$Group` | 150-154 | 0, 0, 5, 0, 0 |
| `command/definition/CommandNode$Leaf` | 155-160 | 0, 0, 6, 0, 0 |
| `command/definition/CommandPart` | 161-164 | 0, 0, 0, 0, 4 |
| `command/definition/CommandScope` | 165-171 | 0, 0, 6, 0, 1 |
| `command/definition/CommandTree` | 172-176 | 0, 0, 5, 0, 0 |
| `command/definition/CommandTreeBuilder` | 177-184 | 0, 0, 8, 0, 0 |
| `command/definition/CommandTreeBuilderKt` | 185-189 | 0, 0, 5, 0, 0 |
| `command/definition/CommandViolation` | 190-198 | 0, 0, 0, 9, 0 |
| `command/definition/ContributionScope` | 199-201 | 0, 0, 3, 0, 0 |
| `command/definition/GroupScope` | 202-204 | 0, 0, 3, 0, 0 |
| `command/definition/LeafScope` | 205-209 | 0, 0, 5, 0, 0 |
| `command/definition/LeafSettings` | 210-213 | 0, 0, 4, 0, 0 |
| `command/definition/NodeSettings` | 214-219 | 0, 0, 6, 0, 0 |

Lines 1 to 3 after s5:

```text
public abstract interface annotation class com/spartanlabs/bottools/annotation/BotToolsDsl : java/lang/annotation/Annotation {
}

```

Lines 10 to 219 after s5:

```text
public abstract interface class com/spartanlabs/bottools/command/Acknowledgement {
}

public final class com/spartanlabs/bottools/command/Acknowledgement$Automatic : com/spartanlabs/bottools/command/Acknowledgement {
	public fun <init> ()V
	public synthetic fun <init> (Lkotlin/time/Duration;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
	public synthetic fun <init> (Lkotlin/time/Duration;Lkotlin/jvm/internal/DefaultConstructorMarker;)V
	public fun equals (Ljava/lang/Object;)Z
	public final fun getAfter-FghU774 ()Lkotlin/time/Duration;
	public fun hashCode ()I
	public fun toString ()Ljava/lang/String;
}

public final class com/spartanlabs/bottools/command/Acknowledgement$Immediate : com/spartanlabs/bottools/command/Acknowledgement {
	public static final field INSTANCE Lcom/spartanlabs/bottools/command/Acknowledgement$Immediate;
	public fun equals (Ljava/lang/Object;)Z
	public fun hashCode ()I
	public fun toString ()Ljava/lang/String;
}

public final class com/spartanlabs/bottools/command/Acknowledgement$Manual : com/spartanlabs/bottools/command/Acknowledgement {
	public static final field INSTANCE Lcom/spartanlabs/bottools/command/Acknowledgement$Manual;
	public fun equals (Ljava/lang/Object;)Z
	public fun hashCode ()I
	public fun toString ()Ljava/lang/String;
}

public final class com/spartanlabs/bottools/command/CommandPath {
	public fun <init> (Ljava/lang/String;[Ljava/lang/String;)V
	public fun equals (Ljava/lang/Object;)Z
	public final fun getWords ()Ljava/util/List;
	public fun hashCode ()I
	public fun toString ()Ljava/lang/String;
}

public abstract interface class com/spartanlabs/bottools/command/Invocation {
}

public final class com/spartanlabs/bottools/command/Invocation$MessageMenu : com/spartanlabs/bottools/command/Invocation {
	public static final field INSTANCE Lcom/spartanlabs/bottools/command/Invocation$MessageMenu;
	public fun equals (Ljava/lang/Object;)Z
	public fun hashCode ()I
	public fun toString ()Ljava/lang/String;
}

public final class com/spartanlabs/bottools/command/Invocation$Slash : com/spartanlabs/bottools/command/Invocation {
	public static final field INSTANCE Lcom/spartanlabs/bottools/command/Invocation$Slash;
	public fun equals (Ljava/lang/Object;)Z
	public fun hashCode ()I
	public fun toString ()Ljava/lang/String;
}

public final class com/spartanlabs/bottools/command/Invocation$Typed : com/spartanlabs/bottools/command/Invocation {
	public static final field INSTANCE Lcom/spartanlabs/bottools/command/Invocation$Typed;
	public fun equals (Ljava/lang/Object;)Z
	public fun hashCode ()I
	public fun toString ()Ljava/lang/String;
}

public final class com/spartanlabs/bottools/command/Invocation$UserMenu : com/spartanlabs/bottools/command/Invocation {
	public static final field INSTANCE Lcom/spartanlabs/bottools/command/Invocation$UserMenu;
	public fun equals (Ljava/lang/Object;)Z
	public fun hashCode ()I
	public fun toString ()Ljava/lang/String;
}

public abstract interface class com/spartanlabs/bottools/command/InvocationLocation {
	public abstract fun getChannel-p6oB6GE ()J
}

public final class com/spartanlabs/bottools/command/InvocationLocation$DirectMessage : com/spartanlabs/bottools/command/InvocationLocation {
	public synthetic fun <init> (JLkotlin/jvm/internal/DefaultConstructorMarker;)V
	public fun equals (Ljava/lang/Object;)Z
	public fun getChannel-p6oB6GE ()J
	public fun hashCode ()I
	public fun toString ()Ljava/lang/String;
}

public final class com/spartanlabs/bottools/command/InvocationLocation$Guild : com/spartanlabs/bottools/command/InvocationLocation {
	public synthetic fun <init> (JJLkotlin/jvm/internal/DefaultConstructorMarker;)V
	public fun equals (Ljava/lang/Object;)Z
	public fun getChannel-p6oB6GE ()J
	public final fun getGuild-KM3gkBc ()J
	public fun hashCode ()I
	public fun toString ()Ljava/lang/String;
}

public final class com/spartanlabs/bottools/command/Visibility : java/lang/Enum {
	public static final field PRIVATE Lcom/spartanlabs/bottools/command/Visibility;
	public static final field PUBLIC Lcom/spartanlabs/bottools/command/Visibility;
	public static fun getEntries ()Lkotlin/enums/EnumEntries;
	public static fun valueOf (Ljava/lang/String;)Lcom/spartanlabs/bottools/command/Visibility;
	public static fun values ()[Lcom/spartanlabs/bottools/command/Visibility;
}

public final class com/spartanlabs/bottools/command/access/Access {
	public static final field Companion Lcom/spartanlabs/bottools/command/access/Access$Companion;
	public fun equals (Ljava/lang/Object;)Z
	public fun hashCode ()I
	public final fun locked ()Lcom/spartanlabs/bottools/command/access/Access;
	public fun toString ()Ljava/lang/String;
}

public final class com/spartanlabs/bottools/command/access/Access$Companion {
	public final fun getAdministrator ()Lcom/spartanlabs/bottools/command/access/Access;
	public final fun getEveryone ()Lcom/spartanlabs/bottools/command/access/Access;
	public final fun getManager ()Lcom/spartanlabs/bottools/command/access/Access;
}

public abstract interface class com/spartanlabs/bottools/command/context/CommandContext {
	public abstract fun get (Lcom/spartanlabs/bottools/command/option/Option;)Ljava/lang/Object;
	public abstract fun getInvocation ()Lcom/spartanlabs/bottools/command/Invocation;
	public abstract fun getInvokedAs ()Lcom/spartanlabs/bottools/command/CommandPath;
	public abstract fun getInvoker-3dRE99s ()J
	public abstract fun getLocation ()Lcom/spartanlabs/bottools/command/InvocationLocation;
	public abstract fun getPath ()Lcom/spartanlabs/bottools/command/CommandPath;
	public abstract fun getPlugin-LuoP7Ww ()Ljava/lang/String;
	public abstract fun optional-IoAF18A (Lcom/spartanlabs/bottools/command/option/OptionalOption;)Ljava/lang/Object;
}

public abstract interface class com/spartanlabs/bottools/command/context/GuildCommandContext : com/spartanlabs/bottools/command/context/CommandContext {
	public abstract fun getLocation ()Lcom/spartanlabs/bottools/command/InvocationLocation$Guild;
	public synthetic fun getLocation ()Lcom/spartanlabs/bottools/command/InvocationLocation;
}

public final class com/spartanlabs/bottools/command/definition/CommandDefinitionFailure : com/spartanlabs/bottools/failure/BotToolsException {
	public fun equals (Ljava/lang/Object;)Z
	public final fun getViolations ()Ljava/util/List;
	public fun hashCode ()I
}

public abstract class com/spartanlabs/bottools/command/definition/CommandNode {
	public final fun getAccess ()Lcom/spartanlabs/bottools/command/access/Access;
	public final fun getDescription ()Ljava/lang/String;
	public final fun getHelp ()Ljava/lang/String;
	public final fun getPath ()Lcom/spartanlabs/bottools/command/CommandPath;
	public final fun getPlugin-LuoP7Ww ()Ljava/lang/String;
	public final fun getVisibility ()Lcom/spartanlabs/bottools/command/Visibility;
}

public final class com/spartanlabs/bottools/command/definition/CommandNode$Group : com/spartanlabs/bottools/command/definition/CommandNode {
	public final fun getChildren ()Ljava/util/List;
	public fun toString ()Ljava/lang/String;
}

public final class com/spartanlabs/bottools/command/definition/CommandNode$Leaf : com/spartanlabs/bottools/command/definition/CommandNode {
	public final fun getAcknowledgement ()Lcom/spartanlabs/bottools/command/Acknowledgement;
	public final fun getOptions ()Ljava/util/List;
	public fun toString ()Ljava/lang/String;
}

public abstract interface class com/spartanlabs/bottools/command/definition/CommandPart {
	public abstract fun declare (Lcom/spartanlabs/bottools/command/definition/CommandScope;)V
}

public abstract interface class com/spartanlabs/bottools/command/definition/CommandScope {
	public abstract fun add ([Lcom/spartanlabs/bottools/command/definition/CommandPart;)V
	public abstract fun group (Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;)V
	public abstract fun guildLeaf (Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;)V
	public abstract fun leaf (Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;)V
}

public final class com/spartanlabs/bottools/command/definition/CommandTree {
	public final fun getCommands ()Ljava/util/List;
	public fun toString ()Ljava/lang/String;
}

public final class com/spartanlabs/bottools/command/definition/CommandTreeBuilder {
	public fun <init> ()V
	public fun <init> (Lcom/spartanlabs/bottools/command/Acknowledgement;)V
	public synthetic fun <init> (Lcom/spartanlabs/bottools/command/Acknowledgement;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
	public final fun build-d1pmJ48 ()Ljava/lang/Object;
	public final fun contribute-6grkhqs (Ljava/lang/String;Lkotlin/jvm/functions/Function1;)V
}

public final class com/spartanlabs/bottools/command/definition/CommandTreeBuilderKt {
	public static final fun commandTree (Lcom/spartanlabs/bottools/command/Acknowledgement;Lkotlin/jvm/functions/Function1;)Ljava/lang/Object;
	public static synthetic fun commandTree$default (Lcom/spartanlabs/bottools/command/Acknowledgement;Lkotlin/jvm/functions/Function1;ILjava/lang/Object;)Ljava/lang/Object;
}

public final class com/spartanlabs/bottools/command/definition/CommandViolation {
	public fun equals (Ljava/lang/Object;)Z
	public final fun getMessage ()Ljava/lang/String;
	public final fun getPath ()Lcom/spartanlabs/bottools/command/CommandPath;
	public final fun getPlugin-LuoP7Ww ()Ljava/lang/String;
	public fun hashCode ()I
	public fun toString ()Ljava/lang/String;
}

public abstract interface class com/spartanlabs/bottools/command/definition/ContributionScope : com/spartanlabs/bottools/command/definition/CommandScope {
}

public abstract interface class com/spartanlabs/bottools/command/definition/GroupScope : com/spartanlabs/bottools/command/definition/CommandScope, com/spartanlabs/bottools/command/definition/NodeSettings {
}

public abstract interface class com/spartanlabs/bottools/command/definition/LeafScope : com/spartanlabs/bottools/command/definition/LeafSettings {
	public abstract fun add (Lcom/spartanlabs/bottools/command/option/OptionKey;)Lcom/spartanlabs/bottools/command/option/OptionKey;
	public abstract fun handler (Lkotlin/jvm/functions/Function2;)V
}

public abstract interface class com/spartanlabs/bottools/command/definition/LeafSettings : com/spartanlabs/bottools/command/definition/NodeSettings {
	public abstract fun acknowledgement (Lcom/spartanlabs/bottools/command/Acknowledgement;)V
}

public abstract interface class com/spartanlabs/bottools/command/definition/NodeSettings {
	public abstract fun access (Lcom/spartanlabs/bottools/command/access/Access;)V
	public abstract fun help (Ljava/lang/String;)V
	public abstract fun visibility (Lcom/spartanlabs/bottools/command/Visibility;)V
}

```

No internal type appears, and no JDA type is named. The version stays `1.0.0-SNAPSHOT`.

---

## 7. Documentation impact

**Level 1.** KDoc on every public and internal top-level type, function and property; `//region` import groups; the line
comments of the listings. KDoc says what a declaration guarantees in this release and never how, and it names no issue,
no unit, no later part and nothing that does not exist. The private declarations need none. `reportUndocumented` fails
the build on an undocumented public declaration, `equals`, `hashCode` and `toString` included. Every KDoc carries
`@param` for each parameter, `@return` for each result and `@throws` for each exception a caller should handle.

| Declaration | What its KDoc states |
|---|---|
| `BotToolsDsl` | marks the scopes and the contexts of a definition; inside a block only the innermost one is reached without a label; a function that takes steps of a handler keeps the handler's own context type as their receiver |
| `CommandPath` and its constructor | the words that name a command, from the top down; one or more; the names are not checked; `@param command`, `@param below` |
| `CommandPath.words` | the words, in order; a list that cannot be changed |
| `CommandPath.plus` (internal) | the path one word further down; `@param name`, `@return` |
| `equals`, `hashCode`, `toString` of `CommandPath` | by the words, so a path of the one word `a b` is not the path of `a` and `b`; agrees with `equals`; the words with a space between them |
| `Invocation`, `Slash`, `Typed`, `UserMenu`, `MessageMenu` | how a command was invoked: by a slash command, by a typed message, from a person's menu, from a message's menu; the four are all there are |
| `InvocationLocation`, `channel` | where a command was invoked; the channel |
| `Guild`, `guild`, `DirectMessage`, their constructors and `equals`, `hashCode`, `toString` | a server's channel, with the server; a direct message; equality by the ids, and a direct message never equals a server's channel; the text |
| `Visibility`, `PUBLIC`, `PRIVATE` | who sees what a command replies: everyone in the channel, or the person who invoked it alone |
| `Acknowledgement` | how a command answers Discord's deadline for a first answer |
| `Automatic`, `after`, `equals`, `hashCode`, `toString` | the library defers the answer when the handler has not replied by the deadline, and the handler replies when it is ready; `@property after` `null` for the bot's own deadline and otherwise above zero and at most 2.5 seconds, or the definition is refused; equality by the deadline |
| `Manual` | the library sends nothing on its own; answering in time is the handler's |
| `Immediate` | the library defers as soon as the command arrives, and the handler replies when it is ready |
| `Access` | who may run a command; immutable; `locked` says that a server cannot loosen it; how it combines with what is above: the stricter level, and locked when either is |
| `Access.Everyone`, `Manager`, `Administrator` | everyone; those with Discord's Manage Server permission; those with its Administrator permission |
| `Access.locked` | the same level, which a server cannot loosen; this value is unchanged; `@return` |
| `equals`, `hashCode`, `toString` of `Access` | by level and lock; agrees with `equals`; `Access(<level>)` or `Access(<level>, locked)` |
| `level`, `isLocked`, `combinedWith`, `AccessLevel`, its constants and `word` (internal) | the level; whether it is locked; the stricter of two, locked if either is, `@param other`, `@return`; the levels in order of strictness; the level as a text |
| `CommandContext` | what a handler is given: one invocation and its options; made for that invocation and never shared; calling it needs no opt-in, implementing it does, because later releases add members |
| `invocation`, `invoker`, `location` | how the command was invoked; who invoked it; where |
| `path`, `invokedAs` | the command's canonical path; the words the person used, which is an alias where one was used and else the path |
| `plugin` | the plugin that declared the command, and the id a command stores its data under |
| `CommandContext.get` | the value of an option that always has one; `@param T`, `@param option`, `@return`, `@throws IllegalArgumentException` for an option the command does not declare |
| `CommandContext.optional` | the value of an option that may be absent; a failure holding `ArgumentError.Missing` where it is; `@param T`, `@param option`, `@return`, `@throws IllegalArgumentException` as above |
| `GuildCommandContext`, `location` | the context of a command that runs in servers alone; the server's channel; the gate as above |
| `BoundArguments`, `get`, `optional` (internal) | the values bound for one invocation, one entry for each option the command declares; `@param values`; `@param option`, `@return`, `@throws IllegalArgumentException` |
| `CommandScope` | a place where commands are declared; a call only records, and nothing is checked before `build`; a block runs at once; implementing it needs the opt-in |
| `leaf`, `guildLeaf`, `group` | a command with a handler; one that runs in servers alone, whose handler gets the server; a group of commands; `@param name`, `@param description`, `@param block`, `@throws IllegalStateException` after the freeze, and where the block has built the definition |
| `add(vararg parts)` | mounts ready-made parts, in order, each any number of times; a part declares when the tree is built; `@param parts`, `@throws IllegalStateException` |
| `GroupScope` | a group's block: its commands and its settings |
| `ContributionScope` | the block of one plugin's commands |
| `LeafScope` | a leaf's block: its settings, its options and its one handler; `@param C`, the context its handler gets |
| `LeafScope.add` | declares an option and returns it, in the order declared; `@param O`, `@param option`, `@return` its argument, `@throws IllegalStateException`; the sample `val city = add(stringOption("city", "Which city"))` |
| `LeafScope.handler` | what the command does; one for each leaf, and none or two refuse the definition; `@param block`, `@throws IllegalStateException` |
| `NodeSettings`, `help`, `visibility`, `access` | each call's row of the table in [§5.5](#55-the-scopes-and-a-nodes-settings): where it holds, what a second statement does, what holds below and when nothing is stated; `@param`, `@throws IllegalStateException` after the freeze |
| `LeafSettings`, `acknowledgement` | the same for the acknowledgement: the last statement holds, and a leaf that states none has the tree's mode; `@param mode`, `@throws IllegalStateException` |
| `CommandPart`, `declare` | a ready-made part of a definition; `declare` runs when the tree is built, once for each place the part is mounted in, or at most once for each where the definition is refused for its depth; it declares the same commands each time and does nothing else; it keeps nothing of the scope; it states no path; `@receiver` |
| `CommandTreeBuilder`, its constructor | collects the commands of the plugins; written by one thread at a time; built once; `@param acknowledgement`, the mode of every leaf that states none |
| `contribute` | takes the commands of one plugin; `@param plugin`, `@param block`, which runs at once, `@throws IllegalStateException` after the freeze, and where the block has built the definition |
| `build` | checks the definition and returns the tree, or every problem found; what a fault of depth cuts off is checked once that fault is gone; `@return` the tree, or a `CommandDefinitionFailure`; `@throws IllegalStateException` when called again; what a part throws passes through |
| `commandTree` | opens a builder, runs the block and builds; `@param acknowledgement`, `@param block`, `@return`, `@throws IllegalStateException` for a write after the freeze; what the block or a part throws passes through; the sample below |
| `CommandTree`, `commands`, `toString` | the commands as they were built; immutable, safe to share between threads; equality is identity; the top-level commands in order; `CommandTree(commands=<n>)` |
| `CommandTree.nodes` (internal) | every node by its path, a parent before its children |
| `CommandNode`, `path`, `description`, `plugin` | a command or a group; where it stands, what it is for, which plugin declared it |
| `CommandNode.help`, `visibility`, `access` | the settings are those that hold at the node, those from above included; `help` is its own alone, `null` where none was stated |
| `Group`, `children`, `toString` | a group of commands; its commands in order; `Group(<path>)` |
| `Leaf`, `options`, `acknowledgement`, `toString` | a command; its options in the order declared; the mode that holds for it; `Leaf(<path>)` |
| `facts`, `function`, `isServerOnly`, `NodeFacts` (internal) | what every node has; the handler; whether it runs in servers alone |
| `CommandViolation`, `path`, `plugin`, `message`, `equals`, `hashCode`, `toString` | one thing that is wrong with a definition; `path` is `null` for a fault of no command; the plugin that declared it; `message` is English, for a log, and never holds a default's value; equality by the three |
| `CommandDefinitionFailure`, `violations`, `equals`, `hashCode` | a definition that cannot be used, with every problem found in it; never empty, in the order of the definition; a list that cannot be changed; equality by the violations; the form of its message |
| `Seal`, `checkOpen`, `whileOpen`, `close`, `FROZEN` (internal) | whether a definition still takes writes; `whileOpen` returns what its block gives where the definition takes writes before the block and still does after it, `@param T`, `@param block`; `@throws IllegalStateException`; `close`, `@return` whether it was open |
| `NodeSettingsRecord`, `LeafSettingsRecord`, their properties and `write` (internal) | what a node stated; `null` for a setting not stated; a write refused after the freeze |
| `Declaration`, `MountedPart`, `NodeDeclaration`, `ScopeRecord`, `GroupDeclaration`, `LeafDeclaration`, `ContributionDeclaration` (internal) | what a definition recorded, in order; a node and a contribution are recorded once their block has returned |
| `LeafFunction`, `AnyPlace`, `ServerOnly` (internal) | a leaf's handler, for any place or for a server alone |
| `ExpandedDefinition`, `DefinitionPlace`, `ExpandedContribution`, `ExpandedNode`, `ExpandedGroup`, `ExpandedLeaf`, `ExpandedScope` (internal) | the definition with its parts run and its settings resolved; the places a violation can stand on, in order; why a scope's content was cut |
| `Expansion`, `expanded` (internal) | runs the parts and resolves each node's settings; what a part throws passes through |
| `DefinitionRule`, `Fault`, `MODEL_RULES`, `violationsOf` (internal) | a rule is a pure function from the expanded definition to its faults; the model's rules in order; the violations in the order of the definition |
| `freeze` (internal) | the tree, or the failure with every violation |

The sample in `commandTree`'s KDoc:

```kotlin
val tree = commandTree {
    contribute(PluginId("mybot")) {
        leaf("ping", "Says that the bot is up") {
            handler { println("pong, for $invoker") }
        }
    }
}.getOrThrow()
```

**Level 2.** The API reference gains the pages of the four packages and of `BotToolsDsl`. `failOnWarning` applies, so
every link in a KDoc resolves.

**Level 3.** `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` ([§6.28](#628-readme-changelog-and-contributing)); this
plan; and five dated notes, four on the two designs and one on the consequences of #110. They are written with the
as-built record, each with the day it is written in the place of `<day>`.

1. **The phase design, after the list of [§7.2](../architecture.md#72-definitions) that ends with "A node's settings"**
   (line 626), before "A ready-made part is a value.":

   ```markdown
   > **Dated note, <day> — the settings of a group and of a leaf** ([`111-command-definition/plan.md`](111-command-definition/plan.md#55-the-scopes-and-a-nodes-settings)).
   > **Here:** the settings of a node are one type, its acknowledgement included. **Now:** two. `NodeSettings` holds what
   > every node can state, and `LeafSettings` extends it with what a leaf alone can, its acknowledgement now and its menu
   > entry later. Each is one type for both styles.
   ```

2. **The phase design, after the list under "One freeze" in [§7.2](../architecture.md#72-definitions)** (before "The
   tree"):

   ```markdown
   > **Dated note, <day> — a violation of no command** ([`111-command-definition/plan.md`](111-command-definition/plan.md#58-the-freeze-and-its-rules)).
   > **Here:** each violation names a command path and a plugin. **Now:** the path is absent where the fault belongs to no
   > command.
   ```

3. **The phase design, after the table "Where a subclass states its definition" in
   [§7.3](../architecture.md#73-the-open-command-classes)** (after line 718):

   ```markdown
   > **Dated note, <day> — what `settings` is in a class** ([`111-command-definition/plan.md`](111-command-definition/plan.md#55-the-scopes-and-a-nodes-settings)).
   > **Here:** `settings` is the same type for every node. **Now:** it is a `NodeSettings` in a group class and a
   > `LeafSettings` in a leaf class, so a group class cannot state an acknowledgement.
   ```

4. **The parent design's [§12](../../architecture.md#12-extension-and-stability), after its note of 2026-12-28 on the
   command model:**

   ```markdown
   > **Dated note, <day> — the default visibility** ([`5-phase-3-command-model/111-command-definition/plan.md`](5-phase-3-command-model/111-command-definition/plan.md#55-the-scopes-and-a-nodes-settings)).
   > **Here:** a default visibility is a policy of the `commandTree` DSL. **Now:** the DSL takes none. A command that states
   > no visibility has that of the nearest group that does, and is public where none does.
   ```

5. **The [consequences of #110, §5](../110-command-options/consequences.md#5-known-gaps), under its first point,**
   "Nothing reports a faulty option yet", as a part of it:

   ```markdown
     > **Dated note, <day>.** `command-definition` (#111) reports three faults of an option when a definition is built: a
     > greedy option that is not the last, an option name declared twice in a leaf, and a default that its option would
     > refuse ([its plan, §5.8](../111-command-definition/plan.md#58-the-freeze-and-its-rules)). An empty range and two
     > choices of one name are left to #113.
   ```

**Level 4.** The boards are generated; none is edited by hand.

---

## 8. The tests

- Tests are under `com.spartanlabs.testing.<set>.bottools.command`, with `.access`, `.context` and `.definition` as the
  class under test is.
- Shared support is under `com.spartanlabs.testing.support.bottools.command`.
- JUnit 5 through `kotlin.test`. **No test uses a mock:** everything here is pure or records into memory.
- Each class has a KDoc of the repository's form, "Component tests - …"; inside it, line comments only.
- Imports follow the repository's region layout.
- The `test` compilation sees the `internal` declarations of `main`.
- A case that runs a handler uses `runTest`.
- A class that implements or delegates to a gated type opts in.

In the tables, an option written as `stringOption("a")` is made with the description `d`, and `leaf("a")` has the
description `d` too. `treeOf`, `faultsOf`, `violations`, `leafAt`, `plainLeaf`, `APP` and `MUSIC` are those of
[§8.1](#81-shared-support). "Refused with" a message means that the definition's failure lists that violation alone.

### 8.1 Shared support

Both files come in s3, and `faultsOf` and `violations` in s4. They use `INVOKER`, `typed` and `notGiven` of
`support/bottools/command/option/BoundOptions.kt`. The gate tests use `classFileText` of
`support/bottools/annotation/ClassFileText.kt`.

**`support/bottools/command/definition/Definitions.kt`:**

```kotlin
package com.spartanlabs.testing.support.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.definition.CommandDefinitionFailure
import com.spartanlabs.bottools.command.definition.CommandNode
import com.spartanlabs.bottools.command.definition.CommandScope
import com.spartanlabs.bottools.command.definition.CommandTree
import com.spartanlabs.bottools.command.definition.CommandViolation
import com.spartanlabs.bottools.command.definition.ContributionScope
import com.spartanlabs.bottools.command.definition.commandTree
import com.spartanlabs.bottools.id.PluginId
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertIs
//endregion

/** The plugin that stands for the application in the tests. */
internal val APP: PluginId = PluginId("mybot")

/** A second plugin. */
internal val MUSIC: PluginId = PluginId("music")

/** The tree of the one contribution [block] makes for [APP]. */
internal fun treeOf(block: ContributionScope.() -> Unit): CommandTree =
    commandTree { contribute(APP, block) }.getOrThrow()

/** The violations of the one contribution [block] makes for [APP]. */
internal fun faultsOf(block: ContributionScope.() -> Unit): List<CommandViolation> =
    commandTree { contribute(APP, block) }.violations()

/** The violations a refused definition lists. */
internal fun Result<CommandTree>.violations(): List<CommandViolation> =
    assertIs<CommandDefinitionFailure>(exceptionOrNull()).violations

/** The leaf at the path of these words. */
internal fun CommandTree.leafAt(command: String, vararg below: String): CommandNode.Leaf =
    assertIs<CommandNode.Leaf>(nodes[CommandPath(command, *below)])

/** Declares a leaf that holds a handler and nothing else. */
internal fun CommandScope.plainLeaf(name: String): Unit = leaf(name, "d") { handler { } }
```

**`support/bottools/command/context/TypedInvocation.kt`:**

```kotlin
package com.spartanlabs.testing.support.bottools.command.context

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.Invocation
import com.spartanlabs.bottools.command.InvocationLocation
import com.spartanlabs.bottools.command.context.BoundArguments
import com.spartanlabs.bottools.command.context.GuildCommandContext
import com.spartanlabs.bottools.command.definition.CommandNode
import com.spartanlabs.bottools.command.definition.LeafFunction
import com.spartanlabs.bottools.command.option.Option
import com.spartanlabs.bottools.command.option.OptionalOption
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.PluginId
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.testing.support.bottools.command.option.INVOKER
import com.spartanlabs.testing.support.bottools.command.option.notGiven
import com.spartanlabs.testing.support.bottools.command.option.typed
//endregion

/** The channel every invocation of the tests comes from. */
internal val HERE: InvocationLocation.Guild = InvocationLocation.Guild(GuildId(1), ChannelId(2))

/**
 * One typed invocation of a leaf, in a server's channel. An option is bound from the text [texts] holds under its name,
 * and one with no text there was not given.
 */
@OptIn(ExperimentalForInheritanceBotToolsApi::class)
internal class TypedInvocation(leaf: CommandNode.Leaf, texts: Map<String, String>) : GuildCommandContext {

    private val arguments = BoundArguments(
        leaf.options.associateWith { option -> texts[option.name]?.let { option.typed(it) } ?: option.notGiven() },
    )

    override val invocation: Invocation = Invocation.Typed

    override val invoker: UserId = INVOKER

    override val location: InvocationLocation.Guild = HERE

    override val path: CommandPath = leaf.path

    override val invokedAs: CommandPath = leaf.path

    override val plugin: PluginId = leaf.plugin

    override fun <T : Any> get(option: Option<T>): T = arguments[option]

    override fun <T : Any> optional(option: OptionalOption<T>): Result<T> = arguments.optional(option)
}

/** Runs the leaf's function in a [TypedInvocation] of its own, with [texts] by the name of their option. */
internal suspend fun CommandNode.Leaf.invokedWith(vararg texts: Pair<String, String>) {
    val context = TypedInvocation(this, texts.toMap())
    when (val function = function) {
        is LeafFunction.AnyPlace -> function.handle(context)
        is LeafFunction.ServerOnly -> function.handle(context)
    }
}
```

### 8.2 Gating set

**`gating/bottools/command/definition/CommandDefinitionGatingTest.kt`** (3 cases, s6). KDoc: "Gating tests - the smoke
cases of the command definitions: a whole definition freezes to its commands, a handler reads its invocation, and a
faulty definition names every problem. The component tests hold the rest of their behaviour."

| Case | Does | Asserts |
|---|---|---|
| `a definition with a group, an option, a server-only leaf and a part freezes to its paths` | a group `movie` with the leaf `search`, which has `stringOption("title")`, the `guildLeaf` `announce`, and `add` of a part that declares the leaf `credits` | the keys of `nodes` are `movie`, `movie search`, `movie announce`, `movie credits`, in that order; `announce` alone is server-only |
| `a handler reads its option and its path` | the handler of `movie search` keeps `this[title]` and `path`; runs it with `invokedWith("title" to "Alien")` | `Alien` and `CommandPath("movie", "search")` |
| `a faulty definition names the command and the plugin of each problem` | `APP` contributes `leaf("a") { }`; `MUSIC` contributes `group("b") { }` | two violations, of the paths `a` and `b` and the plugins `APP` and `MUSIC`, in that order |

### 8.3 Component set

Fourteen classes in `component/bottools/command/`, 81 cases.

#### `CommandPathTest` (5 cases, s1)

KDoc: "Component tests - [CommandPath]: its words, its equality, its text and that it cannot be changed."

| Case | Does | Asserts |
|---|---|---|
| `a path holds its words in order` | `CommandPath("movie")`, `CommandPath("movie", "list", "add")` | `[movie]`, `[movie, list, add]` |
| `paths are equal by their words and not by their text` | two `CommandPath("a", "b")`; `CommandPath("a b")` | the two are equal, with one hash; neither equals `CommandPath("a b")`, though all three print `a b` |
| `the words cannot be changed` | adds to `words` as a `MutableList`; builds a path from an array of words and then changes the array | `UnsupportedOperationException`; the path keeps its words |
| `a path prints its words with a space between them` | prints `CommandPath("movie", "search")` | `movie search` |
| `adding a word leaves the path as it was` | `CommandPath("movie") + "search"` | the new path is `movie search`; the old is `movie` |

#### `InvocationLocationTest` (3 cases, s1)

KDoc: "Component tests - [InvocationLocation]: what each place holds, its equality and its text."

| Case | Does | Asserts |
|---|---|---|
| `each place holds what it was made with` | `Guild(GuildId(1), ChannelId(2))`, `DirectMessage(ChannelId(2))`, both read as `InvocationLocation` | the channel of each is `ChannelId(2)`; the server's is `GuildId(1)` |
| `places are equal by their ids, and a direct message never equals a server's channel` | two of each; compares with another server, another channel and the other kind of the same channel | each pair is equal, with one hash; none of the others is equal |
| `each place prints its ids` | prints both | `Guild(guild=1, channel=2)`, `DirectMessage(channel=2)` |

#### `AcknowledgementTest` (3 cases, s1)

KDoc: "Component tests - [Acknowledgement]: the deadline of an automatic one, equality and texts."

| Case | Does | Asserts |
|---|---|---|
| `an automatic acknowledgement has no deadline unless one is stated` | `Automatic()`, `Automatic(1.seconds)` | `after` is `null` and 1 second |
| `automatic acknowledgements are equal by their deadline` | two of 1 second; one of 2 seconds; one of none; `Manual` | the two are equal, with one hash; the others differ from them |
| `each mode prints what it is` | prints `Automatic()`, `Automatic(2.seconds)`, `Manual`, `Immediate` | `Automatic(after=null)`, `Automatic(after=2s)`, `Manual`, `Immediate` |

#### `AccessTest` (3 cases, s1)

KDoc: "Component tests - [Access]: locking, equality and texts."

| Case | Does | Asserts |
|---|---|---|
| `locked returns a new value and leaves the old one` | `Access.Manager.locked()` | it is not `Access.Manager`; `Access.Manager.isLocked` stays `false`; the new one has the same level |
| `accesses are equal by level and lock` | two `Access.Manager.locked()`; `Access.Manager`; `Access.Administrator.locked()`; locks a locked one again | the two are equal, with one hash; the other two differ; locking again gives an equal value |
| `an access prints its level and its lock` | prints the three values and `Access.Manager.locked()` | `Access(Everyone)`, `Access(Manager)`, `Access(Administrator)`, `Access(Manager, locked)` |

#### `BoundArgumentsTest` (5 cases, s2)

KDoc: "Component tests - [BoundArguments]: the values of an invocation by their option." Each case builds the map from
`option.typed(…)` or `option.notGiven()`.

| Case | Does | Asserts |
|---|---|---|
| `a required option's value is read` | a `stringOption` bound to `x` | `get` is `x` |
| `a given optional value is a success` | an optional `integerOption` bound to `5` | `optional` is `Result.success(5L)` |
| `an absent optional value is Missing and names the option` | the same option, not given | a failure of `ArgumentError.Missing` whose `option` is the key |
| `an option that is not declared cannot be read` | reads another `Option` and another `OptionalOption` | `IllegalArgumentException` each time, with `The option <name> is not declared by this command` |
| `two options declared alike are told apart` | two `stringOption("a")`, one bound | the bound one is read; the other throws |

#### `CommandContextGateTest` (1 case, s2)

KDoc: "Component tests - the gate on implementing a context, read from the class files, because neither the compiler nor
the API dump notices when the annotation goes."

| Case | Does | Asserts |
|---|---|---|
| `implementing a context needs the opt-in of the inheritance marker` | reads the class files of `CommandContext` and `GuildCommandContext` | each holds `kotlin/SubclassOptInRequired` and the marker's name, as `StoragePortsGateTest` reads them |

#### `CommandScopeTest` (6 cases, s3)

KDoc: "Component tests - [CommandScope] and [LeafScope]: what a declaration records, as the tree shows it."

| Case | Does | Asserts |
|---|---|---|
| `leaves and groups keep their names, descriptions and plugin, in the order declared` | a leaf, a group of two leaves, a leaf, each with its own description | `commands` and `children` hold them in that order with those descriptions; every node's `plugin` is `APP` |
| `a node's path is the names from the top down` | a group `a` with a group `b` with a leaf `c` | the paths `a`, `a b`, `a b c` |
| `a leaf's options are in the order declared, and add returns its argument` | two options, each kept from `add` | `options` holds the two in order; `add` returned the very instances |
| `a block runs once, at once` | counts the runs of a group's and a leaf's block and reads the counts right after each call | 1 each, before `build`; still 1 after |
| `both kinds of leaf run their handler, and only a guildLeaf is server-only` | a `leaf` and a `guildLeaf`, the second keeping `location.guild`; runs both | both ran; `isServerOnly` is `false` and `true`; the server is `GuildId(1)` |
| `a helper on a leaf scope of the plain context serves a server-only leaf` | a function `LeafScope<CommandContext>.answering()` that declares a handler, called inside `guildLeaf` | the leaf has that handler, runs it, and stays server-only |

#### `NodeSettingsTest` (8 cases, s3)

KDoc: "Component tests - [NodeSettings] and [LeafSettings]: what holds at a node, from its own statements and from those
above it."

| Case | Does | Asserts |
|---|---|---|
| `a node that states nothing is public, open to everyone and without help` | a group with a leaf, in a tree of the default mode and in one built with `Manual` | `PUBLIC`, `Everyone`, `help` `null`; the leaf's mode is `Automatic()` and `Manual` |
| `a leaf's visibility wins over its group's, and else the nearest group's holds` | a `PRIVATE` group with a leaf that states nothing, a leaf that states `PUBLIC`, and a `PUBLIC` group with a leaf | `PRIVATE`, `PUBLIC`, and `PUBLIC` for the inner group and its leaf |
| `access combines through two groups and is never opened below` | `Manager.locked()` on the outer group; `Everyone` on the inner; a leaf with `Administrator` and one with `Everyone` | the inner group `Manager` locked; the first leaf `Administrator` locked; the second `Manager` locked |
| `help stays with its node` | `help` on a group and on one of its two leaves | the group and that leaf have their own; the other leaf has `null` |
| `a leaf's acknowledgement wins over the tree's, which holds elsewhere` | a `Manual` tree with a leaf that states `Immediate` and one that states nothing | `Immediate`, `Manual` |
| `of help, visibility and acknowledgement the last statement holds` | each stated twice on a leaf | the second of each |
| `access stated twice is the stricter, locked if any is, in either order` | `access(Administrator)` then `access(Manager.locked())`, and the reverse | `Administrator` locked both times |
| `what one branch states does not reach its sibling` | a `PRIVATE` group of `Administrator` beside a group that states nothing | the sibling and its leaf are `PUBLIC` and `Everyone` |

#### `DefinitionRulesTest` (13 cases, s4)

KDoc: "Component tests - the rules of the command model: what each refuses and what it takes, and that the pass reports
every fault at once. Each rule is a pure function over the expanded definition."

| Case | Does | Asserts |
|---|---|---|
| `a name declared twice under one parent is reported on the later one` | `MUSIC` after `APP` declares the top-level `a`; one group declares `b` twice | a violation on each later node, naming the plugin of the first |
| `one name under two parents is taken` | `leaf("a")` in two groups | a tree |
| `a group at the third level is reported, and its content is not looked at` | groups three deep, the third with a leaf without a handler; then the same depth with a leaf in the second group | one violation, at the third group; a tree |
| `an empty group is reported` | `group("a") { }`; a group with one leaf | refused with `The group holds no command`; a tree |
| `an option name used twice in a leaf is reported for each later one, in the order declared` | options named `a`, `b`, `b`, `a` and `a` in one leaf; one option added twice; one `a` in each of two leaves | violations of `b`, `a` and `a` on the leaf, in that order; one violation; a tree |
| `a greedy option that is not the last is reported` | `stringOption("a", greedy = true)` before `stringOption("b")`; the reverse order | refused; a tree |
| `a default its option would refuse is reported without its value` | `integerOption("a", 1..10)` with `default(11)` and `default(5)` | refused, and the message has no `11`; a tree |
| `a leaf with no handler or with two is reported` | a leaf with none, one with two, one with one | the two messages on the first two, none on the third |
| `a deadline that is not above zero or is above 2.5 seconds is reported` | `Automatic` of zero, `-1.milliseconds`, `2501.milliseconds`; of `1.milliseconds`, `2500.milliseconds` and none | the first three refused; the last three taken |
| `the tree's own mode is judged at a leaf that takes it` | a builder with `Automatic(3.seconds)`: a leaf that states nothing; one that states `Manual`; no contribution | refused; a tree; an empty tree |
| `a repeated node is still checked for its own faults` | `a` declared twice, the second without a handler | both violations, on the second node, the name's first |
| `every fault is reported at once, in the order of the definition` | two contributions that together break every rule, with a group at the third level for `cutScopes` | the whole list of `(path, plugin, message)`, compared as one |
| `a rule added to the list joins the pass` | expands one contribution of `plainLeaf("a")` with `Expansion`, and calls `violationsOf` with `MODEL_RULES` plus a rule that faults each leaf | that rule's violation alone, on `a` |

#### `CommandTreeBuilderTest` (8 cases, s3)

KDoc: "Component tests - [CommandTreeBuilder] and [commandTree]: contributions, and what a built definition refuses."

| Case | Does | Asserts |
|---|---|---|
| `the builder and commandTree give one tree` | the same contribution through both, each with `Manual` | the same paths and descriptions, and `Manual` on the leaf |
| `the commands of two plugins, and of one plugin twice, stand in the order contributed` | `APP`, `MUSIC`, `APP` | the three commands in that order, each with its plugin |
| `a definition with no contribution is an empty tree` | `commandTree { }` | a success with no command |
| `a second build throws` | builds one builder twice | `IllegalStateException` on the second call |
| `every write after the freeze throws` | keeps a contribution's scope, a group's and a leaf's; after `build` calls `contribute`, `leaf`, `guildLeaf`, `group`, `help`, `visibility`, `access`, `acknowledgement`, `add(option)` and `handler` | `IllegalStateException` each time, and the tree is unchanged |
| `a handler's labelled add after the freeze throws` | a handler that calls `this@leaf.add(…)`; runs it | `IllegalStateException` |
| `a block that throws leaves nothing and its exception passes` | inside a contribution, a `group` block and a `leaf` block that throw, caught around each call; then a `contribute` block that throws, caught | the exception that was thrown; the tree has none of what those blocks declared |
| `a definition built from inside a block refuses what that block declares` | after one contribution, a second whose block declares a leaf and calls the builder's `build`; on another builder, a kept scope's `group` whose block does | `IllegalStateException` from `contribute` and from `group`; each tree that was built holds only what was recorded before |

#### `CommandTreeTest` (4 cases, s3)

KDoc: "Component tests - [CommandTree] and [CommandNode]: lists, the path table, equality and texts."

| Case | Does | Asserts |
|---|---|---|
| `the lists of a tree cannot be changed` | adds to `commands`, `children` and `options` as a `MutableList`, each with one and with two elements | `UnsupportedOperationException` each time |
| `the path table holds every node, a parent before its children` | two groups with leaves | the keys of `nodes` in that order, each node at its own `path` |
| `a tree and each node are equal to themselves alone` | builds one definition twice | the two trees differ, and so do the two nodes of one path |
| `a tree and its nodes print what they are` | a tree of the group `movie` with `search`, beside one leaf | `CommandTree(commands=2)`, `Group(movie)`, `Leaf(movie search)` |

#### `CommandDefinitionFailureTest` (5 cases, s4)

KDoc: "Component tests - [CommandDefinitionFailure] and [CommandViolation]: what they are equal by, what cannot change,
and that a refused definition stays frozen."

| Case | Does | Asserts |
|---|---|---|
| `violations are equal by path, plugin and message, and print the three` | two alike; one that differs in each; one with no path | equal with one hash; unequal; `CommandViolation(path=a, plugin=mybot, message=m)` |
| `failures are equal by their violations in their order` | two of one list; one of the list reversed | equal with one hash; unequal |
| `the list of violations is a copy that cannot be changed` | makes a failure from a mutable list, clears the list, adds to `violations` | the failure keeps its violations; `UnsupportedOperationException` |
| `a failure has no stack trace and no cause` | a refused definition | an empty `stackTrace` and a `null` `cause` |
| `a refused definition stays frozen` | builds a faulty builder, then calls `build` and `contribute` | the failure, then `IllegalStateException` each time |

#### `CommandPartTest` (14 cases, s5)

KDoc: "Component tests - [CommandPart]: where its commands stand, when it declares, and what stops a part without an
end."

| Case | Does | Asserts |
|---|---|---|
| `one part under two parents has its own nodes and paths at each` | one part of the leaf `credits` in the groups `a` and `b` | `a credits` and `b credits`, two different nodes |
| `a part declares several commands, or none, in place and in order` | `add(two, none)` between two leaves | the four commands in the order of the block |
| `a part written as a class reaches its own members` | a class that implements `CommandPart`, whose leaf block calls a private function of the class and reads its property | the node holds what they gave |
| `a part's commands belong to the plugin that mounts it` | one part in the contributions of `APP` and `MUSIC`, under two names of groups | each node has the plugin of its contribution |
| `declare runs when the tree is built, once for each place` | a counting part mounted twice; reads the count before `build` | 0 before, 2 after |
| `sixteen nested parts pass and seventeen fail` | a chain of parts, each mounting the next, the last declaring a leaf, of 16 and of 17 | a tree with the leaf; the violation of parts nested too deep |
| `a part that mounts itself at the top gives one violation of no command` | `add(self)` in a contribution | one violation, `path` `null`, the plugin `APP` |
| `a part that mounts itself inside its own group stops at the third level` | a part that declares `group("a") { add(self) }` | one violation, at `a a a`, of a group at the third level |
| `a group cut for its parts is not also reported as empty` | a group whose only part mounts itself | one violation, of parts nested too deep |
| `parts too deep are reported once for a group, however many of them run too deep` | two parts in one group that each mount themselves, beside a leaf | one violation on the group |
| `mounting a part after the freeze throws` | keeps a contribution's scope; after `build` calls `add` with a part and with none | `IllegalStateException` each time, and the tree is unchanged |
| `a part that writes outside its own scope, or to a kept one, throws` | a part that calls the contribution's scope; a part that keeps its scope, used after `build` | `IllegalStateException` from `build`; the same from the kept scope |
| `what declare throws passes through, and the definition stays frozen` | a part whose `declare` is `error("boom")` | `build` throws it; a further `contribute` and `build` throw `IllegalStateException` |
| `a part that declares nothing leaves its group empty` | a group with one such part | refused with `The group holds no command` |

#### `DefinitionSurfaceTest` (3 cases, s6)

KDoc: "Component tests - the gates, the marker and the settings of the definition's types, read from the class files and
by Java reflection."

| Case | Does | Asserts |
|---|---|---|
| `implementing a scope or a settings type needs the opt-in, and a part needs none` | reads the class files of `CommandScope`, `GroupScope`, `ContributionScope`, `LeafScope`, `NodeSettings`, `LeafSettings` and `CommandPart` | the first six hold the gate and the marker of the opt-in; `CommandPart` holds neither |
| `the scopes, the settings, the builder and the context carry the marker, and a part does not` | reads those of `CommandScope`, `NodeSettings`, `CommandTreeBuilder`, `CommandContext` and `CommandPart` | the first four name `com/spartanlabs/bottools/annotation/BotToolsDsl`; `CommandPart` does not |
| `a leaf can state an acknowledgement and a group cannot` | lists the method names of `LeafSettings`, `LeafScope`, `NodeSettings` and `GroupScope` by `Class.methods` | `acknowledgement` is in the first two and in neither of the last two |

### 8.4 Deterministic set

Two classes in `deterministic/bottools/command/`, 16 cases.

#### `AccessCombinationDeterministicTest` (2 cases, s1)

KDoc: "Deterministic tests - how two accesses combine." With `E`, `M` and `A` for the three levels and `L` for locked,
the table the test writes out:

| `combinedWith` | E | E L | M | M L | A | A L |
|---|---|---|---|---|---|---|
| **E** | E | E L | M | M L | A | A L |
| **E L** | E L | E L | M L | M L | A L | A L |
| **M** | M | M L | M | M L | A | A L |
| **M L** | M L | M L | M L | M L | A L | A L |
| **A** | A | A L | A | A L | A | A L |
| **A L** | A L | A L | A L | A L | A L | A L |

| Case | Does | Asserts |
|---|---|---|
| `every ordered pair combines into the stricter level, locked when either is` | all 36 ordered pairs of the six accesses | the table above |
| `combining leaves both accesses as they were` | combines each pair and then reads the two | each keeps its level and lock |

#### `DefinitionTextsDeterministicTest` (14 cases, s6)

KDoc: "Deterministic tests - the exact message of every problem of a definition and of its failure."

| Case | Does | Asserts the message |
|---|---|---|
| `a repeated name names the plugin of the first` | `plainLeaf("a")` twice | `The name is already declared here, by the plugin mybot` |
| `parts nested too deep` | a part that mounts itself | `A part is mounted in itself, or parts are nested more than 16 deep` |
| `a group at the third level` | groups three deep | `The group is at the third level, where only a leaf can stand` |
| `an empty group` | `group("a") { }` | `The group holds no command` |
| `a repeated option` | `stringOption("a")` twice | `The option a is declared more than once` |
| `a greedy option that is not last` | a greedy `a` before `b` | `The option a takes the rest of the text, so it has to be the last option` |
| `a refused default` | `integerOption("a", 1..10).default(11)` | `The option a has a default that it would refuse itself` |
| `no handler` | a leaf without one | `The command has no handler` |
| `two handlers` | a leaf with two | `The command has more than one handler` |
| `a deadline out of bounds` | `Automatic(3.seconds)` | `The deadline of its acknowledgement is 3s: it has to be more than 0s and at most 2.5s` |
| `a failure of one problem` | a leaf `a` without a handler | `The command definition has 1 problem:`, a new line, `- a (mybot): The command has no handler` |
| `a failure of several problems` | that leaf, and `MUSIC` with an empty group `b` | `The command definition has 2 problems:`, then `- a (mybot): The command has no handler` and `- b (music): The group holds no command`, a line each |
| `a failure of a problem of no command` | a part that mounts itself at the top | `The command definition has 1 problem:`, a new line, `- mybot: A part is mounted in itself, or parts are nested more than 16 deep` |
| `a write after the freeze says that the definition is frozen` | builds, then builds again | `The command definition is frozen: it takes nothing more` |

### 8.5 Sets this change does not use, and the count

- **Integration:** nothing outside the module's own code is met.
- **End-to-end:** no application journey exists or changes; nothing runs a tree.
- **User acceptance:** nothing here is seen by a person until a command runs.
- **Nonfunctional:** nothing here runs invocations side by side.

The change adds 100 test cases in 17 new classes: gating 3, component 81 and deterministic 16. The module's `test` task
is then expected to run 967 tests in 138 classes: gating 78, component 675, deterministic 158, integration 26,
nonfunctional 30.

The kinds of `Invocation`, the constants of `Visibility` and the members of the two contexts are declarations with no
behaviour of their own here. The ABI dump pins them, through `apiCheck`.

### 8.6 What to run (R-1025)

Only what exercises the change.

| Run | Why |
|---|---|
| `./gradlew :bottools-core:check` | the new tests, `apiCheck`, the detekt tasks, Dokka with its warnings as failures and the checks of what is published |
| `./gradlew :bottools-core:gatingTest :bottools-core:componentTest :bottools-core:deterministicTest` | each new class has a result file under its set's `bottools-core/build/test-results/<task>/`, which catches a class in the wrong package |
| `./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate` | the new sources and declarations fold into the umbrella's jars and the root's API reference |

`./gradlew :bottools-core:apiDump` runs in each of s1 to s5.

**Not run, and why.** R-1025 also runs the tests of a module that depends on the changed code. Here that code is new
declarations alone: no existing main source changes, and nothing in core or in another module names them. So no suite
outside `bottools-core` exercises the change.

- **The modules that depend on core** are unaffected, which the dump shows, since it only gains lines, and the build
  files, none of which changes.
- **build-logic.** None of its files changes, nor does a file its tests read.

**Not automated.**

- What the compiler refuses ([§2.3](#23-what-has-been-compiled)): `acknowledgement` and `handler` on a group, `access` on
  a contribution, `leaf` or `group` inside a leaf, a call of a scope inside `handler { }`, `contribute` inside
  `contribute`, and implementing or delegating to a gated type without the opt-in.
- How the API pages and the README read.

---

## 9. Risks and edge cases

- **Fixed for good at the first release:** the names, the four packages and the file facade `CommandTreeBuilderKt`.
- **A kind of node added by [#127](https://github.com/SpartanLaboratories/KotlinBottools/issues/127)** breaks an
  exhaustive `when` over `CommandNode`. It comes before any release.
- **Inside a builder block,** the names of a scope's calls hide a class's own functions of the same signature.
- **Names that differ in case** are two names here.
- **A `declare` that never returns** is not bounded. The bound of 16 stops parts that mount parts, not a loop.
- **A part that mounts itself through a group it declares** is stopped by the third level and not by the bound of 16.
- **`Everyone.locked()`** is allowed, and locks whatever it is combined with.
- **A mutable object in a handler's closure** is shared by every invocation.
- **A tree's own deadline out of bounds** is reported only where a leaf takes it.
- **Concurrency.** A late write is refused from any thread by the atomic seal. A write that races with `build()` from
  another thread is outside what a builder supports.
- **Performance.** The freeze is one pass at start-up, linear in the nodes it makes and their options.
- **Compatibility.** Only additions; nothing is published; no other repository is affected. No wire or stored format is
  touched.

---

## 10. Version control

- **Branch:** `feat/issue-111-command-definition`, cut from `main`. No commit sequence is proposed here.
- **Changes that land together as one coherent unit:** `feat(core): add command definitions`, with stages s1 to s7: the
  main files, the dump, the tests and the three repository documents. This plan rides with it.
- **Not carried into this unit of change:** generated board files, which are never edited by hand:
  `docs/plans/board.js`, `docs/plans/board.json`, `docs/plans/index.html`, and every `dashboard.html`, `plan.js` and
  `plan.json`.
- **Trailers:** each commit message ends with the attribution trailer in force when it is made.

---

## 11. Interfaces with sibling units

**Consumed,** all landed, as built:

- **[#110](https://github.com/SpartanLaboratories/KotlinBottools/issues/110) `command-options`:** `OptionKey<T>`,
  `Option<T>`, `OptionalOption<T>`, `ArgumentError.Missing`, and the internal `OptionKey.spec`,
  `OptionSpec.holdsDefault`, `OptionSpec.values.isGreedy` and `OptionKey<T>.bind(raw, invoker)`.
- **[#64](https://github.com/SpartanLaboratories/KotlinBottools/issues/64):** `BotToolsException`.
- **[#66](https://github.com/SpartanLaboratories/KotlinBottools/issues/66):** `PluginId`, `UserId`, `GuildId`,
  `ChannelId`.
- **Core's marker** `ExperimentalForInheritanceBotToolsApi`.

**Provided publicly,** `equals`, `hashCode` and `toString` left out, under `com.spartanlabs.bottools`:

```kotlin
// annotation
public annotation class BotToolsDsl

// command
public class CommandPath {
    public constructor(command: String, vararg below: String)
    public val words: List<String>
}
public sealed interface Invocation {
    public data object Slash : Invocation
    public data object Typed : Invocation
    public data object UserMenu : Invocation
    public data object MessageMenu : Invocation
}
public sealed interface InvocationLocation {
    public val channel: ChannelId
    public class Guild(public val guild: GuildId, override val channel: ChannelId) : InvocationLocation
    public class DirectMessage(override val channel: ChannelId) : InvocationLocation
}
public enum class Visibility { PUBLIC, PRIVATE }
public sealed interface Acknowledgement {
    public class Automatic(public val after: Duration? = null) : Acknowledgement
    public data object Manual : Acknowledgement
    public data object Immediate : Acknowledgement
}

// command.access
public class Access {
    public fun locked(): Access
    public companion object {
        public val Everyone: Access
        public val Manager: Access
        public val Administrator: Access
    }
}

// command.context
public interface CommandContext {                      // gated
    public val invocation: Invocation
    public val invoker: UserId
    public val location: InvocationLocation
    public val path: CommandPath
    public val invokedAs: CommandPath
    public val plugin: PluginId
    public operator fun <T : Any> get(option: Option<T>): T
    public fun <T : Any> optional(option: OptionalOption<T>): Result<T>
}
public interface GuildCommandContext : CommandContext { // gated
    override val location: InvocationLocation.Guild
}

// command.definition; the interfaces are gated, CommandPart is not
public interface CommandScope {
    public fun leaf(name: String, description: String, block: LeafScope<CommandContext>.() -> Unit)
    public fun guildLeaf(name: String, description: String, block: LeafScope<GuildCommandContext>.() -> Unit)
    public fun group(name: String, description: String, block: GroupScope.() -> Unit)
    public fun add(vararg parts: CommandPart)
}
public interface GroupScope : CommandScope, NodeSettings
public interface ContributionScope : CommandScope
public interface NodeSettings {
    public fun help(text: String)
    public fun visibility(visibility: Visibility)
    public fun access(access: Access)
}
public interface LeafSettings : NodeSettings {
    public fun acknowledgement(mode: Acknowledgement)
}
public interface LeafScope<out C : CommandContext> : LeafSettings {
    public fun <O : OptionKey<*>> add(option: O): O
    public fun handler(block: suspend C.() -> Unit)
}
public fun interface CommandPart { public fun CommandScope.declare() }

public class CommandTreeBuilder(acknowledgement: Acknowledgement = Acknowledgement.Automatic()) {
    public fun contribute(plugin: PluginId, block: ContributionScope.() -> Unit)
    public fun build(): Result<CommandTree>
}
public fun commandTree(
    acknowledgement: Acknowledgement = Acknowledgement.Automatic(),
    block: CommandTreeBuilder.() -> Unit,
): Result<CommandTree>

public class CommandTree { public val commands: List<CommandNode> }
public sealed class CommandNode {
    public val path: CommandPath
    public val description: String
    public val plugin: PluginId
    public val help: String?
    public val visibility: Visibility
    public val access: Access
    public class Group : CommandNode { public val children: List<CommandNode> }
    public class Leaf : CommandNode {
        public val options: List<OptionKey<*>>
        public val acknowledgement: Acknowledgement
    }
}
public class CommandViolation {
    public val path: CommandPath?
    public val plugin: PluginId
    public val message: String
}
public class CommandDefinitionFailure : BotToolsException { public val violations: List<CommandViolation> }
```

**Provided to the module alone:**

```kotlin
// command and command.access
internal operator fun CommandPath.plus(name: String): CommandPath        // a member of CommandPath
internal val Access.level: AccessLevel                                  // a member of Access
internal val Access.isLocked: Boolean                                   // a member of Access
internal fun Access.combinedWith(other: Access): Access                 // a member of Access
internal enum class AccessLevel(val word: String) { EVERYONE, MANAGER, ADMINISTRATOR }

// command.context
internal class BoundArguments(values: Map<OptionKey<*>, Result<Any>>) {
    operator fun <T : Any> get(option: Option<T>): T
    fun <T : Any> optional(option: OptionalOption<T>): Result<T>
}

// command.definition: the tree
internal val CommandTree.nodes: Map<CommandPath, CommandNode>           // a member of CommandTree
internal val CommandNode.facts: NodeFacts                               // a member of CommandNode
internal val CommandNode.Leaf.function: LeafFunction                    // a member of Leaf
internal val CommandNode.Leaf.isServerOnly: Boolean                     // a member of Leaf
internal class NodeFacts(path, description, plugin, help, visibility, access)
internal sealed interface LeafFunction {
    class AnyPlace(val handle: suspend CommandContext.() -> Unit) : LeafFunction
    class ServerOnly(val handle: suspend GuildCommandContext.() -> Unit) : LeafFunction
}

// command.definition: the description and the freeze
internal class Seal {
    fun checkOpen()
    fun <T> whileOpen(block: () -> T): T
    fun close(): Boolean
}
internal const val FROZEN: String
internal open class NodeSettingsRecord(seal: Seal) : NodeSettings {     // help, visibility, access
    protected fun write(change: () -> Unit)
}
internal class LeafSettingsRecord(seal: Seal) : NodeSettingsRecord, LeafSettings   // acknowledgement
internal sealed interface Declaration
internal class MountedPart(val part: CommandPart) : Declaration
internal sealed interface NodeDeclaration : Declaration                 // name, description, settings
internal class ScopeRecord(seal: Seal) : CommandScope                   // declarations
internal class GroupDeclaration(name: String, description: String, seal: Seal) : NodeDeclaration, GroupScope
internal class LeafDeclaration<C : CommandContext>(
    name: String,
    description: String,
    seal: Seal,
    asFunction: (suspend C.() -> Unit) -> LeafFunction,
) : NodeDeclaration, LeafScope<C>                                       // options, functions
internal class ContributionDeclaration(val plugin: PluginId, val commands: ScopeRecord) : ContributionScope
internal class ExpandedDefinition(contributions: List<ExpandedContribution>)   // commands, places, groups, leaves
internal sealed interface DefinitionPlace { val path: CommandPath?; val plugin: PluginId }
internal class ExpandedContribution(plugin: PluginId, scope: ExpandedScope) : DefinitionPlace
internal sealed interface ExpandedNode : DefinitionPlace { val facts: NodeFacts }
internal class ExpandedGroup(facts: NodeFacts, scope: ExpandedScope) : ExpandedNode
internal class ExpandedLeaf(
    facts: NodeFacts,
    options: List<OptionKey<*>>,
    acknowledgement: Acknowledgement,
    functions: List<LeafFunction>,
) : ExpandedNode
internal class ExpandedScope(nodes: List<ExpandedNode>, cut: String? = null)
internal class Expansion(acknowledgement: Acknowledgement) {
    fun expanded(contribution: ContributionDeclaration): ExpandedContribution
}
internal typealias DefinitionRule = (ExpandedDefinition) -> List<Fault>
internal class Fault(val place: DefinitionPlace, val message: String)
internal val MODEL_RULES: List<DefinitionRule>
internal fun violationsOf(definition: ExpandedDefinition, rules: List<DefinitionRule>): List<CommandViolation>
internal fun freeze(
    contributions: List<ContributionDeclaration>,
    acknowledgement: Acknowledgement,
): Result<CommandTree>
```

The constructors of `CommandTree`, of the two node classes, of `CommandViolation` and of `CommandDefinitionFailure` are
internal too.

What each unit takes:

- **[#112](https://github.com/SpartanLaboratories/KotlinBottools/issues/112) `command-classes`:** the scopes, both
  settings types with the typing of [§5.5](#55-the-scopes-and-a-nodes-settings), both contexts, `LeafFunction`, the
  records and `Seal`. A class holds a `GroupDeclaration` or a `LeafDeclaration` over a `Seal` of its own, and its
  `declare` hands it to the scope it is mounted in, for which that unit adds one internal function to `ScopeRecord`.
  `Seal.close()` says whether it was open and throws nothing, so a class mounted twice may close it twice. No command
  class carries the marker.
- **[#113](https://github.com/SpartanLaboratories/KotlinBottools/issues/113) `command-registration`:** adds its rules to
  the list the pass applies ([§5.8](#58-the-freeze-and-its-rules) says where a rule stands); reads
  `ExpandedDefinition.commands`, `groups`, `leaves` and each node's `facts`; projects `CommandTree.commands` with
  `Leaf.isServerOnly` and the level of `access`. The depth is already a rule here.
- **[#114](https://github.com/SpartanLaboratories/KotlinBottools/issues/114) `command-access`:** `Access.level` and
  `isLocked`, with the public accessors a consumer's grants need, if any; `CommandPath`; `InvocationLocation`.
- **[#115](https://github.com/SpartanLaboratories/KotlinBottools/issues/115) `command-checks`:** members on
  `NodeSettings`, or on `LeafSettings` for what a leaf alone can state; server-only from `Leaf.isServerOnly`; the rule
  on a plugin's id, a violation of no command. `NodeFacts` has six values, detekt's limit for a constructor, so what is
  added gets a type of its own.
- **[#116](https://github.com/SpartanLaboratories/KotlinBottools/issues/116) `typed-paths`:** members on
  `ContributionScope`; `CommandTree.nodes` as the path table; `invokedAs`; its rules on aliases.
- **[#117](https://github.com/SpartanLaboratories/KotlinBottools/issues/117) `typed-parser`:** `Leaf.options` in order;
  the map `BoundArguments` takes.
- **[#119](https://github.com/SpartanLaboratories/KotlinBottools/issues/119) `command-context`:** implements both
  contexts over `BoundArguments` and adds members to them; the leaf's `acknowledgement`, with `Automatic.after` or else
  the bot's deadline; `visibility`; the locale.
- **[#120](https://github.com/SpartanLaboratories/KotlinBottools/issues/120) `command-dispatcher`:**
  `CommandTree.nodes`, `Leaf.function`, `BoundArguments`.
- **[#121](https://github.com/SpartanLaboratories/KotlinBottools/issues/121) `jda-adapters`:** makes `Invocation` and
  `InvocationLocation`; JDA's event, with #120.
- **[#122](https://github.com/SpartanLaboratories/KotlinBottools/issues/122) `fake-context`:** its context takes the
  place of the tests' `TypedInvocation`.
- **[#123](https://github.com/SpartanLaboratories/KotlinBottools/issues/123) `command-help`:** the public surface of the
  tree.
- **[#124](https://github.com/SpartanLaboratories/KotlinBottools/issues/124) `setting-commands`,
  [#125](https://github.com/SpartanLaboratories/KotlinBottools/issues/125) `personal-setting-commands` and
  [#130](https://github.com/SpartanLaboratories/KotlinBottools/issues/130) `channel-reservation`:** parts over the public
  scope. `declare` runs at the freeze, so a setting is read there. #124 adds the way a part reports a fault. #130 adds
  its rule, and the mark that the expansion sets on the group where it runs that unit's part.
- **[#126](https://github.com/SpartanLaboratories/KotlinBottools/issues/126) `command-suggestions`:** a rule on an
  option with choices beside a source.
- **[#127](https://github.com/SpartanLaboratories/KotlinBottools/issues/127) `context-menus`:** `userMenu` and
  `messageMenu` on `CommandScope`, two kinds of `CommandNode`, a leaf's menu entry on `LeafSettings`, the target on the
  contexts. A menu command has a handler and no description, while `description` is on `CommandNode`: the type of its
  settings and its description are that unit's to settle.
- **[#128](https://github.com/SpartanLaboratories/KotlinBottools/issues/128) `component-routes`:** a member on
  `ContributionScope` and its rule. A route states an `Access` and an `Acknowledgement`, as a leaf does.
- **[#118](https://github.com/SpartanLaboratories/KotlinBottools/issues/118) and
  [#129](https://github.com/SpartanLaboratories/KotlinBottools/issues/129):** nothing.
- **Later issues:** the bot runtime ([#7](https://github.com/SpartanLaboratories/KotlinBottools/issues/7)) uses
  `CommandTreeBuilder` and reports the failure; the online command
  ([#8](https://github.com/SpartanLaboratories/KotlinBottools/issues/8)) as in
  [§12](#12-sequencing-and-follow-ups).
- **The shared files.** `bottools-core/api/bottools-core.api`, `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` are
  changed by one unit after the other; this one follows #110.

---

## 12. Sequencing and follow-ups

The stages run in the order of [§5.11](#511-stages). `consequences.md` is written with this plan and brought up to date
once the change is built; the as-built record is written with the work, and the dated notes of
[§7](#7-documentation-impact) with it.

Left for later, beside what [§4](#4-non-goals) names with its owner:

- **The locale** ([#119](https://github.com/SpartanLaboratories/KotlinBottools/issues/119)) **and JDA's event**
  ([#120](https://github.com/SpartanLaboratories/KotlinBottools/issues/120),
  [#121](https://github.com/SpartanLaboratories/KotlinBottools/issues/121)) on the context are in the scope of no unit as
  [the phase design §13.1](../architecture.md#131-the-units) words it.
- **A step function of the online command** ([#8](https://github.com/SpartanLaboratories/KotlinBottools/issues/8)) is
  generic in its context type, because of the marker on the contexts:
  `suspend fun <C : CommandContext, T> C.fetchAndShow(fetch: suspend C.() -> Result<T>, show: suspend C.(T) -> Unit)`.
- **An application's own context cannot make an `ArgumentError.Missing`,** whose constructor is internal, until the
  fixtures are published ([#17](https://github.com/SpartanLaboratories/KotlinBottools/issues/17)).

---

## 13. Considerations

None.
