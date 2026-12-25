# Ids and validated names: consequences

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#66](https://github.com/SpartanLaboratories/KotlinBottools/issues/66),
  *"Phase 2 · 3 — Ids and validated names"*, a sub-issue of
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
  - the phase design, [`../architecture.md`](../architecture.md#131-the-units), unit `ids-and-names` (§13.1, row 3), with the
    systems it implements in [§7.3](../architecture.md#73-ids-and-names);
  - the phase's findings on the names, [`../research/settings-and-names.md`](../research/settings-and-names.md), and on the
    binary surface,
    [`../research/implementation-opt-in-and-binary-surface.md`](../research/implementation-opt-in-and-binary-surface.md);
  - the phase's [`../consequences.md`](../consequences.md).

---

## 1. Published artifacts

None. Nothing is published and no version moves: the modules stay at `1.0.0-SNAPSHOT`.

- **`bottools-core`'s public API** gains, at the Stable Core tier, the package `com.spartanlabs.bottools.id`:
  - the five ids `GuildId`, `UserId`, `ChannelId`, `RoleId` and `MessageId`, value classes over a `Long` that is never `0`,
    printed as the unsigned decimal;
  - the six names `SubscriptionKind`, `GameId`, `AccountKind`, `PluginId`, `JobId` and `SettingKey`, value classes over text
    in one grammar, each `Comparable` and each with a public companion that holds `parse`.

  The grammar's validator, `NameSyntax`, is internal. The ABI dump, `bottools-core/api/bottools-core.api`, gains 202 lines
  and loses none: the eleven classes, each `final`, and the six companions, with `parse` as `parse-IoAF18A` on each
  companion and the names' `compareTo` as `compareTo-<hash>`, a hash of each class's own, beside the `Comparable` bridge,
  and no line for the validator ([plan §6.6](plan.md#66-the-abi-dump-and-the-version),
  [`final-implementation.md` §1](final-implementation.md#1-what-was-built)).
- **What the artifact asks of a consumer.** No new dependency. A consumer builds a name from stored or typed text through
  `parse`, which returns a `Result` and never throws, and from a literal through the constructor, which throws for text
  outside the grammar. It builds an id only from a `Long` it knows is not `0`: the constructor throws for `0`, which JDA and
  the stored data use to mark an absent id ([plan §6.4](plan.md#64-the-constructor-and-parse),
  [§9](plan.md#9-risks-and-edge-cases)).
- **Names fixed for good** ([plan §9](plan.md#9-risks-and-edge-cases)):
  - the package `com.spartanlabs.bottools.id` and the eleven class names, which the JVM name of every function that takes one
    of them embeds through a hash;
  - `value` as the stored form of each: an id's `Long`, a name's text;
  - the grammar, which can loosen in a later release and never tighten.

---

## 2. Blast radius

### 2.1 This repository

- **`bottools-core`:** twelve new main files in the new package `id`, the validator, the five ids and the six names
  ([plan §6](plan.md#6-file-by-file-changes)); tests in the gating, component, deterministic, integration and nonfunctional
  sets, under `com.spartanlabs.testing.<set>.bottools.id`; two shared tables, `IdKind` and `NameKind`, in
  `com.spartanlabs.testing.support.bottools.id`, a package no test-set task selects ([plan §8](plan.md#8-the-tests)); the
  regenerated dump. The module's `test` task runs every set, so the nonfunctional class, with its million-character inputs,
  its eight threads and its timing comparison, runs on every `check`; it takes under half a second there
  ([`final-implementation.md` §3.3](final-implementation.md#33-the-cost-of-an-oversized-input)).
- **No other module changes.** `bottools-data-sqlite`, `bottools-http`, `bottools-stats`, `bottools-plugins` and the umbrella
  `bottools` name no id and no name, and their dumps stay as they are. The umbrella's sources and javadoc jars, which
  re-export core, gain the `id` package, and the root Dokka aggregate gains its page
  ([plan §7](plan.md#7-documentation-impact),
  [`final-implementation.md` §3.1](final-implementation.md#31-the-verification-runs)).
- **The build is unchanged:** no build script, convention, catalog entry or detekt configuration moves, so `build-logic` and
  its tests are untouched ([plan §8.7](plan.md#87-what-to-run-r-1025)).
- **Documentation:** `README.md` (the sentence on what `bottools-core` holds today), `CHANGELOG.md` (`[Unreleased]`, one
  bullet under Added) and `CONTRIBUTING.md` (the `bottools-core` row of the module table), as
  [plan §6.5](plan.md#65-readme-changelog-and-contributing) sets out.

### 2.2 GitHub

- **CI.** The build job's `./gradlew build` runs the new tests of every set, the dump check and Dokka in `bottools-core`, and
  its check of the six published artifacts finds the files it found before. The Dokka job renders the `id` package page. The
  build-logic job is unchanged.
- **The project site.** Its next deployment, on the merge to `main`, carries the `id` package page in the aggregated
  reference.
- Nothing else on GitHub changes: no workflow, label, setting or release.

### 2.3 Documents and boards

- **The phase design's [§7.3](../architecture.md#73-ids-and-names) carries a dated note of 2026-12-22.** §7.3 gives the ids
  as value classes over `Long`, printed unsigned, and [§7.4](../architecture.md#74-text-parsing-and-codecs) has the id
  codecs reject `0` in text; the constructor's own refusal of `0` is the plan's ([plan §1](plan.md#1-requirements)). §7.3
  also says that an owner's invalid constant fails at class initialisation, which holds for a constant kept in a private
  top-level `val`; a constant written with a getter, the form Kotlin allows for an extension property, fails at each read
  ([plan §9](plan.md#9-risks-and-edge-cases)). The note, at the end of §7.3, states both.
- **The phase research's sketch of a name**
  ([`settings-and-names.md` §6](../research/settings-and-names.md#6-recommendation-for-this-repository)) passes the text to
  the function that builds the constructor's message, and gives an owner constant an initializer, `= GameId("dota2")`, which
  Kotlin does not allow on an extension property. The plan carries the grammar's constant phrase in both messages and writes
  a constant with a getter ([plan §6.2](plan.md#62-the-six-names), [§6.3](plan.md#63-the-grammar)). The research stays as
  written, as the record of what was found.
- **The state boards** under `docs/dashboards/` are regenerated from the code when the work lands.
- **The work boards** of this issue and of the issues above it (#4, #1) record the change; they are generated.

---

## 3. Adoption

- **In scope, with this change:** nothing. No built module holds code that could adopt the ids or the names: `bottools-core`'s
  main code holds the markers and the failure model, and the other feature modules have no main code
  ([architecture §9.2](../architecture.md#92-adoption-verdicts)).
- **No change:**
  - the two linkage tests, `JdaKtxLinkageTest` in `bottools-core` and `SerializationLinkageTest` in `bottools-stats`, which
    name no id. The integration test of the ids sits beside them, in a package of its own, `id`;
  - the unbuilt `legacy/` folder, which is not edited and leaves in Phase 17 (#16).
- **Later adopters** are the later units of this phase and the later phases ([§4](#4-sibling-units-and-neighbouring-issues)),
  and MagicBot once it builds against the library.

---

## 4. Sibling units and neighbouring issues

**The units of this phase** that this change meets ([architecture §13.1](../architecture.md#131-the-units)):

- **#64 `failure-foundations`** (landed). This change builds on `ValueFormatException(expected: String)` as it was built,
  passing the grammar's constant phrase and never the input, as
  [its consequences, §4](../64-failure-foundations/consequences.md#4-sibling-units-and-neighbouring-issues) asks. It uses no
  `Result` helper and no `suspendCatching`, and the only edge out of `id` is `id --> failure`.
- **#65 `test-fixtures-packaging`** (landed) neither provides nor expects anything of this change.
- **#67 `text-codecs`** builds the five id codecs on the constructor, which throws `IllegalArgumentException` for `0` and
  accepts every other `Long`, on `value`, the stored `Long`, and on `toString()`, the unsigned decimal. A codec checks for `0`
  before it constructs, so it never throws, and fails with a `ValueFormatException` of its own constant phrase. The ids have
  no companion and no `parse`, so nothing competes with a codec ([plan §11](plan.md#11-interfaces-with-sibling-units)).
- **#68 `logging-events`** builds `EventName` on the validator at the names' bound of 64, `requireValid` in its constructor
  and the validator's `parse` in its own `parse`, so it carries the names' phrase. A catalogue holding a name outside the
  grammar fails its class initialisation. Its tests may reuse the shared tables `IdKind` and `NameKind`, whose rows print
  as their type's name in an assertion message.
- **#69 `storage-keyed-stores`:**
  - its ports take the ids and the names, so their JVM names embed this change's package and class names;
  - `DataSetName` calls the validator with a bound of its own, at least 67 so that `kv.` fits before a 64-character
    `PluginId`, and passes the same bound in its constructor and its `parse`;
  - `InMemoryStorage` orders ids by `value`, the signed order, with comparators of its own, since the ids are not
    `Comparable`, and names by their natural order, which is the UTF-8 byte order the ports pin;
  - a store builds a stored name through `parse` and reports a failure as `Corrupt`, and maps a stored `0` to the port's
    sealed absence before it constructs any id.

  > **Dated note, 2026-12-23.** The first three are closed by `storage-keyed-stores` (#69): its stores take the ids and the
  > names, `DataSetName` has the bound 67 in its constructor and its `parse`, and `InMemoryStorage` has the two orders
  > ([its as-built record, §1](../69-storage-keyed-stores/final-implementation.md#1-what-was-built)).
  > The fourth falls to a store that reads rows back, first the SQLite storage (#6): `InMemoryStorage` has no rows
  > ([its consequences, §6](../69-storage-keyed-stores/consequences.md#6-follow-ups)).
- **#70 `typed-settings`:** `Setting<T>` holds a `SettingKey`; setting constants are extension properties on
  `SettingKey.Companion` in the module that owns them; a key read from text goes through `SettingKey.parse`, which neither
  trims nor folds case.

  > **Dated note, 2026-12-24.** Closed by `typed-settings` (#70): a `Setting` holds a `SettingKey`
  > ([its as-built record, §1](../70-typed-settings/final-implementation.md#1-what-was-built)). A `Setting` itself is no
  > extension property: it is a `val` with an initializer in the module that owns it
  > ([its plan, §5.2](../70-typed-settings/plan.md#52-settingt)).
- **#71 `storage-subscriptions-and-erasure`:** `SubscriptionKind` is the subscription key's kind; `UserId` is the subject's
  id, with `Nobody` the sealed absence and never `UserId(0)`; the dataset name `kv.<pluginId>` is checked at `DataSetName`'s
  bound.

  > **Dated note, 2026-12-24.** Closed by `storage-subscriptions-and-erasure` (#71): `SubscriptionKey` and
  > `SubscriptionSubject` are built so, and an erasure's report names a plugin's entries through `DataSetName.ofPlugin`
  > ([its as-built record, §1](../71-storage-subscriptions-and-erasure/final-implementation.md#1-what-was-built)).
- **#72 `configuration`:** `CommandRegistration.Guild(GuildId)` holds a guild id read through the id codec, so a configured
  `0` is a codec failure and never the constructor's exception. A configuration key is dotted kebab case, not a name of this
  grammar.
- **The dump.** Units that touch `bottools-core/api/bottools-core.api` land one after the other: this one follows #64, and
  #67, #68 and #69, which depend on it, regenerate the dump after it.

**Neighbouring issues:**

- **Every module that meets JDA,** the command model (#5) and the bot runtime (#7) first, converts an id with one call each
  way, `GuildId(guild.idLong)` and `id.value`, and decides what JDA's `0` means before it constructs an id.
- **The SQLite storage (#6)** stores an id as `INTEGER` through `value`, mapping a `0` in an owner column to the port's absence
  before any id is constructed, and a name as its text, read back through `parse`; it orders text by its UTF-8 bytes, which a
  name's natural order equals.
- **The bot runtime (#7)** holds the plugin host and the jobs, which give `PluginId` and `JobId` their values, and the
  settings registry, which reads `SettingKey.value` to reject a duplicate key. The owner prefix of a setting key, a
  subscription kind or a job id is a convention of the owning modules, as the names' KDoc says, and the grammar does not
  check it; the registry can check it against the owning `PluginId`.
- **The stats provider framework (#10)** defines its `GameId` and `AccountKind` constants (`GameId.Dota2`, `AccountKind.Steam`)
  as extension properties on their companions, and builds derived kinds such as `dota2.matches` through `parse`.
- **The reaction-roles plugin (#11)** defines its setting keys, and **the feeds plugin (#15)** its subscription kind, as
  constants on the companions. **The admin plugin (#13)** reads a setting key from a person's text through
  `SettingKey.parse`, tidying the text first as it chooses.
- **MagicBot's legacy import (MagicBot#4)** builds every name from data through `parse`.
- **#58** asks that imports be grouped as the organisation's Commenting page sets out; the new files group theirs that way.
- **WebTools** is unchanged.

---

## 5. Known gaps

- **A value class's check can be bypassed.** Reflection, a mock, a serialization plugin or generated code can build an id of
  `0` or a name outside the grammar through the boxing entry point, `box-impl`, which is public in the bytecode and in the
  dump. Data enters through `parse` by contract: the names' KDoc says that data enters only through it and that a value
  made around the constructor and `parse` is unchecked, and the storage units' contract suite is to hold the adapters to
  it (#69). No test of this change asserts the bypass ([plan §9](plan.md#9-risks-and-edge-cases)).

  > **Dated note, 2026-12-23.** The contract suite of `storage-keyed-stores` (#69) does not hold an adapter to `parse`: it
  > writes only through the stores, so it cannot make a stored row with a refused name. The SQLite storage's own tests (#6)
  > take that over ([its consequences, §5](../69-storage-keyed-stores/consequences.md#5-known-gaps)).
- **An id's print and its order disagree once the sign bit is set.** `toString()` is unsigned and the ports order by the
  signed `value`. The two agree for every snowflake until its timestamp sets the sign bit, around 2084.
- **A name's natural order equals the UTF-8 byte order only while the grammar is ASCII.** A loosening beyond ASCII changes
  `compareTo`, and the stores' text order with it, in the same release.
- **The grammar is written out beside the phrase:** in the six names' KDoc, in the validator's KDoc, and in two of its
  line comments, on `isValid` and on `step`. A loosening touches all of them, and no test compares a comment with the
  validator ([plan §6.2](plan.md#62-the-six-names)).
- **JDA's `0` reaches an id as an exception.** A caller that passes JDA's absent id, such as the parent-category id of a
  channel with none, straight to a constructor gets `IllegalArgumentException`. Each id's KDoc says so; no test drives a real
  `ICategorizableChannel` ([plan §8.4](plan.md#84-integration-set)).
- **No test calls `parse` from another module.** The measured hazard, KT-92303, concerns `suspend inline` functions that
  return `Result`, and `parse` is neither; the failure foundations' cross-module guard is the one that runs on a Kotlin move
  ([plan §8.4](plan.md#84-integration-set)).
- **No test checks the Dokka rendering** of the companions' code samples. The pages generated from the final tree hold
  each sample as a Kotlin code block ([`final-implementation.md` §3.4](final-implementation.md#34-the-api-reference)); a
  later Dokka that renders one otherwise fails no build ([plan §8.7](plan.md#87-what-to-run-r-1025)).

**The plan's assumptions** ([plan §3](plan.md#3-assumptions)), as the build left them
([`final-implementation.md` §3](final-implementation.md#3-measurements)):

| Assumption | Outcome |
|---|---|
| A non-suspend, non-inline function that returns `Result<X>`, with `X` a value class declared beside it, compiles and runs correctly on the build's Kotlin (2.5 release candidate, then 2.5.0) | Held on 2.5.0-RC, the build's Kotlin: the six `parse` functions compile to `parse-IoAF18A`, and the tests that call them, in the gating, component, deterministic and nonfunctional sets, pass. The build has not moved to 2.5.0; the move runs them again ([§6](#6-follow-ups)) |
| The hand-written scanner accepts and rejects exactly the language `[a-z][a-z0-9]*(_[a-z0-9]+)*` joined by `.` | Held for every row tested: the deterministic test `NameSyntaxDeterministicTest` passes the nine tables of plan §8.2 through the validator, and `NamesDeterministicTest` the parse and order tables through the six names |
| `Long.toULong().toString()` prints what `Long.toUnsignedString` prints for every `Long` | Held for every value tested: the integration test compares each id's print with `getId()` of JDA's `ISnowflake`, which is `Long.toUnsignedString`, for `1`, a real snowflake, `Long.MAX_VALUE`, `Long.MIN_VALUE`, `-1` and `-2`, and the deterministic print table pins the literals |
| The test source set sees `internal` declarations of the main source set of the same module | Held: the deterministic test of the grammar calls `NameSyntax`'s four functions and its constant directly |
| detekt 2.0.0-alpha.6's default rules accept the shapes of plan §6 without a suppression | Held: no file of the change holds a `@Suppress`, and `detektMain` and `detektTest` pass. In test sources, `ObjectLiteralToLambda` reports the object literal plan §8.4 gives the integration test, which builds its `ISnowflake` as a lambda instead ([`final-implementation.md` §4.1](final-implementation.md#41-the-integration-test-builds-its-isnowflake-as-a-lambda)) |

**The phase design's assumptions** ([architecture §3](../architecture.md#3-assumptions)): one bears on this unit, that
KT-92303's trigger is limited to `suspend inline` functions that return `Result` and that the library publishes none. The
change publishes none: `parse` returns a `Result` and is neither `suspend` nor `inline`. No test calls `parse` from another
module (above), so the build does not exercise the trigger's limit.

---

## 6. Follow-ups

Each with its owner:

- **The id codecs,** the mention form and the rejection of `0` in text: #67.
- **`EventName`** on the validator: #68.
- **`DataSetName`** with its bound, the ports that take the ids and the names, the ids' sealed absences and their comparators:
  #69 and #71.

  > **Dated note, 2026-12-23.** The part of #69 is closed by `storage-keyed-stores`: `DataSetName`, four ports, `KvOwner` in
  > place of an absent id, and the orders of `InMemoryStorage`
  > ([its as-built record, §1](../69-storage-keyed-stores/final-implementation.md#1-what-was-built)).
  > The part of #71 stays open.

  > **Dated note, 2026-12-24.** The part of #71 is closed by `storage-subscriptions-and-erasure`: `SubscriptionStore` and
  > `UserDataEraser` take the ids and the names, `SubscriptionSubject.Nobody` stands in place of an absent person, and both
  > scans order ids by their signed `value`
  > ([its as-built record, §1](../71-storage-subscriptions-and-erasure/final-implementation.md#1-what-was-built)).
- **The owner constants,** each with a test in its module that reads it: the stats provider framework (#10) for `GameId` and
  `AccountKind`; the bot runtime (#7), whose plugin host and jobs give `PluginId` and `JobId` their values; the module that
  polls a kind for its `SubscriptionKind`; the module that owns a setting for its `SettingKey`, the reaction-roles plugin's
  (#11) among the first.
- **A natural order of ids,** if a second use for one appears: an additive change, by the unit that needs it.
- **The Kotlin pin to 2.5.0** runs again the tests that call `parse`, which hold the plan's first assumption on the release
  candidate only ([§5](#5-known-gaps)): the build skeleton's follow-up that moves the pin
  ([its consequences, §6](../../3-phase-1-build-skeleton/consequences.md#6-follow-ups)).
