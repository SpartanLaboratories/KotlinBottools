# Subscriptions, user-data erasure and page helpers: consequences

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#71](https://github.com/SpartanLaboratories/KotlinBottools/issues/71),
  *"Phase 2 · 8 — Subscriptions, atomic erasure and the completed contract suite"*, a sub-issue of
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
  - the phase design, [`../architecture.md`](../architecture.md#131-the-units), unit `storage-subscriptions-and-erasure`
    (§13.1, row 8), with the systems it implements in [§7.6](../architecture.md#76-storage-ports),
    [§7.7](../architecture.md#77-inmemorystorage) and [§7.8](../architecture.md#78-the-port-contract-suite);
  - the phase's findings on the stores, [`../research/storage-port-shapes.md`](../research/storage-port-shapes.md);
  - the consequences of the keyed stores, which this change builds on,
    [`../69-storage-keyed-stores/consequences.md`](../69-storage-keyed-stores/consequences.md);
  - the phase's [`../consequences.md`](../consequences.md).

---

## 1. Published artifacts

None. Nothing is published and no version moves: the modules stay at `1.0.0-SNAPSHOT`.

- **`bottools-core`'s public API** gains, in the package `com.spartanlabs.bottools.storage`:
  - `SubscriptionStore` and `UserDataEraser`. Calling one is Stable Core. Implementing one is Experimental, behind
    `ExperimentalForInheritanceBotToolsApi`;
  - at the Stable Core tier, the value types `SubscriptionKey`, `SubscriptionSubject`, `SubscriptionHealth`,
    `Subscription`, `DuePosition` and `ErasureReport`, and the name `DataSetName.Subscriptions`;
  - behind `@ExperimentalBotToolsApi`, the page helpers `dueSubscriptionPages`, `guildSubscriptionPages`,
    `pluginEntryPages` and `guildEntryPages`;
  - the two new interfaces on `InMemoryStorage`, which then implements all six ports.

  The ABI dump, `bottools-core/api/bottools-core.api`, grows from 499 to 614 lines. One line changes, the header of
  `InMemoryStorage`; every other difference is an added line. Neither the gate on the two interfaces nor the page helpers
  show in it ([plan §6.11](plan.md#611-the-abi-dump-and-the-version)).
- **What the artifact asks of a consumer.** No new dependency.
  - Calling a store or the eraser needs no opt-in. Implementing one, or delegating to one, needs
    `@OptIn(ExperimentalForInheritanceBotToolsApi::class)` on the class. Calling a page helper needs
    `@OptIn(ExperimentalBotToolsApi::class)`.
  - A text outside its rule, a page limit out of range, a position from another scan or a pause threshold below 1 makes
    the call throw ([plan §5.14](plan.md#514-error-handling-signature-by-signature)).
- **The test fixtures stay unpublished,** and the suite grows inside them.
- **The other artifacts are unchanged,** except the umbrella's sources and javadoc jars, which gain the new files and
  declarations.
- **Names fixed for good** ([plan §9](plan.md#9-risks-and-edge-cases)). Nothing is released, but later releases read these
  names, so they are fixed before any release:
  - the dataset name `core.subscriptions`;
  - the names of the two interfaces, their operations and their value types.

  The bound of 2048 characters on a target can be raised in a later release and never lowered.

---

## 2. Blast radius

### 2.1 This repository

- **`bottools-core`:**
  - ten new main files and nine changed ones in the package `storage`, and the regenerated dump. Six of the nine are the
    ones [plan §5.1](plan.md#51-shape) names. The other three are landed stores whose KDoc alone changes
    ([`final-implementation.md`](final-implementation.md#the-kdoc-says-more-than-the-plans-text-and-three-more-landed-files-change));
  - the test fixtures: the contract classes of the two ports, a holder of all six ports over one set of data, and support
    that two paged contracts now share;
  - seven new test classes and eight changed ones in the gating, component, deterministic and nonfunctional sets, and the
    second test store, `SuspendingStorage`, which gains the two ports ([plan §8](plan.md#8-the-tests)).
- **The landed stores behave as they did.** `KvPosition` and `RecordedTime.At` take the order of texts and the cut of a
  time from definitions that the subscriptions use too, with the same results, and no case of the landed contract classes
  changes.
- **What `:bottools-core:check` gains.** The two new contract classes run over each of the two stores, two of the erasure's
  cases on real threads, and the cost cases fill large stores with subscriptions too.
  [`final-implementation.md` §3](final-implementation.md#3-measurements) has the number of tests before and after, and what
  the heavier ones cost.
- **The build is unchanged:** no build file, catalog entry or detekt configuration moves, so `build-logic` and its tests
  are untouched.
- **No other module changes.** In the root API reference, the `storage` package page gains the new declarations.
- **Documentation:** `README.md` (the list of what `bottools-core` holds), `CHANGELOG.md` (`[Unreleased]`, one new bullet
  under Added and one word of the bullet on the keyed stores) and `CONTRIBUTING.md` (the `bottools-core` row of the module
  table), as [plan §6.9](plan.md#69-readme-changelog-and-contributing) sets out.

### 2.2 GitHub

- **CI.** The jobs are the same. The build job's `./gradlew build` runs the new tests and the dump check, and the Dokka job
  renders the new declarations.
- **The project site.** Its next deployment, on the merge to `main`, carries them in the aggregated reference.
- Nothing else on GitHub changes: no workflow, label, setting or release.

### 2.3 Documents and boards

- **The phase design's [§7.6](../architecture.md#76-storage-ports) carries a dated note of 2026-12-24** on seven points: a
  row met again within a due scan, the starting cursor of `subscribe`, the next poll time of `resume`, what clears the last
  error, a change to a row that is not there, the rule for a subscription's texts, and a paging position from another kind.
- **The phase research's sketch of the stores**
  ([`storage-port-shapes.md` §6](../research/storage-port-shapes.md#6-recommendation-for-this-repo)) is an illustration. The
  plan's shape differs from it:
  - `resume` takes the next poll time and clears the last error, where the sketch passes the key alone and mentions neither;
  - within a due scan, a row that is recorded as due already is met again, where the sketch returns every row at most once;
  - `SubscriptionKey` has no natural order, because the two scans order its parts in different ways;
  - an `ErasureReport` is made from a map by its constructor, and has neither a total nor an `of`;
  - each of the four paged reads has a page helper, where the sketch shows two.

  The research stays as written.
- **How a time is cut.** The phase's research ([`time-types.md` §5](../research/time-types.md#5-pitfalls-and-regrets), item
  8) and [#69's plan, §2.2](../69-storage-keyed-stores/plan.md#22-outside-world-facts-this-unit-rests-on) say that
  `Instant.toEpochMilliseconds()` drops the part below a millisecond toward zero, as the function's documentation does. For
  a time before the epoch it takes the earlier millisecond ([plan §2.2](plan.md#22-outside-world-facts-this-unit-rests-on)).
  No KDoc of the landed stores states a direction, and a bot stores no time before the epoch, so nothing built on the
  sentence is wrong. Both documents stay as written, and the research's
  [verification results](../research/README.md#verification-results) carry a note on what the build found.
- **The consequences of #65, #66 and #69** carry dated notes of 2026-12-24 on what each left to this change.
- **The state boards** under `docs/dashboards/` are regenerated from the code when the work lands.
- **The work boards** of this issue and of the issues above it (#4, #1) record the change; they are generated.

---

## 3. Adoption

- **In scope, with this change:**
  - `KvPosition`, the order of a plugin's entries in memory, compares texts through the one definition of the text order,
    `StoredText.ORDER`, in place of its own;
  - `RecordedTime.At` cuts its time through the one definition of that cut, `toWholeMilliseconds`;
  - `PluginKvStoreContract` takes its refused limits, its ordered texts and its page reader from `ContractSupport.kt`;
  - the reason of a `@Suppress` stands between the KDoc and the annotation in every main source. `StorageException.kt` and
    `InMemoryStorage.kt` are the two files where it moves; the others have it there already
    ([plan §2.1](plan.md#21-baseline)).
- **No call site to move.** No main source outside `bottools-core` stores anything or polls
  ([architecture §9.2](../architecture.md#92-adoption-verdicts)).
- **`legacy/`**, which no build compiles, holds the earlier form of a poll, and no file there changes
  ([the parent architecture, §10](../../architecture.md#10-integration-with-existing-systems-and-adoption)):
  - `CheckValueService`, with the services built on it, and `GameStatsCommand`, with its one matches channel for each guild
    and game, keep the last value they saw. The match tracker and game news (#10) take their place, over this store.
  - `RssService`, which nothing calls, is deleted with the folder. The feeds plugin (#15) takes nothing from it.
- **Later adopters** are the phases that poll, erase or import ([§4](#4-sibling-units-and-neighbouring-issues)).

---

## 4. Sibling units and neighbouring issues

What the change provides to other units, and what each of them must honour, is in
[plan §11](plan.md#11-interfaces-with-sibling-units), signature by signature.

**The units of this phase** that this change meets ([architecture §13.1](../architecture.md#131-the-units)):

- **#64 `failure-foundations`** (landed). Two more interfaces stand behind its `ExperimentalForInheritanceBotToolsApi`, and
  the gate test covers them.
- **#65 `test-fixtures-packaging`** (landed). The suite is completed under its conventions with no change to the build, as
  [its consequences, §4](../65-test-fixtures-packaging/consequences.md#4-sibling-units-and-neighbouring-issues) expect.
- **#66 `ids-and-names`** (landed). `SubscriptionKind` is the kind in a subscription's key. The absence of a person is a
  case of `SubscriptionSubject` and never an id of `0`, and the scans order ids by their signed `value`. That is the part
  its [consequences, §6](../66-ids-and-names/consequences.md#6-follow-ups) leave to this change.
- **#67 `text-codecs`** and **#68 `logging-events`** (landed) provide nothing to this change.
- **#69 `storage-keyed-stores`** (landed). The change extends its `InMemoryStorage`, second test store, suite and gate test
  in place, and keeps its rules for every store. It takes up two of
  [its follow-ups](../69-storage-keyed-stores/consequences.md#6-follow-ups): the subscriptions with the erasure, the page
  helpers and the completed suite; and one place for the reason of a `@Suppress`.
- **#70 `typed-settings`** and **#72 `configuration`** take nothing from this change. Both regenerate
  `bottools-core/api/bottools-core.api` after it.

**Neighbouring issues:**

- **The phase (#4)** has its first done-when met: the contract suite, one class for each of the six ports, passes against
  `InMemoryStorage`. Its second waits for #72.
- **The SQLite storage (#6)** has the whole contract to build against. It runs all six classes of the suite, makes each
  transition and each erasure one transaction, and tests what the suite cannot: a stored row that a name, an id or a value
  type refuses. Where the work of its calls runs is its own choice, as the KDoc of each port says.
- **The bot runtime (#7)** runs the pollers' jobs, merges what its plugins report with the store's report, and runs
  `eraseGuild` when a bot leaves a guild, where that is configured. The parent design gives a plugin's `eraseUser` a default
  that removes the plugin's stored entries ([§7.2](../../architecture.md#72-bot-runtime)). `UserDataEraser` removes those
  entries itself, so that default has nothing left to remove: a report with no dataset, `ErasureReport.Empty`, can take its
  place.
- **The match tracker and game news (#10)** and **the feeds plugin (#15)** define their kinds and the helpers that build
  their keys, and poll through this store. A `NotFound` from a recording tells them that the row is gone.
- **The command model (#5)** can take `InMemoryStorage` for its tests as before.
- **Published test fixtures (#17).** Publishing core's test fixtures publishes the two new contract classes and
  `StorageUnderTest` with the rest of the suite.
- **MagicBot's legacy import (MagicBot#4)** writes a subscription with the cursor it starts from, and a second run changes
  no row that is there. A target outside 1 to 2048 characters throws, so the importer settles what it does with one.
- **#58** asks that imports be grouped as the organisation's Commenting page sets out; the new files group theirs that way.
- **WebTools** is unchanged.

---

## 5. Known gaps

- **The suite cannot show how a store reads a broken row.** It writes only through the stores, so it cannot make a stored
  subscription that a name, an id or a value type refuses. The KDoc says that such a row is `Corrupt`; a store that can hold
  one tests it itself ([§6](#6-follow-ups)).
- **The suite's two concurrent cases depend on timing.** On a machine with few cores a run can pass a store that erases in
  more than one step, so one run there does not prove that an erasure is one step. [Plan
  §5.11](plan.md#511-the-contract-suite) has how often each case finds it, on 32 cores and on 4.
- **A person who is named only in a target** is not found by an erasure ([plan §5.6](plan.md#56-erasure)). Whoever makes the
  row names them as its subject.
- **A message that a poll posted before an erasure** stays posted. Only the recording that follows it is refused
  ([plan §9](plan.md#9-risks-and-edge-cases)).
- **An ignored `Result` goes unnoticed,** so a poller can miss that its recording failed. No operation is marked so that a
  consumer's compiler warns about it.
- **No test compiles an implementation that lacks the opt-in.** The gate test reads the interfaces' class files instead
  ([plan §8.8](plan.md#88-what-to-run-r-1025)).
- **An erasure in memory looks through every plugin's entries,** and that of a person through every subscription too. Every
  other call waits meanwhile ([plan §5.9](plan.md#59-the-in-memory-store)).
- **The in-memory store keeps an emptied group's map,** such as that of a kind or a plugin whose rows are all gone, for as
  long as the store lives.
- **The cost cases compare times,** so a machine under heavy load could fail them with no defect.
- **The cost cases check how many rows a page holds, not which.** Which rows a page holds is what the contract classes check,
  on small stores. A page of the right size that holds the wrong rows, deep in a large store, would fail no test.
- **Nothing checks where the reason of a `@Suppress` stands,** so a later file can put it elsewhere.
- **The API pages print the sequence diagrams of `SubscriptionStore` and `dueSubscriptionPages` as their Mermaid source,** as
  they do that of `PluginKvStore`. The text above each diagram states the same in words.
- **How the API reference and the README read** is not tested.
- **The phase's known gaps** hold for this change too: the suite runs only inside this build, the ABI dump does not show the
  gate, and one lock serves every call of the in-memory store
  ([the phase's consequences, §5](../consequences.md#5-known-gaps)).

**The plan's assumptions** ([plan §3](plan.md#3-assumptions)), as the build left them, each with what settles it:

| Assumption | Outcome |
|---|---|
| Kotlin 2.5.0 writes the gate into a class file as the 2.5.0-RC compiler does | Open: the build is on 2.5.0-RC, where the gate test passes for all six ports. The move to 2.5.0 runs it again ([§6](#6-follow-ups)) |
| 2048 characters hold every feed address and every account id a target is made of | Open: nothing polls yet. It is settled as the match tracker (#10) and the feeds plugin (#15) store theirs |
| An in-memory store holds few enough rows that an erasure can look through them | Open: no bot runs on the store yet. It is settled as the first one does; if an erasure is felt there, the index of [§6](#6-follow-ups) takes over |
| The 200 rounds of each of the suite's two concurrent cases show an erasure that is done in more than one step | Held on 32 cores, in every run, and in part on 4 ([plan §5.11](plan.md#511-the-contract-suite)), for an erasure in memory. What a run on few cores can miss is a known gap, above |
| A SQLite store can keep the contract as it stands | Open: no SQLite store exists. It is settled when the SQLite storage (#6) runs the suite |
| The cost case's bound of 10 separates a right page from a wrong one for the two new pages too | Held on the machine it was written on: these two pages pass, and so do those the build adds, in the `test` task and in the set's own. A wrong read was tried on the added ones and costs far more than 10 times as much ([`final-implementation.md` §3.4](final-implementation.md#34-what-was-tried-by-hand)). On the CI machines the case of #69 passes ([its consequences, §5](../69-storage-keyed-stores/consequences.md#5-known-gaps)), and the build job runs the cost cases of this change there before the merge |

**The phase design's assumptions** ([architecture §3](../architecture.md#3-assumptions)): one bears on this unit, that
KT-92303's trigger is limited to `suspend inline` functions that return `Result` and that the library publishes none. The
change publishes none: no public function of the package is `inline`.

---

## 6. Follow-ups

**Left by this change** ([plan §4](plan.md#4-non-goals) and [§12](plan.md#12-sequencing-and-follow-ups)), each open, with
its owner:

- **The kinds, with the helpers that build and read their keys:** the match tracker and game news (#10) and the feeds plugin
  (#15).
- **The polling,** with its delays and pause thresholds: the modules that poll (#10, #15), as jobs of the bot runtime (#7).
- **The calls that erase,** and the merge of the plugins' reports: the bot runtime (#7).
- **The durable store:** #6. It reports a row that a name, an id or a value type refuses as `Corrupt`, and tests that.
- **The graduation of `SubscriptionStore` and `UserDataEraser`** from the gate to `@SupportedExtension`, with the four keyed
  stores, once the SQLite storage and an application have built against them: a follow-up of
  [the phase](../consequences.md#6-follow-ups).
- **The graduation of the page helpers,** once the match tracker and the feed poll use them: a follow-up of
  [the phase](../consequences.md#6-follow-ups).
- **The gate test runs again on Kotlin 2.5.0,** because it searches for what the compiler writes. The move is a follow-up
  of [the build skeleton](../../3-phase-1-build-skeleton/consequences.md#6-follow-ups), due before the first release.
- **A warning for an ignored `Result`** and **the rendering of Mermaid on the API pages** stay open as
  [#69 leaves them](../69-storage-keyed-stores/consequences.md#6-follow-ups). No issue holds either yet.
- **An index from a person to their rows,** inside `InMemoryStorage`, if a bot that runs on it holds so many that an erasure
  is felt ([plan §4](plan.md#no-index-from-a-person-to-their-rows)). No signature changes with it.
