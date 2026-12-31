# Command options: consequences

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#110](https://github.com/SpartanLaboratories/KotlinBottools/issues/110),
  *"Phase 3 · 1 — Command options: typed keys, their factories and the binding of one value"*, a sub-issue of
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
  - the phase design, [`../architecture.md`](../architecture.md#71-options), §7.1, unit `command-options`
    ([§13.1](../architecture.md#131-the-units), row 1);
  - the consequences of the three landed units this change builds on:
    [`64-failure-foundations`](../../4-phase-2-core-foundation/64-failure-foundations/consequences.md),
    [`66-ids-and-names`](../../4-phase-2-core-foundation/66-ids-and-names/consequences.md) and
    [`67-text-codecs`](../../4-phase-2-core-foundation/67-text-codecs/consequences.md);
  - the phase's [`../consequences.md`](../consequences.md).

---

## 1. Published artifacts

None. Nothing is published and no version moves: the modules stay at `1.0.0-SNAPSHOT`.

- **`bottools-core`'s public API** gains a package, `com.spartanlabs.bottools.command.option`, at the Stable Core tier:
  the two kinds of option key and their factories, `OptionKind`, `Choice`, `MentionableId` and the sealed
  `ArgumentError`. The ABI dump, `bottools-core/api/bottools-core.api`, grows from 766 to 886 lines, and no line of it
  changes ([plan §6.12](plan.md#612-the-abi-dump-and-the-version)).
- **What the artifact asks of a consumer.** No new dependency and no opt-in. This package is the first part of the
  library's surface with JDA types on it: `ChannelType`, the kinds of a channel option, and `Message.Attachment`, the
  value of an attachment option ([plan §5.2](plan.md#52-where-jda-is-visible)). JDA is an `api` dependency of the module
  already, so no consumer's classpath changes.
- **The other artifacts are unchanged,** except the umbrella's sources and javadoc jars, which gain the new files and
  declarations.
- **The names that are fixed for good** at the first release are in [plan §9](plan.md#9-risks-and-edge-cases).

---

## 2. Blast radius

### 2.1 This repository

- **`bottools-core`** ([plan §6](plan.md#6-file-by-file-changes)): ten new main files, all in the new package; the
  regenerated dump; thirteen new test classes and one support file. No existing source or test changes.
- **What `:bottools-core:check` gains:** the cases of those classes, none of them heavy.
  [`final-implementation.md` §3](final-implementation.md#3-measurements) has the number of tests before and after, and what
  the new ones cost.
- **The build is unchanged:** no build file, catalog entry or detekt configuration moves, so `build-logic` and its tests
  are untouched.
- **No other module changes.** The root API reference gains the page of the package.
- **Documentation:** `README.md` (the list of what `bottools-core` holds), `CHANGELOG.md` (`[Unreleased]`, one bullet
  under Added) and `CONTRIBUTING.md` (the `bottools-core` row of the module table), as
  [plan §6.11](plan.md#611-readme-changelog-and-contributing) sets out.

### 2.2 GitHub

- **CI.** The jobs are the same. The build job's `./gradlew build` runs the new tests and the dump check, and the Dokka
  job renders the page of the new package.
- **The project site.** Its next deployment, on the merge to `main`, carries that page in the aggregated reference.
- **What stops waiting.** `command-definition` (#111), which this unit alone blocks.
- Nothing else on GitHub changes: no workflow, label, setting or release.

### 2.3 Documents and boards

- **Two design documents carry a dated note of 2026-12-29:** the phase design, under
  [§5.1](../architecture.md#51-packages), and the parent design, under
  [§9](../../architecture.md#9-cross-cutting-principles). Each lists where JDA is visible, and the note adds the kinds of
  channel an option takes.
- **The phase's own [`consequences.md`](../consequences.md)** counts the kinds of channel among the places where a consumer
  meets JDA's types ([§1](../consequences.md#1-published-artifacts)), and links this document in its
  [§4](../consequences.md#4-sibling-units-and-neighbouring-issues).
- **#64's [consequences, §6](../../4-phase-2-core-foundation/64-failure-foundations/consequences.md#6-follow-ups)** get a
  dated note: `mapFailure` has its second call site.
- **The state boards** under `docs/dashboards/` are regenerated from the code when the work lands.
- **The work boards** of this issue and of the issues above it (#5, #1) record the change; they are generated.

---

## 3. Adoption

- **In scope, with this change:** the grammars of `text/TextCodecs.kt` for a yes or no, for a whole number, and for the
  id of a person, a role and a channel. Typed text is read through them and no second grammar is written for these, as
  the phase design asks ([§9.4](../architecture.md#94-adoption-verdicts)). `TextCodecs` does not change.
- **Replaced, under the unbuilt `legacy/`:** the old `Option`
  (`legacy/src/main/kotlin/bottools/commands/Option.kt:6`), whose home is the typed factories
  ([architecture §9.3](../architecture.md#93-the-old-command-kinds)). The old commands that declare one are written new:
  `PropertyCommand` by #124 and #125, `GameStatsCommand` by #10 and `AddReactionRole` by #11. No file there changes; they
  leave with the folder in `ready-for-1-0-0`, an entry of
  [the roadmap of bottools and MagicBot](../../../94-bottools-and-magicbot/architecture.md#106-what-is-new).
- **No built module has a call site** that could take an option today
  ([architecture §9.4](../architecture.md#94-adoption-verdicts)). The later units bring the first
  ([§4](#4-sibling-units-and-neighbouring-issues)).

---

## 4. Sibling units and neighbouring issues

What the change takes from other units, and what it provides to each of them, is in
[plan §11](plan.md#11-interfaces-with-sibling-units), signature by signature.

**The landed units this change builds on,** each used as it was built:

- **#64 `failure-foundations`.** `ArgumentError` extends its `BotToolsException`, and a parser's `ValueFormatException`
  gives an `Unparseable` its wording. Turning the one into the other is the second of the two places that `mapFailure`
  waits for ([§6](#6-follow-ups)).
- **#66 `ids-and-names`.** The value of a person, a role or a channel is its `UserId`, `RoleId` or `ChannelId`.
- **#67 `text-codecs`.** A `textOption` holds a `TextParser`, so an option, a setting and a configuration key of one type
  read the same spellings.

**The units of this phase** ([architecture §13.1](../architecture.md#131-the-units)), of which this one is the first to
land:

- **They give an option to a command:** #111 `command-definition` in the builder, and #112 `command-classes` in a command
  written as a class or made from a function.
- **They report what a definition gets wrong:** #111 what the command model's own rules forbid, and #113
  `command-registration` what Discord's do. A factory reports nothing ([plan §5.10](plan.md#510-faulty-definitions)).
- **They hand values to the binding:** #117 `typed-parser` typed words, #121 `jda-adapters` what Discord sent, #122
  `fake-context` what a test gives, #126 `command-suggestions` the options that are filled so far, and #127
  `context-menus` the target of a menu entry. #120 `command-dispatcher` calls it for each option of a command.
- **They make the three failures that nothing here makes:** #117 `TooMany` and `UnclosedQuote`, and #116 `typed-paths` the
  names in an `UnknownSubcommand`.
- **They word an option for a person:** #119 `command-context` its failures, and #123 `command-help` its place in a usage
  line.
- **They declare options of their own:** #124 `setting-commands`, #125 `personal-setting-commands` and #130
  `channel-reservation`.
- **One can use a type of it elsewhere:** #128 `component-routes`, where a menu offers people and roles together.
- **#114, #115, #118 and #129** take nothing from this change.
- **The dump.** Units that touch `bottools-core/api/bottools-core.api` land one after the other: this one lands first, and
  each that lands after it regenerates the dump on top of it. The same order holds for `README.md`, `CHANGELOG.md` and
  `CONTRIBUTING.md`.

**Neighbouring issues** ([the phase's consequences, §4](../consequences.md#4-sibling-units-and-neighbouring-issues)):

- **The commands of the plugins** declare their options with the factories. In the reaction-roles plugin (#11) an emoji is
  a `textOption` with a parser of the plugin's own; the math plugin (#12) takes one greedy text; the weather plugin (#14)
  takes a place and an optional country.
- **The online command (#8) and the commands of the stats framework (#10)** declare options as any command does, and need
  nothing more from this change.
- **Published test fixtures (#17).** This change adds nothing to core's test fixtures.
- **MagicBot** declares the options of its own commands with the factories, and a type of its own through a
  `TextParser`.
- **#58** asks that imports be grouped as the organisation's Commenting page sets out; the new files group theirs that
  way.
- **WebTools** is unchanged.

---

## 5. Known gaps

- **Nothing reports a faulty option yet.** An empty range, two choices of one name or a greedy option that is not the last
  goes unnoticed, and reads as [plan §5.10](plan.md#510-faulty-definitions) says, until #111 and #113 report it.

  > **Dated note, 2026-12-29.** `command-definition` (#111) reports three faults of an option when a definition is built: a
  > greedy option that is not the last, an option name declared twice in a leaf, and a default that its option would
  > refuse ([its plan, §5.8](../111-command-definition/plan.md#58-the-freeze-and-its-rules)). An empty range and two
  > choices of one name are left to #113.

  > **Dated note, 2026-12-31.** `command-registration` (#113) reports an empty range, two choices of one name and
  > everything else of an option that Discord would refuse
  > ([its plan, §5.7](../113-command-registration/plan.md#57-the-options-of-a-command)). Nothing of this point is
  > left.

- **A channel that is typed is not held to the option's kinds,** because its id does not say its kind
  ([plan §5.8](plan.md#58-binding-one-value)). #117 looks a bare id up and hands the kind over. The phase design has no
  such lookup for a mention ([§7.7](../architecture.md#77-typed-invocation)), so a mention of a channel of another kind is
  taken unless #117 looks that up too.
- **The default of a `textOption` is checked by nothing,** now or later: its parser reads text and cannot test a value
  ([plan §5.10](plan.md#510-faulty-definitions)).
- **A `textOption` whose choices are of another type than its parser's compiles** where nothing declares the option's type
  or uses its value ([plan §9](plan.md#9-risks-and-edge-cases)).
- **Nothing finds a default or a choice of a mutable type.** Every invocation shares the one instance
  ([plan §9](plan.md#9-risks-and-edge-cases)).
- **English reaches a translation** in two places: what a parser expected, and the kinds of channel an option takes. An
  `ArgumentError` has both in its English phrase alone ([plan §9](plan.md#9-risks-and-edge-cases)).
- **Java code cannot call `default`,** which is a keyword there.
- **No test shows that a wrong call does not compile,** such as a default of another type. The types forbid each
  ([plan §8.8](plan.md#88-what-to-run-r-1025)).
- **No test shows that a choice's text is matched in any case of its ASCII letters alone**
  ([plan §5.8](plan.md#58-binding-one-value)). The text of every choice in the tests is ASCII, so a change that also took
  `é` for `É` there would pass them all. The same rule for a choice's name has its case. It was tried once by hand
  ([`final-implementation.md` §3.3](final-implementation.md#33-what-was-tried-by-hand)).
- **No test calls the factories from another module.** None is `inline` or `suspend`
  ([plan §5.11](plan.md#511-tiers-and-linkage)).
- **How the API reference and the README read** is not tested.

**The plan's assumptions** ([plan §3](plan.md#3-assumptions)), as the build left them, each with what settles it:

| Assumption | Outcome |
|---|---|
| Discord counts a text's length in code points, as JDA does | Open: no option is used at Discord yet. A text with an emoji, given there to an option at its longest length, settles it |
| Discord's bounds are the ones JDA 6.7.0 has as constants | Open: no option is used at Discord yet. A text and a number at each bound, given there to an option that declares none, settle it |
| Discord sends a picked choice's text exactly as it was registered | Open: no choice is registered yet. The first one picked at Discord settles it |
| A parser an application writes keeps `TextParser`'s contract | Open: no option has a parser of an application's own yet. It is settled as the plugins and MagicBot write theirs |

**The phase design's assumptions** ([architecture §3](../architecture.md#3-assumptions)): one bears on this unit, that a
channel named in typed text is named by a mention or an id. A channel option reads both and never a name, so the change
holds to it.

---

## 6. Follow-ups

**Left by this change** ([plan §4](plan.md#4-non-goals) and [§12](plan.md#12-sequencing-and-follow-ups)), each open, with
its owner:

- **What uses the options:** the units that [plan §4](plan.md#the-parts-that-use-the-options) names.
- **`mapFailure`,** which [#64 leaves](../../4-phase-2-core-foundation/64-failure-foundations/consequences.md#6-follow-ups)
  to the first unit with a second call site. Core has two with this change, the typed settings' and the reading of a
  `textOption` ([plan §4](plan.md#no-mapfailure-helper)). The helper is a change of its own to
  `com.spartanlabs.bottools.result`, for an issue of its own.
- **The kinds of channel as a property of an `Unparseable`,** so that a translation can name them: #119, if it needs them.
- **A filter on the type of an attached file, an option's name and description in several languages, and a public codec for
  numbers with decimals:** the change that needs each. No issue holds them yet.

**Other units' follow-ups that this change does not touch** stay with their owners: a `format` that takes a locale and the
shared helpers of the cross-module guards
([#67](../../4-phase-2-core-foundation/67-text-codecs/consequences.md#6-follow-ups)), and a warning for an ignored `Result`
([#69](../../4-phase-2-core-foundation/69-storage-keyed-stores/consequences.md#6-follow-ups)).
