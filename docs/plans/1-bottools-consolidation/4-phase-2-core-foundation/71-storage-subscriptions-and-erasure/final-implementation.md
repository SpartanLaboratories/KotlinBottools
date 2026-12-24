# Subscriptions, user-data erasure and page helpers: as built

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#71](https://github.com/SpartanLaboratories/KotlinBottools/issues/71),
  *"Phase 2 · 8 — Subscriptions, atomic erasure and the completed contract suite"*, a sub-issue of
  [#4](https://github.com/SpartanLaboratories/KotlinBottools/issues/4).
- **Plan:** [`plan.md`](plan.md). **Parent design:** unit `storage-subscriptions-and-erasure` of
  [`../architecture.md`](../architecture.md) ([§13.1](../architecture.md#131-the-units), row 8), with the systems it
  implements in [§7.6](../architecture.md#76-storage-ports), [§7.7](../architecture.md#77-inmemorystorage) and
  [§7.8](../architecture.md#78-the-port-contract-suite).
- **Consequences:** [`consequences.md`](consequences.md) holds what the change leaves behind: the known gaps, the outcome
  of the assumptions, and the follow-ups.
- **Research:** the phase's findings on the stores,
  [`../research/storage-port-shapes.md`](../research/storage-port-shapes.md).
- **What this document is:** what the change built and what it measured on its branch,
  `feat/issue-71-subscriptions-and-erasure`, before the landing. Each part names the plan sections it is built to.

---

## 1. What was built

Everything is at version `1.0.0-SNAPSHOT`. Nothing is published.

- **One order of texts and one cut of a time** ([plan §6.1](plan.md#61-storedtextkt-recordedtimekt-and-kvposition)).
  `StoredText` gains the bound of a target, 2048 characters, and the order of texts by their UTF-8 bytes;
  `toWholeMilliseconds` cuts a time to its millisecond. [`consequences.md` §3](consequences.md#3-adoption) names the landed
  code that uses them too.
- **The value types** ([plan §6.2](plan.md#62-the-five-value-types)): `SubscriptionKey`, `SubscriptionSubject`,
  `SubscriptionHealth`, `Subscription` and `DuePosition`.
- **`SubscriptionStore`** ([plan §6.3](plan.md#63-subscriptionstorekt-datasetnamekt-and-pluginkvstorekt)), with the name of
  its data, `DataSetName.Subscriptions`.
- **`UserDataEraser` and `ErasureReport`** ([plan §6.6](plan.md#66-erasurereportkt-and-userdataeraserkt)): the erasure of
  everything the stores hold of a person or a guild, and the count of what went for each dataset.
- **The gate** ([plan §5.10](plan.md#510-the-gate)): both interfaces stand behind `ExperimentalForInheritanceBotToolsApi`,
  and `StoragePortsGateTest` reads the gate of all six ports from their class files.
- **`InMemoryStorage` over all six ports** ([plan §6.4](plan.md#64-subscriptionrowskt),
  [§6.5](plan.md#65-inmemorystoragekt)). The internal `SubscriptionRows` keeps every subscription by its guild, and each one
  that is not paused by its kind in due order.
- **The page helpers** ([plan §6.7](plan.md#67-storagepageskt)): `dueSubscriptionPages`, `guildSubscriptionPages`,
  `pluginEntryPages` and `guildEntryPages`, one for each paged read, behind `ExperimentalBotToolsApi`.
- **The contract suite, completed** ([plan §8.2](plan.md#82-the-contract-suite)): `SubscriptionStoreContract`, 39 cases, and
  `UserDataEraserContract`, 9 cases, join the four landed classes. The component set runs all six, 113 cases, twice: over
  `InMemoryStorage`, and over `SuspendingStorage`, which runs each call on another dispatcher.
- **The other tests** ([plan §8](plan.md#8-the-tests)), listed with the suite's new runs in
  [§3.2](#32-the-test-classes).
- **The landed texts** ([plan §6.8](plan.md#68-landed-texts-that-change)). The KDoc of `StorageException`, `DataSetName` and
  `PluginKvStore` takes in the subscriptions, and the reason of a `@Suppress` stands in one place in every main source
  ([`consequences.md` §3](consequences.md#3-adoption)).
- **The ABI dump** ([plan §6.11](plan.md#611-the-abi-dump-and-the-version)), regenerated.
  [`consequences.md` §1](consequences.md#1-published-artifacts) says what changes in it.
- **The documents** ([plan §6.9](plan.md#69-readme-changelog-and-contributing),
  [§6.10](plan.md#610-the-dated-note-in-the-phase-design)): the README, the changelog, the contributing guide and the dated
  note on the phase design. [`consequences.md` §2](consequences.md#2-blast-radius) says what changes in each.
- **The commit** ([plan §10](plan.md#10-version-control)): `feat(core): add subscription storage and user-data erasure`, with
  the documents of this folder and the dated note. The comments and regions of eleven main files, five test classes and one
  file of the test fixtures were last edited after it and are not in it. Those edits change no signature, no behaviour and
  no assertion.

The code of the main files is the plan's listings. Some of the KDoc says more, or says it otherwise
([Deviations](#the-kdoc-says-more-than-the-plans-text-and-three-more-landed-files-change)).

---

## 2. Acceptance

| Acceptance criterion ([plan §1](plan.md#1-requirements)) | Result |
|---|---|
| The types and ports behave as plan §5 states, and each behaviour has a test in plan §8; what is not automated is named in plan §8.8 | Met: every case plan §8 lists is written and passes, with seven more ([Deviations](#deviations)) |
| The contract classes of all six ports pass over `InMemoryStorage` and over a store that runs every call on another dispatcher | Met: all 113 cases pass over each |
| `./gradlew :bottools-core:check` passes with the dump of plan §6.11 | Met: `apiCheck` passes on the regenerated dump |
| The generated POM and module metadata name no test fixtures and no test library | Met: neither file holds `junit`, `kotlin-test`, `coroutines-test` or `test-fixtures` |
| The documents carry the text of plan §6.9 | Met |

---

## 3. Measurements

### 3.1 The verification runs

The commands of [plan §8.8](plan.md#88-what-to-run-r-1025), run on the final sources. Every one passed.

| Command | Result |
|---|---|
| `./gradlew :bottools-core:check` | the `test` task ran 633 tests in 88 classes, with no failure and no skip; before the change it ran 492 in 81. `apiCheck`, the four detekt tasks, Dokka and the checks of what is published pass |
| the set tasks of `bottools-core`, the integration set's among them | gating 52 tests, component 465, deterministic 82, integration 15, nonfunctional 19; each new class has its result file under its own set |
| `./gradlew :bottools-core:generatePomFileForMavenPublication :bottools-core:generateMetadataFileForMavenPublication` | the two files hold none of `junit`, `kotlin-test`, `coroutines-test` and `test-fixtures` |
| `./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate` | passes; the umbrella's sources jar holds the 26 files of `storage`, and the root API reference has the package's page with one page for each of its 27 public declarations |

### 3.2 The test classes

Seven new classes hold 117 tests, and five landed ones gain 24:

| Set | New classes, with their number of tests | Landed classes that change |
|---|---|---|
| gating | none | `InMemoryStorageGatingTest` (21 to 36) |
| component | the suite over `InMemoryStorage`: `InMemorySubscriptionStoreTest` (39), `InMemoryUserDataEraserTest` (9); the suite over `SuspendingStorage`: `SuspendingSubscriptionStoreTest` (39), `SuspendingUserDataEraserTest` (9); `ErasureReportTest` (5), `StoragePagesTest` (12) | `StoredValuesTest` (7 to 11); `StoragePortsGateTest` (2), over two more interfaces |
| deterministic | `ErasureReportDeterministicTest` (4) | `StoredTextDeterministicTest` (2 to 4), `RecordedTimeDeterministicTest` (2 to 3); `StorageNamesDeterministicTest` (5), over one more name |
| nonfunctional | none | `InMemoryStorageNonFunctionalTest` (2 to 4); `StoredValuesNonFunctionalTest` (2), over the texts of a subscription too |

### 3.3 What the heavier cases cost

Times from the module's `check` and from the set's own task. A case of the suite has two, one over each of the two stores:

| Case | Set | `check` | Set task |
|---|---|---|---|
| a page before 1,000 further rows against the same page before 100,000 | nonfunctional | 0.5 s | 0.7 s |
| a page after 1,000 rows against a page after 100,000 | nonfunctional | 0.6 s | 1.6 s |
| a due page that leaves out 1,000 paused subscriptions against one that leaves out 100,000 | nonfunctional | 0.3 s | 0.6 s |
| 200 rounds of calls from each of eight threads | nonfunctional | 0.1 s | 0.2 s |
| four readers while the data is erased, 200 times | component | 0.1 s, 0.2 s | 0.2 s, 0.1 s |
| four erasures of the same data at once, 200 times | component | 0.1 s, 0.1 s | 0.1 s, 0.1 s |

All 322 tests of the package together take 3.2 s of the `test` task.

### 3.4 What was tried by hand

No test keeps these. Each is the fault that a cost case is written to find, put into `InMemoryStorage` once:

- With a read that walks from the first row up to its position, `a page costs the same however many rows come before it`
  fails for each of the four paged reads. The page of the large store takes 127 to 212 times as long as that of the small
  one.
- With the paused subscriptions kept in the due order and skipped by the read,
  `a due page costs the same however many paused subscriptions it leaves out` fails, at 375 times.

What the suite's two concurrent cases find in an erasure of more than one step is in
[plan §5.11](plan.md#511-the-contract-suite).

---

## Deviations

The code of the main files, the build and the repository's documents are as [the plan](plan.md) states them. Some of the
KDoc says more or says it otherwise, the tests hold seven cases more than [plan §8](plan.md#8-the-tests) lists, and the
commit has another subject.

### The KDoc says more than the plan's text, and three more landed files change

- **Departs from:**
  - [plan §7](plan.md#7-documentation-impact), what each KDoc states;
  - [plan §6.8](plan.md#68-landed-texts-that-change), the KDoc of `InMemoryStorage`;
  - [plan §5.1](plan.md#51-shape) and [§6](plan.md#6-file-by-file-changes), where six landed main files change.
- **As built:** nine landed main files change. `AccountLinkStore.kt`, `GuildSettingStore.kt` and `JobStateStore.kt` are the
  three more, by their KDoc alone. The texts that differ:
  - Each of the six ports says where the work of a call runs: that is the implementation's choice, and the caller resumes in
    its own coroutine context.
  - `AccountLinkStore` says that a linked account can identify a person, and that nothing there encrypts it.
  - `UserDataEraser` says that no call undoes an erasure.
  - `InMemoryStorage` says what a caller meets: a call can be delayed by another one, noticeably by an erasure or by an
    `update` with a slow transform, and it blocks its thread while it waits. The plan's text also says that one call runs at
    a time, and what an erasure looks through.
  - `dueSubscriptionPages` shows one collection as a Mermaid sequence diagram. All four page helpers say that the flow runs
    in the coroutine context of its collector, and name the store whose KDoc draws the scan.
  - `SubscriptionSubject` says what an erasure of the person does, and the internal `SubscriptionRows` what its two reads
    return. The plan's text says where the subject is stored and how the rows are grouped.
  - The operations of `SubscriptionStore` stand in three regions, and `StoredText`, `SubscriptionRows` and `StoragePages`
    have four line comments that their listings lack.
- **Reasoning:** a consumer reads the API reference without the plan, so what a caller relies on stands there: where a call
  runs, how it waits, what identifies a person and what cannot be undone. A KDoc states what a type guarantees, and stays
  true when the way the rows are kept changes. The organisation's Documentation levels page asks for a sequence diagram in
  the source of a coroutine flow that is not trivial.
- **What that part of the plan was based on:** the phase design's ports ([§7.6](../architecture.md#76-storage-ports)) and
  in-memory store ([§7.7](../architecture.md#77-inmemorystorage)); for the scans and their page helpers, the findings on
  paging ([`storage-port-shapes.md` §6.1](../research/storage-port-shapes.md#61-paging)).

### The gating set has three more cases

- **Departs from:** [plan §8.5](plan.md#85-gating-set), which takes `InMemoryStorageGatingTest` from 21 cases to 33.
- **As built:** 36 cases. The three more:
  - `entries and subscriptions are listed by the UTF-8 bytes of their texts`, in each of the four paged reads;
  - `a paused subscription stays paused and listed whatever is recorded for it`, after a success and after a failure;
  - `a stored time holds the whole millisecond it is in`, for `RecordedTime.At`, a next poll time and a due position.
- **Reasoning:** with the plan's cases alone, a break in the order of texts or in the cut of a time would pass the gating
  set, and so would a recording that ends a pause.
- **What that part of the plan was based on:** nothing outside the plan. The behaviours the cases show are the phase
  design's ([§7.6](../architecture.md#76-storage-ports)).

### The cost of a page is measured deep in the data and beside paused subscriptions too

- **Departs from:** [plan §8.6](plan.md#86-nonfunctional-set), which gives `InMemoryStorageNonFunctionalTest` two cases, one
  of them on the cost of a page.
- **As built:** four cases, three of them on the cost of a page. Each compares a small store with one a hundred times as
  large, at the plan's bound of 10, through one helper, `assertCostAlike`:
  - `a page costs the same however many rows come after it`, the plan's case, also times a page of due subscriptions and one
    of a guild's subscriptions that are each read after a position;
  - `a page costs the same however many rows come before it` times a page of each of the four paged reads after a position
    with 1,000 rows up to it, and after one with 100,000;
  - `a due page costs the same however many paused subscriptions it leaves out` times a due read with 1,000 and with
    100,000 paused subscriptions that would come before its page.
- **Reasoning:** a read that walks up to its position, or over the paused subscriptions, costs nothing extra on the pages the
  plan's case times. [§3.4](#34-what-was-tried-by-hand) has what it costs on the new ones.
- **What that part of the plan was based on:** the phase design's sorted maps
  ([§7.7](../architecture.md#77-inmemorystorage)) and its due reads that leave out paused rows
  ([§7.6](../architecture.md#76-storage-ports)).

### The page helpers have two more cases

- **Departs from:** [plan §8.3](plan.md#83-component-set), which gives `StoragePagesTest` 10 cases.
- **As built:** 12 cases. The two more:
  - `what the store throws reaches the collector after the pages before it`, for a cancellation and for another exception;
  - `a buffered collector that records each row meets every row once`.
- **Reasoning:** [plan §5.14](plan.md#514-error-handling-signature-by-signature) has a collection throw what the store
  throws, and [plan §5.8](plan.md#58-the-page-helpers) keeps the positions right when an operator reads ahead. No case of the
  plan shows either.
- **What that part of the plan was based on:** the findings on paging, where the cancellation of a collector propagates
  ([`storage-port-shapes.md` §6.1](../research/storage-port-shapes.md#61-paging)).

### Some tests are arranged and described otherwise

- **Departs from:** [plan §8.2](plan.md#82-the-contract-suite) to [§8.6](plan.md#86-nonfunctional-set).
- **As built:**
  - the companion object of `InMemoryStorageGatingTest` holds four more constants, `NEVER`, `OTHER_KIND`, `LINK` and `ROWS`;
  - the contract classes and the tests have regions and line comments that the plan does not list. In `ErasureReportTest`
    and `StoragePagesTest` some cases stand in another order than in the plan's tables, and in `StoredValuesTest` the region
    of the recorded times is named "Stored times and positions";
  - the KDoc of `StoredTextDeterministicTest` names the order of texts, and that of `RecordedTimeDeterministicTest` the time
    before the epoch. That of `StoragePagesTest` and of `InMemoryStorageNonFunctionalTest` covers the cases above.
- **Reasoning:** every case and assertion of the plan is there as the plan has it. Several of the new gating cases use the
  same rows, account link and key of another kind. A region holds the cases of one behaviour, as in the landed classes; most
  of the comments say why a value is the one to test; and a class's KDoc covers every case it holds.
- **What that part of the plan was based on:** nothing outside the plan: the form of the landed test classes.

### The commit has another subject

- **Departs from:** [plan §10](plan.md#10-version-control), whose subject is
  `feat(core): add subscriptions, user-data erasure and page helpers`.
- **As built:** `feat(core): add subscription storage and user-data erasure`.
- **Reasoning:** the difference is one of wording. The commit holds all that the plan puts into it, the page helpers among it,
  and the changelog's entry names them.
- **What that part of the plan was based on:** nothing outside the plan.
