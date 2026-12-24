# Subscriptions, user-data erasure, page helpers and the completed contract suite

## Association

- **Covers:** [SpartanLaboratories/KotlinBottools#71](https://github.com/SpartanLaboratories/KotlinBottools/issues/71),
  *"Phase 2 · 8 — Subscriptions, atomic erasure and the completed contract suite"*, a sub-issue of
  [#4](https://github.com/SpartanLaboratories/KotlinBottools/issues/4), *"Phase 2 — Core foundation: ids, failures,
  settings, storage ports and configuration"*.
- **Architecture:** [`../architecture.md`](../architecture.md), the phase design, unit
  `storage-subscriptions-and-erasure` ([§13.1](../architecture.md#131-the-units), row 8), with the systems it implements
  in [§7.6](../architecture.md#76-storage-ports), [§7.7](../architecture.md#77-inmemorystorage) and
  [§7.8](../architecture.md#78-the-port-contract-suite), the package in [§5.1](../architecture.md#51-packages), the
  edges in [§5.2](../architecture.md#52-dependency-direction), the tiers in
  [§5.3](../architecture.md#53-what-the-unit-exposes-and-at-which-tier) and
  [§10](../architecture.md#10-extension-and-stability), the seams in [§8](../architecture.md#8-interactions), the
  attachment points in [§9](../architecture.md#9-integration-with-existing-systems-and-adoption) and the risks in
  [§14](../architecture.md#14-risks-at-the-systems-level).
- **Research:** this unit has no research of its own; it rests on the phase's,
  [`../research/README.md`](../research/README.md).
- **Branch:** `feat/issue-71-subscriptions-and-erasure`, cut from `main`; this plan is committed on it with the work it
  describes ([§10](#10-version-control)).
- **What this plans:** in `bottools-core`, package `com.spartanlabs.bottools.storage`: `SubscriptionStore` with
  `SubscriptionKey`, `SubscriptionSubject`, `SubscriptionHealth`, `Subscription` and `DuePosition`; `UserDataEraser` and
  `ErasureReport`; the `Flow` page helpers; `InMemoryStorage` over all six ports; the two remaining classes of the
  contract suite; the tests; the README, CHANGELOG and CONTRIBUTING lines that describe all of it; and two moved
  comments.
- **Status:** planning only.
- **Version:** unchanged, `1.0.0-SNAPSHOT`; nothing is published.

---

## 1. Requirements

**Goals.**

1. `bottools-core` exposes in `com.spartanlabs.bottools.storage`: `SubscriptionStore` with its value types,
   `DataSetName.Subscriptions`, `UserDataEraser`, `ErasureReport`, and the page helpers `dueSubscriptionPages`,
   `guildSubscriptionPages`, `pluginEntryPages` and `guildEntryPages`.
2. `InMemoryStorage` implements all six ports: the four stores it holds today, `SubscriptionStore` and `UserDataEraser`.
3. Every operation of a port is `suspend`, is one complete unit of work, and returns a `Result` whose failure is a
   `StorageException`. No signature holds a JDA, `java.sql` or serialization type, a transaction or a clock.
4. The contract suite has one class for each of the six ports. `InMemoryStorage` passes all six, which meets the first
   done-when of [#4](https://github.com/SpartanLaboratories/KotlinBottools/issues/4).
5. No message and no `toString` of a type here holds a target, a cursor, an error or a pause reason.
6. The comment that gives the reason of a `@Suppress` stands in one place in every main source: between the KDoc and the
   annotation, directly above the line it explains.

**What the subscriptions do.**

- **Subscribing** takes an optional starting cursor, empty unless one is given. It is stored for a new row and ignored
  for a row that is there. Subscribing again changes nothing: person, cursor, health and pause stay.
- **A target** has 1 to 2048 characters, counted as Unicode code points. The bound may be raised later and is never
  lowered. A cursor, an error and a pause reason have no length limit and may be empty. None of these texts is printed
  by a `toString` or held by a failure, because a feed's address can carry credentials.
- **A recorded success and a recorded failure** both set the time of the last poll. Only a success sets the time of the
  last success, replaces the cursor and ends the failures. A success clears the stored last error.
- **A pause** keeps its reason as the row's last error ([the parent architecture,
  §8.4](../../architecture.md#84-a-feed-poll-that-posts-new-items)). Only `resume` ends a pause; a recorded success does
  not. The pause threshold is at least 1.
- **`resume(key, nextPollAt)`** takes the next poll time, so whoever resumes a row says when it is polled next. It
  clears the stored last error.
- **A change to a row that is not there.** `recordSuccess`, `recordFailure`, `pause` and `resume` return
  `NotFound(DataSetName.Subscriptions)` and never create the row, so a poll that was under way cannot bring back a row
  that was removed or erased.
- **Due order** is `(nextPollAt, guild, channel, target)`, with paused rows left out. A guild's list includes paused
  rows, ordered `(channel, kind, target)`. Ids compare as signed `Long`s, times by milliseconds, kinds and targets by
  their UTF-8 bytes.
- **Rows during a due scan.** A row whose next poll time does not change, and that is neither paused nor removed, is
  returned exactly once. A row recorded during the scan with a next poll time that is already due is met again when its
  new place is after the position.

**What an erasure does.**

- `eraseUser` removes the person's account links, every subscription about them in any guild, and every plugin entry
  they own, alone or as a member of a guild.
- `eraseGuild` removes the guild's subscriptions, its settings, and the plugin entries that the guild or its members
  own. Account links belong to no guild and stay.
- A report always holds the fixed datasets of its operation, with zeros: account links and subscriptions for a person;
  subscriptions and guild settings for a guild. A plugin's dataset appears only when something of it was removed. Job
  states never appear.

**What the page helpers do.** All four paged reads have one: a kind's due subscriptions, a guild's subscriptions, a
plugin's entries, and a plugin's entries in a guild. Each reads 100 elements a page unless another size is given, emits
each non-empty page as a success, and on a failure emits it once and ends. Each collection starts over.

**Two landed sentences** of the KDoc in `StorageException.kt` become untrue with this change and are corrected in it
([§6.8](#68-landed-texts-that-change)).

**Acceptance criteria.**

- The types and ports behave as [§5](#5-design) states, and each behaviour has a test in [§8](#8-the-tests); what is not
  automated is named in [§8.8](#88-what-to-run-r-1025).
- The contract classes of all six ports pass over `InMemoryStorage` and over a store that runs every call on another
  dispatcher.
- `./gradlew :bottools-core:check` passes with the dump of [§6.11](#611-the-abi-dump-and-the-version).
- The generated POM and module metadata name no test fixtures and no test library.
- The documents carry the text of [§6.9](#69-readme-changelog-and-contributing).

---

## 2. Current state

### 2.1 Baseline

The baseline is `main` at `beedfda`, after pull request #84, which landed the keyed stores
([their plan](../69-storage-keyed-stores/plan.md), [as built](../69-storage-keyed-stores/final-implementation.md)).

- `bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/` holds 16 files: `StorageException`, `DataSetName`,
  the four stores `AccountLinkStore`, `GuildSettingStore`, `JobStateStore` and `PluginKvStore` with their value types,
  and `InMemoryStorage`. `bottools-core/api/bottools-core.api` has 499 lines.
- `:bottools-core:test` runs 492 tests in 81 classes: gating 37, component 348, deterministic 75, integration 15,
  nonfunctional 17 ([measured](../69-storage-keyed-stores/final-implementation.md#31-the-verification-runs)).
- `InMemoryStorage.kt:43` implements the four stores. One lock (`:46`) guards maps grouped by user, guild, job and
  plugin (`:49-52`), and every operation goes through `atomically` (`:225-228`), which checks cancellation and takes the
  lock.
- A plugin's entries are ordered by `KvPosition` (`InMemoryStorage.kt:241-268`), which compares the UTF-8 bytes of a
  key's text in its own way (`:243`, `:254`). No other definition of the text order exists.
- `StoredText.requireKey` (`StoredText.kt:39`) has one bound, `KEY_MAX_LENGTH = 256` (`:14`). `RecordedTime.At` cuts a
  time to whole milliseconds in place (`RecordedTime.kt:26`). `requirePageLimit` (`Paging.kt:12`) checks a page's limit.
- `DataSetName.kt:62-69` holds the constants `AccountLinks`, `GuildSettings` and `JobStates`.
- The suite has four contract classes. Its shared support is in `ContractSupport.kt:29-70`; the refused limits, the
  ordered texts and the page reader that a second paged contract needs are private to `PluginKvStoreContract.kt`
  (`:417`, `:421`, `:433`). `SuspendingStorage.kt:38` runs the four stores on another dispatcher.
- `StoragePortsGateTest.kt:29-34` lists the four interfaces.
- The reason of a `@Suppress` stands above the KDoc in two files only: `storage/StorageException.kt` (the comment on
  line 14, the annotation on line 31) and `storage/InMemoryStorage.kt` (the comment on line 26, the annotation on line
  39). It already stands between the KDoc and the annotation, or directly above the annotation of a declaration without
  KDoc, in `failure/BotToolsException.kt:21-22`, `logging/EventCatalogue.kt:28-29`, `logging/EventFields.kt:66-67`,
  `result/Results.kt:132-134`, `logging/EventLog.kt:167-169` and the test sources
  (`support/bottools/text/IdCodecKind.kt:25-26`, `component/bottools/text/TextCodecsListTest.kt:108-109`).
- `bottools-core/build.gradle.kts:9` declares kotlinx-coroutines as `api`, so `Flow` may be in a public signature. No
  build file changes and no dependency is added.
- The ABI validator leaves out what `@ExperimentalBotToolsApi` marks
  (`build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts:42`).

### 2.2 Outside-world facts this unit rests on

| Fact | Source |
|---|---|
| A scan that goes on after the last row it read skips no row when rows leave the filter during the scan; one that counts an offset does. A due scan is such a scan, because each recorded row leaves it | [`storage-port-shapes.md`](../research/storage-port-shapes.md#f1-offset-paging-skips-rows-when-the-scan-itself-changes-the-filter-keyset-paging-does-not-consensus-with-an-inference-for-this-case) F1 |
| Equal due times are common, so a due order needs the key as a tiebreaker; and a position taken from a row read again after its recording resumes past unread rows | [`storage-port-shapes.md`](../research/storage-port-shapes.md#5-pitfalls-and-regrets) §5 |
| A short page ends a keyset scan; a full last page costs at most one more read | [`storage-port-shapes.md`](../research/storage-port-shapes.md#f5-a-short-page-ends-a-keyset-scan-the-cost-of-the-extra-empty-page-is-one-indexed-read-inference) F5 |
| The compiler refuses a suspension point inside `synchronized` | [`storage-port-shapes.md`](../research/storage-port-shapes.md#f6-the-compiler-enforces-no-suspension-while-holding-a-jvm-lock-consensus-compiler-source) F6 |
| A call from a cancelled coroutine can be made to apply nothing; one cancelled while it runs may have been applied | [`storage-port-shapes.md`](../research/storage-port-shapes.md#f7-cancellation-of-a-port-call-a-pre-cancelled-call-applies-nothing-a-call-cancelled-in-flight-may-still-have-been-applied-consensus-library-kdoc-with-an-inference-about-sqlite) F7 |
| SQLite compares texts by their UTF-8 bytes, `String.compareTo` by UTF-16 units. U+FF5E sorts before U+1F600 by the first and after it by the second | [`storage-port-shapes.md`](../research/storage-port-shapes.md#f11-text-order-differs-between-kotlin-and-sqlite-and-so-does-what-the-same-order-means-consensus-both-documents) F11 |
| An erasure can rely only on a stored person. A person named inside a target can be found only by knowing how every kind writes it | [`storage-port-shapes.md`](../research/storage-port-shapes.md#64-subscription-kinds-keys-and-the-user-a-row-is-about) §6.4 |
| An erasure report with its fixed datasets always present, summed per dataset, shows that no store was left out | [`storage-port-shapes.md`](../research/storage-port-shapes.md#66-the-erasure-report) §6.6 |
| `Instant.toEpochMilliseconds()` drops the part below a millisecond and stops at the bounds of a `Long`. Its documentation says "toward zero"; its code takes the earlier millisecond before the epoch too, so one nanosecond before the epoch gives `-1` | [`Instant.kt` at v2.5.0-RC](https://github.com/JetBrains/kotlin/blob/v2.5.0-RC/libraries/stdlib/src/kotlin/time/Instant.kt), [`time-types.md`](../research/time-types.md#5-pitfalls-and-regrets) §5 |
| `Math.addExact` throws `ArithmeticException` when a sum passes an `Int` | [`Math.addExact`](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Math.html#addExact%28int,int%29) |
| The block of a cold flow does not run until the flow is collected, and each collector starts a new run of it | [Cold flows](https://kotlinlang.org/docs/coroutines-flow.html#cold-flows) |
| `buffer` runs the code before it in another coroutine, which can then run ahead of the collector | [`buffer`](https://kotlinlang.org/api/kotlinx.coroutines/kotlinx-coroutines-core/kotlinx.coroutines.flow/buffer.html) |
| `@SubclassOptInRequired` is stable at Kotlin 2.5 and the ABI dump does not record it | [`implementation-opt-in-and-binary-surface.md`](../research/implementation-opt-in-and-binary-surface.md#f1-subclassoptinrequired-is-stable-at-kotlin-25-it-was-experimental-until-210-established-consensus-stdlib-source-at-v250-rc) F1, [F3](../research/implementation-opt-in-and-binary-surface.md#f3-binary-compatibility-validator-0182-and-the-gate-established-source-at-the-tag-plus-measured) |
| Explicit API mode, Dokka and the ABI validator leave the test fixtures alone, and the fixtures see the module's `internal` declarations | [`contract-suite-packaging.md`](../research/contract-suite-packaging.md#f1-the-kotlin-plugin-wires-the-three-compilations-established-consensus-source-at-the-tag-plus-observed) F1, [F2](../research/contract-suite-packaging.md#f2-explicit-api-mode-does-not-reach-testfixtures-established-consensus-source-at-the-tag-plus-observed), [F5](../research/contract-suite-packaging.md#f5-dokka-suppresses-non-main-compilations-by-default-established-consensus-source-at-the-tag-plus-observed), [F6](../research/contract-suite-packaging.md#f6-the-validator-dumps-main-only-established-consensus-source-at-the-tag-plus-observed) |

---

## 3. Assumptions

| Assumption | If it turns out false |
|---|---|
| Kotlin 2.5.0 writes the gate into a class file as the 2.5.0-RC compiler does | The gate test fails on the move to 2.5.0 and its two searched names change |
| 2048 characters hold every feed address and every account id a target is made of | The bound is raised in a later release, which refuses nothing that was accepted before |
| An in-memory store holds few enough rows that an erasure can look through them | An index from a person to their rows is added inside `InMemoryStorage`; no signature changes |
| The 200 rounds of each of the suite's two concurrent cases show an erasure that is done in more than one step ([§5.11](#511-the-contract-suite)) | The cases pass a store that erases in steps, and the number of rounds, or of callers at once, grows |
| A SQLite store can keep the contract as it stands: the orders of [§5.5](#55-order-and-pages), each transition and each erasure in one transaction. This rests on the sources of [§2.2](#22-outside-world-facts-this-unit-rests-on), not on a run | The SQLite storage ([#6](https://github.com/SpartanLaboratories/KotlinBottools/issues/6)) meets it when it runs the suite, and the contract changes before the first release |
| The cost case's bound of 10 separates a right page from a wrong one for the two new pages too | The case fails with no defect, and its batch grows |

---

## 4. Non-goals

### No kinds and no helpers that build keys

Core holds no list of subscription kinds. The module that polls a kind defines its constant and the helpers that build
and read its keys: the match tracker and game news
([#10](https://github.com/SpartanLaboratories/KotlinBottools/issues/10)) and the feeds plugin
([#15](https://github.com/SpartanLaboratories/KotlinBottools/issues/15)).

### No durable store

The SQLite storage is [#6](https://github.com/SpartanLaboratories/KotlinBottools/issues/6).

### No polling, delays or scheduling

A store records what it is told. Computing the next poll time, choosing the threshold and running the pollers belong to
the bot runtime ([#7](https://github.com/SpartanLaboratories/KotlinBottools/issues/7)) and the modules that poll.

### No typed settings and no configuration

They are [#70](https://github.com/SpartanLaboratories/KotlinBottools/issues/70) and
[#72](https://github.com/SpartanLaboratories/KotlinBottools/issues/72).

### No published test fixtures

Publishing the suite is Phase 18 ([#17](https://github.com/SpartanLaboratories/KotlinBottools/issues/17)).

### No index from a person to their rows

An erasure in memory looks through the rows ([§5.9](#59-the-in-memory-store)). An index would be state of
`InMemoryStorage` alone, and can be added without changing a signature.

### No total in the report

What a person is shown is the count of each dataset
([the parent architecture, §8.5](../../architecture.md#85-delete-my-data)). A caller that wants a sum adds `counts`.

### No helpers for the lists that are not paged

The settings of a guild, the links of a user and the links of a set of users are read whole.

### No erasure of what a bot or a plugin keeps outside these stores

A plugin erases that itself and adds its own report with `plus`. The calls belong to the bot runtime
([#7](https://github.com/SpartanLaboratories/KotlinBottools/issues/7)).

---

## 5. Design

### 5.1 Shape

Ten new main files in `com.spartanlabs.bottools.storage`:

| File | Declares | Tier |
|---|---|---|
| `SubscriptionKey.kt` | `class SubscriptionKey`, what one row is stored under, and the position of a guild's list | Stable Core |
| `SubscriptionSubject.kt` | `sealed interface SubscriptionSubject`, the person a row is about, if any | Stable Core |
| `SubscriptionHealth.kt` | `class SubscriptionHealth`, how the polling of a row has gone | Stable Core |
| `Subscription.kt` | `class Subscription`, one stored row | Stable Core |
| `DuePosition.kt` | `class DuePosition`, the position of a due read | Stable Core |
| `SubscriptionStore.kt` | `interface SubscriptionStore` | Stable Core to call, Experimental to implement |
| `ErasureReport.kt` | `class ErasureReport` | Stable Core |
| `UserDataEraser.kt` | `interface UserDataEraser` | Stable Core to call, Experimental to implement |
| `StoragePages.kt` | the four page helpers, one private function and one private constant | Experimental |
| `SubscriptionRows.kt` | `internal class SubscriptionRows`, the subscriptions of an `InMemoryStorage` | internal |

Six landed files change: `StoredText.kt`, `RecordedTime.kt`, `DataSetName.kt` (`Subscriptions`, Stable Core),
`StorageException.kt` (KDoc and a comment), `PluginKvStore.kt` (KDoc) and `InMemoryStorage.kt`.

"Experimental to implement" means behind `ExperimentalForInheritanceBotToolsApi`; the page helpers are behind
`@ExperimentalBotToolsApi`, because nothing has polled through them yet.

- The package keeps its edges: `annotation`, `failure`, `id` and kotlinx-coroutines.
- `UserDataEraser` is a port of its own because it spans every store.
- The page helpers are extension functions and never members, so no implementation can make them behave otherwise.
- No public function is `inline`, and `Result<T>` is written out in each operation.

### 5.2 One text rule, one order, one time rule

Each of the three has one definition, which every store in this package uses.

- **Texts.** `StoredText` gains `TARGET_MAX_LENGTH = 2048` and a `maxLength` parameter on `requireKey`, whose default
  stays `KEY_MAX_LENGTH`. A target follows the rule for a key's text with its own bound; a cursor, an error and a pause
  reason are only checked for U+0000 and unpaired surrogates.
- **Order.** `StoredText.ORDER` compares two texts by their UTF-8 bytes, each taken as unsigned. `KvPosition` and both
  orders of `SubscriptionRows` use it.
- **Times.** `Instant.toWholeMilliseconds()` in `RecordedTime.kt` cuts a time to what a store keeps. `RecordedTime.At`,
  `SubscriptionHealth.nextPollAt` and `DuePosition.dueAt` use it, so a value read back equals the value that was stored.
  The part below a millisecond is dropped, so a time before the epoch becomes the whole millisecond before it, and a
  time beyond a `Long` of milliseconds stops at its bound.

### 5.3 The values

The value types are final classes with written-out `equals`, `hashCode` and `toString`, never `data class`es, so each
can gain a property in a feature release. They hold only `val`s, and equality is by every property.

| Type | Holds | Checked at construction | Left out of `toString` |
|---|---|---|---|
| `SubscriptionKey` | `guild`, `channel`, `kind`, `target` | `target` by the key rule, at 2048 | `target` |
| `SubscriptionSubject` | `Nobody`, or `User(user)` | nothing | nothing |
| `SubscriptionHealth` | `lastPolledAt`, `lastSucceededAt`, `nextPollAt`, `consecutiveFailures`, `lastError`, `paused` | the count is not negative; `lastError` is storable | `lastError` |
| `Subscription` | `key`, `subject`, `cursor`, `health` | `cursor` is storable | `cursor`; the key and the health print without their texts |
| `DuePosition` | `dueAt`, `key` | nothing beyond the key's own | the key prints without its target |
| `ErasureReport` | `counts` | no count is negative | nothing |

- **`SubscriptionKey`** is also the position of a guild's list, whose order uses only the key's parts.
- **`SubscriptionSubject`** is sealed, because a store keeps exactly these two cases. It is a part of the row and not of
  the key: a row that is about a person names them here, because an erasure finds rows by it and never reads a target.
- **`SubscriptionHealth.nextPollAt`** is an `Instant` and not a `RecordedTime`, because every row has one from the
  start. An empty `lastError` means there is none, as an empty cursor means there is none.
- **`Subscription.duePosition`** is computed from `health.nextPollAt` and the key. A caller takes it from the row as the
  page returned it, before recording for that row: the position of a row read again after its recording lies further on,
  so it skips rows.

### 5.4 Transitions

A row changes only through named operations. Each is one step, and the subject never changes.

| Operation | `lastPolledAt` | `lastSucceededAt` | `nextPollAt` | `consecutiveFailures` | `lastError` | `paused` | `cursor` | Returns |
|---|---|---|---|---|---|---|---|---|
| `subscribe` of a new row | `NotYet` | `NotYet` | the given one | 0 | empty | no | the given one, empty by default | `Result<Subscription>`, the row |
| `subscribe` of a row that is there | unchanged | unchanged | unchanged | unchanged | unchanged | unchanged | unchanged | `Result<Subscription>`, the row as it was |
| `recordSuccess(key, now, nextPollAt, cursor)` | `At(now)` | `At(now)` | the given one | 0 | empty | unchanged | the given one | `Result<Unit>` |
| `recordFailure(key, now, nextPollAt, error, pauseAfter)` | `At(now)` | unchanged | the given one | one more | `error` | yes when it already was, or when the new count reaches `pauseAfter` | unchanged | `Result<Subscription>`, the updated row |
| `pause(key, reason)` | unchanged | unchanged | unchanged | unchanged | `reason` | yes | unchanged | `Result<Unit>` |
| `resume(key, nextPollAt)` | unchanged | unchanged | the given one | 0 | empty | no | unchanged | `Result<Unit>` |

- `recordSuccess` on a paused row clears the reason and leaves the row paused. `recordFailure` on a paused row replaces
  the reason with the error and leaves it paused.
- `recordFailure` counts and pauses in one step, so no other call sees a row at its threshold and not paused. It returns
  the updated row, so a caller sees the first failure and the pause without a second read.
- Pausing a paused row again replaces the reason. Resuming a row that is not paused does the same as resuming a paused
  one.
- Arguments are checked before the row is looked up, so a wrong one is refused whether or not the row is there.
- `subscribe` keeps a row that is there, so a second import cannot reset a cursor that polling has moved on.

```mermaid
stateDiagram-v2
    [*] --> Polled: subscribe
    Polled --> Polled: recordSuccess, resume, recordFailure below pauseAfter
    Polled --> Paused: pause, or recordFailure that reaches pauseAfter
    Paused --> Paused: pause, recordSuccess, recordFailure
    Paused --> Polled: resume
    Polled --> [*]: unsubscribe, erasure
    Paused --> [*]: unsubscribe, erasure
```

### 5.5 Order and pages

| Read | Returns | Order | Position |
|---|---|---|---|
| `subscriptionsDue(kind, now, after, limit)` | the rows of the kind that are not paused and whose `nextPollAt` is at or before `now` | by `nextPollAt`, then guild, channel and target | `DuePosition` |
| `subscriptionsOf(guild, after, limit)` | every row of the guild, paused ones included | by channel, then kind, then target | `SubscriptionKey` |

- Ids are ordered by their signed `Long`, times by their milliseconds, kinds and targets by their UTF-8 bytes.
- `limit` runs from 1 to `MAX_PAGE_LIMIT`. `after` is exclusive, its row may be gone meanwhile, and it is usable after a
  restart. A position of another guild in a guild's list, or of another kind in a due read, is refused with
  `IllegalArgumentException`.
- A page shorter than `limit` is the last, and a full page may be the last too.
- A subscription made during a scan is met when it comes after the position. Each page is one step; a scan is no
  snapshot.
- A guild's list is ordered by parts that never change, so within one scan a row is returned at most once, and one that
  stays for the whole scan exactly once.
- A due order holds the next poll time, which a recording changes. A row whose next poll time does not change, and that
  is neither paused nor removed, is returned exactly once. A row recorded during the scan with a next poll time that is
  already due is met again when its new place is after the position. One whose new place is before the position is not
  met again in that scan.
- Each page of one due scan is read with the same `now`, so the set of due rows does not grow with the clock.

```mermaid
sequenceDiagram
    participant P as Poller
    participant S as SubscriptionStore
    Note over S: a, b and c are due at now, in this order
    P->>S: subscriptionsDue(kind, now, limit = 2)
    S-->>P: a, b
    Note over P: the next position is b.duePosition, from b as the page returned it
    P->>S: recordSuccess(a.key, now, later, cursor)
    P->>S: recordFailure(b.key, now, later, error, pauseAfter)
    P->>S: subscriptionsDue(kind, now, after = position, limit = 2)
    S-->>P: c
    Note over P: shorter than the limit, so the last page
```

### 5.6 Erasure

`eraseUser` and `eraseGuild` are each one step over every store that the same storage keeps: no other call sees a part
of the data gone and a part still there.

| Erasure | Removes | Fixed datasets of its report |
|---|---|---|
| `eraseUser(user)` | the person's account links; every subscription whose subject is the person, in any guild; every plugin entry whose owner is `User(user)` or `Member(…, user)` | `core.account_links`, `core.subscriptions` |
| `eraseGuild(guild)` | the guild's subscriptions; its settings; every plugin entry whose owner is `Guild(guild)` or `Member(guild, …)` | `core.subscriptions`, `core.guild_settings` |

- An erasure finds data by who it belongs to, never by reading a text.
- A plugin's dataset, `kv.<pluginId>`, is in a report only when something of that plugin was removed. Job states belong
  to no person and no guild, and never appear.
- What a plugin keeps elsewhere it erases itself and adds its own report with `plus`.
- What is written after an erasure is new data.

```mermaid
sequenceDiagram
    participant P as Poller
    participant S as Storage
    participant C as Command that erases
    P->>S: subscriptionsDue(kind, now, limit)
    S-->>P: a row about the person
    Note over P: the poll is under way
    C->>S: eraseUser(user)
    S-->>C: ErasureReport
    P->>S: recordSuccess(row.key, now, nextPollAt, cursor)
    S-->>P: failure, NotFound of core.subscriptions
    Note over S: nothing is written, so the row stays gone
```

### 5.7 The report

- `ErasureReport(counts)` keeps a copy of `counts`, sorted by dataset name, that nobody can change. It prints alike for
  equal counts, and `Empty` can be shared.
- A negative count is refused with `IllegalArgumentException`.
- `plus` sums the counts per dataset, keeps every name of both reports, changes neither, and throws
  `ArithmeticException` past an `Int`. `Empty` changes nothing it is added to.
- There is no total: what a person is shown is the count of each dataset.

### 5.8 The page helpers

`dueSubscriptionPages`, `guildSubscriptionPages`, `pluginEntryPages` and `guildEntryPages` are extension functions that
return `Flow<Result<List<T>>>`. All four go through one private function.

- The size is checked at the call, not when the flow is collected.
- The flow is cold: nothing is read before it is collected, and each collection starts over.
- The position is taken from a page before the page is emitted, so a collector may record the rows it was given.
- The next page is read only when the collector is done with the last one. An operator that buffers the flow reads
  ahead; the positions stay right.
- A non-empty page is emitted as a success. No empty page is emitted. A page shorter than the size ends the flow.
- A failure is emitted once and ends the flow.

### 5.9 The in-memory store

`InMemoryStorage` implements the six ports with one lock, so each call, an erasure included, is one step for every
other.

- The subscriptions are in `SubscriptionRows`, two groups of sorted maps: every row by guild in the order of a guild's
  list, and the rows that are not paused by kind in the order of a due read. A page starts at its position and reads no
  further than its last row, and a paused row costs a due read nothing.
- A change replaces the row: it leaves both groups and enters them again, so a changed next poll time or pause moves it.
- `eraseGuild` takes the guild's groups of subscriptions and settings whole. Both erasures look through every plugin
  entry, and `eraseUser` through every subscription too, so their time grows with them, and other calls wait meanwhile.
  The KDoc of `InMemoryStorage` says so.
- An emptied group keeps its empty map.

The alternatives to one lock are weighed in the phase design's [§7.7](../architecture.md#77-inmemorystorage).

### 5.10 The gate

`SubscriptionStore` and `UserDataEraser` carry `@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)`,
as the four stores do. Each is a plain interface. Implementing or delegating needs `@OptIn` on the class; calling,
passing and mocking need nothing. Neither the compiler nor the ABI dump notices when the annotation goes, so
`StoragePortsGateTest` reads each port's class file for it.

### 5.11 The contract suite

- `SubscriptionStoreContract` and `UserDataEraserContract` join the four classes in the test fixtures, in the same form:
  one abstract class for a port, a protected abstract factory, every test on its own store, and no test that waits for
  time to pass.
- `UserDataEraserContract` needs all six ports over one set of data, which `StorageUnderTest` holds. It fits one object
  that implements every port as well as a store for each.
- `UserDataEraserContract` has two cases on real threads, and each fills and erases one storage 200 times:
  - Four readers go round and round while the data is erased. One that looks between two steps of an erasure finds
    something there after something else is gone.
  - Four callers erase the same data at once. One removes all of it and the others find nothing, so steps that
    interleave show, and so does a report that counts what another call removed.

  Both depend on timing. An in-memory erasure split into two locked steps failed both cases in every run on 32 cores; on
  4 cores the first case caught it in nine runs of ten and the second in four of ten. Each takes about 0.2 seconds.
- `LIMITS_OUT_OF_RANGE`, `TEXTS_IN_ORDER` and the page reader `pages` move from `PluginKvStoreContract` to
  `ContractSupport.kt`, where both paged contracts use them.
- The component set runs each class twice, over `InMemoryStorage` and over `SuspendingStorage`.

### 5.12 Stages

Each stage leaves the build green. A stage that adds a public declaration that the dump records (s1, s2, s3) ends by
regenerating the ABI dump with `./gradlew :bottools-core:apiDump` and reviewing it. A KDoc links to no declaration of a
later stage, because Dokka fails on a link that does not resolve: the KDoc names such a declaration in plain text until
the stage that adds it, which also turns the earlier mentions into links.

| id | name | brief | kind | steps |
|---|---|---|---|---|
| s1 | Texts, times and values | Stores cut a time and order texts in one way, and the values of a subscription check themselves when they are made | work | rules: the text and time rules; values: the five value types; checks: their component and deterministic tests |
| s2 | Subscriptions | The subscription store exists, and the in-memory store keeps its contract, on the caller's thread and on another | work | port: SubscriptionStore, its dataset name and the comments that change; memory: SubscriptionRows and InMemoryStorage; suite: the shared support and SubscriptionStoreContract; runs: SuspendingStorage and the two runners |
| s3 | Erasure | All of a person's or a guild's data is removed in one step, and a report says what went | work | port: ErasureReport and UserDataEraser; memory: InMemoryStorage as an eraser; suite: StorageUnderTest, UserDataEraserContract, SuspendingStorage and its two runners; report: the report's tests |
| s4 | Page helpers | Every paged list can be read as a Flow of pages | work | helpers: StoragePages.kt; tests: StoragePagesTest |
| s5 | Gate, smoke and load | No port can lose its gate unnoticed, and the in-memory store holds up under threads and size | work | gate: the gate test's list; smoke: the gating cases; load: the nonfunctional cases |
| s6 | Documents and comments | The repository's documents describe what was added, and the reason of each suppression stands in one place | work | documents: README.md, CHANGELOG.md and CONTRIBUTING.md; comments: the two reasons that move |
| s7 | Proof | The module, what it publishes and the API reference pass with the change | check | core: check bottools-core; sets: run each set's task; publication: read the generated POM and module metadata; reference: check the umbrella's jars and the aggregated reference |

Where each test file goes, and what a file that changes in more than one stage gains in each:

- **s1:** `StoredValuesTest` (the five value types), `StoredTextDeterministicTest`, `RecordedTimeDeterministicTest`.
  `InMemoryStorage.kt`: `KvPosition` only.
- **s2:** `ContractSupport.kt`, `PluginKvStoreContract.kt`, `SubscriptionStoreContract.kt`, `SuspendingStorage.kt`
  (`SubscriptionStore`, and its KDoc), `InMemorySubscriptionStoreTest`, `SuspendingSubscriptionStoreTest`,
  `StorageNamesDeterministicTest`. `InMemoryStorage.kt`: `SubscriptionStore`.
- **s3:** `StorageUnderTest.kt`, `UserDataEraserContract.kt`, `SuspendingStorage.kt` (`UserDataEraser`),
  `InMemoryUserDataEraserTest`, `SuspendingUserDataEraserTest`, `ErasureReportTest`, `ErasureReportDeterministicTest`,
  `StoredValuesTest` (`ErasureReport`). `InMemoryStorage.kt`: `UserDataEraser`, and its KDoc.
- **s4:** `StoragePagesTest`.
- **s5:** `StoragePortsGateTest`, `InMemoryStorageGatingTest`, `InMemoryStorageNonFunctionalTest`,
  `StoredValuesNonFunctionalTest`.
- **s6:** `InMemoryStorage.kt` and `StorageException.kt`: the two comments only.

### 5.13 Logging

A store logs nothing: the caller holds the failure and knows how grave it is. No event name is added.

### 5.14 Error handling, signature by signature

An expected failure of an operation is in its `Result`; a wrong argument throws. Cancellation reaches a caller as a
throw and is never captured. No main code unwraps a `Result` to drop its failure: `changeRow` maps a found row, and the
page helpers read the elements of a page only to find the next position and pass the `Result` on unchanged.

"Durable" below means `Busy`, `Corrupt`, `SchemaTooNew` and `Unexpected`, which a durable store can return from any call
and `InMemoryStorage` never does. Every operation of a port also throws `CancellationException` for a cancelled caller.

| Signature | On failure | Expected failures | Programmer errors | Where a `Result` is unwrapped |
|---|---|---|---|---|
| `SubscriptionKey(…)` | throws `IllegalArgumentException`, never holding `target` | none | a target that is empty, over 2048 characters or not storable | — |
| `SubscriptionSubject`'s cases | cannot fail | — | — | — |
| `SubscriptionHealth(…)` | throws `IllegalArgumentException` | none | a negative count; an error that is not storable | — |
| `Subscription(…)` | throws `IllegalArgumentException` | none | a cursor that is not storable | — |
| `Subscription.duePosition`, `DuePosition(…)` | cannot fail | — | — | — |
| `equals`, `hashCode`, `toString` of every value type | cannot fail | — | — | — |
| `ErasureReport(counts)` | throws `IllegalArgumentException` | none | a negative count | — |
| `ErasureReport.plus(other)` | throws `ArithmeticException` | none | a sum past an `Int` | — |
| `ErasureReport.Empty` | cannot fail | — | — | — |
| `StoredText.requireKey(text, what, maxLength)` (internal) | throws `IllegalArgumentException`, never holding `text` | none | a text that breaks the rule | — |
| `StoredText.ORDER`, `Instant.toWholeMilliseconds()` (internal) | cannot fail | — | — | — |
| `subscribe(key, subject, nextPollAt, cursor)` | `Result.failure`; throws `IllegalArgumentException` | durable | a cursor that is not storable | by the caller |
| `unsubscribe(key)` | `Result.failure` | durable | none | by the caller |
| `SubscriptionStore.read(key)` | `Result.failure` | `NotFound`; durable | none | by the caller |
| `subscriptionsOf(guild, after, limit)` | `Result.failure`; throws `IllegalArgumentException` | durable | a `limit` out of range; an `after` of another guild | by the caller |
| `subscriptionsDue(kind, now, after, limit)` | `Result.failure`; throws `IllegalArgumentException` | durable | a `limit` out of range; an `after` of another kind | by the caller |
| `recordSuccess(key, now, nextPollAt, cursor)` | `Result.failure`; throws `IllegalArgumentException` | `NotFound`; durable | a cursor that is not storable | by the caller |
| `recordFailure(key, now, nextPollAt, error, pauseAfter)` | `Result.failure`; throws `IllegalArgumentException` | `NotFound`; durable | an error that is not storable; a `pauseAfter` below 1 | by the caller |
| `pause(key, reason)` | `Result.failure`; throws `IllegalArgumentException` | `NotFound`; durable | a reason that is not storable | by the caller |
| `resume(key, nextPollAt)` | `Result.failure` | `NotFound`; durable | none | by the caller |
| `eraseUser(user)`, `eraseGuild(guild)` | `Result.failure` | durable | none | by the caller |
| the four page helpers | the call throws `IllegalArgumentException`; a collection emits the failure once and ends, and throws what the store throws | those of the read | a `pageSize` out of range | by the collector |
| `SubscriptionRows`' functions (internal) | do not fail | — | — | — |
| `changeRow(key, change)` (private) | returns a `Result` with `NotFound` for a row that is not there | a miss | none | by nobody; it is passed on |
| `removeEntries(erased)`, `neverPolled(nextPollAt)` (private) | cannot fail | — | — | — |

---

## 6. File-by-file changes

Main paths are under `bottools-core/src/main/kotlin/com/spartanlabs/bottools/`, fixtures paths under
`bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/`, and test paths under
`bottools-core/src/test/kotlin/com/spartanlabs/testing/`. The tests are specified in [§8](#8-the-tests).

| File | Change | Stage |
|---|---|---|
| `storage/StoredText.kt`, `storage/RecordedTime.kt` | the target's bound, the text order, the time rule | s1 |
| `storage/SubscriptionKey.kt`, `SubscriptionSubject.kt`, `SubscriptionHealth.kt`, `Subscription.kt`, `DuePosition.kt` | new | s1 |
| `storage/SubscriptionStore.kt`, `storage/SubscriptionRows.kt` | new | s2 |
| `storage/DataSetName.kt`, `storage/PluginKvStore.kt` | `Subscriptions`; KDoc | s2 |
| `storage/StorageException.kt` | KDoc; the moved comment | s2, s6 |
| `storage/ErasureReport.kt`, `storage/UserDataEraser.kt` | new | s3 |
| `storage/InMemoryStorage.kt` | `KvPosition`; `SubscriptionStore`; `UserDataEraser` and KDoc; the moved comment | s1, s2, s3, s6 |
| `storage/StoragePages.kt` | new | s4 |
| `bottools-core/api/bottools-core.api` | regenerated | s1, s2, s3 |
| fixtures `storage/ContractSupport.kt`, `PluginKvStoreContract.kt` | the shared constants and page reader | s2 |
| fixtures `storage/SubscriptionStoreContract.kt` | new | s2 |
| fixtures `storage/StorageUnderTest.kt`, `UserDataEraserContract.kt` | new | s3 |
| `support/bottools/storage/SuspendingStorage.kt` | the two new ports | s2, s3 |
| `component/bottools/storage/InMemorySubscriptionStoreTest.kt`, `SuspendingSubscriptionStoreTest.kt` | new | s2 |
| `component/bottools/storage/InMemoryUserDataEraserTest.kt`, `SuspendingUserDataEraserTest.kt`, `ErasureReportTest.kt`, `deterministic/bottools/storage/ErasureReportDeterministicTest.kt` | new | s3 |
| `component/bottools/storage/StoragePagesTest.kt` | new | s4 |
| `component/bottools/storage/StoredValuesTest.kt` | the new value types | s1, s3 |
| `deterministic/bottools/storage/StoredTextDeterministicTest.kt`, `RecordedTimeDeterministicTest.kt` | the new rules | s1 |
| `deterministic/bottools/storage/StorageNamesDeterministicTest.kt` | the new dataset name | s2 |
| `component/bottools/storage/StoragePortsGateTest.kt`, `gating/bottools/storage/InMemoryStorageGatingTest.kt`, `nonfunctional/bottools/storage/InMemoryStorageNonFunctionalTest.kt`, `StoredValuesNonFunctionalTest.kt` | the new ports and types | s5 |
| `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md` | as [§6.9](#69-readme-changelog-and-contributing) | s6 |
| the phase design, [`../architecture.md`](../architecture.md) | the dated note of [§6.10](#610-the-dated-note-in-the-phase-design) | none; it rides with the change |

The listings below leave KDoc out; [§7](#7-documentation-impact) says what it holds. Their line comments go into the
files. Main source files carry the repository's `//region` import layout.

### 6.1 `StoredText.kt`, `RecordedTime.kt` and `KvPosition`

`ORDER` encodes both texts and compares the bytes. `requireKey` keeps its two-argument callers.

`storage/StoredText.kt`, the whole file:

```kotlin
package com.spartanlabs.bottools.storage

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Arrays
//endregion

internal object StoredText {

    const val KEY_MAX_LENGTH: Int = 256

    const val TARGET_MAX_LENGTH: Int = 2048

    val ORDER: Comparator<String> =
        Comparator { one, other -> Arrays.compareUnsigned(one.toByteArray(), other.toByteArray()) }

    fun requireStorable(text: String, what: String) {
        // codePoints joins a surrogate pair into one code point, so a surrogate it returns is unpaired.
        require(text.codePoints().noneMatch { it == 0 || it in SURROGATES }) {
            "$what must not hold U+0000 or an unpaired surrogate"
        }
    }

    fun requireKey(text: String, what: String, maxLength: Int = KEY_MAX_LENGTH) {
        requireStorable(text, what)
        require(text.codePointCount(0, text.length) in 1..maxLength) {
            "$what must be 1 to $maxLength characters long"
        }
    }

    private val SURROGATES = 0xD800..0xDFFF
}
```

`storage/RecordedTime.kt`: the property `At.time` becomes the first line below, and the function follows the interface.

```kotlin
        public val time: Instant = time.toWholeMilliseconds()
```

```kotlin
internal fun Instant.toWholeMilliseconds(): Instant = Instant.fromEpochMilliseconds(toEpochMilliseconds())
```

`storage/InMemoryStorage.kt`: `import java.util.Arrays` goes, and `KvPosition` and the comment above it become the
following. It keeps its text as a `String` and orders it by `StoredText.ORDER`; `user` loses `private`, because an
erasure reads it from s3 on.

```kotlin
// Where an entry stands in the scan of its plugin: by guild, then user, then text. An id the owner lacks counts as 0,
// which no id is.
private class KvPosition(val guild: Long, val user: Long, private val text: String) : Comparable<KvPosition> {
    constructor(key: KvKey) : this(guildOf(key.owner), userOf(key.owner), key.text)

    override fun compareTo(other: KvPosition): Int = ORDER.compare(this, other)

    private companion object {
        val ORDER: Comparator<KvPosition> = compareBy<KvPosition> { it.guild }
            .thenBy { it.user }
            .thenBy(StoredText.ORDER) { it.text }

        fun guildOf(owner: KvOwner): Long = when (owner) {
            KvOwner.Global, is KvOwner.User -> 0
            is KvOwner.Guild -> owner.guild.value
            is KvOwner.Member -> owner.guild.value
        }

        fun userOf(owner: KvOwner): Long = when (owner) {
            KvOwner.Global, is KvOwner.Guild -> 0
            is KvOwner.User -> owner.user.value
            is KvOwner.Member -> owner.user.value
        }
    }
}
```

### 6.2 The five value types

Each checks its own text in `init`, so no store and no caller can hold a value with a text that breaks its rule.

```kotlin
package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.SubscriptionKind
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

public class SubscriptionKey(
    public val guild: GuildId,
    public val channel: ChannelId,
    public val kind: SubscriptionKind,
    public val target: String,
) {

    init {
        StoredText.requireKey(target, "A target", StoredText.TARGET_MAX_LENGTH)
    }

    override fun equals(other: Any?): Boolean = other is SubscriptionKey &&
        guild == other.guild &&
        channel == other.channel &&
        kind == other.kind &&
        target == other.target

    override fun hashCode(): Int = Objects.hash(guild, channel, kind, target)

    override fun toString(): String = "SubscriptionKey(guild=$guild, channel=$channel, kind=$kind)"
}
```

```kotlin
package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.UserId
//endregion

public sealed interface SubscriptionSubject {

    public data object Nobody : SubscriptionSubject

    public class User(public val user: UserId) : SubscriptionSubject {

        override fun equals(other: Any?): Boolean = other is User && user == other.user

        override fun hashCode(): Int = user.hashCode()

        override fun toString(): String = "User(user=$user)"
    }
}
```

```kotlin
package com.spartanlabs.bottools.storage

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Instant
//endregion

public class SubscriptionHealth(
    public val lastPolledAt: RecordedTime,
    public val lastSucceededAt: RecordedTime,
    nextPollAt: Instant,
    public val consecutiveFailures: Int,
    public val lastError: String,
    public val paused: Boolean,
) {

    public val nextPollAt: Instant = nextPollAt.toWholeMilliseconds()

    init {
        require(consecutiveFailures >= 0) { "The consecutive failures must not be negative" }
        StoredText.requireStorable(lastError, "An error")
    }

    override fun equals(other: Any?): Boolean = other is SubscriptionHealth &&
        lastPolledAt == other.lastPolledAt &&
        lastSucceededAt == other.lastSucceededAt &&
        nextPollAt == other.nextPollAt &&
        consecutiveFailures == other.consecutiveFailures &&
        lastError == other.lastError &&
        paused == other.paused

    override fun hashCode(): Int =
        Objects.hash(lastPolledAt, lastSucceededAt, nextPollAt, consecutiveFailures, lastError, paused)

    override fun toString(): String =
        "SubscriptionHealth(lastPolledAt=$lastPolledAt, lastSucceededAt=$lastSucceededAt, nextPollAt=$nextPollAt, " +
            "consecutiveFailures=$consecutiveFailures, paused=$paused)"
}
```

```kotlin
package com.spartanlabs.bottools.storage

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

public class Subscription(
    public val key: SubscriptionKey,
    public val subject: SubscriptionSubject,
    public val cursor: String,
    public val health: SubscriptionHealth,
) {

    init {
        StoredText.requireStorable(cursor, "A cursor")
    }

    public val duePosition: DuePosition get() = DuePosition(health.nextPollAt, key)

    override fun equals(other: Any?): Boolean = other is Subscription &&
        key == other.key &&
        subject == other.subject &&
        cursor == other.cursor &&
        health == other.health

    override fun hashCode(): Int = Objects.hash(key, subject, cursor, health)

    override fun toString(): String = "Subscription(key=$key, subject=$subject, health=$health)"
}
```

```kotlin
package com.spartanlabs.bottools.storage

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Instant
//endregion

public class DuePosition(dueAt: Instant, public val key: SubscriptionKey) {

    public val dueAt: Instant = dueAt.toWholeMilliseconds()

    override fun equals(other: Any?): Boolean = other is DuePosition && dueAt == other.dueAt && key == other.key

    override fun hashCode(): Int = Objects.hash(dueAt, key)

    override fun toString(): String = "DuePosition(dueAt=$dueAt, key=$key)"
}
```

### 6.3 `SubscriptionStore.kt`, `DataSetName.kt` and `PluginKvStore.kt`

In the two paged reads, `after` has a default and stands before `limit`, which has none, as in `PluginKvStore`. A caller
that leaves `after` out names `limit`.

```kotlin
package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.SubscriptionKind
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Instant
//endregion

@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface SubscriptionStore {

    public suspend fun subscribe(
        key: SubscriptionKey,
        subject: SubscriptionSubject,
        nextPollAt: Instant,
        cursor: String = "",
    ): Result<Subscription>

    public suspend fun unsubscribe(key: SubscriptionKey): Result<Boolean>

    public suspend fun read(key: SubscriptionKey): Result<Subscription>

    public suspend fun subscriptionsOf(
        guild: GuildId,
        after: SubscriptionKey? = null,
        limit: Int,
    ): Result<List<Subscription>>

    public suspend fun subscriptionsDue(
        kind: SubscriptionKind,
        now: Instant,
        after: DuePosition? = null,
        limit: Int,
    ): Result<List<Subscription>>

    public suspend fun recordSuccess(
        key: SubscriptionKey,
        now: Instant,
        nextPollAt: Instant,
        cursor: String,
    ): Result<Unit>

    public suspend fun recordFailure(
        key: SubscriptionKey,
        now: Instant,
        nextPollAt: Instant,
        error: String,
        pauseAfter: Int,
    ): Result<Subscription>

    public suspend fun pause(key: SubscriptionKey, reason: String): Result<Unit>

    public suspend fun resume(key: SubscriptionKey, nextPollAt: Instant): Result<Unit>
}
```

`storage/DataSetName.kt` gains one constant after `JobStates`:

```kotlin
        public val Subscriptions: DataSetName = DataSetName("core.subscriptions")
```

`storage/PluginKvStore.kt` changes in its KDoc alone ([§6.8](#68-landed-texts-that-change)).

### 6.4 `SubscriptionRows.kt`

It is not thread-safe; `InMemoryStorage` calls it under its lock. `put` removes the row of the same key first, so a
changed due time never leaves the old entry behind.

```kotlin
package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.SubscriptionKind
import com.spartanlabs.bottools.id.UserId
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.TreeMap
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Instant
//endregion

internal class SubscriptionRows {

    // Every row, grouped by the guild it is listed and erased with, in the order of a guild's list.
    private val rows = HashMap<GuildId, TreeMap<SubscriptionKey, Subscription>>()

    // The rows that are not paused, grouped by the kind they are read with, in the order of a due read.
    private val unpaused = HashMap<SubscriptionKind, TreeMap<DuePosition, Subscription>>()

    operator fun get(key: SubscriptionKey): Subscription? = rows[key.guild]?.get(key)

    fun put(row: Subscription) {
        remove(row.key)
        rows.getOrPut(row.key.guild) { TreeMap(LIST_ORDER) }[row.key] = row
        if (!row.health.paused) unpaused.getOrPut(row.key.kind) { TreeMap(DUE_ORDER) }[row.duePosition] = row
    }

    fun remove(key: SubscriptionKey): Boolean {
        val row = rows[key.guild]?.remove(key) ?: return false

        unpaused[key.kind]?.remove(row.duePosition)
        return true
    }

    fun removeOf(guild: GuildId): Int {
        val removed = rows.remove(guild).orEmpty().values

        removed.forEach { unpaused[it.key.kind]?.remove(it.duePosition) }
        return removed.size
    }

    fun removeAbout(user: UserId): Int {
        val subject = SubscriptionSubject.User(user)
        val removed = rows.values.flatMap { ofGuild -> ofGuild.values.filter { it.subject == subject } }

        removed.forEach { remove(it.key) }
        return removed.size
    }

    fun ofGuild(guild: GuildId, after: SubscriptionKey?, limit: Int): List<Subscription> =
        rows[guild].after(after).take(limit).toList()

    fun due(kind: SubscriptionKind, now: Instant, after: DuePosition?, limit: Int): List<Subscription> =
        unpaused[kind].after(after).takeWhile { it.health.nextPollAt <= now }.take(limit).toList()

    // The rows that follow [start], or every row without one. They are read as a sequence, because asking the view for
    // its size would walk every row after [start].
    private fun <P : Any> TreeMap<P, Subscription>?.after(start: P?): Sequence<Subscription> = when {
        this == null -> emptySequence()
        start == null -> values.asSequence()
        else -> tailMap(start, false).values.asSequence()
    }

    private companion object {
        val LIST_ORDER: Comparator<SubscriptionKey> = compareBy<SubscriptionKey> { it.channel.value }
            .thenBy { it.kind }
            .thenBy(StoredText.ORDER) { it.target }

        val DUE_ORDER: Comparator<DuePosition> = compareBy<DuePosition> { it.dueAt }
            .thenBy { it.key.guild.value }
            .thenBy { it.key.channel.value }
            .thenBy(StoredText.ORDER) { it.key.target }
    }
}
```

### 6.5 `InMemoryStorage.kt`

**In s2** it gains `import com.spartanlabs.bottools.id.SubscriptionKind`, `SubscriptionStore` in its supertype list,
and, below the field `entries`:

```kotlin
    private val subscriptions = SubscriptionRows()
```

The region below follows the region of the plugins' entries. `subscribe` builds its row before it takes the lock, so a
cursor that breaks its rule is refused for a row that is there too. The other operations that take a text or a number
check it before `changeRow`, for the same reason.

```kotlin
    //region Subscriptions
    override suspend fun subscribe(
        key: SubscriptionKey,
        subject: SubscriptionSubject,
        nextPollAt: Instant,
        cursor: String,
    ): Result<Subscription> {
        // Built before the lookup, so that a cursor which breaks its rule is refused for a row that is there too.
        val added = Subscription(key, subject, cursor, neverPolled(nextPollAt))

        return atomically { Result.success(subscriptions[key] ?: added.also { subscriptions.put(it) }) }
    }

    override suspend fun unsubscribe(key: SubscriptionKey): Result<Boolean> = atomically {
        Result.success(subscriptions.remove(key))
    }

    override suspend fun read(key: SubscriptionKey): Result<Subscription> = atomically {
        subscriptions[key].orNotFound(DataSetName.Subscriptions)
    }

    override suspend fun subscriptionsOf(
        guild: GuildId,
        after: SubscriptionKey?,
        limit: Int,
    ): Result<List<Subscription>> {
        requirePageLimit(limit)
        require(after == null || after.guild == guild) { "The position is from the scan of another guild" }

        return atomically { Result.success(subscriptions.ofGuild(guild, after, limit)) }
    }

    override suspend fun subscriptionsDue(
        kind: SubscriptionKind,
        now: Instant,
        after: DuePosition?,
        limit: Int,
    ): Result<List<Subscription>> {
        requirePageLimit(limit)
        require(after == null || after.key.kind == kind) { "The position is from the scan of another kind" }

        return atomically { Result.success(subscriptions.due(kind, now, after, limit)) }
    }

    override suspend fun recordSuccess(
        key: SubscriptionKey,
        now: Instant,
        nextPollAt: Instant,
        cursor: String,
    ): Result<Unit> {
        StoredText.requireStorable(cursor, "A cursor")

        return changeRow(key) { before ->
            val health = SubscriptionHealth(
                lastPolledAt = RecordedTime.At(now),
                lastSucceededAt = RecordedTime.At(now),
                nextPollAt = nextPollAt,
                consecutiveFailures = 0,
                lastError = "",
                paused = before.health.paused,
            )

            Subscription(key, before.subject, cursor, health)
        }.map { }
    }

    override suspend fun recordFailure(
        key: SubscriptionKey,
        now: Instant,
        nextPollAt: Instant,
        error: String,
        pauseAfter: Int,
    ): Result<Subscription> {
        require(pauseAfter >= 1) { "The number of failures that pauses is at least 1, not $pauseAfter" }
        StoredText.requireStorable(error, "An error")

        return changeRow(key) { before ->
            val failures = before.health.consecutiveFailures + 1
            val health = SubscriptionHealth(
                lastPolledAt = RecordedTime.At(now),
                lastSucceededAt = before.health.lastSucceededAt,
                nextPollAt = nextPollAt,
                consecutiveFailures = failures,
                lastError = error,
                paused = before.health.paused || failures >= pauseAfter,
            )

            Subscription(key, before.subject, before.cursor, health)
        }
    }

    override suspend fun pause(key: SubscriptionKey, reason: String): Result<Unit> {
        StoredText.requireStorable(reason, "A reason")

        return changeRow(key) { before ->
            val health = SubscriptionHealth(
                lastPolledAt = before.health.lastPolledAt,
                lastSucceededAt = before.health.lastSucceededAt,
                nextPollAt = before.health.nextPollAt,
                consecutiveFailures = before.health.consecutiveFailures,
                lastError = reason,
                paused = true,
            )

            Subscription(key, before.subject, before.cursor, health)
        }.map { }
    }

    override suspend fun resume(key: SubscriptionKey, nextPollAt: Instant): Result<Unit> = changeRow(key) { before ->
        val health = SubscriptionHealth(
            lastPolledAt = before.health.lastPolledAt,
            lastSucceededAt = before.health.lastSucceededAt,
            nextPollAt = nextPollAt,
            consecutiveFailures = 0,
            lastError = "",
            paused = false,
        )

        Subscription(key, before.subject, before.cursor, health)
    }.map { }

    // Stores what [change] makes of the row under [key] and returns it. A row that is not there stays away.
    private suspend fun changeRow(
        key: SubscriptionKey,
        change: (Subscription) -> Subscription,
    ): Result<Subscription> = atomically {
        subscriptions[key].orNotFound(DataSetName.Subscriptions).map { row ->
            change(row).also { subscriptions.put(it) }
        }
    }
    //endregion
```

At the end of the file, after `neverRun`:

```kotlin
// What a subscription that was never polled starts from.
private fun neverPolled(nextPollAt: Instant): SubscriptionHealth = SubscriptionHealth(
    lastPolledAt = RecordedTime.NotYet,
    lastSucceededAt = RecordedTime.NotYet,
    nextPollAt = nextPollAt,
    consecutiveFailures = 0,
    lastError = "",
    paused = false,
)
```

**In s3** the class head becomes:

```kotlin
public class InMemoryStorage :
    AccountLinkStore, GuildSettingStore, JobStateStore, PluginKvStore, SubscriptionStore, UserDataEraser {
```

and this region follows the region of the subscriptions. `removeAll` changes each plugin's map in place; a plugin that
lost nothing is left out of the report.

```kotlin
    //region Erasure
    override suspend fun eraseUser(user: UserId): Result<ErasureReport> = atomically {
        val counts = mapOf(
            DataSetName.AccountLinks to links.remove(user).orEmpty().size,
            DataSetName.Subscriptions to subscriptions.removeAbout(user),
        )

        Result.success(ErasureReport(counts + removeEntries { it.user == user.value }))
    }

    override suspend fun eraseGuild(guild: GuildId): Result<ErasureReport> = atomically {
        val counts = mapOf(
            DataSetName.Subscriptions to subscriptions.removeOf(guild),
            DataSetName.GuildSettings to settings.remove(guild).orEmpty().size,
        )

        Result.success(ErasureReport(counts + removeEntries { it.guild == guild.value }))
    }

    // Removes every entry whose position is [erased], and returns how many each plugin lost, without the plugins that
    // lost none. The caller holds the lock.
    private fun removeEntries(erased: (KvPosition) -> Boolean): Map<DataSetName, Int> = entries
        .mapValues { (_, ofPlugin) ->
            val before = ofPlugin.size

            ofPlugin.keys.removeAll(erased)
            before - ofPlugin.size
        }
        .filterValues { it > 0 }
        .mapKeys { (plugin, _) -> DataSetName.ofPlugin(plugin) }
    //endregion
```

The two comments of the class head move in s6 ([§6.8](#68-landed-texts-that-change)).

### 6.6 `ErasureReport.kt` and `UserDataEraser.kt`

```kotlin
package com.spartanlabs.bottools.storage

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Collections
//endregion

public class ErasureReport(counts: Map<DataSetName, Int>) {

    // A sorted copy nobody can change: a report prints alike for equal counts, and [Empty] is shared.
    public val counts: Map<DataSetName, Int> = Collections.unmodifiableMap(counts.toSortedMap())

    init {
        require(counts.values.none { it < 0 }) { "A count must not be negative" }
    }

    public operator fun plus(other: ErasureReport): ErasureReport = ErasureReport(
        (counts.keys + other.counts.keys).associateWith { Math.addExact(counts[it] ?: 0, other.counts[it] ?: 0) },
    )

    override fun equals(other: Any?): Boolean = other is ErasureReport && counts == other.counts

    override fun hashCode(): Int = counts.hashCode()

    override fun toString(): String = "ErasureReport(counts=$counts)"

    public companion object {

        public val Empty: ErasureReport = ErasureReport(emptyMap())
    }
}
```

```kotlin
package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.UserId
//endregion

@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface UserDataEraser {

    public suspend fun eraseUser(user: UserId): Result<ErasureReport>

    public suspend fun eraseGuild(guild: GuildId): Result<ErasureReport>
}
```

### 6.7 `StoragePages.kt`

A failed page counts as no elements, so it ends the scan as a last page does.

```kotlin
package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.PluginId
import com.spartanlabs.bottools.id.SubscriptionKind
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Instant
// 3.2.2 Kotlinx extensions
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.flow
//endregion

private const val DEFAULT_PAGE_SIZE = 100

@ExperimentalBotToolsApi
public fun SubscriptionStore.dueSubscriptionPages(
    kind: SubscriptionKind,
    now: Instant,
    pageSize: Int = DEFAULT_PAGE_SIZE,
): Flow<Result<List<Subscription>>> =
    pages(pageSize, Subscription::duePosition) { subscriptionsDue(kind, now, it, pageSize) }

@ExperimentalBotToolsApi
public fun SubscriptionStore.guildSubscriptionPages(
    guild: GuildId,
    pageSize: Int = DEFAULT_PAGE_SIZE,
): Flow<Result<List<Subscription>>> =
    pages(pageSize, Subscription::key) { subscriptionsOf(guild, it, pageSize) }

@ExperimentalBotToolsApi
public fun PluginKvStore.pluginEntryPages(
    plugin: PluginId,
    pageSize: Int = DEFAULT_PAGE_SIZE,
): Flow<Result<List<KvEntry>>> =
    pages(pageSize, KvEntry::key) { entriesOfPlugin(plugin, it, pageSize) }

@ExperimentalBotToolsApi
public fun PluginKvStore.guildEntryPages(
    plugin: PluginId,
    guild: GuildId,
    pageSize: Int = DEFAULT_PAGE_SIZE,
): Flow<Result<List<KvEntry>>> =
    pages(pageSize, KvEntry::key) { entriesOfGuild(plugin, guild, it, pageSize) }

// Every page of a scan, each read after the position of the last element of the one before it. The size is checked at
// the call and not when the flow is collected.
private fun <T, P : Any> pages(
    size: Int,
    positionOf: (T) -> P,
    read: suspend (after: P?) -> Result<List<T>>,
): Flow<Result<List<T>>> {
    requirePageLimit(size)
    return flow {
        var after: P? = null
        do {
            val page = read(after)
            // A failure counts as no elements, so it ends the scan as a last page does.
            val elements = page.getOrDefault(emptyList())

            after = elements.lastOrNull()?.let(positionOf)
            if (page.isFailure || elements.isNotEmpty()) emit(page)
        } while (elements.size == size)
    }
}
```

### 6.8 Landed texts that change

**`storage/StorageException.kt`, the KDoc of the class** (s2). The two sentences about stored texts, at lines 22 and 23,
become:

```kotlin
 * No message and no property holds a stored text: neither a key's text, nor a value, an account, a cursor, a target or
 * an error. The [cause] is the exception of the layer below, and its own message is that layer's.
```

**The KDoc of `NotFound`,** lines 38 to 42 (s2):

```kotlin
     * Nothing is stored under the key a call asked for.
     *
     * It is returned by a read of one thing, and by a change that needs a row to be there, as recording a poll of a
     * [SubscriptionStore] does. A list never returns it: a list with nothing in it is an empty list and a success.
     *
     * @property dataSet the set of data that was asked; the key itself is not named.
```

**The KDoc of `Conflict`,** lines 51 and 52 (s2):

```kotlin
     * The stores of this library have no rule beyond their key, and a write to a key that is taken replaces what is
     * there, or keeps it for a subscription. The kind is for a store that enforces more.
```

**`storage/DataSetName.kt`,** the second paragraph of the class's KDoc, from line 14 (s2), and the KDoc of the new
constant:

```kotlin
 * It is never a table's name, so a name that a person sees stays the same when a table is renamed. The names of this
 * library's own data are [AccountLinks], [GuildSettings], [JobStates] and [Subscriptions], and [ofPlugin] gives the
 * name of a plugin's entries.
```

```kotlin
        /** `core.subscriptions`: what the channels of guilds follow, kept by a [SubscriptionStore]. */
```

**`storage/PluginKvStore.kt`,** the second paragraph of the KDoc, lines 14 and 15 (s2):

```kotlin
 * It is one of the stores of this package, beside [AccountLinkStore], [GuildSettingStore], [JobStateStore] and
 * [SubscriptionStore]. A caller holds a store by its interface and an implementation keeps the data; [InMemoryStorage]
 * implements them all.
```

**`storage/StoredText.kt`** (s1). The object's KDoc:

```kotlin
/**
 * The one rule for a text that a store keeps, checked by the value type that carries it, and the one order of texts.
 *
 * A store has to return a text as it was given. One that holds U+0000 or an unpaired surrogate can come back changed
 * from a database, so it is refused before it is stored. A key's text, an account and a subscription's target also have
 * a length bound. Every store lists texts by their UTF-8 bytes, an order that a database that compares bytes and a
 * store in memory can both keep.
 *
 * No message built here holds the text.
 */
```

The two new members, and the KDoc of `requireKey` up to its `@throws`, which stays:

```kotlin
    /** The longest target of a subscription, in Unicode code points. */
```

```kotlin
    /** The order of texts in every store: by their UTF-8 bytes, each taken as unsigned. */
```

```kotlin
    /**
     * Throws [IllegalArgumentException] when [text] is not storable, is empty or is longer than [maxLength] code
     * points.
     *
     * @param text the text to check.
     * @param what what the text is, such as `An account`: the start of the message.
     * @param maxLength the most code points the text may have; [KEY_MAX_LENGTH] unless another bound is given.
```

**`storage/RecordedTime.kt`,** the KDoc of the new function (s1):

```kotlin
/**
 * This time as a store keeps it: in whole milliseconds.
 *
 * @return this time without its part below a millisecond, or the nearest time that a [Long] of milliseconds from the
 *   epoch holds when this one is further away.
 */
```

**`storage/InMemoryStorage.kt`,** the class's KDoc (s3), whole:

```kotlin
/**
 * The stores of this package and [UserDataEraser] in memory: for tests, and for a bot that needs no durability. Nothing
 * in it survives the process.
 *
 * It is safe to call from any thread. It runs one call at a time, the transform of an [update] included, so a slow
 * transform holds every other call. A call waits by blocking its thread and never by suspending; every call but an
 * erasure and an [update] with a slow transform is short. An erasure looks through every entry of every plugin, and one
 * of a person through every subscription too, so its time grows with them, and other calls wait meanwhile.
 *
 * [StorageException.NotFound] is the only failure it returns. It has no clock: every time is passed in.
 *
 * Using it needs no opt-in.
 */
```

**The two comments** (s6). Each moves from above the KDoc to between the KDoc and the annotation; no other line changes.

```kotlin
 * @param cause the lower-level exception this failure wraps, or `null` when it wraps none.
 */
// Abstract with no abstract member by design: a bare instance has no meaning, only a kind does.
@Suppress("AbstractClassCanBeConcreteClass")
public abstract class StorageException internal constructor(
```

```kotlin
 * Using it needs no opt-in.
 */
// One function per operation of the ports.
@Suppress("TooManyFunctions")
// Implementing the gated interfaces needs the opt-in. It covers this class alone, and the gate is on implementing them,
// never on using them, so a caller of this class needs none.
@OptIn(ExperimentalForInheritanceBotToolsApi::class)
public class InMemoryStorage :
```

The comments of three test files change with their stages; [§8](#8-the-tests) gives each.

### 6.9 README, CHANGELOG and CONTRIBUTING

The README needs this update, because what `bottools-core` holds grows.

**`README.md`,** the end of the paragraph that lists what core holds (lines 25-27), from "and the keyed stores:" on:

> …; and the keyed stores: `AccountLinkStore`, `GuildSettingStore`, `JobStateStore`, `PluginKvStore` and
> `SubscriptionStore`, the failures they return (`StorageException`), the names of their data (`DataSetName`),
> `UserDataEraser`, which removes everything the stores hold of a person or a guild and reports what went
> (`ErasureReport`), and `InMemoryStorage`, which implements them all in memory. Extension functions read the paged
> lists as a `Flow` and are Experimental.

**`CHANGELOG.md`,** `[Unreleased]` → `### Added`. In line 81, "`InMemoryStorage` implements the four stores for tests"
becomes "`InMemoryStorage` implements the stores for tests". One new bullet follows line 84, the end of the bullet on
the keyed stores:

```markdown
- Subscriptions and user-data erasure in `bottools-core`, in `com.spartanlabs.bottools.storage`: `SubscriptionStore`
  keeps what the channels of guilds follow, one row for each guild, channel, kind and target, with the person it is
  about, the poller's cursor and the row's health. Subscribing again changes nothing; a poll is recorded as a success or
  a failure, and a failure pauses the row once the count of failures reaches the threshold it is given; the due
  subscriptions of a kind are read in pages, the most overdue first, without the paused ones. A change to a row that is
  not there is `NotFound` and makes none. A target has 1 to 2048 characters, counted as code points, and no `toString`
  prints a target, a cursor or an error. `UserDataEraser` removes everything the stores hold of a person or a guild in
  one step and returns an `ErasureReport`: how much went, for each dataset. A plugin's own report is added to it by
  `plus`. `DataSetName` gains `core.subscriptions`. `InMemoryStorage` implements both interfaces. The extension
  functions `dueSubscriptionPages`, `guildSubscriptionPages`, `pluginEntryPages` and `guildEntryPages` read the paged
  lists as a `Flow` and are Experimental. Calling the two interfaces is Stable Core; implementing one is Experimental,
  behind `ExperimentalForInheritanceBotToolsApi`. The contract suite covers both.
```

**`CONTRIBUTING.md`,** line 46, the module table's `bottools-core` row:

```markdown
| `bottools-core` | `io.github.spartanlaboratories:bottools-core` | `com.spartanlabs.bottools.*` | the stability markers; the failure base and the `Result` helpers; the snowflake ids and the validated names; the text parsing vocabulary; the named logging events; the keyed stores, their failures, the erasure of a person's or a guild's data, and the in-memory store | JDA, kotlinx-coroutines (`api`); jda-ktx, kotlin-logging, slf4j-api (`implementation`) |
```

### 6.10 The dated note in the phase design

This change adds a dated note to the phase design's [§7.6](../architecture.md#76-storage-ports). It records:

- that "within one scan a row is returned at most once" does not hold for a row recorded during a due scan with a next
  poll time that is already due: such a row is met again when its new place is after the position, and a row whose next
  poll time does not change, and that is neither paused nor removed, is returned exactly once;
- the arguments of `subscribe`, with its optional starting cursor, and of `resume`, with the next poll time;
- that a recorded success and a resume clear the last error, and that a pause keeps its reason there;
- that a change to a row that is not there is `NotFound` and creates none;
- the bound of a target, and that a cursor, an error and a pause's reason have none;
- that a position of another kind is refused in a due read.

The note rides with the change; no stage writes it.

### 6.11 The ABI dump and the version

`bottools-core/api/bottools-core.api` grows from 499 to 614 lines: 562 after s1, 593 after s2 and 614 after s3. s4 adds
nothing, because the page helpers are Experimental. One line changes, the header of `InMemoryStorage`, which names its
interfaces; every other difference is an added line.

- `SubscriptionStore`'s default arguments give it a `DefaultImpls` class in the dump.
- The gate does not show in the dump.

The version stays `1.0.0-SNAPSHOT`.

---

## 7. Documentation impact

**Level 1.** KDoc on every public and internal declaration; `//region` import groups; the line comments of the listings;
the Mermaid diagram in the KDoc of `SubscriptionStore`. KDoc states what a type guarantees in this release and never
names an issue, a unit or a later part.

- `reportUndocumented` fails the build on an undocumented `equals`, `hashCode` or `toString` of a value type, so each of
  them carries KDoc with its tags, in the form of the landed values: "Compares by every property", "A hash that agrees
  with [equals]", and what `toString` leaves out and why.
- `InMemoryStorage`'s overrides need none: they inherit the port's.

| Declaration | What its KDoc states |
|---|---|
| `SubscriptionKey` | what one subscription is stored under: one target under each guild, channel and kind is a subscription of its own; also the position of a guild's list |
| `SubscriptionKey.guild`, `channel`, `kind` | `@property` for each: the guild and the channel that follow; what is polled, a name that the polling module defines |
| `SubscriptionKey.target` | `@property`: which source of the kind, free text to which a store gives no meaning; 1 to 2048 code points with no U+0000 and no unpaired surrogate; it can hold credentials; `@throws IllegalArgumentException`, with a message that never holds it |
| `SubscriptionKey.equals`, `hashCode`, `toString` | every property; `toString` leaves out `target`, which can hold a secret |
| `SubscriptionSubject` | the person a row is about, stored apart from the key; an erasure finds rows by it and never reads a target, so a row about a person names them here |
| `SubscriptionSubject.Nobody` | the row is about no person |
| `SubscriptionSubject.User`, `user` | the row is about [user]; an erasure of that person removes it; `@property user` |
| `SubscriptionSubject.User.equals`, `hashCode`, `toString` | by `user` |
| `SubscriptionHealth` | how the polling of one row has gone; `@property` for each of the six |
| `lastPolledAt`, `lastSucceededAt` | when an outcome was last recorded, and when a success was; `NotYet` before the first |
| `nextPollAt` | the earliest time the row is due; kept in whole milliseconds; `@param` and `@property` |
| `consecutiveFailures` | failures recorded since the last success or resume, or since the row was made |
| `lastError` | the last failure's error or a pause's reason; empty means none; no length limit, no U+0000 and no unpaired surrogate; it is stored as given, so whoever records it leaves secrets out |
| `paused` | a paused row is in no due read and stays in its guild's list; `@throws IllegalArgumentException` on the class for a negative count or an error that breaks its rule |
| `SubscriptionHealth.equals`, `hashCode`, `toString` | every property; `toString` leaves out `lastError` |
| `Subscription` | one stored row; `@property` for `key`, `subject`, `health`; `cursor` is a text the poller gives meaning to, of any length, empty meaning none, with no U+0000 and no unpaired surrogate; nothing here encrypts it; `@throws` |
| `Subscription.duePosition` | where the row stands in the due scan of its kind; take it from the row as the page returned it, before recording for the row, because the position of a row read again after its recording skips rows |
| `Subscription.equals`, `hashCode`, `toString` | every property; `toString` leaves out `cursor`, and the key and the health print without their texts |
| `DuePosition` | a position in a due scan: a time and a key; it need not be that of a stored row, and is usable after a restart |
| `DuePosition.dueAt`, `key` | `@param dueAt`, `@property dueAt`: whole milliseconds; `@property key` |
| `DuePosition.equals`, `hashCode`, `toString` | every property; the key prints without its target |
| `SubscriptionStore` | see below |
| `subscribe` | keeps a row that is there, and returns it unchanged, whatever the other arguments are, so a caller that must know compares what comes back; `@param` for the four, the cursor stored for a new row only; `@return` the stored row; `@throws IllegalArgumentException` for a cursor that breaks its rule, whether or not the row is there |
| `unsubscribe` | `Result.success` of `true` when a row was removed and of `false` when there was none |
| `read` | the row, or `NotFound` of `DataSetName.Subscriptions` |
| `subscriptionsOf` | the guild's rows, paused ones included, by channel, kind and target; `@param after` exclusive, `null` for the first page; `limit` from 1 to `MAX_PAGE_LIMIT`; `@return` fewer than `limit` only when no more follow; `@throws` for a `limit` out of range or an `after` of another guild |
| `subscriptionsDue` | the kind's rows that are not paused and whose next poll time is at or before `now`, by next poll time, guild, channel and target; one `now` for every page of a scan; `after` from `Subscription.duePosition`; `@return` and `@throws` as above, for another kind |
| `recordSuccess` | the transition of [§5.4](#54-transitions), a paused row staying paused with its reason cleared; `NotFound` when the row is not there, which is not created; `@throws` for the cursor |
| `recordFailure` | the transition; the pause in the same step; `pauseAfter` at least 1; `@return` the updated row, whose count includes this failure; `NotFound`; `@throws` for the error and the threshold |
| `pause` | the transition; the reason becomes the last error; pausing again replaces it; only `resume` ends a pause; `NotFound`; `@throws` for the reason |
| `resume` | the transition, the same for a row that is not paused; `@param nextPollAt` when the row is polled next; `NotFound` |
| `DataSetName.Subscriptions` | [§6.8](#68-landed-texts-that-change) |
| `ErasureReport` | what an erasure removed, as one count per dataset; a copy sorted by name that nobody can change; no total; `@property counts`; `@param counts`; `@throws IllegalArgumentException` for a negative count |
| `ErasureReport.plus` | sums per dataset and keeps every name of both; neither report changes; `@param other`, `@return`, `@throws ArithmeticException` past an `Int` |
| `ErasureReport.equals`, `hashCode`, `toString` | by `counts`; `toString` prints them in the order of the names |
| the companion of `ErasureReport`, `Empty` | the report with no dataset, which changes nothing it is added to |
| `UserDataEraser` | see below |
| `eraseUser` | removes what [§5.6](#56-erasure) lists for a person; `@param user`; `@return` the report, which holds `AccountLinks` and `Subscriptions` with zeros and a plugin's dataset only when something of it was removed, or a `StorageException` |
| `eraseGuild` | removes what §5.6 lists for a guild; `@param guild`; `@return` with `Subscriptions` and `GuildSettings` fixed; account links stay |
| `dueSubscriptionPages`, `guildSubscriptionPages`, `pluginEntryPages`, `guildEntryPages` | each: which scan it reads, in the order of its read; cold, each collection starts over; each non-empty page is a success, none is empty; a failure is emitted once and ends; the position is taken before a page is emitted, so a collector may record the rows; the next page is read when the collector is done with the last, unless an operator buffers the flow; `@param` for each, `pageSize` 100 unless given; `@return`; `@throws IllegalArgumentException` at the call for a size out of 1 to `MAX_PAGE_LIMIT`; "It is Experimental: it may change incompatibly in a feature release until it graduates." |
| `InMemoryStorage` | [§6.8](#68-landed-texts-that-change) |
| `SubscriptionRows` (internal) | the subscriptions of an [InMemoryStorage], by guild in list order and, when not paused, by kind in due order; not thread-safe, the caller holds the storage's lock |
| `get`, `put`, `remove` | the row under a key or `null`; stores a row in place of the one with its key; removes it and says whether there was one; `@param`, `@return` |
| `removeOf`, `removeAbout` | removes every row of a guild, or every row whose subject is a person; returns how many |
| `ofGuild`, `due` | at most `limit` rows of the read that follow `after`; `@param`, `@return` |
| `StoredText`, `TARGET_MAX_LENGTH`, `ORDER`, `requireKey`, `toWholeMilliseconds` (internal) | [§6.8](#68-landed-texts-that-change) |

**The KDoc of `SubscriptionStore`,** in the form of the landed stores:

- **Intro:** keeps what the channels of guilds follow, one [Subscription] for each [SubscriptionKey]: the person it is
  about, how far the poller has read and how the polling has gone. It holds no list of kinds. A caller holds the store
  by its interface; [InMemoryStorage] implements it.
- **What a caller relies on.** Each call is one complete unit of work, from any thread. An expected failure is in the
  [Result] and is a [StorageException]. [read] and the four changes return `NotFound` of `DataSetName.Subscriptions`,
  and a change never makes a row. A page with nothing in it is an empty success. A target has 1 to 2048 code points; a
  cursor, an error and a reason have any length, empty included, and are returned as given; a text that holds U+0000 or
  an unpaired surrogate is thrown as `IllegalArgumentException`, and nothing is written. There is no clock: every time
  is passed in, and kept in whole milliseconds. A returned page never changes. The paragraph on cancellation of the
  landed stores. A target, a cursor and an error can hold a secret: no `toString` prints them, and nothing here encrypts
  them.
- **Polling.** The transitions of [§5.4](#54-transitions), one item per operation, and that a paused row is in no due
  read and stays in its guild's list.
- **Scans.** The rules of [§5.5](#55-order-and-pages) with the sequence diagram of that section.
- **What an implementer keeps to.** All of the above, and the orders. A text is checked by building the [Subscription]
  or [SubscriptionHealth] that carries it, before the row is looked up; `limit`, `after` and `pauseAfter` are checked
  before anything is read or written. Each transition is one step. A stored kind is built through
  `[SubscriptionKind.parse][SubscriptionKind.Companion.parse]`, and a stored row that a name, an id or a value type
  refuses is reported as [StorageException.Corrupt]. A failure is one of the six kinds or a subclass, never a bare
  failure of the driver.
- The tier paragraph, exactly:

> **Stable Core (call), Experimental (implement).** Implementing or delegating to this interface needs
> `@OptIn(ExperimentalForInheritanceBotToolsApi::class)`; calling it and passing it are Stable Core, and the supplied
> [InMemoryStorage] needs no opt-in.

**The KDoc of `UserDataEraser`:**

- **Intro:** removes all data of a person or of a guild from every store that the same storage keeps, and reports what
  went.
- **What a caller relies on.** Each erasure is one step: no other call sees a part gone and a part still there. Data is
  found by who it belongs to, never by reading a text. The report's fixed datasets. What a plugin keeps elsewhere it
  erases itself and adds with [ErasureReport.plus]. What is written after an erasure is new data; a change to an erased
  subscription is `NotFound`. An expected failure is in the [Result]. The paragraph on cancellation.
- **What an implementer keeps to.** All of the above. The eraser and the stores keep one set of data. An erasure is one
  transaction. A report is built from the fixed datasets of the operation and each plugin's dataset that lost something.
  A failure is one of the six kinds or a subclass.
- The tier paragraph above, exactly.

**Test fixtures.** Each contract class says what it pins, that each test opens its own store or storage, that none waits
for time to pass, and that the subclass closes what it opened. `openStore` and `openStorage` say that they return an
empty one. `StorageUnderTest`: "The six ports of one storage, for the tests that need more than one of them. They keep
one set of data, whether one object implements all of them or each has its own." `TEXTS_IN_ORDER`: "Texts in the order
of their UTF-8 bytes. In UTF-16 order the last two would change places." `LIMITS_OUT_OF_RANGE`: "Page limits that every
paged read refuses." `pages`: "Every page of a scan, up to and with the first one shorter than [limit].", with
`@param limit` (the limit that [read] passes on), `positionOf` (the position of an element), `read` (reads the page
after a position, or the first one for `null`) and `@return` (the pages in order). Each test class carries a KDoc in the
form of its siblings, which [§8](#8-the-tests) gives where it is new or changes.

**Level 2.** The package page `storage` gains the new declarations. `reportUndocumented` and `failOnWarning` apply, so
every link in a KDoc resolves.

**Level 3.** `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` ([§6.9](#69-readme-changelog-and-contributing)); this
plan; and the dated note of [§6.10](#610-the-dated-note-in-the-phase-design).

**Level 4.** The boards are generated; none is edited by hand.

---

## 8. The tests

- Tests are under `com.spartanlabs.testing.<set>.bottools.storage`.
- Shared support is under `com.spartanlabs.testing.support.bottools.storage`.
- The suite is in `src/testFixtures`.
- No test uses MockK.
- A case that calls a suspend function has `runTest` as its expression body, except where a listing shows `runBlocking`.
- Imports follow the repository's region layout.

### 8.1 Shared support

**Fixtures `storage/ContractSupport.kt`** (s2). It imports `MAX_PAGE_LIMIT` too, and gains, after `STORABLE_TEXTS`:

```kotlin
internal val TEXTS_IN_ORDER: List<String> = listOf("A", "a", "a1", "ab", "b", "\u00E9", "\uFF5E", "\uD83D\uDE00")

internal val LIMITS_OUT_OF_RANGE: List<Int> = listOf(Int.MIN_VALUE, -1, 0, MAX_PAGE_LIMIT + 1, Int.MAX_VALUE)

internal suspend fun <T, P : Any> pages(
    limit: Int,
    positionOf: (T) -> P,
    read: suspend (after: P?) -> Result<List<T>>,
): List<List<T>> = buildList {
    do {
        val page = read(lastOrNull()?.last()?.let(positionOf)).getOrThrow()
        add(page)
    } while (page.size == limit)
}
```

**Fixtures `storage/PluginKvStoreContract.kt`** (s2). Its companion object loses `LIMITS_OUT_OF_RANGE` and
`TEXTS_IN_ORDER` with their comment, and its own `pages`; its two page helpers call the shared one. No case changes.

```kotlin
        // Every page of a scan of [PLUGIN], up to and with the first one shorter than [limit].
        suspend fun PluginKvStore.pagesOfPlugin(limit: Int): List<List<KvEntry>> =
            pages(limit, KvEntry::key) { entriesOfPlugin(PLUGIN, it, limit) }

        // Every page of a scan of [GUILD], up to and with the first one shorter than [limit].
        suspend fun PluginKvStore.pagesOfGuild(limit: Int): List<List<KvEntry>> =
            pages(limit, KvEntry::key) { entriesOfGuild(PLUGIN, GUILD, it, limit) }
```

**Fixtures `storage/StorageUnderTest.kt`** (s3):

```kotlin
package com.spartanlabs.testing.support.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.storage.AccountLinkStore
import com.spartanlabs.bottools.storage.GuildSettingStore
import com.spartanlabs.bottools.storage.JobStateStore
import com.spartanlabs.bottools.storage.PluginKvStore
import com.spartanlabs.bottools.storage.SubscriptionStore
import com.spartanlabs.bottools.storage.UserDataEraser
//endregion

class StorageUnderTest(
    val links: AccountLinkStore,
    val settings: GuildSettingStore,
    val jobs: JobStateStore,
    val entries: PluginKvStore,
    val subscriptions: SubscriptionStore,
    val eraser: UserDataEraser,
)
```

**Test `support/bottools/storage/SuspendingStorage.kt`** (s2 the subscriptions, s3 the erasure). It gains the imports of
`SubscriptionKind`, `DuePosition`, `ErasureReport`, `Subscription`, `SubscriptionKey`, `SubscriptionStore`,
`SubscriptionSubject` and `UserDataEraser`. Its KDoc becomes (s2): "Every port over one [InMemoryStorage], each call run
on another dispatcher, as the calls of a store over a database are, so that each result reaches its caller through a
resumed coroutine." Its class head is, after s3:

```kotlin
internal class SuspendingStorage :
    AccountLinkStore, GuildSettingStore, JobStateStore, PluginKvStore, SubscriptionStore, UserDataEraser {
```

and these two regions stand before `dispatched`:

```kotlin
    //region Subscriptions
    override suspend fun subscribe(
        key: SubscriptionKey,
        subject: SubscriptionSubject,
        nextPollAt: Instant,
        cursor: String,
    ): Result<Subscription> = dispatched { storage.subscribe(key, subject, nextPollAt, cursor) }

    override suspend fun unsubscribe(key: SubscriptionKey): Result<Boolean> = dispatched { storage.unsubscribe(key) }

    override suspend fun read(key: SubscriptionKey): Result<Subscription> = dispatched { storage.read(key) }

    override suspend fun subscriptionsOf(
        guild: GuildId,
        after: SubscriptionKey?,
        limit: Int,
    ): Result<List<Subscription>> = dispatched { storage.subscriptionsOf(guild, after, limit) }

    override suspend fun subscriptionsDue(
        kind: SubscriptionKind,
        now: Instant,
        after: DuePosition?,
        limit: Int,
    ): Result<List<Subscription>> = dispatched { storage.subscriptionsDue(kind, now, after, limit) }

    override suspend fun recordSuccess(
        key: SubscriptionKey,
        now: Instant,
        nextPollAt: Instant,
        cursor: String,
    ): Result<Unit> = dispatched { storage.recordSuccess(key, now, nextPollAt, cursor) }

    override suspend fun recordFailure(
        key: SubscriptionKey,
        now: Instant,
        nextPollAt: Instant,
        error: String,
        pauseAfter: Int,
    ): Result<Subscription> = dispatched { storage.recordFailure(key, now, nextPollAt, error, pauseAfter) }

    override suspend fun pause(key: SubscriptionKey, reason: String): Result<Unit> =
        dispatched { storage.pause(key, reason) }

    override suspend fun resume(key: SubscriptionKey, nextPollAt: Instant): Result<Unit> =
        dispatched { storage.resume(key, nextPollAt) }
    //endregion

    //region Erasure
    override suspend fun eraseUser(user: UserId): Result<ErasureReport> = dispatched { storage.eraseUser(user) }

    override suspend fun eraseGuild(guild: GuildId): Result<ErasureReport> = dispatched { storage.eraseGuild(guild) }
    //endregion
```

### 8.2 The contract suite

Two new abstract classes in fixtures `storage/`: `SubscriptionStoreContract` with 39 cases and `UserDataEraserContract`
with 9. Every case is `@Test fun … = runTest { … }`, with `org.junit.jupiter.api.Test`. The rows are in file order, and
the region named above a table is the `//region` its cases stand in. A call followed by `getOrThrow()` in the helpers or
the rows is one whose value is `Unit` or is used; where only success matters and the value is not `Unit`, the case
asserts `isSuccess`, because the compiler reports an unused result of `getOrThrow()`.

#### `SubscriptionStoreContract` (39 cases)

It declares `protected abstract suspend fun openStore(): SubscriptionStore`; every case works on its own
`val store = openStore()`. Its companion object, at the end of the class:

```kotlin
    private companion object {
        val GUILD = GuildId(1)
        val KIND = SubscriptionKind("dota2.matches")
        val ALICE = SubscriptionSubject.User(UserId(1))
        val KEY = key()

        // Two UTF-16 units and one character.
        const val PAIR = "\uD83D\uDE00"

        // How many failures are recorded at once.
        const val FAILURES = 100

        val T1 = Instant.parse("2026-12-24T10:00:00.123Z")
        val T2 = T1 + 1.hours
        val T3 = T2 + 1.hours
        val T4 = T3 + 1.hours
        val T5 = T4 + 1.hours

        fun at(time: Instant): RecordedTime = RecordedTime.At(time)

        fun key(
            guild: Long = 1,
            channel: Long = 1,
            kind: String = "dota2.matches",
            target: String = "target",
        ): SubscriptionKey = SubscriptionKey(GuildId(guild), ChannelId(channel), SubscriptionKind(kind), target)

        // Keys that each differ from [KEY] in one part.
        fun othersThan(): List<SubscriptionKey> =
            listOf(key(guild = 2), key(channel = 2), key(kind = "news"), key(target = "other"))

        // Keys of one guild and one kind, in the order of a due read with equal times.
        fun keysOf(guild: Long): List<SubscriptionKey> =
            listOf(-1L, 2L, 10L).flatMap { channel -> TEXTS_IN_ORDER.map { key(guild, channel, target = it) } }

        fun neverPolled(nextPollAt: Instant): SubscriptionHealth =
            SubscriptionHealth(RecordedTime.NotYet, RecordedTime.NotYet, nextPollAt, 0, "", paused = false)

        fun row(health: SubscriptionHealth, cursor: String = ""): Subscription =
            Subscription(KEY, ALICE, cursor, health)

        // Subscribes where a test needs the row and not what the call returns.
        suspend fun SubscriptionStore.add(key: SubscriptionKey, nextPollAt: Instant = T1, cursor: String = "") {
            assertTrue(subscribe(key, ALICE, nextPollAt, cursor).isSuccess)
        }

        // Six rows, returned in the order of a due read at T2 and of the guild's list alike. The first four have equal
        // times, so a page of two or three ends between equal times.
        suspend fun SubscriptionStore.subscribeSix(): List<SubscriptionKey> {
            val keys = List(6) { key(target = "target $it") }
            keys.outOfOrder().forEach { add(it, if (it in keys.take(4)) T1 else T2) }
            return keys
        }

        // The health of [KEY] after one more failure.
        suspend fun SubscriptionStore.fail(pauseAfter: Int): SubscriptionHealth =
            recordFailure(KEY, T1, T2, "error", pauseAfter).getOrThrow().health

        // The keys of every row due at [now], on one page.
        suspend fun SubscriptionStore.due(now: Instant): List<SubscriptionKey> =
            subscriptionsDue(KIND, now, limit = MAX_PAGE_LIMIT).getOrThrow().map { it.key }

        // The keys on every page of the scan of what is due at T2.
        suspend fun SubscriptionStore.duePages(limit: Int): List<List<SubscriptionKey>> =
            pages(limit, Subscription::duePosition) { subscriptionsDue(KIND, T2, it, limit) }.keys()

        // The keys on every page of the scan of [GUILD].
        suspend fun SubscriptionStore.guildPages(limit: Int): List<List<SubscriptionKey>> =
            pages(limit, Subscription::key) { subscriptionsOf(GUILD, it, limit) }.keys()

        fun List<List<Subscription>>.keys(): List<List<SubscriptionKey>> = map { page -> page.map { it.key } }
    }
}
```

Region `subscribe, read and unsubscribe`:

| Case | Asserts |
|---|---|
| `a new subscription is stored as it was given, with nothing recorded yet` | with `expected = row(neverPolled(T1), "cursor")`: `subscribe(KEY, ALICE, T1, "cursor")` and then `read(KEY)` are each `Result.success(expected)` |
| `a subscription has no cursor and no person unless it is given one` | with `expected = Subscription(KEY, SubscriptionSubject.Nobody, "", neverPolled(T1))`: `subscribe(KEY, SubscriptionSubject.Nobody, T1)` and `read(KEY)` are each `Result.success(expected)` |
| `subscribing again returns the row that is there and changes nothing of it` | with `expected = row(SubscriptionHealth(at(T2), at(T1), T3, 1, "error", paused = true), "cursor")`: `add(KEY, cursor = "before")`, `recordSuccess(KEY, T1, T2, "cursor").getOrThrow()`, `recordFailure(KEY, T2, T3, "error", pauseAfter = 1)` is a success; then `subscribe(KEY, SubscriptionSubject.Nobody, T5, "other")` and `read(KEY)` are each `Result.success(expected)` |
| `one target under each guild, channel and kind is a subscription of its own` | with `keys = listOf(KEY) + othersThan()`: add each with the cursor `"cursor $index"`; each reads back its own cursor |
| `a target is returned as it was given` | for each `target` of `STORABLE_TEXTS` and `PAIR.repeat(2048)`: `row = subscribe(key(target = target), ALICE, T1).getOrThrow()`; `row.key.target` is `target`; `read(row.key)` is `Result.success(row)`; `subscriptionsOf(GUILD, limit = 2)` and `subscriptionsDue(KIND, T1, limit = 2)` are each `Result.success(listOf(row))`; `unsubscribe(row.key)` is `Result.success(true)`. A line comment says the pair is one character of two UTF-16 units, so this is the longest target: 4096 units |
| `reading a subscription that is not there is NotFound` | after `add(KEY)`, `read` of each key of `othersThan()` is `NotFound` of `DataSetName.Subscriptions` |
| `unsubscribe says whether there was a subscription and leaves every other one` | add each of `othersThan() + KEY`; `unsubscribe(KEY)` is `Result.success(true)`, again `Result.success(false)`; `read(KEY)` is `NotFound`; each of `othersThan()` still reads as a success |
| `unsubscribe in a guild that never had a subscription removes nothing` | `openStore().unsubscribe(KEY)` is `Result.success(false)` |
| `a subscription made again after it was removed starts from nothing` | `subscribe(KEY, SubscriptionSubject.Nobody, T1, "before")` and `recordFailure(KEY, T1, T2, "error", pauseAfter = 1)` are successes; `unsubscribe(KEY)` is `Result.success(true)`; then `subscribe(KEY, ALICE, T3)` and `read(KEY)` are each `Result.success(row(neverPolled(T3)))` |

Region `recording, pausing and resuming`, up to the concurrent case:

| Case | Asserts |
|---|---|
| `a success stores its times and its cursor, and ends the failures` | with `expected = row(SubscriptionHealth(at(T2), at(T2), T3, 0, "", paused = false), "after")`: `add(KEY, cursor = "before")`, `recordFailure(KEY, T1, T2, "error", pauseAfter = 2)` is a success; `recordSuccess(KEY, T2, T3, "after")` is `Result.success(Unit)`; `read(KEY)` is `Result.success(expected)` |
| `each failure adds one, stores its times and its error, and returns the row` | with `first = row(SubscriptionHealth(at(T2), at(T1), T3, 1, "first", paused = false), "cursor")` and `second = row(SubscriptionHealth(at(T3), at(T1), T4, 2, "second", paused = false), "cursor")`: `add(KEY)`, `recordSuccess(KEY, T1, T2, "cursor").getOrThrow()`; `recordFailure(KEY, T2, T3, "first", pauseAfter = 3)` is `Result.success(first)`; `recordFailure(KEY, T3, T4, "second", pauseAfter = 3)` is `Result.success(second)`; `read(KEY)` is the second |
| `a failure pauses the row when its count reaches the threshold, and also past it` | after `add(KEY)`: `paused = listOf(3, 3, 3).map { store.fail(it).paused }`; `resume(KEY, T1).getOrThrow()`; `past = listOf(3, 1).map { store.fail(it).paused }`; `paused` is `listOf(false, false, true)`, `past` is `listOf(false, true)`, and `due(T5)` is empty |

The concurrent case follows them:

```kotlin
    fun `failures recorded at once are each counted, and each call returns its own count`() = runTest {
        val store = openStore()
        store.add(KEY)

        val health = withContext(Dispatchers.Default) {
            List(FAILURES) { async { store.fail(FAILURES / 2) } }.awaitAll()
        }.sortedBy { it.consecutiveFailures }

        assertEquals((1..FAILURES).toList(), health.map { it.consecutiveFailures })
        assertEquals((1..FAILURES).map { it >= FAILURES / 2 }, health.map { it.paused })
        assertEquals(health.last(), store.read(KEY).getOrThrow().health)
    }
```

with `@Test` above it. The rest of the region:

| Case | Asserts |
|---|---|
| `a pause keeps its reason as the last error and changes nothing else` | with `expected = row(SubscriptionHealth(at(T2), at(T1), T3, 1, "reason", paused = true), "cursor")`: `add(KEY)`, `recordSuccess(KEY, T1, T2, "cursor").getOrThrow()`, `recordFailure(KEY, T2, T3, "error", pauseAfter = 2)` is a success; `pause(KEY, "before")` and `pause(KEY, "reason")` are each `Result.success(Unit)`; `read(KEY)` is `Result.success(expected)` |
| `a success or a failure recorded for a paused row leaves it paused` | with `succeeded = row(SubscriptionHealth(at(T1), at(T1), T2, 0, "", paused = true), "cursor")` and `failed = row(SubscriptionHealth(at(T2), at(T1), T3, 1, "error", paused = true), "cursor")`: `add(KEY)`, `pause(KEY, "reason")`; `recordSuccess(KEY, T1, T2, "cursor")`; `read(KEY)` is `succeeded`; `recordFailure(KEY, T2, T3, "error", pauseAfter = 5)` is `Result.success(failed)` |
| `a resume ends the pause, the failures and the error, and sets the next poll` | with `expected = row(SubscriptionHealth(at(T2), at(T1), T4, 0, "", paused = false), "cursor")`: `add(KEY)`, `recordSuccess(KEY, T1, T2, "cursor")`; then for `pauseAfter` of 1 and of 2: `recordFailure(KEY, T2, T3, "error", pauseAfter)` is a success, `resume(KEY, T4)` is `Result.success(Unit)`, `read(KEY)` is `Result.success(expected)`. A line comment says the second time the row is not paused, and the same is done to it |
| `a change to a subscription that is not there is NotFound and makes none` | for each of `recordSuccess(KEY, T1, T2, "")`, `recordFailure(KEY, T1, T2, "", pauseAfter = 1)`, `pause(KEY, "")` and `resume(KEY, T2)`, as a `listOf<suspend () -> Result<*>>`: the result is `NotFound` of `Subscriptions`, and `read(KEY)` is too |
| `a change to one subscription changes no other` | add each of `othersThan() + KEY`; `recordSuccess(KEY, T2, T3, "cursor")`, `pause(KEY, "reason")`, `resume(KEY, T4)`; `recordFailure(KEY, T4, T5, "error", pauseAfter = 1)` is a success; the health of each of `othersThan()` is `neverPolled(T1)` |
| `a time is stored in whole milliseconds` | with `finer = 999_999.nanoseconds`: the health of `subscribe(KEY, ALICE, T1 + finer)` is `neverPolled(T1)`; after `recordSuccess(KEY, T2 + finer, T3 + finer, "")` the read health is `SubscriptionHealth(at(T2), at(T2), T3, 0, "", paused = false)`; `recordFailure(KEY, T3 + finer, T4 + finer, "", pauseAfter = 2)` returns the health `SubscriptionHealth(at(T3), at(T2), T4, 1, "", paused = false)`; after `resume(KEY, T5 + finer)` the read `nextPollAt` is `T5`. A line comment says `finer` is the most that can stand below a millisecond, so a store that rounds it up is a millisecond off |
| `a cursor, an error and a reason are returned as they were given, whatever their length` | after `add(KEY)`, for each `text` of `STORABLE_TEXTS + "" + PAIR.repeat(100_000)`: `recordSuccess(KEY, T1, T2, text)` and the read cursor is `text`; `pause(KEY, text)` and the read `lastError` is `text`; `resume(KEY, T2)`; `recordFailure(KEY, T1, T2, text, pauseAfter = 2)` returns `text` as `lastError`. A line comment says no limit applies, so the last text is far longer than any target: 100,000 characters, 400,000 bytes in UTF-8 |
| `a text that a store could change is refused, whether or not the subscription is there` | with `absent = key(target = "absent")`, after `add(KEY, cursor = "before")`: for each of `UNSTORABLE_TEXTS` and each of `KEY` and `absent`: `subscribe(key, ALICE, T2, text)`, `recordSuccess(key, T2, T3, text)`, `recordFailure(key, T2, T3, text, pauseAfter = 1)` and `pause(key, text)` each throw `IllegalArgumentException`; then `read(KEY)` is `Result.success(row(neverPolled(T1), "before"))` and `read(absent)` is `NotFound` |
| `a threshold below one is refused, whether or not the subscription is there` | after `add(KEY)`, for `Int.MIN_VALUE`, -1 and 0 and each of `KEY` and an absent key: `recordFailure(key, T1, T2, "", pauseAfter)` throws `IllegalArgumentException`; then `read(KEY)` is `Result.success(row(neverPolled(T1)))` |

Region `the scan of the due subscriptions`:

| Case | Asserts |
|---|---|
| `due subscriptions come most overdue first, then by guild, channel and target in UTF-8 byte order` | with `overdue = keysOf(guild = 40).map { it to T1 }` and `rows = overdue + (keysOf(guild = -5) + keysOf(guild = 4)).map { it to T2 }`: add each of `rows.outOfOrder()` with its time; `due(T2)` is `rows.map { it.first }`. A line comment says an id is ordered by the signed `Long` it is stored as, and that the most overdue rows have the largest guild id |
| `a subscription is due from its time on, in whole milliseconds` | after `add(KEY, T2)`: `due(T2 - 1.milliseconds)` and `due(T2 - 1.nanoseconds)` are empty; `due` at `T2`, `T2 + 1.nanoseconds` and `T5` is `listOf(KEY)` |
| `a due read leaves out what is paused, removed or of another kind` | with `(due, paused, failed) = List(3) { key(target = "target $it") }` and `removed = key(target = "removed")`: add the four and `key(kind = "news")`; `pause(paused, "reason")`; `recordFailure(failed, T1, T1, "error", pauseAfter = 1)` is a success; `unsubscribe(removed)` is `Result.success(true)`; `due(T5)` is `listOf(due)`; after `resume(paused, T3)`, `due(T2)` is `listOf(due)` and `due(T3)` is `listOf(due, paused)` |
| `the pages of a due read hold every row once, and a page shorter than the limit is the last` | with `keys = store.subscribeSix()`: `duePages(limit = 4)` is `keys.chunked(4)`; for limits 3 and 1 it is `keys.chunked(limit) + listOf(emptyList())`; for `MAX_PAGE_LIMIT` it is `listOf(keys)`. A line comment above the limits 3 and 1 says the last page is full, so only the empty one after it shows the end |
| `a scan that records each row as it goes meets every row once` | with `keys = store.subscribeSix()`: `pages(limit = 2, Subscription::duePosition)` whose read is `subscriptionsDue(KIND, T2, after, limit = 2).onSuccess { page -> … }`, which records a success for `page.firstOrNull()` with `(it.key, T2, T3, "cursor")` and a failure for each of `page.drop(1)` with `(it.key, T2, T3, "error", pauseAfter = 2)`, asserted a success; the keys of the pages, flattened, are `keys`, and `due(T2)` is empty |
| `a row recorded during a scan as due already is met again` | with `(first, second) = List(2) { key(target = "target $it") }`, both added: `page = subscriptionsDue(KIND, T3, limit = 1).getOrThrow()`; `recordSuccess(first, T3, T2, "")`; `rest = subscriptionsDue(KIND, T3, page.last().duePosition, limit = 3).getOrThrow()`; the keys of `page` are `listOf(first)`, those of `rest` are `listOf(second, first)` |
| `a due scan goes on after a row that is gone` | with `keys = store.subscribeSix()`: `last` is the last row of `subscriptionsDue(KIND, T2, limit = 2)`; `unsubscribe(last.key)` is `Result.success(true)`; the keys of `subscriptionsDue(KIND, T2, last.duePosition, limit = 5)` are `keys.drop(2)` |
| `a subscription made during a due scan is met when it comes after the position` | with `(before, position, after) = List(3) { key(target = "target $it") }`: `add(position, T2)`; `page = subscriptionsDue(KIND, T3, limit = 1)`; `add(after, T3)` and `add(before)`; `rest = subscriptionsDue(KIND, T3, page.last().duePosition, limit = 2)`; the keys of `page` are `listOf(position)`, of `rest` `listOf(after)` |
| `a due read refuses a limit out of range and a position of another kind` | with `elsewhere = DuePosition(T1, key(kind = "news"))`: `subscriptionsDue(KIND, T1, limit = limit)` throws `IllegalArgumentException` for each of `LIMITS_OUT_OF_RANGE`, and so does `subscriptionsDue(KIND, T1, elsewhere, limit = 1)` |

Region `the scan of a guild`:

| Case | Asserts |
|---|---|
| `a guild's subscriptions come by channel, then kind, then target in UTF-8 byte order` | `keys` are `listOf(-1L, 2L, 10L)` as channels, each with the kinds `"a"`, `"a.b"`, `"a2"`, `"a_b"`, `"b"`, each with each of `TEXTS_IN_ORDER` as `key(1, channel, kind, target)`, nested in that order; add `(keys + key(guild = 2) + key(guild = -1)).outOfOrder()`; `pause(keys.first(), "reason")`; the keys of `subscriptionsOf(GUILD, limit = MAX_PAGE_LIMIT)` are `keys`, and its first row is paused. A line comment says a paused row is listed too |
| `a guild's pages hold every subscription once and end at the guild's last` | with `keys = store.subscribeSix()` and `add(key(guild = 2))`: `guildPages(limit = 4)` is `keys.chunked(4)`; `guildPages(limit = 3)` is `keys.chunked(3) + listOf(emptyList())` |
| `a guild's scan goes on after a subscription that is gone` | with `keys = store.subscribeSix()`: `last` is the key of the last row of `subscriptionsOf(GUILD, limit = 2)`; `unsubscribe(last)` is `Result.success(true)`; the keys of `subscriptionsOf(GUILD, last, limit = 5)` are `keys.drop(2)` |
| `a subscription made during a guild's scan is met when it comes after the position` | with `(before, position, after) = List(3) { key(target = "target $it") }`: `add(position)`; the keys of `subscriptionsOf(GUILD, limit = 1)` are `listOf(position)`; add `before` and `after`; the keys of `subscriptionsOf(GUILD, position, limit = 2)` are `listOf(after)` |
| `a guild's scan refuses a limit out of range and a position of another guild` | `subscriptionsOf(GUILD, limit = limit)` throws `IllegalArgumentException` for each of `LIMITS_OUT_OF_RANGE`, and so does `subscriptionsOf(GUILD, key(guild = 2), limit = 1)` |

Region `pages`:

| Case | Asserts |
|---|---|
| `a page returned before a change does not change with it` | after `add(KEY)`, keep `subscriptionsDue(KIND, T1, limit = 1).getOrThrow()` and `subscriptionsOf(GUILD, limit = 1).getOrThrow()`; `recordSuccess(KEY, T1, T2, "cursor")`; `unsubscribe(KEY)` is `Result.success(true)`; both kept pages equal `listOf(row(neverPolled(T1)))` |
| `a scan with nothing to return has an empty page` | on an empty store, `subscriptionsDue(KIND, T1, limit = 1)`, `subscriptionsDue(KIND, T1, DuePosition(T1, KEY), limit = 1)`, `subscriptionsOf(GUILD, limit = 1)` and `subscriptionsOf(GUILD, KEY, limit = 1)` are each `Result.success(emptyList())` |

Region `cancellation`:

| Case | Asserts |
|---|---|
| `a cancelled caller reads nothing and changes nothing` | with `absent = key(target = "absent")`, after `add(KEY, cursor = "cursor")`: `assertCancelled` around each operation: `subscribe(absent, ALICE, T1)`, `unsubscribe(KEY)`, `read(KEY)`, `subscriptionsOf(GUILD, limit = 1)`, `subscriptionsDue(KIND, T1, limit = 1)`, `recordSuccess(KEY, T1, T2, "")`, `recordFailure(KEY, T1, T2, "", pauseAfter = 1)`, `pause(KEY, "")` and `resume(KEY, T2)`; then `read(KEY)` is `Result.success(row(neverPolled(T1), "cursor"))` and `read(absent)` is `NotFound` |

#### `UserDataEraserContract` (9 cases)

It declares `protected abstract suspend fun openStorage(): StorageUnderTest`. After its cases come the class of one
stored thing, what one reader finds, and the companion object that builds the things:

```kotlin
    // One thing a storage keeps, and the guild it belongs to if it belongs to one.
    private class Stored(
        private val name: String,
        val guild: GuildId?,
        private val put: suspend StorageUnderTest.() -> Result<*>,
        private val isThere: suspend StorageUnderTest.() -> Boolean,
    ) {
        suspend fun store(storage: StorageUnderTest) {
            assertTrue(storage.put().isSuccess, name)
        }

        // Whether it is there just as it was stored.
        suspend fun isIn(storage: StorageUnderTest): Boolean = storage.isThere()

        override fun toString(): String = name
    }

    // Whether each of [things] was there, in the order in which one reader looked: round and round while [erasing]
    // runs, and once more after it. Whatever order a store erases in, a reader that looks between two steps of it comes
    // upon something that is there after something that is gone.
    private suspend fun StorageUnderTest.findWhile(erasing: Job, things: List<Stored>): List<Boolean> = buildList {
        while (erasing.isActive) {
            things.forEach { add(it.isIn(this@findWhile)) }
            // Leaves the thread to the erasure: a dispatcher may have no more threads than there are readers.
            yield()
        }
        things.forEach { add(it.isIn(this@findWhile)) }
    }

    private companion object {
        // A person and a guild of the same number, so that a store which takes one for the other removes too much.
        val ALICE = UserId(1)
        val BOB = UserId(2)
        val GUILD = GuildId(1)
        val ELSEWHERE = GuildId(2)

        val KIND = SubscriptionKind("dota2.matches")
        val REPUTATION = PluginId("reputation")
        val BIRTHDAYS = PluginId("birthdays")
        val WEATHER = PluginId("weather")

        val T1 = Instant.parse("2026-12-24T10:00:00.123Z")
        val T2 = T1 + 1.hours

        // How often one storage is filled and erased.
        const val ROUNDS = 200

        // How many callers read, or erase, at once.
        const val AT_ONCE = 4

        // What [ofPerson] stores for one person.
        val PERSON_REPORT = ErasureReport(
            mapOf(
                DataSetName.AccountLinks to 2,
                DataSetName.Subscriptions to 3,
                DataSetName.ofPlugin(REPUTATION) to 3,
                DataSetName.ofPlugin(BIRTHDAYS) to 1,
            ),
        )

        // What [ofPerson] stores in one guild for two people, and [ofGuild] for the guild itself.
        val GUILD_REPORT = ErasureReport(
            mapOf(
                DataSetName.GuildSettings to 2,
                DataSetName.Subscriptions to 5,
                DataSetName.ofPlugin(REPUTATION) to 3,
            ),
        )
        val NOTHING_OF_PERSON = ErasureReport(mapOf(DataSetName.AccountLinks to 0, DataSetName.Subscriptions to 0))
        val NOTHING_OF_GUILD = ErasureReport(mapOf(DataSetName.GuildSettings to 0, DataSetName.Subscriptions to 0))

        // The data of a person: under their id alone, and in both guilds.
        fun ofPerson(user: UserId): List<Stored> = listOf(
            link(user, "dota2"),
            link(user, "lol"),
            subscription(GUILD, SubscriptionSubject.User(user), "of ${user.value}"),
            subscription(GUILD, SubscriptionSubject.User(user), "paused, of ${user.value}", paused = true),
            subscription(ELSEWHERE, SubscriptionSubject.User(user), "of ${user.value}"),
            entry(REPUTATION, KvOwner.User(user)),
            entry(REPUTATION, KvOwner.Member(GUILD, user)),
            entry(REPUTATION, KvOwner.Member(ELSEWHERE, user)),
            entry(BIRTHDAYS, KvOwner.User(user)),
        )

        // The data of a guild that is about no person. The texts hold [ALICE]'s number, which no erasure reads.
        fun ofGuild(guild: GuildId): List<Stored> = listOf(
            setting(guild, "language"),
            setting(guild, "timezone"),
            subscription(guild, SubscriptionSubject.Nobody, "1"),
            entry(REPUTATION, KvOwner.Guild(guild)),
        )

        // The data of no person and no guild, with the same number in its texts.
        fun ofNobody(): List<Stored> = listOf(entry(WEATHER, KvOwner.Global), job())

        // Each erasure with data that it removes, two subscriptions that are not paused among them.
        fun erasures(): List<Pair<List<Stored>, suspend (StorageUnderTest) -> Result<ErasureReport>>> = listOf(
            ofPerson(ALICE) to { it.eraser.eraseUser(ALICE) },
            (ofPerson(ALICE) + ofGuild(GUILD)).filter { it.guild == GUILD } to { it.eraser.eraseGuild(GUILD) },
        )

        fun link(user: UserId, game: String): Stored {
            val link = AccountLink(user, GameId(game), AccountKind("steam"), "account")

            return Stored("$link", null, { links.link(link) }) {
                links.read(link.user, link.game) == Result.success(link)
            }
        }

        fun setting(guild: GuildId, name: String): Stored {
            val key = SettingKey(name)

            return Stored("$guild $name", guild, { settings.set(guild, key, "1") }) {
                settings.read(guild, key) == Result.success("1")
            }
        }

        fun job(): Stored {
            val job = JobId("daily")

            return Stored("$job", null, { jobs.recordSuccess(job, T1, T2, "1") }) {
                jobs.read(job).getOrThrow().cursor == "1"
            }
        }

        fun entry(plugin: PluginId, owner: KvOwner): Stored {
            val key = KvKey(plugin, owner, "1")
            val guild = when (owner) {
                is KvOwner.Guild -> owner.guild
                is KvOwner.Member -> owner.guild
                is KvOwner.User, KvOwner.Global -> null
            }

            return Stored("$key", guild, { entries.put(key, "value") }) { entries.read(key) == Result.success("value") }
        }

        fun subscription(
            guild: GuildId,
            subject: SubscriptionSubject,
            target: String,
            paused: Boolean = false,
        ): Stored {
            val key = SubscriptionKey(guild, ChannelId(1), KIND, target)
            val health = SubscriptionHealth(RecordedTime.NotYet, RecordedTime.NotYet, T1, 0, "", paused)
            val row = Subscription(key, subject, "cursor", health)
            val put: suspend StorageUnderTest.() -> Result<*> = {
                val added = subscriptions.subscribe(key, subject, T1, "cursor")

                if (paused) subscriptions.pause(key, "") else added
            }

            return Stored("$key", guild, put) { subscriptions.read(key) == Result.success(row) }
        }
    }
}
```

Region `what an erasure removes, and what it leaves`:

| Case | Asserts |
|---|---|
| `erasing a person removes what is theirs in every guild and nothing else` | with `theirs = ofPerson(ALICE)` and `others = ofPerson(BOB) + ofGuild(GUILD) + ofGuild(ELSEWHERE) + ofNobody()`, all stored: `eraser.eraseUser(ALICE)` is `Result.success(PERSON_REPORT)`; `(theirs + others).filter { it.isIn(storage) }` is `others` |
| `erasing a guild removes what is its own and its members' and nothing else` | `(theirs, others)` is `(ofPerson(ALICE) + ofPerson(BOB) + ofGuild(GUILD) + ofGuild(ELSEWHERE) + ofNobody()).partition { it.guild == GUILD }`, all stored: `eraser.eraseGuild(GUILD)` is `Result.success(GUILD_REPORT)`; what is still there is `others` |

Region `the report`:

| Case | Asserts |
|---|---|
| `an erasure that finds nothing reports its fixed data sets with zeros` | on an empty storage, `eraseUser(ALICE)` is `Result.success(NOTHING_OF_PERSON)` and `eraseGuild(GUILD)` is `Result.success(NOTHING_OF_GUILD)` |
| `erasing again finds nothing more` | store `ofPerson(ALICE) + ofGuild(GUILD)`; `eraseUser(ALICE)` is a success, and again it is `Result.success(NOTHING_OF_PERSON)`; `eraseGuild(GUILD)` is a success, and again `Result.success(NOTHING_OF_GUILD)` |

Region `what happens after an erasure`:

| Case | Asserts |
|---|---|
| `an erased subscription is in no scan, and recording for it brings nothing back` | for each `(theirs, erase)` of `erasures()`, on a new storage with `theirs` stored: keep `due = subscriptions.subscriptionsDue(KIND, T2, limit = MAX_PAGE_LIMIT).getOrThrow()`; `erase(storage)` is a success; `due.size` is 2; for each row of `due`: `recordSuccess(it.key, T2, T2, "cursor")`, `recordFailure(it.key, T2, T2, "error", pauseAfter = 1)` and `read(it.key)` are each `NotFound` of `Subscriptions`; `subscriptionsDue(KIND, T2, limit = 1)` and `subscriptionsOf(GUILD, limit = 1)` are each `Result.success(emptyList())` |
| `what is stored after an erasure is there` | for each of `erasures()`, on a new storage with `theirs` stored: `erase(storage)` is a success; store `theirs` again; every one of them is there |

Region `one step for every other call`:

```kotlin
    @Test
    fun `readers find all of the data or none of it while it is erased`() = runTest {
        withContext(Dispatchers.Default) {
            erasures().forEach { (theirs, erase) ->
                val storage = openStorage()
                repeat(ROUNDS) { round ->
                    theirs.forEach { it.store(storage) }
                    val erasing = async { erase(storage).getOrThrow() }

                    List(AT_ONCE) { async { storage.findWhile(erasing, theirs) } }.awaitAll().forEach { found ->
                        assertEquals(found.sortedDescending(), found, "round $round")
                        assertEquals(false, found.last(), "round $round")
                    }
                }
            }
        }
    }

    @Test
    fun `of erasures at once, one removes all of the data and the others find nothing`() = runTest {
        withContext(Dispatchers.Default) {
            erasures().forEach { (theirs, erase) ->
                val storage = openStorage()
                repeat(ROUNDS) { round ->
                    theirs.forEach { it.store(storage) }
                    val removed = List(AT_ONCE) { async { erase(storage).getOrThrow().counts.values.sum() } }.awaitAll()

                    assertEquals(listOf(theirs.size), removed.filter { it != 0 }, "round $round")
                }
            }
        }
    }
    //endregion
```

Region `cancellation`:

| Case | Asserts |
|---|---|
| `a cancelled caller erases nothing` | with `everything = ofPerson(ALICE) + ofGuild(GUILD)` stored: `assertCancelled` around `eraser.eraseUser(ALICE)` and around `eraser.eraseGuild(GUILD)`; everything is still there |

### 8.3 Component set

**The four runners,** in `component/bottools/storage/`. Their imports stand in the repository's region layout, as in the
sibling runners:

```kotlin
package com.spartanlabs.testing.component.bottools.storage

import com.spartanlabs.bottools.storage.InMemoryStorage
import com.spartanlabs.bottools.storage.SubscriptionStore
import com.spartanlabs.testing.support.bottools.storage.SubscriptionStoreContract

class InMemorySubscriptionStoreTest : SubscriptionStoreContract() {
    override suspend fun openStore(): SubscriptionStore = InMemoryStorage()
}
```

```kotlin
package com.spartanlabs.testing.component.bottools.storage

import com.spartanlabs.bottools.storage.SubscriptionStore
import com.spartanlabs.testing.support.bottools.storage.SubscriptionStoreContract
import com.spartanlabs.testing.support.bottools.storage.SuspendingStorage

class SuspendingSubscriptionStoreTest : SubscriptionStoreContract() {
    override suspend fun openStore(): SubscriptionStore = SuspendingStorage()
}
```

```kotlin
package com.spartanlabs.testing.component.bottools.storage

import com.spartanlabs.bottools.storage.InMemoryStorage
import com.spartanlabs.testing.support.bottools.storage.StorageUnderTest
import com.spartanlabs.testing.support.bottools.storage.UserDataEraserContract

class InMemoryUserDataEraserTest : UserDataEraserContract() {
    override suspend fun openStorage(): StorageUnderTest =
        InMemoryStorage().let { StorageUnderTest(it, it, it, it, it, it) }
}
```

```kotlin
package com.spartanlabs.testing.component.bottools.storage

import com.spartanlabs.testing.support.bottools.storage.StorageUnderTest
import com.spartanlabs.testing.support.bottools.storage.SuspendingStorage
import com.spartanlabs.testing.support.bottools.storage.UserDataEraserContract

class SuspendingUserDataEraserTest : UserDataEraserContract() {
    override suspend fun openStorage(): StorageUnderTest =
        SuspendingStorage().let { StorageUnderTest(it, it, it, it, it, it) }
}
```

| Class | Cases | KDoc |
|---|---|---|
| `InMemorySubscriptionStoreTest` | 39 | "Component tests - [InMemoryStorage] as [SubscriptionStore], held to the port's whole contract, [SubscriptionStoreContract]." |
| `SuspendingSubscriptionStoreTest` | 39 | "Component tests - [SuspendingStorage] as [SubscriptionStore]: the port's whole contract, [SubscriptionStoreContract], holds for a store that runs each call on another dispatcher." |
| `InMemoryUserDataEraserTest` | 9 | "Component tests - [InMemoryStorage] as the eraser of its own data, held to the port's whole contract, [UserDataEraserContract]." |
| `SuspendingUserDataEraserTest` | 9 | "Component tests - [SuspendingStorage] as the eraser of its own data: the port's whole contract, [UserDataEraserContract], holds for a store that runs each call on another dispatcher." |

**`component/bottools/storage/StoragePagesTest.kt`** (10 cases, s4). The class carries
`@OptIn(ExperimentalBotToolsApi::class)`; its KDoc: "Component tests - the page helpers over [InMemoryStorage]: each
emits the pages of its scan in order, reads nothing before it is collected, and ends on a short page or a failure." Its
watching store and its companion object:

```kotlin
    @OptIn(ExperimentalForInheritanceBotToolsApi::class)
    private class Watched(
        private val storage: SubscriptionStore,
        private val failAt: Int = 0,
        private val failure: Throwable = IllegalStateException(),
    ) : SubscriptionStore by storage {

        val reads = mutableListOf<DuePosition?>()
        val readAt = mutableListOf<Instant>()

        override suspend fun subscriptionsDue(
            kind: SubscriptionKind,
            now: Instant,
            after: DuePosition?,
            limit: Int,
        ): Result<List<Subscription>> {
            readAt += now
            reads += after
            if (reads.size == failAt) return Result.failure(failure)
            return storage.subscriptionsDue(kind, now, after, limit)
        }
    }

    private companion object {
        val T1 = Instant.parse("2026-12-24T10:00:00Z")
        val GUILD = GuildId(1)
        val KIND = SubscriptionKind("news")
        val PLUGIN = PluginId("reputation")

        suspend fun InMemoryStorage.subscribeAll(count: Int): List<SubscriptionKey> {
            val keys = List(count) { SubscriptionKey(GUILD, ChannelId(1L + it), KIND, "target") }
            keys.forEach { assertTrue(subscribe(it, SubscriptionSubject.Nobody, T1).isSuccess) }
            return keys
        }

        suspend fun Flow<Result<List<Subscription>>>.keys(): List<List<SubscriptionKey>> = map { it.key }

        suspend fun <T, R> Flow<Result<List<T>>>.map(of: (T) -> R): List<List<R>> =
            toList().map { page -> page.getOrThrow().map(of) }
    }
}
```

| Case | Asserts |
|---|---|
| `each helper emits every page of its scan in order` | with `keys = storage.subscribeAll(5)` and `entries = List(5) { KvKey(PLUGIN, KvOwner.Guild(GUILD), "text $it") }`, each put with `"value"`: `dueSubscriptionPages(KIND, T1, 2).keys()` and `guildSubscriptionPages(GUILD, 2).keys()` are each `keys.chunked(2)`; `pluginEntryPages(PLUGIN, 2).map { it.key }` and `guildEntryPages(PLUGIN, GUILD, 2).map { it.key }` are each `entries.chunked(2)` |
| `a full last page is not followed by an empty one, and an empty scan emits nothing` | on an empty store `dueSubscriptionPages(KIND, T1).toList()` is empty; with `keys = subscribeAll(4)`, `dueSubscriptionPages(KIND, T1, 2).keys()` is `keys.chunked(2)` |
| `a page has 100 elements unless another size is given` | after `subscribeAll(101)` and 101 puts of `KvKey(PLUGIN, KvOwner.Guild(GUILD), "text $it")`: the page sizes are each `listOf(100, 1)`: `.keys().map { it.size }` of `dueSubscriptionPages(KIND, T1)` and of `guildSubscriptionPages(GUILD)`, and `.map { it.key }.map { it.size }` of `pluginEntryPages(PLUGIN)` and of `guildEntryPages(PLUGIN, GUILD)` |
| `a size out of range is refused at the call` | no `runTest`: for sizes 0 and 1001, each of the four helpers on an `InMemoryStorage()`, called and not collected, throws `IllegalArgumentException` |
| `a failure is emitted once and ends the scan` | after `subscribeAll(4)`, with `failure = StorageException.Busy(5.seconds)` and `store = Watched(storage, failAt = 2, failure)`: `store.dueSubscriptionPages(KIND, T1, 2).toList()` has two elements, the first a success, the last `Result.failure(failure)`; `store.reads.size` is 2 |
| `a failure of the first page is the only element` | the same with `failAt = 1`: the list is `listOf(Result.failure(failure))` and `store.reads.size` is 1 |
| `nothing is read before the flow is collected, each collection starts over and one that stops reads no more` | after `subscribeAll(4)`, with `store = Watched(storage)` and `pages = store.dueSubscriptionPages(KIND, T1, 2)`: `store.reads` is empty; twice, the keys of `pages.first().getOrThrow()` are `keys.take(2)`; then `store.reads` is `listOf<DuePosition?>(null, null)` |
| `a collector that records each row meets every row once` | with `keys = subscribeAll(5)`: collect `dueSubscriptionPages(KIND, T1, 2)`, and for each row add its key to a list and `recordSuccess(it.key, T1, T1 + 1.hours, "").getOrThrow()`; the list is `keys` |
| `every page of a due scan is read with the now that was given` | after `subscribeAll(5)`, with `store = Watched(storage)` and `now = T1 + 1.hours`: `store.dueSubscriptionPages(KIND, now, 2).toList()`; `store.readAt` is `listOf(now, now, now)` |
| `the entry helpers leave out another plugin's entries, and the guild helper another guild's` | with `ofGuild = listOf(KvKey(PLUGIN, KvOwner.Guild(GUILD), "a"), KvKey(PLUGIN, KvOwner.Member(GUILD, UserId(1)), "b"))` and `elsewhere = KvKey(PLUGIN, KvOwner.Guild(GuildId(2)), "c")`, put those and `KvKey(PluginId("trivia"), KvOwner.Guild(GUILD), "d")`: `pluginEntryPages(PLUGIN, 10).map { it.key }` is `listOf(ofGuild + elsewhere)`; `guildEntryPages(PLUGIN, GUILD, 10).map { it.key }` is `listOf(ofGuild)` |

**`component/bottools/storage/ErasureReportTest.kt`** (5 cases, s3). KDoc: "Component tests - [ErasureReport]: a sorted
copy of its counts that nobody can change, [ErasureReport.Empty], and [ErasureReport.plus]." `trivia` below is
`DataSetName.ofPlugin(PluginId("trivia"))`; `AccountLinks` and `Subscriptions` are the constants of `DataSetName`.

| Case | Asserts |
|---|---|
| `the counts are kept and printed in the order of their names` | `ErasureReport(mapOf(trivia to 3, Subscriptions to 0, AccountLinks to 2))` has `counts.keys.toList()` of `listOf(AccountLinks, Subscriptions, trivia)`, `counts` equal to the map it was made from, and the text `ErasureReport(counts={core.account_links=2, core.subscriptions=0, kv.trivia=3})` |
| `the empty report holds no count` | `ErasureReport.Empty.counts` is `emptyMap()`, and `Empty` equals `ErasureReport(emptyMap())` |
| `two reports add up name by name and keep the names of both` | with `a` of `AccountLinks to 1, Subscriptions to 2` and `b` of `Subscriptions to 3, trivia to 4`: `a + b` holds `AccountLinks to 1, Subscriptions to 5, trivia to 4`; `a` and `b` still hold what they held |
| `a negative count is refused` | `ErasureReport(mapOf(AccountLinks to -1))` and the same with `Int.MIN_VALUE` throw `IllegalArgumentException` |
| `a report cannot be changed` | with `source = mutableMapOf(AccountLinks to 1)` and `report = ErasureReport(source)`: set `source[AccountLinks] = 5` and `source[Subscriptions] = 2`; `report.counts` is `mapOf(AccountLinks to 1)`. Then `report.counts as MutableMap<DataSetName, Int>`, under `@Suppress("UNCHECKED_CAST")` with the line comment "Cast only so that a write can be tried.", refuses `[AccountLinks] = 9` with `UnsupportedOperationException`, and `report.counts` is unchanged |

**`component/bottools/storage/StoredValuesTest.kt`** (7 cases become 11: s1, and s3 for the report). It gains these
private builders, each with the same default values in every call:

- `key(guild: Long = 1, channel: Long = 1, kind: String = "news", target: String = "target")`, a `SubscriptionKey`;
- `health(lastPolledAt = NotYet, lastSucceededAt = NotYet, nextPollAt = time, consecutiveFailures = 0,
  lastError = "")`, a `SubscriptionHealth` that is not paused. A sixth parameter would pass detekt's limit, so a paused
  one is written out;
- `subscription(key = key(), subject = SubscriptionSubject.Nobody, cursor = "", health = health())`, a `Subscription`.

Families added to `families`:

| Family | Builders, in order |
|---|---|
| `SubscriptionKey` | `key()`, `key(guild = 2)`, `key(channel = 2)`, `key(kind = "other")`, `key(target = "other")` |
| `SubscriptionSubject` | `Nobody`, `User(UserId(1))`, `User(UserId(2))` |
| `SubscriptionHealth` | `health()`, `health(lastPolledAt = at)`, `health(lastSucceededAt = at)`, `health(nextPollAt = time + 1.milliseconds)`, `health(consecutiveFailures = 1)`, `health(lastError = "error")`, `SubscriptionHealth(RecordedTime.NotYet, RecordedTime.NotYet, time, 0, "", paused = true)` |
| `Subscription` | `subscription()`, `subscription(key = key(target = "other"))`, `subscription(subject = SubscriptionSubject.User(UserId(1)))`, `subscription(cursor = "cursor")`, `subscription(health = health(consecutiveFailures = 1))` |
| `DuePosition` | `DuePosition(time, key())`, `DuePosition(time + 1.milliseconds, key())`, `DuePosition(time, key(target = "other"))` |
| `ErasureReport` (s3) | `Empty`, and reports of `AccountLinks to 0`, `AccountLinks to 1` and `Subscriptions to 1` |

Texts added to the case `a value prints its type and every property but a stored text`, with
`news = key(channel = 2)`, `polled = SubscriptionHealth(RecordedTime.NotYet, at, time, 2, "error", paused = true)` and,
for the three lines that hold them, the strings written whole:

| Value | Text |
|---|---|
| `news` | `SubscriptionKey(guild=1, channel=2, kind=news)` |
| `SubscriptionSubject.Nobody` | `Nobody` |
| `SubscriptionSubject.User(UserId(3))` | `User(user=3)` |
| `polled` | `SubscriptionHealth(lastPolledAt=NotYet, lastSucceededAt=At(time=1970-01-01T00:00:01Z), nextPollAt=1970-01-01T00:00:01Z, consecutiveFailures=2, paused=true)` |
| `subscription(news, SubscriptionSubject.User(UserId(3)), "cursor", polled)` | `Subscription(key=SubscriptionKey(guild=1, channel=2, kind=news), subject=User(user=3), health=SubscriptionHealth(lastPolledAt=NotYet, lastSucceededAt=At(time=1970-01-01T00:00:01Z), nextPollAt=1970-01-01T00:00:01Z, consecutiveFailures=2, paused=true))` |
| `DuePosition(time, news)` | `DuePosition(dueAt=1970-01-01T00:00:01Z, key=SubscriptionKey(guild=1, channel=2, kind=news))` |
| `ErasureReport(mapOf(DataSetName.AccountLinks to 1))` (s3) | `ErasureReport(counts={core.account_links=1})` |

The case `a text that no store may hold is refused by the value that would carry it` also expects the refusal of
`key(target = text)`, `subscription(cursor = text)` and `health(lastError = text)`. Four cases are added:

| Case | Asserts |
|---|---|
| `a target has 1 to 2048 characters` | `key(target = "")` and `key(target = "a".repeat(2049))` throw `IllegalArgumentException`; `key(target = "a".repeat(2048)).target.length` is 2048 |
| `a subscription's failures are never fewer than none` | `health(consecutiveFailures = -1)` throws `IllegalArgumentException` |
| `a next poll time and a due position hold whole milliseconds` | `health(nextPollAt = time + 999_999.nanoseconds).nextPollAt` and `DuePosition(time + 999_999.nanoseconds, key()).dueAt` are each `time` |
| `a subscription's due position is its next poll time and its key` | `subscription().duePosition` equals `DuePosition(time, key())` |

The class's KDoc becomes: "Component tests - the values a store takes and returns, in isolation: [AccountLink],
[GuildSetting], [JobState], [KvKey], [KvEntry], [KvOwner], [RecordedTime], [SubscriptionKey], [SubscriptionSubject],
[SubscriptionHealth], [Subscription], [DuePosition] and [ErasureReport] are equal by every property and print every
property but a stored text, each refuses a text or a count it may not hold, a stored time holds whole milliseconds, and
a subscription's due position is its next poll time and its key." In s1 it names no `ErasureReport`.

**`component/bottools/storage/StoragePortsGateTest.kt`** (2 cases, unchanged in name, s5). The list of the first case
gains `SubscriptionStore::class.java` and `UserDataEraser::class.java` after `PluginKvStore::class.java`, with their two
imports. The KDoc becomes: "Component tests - the gate on implementing a port: the class file of each port's interface
carries `@SubclassOptInRequired` with the inheritance marker, and [InMemoryStorage] carries no gate. Neither the
compiler nor the API dump notices when the annotation goes, so it is read from the class files."

### 8.4 Deterministic set

**`StoredTextDeterministicTest`** (2 cases become 4, s1):

| Case | Asserts |
|---|---|
| `a target is storable and has 1 to 2048 characters, counted as code points` | `StoredText.TARGET_MAX_LENGTH` is 2048; `requireKey(it, "It", StoredText.TARGET_MAX_LENGTH)` accepts `"a"`, `"a".repeat(2048)` and `pair.repeat(2048)`; it refuses `""`, `"a".repeat(2049)`, `pair.repeat(2049)` and `pair.repeat(2048) + "a"` with the message `It must be 1 to 2048 characters long`; it refuses each of `broken` |
| `texts are ordered by their UTF-8 bytes, each taken as unsigned` | `listOf("\uD83D\uDE00", "\uFF5E", "\u00E9", "b", "ab", "a1", "a", "A").sortedWith(StoredText.ORDER)` is `listOf("A", "a", "a1", "ab", "b", "\u00E9", "\uFF5E", "\uD83D\uDE00")`; `ORDER.compare("a", "a")` is 0; `ORDER.compare("\uFF5E", pair)` is below 0 while `"\uFF5E".compareTo(pair)` is above 0 |

**`RecordedTimeDeterministicTest`** (2 cases become 3, s1). It imports `toWholeMilliseconds`.

| Case | Asserts |
|---|---|
| `a time before the epoch is cut to the millisecond before it` | `toWholeMilliseconds()` of `1969-12-31T23:59:59.999999999Z` is `1969-12-31T23:59:59.999Z`, of `1969-12-31T23:59:59.998500Z` is `1969-12-31T23:59:59.998Z`, and of `1969-12-31T23:59:59.999Z` is itself |

**`StorageNamesDeterministicTest`** (s2). The case `the dataset names` also asserts that
`DataSetName.Subscriptions.value` is `core.subscriptions`.

**`ErasureReportDeterministicTest`,** new (4 cases, s3). KDoc: "Deterministic tests - [ErasureReport.plus] at its edges:
with the empty report, in either order, however reports are grouped, and at the largest count." With `a` of
`AccountLinks to 1, Subscriptions to 2`, `b` of `Subscriptions to 3, ofPlugin(PluginId("trivia")) to 4` and `c` of
`AccountLinks to 5`:

| Case | Asserts |
|---|---|
| `the empty report changes nothing it is added to` | `a + Empty` and `Empty + a` equal `a`; `Empty + Empty` equals `Empty` |
| `two reports add up alike in either order` | `a + b` and `b + a` equal a report of `AccountLinks to 1, Subscriptions to 5, kv.trivia to 4`, and print alike |
| `three reports add up alike however they are grouped` | `(a + b) + c` and `a + (b + c)` equal a report of `AccountLinks to 6, Subscriptions to 5, kv.trivia to 4` |
| `a count past an Int is refused` | with `max` of `AccountLinks to Int.MAX_VALUE`: `max` plus a report of `AccountLinks to 0` equals `max`; `max` plus one of `AccountLinks to 1` throws `ArithmeticException` |

### 8.5 Gating set

**`gating/bottools/storage/InMemoryStorageGatingTest.kt`** (21 cases become 33, s5). Its private companion object gains
`NEWS = SubscriptionKind("news")`, `ALICE = SubscriptionSubject.User(UserId(1))` and
`KEY = SubscriptionKey(GuildId(1), ChannelId(1), NEWS, "target")`, and a function
`millis(value: Long): Instant = Instant.fromEpochMilliseconds(value)`. Below, `tN` is `millis(N)`, `At(tN)` is
`RecordedTime.At(tN)` and `health(…)` abbreviates the constructor
`SubscriptionHealth(lastPolledAt, lastSucceededAt, nextPollAt, consecutiveFailures, lastError, paused)`;
`keyIn(guild, channel)` is `SubscriptionKey(GuildId(guild), ChannelId(channel), NEWS, "target")`, a private function of
the companion. The two cases of the page helpers carry `@OptIn(ExperimentalBotToolsApi::class)`.

| New case | Asserts |
|---|---|
| `a subscription is stored, read, kept when subscribed again and removed` | with `row = Subscription(KEY, ALICE, "cursor", health(NotYet, NotYet, t1, 0, "", false))`: `subscribe(KEY, ALICE, t1, "cursor")` and `read(KEY)` are `Result.success(row)`; `subscribe(KEY, SubscriptionSubject.Nobody, t2, "other")` is `Result.success(row)`; `unsubscribe(KEY)` is `Result.success(true)`, again `Result.success(false)`; `read(KEY)` fails with `NotFound`; `subscribe(KEY, SubscriptionSubject.Nobody, t2)` is the success of `Subscription(KEY, Nobody, "", health(NotYet, NotYet, t2, 0, "", false))` |
| `a success and failures up to the pause each change the whole of a subscription as they should` | after `subscribe(KEY, ALICE, t1)`: `recordFailure(KEY, t2, t3, "first", pauseAfter = 2)` returns the row with cursor `""` and `health(At(t2), NotYet, t3, 1, "first", false)`; `recordSuccess(KEY, t3, t4, "cursor")` is `Result.success(Unit)` and `read(KEY)` has `health(At(t3), At(t3), t4, 0, "", false)`; `recordFailure(KEY, t4, t5, "second", 2)` returns `health(At(t4), At(t3), t5, 1, "second", false)`; `recordFailure(KEY, t5, t6, "third", 2)` returns `health(At(t5), At(t3), t6, 2, "third", true)`; `read(KEY)` is that row; `subscriptionsDue(NEWS, t9, limit = 10)` is `Result.success(emptyList())`. Each row is compared whole, with cursor `cursor` after the success and the subject `ALICE` |
| `a pause and a resume each change the whole of a subscription as they should` | `subscribe(KEY, ALICE, t1, "cursor")`; `recordFailure(KEY, t2, t3, "error", pauseAfter = 5)` is a success; `pause(KEY, "reason")` is `Result.success(Unit)` and the whole row read has `health(At(t2), NotYet, t3, 1, "reason", true)`; `resume(KEY, t4)` is `Result.success(Unit)` and the whole row read has `health(At(t2), NotYet, t4, 0, "", false)`; `subscriptionsDue(NEWS, t4, limit = 1)` is `Result.success(listOf(thatRow))` |
| `a guild's subscriptions are listed in pages` | rows are `Subscription(keyIn(1, n), Nobody, "", health(NotYet, NotYet, t1, 0, "", false))` for `n` of 1, 2, 3; subscribe `keyIn(2, 1)` and then those three in reverse; `subscriptionsOf(GuildId(1), limit = 2)` is `Result.success(rows.take(2))`; `subscriptionsOf(GuildId(1), rows[1].key, limit = 2)` is `Result.success(rows.drop(2))`; with `limit = MAX_PAGE_LIMIT` it is all three |
| `the due subscriptions of a kind are read in pages` | subscribe `keyIn(1, n)` at `tn` for `n` of 3, 2, 1, and `SubscriptionKey(GuildId(1), ChannelId(1), SubscriptionKind("other"), "target")` at `t1`, each with `Nobody`; with `first` and `second` the rows of channels 1 and 2: `subscriptionsDue(NEWS, t2, limit = 1)` is `Result.success(listOf(first))`; `subscriptionsDue(NEWS, t2, first.duePosition, limit = 2)` is `Result.success(listOf(second))`; `first.duePosition` equals `DuePosition(t1, first.key)` |
| `a subscription's texts, a threshold and a position outside their rules are refused` | each throws `IllegalArgumentException`: a `SubscriptionKey` as `KEY` with the target `""`, and with `"a".repeat(2049)`; `subscribe(KEY, ALICE, t1, "\u0000")`; `recordSuccess(KEY, t1, t2, "\u0000")`; `recordFailure(KEY, t1, t2, "\u0000", 1)`; `pause(KEY, "\u0000")`; `recordFailure(KEY, t1, t2, "", pauseAfter = 0)`; `subscriptionsOf(GuildId(1), limit = 0)`; `subscriptionsDue(NEWS, t1, limit = MAX_PAGE_LIMIT + 1)`; `subscriptionsDue(NEWS, t1, DuePosition(t1, <a key of the kind "other">), limit = 1)`; `subscriptionsOf(GuildId(1), keyIn(2, 1), limit = 1)`. Then `read(KEY)` fails with `NotFound` |
| `erasing a person removes what is theirs and reports each dataset` | link `AccountLink(UserId(1), GameId("dota2"), AccountKind("steam"), "account")`; subscribe `KEY` with `ALICE` and `keyIn(1, 2)` with `Nobody`, at `t1`; put `"1"` under `KvKey(TRIVIA, KvOwner.User(UserId(1)), "a")` and `KvKey(TRIVIA, KvOwner.Global, "a")`; `eraseUser(UserId(1))` is the success of a report of `AccountLinks to 1, Subscriptions to 1, ofPlugin(TRIVIA) to 1`; the link, `KEY` and the person's entry read as `NotFound`; `keyIn(1, 2)` reads as a success and the global entry as `"1"` |
| `erasing a guild removes what is its own and reports each dataset` | set `"v"` under `GuildId(1)` and `SettingKey("a")`; subscribe `KEY` and `keyIn(2, 1)`; put `"1"` under the entries of `TRIVIA` owned by `Guild(GuildId(1))` and `Member(GuildId(1), UserId(1))`; link the account of the case above; `eraseGuild(GuildId(1))` is the success of a report of `GuildSettings to 1, Subscriptions to 1, ofPlugin(TRIVIA) to 2`; `settingsOf(GuildId(1))` and `entriesOfGuild(TRIVIA, GuildId(1), limit = 1)` are empty; `KEY` reads as `NotFound`; the link and `keyIn(2, 1)` read as successes |
| `an erasure of a store that holds nothing reports its fixed datasets with zeros` | `eraseUser(UserId(1))` is the success of a report of `AccountLinks to 0, Subscriptions to 0`; `eraseGuild(GuildId(1))` of `GuildSettings to 0, Subscriptions to 0` |
| `reports add up, and the empty one adds nothing` | with `a` of `Subscriptions to 1` and `b` of `Subscriptions to 2, AccountLinks to 3`: `a + b` equals a report of `AccountLinks to 3, Subscriptions to 3`; `a + ErasureReport.Empty` equals `a`; `ErasureReport.Empty.counts` is empty |
| `the page helpers emit the due and the listed subscriptions page by page` | subscribe `keyIn(1, n)` for `n` of 1, 2, 3 at `t1` with `Nobody`, `rows` as in the guild case: `dueSubscriptionPages(NEWS, t1, 2).toList()` and `guildSubscriptionPages(GuildId(1), 2).toList()` are each `listOf(Result.success(rows.take(2)), Result.success(rows.drop(2)))`; `dueSubscriptionPages(NEWS, t1).toList()` is `listOf(Result.success(rows))` |
| `the page helpers emit a plugin's entries page by page` | put the entries `KvEntry(KvKey(TRIVIA, KvOwner.Guild(GuildId(1)), it), it)` for `"a"`, `"b"`, `"c"`: `pluginEntryPages(TRIVIA, 2).toList()` and `guildEntryPages(TRIVIA, GuildId(1), 2).toList()` are each `listOf(Result.success(entries.take(2)), Result.success(entries.drop(2)))` |

Five landed cases change:

- `a miss names the data it was looked for in` gains, each paired with `DataSetName.Subscriptions`: `read(KEY)`,
  `recordSuccess(KEY, t1, t2, "")`, `recordFailure(KEY, t1, t2, "", 1)`, `pause(KEY, "")` and `resume(KEY, t2)`, with
  `t1` and `t2` as above.
- `a blank reason, a blank detail and a negative count of failures are refused` also expects the refusal of
  `SubscriptionHealth(NotYet, NotYet, t1, -1, "", false)` and of `ErasureReport(mapOf(DataSetName.AccountLinks to -1))`.
- `a dataset name sorts and prints as its text` puts `DataSetName.Subscriptions` first in its list, and expects
  `[core.account_links, core.guild_settings, core.job_states, core.subscriptions]`.
- `the stored values are equal by what they hold and print no stored text` adds to `values`: a `SubscriptionKey` as
  `KEY` with `text` as target; a `Subscription` of `KEY` with `ALICE`, `text` as cursor and
  `health(…, t1, 0, "", false)`; a `SubscriptionHealth` with `text` as `lastError`; a `DuePosition(t1, <that key>)`;
  `SubscriptionSubject.Nobody`; `ALICE`; and `ErasureReport(mapOf(DataSetName.AccountLinks to 1))`.
- `stored values that hold something else are not equal` adds to `pairs`: the same key, subscription, health and
  position, built from `it`; and asserts that `Nobody` is not equal to `ALICE`, nor an `ErasureReport` of
  `AccountLinks to 1` to one of `AccountLinks to 2`.

The KDoc of the class becomes: "Gating tests - the smoke cases of the stores and the erasure of [InMemoryStorage]: what
is stored is read back, is listed or scanned where the store has a list, changes as each record says, and is gone once
it is removed or erased; a text, a page limit, a threshold and a position outside their rules are refused; a
[DataSetName] is made, read, sorted and printed; each kind of [StorageException] carries what it says; an
[ErasureReport] adds up; the page helpers emit every page; and the stored values are equal by what they hold and print
no stored text. The component tests hold the rest of their behaviour."

### 8.6 Nonfunctional set

**`nonfunctional/bottools/storage/InMemoryStorageNonFunctionalTest.kt`** (2 cases, s5). The threads case also records a
failure for one shared subscription in every call and reads a due page; the cost case times two more pages. The second
case is renamed, since it now times more than entries. It imports `ChannelId`, `SubscriptionKind`, `Subscription`,
`SubscriptionKey` and `SubscriptionSubject` too. The class:

```kotlin
class InMemoryStorageNonFunctionalTest {

    @Test
    fun `calls from many threads lose nothing and tear no page`() {
        val storage = InMemoryStorage()
        // The shared subscription and a page of others, due one millisecond apart.
        runBlocking {
            repeat(PAGE + 1) {
                assertTrue(storage.subscribe(subscription(it), SubscriptionSubject.Nobody, millis(it)).isSuccess)
            }
        }
        val pool = Executors.newFixedThreadPool(THREADS)

        try {
            val work = List(THREADS) { thread -> Callable { runBlocking { storage.useFrom(thread) } } }

            pool.invokeAll(work).forEach { it.get() }
        } finally {
            pool.shutdownNow()
        }

        runBlocking {
            assertEquals(THREADS * CALLS, storage.read(JOB).getOrThrow().consecutiveFailures)
            assertEquals(THREADS * CALLS, storage.read(SHARED).getOrThrow().health.consecutiveFailures)
            // Each thread removes the entry of every second call again, so half of all entries stay.
            assertEquals(THREADS * CALLS / 2, storage.entriesOfPlugin(PLUGIN, limit = MAX_PAGE_LIMIT).getOrThrow().size)
        }
    }

    @Test
    fun `a page costs the same however many rows come after it`() {
        val pages = listOf<suspend (InMemoryStorage) -> Int>(
            { it.entriesOfPlugin(PLUGIN, limit = PAGE).getOrThrow().size },
            // One more than the guild holds, so that the scan has to notice where the guild ends.
            { it.entriesOfGuild(PLUGIN, GUILD, limit = PAGE + 1).getOrThrow().size },
            // One more than are due, so that the read has to notice where the due rows end.
            { it.subscriptionsDue(KIND, DUE, limit = PAGE + 1).getOrThrow().size },
            { it.subscriptionsOf(GUILD, limit = PAGE).getOrThrow().size },
        )
        // A hundred times as many rows after the page: a cost that grew with them would show far above MAX_RATIO.
        val small = storageOf(after = PAGE * 10)
        val large = storageOf(after = PAGE * 1_000)

        pages.forEach { page ->
            repeat(WARM_UP) {
                measure(small, page)
                measure(large, page)
            }
            // The smallest of many rounds, taken in turns, is the least disturbed by whatever else the machine does.
            val rounds = List(MEASURED) { measure(small, page) to measure(large, page) }
            val ofSmall = rounds.minOf { it.first }
            val ofLarge = rounds.minOf { it.second }

            assertTrue(ofLarge <= MAX_RATIO * ofSmall, "$ofSmall ns before few rows, $ofLarge ns before many")
        }
    }

    // One thread's share: a failure of a job and of the shared subscription, a page of due subscriptions, an entry that
    // stays and one that goes, and a page of entries read between them.
    private suspend fun InMemoryStorage.useFrom(thread: Int) {
        repeat(CALLS) { call ->
            val key = key(GUILD, "$thread.$call")

            assertTrue(recordFailure(JOB, DUE).isSuccess)
            // The next poll time moves the shared row among the others. It never pauses, so it stays due.
            assertTrue(recordFailure(SHARED, DUE, millis(call), "error", pauseAfter = Int.MAX_VALUE).isSuccess)
            val due = subscriptionsDue(KIND, millis(CALLS), limit = PAGE).getOrThrow()
            assertEquals(PAGE, due.size)
            assertEquals(due.map { it.key }.distinct(), due.map { it.key })
            val order = compareBy<Subscription>({ it.health.nextPollAt }, { it.key.channel.value })
            assertEquals(due.sortedWith(order), due)
            put(key, "value").getOrThrow()
            val page = entriesOfPlugin(PLUGIN, limit = PAGE).getOrThrow().map { it.key.text }
            assertEquals(page.distinct().sorted(), page)
            if (call % 2 == 0) assertEquals(Result.success(true), remove(key))
        }
    }

    // A store with one page of [GUILD]'s entries before [after] entries of another guild, and one page of its due
    // subscriptions before [after] more that are not due and are listed after them.
    private fun storageOf(after: Int): InMemoryStorage = InMemoryStorage().also { storage ->
        runBlocking {
            repeat(PAGE) { storage.put(key(GUILD, "text $it"), "value").getOrThrow() }
            repeat(after) { storage.put(key(NEXT_GUILD, "text $it"), "value").getOrThrow() }
            repeat(PAGE + after) {
                val nextPollAt = if (it < PAGE) DUE else LATER
                assertTrue(storage.subscribe(subscription(it), SubscriptionSubject.Nobody, nextPollAt).isSuccess)
            }
        }
    }

    // How long a batch of the same page takes, in nanoseconds.
    private fun measure(storage: InMemoryStorage, page: suspend (InMemoryStorage) -> Int): Long = runBlocking {
        val start = System.nanoTime()
        repeat(BATCH) { assertEquals(PAGE, page(storage)) }
        System.nanoTime() - start
    }

    private companion object {
        val PLUGIN = PluginId("trivia")
        val GUILD = GuildId(1)
        val NEXT_GUILD = GuildId(2)
        val JOB = JobId("poll")
        val KIND = SubscriptionKind("news")
        val DUE = Instant.fromEpochMilliseconds(0)
        val LATER = Instant.fromEpochMilliseconds(1)
        val SHARED = subscription(0)

        const val THREADS = 8
        const val CALLS = 200

        const val PAGE = 100
        const val BATCH = 200
        const val WARM_UP = 10
        const val MEASURED = 20

        // Far above what noise makes of two equal costs, and far below what a walk over every row after it costs.
        const val MAX_RATIO = 10

        fun key(guild: GuildId, text: String): KvKey = KvKey(PLUGIN, KvOwner.Guild(guild), text)

        // A subscription of GUILD in a channel of its own; a higher index is listed later.
        fun subscription(index: Int): SubscriptionKey = SubscriptionKey(GUILD, ChannelId(1L + index), KIND, "target")

        fun millis(value: Int): Instant = Instant.fromEpochMilliseconds(value.toLong())
    }
}
```

The class's KDoc: its first sentence becomes "Non-functional tests - [InMemoryStorage] under threads and size: calls
from eight threads lose nothing and tear no page, and a page costs the same however many rows come after it."; the
paragraph on the cost case stays.

**`nonfunctional/bottools/storage/StoredValuesNonFunctionalTest.kt`** (2 cases, s5). Both keep their names and gain the
texts of a subscription. It imports `ChannelId`, `SubscriptionKind`, `Subscription`, `SubscriptionHealth`,
`SubscriptionKey`, `SubscriptionSubject` and `kotlin.time.Instant` too, and gains
`private val time = Instant.fromEpochMilliseconds(0)`, `news(target)` and `health(error)`:

```kotlin
    private fun news(target: String): SubscriptionKey =
        SubscriptionKey(GuildId(1), ChannelId(1), SubscriptionKind("news"), target)

    private fun health(error: String): SubscriptionHealth =
        SubscriptionHealth(RecordedTime.NotYet, RecordedTime.NotYet, time, 0, error, paused = false)
```

- `no value prints a stored text` becomes a `runTest` case. On an `InMemoryStorage`, with `secret = news(SECRET)`:
  `subscribe(secret, SubscriptionSubject.Nobody, time, SECRET)` is a success, `pause(secret, SECRET).getOrThrow()`, and
  `paused = read(secret).getOrThrow()`. To its list of values it adds `secret`, `paused`, `paused.health` and
  `paused.duePosition`: the row holds the sentinel as target, cursor and pause reason, which is its last error.
- `no refusal and no miss holds the text it is about` adds to `refused`: `news(broken)`, `news(SECRET.repeat(200))`,
  which passes 2048 characters where 100 repeats do not,
  `Subscription(news("a"), SubscriptionSubject.Nobody, broken, health(""))` and `health(broken)`. It also expects
  `IllegalArgumentException`, without the sentinel, from `subscribe(news("a"), Nobody, time, broken)`,
  `recordSuccess(news("a"), time, time, broken)`, `recordFailure(news("a"), time, time, broken, 1)` and
  `pause(news("a"), broken)`. And for `news(SECRET)` on an empty store, the failures of `read`, `recordSuccess`,
  `recordFailure`, `pause` and `resume` do not hold it.

### 8.7 Sets this change does not use

Integration, end-to-end and user acceptance: no file, process or network is involved and no application journey changes.
The SQLite storage runs the suite in its integration set.

The change adds 134 test cases: the 48 of the suite run twice (96), and 38 others (component: 10, 5 and 4;
deterministic: 2, 1 and 4; gating: 12). The module's `test` task is then expected to run 626 tests in 88 classes: gating
49, component 463, deterministic 82, integration 15, nonfunctional 17.

### 8.8 What to run (R-1025)

Only what exercises the change.

| Run | Why |
|---|---|
| `./gradlew :bottools-core:check` | the new and changed tests, `apiCheck`, the detekt tasks with `detektTestFixtures`, Dokka and the checks of what is published |
| `./gradlew :bottools-core:gatingTest :bottools-core:componentTest :bottools-core:deterministicTest :bottools-core:nonfunctionalTest` | each new class has a result file under its set's `bottools-core/build/test-results/<task>/`, which catches a class in the wrong package |
| `./gradlew :bottools-core:generatePomFileForMavenPublication :bottools-core:generateMetadataFileForMavenPublication` | the files under `bottools-core/build/publications/maven/` hold none of `junit`, `kotlin-test`, `coroutines-test`, `test-fixtures` |
| `./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate` | the new sources and declarations fold into the umbrella's jars and the root's API reference |

`./gradlew :bottools-core:apiDump` runs in each of s1, s2 and s3.

**Not run, and why.** The tests of build-logic: no build-logic file changes, and they build samples of their own. The
tests of the other modules: their sources are unchanged, and the dump shows that core only gains declarations.

**Not automated.** That another module's implementation without the opt-in fails to compile; the gate test reads the
class bytes instead. That a store outside this module passes the suite. That a store reports a broken stored row as
`Corrupt`, because the suite writes only through the ports and cannot make one. How the API pages and the README read.

---

## 9. Risks and edge cases

- **A scan position taken after recording** skips rows. The KDoc of `duePosition` says when to take it, and the page
  helpers take it themselves.
- **A poll under way during an erasure** ends in `NotFound`. A message it posted before recording is already sent. A
  poller treats `NotFound` as "the row is gone" and does not subscribe again, which would bring the data back.
- **A poll under way while its row is paused** records its outcome and leaves the row paused, but clears or replaces the
  reason ([§5.4](#54-transitions)).
- **A next poll time that is already due** brings the row back in the same scan ([§5.5](#55-order-and-pages)).
- **`subscribe` for a row that is there** ignores its arguments, the subject included. A caller compares what comes
  back.
- **A person put into a target only** is not found by an erasure.
- **Error texts with secrets** are stored as given, and a store's rows are not encrypted by anything here.
- **The in-memory erasure** holds every other call while it looks through the rows.
- **A buffered flow** of a page helper reads pages before the collector asks for them.
- **The text order costs an encoding.** `StoredText.ORDER` encodes both texts at each comparison, so work on many rows
  that differ only in their text allocates more. It is met in memory only, by the store for tests and small bots.
- **Times.** A time before the epoch is cut to the earlier millisecond, and one beyond a `Long` of milliseconds stops at
  its bound. Another store cuts the same way, which `toEpochMilliseconds` does.
- **The gate** can be removed with nothing in the compiler or the dump noticing; the gate test holds it.
- **The bound of 2048** can be raised and never lowered.
- **Names are fixed for good.** The JVM names of the operations embed the id types' package and names, and later
  releases read `core.subscriptions`.
- **The compiler is a release candidate,** and the gate test rests on how it writes the annotation.
- **An ignored `Result`** is not flagged by the compiler, so a failed record can pass unnoticed.
- **The cost case compares times,** against a bound of 10 ([§3](#3-assumptions)).
- **Compatibility.** Only additions; nothing is published; no other repository is affected.

---

## 10. Version control

- **Branch:** `feat/issue-71-subscriptions-and-erasure`, cut from `main`. No commit sequence is proposed here.
- **Changes that land together as one coherent unit:**
  `feat(core): add subscriptions, user-data erasure and page helpers`, with stages s1 to s6: the main files, the dump,
  the fixtures, the tests, the three repository documents and the two moved comments. This plan and the dated note of
  [§6.10](#610-the-dated-note-in-the-phase-design) ride with it.
- **Not carried into this unit of change:** the generated board files the working tree holds, which are never edited by
  hand: `docs/plans/board.js`, `docs/plans/board.json` and `docs/plans/index.html`; and the `dashboard.html`, `plan.js`
  and `plan.json` of `docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/`, of its `69-storage-keyed-stores/`
  folder and of this unit's folder, `71-storage-subscriptions-and-erasure/`.
- **Trailers:** each commit message ends with the attribution trailer in force when it is made.

---

## 11. Interfaces with sibling units

**Consumed,** all landed, as built.

- **[#64](https://github.com/SpartanLaboratories/KotlinBottools/issues/64) `failure-foundations`:**
  `ExperimentalForInheritanceBotToolsApi`.
- **[#65](https://github.com/SpartanLaboratories/KotlinBottools/issues/65) `test-fixtures-packaging`:** the packaging of
  the fixtures and the detekt exemptions of `config/detekt/detekt.yml`. Nothing of them changes.
- **[#66](https://github.com/SpartanLaboratories/KotlinBottools/issues/66) `ids-and-names`:** `GuildId`, `ChannelId`,
  `UserId`, `SubscriptionKind`, `PluginId`.
- **[#69](https://github.com/SpartanLaboratories/KotlinBottools/issues/69) `storage-keyed-stores`:**
  `StorageException.NotFound(dataSet, cause)`, `DataSetName`, `RecordedTime`, `KvKey`, `KvEntry`, `KvOwner`,
  `MAX_PAGE_LIMIT`, `requirePageLimit`, `StoredText`, `AccountLinkStore`, `GuildSettingStore`, `JobStateStore`,
  `PluginKvStore`, `InMemoryStorage`, `ContractSupport` and `SuspendingStorage`.
- **The build skeleton:** the marker `ExperimentalBotToolsApi`.
- **[#67](https://github.com/SpartanLaboratories/KotlinBottools/issues/67) `text-codecs`** and
  **[#68](https://github.com/SpartanLaboratories/KotlinBottools/issues/68) `logging-events`:** nothing.

**Provided,** in `com.spartanlabs.bottools.storage`. The two interfaces are gated; `equals`, `hashCode` and `toString`
are left out.

```kotlin
public value class DataSetName {                       // gains, in its companion object:
    public companion object { public val Subscriptions: DataSetName }
}

public class SubscriptionKey(                          // each a val
    guild: GuildId, channel: ChannelId, kind: SubscriptionKind, target: String,
)

public sealed interface SubscriptionSubject {
    public data object Nobody : SubscriptionSubject
    public class User(public val user: UserId) : SubscriptionSubject
}

public class SubscriptionHealth(                       // each a val
    lastPolledAt: RecordedTime, lastSucceededAt: RecordedTime, nextPollAt: Instant, consecutiveFailures: Int,
    lastError: String, paused: Boolean,
)

public class Subscription(                             // each a val
    key: SubscriptionKey, subject: SubscriptionSubject, cursor: String, health: SubscriptionHealth,
) {
    public val duePosition: DuePosition
}

public class DuePosition(dueAt: Instant, key: SubscriptionKey)                            // each a val

public interface SubscriptionStore {
    public suspend fun subscribe(
        key: SubscriptionKey, subject: SubscriptionSubject, nextPollAt: Instant, cursor: String = "",
    ): Result<Subscription>
    public suspend fun unsubscribe(key: SubscriptionKey): Result<Boolean>
    public suspend fun read(key: SubscriptionKey): Result<Subscription>
    public suspend fun subscriptionsOf(
        guild: GuildId, after: SubscriptionKey? = null, limit: Int,
    ): Result<List<Subscription>>
    public suspend fun subscriptionsDue(
        kind: SubscriptionKind, now: Instant, after: DuePosition? = null, limit: Int,
    ): Result<List<Subscription>>
    public suspend fun recordSuccess(
        key: SubscriptionKey, now: Instant, nextPollAt: Instant, cursor: String,
    ): Result<Unit>
    public suspend fun recordFailure(
        key: SubscriptionKey, now: Instant, nextPollAt: Instant, error: String, pauseAfter: Int,
    ): Result<Subscription>
    public suspend fun pause(key: SubscriptionKey, reason: String): Result<Unit>
    public suspend fun resume(key: SubscriptionKey, nextPollAt: Instant): Result<Unit>
}

public class ErasureReport(counts: Map<DataSetName, Int>) {
    public val counts: Map<DataSetName, Int>
    public operator fun plus(other: ErasureReport): ErasureReport
    public companion object { public val Empty: ErasureReport }
}

public interface UserDataEraser {
    public suspend fun eraseUser(user: UserId): Result<ErasureReport>
    public suspend fun eraseGuild(guild: GuildId): Result<ErasureReport>
}

@ExperimentalBotToolsApi
public fun SubscriptionStore.dueSubscriptionPages(
    kind: SubscriptionKind, now: Instant, pageSize: Int = 100,
): Flow<Result<List<Subscription>>>
@ExperimentalBotToolsApi
public fun SubscriptionStore.guildSubscriptionPages(
    guild: GuildId, pageSize: Int = 100,
): Flow<Result<List<Subscription>>>
@ExperimentalBotToolsApi
public fun PluginKvStore.pluginEntryPages(plugin: PluginId, pageSize: Int = 100): Flow<Result<List<KvEntry>>>
@ExperimentalBotToolsApi
public fun PluginKvStore.guildEntryPages(
    plugin: PluginId, guild: GuildId, pageSize: Int = 100,
): Flow<Result<List<KvEntry>>>

public class InMemoryStorage :
    AccountLinkStore, GuildSettingStore, JobStateStore, PluginKvStore, SubscriptionStore, UserDataEraser
```

What each unit takes and must honour:

- **[#70](https://github.com/SpartanLaboratories/KotlinBottools/issues/70) `typed-settings`** and
  **[#72](https://github.com/SpartanLaboratories/KotlinBottools/issues/72) `configuration`:** regenerate the API dump
  after this unit; nothing else.
- **[#6](https://github.com/SpartanLaboratories/KotlinBottools/issues/6), the SQLite storage:**
  - runs all six classes of the suite, `UserDataEraserContract` over one database;
  - reports a stored row that a name, an id or a value type refuses as `Corrupt`, and tests that itself;
  - checks a text by building the `Subscription` or `SubscriptionHealth` that carries it, before the row is looked up,
    and checks `limit`, `after` and `pauseAfter` itself;
  - makes each transition and each erasure one transaction;
  - builds a report from the fixed datasets of the operation and the plugin datasets that lost something;
  - stores the next poll time, in the milliseconds of `toEpochMilliseconds`, with an index on kind, paused, next poll
    time, guild, channel and target.
- **[#7](https://github.com/SpartanLaboratories/KotlinBottools/issues/7), the bot runtime:** computes the next times and
  the threshold; merges its plugins' reports with the store's by `plus`; runs `eraseGuild` when a bot leaves a guild,
  where that is configured. The store's erasure removes a plugin's entries, so a plugin's own hook removes only what
  the plugin keeps elsewhere, and by default nothing.
- **[#10](https://github.com/SpartanLaboratories/KotlinBottools/issues/10), the trackers, and
  [#15](https://github.com/SpartanLaboratories/KotlinBottools/issues/15), the feeds:** define the kinds and the helpers
  that build a key; treat `NotFound` from a change as "the row is gone" and go on; pass an error text without a secret;
  name the person a row is about as its subject.
- **[#5](https://github.com/SpartanLaboratories/KotlinBottools/issues/5), the command model:** uses the stores.
- **[#17](https://github.com/SpartanLaboratories/KotlinBottools/issues/17), published test fixtures:** publishes the
  suite, if it does.
- **[MagicBot#4](https://github.com/SpartanLaboratories/MagicBot/issues/4), the legacy import:** writes through
  `subscribe` with a starting cursor, so a second run resets nothing.
- **[#58](https://github.com/SpartanLaboratories/KotlinBottools/issues/58), import grouping:** the new files group their
  imports in regions.
- **The ABI dump:** this unit regenerates it on top of #69's; #70 and #72 regenerate it after this one.

---

## 12. Sequencing and follow-ups

The stages run in the order of [§5.12](#512-stages). `consequences.md` and the as-built record are written with the
work.

Left for later, beside what [§4](#4-non-goals) names with its owner:

- The ports leave the gate once the SQLite storage and an application have built against them, recorded in the
  changelog.
- The page helpers leave Experimental once the match tracker
  ([#10](https://github.com/SpartanLaboratories/KotlinBottools/issues/10)) and the feed poll
  ([#15](https://github.com/SpartanLaboratories/KotlinBottools/issues/15)) use them.
- Marking the operations so that a consumer's compiler warns about an ignored `Result` (`@MustUseReturnValues`) is a
  choice for the whole library.
- The move to Kotlin 2.5.0, due before the first release, runs the gate test again.
- The API pages show a Mermaid diagram of a KDoc as its source; rendering it is a change to the build's Dokka setup.
- `InMemoryStorage` keeps the empty maps of emptied groups.

---

## 13. Considerations

None.
