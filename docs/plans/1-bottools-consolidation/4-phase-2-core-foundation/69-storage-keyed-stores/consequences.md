# The keyed stores: consequences

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#69](https://github.com/SpartanLaboratories/KotlinBottools/issues/69),
  *"Phase 2 · 6 — Storage failure kinds, the keyed stores, InMemoryStorage and the contract suite"*, a sub-issue of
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
  - the phase design, [`../architecture.md`](../architecture.md#131-the-units), unit `storage-keyed-stores` (§13.1, row 6),
    with the systems it implements in [§7.6](../architecture.md#76-storage-ports),
    [§7.7](../architecture.md#77-inmemorystorage) and [§7.8](../architecture.md#78-the-port-contract-suite);
  - the phase's findings on the stores, [`../research/storage-port-shapes.md`](../research/storage-port-shapes.md), on the
    test fixtures, [`../research/contract-suite-packaging.md`](../research/contract-suite-packaging.md), and on the gate,
    [`../research/implementation-opt-in-and-binary-surface.md`](../research/implementation-opt-in-and-binary-surface.md);
  - the phase's [`../consequences.md`](../consequences.md).

---

## 1. Published artifacts

None. Nothing is published and no version moves: the modules stay at `1.0.0-SNAPSHOT`.

- **`bottools-core`'s public API** gains, at the Stable Core tier, the package `com.spartanlabs.bottools.storage`:
  - `StorageException`, the base of every failure a store returns, with its six kinds;
  - `DataSetName`, the name of a set of stored data;
  - the stores `AccountLinkStore`, `GuildSettingStore`, `JobStateStore` and `PluginKvStore`. Calling one is Stable Core.
    Implementing one is Experimental, behind `ExperimentalForInheritanceBotToolsApi`;
  - their value types `AccountLink`, `GuildSetting`, `JobState`, `RecordedTime`, `KvOwner`, `KvKey` and `KvEntry`, and
    `MAX_PAGE_LIMIT`;
  - `InMemoryStorage`, which implements the four stores.

  The ABI dump, `bottools-core/api/bottools-core.api`, gains 238 lines and loses none. The gate on the four stores does not
  show in it ([plan §6.11](plan.md#611-the-abi-dump-and-the-version)).
- **What the artifact asks of a consumer.** No new dependency.
  - Calling a store needs no opt-in. Implementing one, or delegating to one, needs
    `@OptIn(ExperimentalForInheritanceBotToolsApi::class)` on the class.
  - A text outside the rule of [plan §5.2](plan.md#52-rules-that-hold-for-every-store) makes the call throw.
- **The test fixtures stay unpublished.** `bottools-core` is the first module to apply `java-test-fixtures`. No published
  file names its fixtures or a test library.
- **The other artifacts are unchanged,** except the umbrella's sources and javadoc jars, which gain the `storage` package.
- **Names fixed for good** ([plan §9](plan.md#9-risks-and-edge-cases)). Nothing is released, but later releases read these
  names, so they are fixed before any release:
  - the dataset names `core.account_links`, `core.guild_settings`, `core.job_states` and `kv.<pluginId>`;
  - the package and names of the stores, their operations and their value types.

  The bound of 256 characters on a key's text and on an account can be raised in a later release and never lowered.

---

## 2. Blast radius

### 2.1 This repository

- **`bottools-core`:**
  - sixteen new main files in the new package `storage` ([plan §6](plan.md#6-file-by-file-changes)), and the regenerated
    dump;
  - the build file, which applies `java-test-fixtures` and declares what the fixtures need;
  - the first `src/testFixtures` of any module: the contract suite and its support, in
    `com.spartanlabs.testing.support.bottools.storage`, a package no test-set task selects;
  - tests in the gating, component, deterministic and nonfunctional sets, under
    `com.spartanlabs.testing.<set>.bottools.storage`, with two new shared helpers ([plan §8](plan.md#8-the-tests));
  - five existing tests, which read class files through one of those helpers in place of their own copies.
- **What `:bottools-core:check` gains.** It compiles the fixtures and runs `detektTestFixtures` over them, and
  `verifyNoPublishedTestFixtures` has fixtures to keep out for the first time. The module's `test` task runs every set, so
  the suite's two runs, a case of eight threads with 200 rounds each and a timing comparison run on every `check`
  ([`final-implementation.md` §3.3](final-implementation.md#33-what-the-heavier-cases-cost) has what they cost).
- **The build conventions are unchanged:** no build-logic file, catalog entry or detekt configuration moves, so `build-logic`
  and its tests are untouched.
- **No other module changes.** The root API reference gains the `storage` package page.
- **Documentation:** `README.md` (the list of what `bottools-core` holds), `CHANGELOG.md` (`[Unreleased]`, one new bullet
  under Added and one sentence of the bullet on test fixtures) and `CONTRIBUTING.md` (the `bottools-core` row of the module
  table), as [plan §6.9](plan.md#69-readme-changelog-and-contributing) sets out.

### 2.2 GitHub

- **CI.** The build job's `./gradlew build` runs the new tests, the fixtures' detekt task and the dump check, and its check
  of the six published artifacts looks for the files it looked for before. The Dokka job renders the `storage` package page.
  The build-logic job is unchanged.
- **The project site.** Its next deployment, on the merge to `main`, carries that page in the aggregated reference.
- Nothing else on GitHub changes: no workflow, label, setting or release.

### 2.3 Documents and boards

- **The phase design's [§7.6](../architecture.md#76-storage-ports) carries a dated note of 2026-12-23** on five points: what
  a removal returns, the rule for stored texts, the due time stored with a job's failure, the dataset of the job states, and
  a paging position from another scan.
- **The phase design's [§14](../architecture.md#14-risks-at-the-systems-level) and
  [#66's known gaps](../66-ids-and-names/consequences.md#5-known-gaps)** say that the contract suite holds a store to
  building stored names through `parse`. The suite cannot ([§5](#5-known-gaps)), and the SQLite storage's own tests take it
  over ([§6](#6-follow-ups)). The design stays as written, and #66's gap carries a dated note.
- **The consequences of #64, #65 and #66** carry dated notes of 2026-12-23 on what each left to this change: what is closed,
  and what falls to a later unit.
- **The phase research's sketch of the stores**
  ([`storage-port-shapes.md` §6](../research/storage-port-shapes.md#6-recommendation-for-this-repo)) is an illustration. The
  plan's shape differs from it:
  - `update` takes one `KvKey` where the sketch passes the plugin, the owner and the text;
  - the links of a set of users are read for one game, as the phase design has it, where the sketch reads them for one kind
    of account;
  - `StorageException`'s constructor is internal;
  - the suite compares the class of a transform's exception, where the sketch asks for the same instance
    ([plan §9](plan.md#9-risks-and-edge-cases)).

  The research stays as written.
- **The state boards** under `docs/dashboards/` are regenerated from the code when the work lands.
- **The work boards** of this issue and of the issues above it (#4, #1) record the change; they are generated.

---

## 3. Adoption

- **In scope, with this change:** the five tests that read class files, each with a private copy of the same helper, use the
  one shared helper ([plan §6.8](plan.md#68-the-five-tests-that-read-class-bytes)).
- **No call site to move.** No main source of a built module stores anything ([plan §2.1](plan.md#21-baseline)).
- **Follow-ups for files under the unbuilt `legacy/`,** as the phase design's
  [§9.2](../architecture.md#92-adoption-verdicts) gives them:
  - `KotGDP`'s XML data access: the stores take its role, and MagicBot's legacy import (MagicBot#4) reads the data once;
  - `PropertyCommand` and its per-user variant: the command model (#5), which stores the variant's values through
    `PluginKvStore`.

  The files leave with the folder in Phase 17 (#16).
- **Later adopters** are the two units of this phase that build on the stores and the later phases
  ([§4](#4-sibling-units-and-neighbouring-issues)).

---

## 4. Sibling units and neighbouring issues

What the change provides to other units, and what each of them must honour, is in
[plan §11](plan.md#11-interfaces-with-sibling-units), signature by signature.

**The units of this phase** that this change meets ([architecture §13.1](../architecture.md#131-the-units)):

- **#64 `failure-foundations`** (landed). `StorageException` extends its `BotToolsException`, and the four stores are the
  first types behind its `ExperimentalForInheritanceBotToolsApi`. The change carries out what
  [its consequences, §6](../64-failure-foundations/consequences.md#6-follow-ups) leave to this unit: the test of the gate
  over class files, and `kotlinx-coroutines-test` in core's test fixtures. It has no use for a `mapFailure`.
- **#65 `test-fixtures-packaging`** (landed). `bottools-core` is the first module under its conventions, and none of them
  changes. Its assumption that a contract suite trips no other active detekt rule is met here first, and held
  ([§5](#5-known-gaps)).
- **#66 `ids-and-names`** (landed). `DataSetName` uses the names' grammar at a bound of 67, and the stores order ids by
  `value` and names by their own order, as
  [its consequences, §4](../66-ids-and-names/consequences.md#4-sibling-units-and-neighbouring-issues) ask.
- **#67 `text-codecs`** and **#68 `logging-events`** (landed) provide nothing to this change.
- **#70 `typed-settings`** builds on `GuildSettingStore`. `TextCodecs.text` accepts texts that a store refuses, so that unit
  settles how `writeParsed` reports such an input.

  > **Dated note, 2026-12-24.** Closed by `typed-settings` (#70): `writeParsed` returns a `ValueFormatException` for such
  > an input, and does not call the store ([its plan, §5.6](../70-typed-settings/plan.md#56-a-persons-text)).
- **#71 `storage-subscriptions-and-erasure`** extends `InMemoryStorage`, the second test store, the suite and the gate test
  in place. Its own store keeps the rules that hold for every store
  ([plan §5.2](plan.md#52-rules-that-hold-for-every-store)), and it gives a subscription's target a length limit of its own.

  > **Dated note, 2026-12-24.** Closed by `storage-subscriptions-and-erasure` (#71)
  > ([its as-built record, §1](../71-storage-subscriptions-and-erasure/final-implementation.md#1-what-was-built)).
- **#72 `configuration`** takes nothing from `storage`.
- **The dump.** This change regenerates `bottools-core/api/bottools-core.api` on top of #67's. #70, #71 and #72 regenerate it
  after this one.

**Neighbouring issues:**

- **The SQLite storage (#6)** is the second implementation. It runs the suite in its integration set, and tests what the
  suite cannot: broken stored rows, and the failure kinds only a durable store raises. Running the suite from its module was
  tried by hand ([`final-implementation.md` §3.4](final-implementation.md#34-what-was-tried-by-hand)).
- **The bot runtime (#7)** records its jobs through `JobStateStore`. It computes the next due time after a failure, and
  passes it to `recordFailure`.
- **The command model (#5)** takes `GuildSettingStore` and `PluginKvStore`, and `InMemoryStorage` for its tests.
- **Published test fixtures (#17).** Publishing core's test fixtures publishes the suite and its support functions.
  `SuspendingStorage` is in the test sources, so it is not published with them.
- **MagicBot's legacy import (MagicBot#4)** writes through `link` and `set`. An account outside 1 to 256 characters, or a
  text that holds U+0000 or an unpaired surrogate, throws, so the importer settles what it does with one.
- **#58** asks that imports be grouped as the organisation's Commenting page sets out; the new files group theirs that way.
- **WebTools** is unchanged.

---

## 5. Known gaps

- **The suite cannot show how a store reads a broken row.** It writes only through the stores, so it cannot make a stored row
  that a name, an id or a value type refuses. The stores' KDoc says that such a row is `Corrupt` and that a stored name is
  built through `parse`; a store that can hold such a row tests both itself ([§6](#6-follow-ups)).
- **An ignored `Result` goes unnoticed.** No operation is marked so that a consumer's compiler warns about it
  ([plan §9](plan.md#9-risks-and-edge-cases)).
- **A call on the store from inside `update`'s transform** is unsupported, and nothing detects it
  ([plan §5.7](plan.md#57-update)).
- **No test compiles an implementation that lacks the opt-in.** The gate test reads the interfaces' class files instead
  ([plan §8.8](plan.md#88-what-to-run-r-1025)). The compiler's refusal was tried by hand
  ([`final-implementation.md` §3.4](final-implementation.md#34-what-was-tried-by-hand)).
- **The gating set leaves some behaviour to the component set,** which covers all of it:
  - the value that `PluginKvStore.read` finds. The gating set reads a stored entry back through `update` and the scans only;
  - that a job is gone after `clear`. The gating set checks what `clear` returns and does not read the job again;
  - most of the refusals. The gating set covers a value that holds U+0000, an empty key text, a page limit of 0, a blank
    reason or detail, a negative count of failures and a dataset name outside the grammar. It does not cover the others, such
    as a position from another scan;
  - the exact printed form of the value types. The gating and nonfunctional sets check that it holds no stored text.
- **The tests have not been searched again for behaviour without a case since their last nine cases were written,** six in
  the gating set and three in `PluginKvStoreContract`. The module's `check` passes with them.
- **The cost case compares times,** so a machine under heavy load could fail it with no defect
  ([plan §3](plan.md#3-assumptions)).
- **The in-memory store keeps the empty map** of a user, guild or plugin whose entries are all gone, for as long as the store
  lives.
- **The API pages print the sequence diagram of `PluginKvStore` as its Mermaid source,** in a code block, because nothing in
  the Dokka setup renders Mermaid. It is the only Mermaid diagram in the KDoc so far. The list above it states the same rules
  in words.
- **How the API reference and the README read** is not tested.
- **The phase's known gaps** hold for this change too: the suite runs only inside this build, the ABI dump does not show the
  gate, and one lock serves every call of the in-memory store
  ([the phase's consequences, §5](../consequences.md#5-known-gaps)).

**The plan's assumptions** ([plan §3](plan.md#3-assumptions)), as the build left them, each with what settles it:

| Assumption | Outcome |
|---|---|
| A SQLite store can keep the contract as it stands | Open: no SQLite store exists. It is settled when the SQLite storage (#6) runs the suite |
| 256 code points are enough for a plugin's keys and for an account in its provider's own form | Open: no plugin and no provider stores one yet. It is settled as the provider framework (#10) and the first plugins store theirs |
| Kotlin 2.5.0 writes the gate into a class file as the 2.5.0-RC compiler does | Open: the build is on 2.5.0-RC, where the gate test passes. The move to 2.5.0 runs it again ([§6](#6-follow-ups)) |
| The cost case's bound of 10 separates a right page from a wrong one on other machines too | Open until the case has run on the CI machines. On the machine it was written on it passes, in the `test` task and in its set's own task |

> **Dated note, 2026-12-24.** The cost case passes on the CI machines too: the build of this change's merge, `beedfda`, ran
> it there. #71 adds pages to it, and two more cases on the cost of a page
> ([its as-built record, §3.3](../71-storage-subscriptions-and-erasure/final-implementation.md#33-what-the-heavier-cases-cost)).

**An assumption of #65** ([its consequences, §5](../65-test-fixtures-packaging/consequences.md#5-known-gaps)): that a
contract suite trips no active detekt rule beyond the ten that exempt test fixtures, or that its trips are fixed in the
suite's code. It held: `detektTestFixtures` passes over the suite, which has no suppression.

**The phase design's assumptions** ([architecture §3](../architecture.md#3-assumptions)): one bears on this unit, that
KT-92303's trigger is limited to `suspend inline` functions that return `Result` and that the library publishes none. The
change publishes none: every operation of a store is `suspend` and returns a `Result`, and no public function of the package
is `inline`. Called from another module by hand, the four stores returned what the suite expects
([`final-implementation.md` §3.4](final-implementation.md#34-what-was-tried-by-hand)).

---

## 6. Follow-ups

**Left by this change** ([plan §4](plan.md#4-non-goals), [§12](plan.md#12-sequencing-and-follow-ups) and the build), each
open, with its owner:

- **Typed access to settings:** #70.

  > **Dated note, 2026-12-24.** Closed by `typed-settings` (#70)
  > ([its as-built record, §1](../70-typed-settings/final-implementation.md#1-what-was-built)).
- **The subscriptions, the erasure, the `Flow` page helpers and the completed suite:** #71.

  > **Dated note, 2026-12-24.** Closed by `storage-subscriptions-and-erasure` (#71)
  > ([its as-built record, §1](../71-storage-subscriptions-and-erasure/final-implementation.md#1-what-was-built)).
- **The durable store:** #6. It builds a stored name through `parse`, reports a row that a name, an id or a value type
  refuses as `Corrupt`, and reads a stored `0` as an id that the entry's `KvOwner` lacks. With it come the tests of that, and
  of the failure kinds that only a durable store raises.
- **The graduation of the four stores** from the gate to `@SupportedExtension`, once the SQLite storage and an application
  have built against them, recorded in the changelog: a follow-up of [the phase](../consequences.md#6-follow-ups).
- **A warning for an ignored `Result`.** Whether the library marks its operations with `@MustUseReturnValues` is a choice for
  the whole library. No issue holds it yet.
- **The gate test runs again on Kotlin 2.5.0,** because it searches for what the compiler writes. The move is a follow-up of
  [the build skeleton](../../3-phase-1-build-skeleton/consequences.md#6-follow-ups), due before the first release.
- **Rendering Mermaid on the API pages,** so that the diagram in `PluginKvStore`'s KDoc shows as a diagram
  ([§5](#5-known-gaps)): a change to the build's Dokka setup. No issue holds it yet.
- **One place for the reason of a `@Suppress`.** `StorageException.kt` and `InMemoryStorage.kt` have it above the KDoc, and
  `BotToolsException.kt`, `EventCatalogue.kt`, `EventFields.kt` and `Results.kt` between the KDoc and the annotation
  ([`final-implementation.md`](final-implementation.md#the-comments-say-more-than-the-plans-text-and-two-stand-above-the-kdoc)).
  It is a move of comments alone, for the next change to one of those files.

  > **Dated note, 2026-12-24.** Closed by `storage-subscriptions-and-erasure` (#71): the reason stands between the KDoc and
  > the annotation in every main source
  > ([its consequences, §3](../71-storage-subscriptions-and-erasure/consequences.md#3-adoption)).
