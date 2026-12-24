# The keyed stores: as built

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#69](https://github.com/SpartanLaboratories/KotlinBottools/issues/69),
  *"Phase 2 · 6 — Storage failure kinds, the keyed stores, InMemoryStorage and the contract suite"*, a sub-issue of
  [#4](https://github.com/SpartanLaboratories/KotlinBottools/issues/4).
- **Plan:** [`plan.md`](plan.md). **Parent design:** unit `storage-keyed-stores` of
  [`../architecture.md`](../architecture.md) ([§13.1](../architecture.md#131-the-units), row 6), with the systems it
  implements in [§7.6](../architecture.md#76-storage-ports), [§7.7](../architecture.md#77-inmemorystorage) and
  [§7.8](../architecture.md#78-the-port-contract-suite).
- **Consequences:** [`consequences.md`](consequences.md) holds what the change leaves behind: the known gaps, the outcome of
  the assumptions, and the follow-ups.
- **Research:** the phase's findings on the stores,
  [`../research/storage-port-shapes.md`](../research/storage-port-shapes.md), on the test fixtures,
  [`../research/contract-suite-packaging.md`](../research/contract-suite-packaging.md), and on the gate,
  [`../research/implementation-opt-in-and-binary-surface.md`](../research/implementation-opt-in-and-binary-surface.md).
- **What this document is:** what the change built and what it measured on its branch, `feat/issue-69-keyed-stores`, before
  the landing. Each part names the plan sections it is built to.

---

## 1. What was built

Everything is at version `1.0.0-SNAPSHOT`. Nothing is published.

- **The build** ([plan §6.1](plan.md#61-the-build)). `bottools-core` applies `java-test-fixtures`, the first module to do so,
  and declares the JUnit API, `kotlin("test")` and `kotlinx-coroutines-test` for its fixtures.
- **`DataSetName` and `StorageException`** ([plan §6.2](plan.md#62-datasetnamekt-and-storageexceptionkt)): the name of a set
  of stored data, in the names' grammar at a bound of 67 characters; and the base of every failure a store returns, with its
  six kinds `NotFound`, `Conflict`, `Busy`, `SchemaTooNew`, `Corrupt` and `Unexpected`.
- **The rule for stored texts and the value types** ([plan §6.3](plan.md#63-storedtextkt-and-recordedtimekt) to
  [§6.5](plan.md#65-kvownerkt-kvkeykt-and-kventrykt)): the internal `StoredText`, which refuses a text that a store could not
  return as it was given; and `RecordedTime`, `AccountLink`, `GuildSetting`, `JobState`, `KvOwner`, `KvKey` and `KvEntry`.
- **The four stores** ([plan §6.6](plan.md#66-pagingkt-and-the-four-stores)): `AccountLinkStore`, `GuildSettingStore`,
  `JobStateStore` and `PluginKvStore`, each behind `ExperimentalForInheritanceBotToolsApi`, a gate that
  `StoragePortsGateTest` reads from their class files; and `MAX_PAGE_LIMIT`.
- **`InMemoryStorage`** ([plan §6.7](plan.md#67-inmemorystoragekt)): the four stores over maps in memory and one lock. It
  orders names by their natural order, ids by their signed `value` and a plugin's texts by their UTF-8 bytes.
- **The contract suite** ([plan §8.2](plan.md#82-the-contract-suite)): one abstract class for each store, 65 cases in all, in
  the module's test fixtures. The component set runs it twice: over `InMemoryStorage`, and over the test store
  `SuspendingStorage`, which runs each call on another dispatcher.
- **The other tests** ([plan §8](plan.md#8-the-tests)), listed with the suite's runs in [§3.2](#32-the-new-test-classes).
  Five existing tests read class files through one shared helper, `classFileText`, in place of their own copies
  ([plan §6.8](plan.md#68-the-five-tests-that-read-class-bytes)).
- **The ABI dump** ([plan §6.11](plan.md#611-the-abi-dump-and-the-version)): `bottools-core.api` grows from 261 to 499 lines.
  No line is removed or changed.
- **The documents** ([plan §6.9](plan.md#69-readme-changelog-and-contributing),
  [§6.10](plan.md#610-the-dated-note-in-the-phase-design)): the README's list, the changelog's new entry and one sentence of
  its entry on test fixtures, the contributing guide's module row, and the dated note on the phase design's
  [§7.6](../architecture.md#76-storage-ports).
- **The commit** ([plan §10](plan.md#10-version-control)): `feat(core): add the keyed stores and the in-memory store`, with
  the documents of this folder and the dated note. The comments of five main files, and the comments, regions and import
  groups of six test classes and five files of the test fixtures, were last edited after it and are not in it. So was the
  order of the cases in `InMemoryStorageGatingTest`. Those edits change no signature, no behaviour and no assertion.

The code of the sixteen main files is the plan's listings. `DataSetName.kt` has one import more, for a link in its KDoc. The
comments say more than the plan's text
([Deviations](#the-comments-say-more-than-the-plans-text-and-two-stand-above-the-kdoc)).

---

## 2. Acceptance

| Acceptance criterion ([plan §1](plan.md#1-requirements)) | Result |
|---|---|
| The types and stores behave as plan §5 states, and each behaviour has a test in plan §8; what is not automated is named in plan §8.8 | Met: every case plan §8 lists is written and passes, with 29 more ([Deviations](#deviations)) |
| The suite passes over `InMemoryStorage` and over a store that runs every call on another dispatcher | Met: all 65 cases pass over each |
| `./gradlew :bottools-core:check` passes with the dump of plan §6.11, `verifyNoPublishedTestFixtures` and `detektTestFixtures` among its checks | Met: `apiCheck` passes on the dump of 499 lines, and `detektTestFixtures` passes with no suppression in the suite |
| The generated POM and module metadata name no test fixtures and no test library | Met: neither file holds `junit`, `kotlin-test`, `coroutines-test` or `test-fixtures` |
| The documents carry the text of plan §6.9 | Met |

---

## 3. Measurements

### 3.1 The verification runs

The commands of [plan §8.8](plan.md#88-what-to-run-r-1025), run on the final sources. Every one passed.

| Command | Result |
|---|---|
| `./gradlew :bottools-core:check` | the `test` task ran 492 tests in 81 classes, with no failure and no skip; before the change it ran 311 in 62. `apiCheck`, the four detekt tasks, Dokka and the checks of what is published pass |
| the five set tasks of `bottools-core` | gating 37 tests, component 348, deterministic 75, integration 15, nonfunctional 17; each new class has its result file under its own set |
| `./gradlew :bottools-core:generatePomFileForMavenPublication :bottools-core:generateMetadataFileForMavenPublication` | the two files hold none of `junit`, `kotlin-test`, `coroutines-test` and `test-fixtures` |
| `./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate` | passes; the umbrella's sources jar holds the sixteen files of `storage`, and the root API reference has the package's page with one page for each of its 15 public declarations |

### 3.2 The new test classes

Nineteen classes, 181 tests:

| Set | Classes, with their number of tests |
|---|---|
| gating | `InMemoryStorageGatingTest` (21) |
| component | `DataSetNameTest` (3), `StorageExceptionTest` (4), `StoragePortsGateTest` (2), `StoredValuesTest` (7); the suite over `InMemoryStorage`: `InMemoryAccountLinkStoreTest` (15), `InMemoryGuildSettingStoreTest` (11), `InMemoryJobStateStoreTest` (14), `InMemoryPluginKvStoreTest` (25); the suite over `SuspendingStorage`: `SuspendingAccountLinkStoreTest` (15), `SuspendingGuildSettingStoreTest` (11), `SuspendingJobStateStoreTest` (14), `SuspendingPluginKvStoreTest` (25) |
| deterministic | `StorageNamesDeterministicTest` (5), `StoredTextDeterministicTest` (2), `PageLimitDeterministicTest` (1), `RecordedTimeDeterministicTest` (2) |
| nonfunctional | `InMemoryStorageNonFunctionalTest` (2), `StoredValuesNonFunctionalTest` (2) |

### 3.3 What the heavier cases cost

Times from the module's `check` and from the set's own task:

| Case, in the nonfunctional set | `check` | Set task |
|---|---|---|
| a page before 1,000 further entries against the same page before 100,000 | 0.2 s | 0.3 s |
| 200 rounds of calls from each of eight threads | 0.1 s | 0.1 s |

The first case asserts that the page of the large store takes at most 10 times as long as that of the small one. A passing
run prints neither time nor their ratio. All 181 tests together take 1.4 s of the `test` task.

### 3.4 What was tried by hand

No test keeps these ([plan §8.8](plan.md#88-what-to-run-r-1025)). Each was tried once on the classes as built, from
`bottools-data-sqlite`, the next module to use the suite:

- With `testImplementation(testFixtures(project(":bottools-core")))` and one subclass for each store, the suite's 65 cases
  pass over `InMemoryStorage`. The account links went through a class of that module that opts in and delegates to the store.
- A class that implements one of the four stores, or delegates to one, without the opt-in does not compile. The compiler
  prints the marker's message. Calling the stores needs no opt-in there.

---

## Deviations

The code of the main files, the build and the repository's documents are as [the plan](plan.md) states them. The tests hold
more than [plan §8](plan.md#8-the-tests) lists. The comments say more than [plan §7](plan.md#7-documentation-impact) asks
for, and two of them stand in another place.

### The gating set has seventeen more cases

- **Departs from:** [plan §8.5](plan.md#85-gating-set), which gives `InMemoryStorageGatingTest` four cases.
- **As built:** seventeen more smoke cases:
  - `account links are listed by user and by game` calls `linksOf` and `linksFor`;
  - `a guild's settings and entries are listed` calls `settingsOf` and `entriesOfGuild`;
  - `a text and a page limit outside their rules are refused` gives a store a value that holds U+0000, a key an empty text
    and a scan a limit of 0;
  - `a dataset name is made for a plugin and read from text` calls `DataSetName.ofPlugin` and `parse`;
  - `a busy store's failure says how long the call waited` reads a `StorageException.Busy`;
  - `the other failure kinds carry what they say` reads the properties of `Conflict`, `SchemaTooNew` and `Corrupt`, and the
    cause of `Unexpected`;
  - `a blank reason, a blank detail and a negative count of failures are refused` builds a `Conflict`, a `Corrupt` and a
    `JobState` with them;
  - `a job's state holds the time of its start and no other` compares a whole `JobState`, with `RecordedTime.At` and
    `NotYet`;
  - `a plugin's entries of every kind of owner come in order on the largest page` stores one entry for each case of `KvOwner`
    and reads them with `MAX_PAGE_LIMIT`;
  - `a dataset name sorts and prints as its text` uses the three constants;
  - `the stored values are equal by what they hold and print no stored text` covers the five value types that carry a text;
  - `stored values that hold something else are not equal` compares two of each of those types that differ in their text, and
    `RecordedTime.NotYet` with an `At`;
  - `owners built apart are equal when they are the same owner and only then` covers the four cases of `KvOwner`;
  - `a failure and a success each change the whole of a job's state as they should` compares the whole `JobState` after a
    failure, a success and another failure;
  - `a plugin's scan goes on after its position, up to its limit` and
    `a guild's scan goes on after its position, up to its limit and the guild's last entry` read further pages, beside
    entries of another guild and another plugin;
  - `a miss names the data it was looked for in` reads the `dataSet` of a `NotFound` from each store.
- **Reasoning:** with the plan's cases alone, a break in any of these would pass the gating set. With them, every failure
  kind has a gating case, and every operation of the four stores has one that asserts what it returns or stores. The one
  exception is `PluginKvStore.read`, of which the set asserts the miss and not the value it finds. What the set leaves to the
  component set is in [`consequences.md` §5](consequences.md#5-known-gaps).
- **What that part of the plan was based on:** nothing outside the plan. The behaviours the cases show are the phase design's
  ([§7.6](../architecture.md#76-storage-ports), [§7.7](../architecture.md#77-inmemorystorage)).

### Three contracts have more cases

- **Departs from:** [plan §8.2](plan.md#82-the-contract-suite), 59 cases.
- **As built:** 65 cases, which run twice. Three of the new ones remove something from a store that holds nothing, and expect
  `Result.success(false)`:
  - `AccountLinkStoreContract`: `unlink for a user who never linked an account removes nothing`;
  - `GuildSettingStoreContract`: `clear for a guild that never had a setting removes nothing`;
  - `PluginKvStoreContract`: `remove for a plugin that never had an entry removes nothing`.

  Three more, in `PluginKvStoreContract`, hold a guild's scan to what the plan's cases hold a plugin's scan to:
  - `a guild's scan goes on after an entry that is gone`;
  - `an entry written during a guild's scan is met when it comes after the position`;
  - `a guild's page returned before a write does not change with it`.
- **Reasoning:** the plan's cases remove from a user, guild or plugin that was written before, and `InMemoryStorage` has
  another path for one that never was. A store can read a guild's page by another query than a plugin's, so a break in one of
  them does not show in the other.
- **What that part of the plan was based on:** the phase design's list of what the suite pins beyond the happy paths
  ([§7.8](../architecture.md#78-the-port-contract-suite)), and the one in the findings
  ([`storage-port-shapes.md` §6.7](../research/storage-port-shapes.md#67-what-the-contract-suite-pins-beyond-the-happy-paths)).

### The values' component test has one more case

- **Departs from:** [plan §8.3](plan.md#83-component-set), `StoredValuesTest`.
- **As built:** `a value prints its type and every property but a stored text` compares the whole `toString` of
  `AccountLink`, `GuildSetting`, `JobState`, `KvKey`, `KvEntry`, `KvOwner.Guild`, `KvOwner.User`, `KvOwner.Member` and
  `RecordedTime.At`.
- **Reasoning:** the plan tests that no stored text is printed, which a `toString` that prints nothing would pass.
- **What that part of the plan was based on:** the phase design's value types, whose `toString` is written out
  ([§7.6](../architecture.md#76-storage-ports)).

### The deterministic set has five more cases, in two new classes and one that the plan lists

- **Departs from:** [plan §8.4](plan.md#84-deterministic-set).
- **As built:**
  - `PageLimitDeterministicTest`, new, one case: `requirePageLimit` accepts 1 and 1000, and refuses 0 and 1001 with its
    message;
  - `RecordedTimeDeterministicTest`, new, two cases: `RecordedTime.At` drops the part of a time below a millisecond, and
    keeps a time beyond a `Long` of milliseconds at its bound;
  - `StorageNamesDeterministicTest`, two more cases: the texts `DataSetName.parse` reads and refuses, 67 and 68 characters
    among them, and the order `compareTo` gives.
- **Reasoning:** each is a pure function of its input, and the set pins such functions at their edges.
- **What that part of the plan was based on:** the phase design's page limit from 1 to a maximum, its times in whole
  milliseconds and its dataset names ([§7.6](../architecture.md#76-storage-ports)).

### The comments say more than the plan's text, and two stand above the KDoc

- **Departs from:**
  - [plan §7](plan.md#7-documentation-impact), what each KDoc states;
  - the line comments of the listings in [plan §6.7](plan.md#67-inmemorystoragekt) and [§8.1](plan.md#81-shared-support);
  - [plan §6](plan.md#6-file-by-file-changes), which puts a class's KDoc above the reason for its `@Suppress`.
- **As built:**
  - Four KDocs state more than plan §7 lists:
    - `AccountLink` says that an account identifies a person, and `KvEntry` that a value can be a secret. Both say that
      neither the type nor a store's contract encrypts it.
    - `StorageException.Busy` says that how long a call may wait is the store's own bound, which no store interface states. A
      store without a bound, such as `InMemoryStorage`, never returns this kind.
    - `PluginKvStore` names the other three stores and what implements all four. It shows a scan of two pages, with an entry
      written between them, as a Mermaid sequence diagram, which the API pages print as its source text
      ([`consequences.md` §5](consequences.md#5-known-gaps)). Its `update` has a `@throws` for whatever the transform throws.
  - `InMemoryStorage` has four line comments that its listing lacks: on the opt-in, on where each of the two scans starts,
    and on the order of the texts' bytes. `ContractSupport` has one, and the suite and the tests have line comments and
    regions that the plan does not list.
  - The reason for the `@Suppress` stands above the KDoc in `StorageException.kt` and `InMemoryStorage.kt`. The plan puts it
    between the KDoc and the annotation, as `failure/BotToolsException.kt` has it. That file, `EventCatalogue.kt`,
    `EventFields.kt` and `Results.kt` keep it there, so the module holds both orders
    ([`consequences.md` §6](consequences.md#6-follow-ups)).
- **Reasoning:** the code is the plan's. A consumer reads the API reference without the plan, so what a stored account or
  value can reveal, and which stores can be busy, stand there. The organisation's Documentation levels page asks for a
  sequence diagram in the source of a coroutine flow that is not trivial. With the reason above it, a KDoc stands directly
  over the annotations and the class it documents.
- **What that part of the plan was based on:**
  - for the scans, the phase design's paging ([§7.6](../architecture.md#76-storage-ports)) and the findings'
    ([`storage-port-shapes.md` §6.1](../research/storage-port-shapes.md#61-paging));
  - for `Busy`, the phase design's failure kinds ([§7.6](../architecture.md#76-storage-ports)) and the findings'
    ([`storage-port-shapes.md` §6.5](../research/storage-port-shapes.md#65-failure-kinds));
  - for the place of the two comments, the order `failure/BotToolsException.kt` already had.
