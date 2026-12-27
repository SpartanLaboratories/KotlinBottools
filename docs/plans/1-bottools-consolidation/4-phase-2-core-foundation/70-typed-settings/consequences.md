# Typed settings and typed access to guild settings: consequences

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#70](https://github.com/SpartanLaboratories/KotlinBottools/issues/70),
  *"Phase 2 · 7 — Setting\<T> and typed access to guild settings"*, a sub-issue of
  [#4](https://github.com/SpartanLaboratories/KotlinBottools/issues/4).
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
  - the phase design, [`../architecture.md`](../architecture.md#75-settings), §7.5, unit `typed-settings`
    ([§13.1](../architecture.md#131-the-units), row 7);
  - the phase's findings on settings, [`../research/settings-and-names.md`](../research/settings-and-names.md);
  - the consequences of the two units this change builds on,
    [`../67-text-codecs/consequences.md`](../67-text-codecs/consequences.md) and
    [`../69-storage-keyed-stores/consequences.md`](../69-storage-keyed-stores/consequences.md);
  - the phase's [`../consequences.md`](../consequences.md).

---

## 1. Published artifacts

None. Nothing is published and no version moves: the modules stay at `1.0.0-SNAPSHOT`.

- **`bottools-core`'s public API** gains a package, `com.spartanlabs.bottools.setting`, at the Stable Core tier: the class
  `Setting`, and the extension functions `read`, `write`, `readFormatted` and `writeParsed` on `GuildSettingStore`. The ABI
  dump, `bottools-core/api/bottools-core.api`, grows from 614 to 631 lines, and no line of it changes
  ([plan §6.6](plan.md#66-the-abi-dump-and-the-version)).
- **What the artifact asks of a consumer.** No new dependency and no opt-in. A value that a setting's codec cannot hold, or
  could not read back, throws where it is written or given as a default. Text that a person typed comes back as a failure
  instead, as long as the codec keeps its contract
  ([plan §5.11](plan.md#511-error-handling-signature-by-signature)).
- **The other artifacts are unchanged,** except the umbrella's sources and javadoc jars, which gain the new files and
  declarations.
- **Names fixed for good** ([plan §9](plan.md#9-risks-and-edge-cases)): the package, the class, the four functions, and
  `SettingAccessKt`, the class that holds them on the JVM. The change defines no setting key.

---

## 2. Blast radius

### 2.1 This repository

- **`bottools-core`** ([plan §6](plan.md#6-file-by-file-changes)):
  - two new main files, in the new package;
  - one changed main file, `storage/StoredText.kt`, whose rule for a stored text can be asked as a question too, and whose
    KDoc is reworded
    ([as built](final-implementation.md#the-kdoc-says-more-than-the-plans-text-and-that-of-storedtext-changes-too));
  - the regenerated dump;
  - six new test classes, one changed one, and three support files.
- **The landed stores behave as they did.** `GuildSettingStore` stays text in and text out, and no store implements
  anything new. The rule for a stored text refuses the same texts with the same message.
- **What `:bottools-core:check` gains:** the cases of those classes, none of them heavy.
  [`final-implementation.md` §3](final-implementation.md#3-measurements) has the number of tests before and after, and what
  the new ones cost.
- **The build is unchanged:** no build file, catalog entry or detekt configuration moves, so `build-logic` and its tests are
  untouched.
- **No other module changes.** The root API reference gains the page of the package `setting`.
- **Documentation:** `README.md` (the list of what `bottools-core` holds), `CHANGELOG.md` (`[Unreleased]`, one bullet under
  Added) and `CONTRIBUTING.md` (the `bottools-core` row of the module table), as
  [plan §6.4](plan.md#64-readme-changelog-and-contributing) sets out.

### 2.2 GitHub

- **CI.** The jobs are the same. The build job's `./gradlew build` runs the new tests and the dump check, and the Dokka job
  renders the page of the new package.
- **The project site.** Its next deployment, on the merge to `main`, carries that page in the aggregated reference.
- **What stops waiting.** Nothing blocks the command model (#5) once this change lands: #68, its other blocker, is closed.
  The bot runtime (#7) then waits for #5 and #72 only.
- Nothing else on GitHub changes: no workflow, label, setting or release.

### 2.3 Documents and boards

- **The phase design's [§7.5](../architecture.md#75-settings) carries a dated note of 2026-12-24**
  ([plan §6.5](plan.md#65-the-dated-note-in-the-phase-design)) on four points: the check of every typed write and of every
  default, what a `Corrupt` of the typed read carries, typed text that no store takes, and two edges of the package
  `setting` that the diagram of §5.2 does not show. The first goes further than the design's note of 2026-12-22 in
  [§7.4](../architecture.md#74-text-parsing-and-codecs), which stays as written.
- **The consequences of #64, #66, #67 and #69** carry dated notes of 2026-12-24 on what each left to this change. The note
  in [§4 of those of #67](../67-text-codecs/consequences.md#4-sibling-units-and-neighbouring-issues) also says where this
  change goes further than they ask, and which of their statements does not hold for a list.
- **The phase research's sketch** of a setting and its typed access
  ([`settings-and-names.md` §6](../research/settings-and-names.md#6-recommendation-for-this-repository)) is built as it
  stands. The plan adds what the sketch does not mention, typed text that no store takes. The research stays as written.
- **The state boards** under `docs/dashboards/` are regenerated from the code when the work lands.
- **The work boards** of this issue and of the issues above it (#4, #1) record the change; they are generated.

---

## 3. Adoption

- **In scope, with this change:** nothing. No main source reads or writes a guild's setting through the store
  ([architecture §9.2](../architecture.md#92-adoption-verdicts)).
- **A follow-up for files under the unbuilt `legacy/`,** as the phase design's §9.2 gives it: `PropertyCommand`
  (`legacy/src/main/kotlin/bottools/commands/PropertyCommand.kt:6`) and its per-user variant (`:31`), with the two commands
  that use them, `GameStatsCommand` and `CreateMainWelcomeMessage`. The command model (#5) brings
  `property<T>(setting)` in their place. No file there changes; they leave with the folder in Phase 17 (#16).
- **Later adopters** are the later phases ([§4](#4-sibling-units-and-neighbouring-issues)).

---

## 4. Sibling units and neighbouring issues

What the change provides to other units, and what each of them takes, is in
[plan §11](plan.md#11-interfaces-with-sibling-units), signature by signature.

**The units of this phase** that this change meets ([architecture §13.1](../architecture.md#131-the-units)):

- **#64 `failure-foundations`** (landed). Typed text that no store takes is its `ValueFormatException`, and `writeParsed` is
  the first use of its `flatMap` in main code. Its two source guards hold the new code. The typed read is the first place
  that passes a failure on inside another one, and so the first of the two call sites that `mapFailure` waits for
  ([its consequences, §6](../64-failure-foundations/consequences.md#6-follow-ups)).
- **#66 `ids-and-names`** (landed). A `Setting` holds a `SettingKey`, as
  [its consequences, §4](../66-ids-and-names/consequences.md#4-sibling-units-and-neighbouring-issues) say. A `SettingKey`
  constant is an extension property with a getter; a `Setting` is a `val` with an initializer
  ([plan §5.2](plan.md#52-settingt)).
- **#67 `text-codecs`** (landed). A `Setting` holds a `TextCodec`, and the typed functions use its operations as their
  contract says. The check that [its consequences, §6](../67-text-codecs/consequences.md#6-follow-ups) leave to this unit is
  made here, for every codec ([plan §5.3](plan.md#53-the-check-of-a-typed-value)). Its list codec has a defect that
  `writeParsed` can reach ([§5](#5-known-gaps)).
- **#69 `storage-keyed-stores`** (landed). The typed functions work over its `GuildSettingStore`. What
  [its consequences, §4](../69-storage-keyed-stores/consequences.md#4-sibling-units-and-neighbouring-issues) leave to this
  unit is settled: `writeParsed` reports a text that a store refuses as a `ValueFormatException`, and finds it before it
  calls the store.
- **#65 `test-fixtures-packaging`, #68 `logging-events`** and **#71 `storage-subscriptions-and-erasure`** (landed) provide
  nothing to this change.
- **#72 `configuration`** takes nothing from this change. It regenerates `bottools-core/api/bottools-core.api` after it, and
  edits `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` on top of it.

**Neighbouring issues:**

- **The phase (#4)** has one unit left after this one, #72.
- **The command model (#5)** builds `property<T>(setting)` and the prefix of each guild on the typed settings. A person's
  own value has no `Setting`; it is stored through `PluginKvStore` with the same `TextCodec`.
- **The SQLite storage (#6)** needs nothing from this change. The failures only a durable store raises pass through the
  typed functions as they are. In one case the port does not say which of two exceptions comes first
  ([§5](#5-known-gaps)).
- **The bot runtime (#7)** holds the registry of settings, each with its description and who may change it. It rejects a key
  declared twice, which this change cannot see.
- **The reaction-roles plugin (#11)** declares its two settings, `reactionroles.default_role` and
  `reactionroles.welcome_message`, without a default, so that an unset one is a miss.
- **The admin plugin (#13)** shows and changes any setting through `readFormatted` and `writeParsed`. A failure of typed
  text holds none of the text, so it can be shown as it is.
- **Published test fixtures (#17).** This change adds nothing to core's test fixtures.
- **MagicBot's legacy import (MagicBot#4)** writes the legacy default role and welcome message under the new keys. For a
  legacy text that cannot be stored, `writeParsed` returns a failure and `write` throws.
- **#58** asks that imports be grouped as the organisation's Commenting page sets out; the new files group theirs that way.
- **WebTools** is unchanged.

---

## 5. Known gaps

- **Two settings declared under one key are not noticed** before a registry holds them (#7). Each reads the other's text as
  `Corrupt` or as another value.
- **The check of a typed value asks only that its stored text decodes,** not that it decodes to the same value. A codec that
  reads back another value breaks its contract unnoticed ([plan §5.3](plan.md#53-the-check-of-a-typed-value)).
- **A codec that is narrowed in a later release makes stored values `Corrupt`,** and nothing rewrites them. Each is written
  again or cleared ([plan §9](plan.md#9-risks-and-edge-cases)).
- **`readFormatted` does not say whether it shows a stored value or the default.** The port's own `read` tells
  ([plan §5.4](plan.md#54-reading)).
- **Nothing finds a mutable default, or a setting written as a property with a getter.** The KDoc of `Setting` warns of both
  ([plan §9](plan.md#9-risks-and-edge-cases)).
- **Typed text for a list can meet a throw where a failure is promised** (#91). When an element codec of a consumer's own
  parses an item into a value whose stored form is empty, `TextCodecs.list` accepts the item in `parse` and refuses the list
  in `encode`. So `writeParsed` throws `IllegalArgumentException` for what a person typed, and stores nothing
  ([`final-implementation.md` §3.3](final-implementation.md#33-what-was-tried-by-hand)). None of the codecs of `TextCodecs`
  gives such a value as an element. The case is the exception to the phase design's
  [§7.4](../architecture.md#74-text-parsing-and-codecs), by which a parsed value is always held.

  > **Dated note, 2026-12-27.** Closed by `list-codec` (#91), fixed on the branch `fix/issue-91-list-codec`
  > ([its as-built record](../67-text-codecs/91-list-codec/final-implementation.md#the-code)). The list codec's `parse`
  > fails such an item, so the exception to the phase design's §7.4 is gone.
- **What a codec throws against its contract reaches the caller of `read`, of `write` and of the constructor with a default
  unannounced.** They pass on what its `decode` or `encode` throws
  ([`final-implementation.md` §3.3](final-implementation.md#33-what-was-tried-by-hand)), and their KDoc does not say so, as
  that of `readFormatted` and `writeParsed` does.
- **Which exception a cancelled caller meets is not settled for a `write` of a text that no store takes.**
  `GuildSettingStore` says that the refusal and the cancellation are each thrown, and not which comes first.
  `InMemoryStorage` throws the cancellation, and the KDoc of `write` names that one. A store that looks at the text first
  throws the refusal. The next store to meet the choice is the SQLite storage (#6).
- **An ignored `Result` goes unnoticed,** so a write can fail with nobody told. No operation is marked so that a consumer's
  compiler warns about it.
- **No test calls the four functions from another module.** They are not `inline`, and the cross-module guard in
  `bottools-data-sqlite` runs a function of the same shape ([plan §5.8](plan.md#58-tiers-and-linkage)).
- **How the API reference and the README read** is not tested.

**The plan's assumptions** ([plan §3](plan.md#3-assumptions)), as the build left them, each with what settles it:

| Assumption | Outcome |
|---|---|
| A codec that a consumer writes keeps `TextCodec`'s contract | Open: no main code has a codec of its own yet. It is settled as the plugins and MagicBot write theirs |
| One `decode` for each write costs little beside the write itself | Open: no bot stores a setting yet. It is settled as the first one does |
| Each setting key is declared by one `Setting` | Open until the registry of settings (#7) rejects a second |
| A default that is known when its setting is made is enough | Open: no module declares a setting yet. It is settled as the command model (#5) and the plugins declare theirs |

**The phase design's assumptions** ([architecture §3](../architecture.md#3-assumptions)): one bears on this unit, that
KT-92303's trigger is limited to `suspend inline` functions that return `Result` and that the library publishes none. The
change publishes none: its four `suspend` functions are not `inline`.

---

## 6. Follow-ups

**Left by this change** ([plan §4](plan.md#4-non-goals) and [§12](plan.md#12-sequencing-and-follow-ups)), each open, with
its owner:

- **The registry of settings,** with the rejection of a key declared twice: the bot runtime (#7).
- **`property<T>(setting)`, the prefix of each guild and a person's own values:** the command model (#5).
- **An administrator's commands over the settings:** the admin plugin (#13).
- **A public form of the check of a typed value,** if a module outside `bottools-core` stores typed values through a store
  of its own: the change that needs it.
- **The list codec's `parse`, which accepts what its `encode` refuses** ([§5](#5-known-gaps)):
  [#91](https://github.com/SpartanLaboratories/KotlinBottools/issues/91), in the codecs of #67.

  > **Dated note, 2026-12-27.** Closed by `list-codec` (#91), fixed on the branch `fix/issue-91-list-codec`
  > ([its as-built record](../67-text-codecs/91-list-codec/final-implementation.md#the-code)).
- **Four that other units left stay open.** This change meets none of their conditions:
  - `mapFailure`, as [#64 leaves it](../64-failure-foundations/consequences.md#6-follow-ups): the change that brings the
    second call site;
  - one shared `inBothContexts` and `assertSuccess` for the cross-module guards of `bottools-data-sqlite`, as
    [#67 leaves them](../67-text-codecs/consequences.md#6-follow-ups): the change that adds a third guard there;
  - a `format` that takes a locale, as [#67 leaves it](../67-text-codecs/consequences.md#6-follow-ups): the change that
    needs it;
  - a warning for an ignored `Result`, as [#69 leaves it](../69-storage-keyed-stores/consequences.md#6-follow-ups). No issue
    holds it yet.
- **The dump on Kotlin 2.5.0.** It is regenerated if the move changes a generated name. The move is a follow-up of
  [the build skeleton](../../3-phase-1-build-skeleton/consequences.md#6-follow-ups), due before the first release.
