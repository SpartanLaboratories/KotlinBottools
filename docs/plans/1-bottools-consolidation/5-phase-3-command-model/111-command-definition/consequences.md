# Command definitions: consequences

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#111](https://github.com/SpartanLaboratories/KotlinBottools/issues/111),
  *"Phase 3 · 2 — Command definitions: one description, the builder's scope, parts and the freeze"*, a sub-issue of
  [#5](https://github.com/SpartanLaboratories/KotlinBottools/issues/5).
- **What this document is:** what the change does to its surroundings and what it leaves behind:
  - the published artifacts;
  - the blast radius in this repository, on GitHub and in the documents;
  - adoption;
  - the sibling units and the neighbouring issues;
  - the known gaps, and the outcome of the plan's assumptions;
  - the follow-ups.

  It is written with the plan and brought up to date once the change is built.
- **Related:**
  - [`plan.md`](plan.md): the change, file by file;
  - [`final-implementation.md`](final-implementation.md): the change as built, and what it measured;
  - the phase design, [`../architecture.md`](../architecture.md#72-definitions), §7.2, unit `command-definition`
    ([§13.1](../architecture.md#131-the-units), row 2);
  - the consequences of the three landed units this change builds on:
    [`110-command-options`](../110-command-options/consequences.md),
    [`64-failure-foundations`](../../4-phase-2-core-foundation/64-failure-foundations/consequences.md) and
    [`66-ids-and-names`](../../4-phase-2-core-foundation/66-ids-and-names/consequences.md);
  - the phase's [`../consequences.md`](../consequences.md).

---

## 1. Published artifacts

None. Nothing is published and no version moves: the modules stay at `1.0.0-SNAPSHOT`.

- **`bottools-core`'s public API** gains four packages at the Stable Core tier, `com.spartanlabs.bottools.command` with
  its `access`, `context` and `definition`, and the marker `BotToolsDsl` in `annotation`. The ABI dump,
  `bottools-core/api/bottools-core.api`, grows from 886 to 1099 lines, and no line of it changes
  ([plan §6.29](plan.md#629-the-abi-dump-and-the-version)).
- **What the artifact asks of a consumer.** No new dependency, and no opt-in to write a definition or to read a tree.
  Implementing a scope, a node's settings or a context needs the opt-in of `ExperimentalForInheritanceBotToolsApi`
  ([plan §5.10](plan.md#510-tiers-and-linkage)). No JDA type joins the surface.
- **The other artifacts are unchanged,** except the umbrella's sources and javadoc jars, which gain the new files and
  declarations.
- **The names that are fixed for good** at the first release are in [plan §9](plan.md#9-risks-and-edge-cases).

---

## 2. Blast radius

### 2.1 This repository

- **`bottools-core`** ([plan §6](plan.md#6-file-by-file-changes)): 27 new main files, one in `annotation` and the others
  in the four new packages; the regenerated dump; 19 new test classes and two support files. No existing source or test
  changes.
- **What `:bottools-core:check` gains:** the cases of those classes, none of them heavy.
  [`final-implementation.md` §3](final-implementation.md#3-measurements) has the number of tests before and after, and
  what the new ones cost.
- **The build is unchanged:** no build file, catalog entry or detekt configuration moves, so `build-logic` and its tests
  are untouched.
- **No other module changes.** The root API reference gains the pages of the four packages and of the marker.
- **Documentation:** `README.md` (what `bottools-core` holds), `CHANGELOG.md` (`[Unreleased]`: one bullet under Added,
  and four words fewer in the one on the options) and `CONTRIBUTING.md` (the `bottools-core` row of the module table),
  as [plan §6.28](plan.md#628-readme-changelog-and-contributing) sets out.

### 2.2 GitHub

- **CI.** The jobs are the same. The build job's `./gradlew build` runs the new tests and the dump check, and the Dokka
  job renders the pages of the new packages.
- **The project site.** Its next deployment, on the merge to `main`, carries those pages in the aggregated reference.
- **What stops waiting.** `command-classes` (#112) and `command-access` (#114), which this unit alone blocks.
  `command-context` (#119) then waits for #114 alone.
- Nothing else on GitHub changes: no issue's text, workflow, label, setting or release.

### 2.3 Documents and boards

- **Three landed documents carry five dated notes of 2026-12-29:**
  - the phase design three: under [§7.2](../architecture.md#72-definitions) on the two settings types and on a violation
    of no command, and under [§7.3](../architecture.md#73-the-open-command-classes) on what `settings` is in a class;
  - the parent design one, under [§12](../../architecture.md#12-extension-and-stability), on the default visibility;
  - [#110's consequences](../110-command-options/consequences.md#5-known-gaps) one, on the faults of an option that are
    reported now.
- **The phase's own [`consequences.md`](../consequences.md)** links this document in its
  [§4](../consequences.md#4-sibling-units-and-neighbouring-issues).
- **The state boards** under `docs/dashboards/` are regenerated from the code when the work lands.
- **The work boards** of this issue and of the issues above it (#5, #1) record the change; they are generated.

---

## 3. Adoption

- **Replaced, under the unbuilt `legacy/`** ([plan §2.1](plan.md#21-baseline)): the child that enters itself in its
  parent (`SubCommand.kt:10`), the child made from one function (`MethodCommand.kt:5`), and the registry that silently
  replaces a command of the same name (`Bot.kt:186`). A parent declares its children now, a leaf takes one handler, and
  a repeated name is a violation. `FunctionCommand` comes with #112, and the registration at Discord with the bot
  runtime (#7). No file there changes; they leave with the folder in `ready-for-1-0-0`, an entry of
  [the roadmap of bottools and MagicBot](../../../94-bottools-and-magicbot/architecture.md#106-what-is-new).
- **In scope, with this change:** the kind of test that reads a gate from the class files, as `StoragePortsGateTest` does
  for the storage ports. The new gated types have theirs, as the phase design asks
  ([§9.4](../architecture.md#94-adoption-verdicts)): `CommandContextGateTest` for the contexts, and
  `DefinitionSurfaceTest` for the scopes and the settings.
- **No built module has a call site** that could take a definition today
  ([architecture §9.4](../architecture.md#94-adoption-verdicts)). The later units bring the first
  ([§4](#4-sibling-units-and-neighbouring-issues)).

---

## 4. Sibling units and neighbouring issues

What the change takes from other units, and what it provides to each of them, is in
[plan §11](plan.md#11-interfaces-with-sibling-units), signature by signature.

**The landed units this change builds on,** each used as it was built:

- **#110 `command-options`.** A leaf declares its options by their keys, a context reads a value by its key, and an
  absent value is an `ArgumentError.Missing`. The freeze reports what the command model's own rules forbid of an option,
  which no factory does.
- **#64 `failure-foundations`.** `CommandDefinitionFailure` extends its `BotToolsException`.
- **#66 `ids-and-names`.** A `PluginId` names each contribution, and a context gives a person, a server and a channel as
  their ids.

**The units of this phase** ([architecture §13.1](../architecture.md#131-the-units)), of which this one is the second to
land:

- **One writes the same description another way:** #112 `command-classes`, over this unit's records and with a seal of
  its own. A class's `settings` has the type that [plan §5.5](plan.md#55-the-scopes-and-a-nodes-settings) states.
- **They add rules to the freeze:** #113 `command-registration` Discord's, #115 `command-checks` the one on a plugin's
  id, #116 `typed-paths` those on aliases, #124 `setting-commands` the one on a reference that cannot be read, #126
  `command-suggestions` the one on choices beside a source, and #127 `context-menus`, #128 `component-routes` and #130
  `channel-reservation` their own. Each rule stands in `command.definition`
  ([plan §5.8](plan.md#58-the-freeze-and-its-rules)); #113 settles the place of Discord's.
- **They add members to the scopes and the settings:** #115 the checks and the cooldown, #116 the aliases of a
  contribution and #128 its routes, and #127 the two menus and a leaf's menu entry. A menu command has a handler and no
  description, so the type of its settings and its description are #127's to settle.
- **They read the tree:** #113 projects it, #116 resolves a path in it, #117 `typed-parser` binds a leaf's options, #120
  `command-dispatcher` calls a leaf's handler, and #123 `command-help` renders it. #120 keeps what the KDoc of
  `CommandContext` promises already: an invocation with a faulty argument never reaches a handler.
- **One decides over an access:** #114 `command-access`, which reads the level and the lock of the access that holds at a
  node, and adds public accessors of both if a consumer's grants need them.
- **They make a context:** #119 `command-context` over this unit's `BoundArguments`, with the replies, the stores and the
  access question, and #122 `fake-context`, whose context takes the place of the tests' `TypedInvocation`.
- **They bring the locale and JDA's event to the context.** The phase design puts both on it
  ([§7.8](../architecture.md#78-the-context-and-its-replies)), and the scope of no unit names them. The locale goes with
  #119. JDA's event, `native`, goes with #120, whose plain invocation carries it
  ([§13.2](../architecture.md#132-the-contracts-between-the-units)), and with #121 `jda-adapters`, which hands it over.
- **They bring ready-made parts:** #124, #125 `personal-setting-commands` and #130.
- **#118 and #129** take nothing from this change.
- **The dump.** Units that touch `bottools-core/api/bottools-core.api` land one after the other, and each regenerates the
  dump on top of the last: this one follows #110. The same order holds for `README.md`, `CHANGELOG.md` and
  `CONTRIBUTING.md`.

**Neighbouring issues** ([the phase's consequences, §4](../consequences.md#4-sibling-units-and-neighbouring-issues)):

- **The bot runtime (#7)** calls `contribute` for each plugin and for the application, starts with the tree, and reports
  a `CommandDefinitionFailure`: nothing here logs one.
- **The online command (#8).** Its function of two steps keeps the context type of the handler it is called in:
  `suspend fun <C : CommandContext, T> C.fetchAndShow(fetch: suspend C.() -> Result<T>, show: suspend C.(T) -> Unit)`.
  With steps on the plain `CommandContext`, a step in a server-only leaf cannot read the server, because the contexts
  carry the builder's marker ([plan §5.4](plan.md#54-what-a-handler-receives)).
- **The stats framework (#10) and the plugins (#11 to #15)** declare their commands in a contribution, as parts or, with
  #112, as classes.
- **Published test fixtures (#17).** Until they are published, an application tests a handler with a context of its own,
  and that context cannot make an `ArgumentError.Missing`, whose constructor is internal. This change adds nothing to
  core's test fixtures.
- **Per-server permissions (#131)** take the `CommandPath` that names a command or a group in a server's map, the `Access`
  that holds there, and `Access.Administrator.locked()` for their own commands. They wait for the access decision (#114)
  and the dispatcher (#120). Whether a definition can ask for another Discord permission is theirs to settle. `Access` is
  a final class with a private constructor, so a further kind of it breaks no consumer.
- **The `mapFailure` helper (#134)** gains no call site: nothing here turns one failure into another.
- **MagicBot** names itself with a `PluginId` for the commands that are its own.
- **#58** asks that imports be grouped as the organisation's Commenting page sets out; the new files group theirs that
  way.
- **#108,** on what git ignores under `docs/plans/.live/`, takes nothing from this change.
- **WebTools** is unchanged.

---

## 5. Known gaps

- **Nothing runs a definition yet.** A tree can be built and read, and no handler is called outside the tests until #120.
- **Discord's own rules are not checked.** A definition with a name, a text or a count that Discord refuses gives a tree
  until #113 reports it, and so does an option with an empty range or with two choices of one name. Names that differ in
  case alone are two names ([plan §5.8](plan.md#58-the-freeze-and-its-rules)).

  > **Dated note, 2026-12-31.** `command-registration` (#113) checks them
  > ([its plan, §5.4](../113-command-registration/plan.md#54-the-rules)). Of two names that differ in case alone, the
  > one in upper case is refused.

- **One failure does not always list everything that is wrong.** What stands in a group at the third level, or in a part
  that nests others too deep, is checked only once the depth is right
  ([plan §5.8](plan.md#58-the-freeze-and-its-rules)).
- **The default of a `textOption` is checked by nothing** ([plan §5.8](plan.md#58-the-freeze-and-its-rules)).
- **A tree's own deadline out of bounds** is reported only where a leaf takes it, and **a part whose `declare` never
  returns** is not bounded ([plan §9](plan.md#9-risks-and-edge-cases)).
- **A handler can still name its leaf's scope,** as `this@leaf.add(…)`. It compiles, and throws when it runs
  ([plan §5.4](plan.md#54-what-a-handler-receives)).
- **A builder shared between threads is not protected,** except that a write after the freeze is refused from any thread
  ([plan §5.13](plan.md#513-error-handling-signature-by-signature)).
- **No test shows that a wrong call does not compile,** such as a handler on a group or a leaf inside a leaf
  ([plan §8.6](plan.md#86-what-to-run-r-1025)). The types and the marker forbid each. Tests hold that a group's types
  have no `acknowledgement`, and that the marker and the gates are in the class files.
- **No test calls the builder from another module.** None of its functions is `inline` or `suspend`
  ([plan §5.10](plan.md#510-tiers-and-linkage)).
- **How the API reference and the README read** is not tested.

**The plan's assumptions** ([plan §3](plan.md#3-assumptions)), as the build left them, each with what settles it:

| Assumption | Outcome |
|---|---|
| The sources pass detekt and Dokka, and build in the module, as they pass the compiler | Holds: `:bottools-core:check`, detekt and Dokka among its checks, passes over the code as the plan lists it, with no warning ([`final-implementation.md` §3.1](final-implementation.md#31-the-verification-runs)) |
| No real definition nests 16 parts in one another | Open: no definition exists yet. The commands of the plugins and of MagicBot settle it |
| A ceiling of 2.5 seconds leaves Discord's 3 seconds enough room | Open: nothing is acknowledged yet. A running bot measures it |
| A part's `declare` declares the same nodes each time and has no other effect | Open: no consumer has written a part yet. It is settled as #10, the plugins and MagicBot write theirs |
| One thread writes a definition at a time | Open: the bot runtime (#7) is the first to call `contribute` for several plugins |

**The phase design's assumptions** ([architecture §3](../architecture.md#3-assumptions)): three bear on this unit.

- **A `fun interface` with an extension member compiles at Kotlin 2.5 under the builder's marker, and a lambda makes
  one.** It holds: `CommandPart` is one, and `CommandPartTest` makes its parts with lambdas.
- **In a class that takes `OnlineSupport` by delegation, a handler written inside the class calls the interface's
  `fetchAndShow`.** It holds at Kotlin 2.5.0 over this unit's scopes and contexts, with a stand-in for the interface, in
  a class that is a part: in a builder block, in a server-only leaf whose step reads the server, and in a part that a
  lambda makes inside the class. The same call written outside the class is the function's. A group written as a class
  waits for #112, and the interface itself for #8.

  > **Dated note, 2026-12-30.** It holds for a group written as a class too, over the classes of `command-classes`
  > (#112) ([its plan, §5.2](../112-command-classes/plan.md#52-the-root-and-the-three-bases)). The interface itself
  > waits for #8.
- **The margins are sound.** The ceiling of 2.5 seconds is a rule of the freeze now; what settles it is in the table
  above.

---

## 6. Follow-ups

**Left by this change** ([plan §4](plan.md#4-non-goals) and [§12](plan.md#12-sequencing-and-follow-ups)), each open, with
its owner:

- **What builds on a definition:** the units that [plan §4](plan.md#4-non-goals) names.
- **The locale on a context:** #119. **JDA's event, `native`:** #120 and #121
  ([§4](#4-sibling-units-and-neighbouring-issues)).
- **The context type of the online command's step function:** #8 ([§4](#4-sibling-units-and-neighbouring-issues)).
- **An `ArgumentError.Missing` that a consumer's test can make:** #17.
- **The settings and the description of a menu command:** #127.
- **Public reading of an access's level and lock:** #114, if a consumer's grants need it.

  > **Dated note, 2026-12-31.** `command-access` (#114) adds none: the grants are asked about an unlocked `Manager` or
  > `Administrator` alone, which `==` tells apart
  > ([its plan, §4](../114-command-access/plan.md#4-non-goals)).

- **A public lookup by path, a default visibility for a whole tree, a kind on a violation, and names in several
  languages:** the change that needs each. No issue holds them yet.

**Other units' follow-ups that this change does not touch** stay with their owners, as
[#110's consequences, §6](../110-command-options/consequences.md#6-follow-ups) list them.
