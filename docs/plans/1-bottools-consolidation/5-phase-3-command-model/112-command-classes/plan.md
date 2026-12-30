# The open command classes: groups, leaves and the one-function command

## Association

- **Covers:**
  [SpartanLaboratories/KotlinBottools#112](https://github.com/SpartanLaboratories/KotlinBottools/issues/112),
  *"Phase 3 · 3 — The open command classes: groups, leaves and the one-function command"*, a sub-issue of
  [#5](https://github.com/SpartanLaboratories/KotlinBottools/issues/5), *"Phase 3 — Command model: definitions,
  validation, typed invocation, dispatch and help"*, which is a sub-issue of
  [#1](https://github.com/SpartanLaboratories/KotlinBottools/issues/1).
- **Architecture:** [`../architecture.md`](../architecture.md), the phase design, unit `command-classes`
  ([§13.1](../architecture.md#131-the-units), row 3), with the system it implements in
  [§7.3](../architecture.md#73-the-open-command-classes), the old command kinds it takes over in
  [§9.3](../architecture.md#93-the-old-command-kinds), the tiers in
  [§10](../architecture.md#10-extension-and-stability), the contracts with the other units in
  [§13.2](../architecture.md#132-the-contracts-between-the-units) and the route in
  [§13.5](../architecture.md#135-the-route).
- **Research:** this unit has no research of its own. It rests on the phase's,
  [`../research/README.md`](../research/README.md), above all
  [`open-command-classes-in-kotlin.md`](../research/open-command-classes-in-kotlin.md) and
  [`two-definition-styles.md`](../research/two-definition-styles.md).
- **Branch:** `feat/issue-112-command-classes`, cut from `main`; this plan is committed on it with the work it
  describes ([§10](#10-version-control)).
- **What this plans:** in `bottools-core`, the command classes, which record the same description as the builder's
  blocks, and the tests that keep the two styles in step and the open classes' members closed; for every module,
  detekt's rule on the order of declarations and the protected members in the API reference; and the README, CHANGELOG
  and CONTRIBUTING lines that describe it.
- **Status:** planning only.
- **Version:** unchanged, `1.0.0-SNAPSHOT`; nothing is published.

---

## 1. Requirements

**Goals.**

1. **Two styles, one description.** A command is written as a class as well as in a builder's block. Both record the
   same description through the same functions, and the two can be mixed.
2. **Five classes** in `com.spartanlabs.bottools.command.definition`: the root `Command`; the open bases `GroupCommand`,
   `LeafCommand` and `GuildLeafCommand`; and the final `FunctionCommand`, a command made from one function. They carry
   over the old library's `Command`, `SubCommand` and `MethodCommand`.
3. **A subclass states its definition while it is constructed:** its name and its description as arguments of its base,
   its options, commands and parts through `add`, and everything optional through `settings`.
4. **The types keep a group and a leaf apart.** A group takes commands and parts and has no handler. A leaf takes
   options, no commands, and has one handler, which it must write. An acknowledgement is a leaf's alone. A mistake in
   any of these does not compile.
5. **Of a group's settings, its commands take the visibility alone, as a default.** Its access combines with theirs, and
   its help stays its own. A class behaves here as a block does.
6. **The handler** is `protected abstract suspend fun handle(context)`. In a server-only leaf it takes a
   `GuildCommandContext`.
7. **Every class is a `CommandPart`,** mounted wherever a part is, any number of times.
8. **Sealed at the freeze.** Once a tree that holds a command has been built, its `add` and its `settings` throw
   `IllegalStateException`.
9. **The member set of each open class is closed,** and a test over the ABI dump holds it.
10. **Both styles stay in step.** A table of tests writes each feature both ways, compares every value the nodes show,
    and compares handlers by running them.
11. **A property read above its declaration fails the build,** in every source of every module, through detekt's
    `PropertyUsedBeforeDeclaration`.
12. **A handler written inside a group class calls the functions of that class,** those of an interface it delegates to
    among them, and not a top-level function of the same name and parameters.
13. **The API reference of every module holds protected members too,** so the page of a class that is made to be
    extended shows what a subclass uses.

**What a caller gets.**

- **One class for one command,** with what it needs as constructor arguments, its options as properties and one function
  to write.
- **A base of one's own,** where several commands share an option or their steps.
- **One tree,** which says nothing of how a command was written.

**Acceptance criteria.**

- The classes behave as [§5](#5-design) states, and each behaviour has a test in [§8](#8-the-tests); what is not
  automated is named in [§8.7](#87-what-to-run-r-1025).
- `./gradlew :bottools-core:check` passes with the dump of [§6.11](#611-the-abi-dump-and-the-version).
- The aggregated API reference holds a page for each protected member of the bases.
- `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` carry the text of
  [§6.10](#610-readme-changelog-and-contributing).

---

## 2. Current state

### 2.1 Baseline

The baseline is `main` at `fc87816`, with the two landed units of the phase,
[#110](https://github.com/SpartanLaboratories/KotlinBottools/issues/110) and
[#111](https://github.com/SpartanLaboratories/KotlinBottools/issues/111).

Paths without a module are under `bottools-core/src/main/kotlin/com/spartanlabs/bottools/`.

- `command.definition` holds 17 files, and no public class in it can be extended.
- `bottools-core/api/bottools-core.api` has 1099 lines. The module's `test` task runs 984 tests in 140 classes: gating
  80, component 687, deterministic 158, integration 26, nonfunctional 33
  ([#111 as built](../111-command-definition/final-implementation.md#31-the-verification-runs)).
- **What this unit consumes of #111, as built,** in `command/definition/`:
  - `CommandPart` (`CommandPart.kt:18`), whose one function is `fun CommandScope.declare()` (`:31`);
  - the internal `GroupDeclaration` (`Declarations.kt:74`) and `LeafDeclaration` (`:98`). Each is what a block records
    and the scope the block writes to, over a `Seal` that its constructor takes (`:88`, `:114`), with its `settings`;
  - the internal `ScopeRecord` (`:41`), which records what a scope declares. The freeze runs each part on a new one and
    closes it after that (`Expansion.kt:72`). The scope of a block is never one itself: it is a `GroupDeclaration` or a
    `ContributionDeclaration` (`Declarations.kt:145`), which delegates to one;
  - the internal `Seal` (`Seal.kt:12`). `checkOpen` (`:21`) throws once it is closed. `close` (`:42`) throws nothing and
    can be called again;
  - the internal `LeafFunction` (`LeafFunction.kt:10`), whose two kinds hold a handler for each of the two contexts;
  - `NodeSettings` and `LeafSettings`, the settings of a group and of a leaf.
- **The forms this unit follows:** a test that reads class files (`DefinitionSurfaceTest`), a test that reads a file of
  the repository through `bottools.root.dir` (`LoggingEventsTableGatingTest`), a test in `bottools-data-sqlite` that
  links against core (`TextParserLinkageTest`), and a detekt rule shown by nested builds
  (`DetektForbiddenMethodCallIntegrationTest`).
- **No built module defines a command,** so nothing that exists moves to the new classes.

**What it sits beside.** The files of the unbuilt `legacy/` do not change and leave with that folder.

| Existing file | What it does | Verdict |
|---|---|---|
| `legacy/src/main/kotlin/bottools/commands/Command.kt:57` | one open class for a definition, its current invocation and the sending of replies | replaced, as a definition, by `Command` and its three bases. The context of one invocation has landed, and its replies are [#119](https://github.com/SpartanLaboratories/KotlinBottools/issues/119)'s |
| `legacy/src/main/kotlin/bottools/commands/SubCommand.kt:10` | a child that enters itself in its parent | replaced: a class stands where it is added, at the top or in a group, and no type marks a child |
| `legacy/src/main/kotlin/bottools/commands/MethodCommand.kt:5` | a child made from one function | replaced by `FunctionCommand` |
| `storage/StoredText.kt:49` | reads its private `SURROGATES`, which is declared below (`:68`) | in scope: the declaration moves up. It is the one place in the repository that the detekt rule reports |
| `config/detekt/detekt.yml`, and its copy in `SampleProject.kt` | what this repository adds to detekt's rules | in scope: one rule more |
| `build-logic/src/main/kotlin/bottools.published-library.gradle.kts` | the convention every module applies | in scope: the API reference takes protected members too |

### 2.2 Outside-world facts this unit rests on

| Fact | Source |
|---|---|
| Kotlin initialises a base class before the properties of a class that extends it, and a constructor cannot call a `suspend` function | [`open-command-classes-in-kotlin.md`](../research/open-command-classes-in-kotlin.md#f2-initialisation-order-and-what-checks-it-consensus-the-tool-survey-is-practice), F2; [phase design §2.3](../architecture.md#23-verified-outside-world-facts-the-design-rests-on) |
| detekt 2.0.0-alpha.7 has `PropertyUsedBeforeDeclaration`. It is off by default and needs type resolution | the same, F2 |
| What a member added to a released open class does to a subclass, whether it is compiled again or not | [the same, F6](../research/open-command-classes-in-kotlin.md#f6-what-a-later-addition-does-to-a-consumers-subclass-consensus-for-the-rules-the-cases-are-inference-from-them) |

### 2.3 What has been compiled

In a copy of the repository at this baseline, with its own build:

- **Every listing of [§6](#6-file-by-file-changes)** compiles and passes these checks, with no warning of the
  compiler, of detekt or of Dokka: the `check` of `bottools-core` and of `bottools-data-sqlite`, detekt in every module,
  the umbrella's jars, the aggregated API reference and every test of `build-logic`.
- **Each of the stages s1 to s5** ([§5.12](#512-stages)) passes its own check on those listings as they are after it.
- **The tests catch a faulty class.** Each of these changes failed one test or more: settings written to a record that
  the declaration does not hold; a `declare` that never closes the seal, closes it before it records, records with no
  check, or always mounts; and, with the dump written anew, a member added to `LeafCommand`, or one more open class
  below `Command`.
- **These ways of writing a command compile:** a class, an `object` and an anonymous object; `add` with one argument
  and with several, in a property and in an `init`; a `FunctionCommand` made from a lambda, a member, an extension and a
  top-level function; and `declare` called in a block, as `with(command) { declare() }`.
- **The compiler refuses:** an option in a group's `add`; a command or a part in a leaf's; `settings.acknowledgement` on
  a group; a leaf without `handle`, or with one that does not suspend; in a `LeafCommand`, a `handle` that takes a
  `GuildCommandContext`; `add` and `settings` from outside the class; a class that extends `Command` or
  `FunctionCommand`; and a `FunctionCommand` without a function, or with one that takes a `GuildCommandContext`.

### 2.4 What a subclass and an added member do

**A subclass, while it is constructed:**

| What it does in a property or an `init` block | What happens |
|---|---|
| calls `add` or `settings`, or reads `name` | works: the base is complete before the first property of the subclass is set |
| reads a property declared further down | does not compile |
| reads one through a function of its own | the property has no value yet. A command read so gives a `NullPointerException` out of the constructor |
| reads one in a lambda that runs later, such as the block of a part | works |
| reads, in a base's `init`, an open or abstract property that a subclass sets | no value yet, in the same way |
| declares a property `name`, `description` or `settings`, or an `add` or a `declare` with the base's parameters | does not compile |
| takes a constructor parameter with one of these names, or declares an `add` with other parameters | works |

**A member added to a base.** A base was compiled and a subclass compiled against it. The base was then compiled again
with one member more, the old subclass run on it, and the subclass compiled again. The members were a `final` function,
a `final` property, an `open` function, an `abstract` one, one with another return type, one with the name of a
top-level function that the subclass calls, a constructor parameter and an `internal` member. The results are those of
the research's
[F6](../research/open-command-classes-in-kotlin.md#f6-what-a-later-addition-does-to-a-consumers-subclass-consensus-for-the-rules-the-cases-are-inference-from-them):
each of them but the `internal` one stops the subclass from compiling, loading or running, or silently changes which
function is called. So the rule on the member set stands as the [phase
design](../architecture.md#73-the-open-command-classes) has it ([§5.7](#57-the-closed-member-set-and-its-guard)). Two
rows of its table were not run: an extension on the base, and an `open` member made `final`.

---

## 3. Assumptions

| Assumption | If it turns out false |
|---|---|
| One thread at a time writes a command: the one that constructs it | Declarations are lost or misordered. A command written from several threads needs a lock that it does not have |
| The six members are enough for the bases that later units and other modules build on these classes | The set gains a member before `1.0.0`, with the listing of its guard, or what is missing goes onto the settings |
| `OnlineSupport` ([#8](https://github.com/SpartanLaboratories/KotlinBottools/issues/8)) has the function that the test here stands in for | The tests of its own unit show which function a handler calls |
| `PropertyUsedBeforeDeclaration` reports nothing that ought to stay as it is | The place gets a `@Suppress` that states why |

---

## 4. Non-goals

Each with its owner, where it has one:

- **Running a command:** the dispatcher ([#120](https://github.com/SpartanLaboratories/KotlinBottools/issues/120)), the
  replies on the context (#119) and JDA's events
  ([#121](https://github.com/SpartanLaboratories/KotlinBottools/issues/121)).
- **The commands of a setting:** `PropertyCommand<T>`
  ([#124](https://github.com/SpartanLaboratories/KotlinBottools/issues/124)) and `PersonalPropertyCommand<T>`
  ([#125](https://github.com/SpartanLaboratories/KotlinBottools/issues/125)).
- **The commands of the context menus** ([#127](https://github.com/SpartanLaboratories/KotlinBottools/issues/127)).
- **The bases of other modules:** `OnlineCommand<T>` with `OnlineSupport` (#8), and `GameStatsCommand`
  ([#10](https://github.com/SpartanLaboratories/KotlinBottools/issues/10)).
- **The registration and the help page in the table of both styles:**
  [#113](https://github.com/SpartanLaboratories/KotlinBottools/issues/113) and
  [#123](https://github.com/SpartanLaboratories/KotlinBottools/issues/123).
- **Overlapping invocations of one command** ([#122](https://github.com/SpartanLaboratories/KotlinBottools/issues/122)).
- **The commands the library ships:** the plugins, #11 to #15.
- **Settings on a `FunctionCommand`, and one that runs in servers alone.** `LeafCommand`, `GuildLeafCommand` and the
  builder have both. A further constructor can bring them without a break.
- **A public base that the two leaf classes share.** It would add a name and no capability.
- **`equals`, `hashCode` and `toString` on a command.** Two instances are two commands, and the tree says what stands
  where.
- **An opt-in to extend a class** ([phase design §12](../architecture.md#12-alternatives-considered)).

---

## 5. Design

### 5.1 Shape

```kotlin
class Forecast(private val weather: Weather) : LeafCommand("forecast", "The weather of the days ahead") {

    private val place = add(stringOption("place", "A city or a postal code"))
    private val days = add(integerOption("days", "How many days", 1..7).default(3))

    init {
        settings.visibility(Visibility.PRIVATE)
    }

    override suspend fun handle(context: CommandContext) {
        println(weather.ahead(context[place], context[days]))
    }
}

class WeatherCommand(weather: Weather) : GroupCommand("weather", "The weather at a place") {
    init {
        settings.help("A place is a city or a postal code.")
        add(Forecast(weather), credits)
        add(FunctionCommand("source", "Where the weather comes from") { println("weather.example") })
    }
}

val tree = commandTree { contribute(PluginId("weather")) { add(WeatherCommand(weather)) } }.getOrThrow()
```

Here `credits` is a ready-made `CommandPart` with the leaf `credits`. The tree holds `weather`, `weather forecast`,
`weather credits` and `weather source`; the forecast is private and the other two are public.

| Class | What it is | Its handler | Its `settings` | Its `add` takes |
|---|---|---|---|---|
| `Command` | the root of the other four, which only the library extends directly | — | — | — |
| `GroupCommand` | a group; `abstract` | none | `NodeSettings` | commands and parts |
| `LeafCommand` | a command with a handler; `abstract` | `handle(context: CommandContext)` | `LeafSettings` | an option |
| `GuildLeafCommand` | the same, in servers alone; `abstract` | `handle(context: GuildCommandContext)` | `LeafSettings` | an option |
| `FunctionCommand` | a command made from one function; `final` | a constructor argument | none | nothing: its options are constructor arguments |

### 5.2 The root and the three bases

- **`Command`** holds the name and the description. Its constructor is `internal`, so every class below it is the
  library's own or extends one of the three bases.
- **Each class owns one declaration,** made in its constructor over a seal of its own: a `GroupDeclaration`, or a
  `LeafDeclaration` with the kind of function that its context needs. A builder's block writes to the same types, so a
  class can state nothing that a block cannot, and the freeze needs no rule for a class.
- **`declaration` has the root's type in every class.** An override that narrowed this `internal` property would put a
  public member named `getDeclaration$…` into the ABI dump. So each class keeps its declaration in a private property of
  the exact type and gives it out as a `NodeDeclaration`.
- **`GroupCommand` is abstract with no abstract member.** A group that adds nothing is a fault of the definition, which
  the freeze reports: "The group holds no command". detekt's `AbstractClassCanBeConcreteClass` is suppressed there, and
  a comment says why.
- **`GuildLeafCommand` stands beside `LeafCommand` and not below it,** because its handler takes another type. The two
  repeat a few lines. A class for both to extend would have to be public and could do nothing.
- **No class carries the builder's marker,** `BotToolsDsl`, and neither does `CommandPart`. So a handler or a block
  written inside a class reaches the members of that class without a label. In a group class that implements an
  interface by delegation, a handler calls the interface's function, and not a top-level one of the same name and
  parameters.

### 5.3 What a subclass states, and where

| What | How |
|---|---|
| The name and the description | arguments of the base's constructor, which keeps these two parameters for good |
| An option of a leaf | a property, set through `add`: `private val place = add(stringOption("place", "…"))`. `add` returns the key with its own type, so `context[place]` is a `String` |
| The commands of a group | `add(…)` with one or several: other classes and any `CommandPart` |
| Help, visibility and access | `settings.help(…)`, `settings.visibility(…)`, `settings.access(…)` |
| The acknowledgement of a leaf | `settings.acknowledgement(…)`, which the settings of a group do not have |

- **`add` and `settings` are `protected` and `final`,** and write into the base alone, which Kotlin completes before it
  sets the first property of a subclass. A subclass calls them in a property or in an `init` block, as often as it
  likes.
- **The order is the order of the calls,** a base's options and commands before its subclass's.
- **The settings are those of a block** and behave as they do there
  ([#111's plan, §5.5](../111-command-definition/plan.md#55-the-scopes-and-a-nodes-settings)). The commands of a group
  take its visibility where they state none, its access combines with theirs, and its help is its own.
- **A fault of the definition throws nothing while a class is constructed.** It is a violation when the tree is built,
  with the command's path and its plugin.
- **A subclass can be a base itself,** open or abstract, that adds what its commands share.

### 5.4 The handler

- **`protected abstract suspend fun handle(context: CommandContext)`** is the one member a subclass writes. The context
  is a parameter, so inside the function `this` is the command, and its options and collaborators need no label.
- **Nothing calls it too early.** A constructor cannot call a `suspend` function. What the class stores while it is
  constructed is the function `{ handle(this) }`, and its own declaration is the only thing that holds it.
- **One instance handles every invocation,** and several can run at once. What belongs to one invocation stays in its
  context and in local variables. The language cannot forbid a `var` in a subclass, so the KDoc states the rule.
- **What the handler throws passes through,** cancellation included.
- **A base can make `handle` final** and give its subclasses steps of its own.

### 5.5 The command made from one function

```kotlin
public class FunctionCommand(
    name: String,
    description: String,
    vararg options: OptionKey<*>,
    handler: suspend CommandContext.() -> Unit,
) : Command
```

- **The handler** is a lambda behind the parentheses, or a reference given by name: `handler = ::show`. It fits a
  function that takes a `CommandContext` as its parameter or as its receiver.
- **The options** stand in the order they are given. The handler reads each by its key, so the key is held outside the
  command, as a property of the class that adds it or at the top level.
- **It runs in servers and in direct messages, and states no settings.** A command that needs either has the other
  classes and the builder ([§4](#4-non-goals)).
- **It is `final`,** so it is no part of the closed set and can gain a further constructor.

### 5.6 A command as a part, and the freeze

The root implements `CommandPart.declare` once for every class. Its receiver tells which of two things it does:

| The receiver | When | What `declare` does |
|---|---|---|
| a `ScopeRecord` | while the tree is built, which runs each mounted part on one | records the class's declaration there, and then closes the class's own seal |
| any other scope | in a builder's block, as `with(command) { declare() }` | mounts the command there, as `add(command)` does |

- **A class is read when the tree is built,** whichever way it was mounted. Until then it takes options, commands and
  settings, and after that none.
- **It records first and closes second.** A scope that takes nothing more refuses the command, and the command itself
  stays open.
- **One instance stands in as many places as it is added to,** of one tree or of several. Each place reads the same
  declaration and gets nodes of its own, with the path and the plugin of that place. All of them share the one handler.
  `Seal.close()` can be called again, so the second place closes a closed seal.
- **The tree holds nothing of a class but its handler,** and no node gives the instance out.
- **A definition that is refused closes the commands it read too.** It does not read what stands in a group at the third
  level or in a part nested too deep, so a command there stays open.
- **A class counts as one part** towards the bound of 16 nested parts
  ([#111's plan, §5.8](../111-command-definition/plan.md#58-the-freeze-and-its-rules)).
- **`ScopeRecord.record` is the one function this adds to landed code.** It refuses a write once the scope is closed, as
  `ScopeRecord.add` does.

### 5.7 The closed member set and its guard

| Member | Where | How a consumer meets it |
|---|---|---|
| `name`, `description` | `Command` | `public`, final; reads them |
| `declare` | `Command` | `public`, final; seldom calls it, since `add` mounts a command |
| `add`, `settings` | the three bases | `protected`, final; calls them |
| `handle` | the two leaf bases | `protected`, `abstract`; writes it |

- **The set is closed at `1.0.0`** and held from now on. A member added later can break a subclass that is already
  compiled, or change it silently ([§2.4](#24-what-a-subclass-and-an-added-member-do)). The KDoc of each base lists the
  names, which a subclass cannot give to members of its own.
- **What commands gain goes elsewhere:** a setting onto `NodeSettings` or `LeafSettings`, which a consumer implements
  only with an opt-in, and anything else into a top-level function or an extension. `internal` members can still be
  added, because their names are mangled.
- **`apiCheck` does not hold the set.** It compares the dump with the code, and `apiDump` writes an added member like
  any other line.
- **The guard is `OpenCommandClassesGatingTest`** ([§8.2](#82-gating-set)). It compares the dump's blocks of `Command`,
  of `CommandPart` and of every class below `Command` that is not final with a listing in the test, line by line. A
  member added, changed or removed fails it, and so does a new open class until its block is written there. A final
  class is left out, since nobody extends it.
- **An open command class of another module** has a test of the same kind there, over the dump of that module.

### 5.8 Both styles in step

`DefinitionStylesTest` has one test for each feature that both styles can state. A test writes the feature with the
builder and as a class, builds a tree of each, and compares what the nodes show: every public property, whether the
command runs in servers alone, and the same for the nodes below.

- **It finds the properties by their getters.** One that a later unit adds to a node joins the comparison without a
  change to the test.
- **A control test** shows that a difference in any one value is seen.
- **Handlers are compared by running them.** A leaf of each style reads its option and its context, and all give the
  same.
- **A unit that adds a feature** adds its test here, and to the control the case that differs in it.

### 5.9 The order of declarations

Kotlin sets the properties of a class from top to bottom, and the compiler refuses only a direct read of one that is
further down ([§2.4](#24-what-a-subclass-and-an-added-member-do)). detekt's `PropertyUsedBeforeDeclaration` reports the
others. detekt limits a rule by the path of a file and cannot tell a command from another class, so the rule is switched
on for every source of every module, tests and test fixtures included. A command is then checked wherever it is written,
those of the plugins (#11 to #15) included, and there is no list of folders to keep.

- **It reports** every read of a property above the line that declares it, by the code of the same class: in an `init`
  block, in another property, in a function or in a lambda. So a property is declared above everything that reads it,
  whether the early read would do harm or not.
- **It does not report** a reference such as `::city`. A property command takes one and reads it when the tree is built
  ([phase design §7.14](../architecture.md#714-commands-for-a-setting)), so it can stand above its property.
- **It needs type resolution,** which `detektMain`, `detektTest` and `detektTestFixtures` have; all three run in
  `check`. The plain `detekt` task leaves the rule out.
- **It finds one place in the repository,** `StoredText.kt:49`, which is put in order. Nothing is excluded.
- **It does not reach a consumer's build.** There the KDoc of the bases states the order.

### 5.10 The API reference

Dokka documents public declarations unless it is told otherwise. A base is used through `add`, `settings` and `handle`,
which are `protected`, so its page would show its constructor, `name`, `description` and `declare` alone.

- **The convention of `build-logic` tells Dokka to document protected declarations too,** in every module. So a base
  that a later unit adds in another module (#8, #10) shows its protected members with no step of its own. A protected
  declaration needs its KDoc, as a public one does.
- **It gives `bottools-core` 14 more pages:** eight for `add` and `settings` of the three bases and `handle` of the two
  leaves, and six for what is protected already: the constructors of `CommandNode`, `ArgumentError`, `OptionKey`,
  `BotToolsException` and `EventCatalogue`, and `EventCatalogue.event`.
- **It is written in Dokka's own block,** `dokka { }`. The `apiDocs { }` of the build framework has no setting for it,
  neither in `1.0.1`, which this build uses, nor in `1.2.0`, its newest release.
  [SpartanLaboratories/SpartanLabsBuildFramework#110](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/110)
  asks for one. The types of Dokka's block come with the marker artifact of its plugin, which joins the dependencies of
  `build-logic`.

### 5.11 Tiers and linkage

- **The five classes are Stable Core** and carry no marker of a tier
  ([phase design §15](../architecture.md#15-considerations), 1, 2 and 5).
- **The bases are plainly `abstract`,** with no opt-in to extend them. The closed member set removes the risk that one
  would warn of.
- **A subclass is compiled in another module,** and core calls its `handle`. `CommandClassesLinkageTest` writes such
  classes in `bottools-data-sqlite`, over the three bases and over one of its own whose `handle` is final, and builds a
  tree of them. None of their handlers runs there, because a leaf gives its handler to core alone. Core's component
  tests make the same call on classes of their own, which are compiled apart from the bases too. The first handler of
  another module runs with #122 ([§11](#11-interfaces-with-sibling-units)).
- **`internal` members and the root's constructor are not in the dump.**

### 5.12 Stages

A stage is done when its KDoc ([§7](#7-documentation-impact)) and its tests are written and its own check, in the second
table, passes. s1 comes first; s2 and s3 need it. s4 and s5 need no other stage. s6 describes them all, and s7 is last.

| id | name | brief | kind | steps |
|---|---|---|---|---|
| s1 | The command classes | A command can be written as a class, which is mounted, frozen and refused as any ready-made part is | work | root: Command and what the scope's record gains for it; bases: GroupCommand, LeafCommand and GuildLeafCommand; function: FunctionCommand; dump: the ABI dump written and reviewed; tests: the root, the bases, the function and the surface |
| s2 | Both styles in step | Each feature gives the same nodes whether it is written in a block or as a class, from this module or from another | work | table: each feature written both ways; smoke: a whole definition written as classes; linkage: classes of another module |
| s3 | The closed member set | A test holds the open classes to the members written in it | work | input: the ABI dump as an input of the tests; guard: the comparison with the dump |
| s4 | The order of declarations | A property read above its declaration fails the build in every module | work | order: the one place that breaks the rule; rule: the detekt configuration and its copy; tests: the configuration and a build that breaks the rule |
| s5 | The API reference | The API reference holds the protected members of a class that is made to be extended | work | convention: protected members in every module's reference; test: the page of one in an aggregate |
| s6 | Documents | The repository's documents describe the command classes | work | readme: README.md; changelog: CHANGELOG.md; contributing: CONTRIBUTING.md |
| s7 | Proof | The modules, the API reference and the build's own tests pass with the change | check | modules: check bottools-core and bottools-data-sqlite; detekt: every module; reference: the umbrella's jars and the aggregated reference; build: the tests of build-logic |

| Stage | Files | Test classes | Cases | Its own check |
|---|---|---|---|---|
| s1 | [§6.1](#61-commanddefinitioncommandkt) to [§6.5](#65-the-landed-files-of-commanddefinition), [§6.11](#611-the-abi-dump-and-the-version) | `CommandTest`, `LeafCommandTest`, `GroupCommandTest`, `FunctionCommandTest`; one case in `DefinitionSurfaceTest`, two in `CommandDefinitionNonFunctionalTest` | 24 | `./gradlew :bottools-core:apiDump` and a review of the dump, then `./gradlew :bottools-core:check` |
| s2 | none but its tests | `DefinitionStylesTest`, `CommandClassesLinkageTest`; one case in `CommandDefinitionGatingTest` | 12 | `./gradlew :bottools-core:check :bottools-data-sqlite:check` |
| s3 | [§6.7](#67-bottools-corebuildgradlekts) | `OpenCommandClassesGatingTest` | 1 | `./gradlew :bottools-core:check` |
| s4 | [§6.6](#66-storagestoredtextkt), [§6.8](#68-the-detekt-configuration-and-its-copy) | `DetektPropertyUsedBeforeDeclarationIntegrationTest`; one case in `RootScriptsAgreementGatingTest` | 6 | `./gradlew detektMain detektTest detektTestFixtures :bottools-core:check`, `./gradlew -p build-logic test`, and `./gradlew -p build-logic integrationTest --tests '*DetektPropertyUsedBeforeDeclarationIntegrationTest'` |
| s5 | [§6.9](#69-the-convention-of-build-logic) | one case in `DokkaAggregationEndToEndTest` | 1 | `./gradlew dokkaGeneratePublicationHtml`, and `./gradlew -p build-logic e2eTest --tests '*DokkaAggregationEndToEndTest'` |
| s6 | [§6.10](#610-readme-changelog-and-contributing) | none | — | a reading of the three documents |
| s7 | none | the runs of [§8.7](#87-what-to-run-r-1025) | — | those runs |

### 5.13 Logging

Nothing here logs, and no event name is added.

### 5.14 Error handling, signature by signature

A class returns no `Result`. An expected failure, a faulty definition, is in the `Result` of `build()`, as it is for a
block. A mistake in the code throws: a write to a command that a built tree holds.

**Threads.** One thread at a time writes a command. Trees built from several threads can hold one instance, as long as
nothing writes to it any more: closing a seal is atomic. A late write is refused from any thread. Both have a test
([§8.4](#84-integration-and-nonfunctional-sets)).

| Signature | On failure | Expected failures | Programmer errors |
|---|---|---|---|
| the constructors of `GroupCommand`, `LeafCommand`, `GuildLeafCommand` and `Command` (internal) | cannot fail | — | a name or a text that Discord refuses, not checked until [#113](https://github.com/SpartanLaboratories/KotlinBottools/issues/113) |
| `FunctionCommand(name, description, options, handler)` | cannot fail; an option given twice is a violation when the tree is built | — | — |
| `name`, `description` | cannot fail | — | — |
| `GroupCommand.add(parts)`, `add(option)` of the leaves | cannot fail for a fault of the definition | — | after the freeze: `IllegalStateException` |
| `settings` | reading it cannot fail; the functions on it are those of a block | — | such a function after the freeze: `IllegalStateException` |
| `handle(context)` | what the subclass writes; what it throws passes through | the subclass's own | — |
| `CommandScope.declare()` of `Command` | mounts or records the command | — | a scope whose definition has been built: `IllegalStateException` |
| `ScopeRecord.record(node)` (internal) | throws | — | a closed scope: `IllegalStateException` |

No `Result` is unwrapped in this unit's main code.

---

## 6. File-by-file changes

Main paths are under `bottools-core/src/main/kotlin/com/spartanlabs/bottools/`, and test paths under
`bottools-core/src/test/kotlin/com/spartanlabs/testing/`, unless they name a module or a folder of the root. The tests
are specified in [§8](#8-the-tests).

| File | Change | Stage |
|---|---|---|
| `command/definition/Command.kt` | new | s1 |
| `command/definition/GroupCommand.kt` | new | s1 |
| `command/definition/LeafCommand.kt` | new, with both leaf classes | s1 |
| `command/definition/FunctionCommand.kt` | new | s1 |
| `command/definition/Declarations.kt` | one function on `ScopeRecord`; the KDoc of two classes | s1 |
| `command/definition/CommandPart.kt`, `command/definition/CommandScope.kt` | KDoc alone | s1 |
| `bottools-core/api/bottools-core.api` | regenerated | s1 |
| `component/bottools/command/definition/CommandTest.kt` | new | s1 |
| `component/bottools/command/definition/LeafCommandTest.kt` | new | s1 |
| `component/bottools/command/definition/GroupCommandTest.kt` | new | s1 |
| `component/bottools/command/definition/FunctionCommandTest.kt` | new | s1 |
| `component/bottools/command/definition/DefinitionSurfaceTest.kt` | one case more | s1 |
| `nonfunctional/bottools/command/definition/CommandDefinitionNonFunctionalTest.kt` | two cases more | s1 |
| `component/bottools/command/definition/DefinitionStylesTest.kt` | new | s2 |
| `gating/bottools/command/definition/CommandDefinitionGatingTest.kt` | one case more | s2 |
| `bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/CommandClassesLinkageTest.kt` | new | s2 |
| `bottools-core/build.gradle.kts` | the dump is an input of the tests | s3 |
| `gating/bottools/command/definition/OpenCommandClassesGatingTest.kt` | new | s3 |
| `storage/StoredText.kt` | one private property moves up | s4 |
| `config/detekt/detekt.yml` | the rule is switched on | s4 |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/support/bottools/buildlogic/SampleProject.kt` | the copy of that file | s4 |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt` | one case more | s4 |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektPropertyUsedBeforeDeclarationIntegrationTest.kt` | new | s4 |
| `build-logic/build.gradle.kts`, `build-logic/src/main/kotlin/bottools.published-library.gradle.kts` | protected members in the API reference | s5 |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/bottools/buildlogic/DokkaAggregationEndToEndTest.kt` | one case more, and its sample class | s5 |
| `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md` | as [§6.10](#610-readme-changelog-and-contributing) | s6 |

No module gains a dependency. The listings leave KDoc out, which [§7](#7-documentation-impact) specifies. Their line
comments go into the files, and source files carry the repository's `//region` import layout.

### 6.1 `command/definition/Command.kt`

```kotlin
public abstract class Command internal constructor(
    public val name: String,
    public val description: String,
) : CommandPart {

    internal val seal: Seal = Seal()

    internal abstract val declaration: NodeDeclaration

    final override fun CommandScope.declare() {
        // The freeze runs a part on a bare record. Any other scope mounts the command, for the freeze to read later.
        if (this is ScopeRecord) {
            record(declaration)
            seal.close()
        } else {
            add(this@Command)
        }
    }
}
```

### 6.2 `command/definition/GroupCommand.kt`

The comment and the annotation stand between the KDoc and the class.

```kotlin
// Abstract with no abstract member: a group that adds no command is a fault of the definition.
@Suppress("AbstractClassCanBeConcreteClass")
public abstract class GroupCommand(name: String, description: String) : Command(name, description) {

    private val group = GroupDeclaration(name, description, seal)

    internal final override val declaration: NodeDeclaration get() = group

    protected val settings: NodeSettings get() = group.settings

    protected fun add(vararg parts: CommandPart) {
        group.add(*parts)
    }
}
```

### 6.3 `command/definition/LeafCommand.kt`

```kotlin
public abstract class LeafCommand(name: String, description: String) : Command(name, description) {

    private val leaf = LeafDeclaration<CommandContext>(name, description, seal, LeafFunction::AnyPlace)

    init {
        leaf.handler { handle(this) }
    }

    internal final override val declaration: NodeDeclaration get() = leaf

    protected val settings: LeafSettings get() = leaf.settings

    protected fun <O : OptionKey<*>> add(option: O): O = leaf.add(option)

    protected abstract suspend fun handle(context: CommandContext)
}
```

`GuildLeafCommand` follows in the same file. It is the same but for its name, for
`LeafDeclaration<GuildCommandContext>(name, description, seal, LeafFunction::ServerOnly)` and for
`handle(context: GuildCommandContext)`.

### 6.4 `command/definition/FunctionCommand.kt`

```kotlin
public class FunctionCommand(
    name: String,
    description: String,
    vararg options: OptionKey<*>,
    handler: suspend CommandContext.() -> Unit,
) : Command(name, description) {

    private val leaf = LeafDeclaration<CommandContext>(name, description, seal, LeafFunction::AnyPlace)

    init {
        options.forEach { leaf.add(it) }
        leaf.handler(handler)
    }

    internal override val declaration: NodeDeclaration get() = leaf
}
```

### 6.5 The landed files of `command.definition`

**`Declarations.kt`:** `ScopeRecord` gains one function, after `add` (line 60). The KDoc of `GroupDeclaration` (line 69)
and of `LeafDeclaration` (line 93) changes as [§7](#7-documentation-impact) says.

```kotlin
fun record(node: NodeDeclaration) {
    seal.checkOpen()
    declared += node
}
```

**`CommandPart.kt`** and **`CommandScope.kt`** change in their KDoc alone ([§7](#7-documentation-impact)).

### 6.6 `storage/StoredText.kt`

The private `SURROGATES` with its comment (lines 67 and 68) moves up, to stand after `ORDER` (lines 26 and 27). Nothing
else changes.

### 6.7 `bottools-core/build.gradle.kts`

The comment on the `Test` tasks (lines 32 and 33) and their block become the following. New are the comment's words, the
input `apiDump` and the order after the task of that name.

```kotlin
// What three tests meet outside the module's classes: the operator's table of logging events, which is in the root
// project's docs/, the module's own ABI dump, and a variable of the process's own environment.
tasks.withType<Test>().configureEach {
    val root = isolated.rootProject.projectDirectory
    systemProperty("bottools.root.dir", root.asFile.path)
    inputs.file(root.file("docs/logging-events.md"))
        .withPropertyName("loggingEventsTable")
        .withPathSensitivity(PathSensitivity.RELATIVE)
    inputs.file(layout.projectDirectory.file("api/bottools-core.api"))
        .withPropertyName("apiDump")
        .withPathSensitivity(PathSensitivity.RELATIVE)
    // A build that also writes the dump writes it first.
    mustRunAfter("apiDump")
    environment("BOTTOOLS_TEST_TOKEN", "process.token")
}
```

Without the input, a test run stays up to date after the dump has changed. Without the order, Gradle fails a build that
runs `apiDump` and the tests together, because one task reads what another writes.

### 6.8 The detekt configuration and its copy

In `config/detekt/detekt.yml`:

- line 2: "Two more rules are switched on" becomes "Three more rules are switched on";
- after the comment's point on `ForbiddenImport`, a third point:

  ```yaml
  # - PropertyUsedBeforeDeclaration needs type resolution too. Kotlin sets the properties of a class from top to bottom,
  #   so one that is read above its declaration has no value yet.
  ```

- under `potential-bugs:`, before `UnsafeCallOnNullableType`:

  ```yaml
    PropertyUsedBeforeDeclaration:
      active: true
  ```

`DETEKT_CONFIG` in `SampleProject.kt` takes the same three edits, at the indentation of its raw string.

### 6.9 The convention of `build-logic`

**`build-logic/build.gradle.kts`,** in `dependencies`: the comment names both plugins, and the marker of Dokka comes
before that of the Maven publish plugin.

```kotlin
// Marker artifacts, so that the convention can apply the framework's plugins by id with no version. The Dokka and
// the Maven publish plugin's give the convention the types of its `dokka` and `mavenPublishing` blocks.
implementation(marker(spartan.plugins.build.jvm.library))
implementation(marker(spartan.plugins.build.publishing))
implementation(marker(spartan.plugins.dokka))
implementation(marker(spartan.plugins.vanniktech.maven.publish))
```

**`build-logic/src/main/kotlin/bottools.published-library.gradle.kts`:** the import
`org.jetbrains.dokka.gradle.engine.parameters.VisibilityModifier`, last in its region, and a region after
`//region publication`:

```kotlin
//region API reference
// A class made to be extended is used through its protected members, so the reference holds them too.
dokka {
    dokkaSourceSets.configureEach { documentedVisibilities(VisibilityModifier.Public, VisibilityModifier.Protected) }
}
//endregion
```

### 6.10 README, CHANGELOG and CONTRIBUTING

The README needs this update, because what `bottools-core` holds grows. Its table of artifacts (`README.md:12`),
`docs/logging-events.md`, `docs/dokka` and `website/` need no change.

**`README.md`,** lines 36 to 38: in the sentence on `com.spartanlabs.bottools.command.definition`, the words "declared
as groups and leaves or mounted as ready-made `CommandPart`s" become "declared as groups and leaves, written as classes
over `GroupCommand`, `LeafCommand` and `GuildLeafCommand`, made from one function with `FunctionCommand`, or mounted as
ready-made `CommandPart`s". The paragraph is wrapped anew, at its own width.

**`CHANGELOG.md`,** `[Unreleased]` → `### Added`, after the bullet on command definitions (which ends at line 142):

```markdown
- Commands written as classes in `bottools-core`, the second style of the command definitions. A subclass of
  `GroupCommand`, `LeafCommand` or `GuildLeafCommand`, which runs in servers alone, states its settings and adds its
  commands or its options while it is constructed, and a leaf overrides its one handler. `FunctionCommand` is a command
  made from one function. Each is a `CommandPart`, so a plugin's block or another group takes it with `add`, any number
  of times, and a tree is the same in either style. All of it is Stable Core and extended without an opt-in, and the
  members of the open classes are closed: later releases add none. detekt's `PropertyUsedBeforeDeclaration` is on for
  every module, and the API reference holds the protected members of a class too.
```

**`CONTRIBUTING.md`:**

- In the bullet on `config/detekt/detekt.yml` (line 34), "the call ban, the import ban and eleven loosened rules."
  becomes the following:

  ```markdown
  the call ban, the import ban, the rule on the order of declarations and eleven loosened rules.
  `PropertyUsedBeforeDeclaration` fails the build on a property that is read above its declaration, in any source:
  Kotlin sets the properties of a class from top to bottom, so declare a property above everything that reads it.
  ```

- After that bullet, two more:

  ```markdown
  - An open command class gains no member: `Command`, `GroupCommand`, `LeafCommand`, `GuildLeafCommand` and any later
    base on them. A member added to one can break a subclass that a consumer has already compiled.
    `OpenCommandClassesGatingTest` holds each class's block of the ABI dump and fails on any other line. What commands
    gain goes onto `NodeSettings` or `LeafSettings`, or into a top-level function or an extension. A new open class adds
    its block there; one of another module has such a test of its own.
  - A feature that both the builder and a command class can state has its test in `DefinitionStylesTest`, which writes it
    in both styles.
  ```

- In the row of `bottools-core` (line 50), "the ready-made parts, the freeze and the tree" becomes "the ready-made
  parts, the command classes, the freeze and the tree".
- In the paragraph on the convention (lines 59 to 62), "the footer of the API reference" becomes "the footer of the API
  reference and the protected members it holds".

### 6.11 The ABI dump and the version

`bottools-core/api/bottools-core.api` grows from 1099 to 1129 lines, 30 more, and no line of it changes. The new blocks
stand in the dump's own order: `Command` before `CommandDefinitionFailure`; `FunctionCommand` and `GroupCommand` between
`ContributionScope` and `GroupScope`; `GuildLeafCommand` and `LeafCommand` between `GroupScope` and `LeafScope`.

```
public abstract class com/spartanlabs/bottools/command/definition/Command : com/spartanlabs/bottools/command/definition/CommandPart {
	public final fun declare (Lcom/spartanlabs/bottools/command/definition/CommandScope;)V
	public final fun getDescription ()Ljava/lang/String;
	public final fun getName ()Ljava/lang/String;
}

public final class com/spartanlabs/bottools/command/definition/FunctionCommand : com/spartanlabs/bottools/command/definition/Command {
	public fun <init> (Ljava/lang/String;Ljava/lang/String;[Lcom/spartanlabs/bottools/command/option/OptionKey;Lkotlin/jvm/functions/Function2;)V
}

public abstract class com/spartanlabs/bottools/command/definition/GroupCommand : com/spartanlabs/bottools/command/definition/Command {
	public fun <init> (Ljava/lang/String;Ljava/lang/String;)V
	protected final fun add ([Lcom/spartanlabs/bottools/command/definition/CommandPart;)V
	protected final fun getSettings ()Lcom/spartanlabs/bottools/command/definition/NodeSettings;
}

public abstract class com/spartanlabs/bottools/command/definition/GuildLeafCommand : com/spartanlabs/bottools/command/definition/Command {
	public fun <init> (Ljava/lang/String;Ljava/lang/String;)V
	protected final fun add (Lcom/spartanlabs/bottools/command/option/OptionKey;)Lcom/spartanlabs/bottools/command/option/OptionKey;
	protected final fun getSettings ()Lcom/spartanlabs/bottools/command/definition/LeafSettings;
	protected abstract fun handle (Lcom/spartanlabs/bottools/command/context/GuildCommandContext;Lkotlin/coroutines/Continuation;)Ljava/lang/Object;
}

public abstract class com/spartanlabs/bottools/command/definition/LeafCommand : com/spartanlabs/bottools/command/definition/Command {
	public fun <init> (Ljava/lang/String;Ljava/lang/String;)V
	protected final fun add (Lcom/spartanlabs/bottools/command/option/OptionKey;)Lcom/spartanlabs/bottools/command/option/OptionKey;
	protected final fun getSettings ()Lcom/spartanlabs/bottools/command/definition/LeafSettings;
	protected abstract fun handle (Lcom/spartanlabs/bottools/command/context/CommandContext;Lkotlin/coroutines/Continuation;)Ljava/lang/Object;
}
```

`bottools-data-sqlite`'s dump stays empty, and so do those of the other modules. The version stays `1.0.0-SNAPSHOT`
(`gradle.properties:3`), and nothing is published.

---

## 7. Documentation impact

**Level 1.** KDoc on every new declaration that is not private and inherits none, with `@param`, `@return` and `@throws`
where they apply, and the line comments of the listings. KDoc says what a declaration guarantees in this release and
never how, and names no issue and nothing that does not exist. Dokka fails the build on an undocumented public or
protected declaration.

| Declaration | What its KDoc states |
|---|---|
| `Command` | a command or a group written as a class; the root of the other four, and only the library's own classes extend it directly; it is a `CommandPart`, so `CommandScope.add` mounts it and a `GroupCommand` takes it; one instance can be mounted any number of times, and each place gets a command of its own, which belongs to the plugin that mounts it there; once a tree that holds it has been built, it takes nothing more; `@property name` (the last word of the command's path) and `description` |
| `Command.declare` | mounts the command in a scope, as `CommandScope.add` does; `@receiver`; `@throws IllegalStateException` if the definition of that scope has been built |
| `Command.seal`, `Command.declaration` (internal) | refuses each write to the command once it is closed; what the class states, as a builder's block would have recorded it |
| `GroupCommand` | a group of commands written as a class; a subclass states its settings and adds its commands while it is constructed; a sample group that states its visibility and adds two commands in its `init`; the paragraphs P2 and P3 below; `@param name`, `@param description` |
| `GroupCommand.settings`, `add` | where the group states its help, its visibility and its access; adds commands to the group, in order: other commands written as classes, and any ready-made part, each of which can also be added elsewhere; `@throws IllegalStateException` if a tree that holds the group has been built |
| `LeafCommand` | a command with a handler, written as a class; it runs in servers and in direct messages; a subclass states its settings and its options while it is constructed, and overrides `handle`; a sample leaf with one option, a setting and a collaborator; P1, P2 and P3; `@param name`, `@param description` |
| `GuildLeafCommand` | a command that runs in servers alone, written as a class; it has what a `LeafCommand` has, and its handler gets the server; a sample that reads `context.location.guild`; the rest as `LeafCommand` |
| `settings`, `add` of both leaves | where the command states its help, its visibility, its access and its acknowledgement; declares an option of the command, and the options stand in the order they are declared in; one key can serve several commands; `@return` the option itself, for `handle` to read its value by; `@throws IllegalStateException` if a tree that holds the command has been built |
| `handle` of both leaves | what the command does; it runs for each invocation, with the invocation's own context; `@param context` |
| `FunctionCommand` | a command made from one function; it runs in servers and in direct messages; a sample group class that adds one made from a member of its own, whose option is a property of the group; a command with settings of its own is a `LeafCommand` or a `CommandScope.leaf`; `@param` for each argument, `handler` being a lambda or a reference to a function that takes a `CommandContext` |
| `ScopeRecord.record` (internal) | records a command that holds its own declaration: one written as a class; `@param node`; `@throws IllegalStateException` if the seal is closed |

The bases share three paragraphs, word for word:

- **P1,** on the two leaves: "One instance handles every invocation, and several can run at once. So what belongs to one
  invocation stays in its context and in local variables, and never in a property."
- **P2,** on all three: "Kotlin sets the properties of a class from top to bottom, so a property is declared above
  everything that reads it. Read earlier, it has no value yet. That is also so for an open property that a base reads in
  its `init` and a subclass overrides."
- **P3,** on all three: "The members [name], [description], [settings], [add], [handle] and [declare] are all it has,
  and later releases add none. A subclass gives its own members other names." For `GroupCommand`, without `[handle]`.

KDoc that changes in landed files:

| Declaration | New text |
|---|---|
| `CommandPart`, after "a handler reads its own from its context.", as a paragraph of its own | "Every command written as a class is a part too: see [Command]." |
| `CommandScope.add` | "Mounts ready-made parts, and commands written as classes, in order. The commands of a part stand where it is mounted. A part can be mounted any number of times, here and elsewhere." |
| `GroupDeclaration` (internal) | "A group as it was declared. It is the scope its block writes to, and it holds what a [GroupCommand] states." |
| `LeafDeclaration` (internal) | "A command with a handler as it was declared. It is the scope its block writes to, and it holds what a command written as a class states." |

**Level 2.** The API reference gains the pages of the five classes, and the protected members of every module
([§5.10](#510-the-api-reference)). `failOnWarning` applies, so every link in a KDoc resolves.

**Level 3.** `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` ([§6.10](#610-readme-changelog-and-contributing)); this
plan; and one dated note, written with the as-built record, where `<day>` is the day it is written. It stands in the
[consequences of #111, §5](../111-command-definition/consequences.md#5-known-gaps), under the point of "The phase
design's assumptions" that ends "A group written as a class waits for #112, and the interface itself for #8.":

```markdown
  > **Dated note, <day>.** It holds for a group written as a class too, over the classes of `command-classes` (#112)
  > ([its plan, §5.2](../112-command-classes/plan.md#52-the-root-and-the-three-bases)). The interface itself waits for
  > #8.
```

**Level 4.** The boards are generated; none is edited by hand.

---

## 8. The tests

- JUnit 5 through `kotlin.test`, and in `build-logic` JUnit 5 as its other tests use it. **No test uses a mock.**
- Each class has a KDoc of the repository's form, "Component tests - …"; inside it, line comments only. Imports follow
  the repository's region layout.
- A case that runs a handler uses `runTest`.

In the tables, `d` is a description that does not matter, and an option written as `stringOption("a")` has it too.

### 8.1 Shared support

No support file is added. The tests use `treeOf`, `faultsOf`, `leafAt`, `plainLeaf`, `APP` and `MUSIC` of
`support/bottools/command/definition/Definitions.kt`, `invokedWith` and `HERE` of
`support/bottools/command/context/TypedInvocation.kt`, and `INVOKER` of
`support/bottools/command/option/BoundOptions.kt`.

### 8.2 Gating set

**`gating/bottools/command/definition/OpenCommandClassesGatingTest.kt`** (1 case, s3). KDoc: "Gating tests - the member
set of the open command classes is closed: the ABI dump holds the members written here and no other. A member added to
one of these classes can break a subclass that a consumer has already compiled, and the check of the dump takes it like
any other addition."

The one case is `the open command classes have the members written here and no other`:

```kotlin
class OpenCommandClassesGatingTest {

    // The build's test task sets bottools.root.dir to the root of the repository, where the dump is read.
    private val root = Path.of(checkNotNull(System.getProperty(ROOT_PROPERTY)) { "$ROOT_PROPERTY is not set" })
    private val dump = blocksOf(Files.readString(root.resolve("bottools-core/api/bottools-core.api")))

    @Test
    fun `the open command classes have the members written here and no other`() {
        val open = openFrom("$PACKAGE/Command") + "$PACKAGE/CommandPart"

        assertEquals(
            blocksOf(MEMBERS).joinToString("\n\n") { it.text },
            dump.filter { it.name in open }.joinToString("\n\n") { it.text },
            "An open command class gains no member. A setting goes onto NodeSettings or LeafSettings, anything else " +
                "becomes a top-level function or an extension, and only the block of a new open class is added here.",
        )
    }

    // The class [name] and every class below it that a consumer can extend.
    private fun openFrom(name: String): Set<String> =
        dump.filter { it.isOpen && name in it.supertypes }.flatMap { openFrom(it.name) }.toSet() + name

    // Its lines are trimmed, so a block is copied here from the dump whatever its indentation.
    private fun blocksOf(text: String): List<Block> =
        text.lines().joinToString("\n") { it.trim() }.trim().split("\n\n").map(::Block)

    // One class of the dump: the line that declares it, a line for each member, and a closing brace.
    private class Block(val text: String) {

        private val declaration = text.lineSequence().first()

        val name = declaration.substringAfter(" class ").substringBefore(' ')
        val supertypes = declaration.substringAfter(" : ", "").removeSuffix(" {").split(", ")
        val isOpen = " final class " !in declaration
    }
}
```

Its private companion holds `ROOT_PROPERTY`, `bottools.root.dir`; `PACKAGE`,
`com/spartanlabs/bottools/command/definition`; and `MEMBERS`, a raw string with five blocks in the dump's order:
`Command`, `CommandPart`, `GroupCommand`, `GuildLeafCommand` and `LeafCommand`. Four are those of
[§6.11](#611-the-abi-dump-and-the-version), and that of `CommandPart` is copied from the dump.

**`gating/bottools/command/definition/CommandDefinitionGatingTest.kt`** gains one case (s2), and the first words of its
KDoc become "Gating tests - the smoke cases of the command definitions: a whole definition, written in blocks or as
classes, freezes to its commands, …".

| Case | Does | Asserts |
|---|---|---|
| `a definition written as classes freezes to its paths, and a handler reads its option` | an anonymous `GroupCommand` `movie` adds an anonymous `LeafCommand` `search`, with `stringOption("title")`, an anonymous `GuildLeafCommand` `announce` and a `FunctionCommand` `credits`; runs `search` with the title `Alien` | the keys of `nodes` are `movie`, `movie search`, `movie announce`, `movie credits`, in that order; of the three leaves `announce` alone is server-only; the handler read `Alien` |

### 8.3 Component set

Five new classes and one case more, 32 cases, in `component/bottools/command/definition/`.

#### `CommandTest` (8 cases, s1)

KDoc: "Component tests - [Command]: where one instance can stand, how it mounts itself, and what it refuses once a tree
holds it." Its fixtures are the private classes `LateLeaf`, `LateGuildLeaf` and `LateGroup`, one over each base, with
functions that call `add` and `settings.help` after the constructor has run.

| Case | Does | Asserts |
|---|---|---|
| `one instance under two groups has its own leaf at each, and one handler` | adds one `FunctionCommand` `echo`, whose handler keeps its `path`, to the groups `a` and `b`; runs both leaves | the two leaves are not the same node; the handler kept `a echo` and `b echo` |
| `one instance in two trees, and from two plugins, is the same command in each` | one group `music` with `play`: `APP` adds it in its group `a` and `MUSIC` at the top; then a second tree with it at the top | `a music play` belongs to `APP` and `music play` to `MUSIC`; `music play` is in the second tree too |
| `declare mounts it in place, in a block and in a part` | calls `with(echo) { declare() }` in a block, between other commands, and in a `CommandPart` | the paths `a`, `echo`, `b`, `b echo`, `b c`, in that order |
| `a scope that takes nothing more refuses it, and leaves it open` | keeps the scope of a block and that of a part, and builds the tree; calls `declare` on each; then adds an option to the command and builds a tree with it | each call throws `IllegalStateException`; the option is in the second tree |
| `a leaf takes options and settings until a tree holds it, and none after` | mounts a leaf; adds an option and states its help; builds; then tries both again | the first option and help are in the tree; each later call throws `IllegalStateException` |
| `a server-only leaf takes options and settings until a tree holds it, and none after` | the same with a `GuildLeafCommand` | the same |
| `a group takes commands and settings until a tree holds it, and none after` | the same with a group and a command | the same |
| `a refused definition closes its commands too` | adds one leaf twice in one scope, which is refused; then adds an option to it | `IllegalStateException` |

#### `LeafCommandTest` (6 cases, s1)

KDoc: "Component tests - [LeafCommand]: the options a subclass adds while it is constructed, and one instance that
handles several invocations."

| Case | Does | Asserts |
|---|---|---|
| `options stand in the order they are added, a base's before its subclass's` | an abstract base adds `first` in its `init`; its subclass adds `second` in a property, `third` in an `init` and `fourth` in a property | `first`, `second`, `third`, `fourth` |
| `add returns its argument` | a leaf keeps what `add` returned | the same key |
| `a faulty option throws nothing while the class is constructed, and is a violation of the command` | an `init` adds two options named `text` | the class is constructed; one violation, of the path `a`: "The option text is declared more than once" |
| `one instance reads the options of each invocation` | runs one leaf with `one` and then with `two` | the handler read `one`, then `two` |
| `what the handler throws passes through` | a handler throws `error("boom")` | an `IllegalStateException` with that message |
| `a cancellation passes through the handler` | a handler throws a `CancellationException` | the same exception comes out |

#### `GroupCommandTest` (5 cases, s1)

KDoc: "Component tests - [GroupCommand]: the commands a subclass adds while it is constructed, and which function a
handler inside it calls."

| Case | Does | Asserts |
|---|---|---|
| `commands stand in the order they are added, a base's before its subclass's` | an open group adds `show` and `set`; a subclass adds `clear`; an anonymous one adds `reset` | `show`, `set`; then `show`, `set`, `clear`; and `show`, `set`, `reset` |
| `a group that adds nothing is refused as an empty group is` | builds a tree with one | one violation, of the path `a` and `APP`: "The group holds no command" |
| `a group added to itself stops at the third level` | its `init` calls `add(this)` | one violation, of the path `a a a`: "The group is at the third level, where only a leaf can stand" |
| `a command read above its own property fails while the group is constructed` | an `init` calls a function that adds a command from a property declared below. The class suppresses `PropertyUsedBeforeDeclaration` | `NullPointerException` out of the constructor |
| `a handler inside calls the function its group delegates to, and not a top-level one of that name` | below | below |

The last case has a private interface with the function
`suspend fun <C : CommandContext, T> C.fetchAndShow(fetch: suspend C.() -> Result<T>, show: suspend C.(T) -> Unit)`, a
class that implements it and says `delegate: <path>`, and a private top-level function of the same name and parameters,
which says nothing.

- **The group class `delegating`** implements the interface by delegation and calls `fetchAndShow` in four places: in
  the handler of a part that a lambda makes in its `init`, in the lambda of a `FunctionCommand`, in a member of its own
  that a `FunctionCommand` refers to, and in a server-only leaf one group further down, where the step reads the server.
  They say `delegate: delegating part`, `… function`, `… reference` and `… deeper leaf`.
- **The control,** the group class `plain`, has no such function and makes the same call in a part, with a `show` that
  says `top level: <path>`. It says `top level: plain part`.

#### `FunctionCommandTest` (2 cases, s1)

KDoc: "Component tests - [FunctionCommand]: the kinds of function it can be made from, and a faulty list of options."

| Case | Does | Asserts |
|---|---|---|
| `it runs a lambda, a member, an extension and a top-level function` | four commands with one option; each function throws its own name with the option's value, the three named ones after a `yield()` | `lambda: x`, `member: x`, `extension: x`, `top-level: x` |
| `an option given twice is a violation of the definition` | a command with the option `text` given twice | one violation, of the path `a`: "The option text is declared more than once" |

#### `DefinitionSurfaceTest` (one case more, s1)

| Case | Does | Asserts |
|---|---|---|
| `a command class needs no opt-in to extend and carries no marker` | reads the class files of the five classes | none holds the gate, an opt-in or the builder's marker |

#### `DefinitionStylesTest` (10 cases, s2)

KDoc: "Component tests - the two styles of definition. Each test is one feature, written with the builder and as a
class, and the nodes of both show the same. A feature that both styles can state has its test here."

| Case | What it writes both ways |
|---|---|
| `a name and a description are the same in both styles` | a leaf with nothing else |
| `options stand in the same order in both styles` | a leaf with a required text and an optional whole number |
| `a leaf has the same settings in both styles` | a help, `PRIVATE`, `Access.Manager.locked()` and `Acknowledgement.Immediate` |
| `a server-only command has the same option and settings in both styles` | `guildLeaf` and a `GuildLeafCommand`, with one option and the settings above |
| `a command made from one function is the same as its block` | a leaf with two options, and a `FunctionCommand` with the same |
| `a handler does the same in both styles` | a block, a `LeafCommand` and a `FunctionCommand`, each of which keeps its invoker and the value of its option; all three keep the same |
| `the handler of a server-only command does the same in both styles` | a block and a `GuildLeafCommand`, each of which keeps its server and the value of its option |
| `a group has the same commands, groups and parts, in the same order, in both styles` | a leaf, a group with a leaf, and a part with two leaves |
| `the settings of a group, and what its commands take of them, are the same in both styles` | a help, `PRIVATE` and `Access.Manager.locked()` on a group with one plain leaf: the leaf shows the visibility and the access, and no help |
| `the comparison sees every value of a node` | the control: a plain leaf differs from one with another name, description, help, visibility, access, acknowledgement, option or place to run in, and a group differs from one with its commands in another order |

All but the control and the two that run handlers go through `assertSameNodes`:

```kotlin
private fun assertSameNodes(built: CommandScope.() -> Unit, written: CommandPart) =
    assertEquals(shownBy(built), shownBy { add(written) })

private fun shownBy(block: CommandScope.() -> Unit) = treeOf(block).commands.map { it.shown() }

private suspend fun CommandTree.runEach() =
    commands.forEach { leafAt("${it.path}").invokedWith("city" to "Rome") }

// What a node shows: each public property by the name of its getter, whether the command runs in servers alone, and
// the same for the nodes below.
private fun CommandNode.shown(): Map<String, Any?> {
    val getters = javaClass.methods.filter { it.name.startsWith("get") && '$' !in it.name && it.name != "getClass" }
    val shown = getters.associate { it.name to it.invoke(this) }
    return when (this) {
        is CommandNode.Group -> shown + ("getChildren" to children.map { it.shown() })
        is CommandNode.Leaf -> shown + ("isServerOnly" to isServerOnly)
    }
}
```

### 8.4 Integration and nonfunctional sets

**`bottools-data-sqlite/…/integration/bottools/linkage/CommandClassesLinkageTest.kt`** (1 case, s2). KDoc:
"Integration tests - the command classes link across modules: classes of this module extend the ones compiled in the
core module, a base of this module with a final handler among them, and need nothing internal to core. There is no
production class of this module under test."

| Case | Does | Asserts |
|---|---|---|
| `commands of this module freeze into a tree` | a group `movies` that states its help and adds a `LeafCommand` with an option, a `GuildLeafCommand`, a leaf over an abstract base of this module whose `handle` is final and calls two steps, and a `FunctionCommand` | the paths `movies search`, `movies announce`, `movies rating`, `movies credits`; the help; the option of `search` |

The case runs no handler ([§5.11](#511-tiers-and-linkage)).

**`nonfunctional/bottools/command/definition/CommandDefinitionNonFunctionalTest.kt`** gains two cases (s1), and its
KDoc becomes "Non-functional tests - what a command definition holds under threads: a built definition refuses a write
from any thread, and so does a command written as a class once a tree holds it; many threads started together read one
tree alike, and trees that they build together can hold one command; and of many that close one [Seal] together exactly
one finds it open. One thread at a time writes a definition, so no case has several write one builder or one command."

In both cases eight threads start together. The second compares trees by what their nodes state, since each tree has
nodes of its own.

| Case | Does | Asserts |
|---|---|---|
| `a write to a command that a tree holds is refused from every other thread` | builds a tree with a `GroupCommand`, a `LeafCommand` and a `GuildLeafCommand`; then each thread adds to each of the three and states its help | every call throws `IllegalStateException`; the tree shows what it showed before |
| `trees built by many threads can hold one command, and each has all of it` | a group `films` states a help, `PRIVATE` and `Access.Manager`, and adds a leaf `search` with an option and `Acknowledgement.Immediate`; in each of 100 rounds, each thread builds a tree of each of 1000 such groups | every tree holds both commands with all their values, those that `search` takes from its group among them |

### 8.5 The sets of `build-logic`

- **Gating:** `RootScriptsAgreementGatingTest` gains the case
  `the detekt configuration switches the rule on the order of declarations on, for every source` (s4), which compares
  the whole block of the rule with `    active: true`. The KDoc of the class names the rule beside the two source
  guards. Its case that compares `SampleProject`'s copy with the file stays as it is.
- **Integration:** `DetektPropertyUsedBeforeDeclarationIntegrationTest` (5 cases, s4), after the form of
  `DetektForbiddenMethodCallIntegrationTest`. It writes a sample library with detekt's debug output on and two classes.
  `ReadsBelow` calls, in its `init`, a function that reads a property declared further down; `ReadsAbove` has that
  property above. It runs `apiDump`, then `detekt`, then `check`, each in a build of its own. Its workspace is named
  `dpb`.

  | Case | Asserts |
  |---|---|
  | `every fixture compiles` | `:compileKotlin` succeeds |
  | `a property read above its declaration fails check at detektMain, naming the rule` | `:detektMain` fails, with a finding that names the rule and `ReadsBelow.kt` |
  | `the plain detekt task, which resolves no types, passes on the same project` | `:detekt` succeeds with no finding |
  | `a property declared above its reader is not reported` | no finding names `ReadsAbove.kt` |
  | `no detekt analysis meets compiler errors` | no output holds "compiler errors found during analysis" |

- **End-to-end:** in `DokkaAggregationEndToEndTest` the sample class `Greeter` becomes `public open`, and its `greet`
  calls a documented `protected open fun greeting(): String` (s5). The new case
  `the aggregate holds the page of a protected member` asserts that
  `build/dokka/html/bottools-core/sample.core/-greeter/greeting.html` is a file. The first point of the class's KDoc
  says so.

### 8.6 Sets this change does not use, and the count

- **Deterministic:** no function here has inputs of its own to go through.
- **End-to-end and user acceptance,** of the modules: nothing runs a tree yet.

`bottools-core` gains 36 cases and six test classes: 2 cases in the gating set, 32 in the component set and 2 in the
nonfunctional set. Its `test` task then runs 1020 tests in 146 classes: gating 82, component 719, deterministic 158,
integration 26, nonfunctional 35. It runs 1008 after s1, 1019 after s2 and 1020 after s3. `bottools-data-sqlite` gains
one case in one class, for 40 in three. `build-logic` gains seven cases, five of them in a new class, for 177 in 26.

### 8.7 What to run (R-1025)

| Run | Why |
|---|---|
| `./gradlew :bottools-core:check` | the new tests, `apiCheck`, detekt with type resolution, Dokka with its warnings as failures and the checks of what is published |
| `./gradlew :bottools-core:gatingTest :bottools-core:componentTest` | each new class has a result file under its set's `bottools-core/build/test-results/<task>/`, which catches a class in the wrong package |
| `./gradlew :bottools-data-sqlite:check` | the linkage test, and the module's others, which run over the changed core |
| `./gradlew detektMain detektTest detektTestFixtures` | the new rule over the sources of every module |
| `./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar dokkaGeneratePublicationHtml verifyDocsAggregate` | the new sources and declarations fold into the umbrella's jars, and the aggregated reference holds the protected members |
| `./gradlew -p build-logic test integrationTest e2eTest nonfunctionalTest` | the convention every nested build applies has changed, and so has the detekt configuration that the sample projects copy |

**Not run, and why.** The one test of `bottools-stats` checks a serializer and meets nothing of this change. The other
modules have no test.

**Not automated.**

- What the compiler refuses ([§2.3](#23-what-has-been-compiled)).
- What a member added to a base does to a compiled subclass ([§2.4](#24-what-a-subclass-and-an-added-member-do)). The
  guard keeps members from being added.
- The call of a handler whose class another module compiled ([§5.11](#511-tiers-and-linkage)). It waits for the harness
  of [#122](https://github.com/SpartanLaboratories/KotlinBottools/issues/122), which a test of another module can use.
- Overlapping invocations of one command, in each style, which are #122's too.
- How the API pages, the README and the other documents read.

---

## 9. Risks and edge cases

- **Fixed for good at the first release:** the five names, their constructors and the six members.
- **A `var` in a subclass is shared by every invocation.** The KDoc says so, and #122's test shows it with a control.
- **A call meant for an inner block can reach the class.** Inside a part that a class writes in its `init`, `settings`
  in a `leaf` or `group` block is the class's own. That compiles, and throws when the tree is built, because the class
  takes nothing more by then. `add` and `settings` in a handler compile too, and throw when the handler runs. None of
  them changes the class.
- **A Kotlin `object` as a command** is closed by the first tree that holds it. Later trees read the same declaration.
- **One instance twice in the same scope** is a name declared twice, which the freeze refuses.
- **The guard reads the dump and not the classes.** `apiCheck`, in the same `check`, holds the dump to the classes.
- **detekt is an alpha release.** A later one may report more or less with this rule. The nested build shows the case
  that matters.
- **Performance.** A class costs one declaration when it is constructed, and nothing after the freeze but one call more
  to reach its handler.
- **Compatibility.** Only additions; nothing is published, no other repository is affected, and no wire or stored format
  is touched.

---

## 10. Version control

- **Branch:** `feat/issue-112-command-classes`, cut from `main`. No commit sequence is proposed here.
- **Changes that land together as one coherent unit each:**
  - `feat(core)`: s1 to s3, the main files, the dump, the build script's input and the tests, with the documents of s6.
    This plan rides with it.
  - `build`: s4, `StoredText.kt`, the detekt configuration with its copy, and their tests.
  - `build`: s5, the convention with its dependency, and its test.
- **Not carried into this unit of change:** generated board files, which are never edited by hand:
  `docs/plans/board.js`, `docs/plans/board.json`, `docs/plans/index.html`, and every `dashboard.html`, `plan.js` and
  `plan.json`.
- **Trailers:** each commit message ends with the attribution trailer in force when it is made.

---

## 11. Interfaces with sibling units

**Consumed,** all landed, as built: from
[#111](https://github.com/SpartanLaboratories/KotlinBottools/issues/111) `command-definition` what
[§2.1](#21-baseline) lists, with both contexts, `CommandTree` and `commandTree`; from
[#110](https://github.com/SpartanLaboratories/KotlinBottools/issues/110) `command-options` the type `OptionKey`.

**Provided publicly,** in `com.spartanlabs.bottools.command.definition`: the five classes, with the signatures of
[§6.1](#61-commanddefinitioncommandkt) to [§6.4](#64-commanddefinitionfunctioncommandkt) and the members of
[§5.7](#57-the-closed-member-set-and-its-guard), and no other.

**Provided to the module alone:** `ScopeRecord.record(node: NodeDeclaration)`, and on `Command` its `internal`
constructor, `seal: Seal` and `declaration: NodeDeclaration`.

What each unit takes:

- **[#113](https://github.com/SpartanLaboratories/KotlinBottools/issues/113) `command-registration`** adds the
  comparison of the registration to `DefinitionStylesTest`. It reads a tree, which holds nothing of a class.
- **[#114](https://github.com/SpartanLaboratories/KotlinBottools/issues/114) to
  [#121](https://github.com/SpartanLaboratories/KotlinBottools/issues/121)** need no change of a class. What
  [#115](https://github.com/SpartanLaboratories/KotlinBottools/issues/115) `command-checks` adds to `NodeSettings` and
  `LeafSettings` a class has at once through `settings`. It adds the tests of its features to `DefinitionStylesTest`,
  and their cases to the control.
- **[#122](https://github.com/SpartanLaboratories/KotlinBottools/issues/122) `fake-context`** runs overlapping
  invocations of a command in each style, and moves the comparison of handlers onto its context. Its harness is the
  first that a test of another module can run a command with, so it also runs the leaves of `CommandClassesLinkageTest`,
  with core's test fixtures as a test dependency of `bottools-data-sqlite`.
- **[#123](https://github.com/SpartanLaboratories/KotlinBottools/issues/123) `command-help`** adds the comparison of the
  help page to `DefinitionStylesTest`.
- **[#124](https://github.com/SpartanLaboratories/KotlinBottools/issues/124) `setting-commands` and
  [#125](https://github.com/SpartanLaboratories/KotlinBottools/issues/125) `personal-setting-commands`:** open classes
  over `GroupCommand`. Each adds its commands in its `init` as a `CommandPart`, whose block runs when the tree is built,
  so the reference to a setting is read there. Each adds its block, with the members of its own, to the guard.
- **[#126](https://github.com/SpartanLaboratories/KotlinBottools/issues/126) `command-suggestions`** adds the test of an
  option with a source to `DefinitionStylesTest`.
- **[#127](https://github.com/SpartanLaboratories/KotlinBottools/issues/127) `context-menus`:** two more bases over
  `Command`, each with a `declaration` of its own kind of node, and a block of its own in the guard. A leaf's menu entry
  goes onto `LeafSettings`. The tests of all three join `DefinitionStylesTest`.
- **[#128](https://github.com/SpartanLaboratories/KotlinBottools/issues/128) to
  [#130](https://github.com/SpartanLaboratories/KotlinBottools/issues/130):** nothing. What #130 makes is a part, which
  a group class adds.
- **The HTTP call surface ([#8](https://github.com/SpartanLaboratories/KotlinBottools/issues/8)):** `OnlineCommand<T>`
  extends `LeafCommand` and makes `handle` final, as the base of `CommandClassesLinkageTest` does. A group class that
  takes `OnlineSupport` by delegation has its function in every handler written inside it. The guard of its class stands
  in `bottools-http`.
- **The stats framework ([#10](https://github.com/SpartanLaboratories/KotlinBottools/issues/10))** extends
  `GroupCommand` with `GameStatsCommand`, whose guard stands in `bottools-stats`. **The plugins (#11 to #15)** write
  their commands on the classes, and prove them before `1.0.0`.
- **The shared files.** `bottools-core/api/bottools-core.api`, `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` are
  changed by one unit after the other; this one follows #111.

---

## 12. Sequencing and follow-ups

The stages run in the order of [§5.12](#512-stages). `consequences.md` is written with this plan and brought up to date
once the change is built. The as-built record is written with the work, and with it the dated note of
[§7](#7-documentation-impact).

Left for later, beside what [§4](#4-non-goals) names with its owner:

- **The visibilities of the API reference as a setting of the build framework.** Its `apiDocs { }` could offer them, and
  the block of [§6.9](#69-the-convention-of-build-logic) would then go
  ([SpartanLaboratories/SpartanLabsBuildFramework#110](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/110)).
- **The close of the member sets** at `1.0.0`, with the entry that settles the tiers
  ([#16](https://github.com/SpartanLaboratories/KotlinBottools/issues/16);
  [phase design §15](../architecture.md#15-considerations), 5).
