# The keyed stores: failure kinds, four stores, InMemoryStorage and the contract suite

## Association

- **Covers:** [SpartanLaboratories/KotlinBottools#69](https://github.com/SpartanLaboratories/KotlinBottools/issues/69),
  *"Phase 2 · 6 — Storage failure kinds, the keyed stores, InMemoryStorage and the contract suite"*, a sub-issue of
  [#4](https://github.com/SpartanLaboratories/KotlinBottools/issues/4), *"Phase 2 — Core foundation: ids, failures, settings,
  storage ports and configuration"*.
- **Architecture:** [`../architecture.md`](../architecture.md), the phase design, unit `storage-keyed-stores`
  ([§13.1](../architecture.md#131-the-units), row 6), with the systems it implements in
  [§7.6](../architecture.md#76-storage-ports), [§7.7](../architecture.md#77-inmemorystorage) and
  [§7.8](../architecture.md#78-the-port-contract-suite), the build change in [§7.11](../architecture.md#711-build-changes),
  the package in [§5.1](../architecture.md#51-packages), the edges in [§5.2](../architecture.md#52-dependency-direction),
  the tiers in [§5.3](../architecture.md#53-what-the-unit-exposes-and-at-which-tier) and
  [§10](../architecture.md#10-extension-and-stability), the seams in [§8](../architecture.md#8-interactions), the attachment
  points in [§9](../architecture.md#9-integration-with-existing-systems-and-adoption) and the risks in
  [§14](../architecture.md#14-risks-at-the-systems-level).
- **Research:** this unit has no research of its own; it rests on the phase's,
  [`../research/README.md`](../research/README.md).
- **Consequences:** [`consequences.md`](consequences.md), what the change does to its surroundings and what it leaves behind.
- **Branch:** `feat/issue-69-keyed-stores`, cut from `main`; this plan is committed on it with the work it describes
  ([§10](#10-version-control)).
- **What this plans:** in `bottools-core`, package `com.spartanlabs.bottools.storage`: `StorageException` with its six kinds,
  `DataSetName`, the four stores `AccountLinkStore`, `GuildSettingStore`, `JobStateStore` and `PluginKvStore` with their
  value types, and `InMemoryStorage`; the test fixtures of `bottools-core` with the stores' contract suite; the tests; and
  the README, CHANGELOG and CONTRIBUTING lines that describe the stores.
- **Status:** planning only.
- **Version:** unchanged, `1.0.0-SNAPSHOT`; nothing is published.

---

## 1. Requirements

**Goals.**

1. `bottools-core` exposes in `com.spartanlabs.bottools.storage`: `StorageException` with its six kinds, `DataSetName`, the
   four stores `AccountLinkStore`, `GuildSettingStore`, `JobStateStore` and `PluginKvStore` with their value types,
   `MAX_PAGE_LIMIT`, and `InMemoryStorage`.
2. Every operation is `suspend`, is one complete unit of work, and returns a `Result` whose failure is a `StorageException`.
   No signature holds a JDA, `java.sql` or serialization type, a transaction or a clock.
3. Every implementation returns the same lists in the same order and pages them the same way.
4. No message, property or `toString` of a type here holds a key's text, a value, an account or a cursor, except the property
   whose job is to carry it.
5. Implementing a store needs an opt-in, calling one needs none, and a test fails when a store loses that gate.
6. One suite states the contract as tests. `InMemoryStorage` passes it here, another store runs it later, and it is never
   published.

Four points the phase design leaves open are fixed here:

- A removal returns `Result<Boolean>`: it succeeds either way, `true` when something was removed and `false` when nothing was
  there. See [§5.2](#52-rules-that-hold-for-every-store).
- A key's text and an account are 1 to 256 characters long, counted as Unicode code points. Setting values, entry values and
  job cursors have no length limit and may be empty. A text that holds a broken surrogate pair or U+0000 is refused with
  `IllegalArgumentException`. See [§5.2](#52-rules-that-hold-for-every-store).
- `recordFailure(job, nextDueAt)` stores the next due time together with the failure. See [§5.5](#55-job-states).
- This change adds a dated note to the phase design's [§7.6](../architecture.md#76-storage-ports). See
  [§6.10](#610-the-dated-note-in-the-phase-design).

**Acceptance criteria.**

- The types and stores behave as [§5](#5-design) states, and each behaviour has a test in [§8](#8-the-tests); what is not
  automated is named in [§8.8](#88-what-to-run-r-1025).
- The suite passes over `InMemoryStorage` and over a store that runs every call on another dispatcher.
- `./gradlew :bottools-core:check` passes with the dump of [§6.11](#611-the-abi-dump-and-the-version),
  `verifyNoPublishedTestFixtures` and `detektTestFixtures` among its checks.
- The generated POM and module metadata name no test fixtures and no test library.
- The documents carry the text of [§6.9](#69-readme-changelog-and-contributing).

---

## 2. Current state

### 2.1 Baseline

The baseline is `main` at `5502036`, after pull request #81.

- `bottools-core` has no `storage` package: its main sources hold `annotation`, `failure`, `id`, `logging`, `result` and
  `text`. No built module stores anything; `bottools-data-sqlite` and `bottools-stats` hold test sources alone.
- No module applies `java-test-fixtures`.
- `bottools-core/build.gradle.kts:1-13` applies `bottools.published-library` alone, declares JDA and kotlinx-coroutines as
  `api`, jda-ktx, kotlin-logging and slf4j-api as `implementation`, and `testImplementation(libs.kotlinx.coroutines.test)`.
- `gradle/libs.versions.toml:13` already holds `kotlinx-coroutines-test`.
- `build-logic/src/main/kotlin/BotToolsBuild.kt:73` holds `JUNIT_BOM_VERSION`.
- `build-logic/src/main/kotlin/bottools.published-library.gradle.kts` skips the three test-fixtures variants of a module that
  applies the plugin (from line 71), registers `verifyNoPublishedTestFixtures` (line 122) and joins it to `check` and to
  every publication (lines 125-134). It runs Dokka with `failOnWarning` (line 92) and `reportUndocumented` (line 98).
- `build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts` turns explicit API mode on (line 23), joins each
  compilation's own detekt task to `check` (lines 54-57), declares the test dependencies (lines 61-68) and registers the
  test-set tasks (line 72).
- `config/detekt/detekt.yml:8-15` describes the exemptions of test fixtures: `InjectDispatcher` and nine rules that test code
  trips leave `src/testFixtures` alone. The two source guards, `ForbiddenMethodCall` and `ForbiddenImport`, do read it.
- `bottools-core/src/main/kotlin/com/spartanlabs/bottools/failure/BotToolsException.kt:23` is the base of every expected
  failure: abstract, stackless, with a protected constructor taking a message and a cause.
- `…/bottools/annotation/ExperimentalForInheritanceBotToolsApi.kt:27` is the marker that gates implementing a seam.
- `…/bottools/id/NameSyntax.kt:21` is the names' grammar, an internal object with `NAME_MAX_LENGTH = 64`,
  `requireValid(text, maxLength)` and `parse(text, maxLength, make)`.
- The ids are value classes over a signed `Long` that refuse `0` and print it unsigned (`…/bottools/id/GuildId.kt:21`). The
  six names have the shape of `JobId` (`…/bottools/id/JobId.kt:30`) and are comparable by their ASCII text.
- Five test classes hold the same private `classFileText` helper, all under
  `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/`:
  `annotation/ExperimentalBotToolsApiTest.kt:91`, `annotation/ExperimentalForInheritanceBotToolsApiTest.kt:93`,
  `annotation/SupportedExtensionTest.kt:78`, `text/TextCodecTest.kt:128` and `text/TextParserTest.kt:72`.
- `bottools-core/api/bottools-core.api` is 261 lines.

### 2.2 Outside-world facts this unit rests on

| Fact | Source |
|---|---|
| sqlite-jdbc 3.53.4.0, the driver the parent architecture pins ([§5.4](../../architecture.md#54-third-party-libraries)), binds a text as its UTF-8 bytes (`getBytes(UTF_8)`) and reads it back with `new String(bytes, UTF_8)` | [`NativeDB.java`](https://github.com/xerial/sqlite-jdbc/blob/3.53.4.0/src/main/java/org/sqlite/core/NativeDB.java#L506-L519) |
| Java's `getBytes(Charset)` replaces an unpaired surrogate with the charset's replacement, `?` in UTF-8. A store would return another text than it was given, and two different broken texts would become one | [`String.getBytes(Charset)`](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html#getBytes%28java.nio.charset.Charset%29) |
| SQLite leaves the result of an expression over a text that holds U+0000 undefined, and advises against storing one | [`sqlite3_bind_text`](https://www.sqlite.org/c3ref/bind_blob.html), [NUL characters in strings](https://www.sqlite.org/nulinstr.html) |
| SQLite compares texts by their UTF-8 bytes, `String.compareTo` by UTF-16 units. U+FF5E sorts before U+1F600 by the first and after it by the second | [`storage-port-shapes.md`](../research/storage-port-shapes.md#f11-text-order-differs-between-kotlin-and-sqlite-and-so-does-what-the-same-order-means-consensus-both-documents) F11 |
| A scan that goes on after the last key it read skips no row when rows leave during the scan; one that counts an offset does | [`storage-port-shapes.md`](../research/storage-port-shapes.md#f1-offset-paging-skips-rows-when-the-scan-itself-changes-the-filter-keyset-paging-does-not-consensus-with-an-inference-for-this-case) F1 |
| The compiler refuses a suspension point inside `synchronized` | [`storage-port-shapes.md`](../research/storage-port-shapes.md#f6-the-compiler-enforces-no-suspension-while-holding-a-jvm-lock-consensus-compiler-source) F6 |
| A call from a cancelled coroutine can be made to apply nothing; one cancelled while it runs may have been applied | [`storage-port-shapes.md`](../research/storage-port-shapes.md#f7-cancellation-of-a-port-call-a-pre-cancelled-call-applies-nothing-a-call-cancelled-in-flight-may-still-have-been-applied-consensus-library-kdoc-with-an-inference-about-sqlite) F7 |
| `@SubclassOptInRequired` is stable at Kotlin 2.5, the ABI dump does not record it, and it does not reach a sub-interface | [`implementation-opt-in-and-binary-surface.md`](../research/implementation-opt-in-and-binary-surface.md#f1-subclassoptinrequired-is-stable-at-kotlin-25-it-was-experimental-until-210-established-consensus-stdlib-source-at-v250-rc) F1, [F3](../research/implementation-opt-in-and-binary-surface.md#f3-binary-compatibility-validator-0182-and-the-gate-established-source-at-the-tag-plus-measured), [§5](../research/implementation-opt-in-and-binary-surface.md#5-pitfalls-and-regrets) |
| Explicit API mode, Dokka and the ABI validator leave the test fixtures alone, and the fixtures see the module's `internal` declarations | [`contract-suite-packaging.md`](../research/contract-suite-packaging.md#f1-the-kotlin-plugin-wires-the-three-compilations-established-consensus-source-at-the-tag-plus-observed) F1, [F2](../research/contract-suite-packaging.md#f2-explicit-api-mode-does-not-reach-testfixtures-established-consensus-source-at-the-tag-plus-observed), [F5](../research/contract-suite-packaging.md#f5-dokka-suppresses-non-main-compilations-by-default-established-consensus-source-at-the-tag-plus-observed), [F6](../research/contract-suite-packaging.md#f6-the-validator-dumps-main-only-established-consensus-source-at-the-tag-plus-observed) |
| `Instant.toEpochMilliseconds()` drops the part below a millisecond, toward zero, and stops at the bounds of a `Long` | [`time-types.md`](../research/time-types.md#5-pitfalls-and-regrets) §5 |

---

## 3. Assumptions

| Assumption | If it turns out false |
|---|---|
| A SQLite store can keep the contract as it stands: its default text order is the order of [§5.6](#56-order-and-pages), its integers are signed 64-bit, and the text rule removes every text it could change. This rests on the sources of [§2.2](#22-outside-world-facts-this-unit-rests-on), not on a run | The SQLite storage ([#6](https://github.com/SpartanLaboratories/KotlinBottools/issues/6)) meets it when it runs the suite, and the rule or the order changes before the first release |
| 256 code points are enough for a plugin's keys and for an account in its provider's own form | The bound is raised in a later release, which refuses nothing that was accepted before |
| Kotlin 2.5.0 writes the gate into a class file as the 2.5.0-RC compiler does | The gate test fails on the move to 2.5.0 and its two searched names change |
| The cost case's bound of 10 separates a right page from a wrong one on other machines too: a right page costs about the same in both of its stores, while one that walks every entry after it grows with the store, and the large store holds a hundred times as many entries after the page | The case fails with no defect, and its batch grows |

---

## 4. Non-goals

### No subscriptions, no erasure and no page helpers

`SubscriptionStore`, `UserDataEraser`, `ErasureReport`, `DataSetName`'s constant for subscriptions and the `Flow` page
helpers belong to [#71](https://github.com/SpartanLaboratories/KotlinBottools/issues/71), which extends `InMemoryStorage` and
the suite in place.

### No typed access to settings

`Setting<T>` and the typed `read`, `write`, `readFormatted` and `writeParsed` belong to
[#70](https://github.com/SpartanLaboratories/KotlinBottools/issues/70). `GuildSettingStore` stays text in and text out.

### No durable store

The SQLite storage is [#6](https://github.com/SpartanLaboratories/KotlinBottools/issues/6). The kinds only a durable store
can raise are declared and tested here as types, and raised by nothing here.

### No published test fixtures

Publishing them is Phase 18 ([#17](https://github.com/SpartanLaboratories/KotlinBottools/issues/17)). No build-logic file
changes.

### No change to the ids, the names, the codecs or the events

All are used as they are. `storage` depends on neither `text` nor `logging`, so a store logs nothing.

### No test in another module

The first other module to run the suite is `bottools-data-sqlite`, with the SQLite storage. The packaging check already
covers what a consumer could receive. The version catalog gains no entry.

---

## 5. Design

### 5.1 Shape

Sixteen new main files in `com.spartanlabs.bottools.storage`:

| File | Declares | Tier |
|---|---|---|
| `DataSetName.kt` | `value class DataSetName`, the name of a set of stored data | Stable Core |
| `StorageException.kt` | `abstract class StorageException` and its six kinds | Stable Core |
| `StoredText.kt` | `internal object StoredText`, the rule for stored texts | internal |
| `RecordedTime.kt` | `sealed interface RecordedTime`, a time that may not have happened yet | Stable Core |
| `AccountLink.kt` | `class AccountLink`, one user's account for one game | Stable Core |
| `GuildSetting.kt` | `class GuildSetting`, one stored setting of a guild | Stable Core |
| `JobState.kt` | `class JobState`, where a background job stands | Stable Core |
| `KvOwner.kt` | `sealed interface KvOwner`, who a plugin's entry belongs to | Stable Core |
| `KvKey.kt` | `class KvKey`, the key of a plugin's entry | Stable Core |
| `KvEntry.kt` | `class KvEntry`, a key with its value | Stable Core |
| `Paging.kt` | `const val MAX_PAGE_LIMIT`; `internal fun requirePageLimit` | Stable Core; the function internal |
| `AccountLinkStore.kt` | `interface AccountLinkStore` | Stable Core to call, Experimental to implement |
| `GuildSettingStore.kt` | `interface GuildSettingStore` | Stable Core to call, Experimental to implement |
| `JobStateStore.kt` | `interface JobStateStore` | Stable Core to call, Experimental to implement |
| `PluginKvStore.kt` | `interface PluginKvStore` | Stable Core to call, Experimental to implement |
| `InMemoryStorage.kt` | `class InMemoryStorage`, the four stores in memory | Stable Core |

"Experimental to implement" means behind `ExperimentalForInheritanceBotToolsApi` ([§5.9](#59-the-gate)).

- The package depends on `annotation`, `failure`, `id` and kotlinx-coroutines only. No package of core depends on it yet.
- The value types are immutable: final plain classes that hold only `val`s, and never `data class`es, so each can gain a
  property in a feature release. `InMemoryStorage` is the one type whose state changes, and its lock guards all of it.
- No public function is `inline`, and `Result<T>` is written out in each operation rather than fixed through a type
  parameter.

### 5.2 Rules that hold for every store

- **A call** is one complete unit of work: it is applied whole or not at all, and calls may be made at the same time from any
  thread.
- **A miss.** Reading one thing that is not there is `NotFound`, a job that never ran included. A list or a page with nothing
  in it is an empty list and a success.
- **A write** creates or replaces, and returns `Result<Unit>`: `link`, `set`, `put`, `recordStart`, `recordSuccess`.
- **A removal** returns `Result<Boolean>`: it succeeds either way, `true` when something was removed and `false` when nothing
  was there. The removals are `unlink`, both `clear`s and `remove`.
- **Texts.** A key's text and an account are 1 to 256 characters long, counted as Unicode code points. Setting values, entry
  values and job cursors have no length limit and may be empty. A text that holds a broken surrogate pair or U+0000 is
  refused with `IllegalArgumentException`, because a store could not be relied on to return such a text as it was given
  ([§2.2](#22-outside-world-facts-this-unit-rests-on)). The value types check their own text; an operation that takes a raw
  text checks it by building the value that carries it.
- **Times** are kept in whole milliseconds; the part below is dropped.
- **Lists are copies:** a list a call returned never changes.
- **Preconditions.** A wrong argument throws `IllegalArgumentException` and writes nothing; it is never a failure in the
  `Result`.
- **Cancellation.** A call from a cancelled coroutine throws that coroutine's `CancellationException` and applies nothing,
  reads included. A call cancelled while it runs may or may not have been applied, so a caller that must know reads again.
  Where a call has both a wrong argument and a cancelled caller, either may be thrown.

### 5.3 The failure kinds

| Kind | Means | Carries | Message |
|---|---|---|---|
| `NotFound` | a miss | `dataSet` | `Nothing is stored under this key in $dataSet` |
| `Conflict` | the call would break a constraint the implementation enforces | `dataSet`, `reason` | `The call conflicts with $dataSet: $reason` |
| `Busy` | the one transient kind | `waited` | `The store was still busy after $waited` |
| `SchemaTooNew` | the stored data is from a newer library | `found`, `supported` | `The stored data has version $found and this release reads up to $supported` |
| `Corrupt` | stored data that cannot be read | `detail` | `The stored data cannot be read: $detail` |
| `Unexpected` | anything else | the cause | `The store failed unexpectedly` |

- `StorageException` is abstract with an `internal` constructor, so only this library adds a kind directly under it.
- The six are open, so a store refines one of them, and a caller branches on the six with an `else`.
- Each kind can carry a cause, and `Unexpected` always does.
- Every kind is stackless, as every `BotToolsException` is.
- `Conflict` and `Corrupt` refuse a blank text.
- No message and no property holds a stored text. A cause's own message is the lower layer's.
- Through `InMemoryStorage` only `NotFound` can be met.

### 5.4 Names, keys and values

**`DataSetName`** is the logical name of a set of stored data, never a table's name, so a name a person sees survives a
table's renaming. It uses the names' grammar at a bound of 67 characters, 64 plus `kv.`, so every `PluginId` has a dataset.
The constructor serves literals and `parse` serves data. The names are `core.account_links`, `core.guild_settings`,
`core.job_states` and `kv.<pluginId>`, and they are ordered by their text.

**The value types:**

| Type | Holds | Checked at construction | Left out of `toString` |
|---|---|---|---|
| `AccountLink` | `user`, `game`, `kind`, `account` | `account` by the key rule | `account` |
| `GuildSetting` | `guild`, `key`, `value` | `value` is storable | `value` |
| `JobState` | `job`, `nextDueAt`, `lastStartedAt`, `lastSucceededAt`, `consecutiveFailures`, `cursor` | the count is not negative; `cursor` is storable | `cursor` |
| `KvKey` | `plugin`, `owner`, `text` | `text` by the key rule | `text` |
| `KvEntry` | `key`, `value` | `value` is storable | `value`; the key prints without its text |

"Storable" means no U+0000 and no unpaired surrogate. "The key rule" means storable and 1 to 256 code points.

- **The owner of an entry** is one of `KvOwner`'s four cases: `Global`, `Guild(guild)`, `User(user)` and
  `Member(guild, user)`. It is sealed, because a stored column holds exactly these.
- **`KvKey(plugin, owner, text)`.** The text is free, not a name, because a plugin's keys embed ids. It can hold a secret, so
  it is not printed.
- **`RecordedTime`** is `NotYet` or `At(time)`, sealed and never a nullable `Instant`. `At` drops the part below a
  millisecond, so a value read back equals the value stored.
- **Equality** is by every property.

### 5.5 Job states

A `JobState` is what a store keeps about one background job: when it is due next, when it last started and last succeeded,
how many failures it has had since that success, and a cursor the job gives meaning to, such as how far it has read.

| Operation | `nextDueAt` | `lastStartedAt` | `lastSucceededAt` | `consecutiveFailures` | `cursor` | Returns |
|---|---|---|---|---|---|---|
| `recordStart(job, now)` | unchanged | `At(now)` | unchanged | unchanged | unchanged | `Result<Unit>` |
| `recordSuccess(job, now, nextDueAt, cursor)` | `At(nextDueAt)` | unchanged | `At(now)` | 0 | `cursor` | `Result<Unit>` |
| `recordFailure(job, nextDueAt)` | `At(nextDueAt)` | unchanged | unchanged | one more | unchanged | `Result<JobState>`, the updated state |
| what a job the store holds nothing of starts from | `NotYet` | `NotYet` | `NotYet` | 0 | empty | |

- `recordFailure(job, nextDueAt)` stores the next due time together with the failure, so a bot that restarts waits out the
  delay after a failure instead of running the job at once.
- It takes no `now`, because no failure time is stored, and no error text is stored either.
- It returns the updated state, so the caller reads the count without a second call. Recorded for a job the store holds
  nothing of, it creates the state with a count of 1.
- `recordSuccess` always replaces the cursor and has no default for it; an empty cursor means none.
- `clear` removes the state, and the next record starts from nothing.

### 5.6 Order and pages

| Read | Returns | Order |
|---|---|---|
| `linksOf(user)` | the user's links | by game |
| `linksFor(users, game)` | one link per user of the set who has one, with no limit on the set; an empty set gives an empty list | by user id |
| `settingsOf(guild)` | the guild's settings | by key |
| `entriesOfPlugin(plugin, after, limit)` | a page of the plugin's entries | by guild id, then user id, then text |
| `entriesOfGuild(plugin, guild, after, limit)` | a page of the entries owned by the guild and by its members | by user id, then text |

- **Ids** are ordered by their signed `Long`, so an id with the highest bit set comes first.
- **An id the owner lacks** counts as `0`, which no id is, and that is how the parent architecture's tables store it.
- **Texts** are ordered by their UTF-8 bytes, each taken as unsigned, which for the names' ASCII text is their own order.

**Paging.**

- `limit` runs from 1 to `MAX_PAGE_LIMIT` (1000).
- `after` is the key of the last entry received and is exclusive. That entry may be gone meanwhile. The position is usable
  after a restart.
- A position of another plugin is refused with `IllegalArgumentException`. In a guild's scan, so is a position of another
  guild, of a user or of the global owner.
- A page shorter than `limit` is the last, and a full page may be the last too.
- An entry written during a scan is met when it comes after the position. Within one scan an entry is returned at most once,
  and one that stays for the whole scan exactly once.
- There is no page type and no token.

### 5.7 `update`

`update(key, transform: (String?) -> String): Result<String>` gives the transform the stored value or `null`, stores what it
returns and returns that.

- No other call on the store comes between the read and the write.
- The transform is not `suspend`. It runs at most once, exactly once when the call succeeds, and is never retried.
- A transform that throws writes nothing. Its exception reaches the caller as a throw, never wrapped and never as a failure
  in the `Result`.
- A result that breaks the text rule throws and writes nothing.
- The transform runs while every other call on the store waits, so it is short, does no I/O and does not call the store. A
  call from inside it is unsupported and is not detected.
- A removal is `remove`.

### 5.8 The in-memory store

`InMemoryStorage` implements the four stores. It has a public constructor with no argument and nothing public beyond the four
stores. It has no clock: every time is passed in.

- One JVM lock guards every map, so each call is one step for every other. The locked block is no suspend function, so the
  compiler refuses a suspension inside it.
- Before the lock a call checks its caller's cancellation.
- The data is grouped as it is listed: links by user, settings by guild, entries by plugin, each group a sorted map.
- A `KvPosition` holds an entry's two ids and its text's UTF-8 bytes and compares them as [§5.6](#56-order-and-pages) says.
- A page starts at its position in the sorted map and reads no further than its last entry, so its cost does not grow with
  what comes after it. The view is read as a sequence, because asking it for its size walks it whole.
- An emptied group keeps its empty map, so there are never more groups than users, guilds and plugins ever stored.

```mermaid
flowchart TD
    call["a call"] --> pre{"a scan with a wrong<br/>limit or position?"}
    pre -- yes --> refused["IllegalArgumentException"]
    pre -- no --> cancelled{"caller cancelled?"}
    cancelled -- yes --> stop["CancellationException; nothing applied"]
    cancelled -- no --> lock["take the lock"]
    lock --> work["read, or build the value and change the map;<br/>update runs its transform here"]
    work --> release["release the lock"]
    release --> result["return the Result"]
    work -- "the transform throws,<br/>or a text is refused" --> thrown["release the lock; nothing written; thrown"]
```

The alternatives to one lock are weighed in the phase design's [§7.7](../architecture.md#77-inmemorystorage).

### 5.9 The gate

Each store interface carries `@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)`. It is a plain interface,
never a `fun interface`, which the annotation does not apply to.

- Implementing or delegating needs `@OptIn` on the class. Calling, passing and mocking need nothing.
- `InMemoryStorage` opts in, so using it needs nothing.
- Neither the compiler nor the ABI dump notices when the annotation goes, so a test reads each interface's class file for it.
- The rule for graduation is in the phase design's [§10](../architecture.md#10-extension-and-stability).

### 5.10 The contract suite

`bottools-core` applies `java-test-fixtures`, and the suite is in `src/testFixtures`, package
`com.spartanlabs.testing.support.bottools.storage`, which no test-set task selects.

- One abstract class per store, with `protected abstract suspend fun openStore()` for the store under test. Every test opens
  its own, none waits for time to pass, and the subclass closes what it opened.
- The tests use JUnit's own `org.junit.jupiter.api.Test`, because the module declares `junit-jupiter-api` and
  `kotlin("test")` for its fixtures, not the JUnit 5 binding of `kotlin.test`.
- The suite runs twice in the component set: over `InMemoryStorage`, and over `SuspendingStorage`, a test store that runs
  each call of an `InMemoryStorage` on another dispatcher, as a store over a database does. The second run shows that a real
  suspension does not change a returned `Result`, and that the contract can be kept by a store that changes threads.
- Another store runs it with `testImplementation(testFixtures(project(":bottools-core")))` and one subclass per interface.
- The suite writes only through the stores, so it cannot make a stored row that a name, an id or a value type refuses. That a
  store reports such a row as `Corrupt` is tested by the store that can hold one.

### 5.11 Stages

Each stage leaves the build green. A stage that adds a public declaration (s1, s2, s3) ends by regenerating the ABI dump with
`./gradlew :bottools-core:apiDump` and reviewing it; it only gains lines. A KDoc links to no type of a later stage, because
Dokka fails on a link that does not resolve: the KDoc of s1 and s2 names the stores in plain text until s3, which adds the
links.

| id | name | brief | kind | steps |
|---|---|---|---|---|
| s1 | Names and failures | Stored data has names, and a failed call says what went wrong without holding a stored text | work | names: DataSetName; kinds: StorageException and its six kinds; cases: their component and deterministic tests |
| s2 | Stored values | Every value a store takes or returns checks itself when it is made | work | text: the rule for stored texts; values: RecordedTime and the value types; checks: their component and deterministic tests |
| s3 | Stores and contract | The four stores exist, and one suite holds the in-memory store to their contract | work | build: test fixtures on bottools-core; ports: the four interfaces and the page limit; suite: the contract's classes; memory: InMemoryStorage; runs: the suite over it and over a store on another dispatcher |
| s4 | Gate, smoke and load | A store cannot lose its gate unnoticed, and the in-memory store holds up under threads and size | work | helper: one reader of class files for every test; gate: the gate test; smoke: the gating tests; load: the nonfunctional tests |
| s5 | Documents | The repository's documents describe the stores | work | |
| s6 | Proof | The module, what it publishes and the API reference pass with the change | check | core: check bottools-core; sets: run each set's task; publication: read the generated POM and module metadata; reference: check the umbrella's jars and the aggregated reference |

Where each test file goes:

- **s1:** `StorageExceptionTest`, `DataSetNameTest`, `StorageNamesDeterministicTest`.
- **s2:** `StoredValuesTest`, `StoredTextDeterministicTest`.
- **s3:** the five fixtures files, `SuspendingStorage.kt` and the eight runner classes.
- **s4:** `ClassFileText.kt`, the five changed tests, `StoragePortsGateTest`, `InMemoryStorageGatingTest`,
  `InMemoryStorageNonFunctionalTest`, `StoredValuesNonFunctionalTest`.

### 5.12 Logging

A store logs nothing: the caller holds the failure and knows how grave it is. No event name is added.

### 5.13 Error handling, signature by signature

An expected failure of an operation is in its `Result`; a wrong argument throws. Two things reach a caller as a throw
although they are not argument errors: cancellation, which must not be captured, and what `update`'s transform throws, which
is the caller's own exception and would read as a storage failure if it were wrapped. Nothing in this unit unwraps a
`Result`.

"Durable" below means `Busy`, `Corrupt`, `SchemaTooNew` and `Unexpected`, which a durable store can return from any call and
`InMemoryStorage` never does. Every operation of a store also throws `CancellationException` for a cancelled caller.

| Signature | On failure | Expected failures | Programmer errors | Where a `Result` is unwrapped |
|---|---|---|---|---|
| `DataSetName(value)` | throws `IllegalArgumentException`, never holding `value` | none | a literal outside the grammar | — |
| `DataSetName.ofPlugin(plugin)` | cannot fail | — | — | — |
| `DataSetName.parse(text): Result<DataSetName>` | `Result.failure` of a `ValueFormatException`; never throws | text outside the grammar | none | by the caller |
| `DataSetName.compareTo`, `toString` | cannot fail | — | — | — |
| `StorageException(message, cause)` (internal) | cannot fail | — | — | — |
| `NotFound(dataSet, cause)`, `Busy(waited, cause)`, `SchemaTooNew(found, supported, cause)`, `Unexpected(cause)` | cannot fail | — | — | — |
| `Conflict(dataSet, reason, cause)`, `Corrupt(detail, cause)` | throws `IllegalArgumentException` | none | a blank `reason` or `detail` | — |
| `StoredText.requireStorable(text, what)`, `requireKey(text, what)` (internal) | throw `IllegalArgumentException`, never holding `text` | none | a text that breaks the rule | — |
| `RecordedTime.At(time)` | cannot fail; a time outside a `Long` of milliseconds stops at its bounds | — | — | — |
| `AccountLink(…)`, `GuildSetting(…)`, `KvKey(…)`, `KvEntry(…)` | throw `IllegalArgumentException` | none | a text that breaks its rule | — |
| `JobState(…)` | throws `IllegalArgumentException` | none | a negative count, a cursor that breaks the rule | — |
| `KvOwner`'s cases; `equals`, `hashCode`, `toString` of every value type | cannot fail | — | — | — |
| `requirePageLimit(limit)` (internal) | throws `IllegalArgumentException` | none | a limit outside 1 to 1000 | — |
| `link`, `unlink`, `linksOf`, `linksFor` | `Result.failure` of a `StorageException` | durable | none | by the caller |
| `AccountLinkStore.read(user, game)` | `Result.failure` | `NotFound`; durable | none | by the caller |
| `GuildSettingStore.read(guild, key)` | `Result.failure` | `NotFound`; durable | none | by the caller |
| `set(guild, key, value)` | `Result.failure`; throws `IllegalArgumentException` | durable | a value that breaks the rule | by the caller |
| `GuildSettingStore.clear`, `settingsOf` | `Result.failure` | durable | none | by the caller |
| `JobStateStore.read(job)` | `Result.failure` | `NotFound`; durable | none | by the caller |
| `recordStart`, `recordFailure`, `JobStateStore.clear` | `Result.failure` | durable | none | by the caller |
| `recordSuccess(job, now, nextDueAt, cursor)` | `Result.failure`; throws `IllegalArgumentException` | durable | a cursor that breaks the rule | by the caller |
| `PluginKvStore.read(key)` | `Result.failure` | `NotFound`; durable | none | by the caller |
| `put(key, value)` | `Result.failure`; throws `IllegalArgumentException` | durable | a value that breaks the rule | by the caller |
| `remove(key)` | `Result.failure` | durable | none | by the caller |
| `update(key, transform)` | `Result.failure`; throws what the transform throws, or `IllegalArgumentException` | durable | a throwing transform, a result that breaks the rule | by the caller |
| `entriesOfPlugin`, `entriesOfGuild` | `Result.failure`; throws `IllegalArgumentException` | durable | a `limit` out of range, an `after` from another scan | by the caller |
| `InMemoryStorage()` | cannot fail | — | — | — |
| `atomically(block)` (private) | returns the block's `Result`; throws `CancellationException`, or what the block throws | — | what the block refuses | by nobody; it is passed on |
| `orNotFound(dataSet)` (private) | returns a `Result` with `NotFound` for `null` | a miss | none | by nobody; it is passed on |
| `neverRun(job)`, `KvPosition`'s constructors, `compareTo`, `guildOf`, `userOf` (private) | cannot fail | — | — | — |
| `store(entry)`, `page(plugin, start, limit, inScan)` (private) | do not fail | — | — | — |

---

## 6. File-by-file changes

Main paths are under `bottools-core/src/main/kotlin/com/spartanlabs/bottools/`, fixtures paths under
`bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/`, and test paths under
`bottools-core/src/test/kotlin/com/spartanlabs/testing/`. The tests are specified in [§8](#8-the-tests).

| File | Change | Stage |
|---|---|---|
| `storage/DataSetName.kt`, `storage/StorageException.kt` | new | s1 |
| `storage/StoredText.kt`, `storage/RecordedTime.kt` | new | s2 |
| `storage/AccountLink.kt`, `storage/GuildSetting.kt`, `storage/JobState.kt` | new | s2 |
| `storage/KvOwner.kt`, `storage/KvKey.kt`, `storage/KvEntry.kt` | new | s2 |
| `storage/Paging.kt`, `storage/AccountLinkStore.kt`, `storage/GuildSettingStore.kt`, `storage/JobStateStore.kt`, `storage/PluginKvStore.kt` | new | s3 |
| `storage/InMemoryStorage.kt` | new | s3 |
| `bottools-core/build.gradle.kts` | `java-test-fixtures` and its dependencies | s3 |
| `bottools-core/api/bottools-core.api` | regenerated | s1, s2, s3 |
| fixtures `storage/ContractSupport.kt`, `AccountLinkStoreContract.kt`, `GuildSettingStoreContract.kt`, `JobStateStoreContract.kt`, `PluginKvStoreContract.kt` | new | s3 |
| `component/bottools/storage/StorageExceptionTest.kt`, `DataSetNameTest.kt`, `deterministic/bottools/storage/StorageNamesDeterministicTest.kt` | new | s1 |
| `component/bottools/storage/StoredValuesTest.kt`, `deterministic/bottools/storage/StoredTextDeterministicTest.kt` | new | s2 |
| `support/bottools/storage/SuspendingStorage.kt` | new | s3 |
| `component/bottools/storage/InMemoryAccountLinkStoreTest.kt`, `InMemoryGuildSettingStoreTest.kt`, `InMemoryJobStateStoreTest.kt`, `InMemoryPluginKvStoreTest.kt` | new | s3 |
| `component/bottools/storage/SuspendingAccountLinkStoreTest.kt`, `SuspendingGuildSettingStoreTest.kt`, `SuspendingJobStateStoreTest.kt`, `SuspendingPluginKvStoreTest.kt` | new | s3 |
| `support/bottools/annotation/ClassFileText.kt` | new | s4 |
| `component/bottools/annotation/ExperimentalBotToolsApiTest.kt`, `ExperimentalForInheritanceBotToolsApiTest.kt`, `SupportedExtensionTest.kt`, `component/bottools/text/TextCodecTest.kt`, `TextParserTest.kt` | use the shared helper | s4 |
| `component/bottools/storage/StoragePortsGateTest.kt`, `gating/bottools/storage/InMemoryStorageGatingTest.kt` | new | s4 |
| `nonfunctional/bottools/storage/InMemoryStorageNonFunctionalTest.kt`, `StoredValuesNonFunctionalTest.kt` | new | s4 |
| `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md` | as [§6.9](#69-readme-changelog-and-contributing) | s5 |
| the phase design, [`../architecture.md`](../architecture.md) | the dated note of [§6.10](#610-the-dated-note-in-the-phase-design) | none; it rides with the change |

The listings below leave KDoc out; [§7](#7-documentation-impact) says what it holds. Their line comments go into the files.
The KDoc of a declaration that has a `@Suppress` stands above the reason comment and the annotation, as in
`failure/BotToolsException.kt`. Both `@Suppress`es are needed: without them detekt reports `AbstractClassCanBeConcreteClass`
on `StorageException` and `TooManyFunctions` on `InMemoryStorage`.

### 6.1 The build

`bottools-core/build.gradle.kts`: the `plugins` block gains `` `java-test-fixtures` ``, and after
`testImplementation(libs.kotlinx.coroutines.test)`, which stays, come one comment line and four `testFixturesApi` lines.

```kotlin
plugins {
    id("bottools.published-library")
    `java-test-fixtures`
}

dependencies {
    // JDA is a plain requirement of the catalog's version, never a range.
    api(libs.jda)
    api(libs.kotlinx.coroutines.core)
    implementation(libs.jda.ktx)
    implementation(libs.kotlin.logging)
    implementation(libs.slf4j.api)
    testImplementation(libs.kotlinx.coroutines.test)
    // The suite of the stores' contract is in the test fixtures, which are never published.
    testFixturesApi(platform("org.junit:junit-bom:${BotToolsBuild.JUNIT_BOM_VERSION}"))
    testFixturesApi("org.junit.jupiter:junit-jupiter-api")
    testFixturesApi(kotlin("test"))
    testFixturesApi(libs.kotlinx.coroutines.test)
}
```

The `mavenPublishing` block stays as it is. The version catalog gains no entry, no build-logic file changes, and the module
writes no wiring for the skip or the check: the published-library convention applies both wherever the plugin is applied.

### 6.2 `DataSetName.kt` and `StorageException.kt`

`DataSetName`'s bound is private and derived from `NameSyntax.NAME_MAX_LENGTH`; the constructor and `parse` pass the same
one.

```kotlin
package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.NameSyntax
import com.spartanlabs.bottools.id.PluginId
//endregion

@JvmInline
public value class DataSetName(public val value: String) : Comparable<DataSetName> {

    init {
        NameSyntax.requireValid(value, MAX_LENGTH)
    }

    override fun compareTo(other: DataSetName): Int = value.compareTo(other.value)

    override fun toString(): String = value

    public companion object {

        // Longer than the names' 64 by the prefix, so that every PluginId has a dataset name.
        private const val PLUGIN_PREFIX = "kv."
        private const val MAX_LENGTH = NameSyntax.NAME_MAX_LENGTH + PLUGIN_PREFIX.length

        public val AccountLinks: DataSetName = DataSetName("core.account_links")

        public val GuildSettings: DataSetName = DataSetName("core.guild_settings")

        public val JobStates: DataSetName = DataSetName("core.job_states")

        public fun ofPlugin(plugin: PluginId): DataSetName = DataSetName(PLUGIN_PREFIX + plugin.value)

        public fun parse(text: String): Result<DataSetName> = NameSyntax.parse(text, MAX_LENGTH) { DataSetName(it) }
    }
}
```

`StorageException`'s constructor is `internal`, and the nested kinds are `open`.

```kotlin
package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.BotToolsException
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration
//endregion

// Abstract with no abstract member by design: a bare instance has no meaning, only a kind does.
@Suppress("AbstractClassCanBeConcreteClass")
public abstract class StorageException internal constructor(
    message: String,
    cause: Throwable?,
) : BotToolsException(message, cause) {

    public open class NotFound(public val dataSet: DataSetName, cause: Throwable? = null) :
        StorageException("Nothing is stored under this key in $dataSet", cause)

    public open class Conflict(public val dataSet: DataSetName, public val reason: String, cause: Throwable? = null) :
        StorageException("The call conflicts with $dataSet: $reason", cause) {

        init {
            require(reason.isNotBlank()) { "The reason must not be blank" }
        }
    }

    public open class Busy(public val waited: Duration, cause: Throwable? = null) :
        StorageException("The store was still busy after $waited", cause)

    public open class SchemaTooNew(public val found: Int, public val supported: Int, cause: Throwable? = null) :
        StorageException("The stored data has version $found and this release reads up to $supported", cause)

    public open class Corrupt(public val detail: String, cause: Throwable? = null) :
        StorageException("The stored data cannot be read: $detail", cause) {

        init {
            require(detail.isNotBlank()) { "The detail must not be blank" }
        }
    }

    public open class Unexpected(cause: Throwable) : StorageException("The store failed unexpectedly", cause)
}
```

### 6.3 `StoredText.kt` and `RecordedTime.kt`

`codePoints` yields a paired surrogate as one code point above the surrogate range, so the one test finds U+0000 and every
unpaired surrogate. A message names what the text is and never holds it.

```kotlin
package com.spartanlabs.bottools.storage

internal object StoredText {

    const val KEY_MAX_LENGTH: Int = 256

    fun requireStorable(text: String, what: String) {
        // codePoints joins a surrogate pair into one code point, so a surrogate it returns is unpaired.
        require(text.codePoints().noneMatch { it == 0 || it in SURROGATES }) {
            "$what must not hold U+0000 or an unpaired surrogate"
        }
    }

    fun requireKey(text: String, what: String) {
        requireStorable(text, what)
        require(text.codePointCount(0, text.length) in 1..KEY_MAX_LENGTH) {
            "$what must be 1 to $KEY_MAX_LENGTH characters long"
        }
    }

    private val SURROGATES = 0xD800..0xDFFF
}
```

`At.time` is not the argument itself: it is rebuilt from the argument's milliseconds, and `equals` compares it.

```kotlin
package com.spartanlabs.bottools.storage

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Instant
//endregion

public sealed interface RecordedTime {

    public data object NotYet : RecordedTime

    public class At(time: Instant) : RecordedTime {

        public val time: Instant = Instant.fromEpochMilliseconds(time.toEpochMilliseconds())

        override fun equals(other: Any?): Boolean = other is At && time == other.time

        override fun hashCode(): Int = time.hashCode()

        override fun toString(): String = "At(time=$time)"
    }
}
```

### 6.4 `AccountLink.kt`, `GuildSetting.kt` and `JobState.kt`

Each checks its own text in `init`, so no store and no caller can hold a value with a text that breaks the rule.

```kotlin
package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.AccountKind
import com.spartanlabs.bottools.id.GameId
import com.spartanlabs.bottools.id.UserId
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

public class AccountLink(
    public val user: UserId,
    public val game: GameId,
    public val kind: AccountKind,
    public val account: String,
) {

    init {
        StoredText.requireKey(account, "An account")
    }

    override fun equals(other: Any?): Boolean = other is AccountLink &&
        user == other.user && game == other.game && kind == other.kind && account == other.account

    override fun hashCode(): Int = Objects.hash(user, game, kind, account)

    override fun toString(): String = "AccountLink(user=$user, game=$game, kind=$kind)"
}
```

```kotlin
package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.SettingKey
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

public class GuildSetting(
    public val guild: GuildId,
    public val key: SettingKey,
    public val value: String,
) {

    init {
        StoredText.requireStorable(value, "A setting's value")
    }

    override fun equals(other: Any?): Boolean = other is GuildSetting &&
        guild == other.guild && key == other.key && value == other.value

    override fun hashCode(): Int = Objects.hash(guild, key, value)

    override fun toString(): String = "GuildSetting(guild=$guild, key=$key)"
}
```

```kotlin
package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.JobId
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

public class JobState(
    public val job: JobId,
    public val nextDueAt: RecordedTime,
    public val lastStartedAt: RecordedTime,
    public val lastSucceededAt: RecordedTime,
    public val consecutiveFailures: Int,
    public val cursor: String,
) {

    init {
        require(consecutiveFailures >= 0) { "The consecutive failures must not be negative" }
        StoredText.requireStorable(cursor, "A cursor")
    }

    override fun equals(other: Any?): Boolean = other is JobState &&
        job == other.job &&
        nextDueAt == other.nextDueAt &&
        lastStartedAt == other.lastStartedAt &&
        lastSucceededAt == other.lastSucceededAt &&
        consecutiveFailures == other.consecutiveFailures &&
        cursor == other.cursor

    override fun hashCode(): Int =
        Objects.hash(job, nextDueAt, lastStartedAt, lastSucceededAt, consecutiveFailures, cursor)

    override fun toString(): String =
        "JobState(job=$job, nextDueAt=$nextDueAt, lastStartedAt=$lastStartedAt, lastSucceededAt=$lastSucceededAt, " +
            "consecutiveFailures=$consecutiveFailures)"
}
```

### 6.5 `KvOwner.kt`, `KvKey.kt` and `KvEntry.kt`

`KvOwner.Global` is a `data object`; the other three cases are plain classes. A `KvKey` is also the position of a scan.

```kotlin
package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.UserId
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

public sealed interface KvOwner {

    public data object Global : KvOwner

    public class Guild(public val guild: GuildId) : KvOwner {

        override fun equals(other: Any?): Boolean = other is Guild && guild == other.guild

        override fun hashCode(): Int = guild.hashCode()

        override fun toString(): String = "Guild(guild=$guild)"
    }

    public class User(public val user: UserId) : KvOwner {

        override fun equals(other: Any?): Boolean = other is User && user == other.user

        override fun hashCode(): Int = user.hashCode()

        override fun toString(): String = "User(user=$user)"
    }

    public class Member(public val guild: GuildId, public val user: UserId) : KvOwner {

        override fun equals(other: Any?): Boolean = other is Member && guild == other.guild && user == other.user

        override fun hashCode(): Int = Objects.hash(guild, user)

        override fun toString(): String = "Member(guild=$guild, user=$user)"
    }
}
```

```kotlin
package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.PluginId
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

public class KvKey(
    public val plugin: PluginId,
    public val owner: KvOwner,
    public val text: String,
) {

    init {
        StoredText.requireKey(text, "A key's text")
    }

    override fun equals(other: Any?): Boolean =
        other is KvKey && plugin == other.plugin && owner == other.owner && text == other.text

    override fun hashCode(): Int = Objects.hash(plugin, owner, text)

    override fun toString(): String = "KvKey(plugin=$plugin, owner=$owner)"
}
```

```kotlin
package com.spartanlabs.bottools.storage

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

public class KvEntry(
    public val key: KvKey,
    public val value: String,
) {

    init {
        StoredText.requireStorable(value, "An entry's value")
    }

    override fun equals(other: Any?): Boolean = other is KvEntry && key == other.key && value == other.value

    override fun hashCode(): Int = Objects.hash(key, value)

    override fun toString(): String = "KvEntry(key=$key)"
}
```

### 6.6 `Paging.kt` and the four stores

`MAX_PAGE_LIMIT` is public and `requirePageLimit` internal, so a store outside core checks its `limit` itself.

```kotlin
package com.spartanlabs.bottools.storage

public const val MAX_PAGE_LIMIT: Int = 1000

internal fun requirePageLimit(limit: Int) {
    require(limit in 1..MAX_PAGE_LIMIT) { "A page's limit is from 1 to $MAX_PAGE_LIMIT, not $limit" }
}
```

```kotlin
package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.id.GameId
import com.spartanlabs.bottools.id.UserId
//endregion

@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface AccountLinkStore {

    public suspend fun link(link: AccountLink): Result<Unit>

    public suspend fun unlink(user: UserId, game: GameId): Result<Boolean>

    public suspend fun read(user: UserId, game: GameId): Result<AccountLink>

    public suspend fun linksOf(user: UserId): Result<List<AccountLink>>

    public suspend fun linksFor(users: Set<UserId>, game: GameId): Result<List<AccountLink>>
}
```

```kotlin
package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.SettingKey
//endregion

@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface GuildSettingStore {

    public suspend fun read(guild: GuildId, key: SettingKey): Result<String>

    public suspend fun set(guild: GuildId, key: SettingKey, value: String): Result<Unit>

    public suspend fun clear(guild: GuildId, key: SettingKey): Result<Boolean>

    public suspend fun settingsOf(guild: GuildId): Result<List<GuildSetting>>
}
```

```kotlin
package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.id.JobId
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Instant
//endregion

@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface JobStateStore {

    public suspend fun read(job: JobId): Result<JobState>

    public suspend fun recordStart(job: JobId, now: Instant): Result<Unit>

    public suspend fun recordSuccess(job: JobId, now: Instant, nextDueAt: Instant, cursor: String): Result<Unit>

    public suspend fun recordFailure(job: JobId, nextDueAt: Instant): Result<JobState>

    public suspend fun clear(job: JobId): Result<Boolean>
}
```

In `PluginKvStore` the parameter `after`, which has a default, stands before `limit`, which has none, so callers name
`limit`.

```kotlin
package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.PluginId
//endregion

@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface PluginKvStore {

    public suspend fun read(key: KvKey): Result<String>

    public suspend fun put(key: KvKey, value: String): Result<Unit>

    public suspend fun remove(key: KvKey): Result<Boolean>

    public suspend fun update(key: KvKey, transform: (String?) -> String): Result<String>

    public suspend fun entriesOfPlugin(plugin: PluginId, after: KvKey? = null, limit: Int): Result<List<KvEntry>>

    public suspend fun entriesOfGuild(
        plugin: PluginId,
        guild: GuildId,
        after: KvKey? = null,
        limit: Int,
    ): Result<List<KvEntry>>
}
```

### 6.7 `InMemoryStorage.kt`

The two scans check their arguments before `atomically`, so a wrong one never takes the lock. Every write builds its value
inside the locked block before any map changes, so a refused text writes nothing. `KvPosition`, `orNotFound` and `neverRun`
are private to the file.

```kotlin
package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.id.GameId
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.JobId
import com.spartanlabs.bottools.id.PluginId
import com.spartanlabs.bottools.id.SettingKey
import com.spartanlabs.bottools.id.UserId
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Arrays
import java.util.TreeMap
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Instant
// 3.2.2 Kotlinx extensions
import kotlinx.coroutines.currentCoroutineContext
import kotlinx.coroutines.ensureActive
//endregion

// One function per operation of the ports.
@Suppress("TooManyFunctions")
@OptIn(ExperimentalForInheritanceBotToolsApi::class)
public class InMemoryStorage : AccountLinkStore, GuildSettingStore, JobStateStore, PluginKvStore {

    // Guards every map below, so each call is one step for every other call.
    private val lock = Any()

    // The rows, grouped by what is listed or erased as one and sorted as a list returns them.
    private val links = HashMap<UserId, TreeMap<GameId, AccountLink>>()
    private val settings = HashMap<GuildId, TreeMap<SettingKey, GuildSetting>>()
    private val jobs = HashMap<JobId, JobState>()
    private val entries = HashMap<PluginId, TreeMap<KvPosition, KvEntry>>()

    //region Account links
    override suspend fun link(link: AccountLink): Result<Unit> = atomically {
        links.getOrPut(link.user) { TreeMap() }[link.game] = link
        Result.success(Unit)
    }

    override suspend fun unlink(user: UserId, game: GameId): Result<Boolean> = atomically {
        Result.success(links[user]?.remove(game) != null)
    }

    override suspend fun read(user: UserId, game: GameId): Result<AccountLink> = atomically {
        links[user]?.get(game).orNotFound(DataSetName.AccountLinks)
    }

    override suspend fun linksOf(user: UserId): Result<List<AccountLink>> = atomically {
        Result.success(links[user]?.values.orEmpty().toList())
    }

    override suspend fun linksFor(users: Set<UserId>, game: GameId): Result<List<AccountLink>> = atomically {
        Result.success(users.sortedBy { it.value }.mapNotNull { links[it]?.get(game) })
    }
    //endregion

    //region Guild settings
    override suspend fun read(guild: GuildId, key: SettingKey): Result<String> = atomically {
        settings[guild]?.get(key)?.value.orNotFound(DataSetName.GuildSettings)
    }

    override suspend fun set(guild: GuildId, key: SettingKey, value: String): Result<Unit> = atomically {
        val setting = GuildSetting(guild, key, value)

        settings.getOrPut(guild) { TreeMap() }[key] = setting
        Result.success(Unit)
    }

    override suspend fun clear(guild: GuildId, key: SettingKey): Result<Boolean> = atomically {
        Result.success(settings[guild]?.remove(key) != null)
    }

    override suspend fun settingsOf(guild: GuildId): Result<List<GuildSetting>> = atomically {
        Result.success(settings[guild]?.values.orEmpty().toList())
    }
    //endregion

    //region Job states
    override suspend fun read(job: JobId): Result<JobState> = atomically {
        jobs[job].orNotFound(DataSetName.JobStates)
    }

    override suspend fun recordStart(job: JobId, now: Instant): Result<Unit> = atomically {
        val before = jobs[job] ?: neverRun(job)

        jobs[job] = JobState(
            job = job,
            nextDueAt = before.nextDueAt,
            lastStartedAt = RecordedTime.At(now),
            lastSucceededAt = before.lastSucceededAt,
            consecutiveFailures = before.consecutiveFailures,
            cursor = before.cursor,
        )
        Result.success(Unit)
    }

    override suspend fun recordSuccess(
        job: JobId,
        now: Instant,
        nextDueAt: Instant,
        cursor: String,
    ): Result<Unit> = atomically {
        val before = jobs[job] ?: neverRun(job)

        jobs[job] = JobState(
            job = job,
            nextDueAt = RecordedTime.At(nextDueAt),
            lastStartedAt = before.lastStartedAt,
            lastSucceededAt = RecordedTime.At(now),
            consecutiveFailures = 0,
            cursor = cursor,
        )
        Result.success(Unit)
    }

    override suspend fun recordFailure(job: JobId, nextDueAt: Instant): Result<JobState> = atomically {
        val before = jobs[job] ?: neverRun(job)
        val after = JobState(
            job = job,
            nextDueAt = RecordedTime.At(nextDueAt),
            lastStartedAt = before.lastStartedAt,
            lastSucceededAt = before.lastSucceededAt,
            consecutiveFailures = before.consecutiveFailures + 1,
            cursor = before.cursor,
        )

        jobs[job] = after
        Result.success(after)
    }

    override suspend fun clear(job: JobId): Result<Boolean> = atomically {
        Result.success(jobs.remove(job) != null)
    }
    //endregion

    //region Plugins' entries
    override suspend fun read(key: KvKey): Result<String> = atomically {
        entries[key.plugin]?.get(KvPosition(key))?.value.orNotFound(DataSetName.ofPlugin(key.plugin))
    }

    override suspend fun put(key: KvKey, value: String): Result<Unit> = atomically {
        store(KvEntry(key, value))
        Result.success(Unit)
    }

    override suspend fun remove(key: KvKey): Result<Boolean> = atomically {
        Result.success(entries[key.plugin]?.remove(KvPosition(key)) != null)
    }

    override suspend fun update(key: KvKey, transform: (String?) -> String): Result<String> = atomically {
        val entry = KvEntry(key, transform(entries[key.plugin]?.get(KvPosition(key))?.value))

        store(entry)
        Result.success(entry.value)
    }

    override suspend fun entriesOfPlugin(plugin: PluginId, after: KvKey?, limit: Int): Result<List<KvEntry>> {
        requirePageLimit(limit)
        require(after == null || after.plugin == plugin) { "The position is from the scan of another plugin" }

        val start = after?.let { KvPosition(it) } ?: KvPosition(Long.MIN_VALUE, Long.MIN_VALUE, "")
        return atomically { Result.success(page(plugin, start, limit) { true }) }
    }

    override suspend fun entriesOfGuild(
        plugin: PluginId,
        guild: GuildId,
        after: KvKey?,
        limit: Int,
    ): Result<List<KvEntry>> {
        requirePageLimit(limit)

        val start = after?.let { KvPosition(it) } ?: KvPosition(guild.value, Long.MIN_VALUE, "")
        require(after == null || after.plugin == plugin && start.guild == guild.value) {
            "The position is from the scan of another plugin or guild"
        }
        return atomically { Result.success(page(plugin, start, limit) { it.guild == guild.value }) }
    }

    // Stores [entry] in place of the one with its key. The caller holds the lock.
    private fun store(entry: KvEntry) {
        entries.getOrPut(entry.key.plugin) { TreeMap() }[KvPosition(entry.key)] = entry
    }

    // The entries of [plugin] after [start] up to the first one that is not [inScan], at most [limit] of them. The caller
    // holds the lock. A start with an empty text comes before every entry of its ids, as no key's text is empty.
    // The view is read as a sequence, because asking it for its size would walk every entry after [start].
    private fun page(
        plugin: PluginId,
        start: KvPosition,
        limit: Int,
        inScan: (KvPosition) -> Boolean,
    ): List<KvEntry> =
        entries[plugin]?.tailMap(start, false).orEmpty().asSequence()
            .takeWhile { inScan(it.key) }
            .take(limit)
            .map { it.value }
            .toList()
    //endregion

    // Runs [block] as one step for every other call, unless the caller is cancelled. [block] is no suspend function, so
    // the compiler refuses a suspension while the lock is held.
    private suspend fun <T> atomically(block: () -> Result<T>): Result<T> {
        currentCoroutineContext().ensureActive()
        return synchronized(lock, block)
    }
}

// This value, or a failure that says [dataSet] holds none.
private fun <T : Any> T?.orNotFound(dataSet: DataSetName): Result<T> =
    if (this == null) Result.failure(StorageException.NotFound(dataSet)) else Result.success(this)

// What a job that the store holds nothing of starts from.
private fun neverRun(job: JobId): JobState =
    JobState(job, RecordedTime.NotYet, RecordedTime.NotYet, RecordedTime.NotYet, consecutiveFailures = 0, cursor = "")

// Where an entry stands in the scan of its plugin: by guild, then user, then the bytes of its text in UTF-8, each taken
// as unsigned. An id the owner lacks counts as 0, which no id is.
private class KvPosition(val guild: Long, private val user: Long, text: String) : Comparable<KvPosition> {

    private val text = text.toByteArray()

    constructor(key: KvKey) : this(guildOf(key.owner), userOf(key.owner), key.text)

    override fun compareTo(other: KvPosition): Int = ORDER.compare(this, other)

    private companion object {
        val ORDER: Comparator<KvPosition> = compareBy<KvPosition> { it.guild }
            .thenBy { it.user }
            .thenComparing({ it.text }, Arrays::compareUnsigned)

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

### 6.8 The five tests that read class bytes

`support/bottools/annotation/ClassFileText.kt` holds the helper once, as [§8.1](#81-shared-support) lists it. Each of the
five classes changes like this. Each private companion object holds the helper and its comment alone, so the whole object
goes, with the blank line before it.

| Test class | Goes | Comes, in import region 1 after the last `com.spartanlabs.bottools` import |
|---|---|---|
| `ExperimentalBotToolsApiTest` | the private companion object | `import com.spartanlabs.testing.support.bottools.annotation.classFileText` |
| `ExperimentalForInheritanceBotToolsApiTest` | the private companion object | the same import |
| `SupportedExtensionTest` | the private companion object | the same import |
| `TextCodecTest` | the private companion object; `import kotlin.test.assertNotNull` | the same import |
| `TextParserTest` | the private companion object; `import kotlin.test.assertNotNull` | the same import |

The first three keep their import of `assertNotNull`, which their other cases use. No case changes.

### 6.9 README, CHANGELOG and CONTRIBUTING

**`README.md`**, the paragraph that lists what `bottools-core` holds (lines 19-25). Its end changes from "…; and the named
logging events: `EventName`, `EventCatalogue`, `EventLog` and `EventFields`." to the following, so the "and" before "the
named logging events" goes:

> …; the named logging events: `EventName`, `EventCatalogue`, `EventLog` and `EventFields`; and the keyed stores:
> `AccountLinkStore`, `GuildSettingStore`, `JobStateStore` and `PluginKvStore`, the failures they return (`StorageException`),
> the names of their data (`DataSetName`) and `InMemoryStorage`, which implements the four in memory.

The README gains no new section.

**`CHANGELOG.md`**, `[Unreleased]` → `### Added`. In the bullet on the conventions for unpublished test fixtures, the last
sentence "No module applies the plugin yet." becomes "`bottools-core` applies the plugin, for the contract suite of its
stores." One bullet follows the bullet on the named logging events:

```markdown
- The keyed stores of `bottools-core`, in `com.spartanlabs.bottools.storage`: `AccountLinkStore` for a person's game
  accounts, `GuildSettingStore` for a guild's settings as text, `JobStateStore` for where a background job stands, and
  `PluginKvStore` for a plugin's own entries, with `update`, which changes one entry in one step, and two paged scans.
  Every call is one complete unit of work and returns a `Result`. A failure is a `StorageException` of one of six kinds,
  `NotFound`, `Conflict`, `Busy`, `SchemaTooNew`, `Corrupt` and `Unexpected`, whose message never holds a stored text; a
  removal says whether there was something to remove. A key's text and an account have 1 to 256 characters, and a text
  that holds U+0000 or an unpaired surrogate is refused. `DataSetName` names a set of stored data, such as
  `core.guild_settings`. `InMemoryStorage` implements the four stores for tests and for a bot that needs no durability.
  Calling a store is Stable Core. Implementing one is Experimental, behind `ExperimentalForInheritanceBotToolsApi`,
  until the SQLite storage and an application have built against the stores. A contract suite in the module's test
  fixtures, which are not published, holds every implementation to the same behaviour.
```

**`CONTRIBUTING.md`**, line 46, the module table's `bottools-core` row:

```markdown
| `bottools-core` | `io.github.spartanlaboratories:bottools-core` | `com.spartanlabs.bottools.*` | the stability markers; the failure base and the `Result` helpers; the snowflake ids and the validated names; the text parsing vocabulary; the named logging events; the keyed stores, their failures and the in-memory store | JDA, kotlinx-coroutines (`api`); jda-ktx, kotlin-logging, slf4j-api (`implementation`) |
```

### 6.10 The dated note in the phase design

This change adds a dated note to the phase design's [§7.6](../architecture.md#76-storage-ports). It records:

- the first three points of [§1](#1-requirements): what a removal returns, the text rule with its bound, and the next due
  time that `recordFailure` stores;
- that removals include the later `unsubscribe`;
- that job states are the dataset `core.job_states`, while the datasets of an erasure report stay as the phase design lists
  them;
- that a position from the scan of another plugin or guild is refused.

The note rides with the change; no stage writes it.

### 6.11 The ABI dump and the version

`bottools-core/api/bottools-core.api` grows from 261 to 499 lines: 238 lines are added in one block after line 227, before
`com/spartanlabs/bottools/text/TextCodec`, and none is removed or changed. After s1 it is 326 lines, after s2 432 and after
s3 499.

- `StorageException`'s constructor is `internal`, so the dump shows the class without one, and `apiCheck` fails if that
  changes.
- `PluginKvStore`'s default arguments give it a `DefaultImpls` class in the dump.
- The gate does not show in the dump.

The version stays `1.0.0-SNAPSHOT`.

---

## 7. Documentation impact

**Level 1.** KDoc on every public and internal declaration; `//region` import groups; the line comments of the listings. KDoc
states what a type guarantees in this release and never names an issue, a unit or a later part.

- `reportUndocumented` fails the build on an undocumented `equals`, `hashCode` or `toString` of a value type, so each of them
  carries KDoc with its tags.
- `InMemoryStorage`'s overrides need none: they inherit the store's.

| Declaration | What its KDoc states |
|---|---|
| `StorageException` | the base of every failure a store returns in a `Result`; branch on the six kinds with an `else`; only this library adds a kind directly under it, a store refines one of the six; no message or property holds a stored text, a cause's own message is the lower layer's; stackless |
| each of the six kinds | when it is returned; its properties; its `@throws` where it checks a text |
| `NotFound` | never returned by a list |
| `Conflict` | the stores of this library have no rule beyond their key |
| `Busy` | the one kind that can pass on its own |
| `SchemaTooNew` | the data was written by a newer release |
| `Corrupt` | `detail` says what could not be read, never the text itself |
| `Unexpected` | the cause says what happened |
| `DataSetName`, its three constants, `ofPlugin`, `parse`, `compareTo`, `toString` | [§5.4](#54-names-keys-and-values); the grammar, the constructor and `parse` in the wording of `JobId`'s KDoc, at the bound of 67; `@param`, `@return`, `@throws` |
| `RecordedTime`, `NotYet`, `At` | [§5.4](#54-names-keys-and-values); `@param time` and `@property time` |
| the value types | what each is; each property; the text rule and `@throws IllegalArgumentException`, with a message that never holds the text; which property `toString` leaves out and why |
| `AccountLink` | a record of what was linked, no proof of ownership; two users can link one account |
| `JobState` | what each property means for a job that never ran |
| `KvOwner` | what each case is for |
| `KvKey` | also the position of a scan |
| `MAX_PAGE_LIMIT` | the most entries one page can hold |
| each store | what it keeps; the rules of [§5.2](#52-rules-that-hold-for-every-store) a caller relies on; what an implementer keeps to: the order; the texts checked by building the value types; `limit` and `after` checked; a stored name built through `parse`, and a stored row that a name, an id or a value type refuses reported as `Corrupt`; one of the six kinds or a subclass, never a bare failure of its driver; the tier line below |
| each operation | `@param`; `@return`, with what a success holds and which kind a miss is; `@throws` |
| `update` | the whole of [§5.7](#57-update) |
| the two scans | [§5.6](#56-order-and-pages) |
| `InMemoryStorage` | for tests and for a bot that needs no durability; nothing survives the process; safe to call from any thread; one call at a time, a transform included; `NotFound` is the only failure it returns |
| `StoredText` (the object and both functions), `requirePageLimit` | `@param`, `@throws`, and that a message never holds the text |

The tier line of each store, exactly:

> **Stable Core (call), Experimental (implement).** Implementing or delegating to this interface needs
> `@OptIn(ExperimentalForInheritanceBotToolsApi::class)`; calling it and passing it are Stable Core, and the supplied
> [InMemoryStorage] needs no opt-in.

The suite's classes and `ContractSupport`'s functions are reusable fixtures: their KDoc says what a class pins, that each
test opens its own store, that none waits, and that the subclass closes what it opened. Each test class carries a KDoc in the
form of its siblings, such as "Component tests - …".

**Level 2.** Dokka gains the package page `storage`. `reportUndocumented` and `failOnWarning` apply, so every link in a KDoc
resolves. Dokka leaves the test fixtures alone.

**Level 3.** `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` ([§6.9](#69-readme-changelog-and-contributing)); this plan and
[`consequences.md`](consequences.md); and the dated note of [§6.10](#610-the-dated-note-in-the-phase-design).

**Level 4.** The boards are generated; none is edited by hand.

---

## 8. The tests

- Tests are under `com.spartanlabs.testing.<set>.bottools.storage`.
- Shared support is under `com.spartanlabs.testing.support.bottools…`.
- The suite is in `src/testFixtures`.
- No test uses MockK.
- A case that calls a suspend function has `runTest` as its expression body, except where a listing shows `runBlocking`.
- Imports follow the repository's region layout.

### 8.1 Shared support

**Fixtures `storage/ContractSupport.kt`,** used by the four contract classes:

```kotlin
package com.spartanlabs.testing.support.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.storage.DataSetName
import com.spartanlabs.bottools.storage.StorageException
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.coroutines.cancellation.CancellationException
import kotlin.random.Random
// 3.2.2 Kotlinx extensions
import kotlinx.coroutines.CoroutineStart
import kotlinx.coroutines.cancel
import kotlinx.coroutines.coroutineScope
import kotlinx.coroutines.launch
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertIs
//endregion

internal val UNSTORABLE_TEXTS: List<String> =
    listOf("\u0000", "a\u0000b", "\uD83D", "\uDE00", "a\uD83D", "\uDE00a", "\uDE00\uD83D", "\uD83D\uD83D\uDE00")

internal val STORABLE_TEXTS: List<String> =
    listOf("a", " ", " a ", "a\r\nb\tc", "\u0001", "\uFFFF", "\u00E9", "e\u0301", "\uD83D\uDE00", "'; --", "null")

internal fun assertNotFound(dataSet: DataSetName, result: Result<*>) {
    assertEquals(dataSet, assertIs<StorageException.NotFound>(result.exceptionOrNull()).dataSet)
}

internal suspend fun assertCancelled(call: suspend () -> Unit) {
    coroutineScope {
        launch(start = CoroutineStart.UNDISPATCHED) {
            cancel()
            assertFailsWith<CancellationException> { call() }
        }
    }
}

internal fun <T> List<T>.outOfOrder(): List<T> = shuffled(Random(SEED))

// Any fixed number: it only makes each run shuffle alike.
private const val SEED = 69
```

**Test `support/bottools/storage/SuspendingStorage.kt`.** It implements the four stores over one `InMemoryStorage` and runs
each call on another dispatcher, as the calls of a store over a database do, so that each result reaches its caller through a
resumed coroutine. It imports the annotation, the ids, `SettingKey`, the four stores, `InMemoryStorage`, `AccountLink`,
`GuildSetting`, `JobState`, `KvKey`, `KvEntry`, `kotlin.time.Instant`, `kotlinx.coroutines.Dispatchers` and
`kotlinx.coroutines.withContext`. The class head with its first override:

```kotlin
@OptIn(ExperimentalForInheritanceBotToolsApi::class)
internal class SuspendingStorage : AccountLinkStore, GuildSettingStore, JobStateStore, PluginKvStore {

    private val storage = InMemoryStorage()

    override suspend fun link(link: AccountLink): Result<Unit> = dispatched { storage.link(link) }
```

Every other operation of the four stores is overridden the same way, in the order the interfaces declare them, passing its
arguments on in order. The function that ends the class:

```kotlin
    private suspend fun <T> dispatched(call: suspend () -> Result<T>): Result<T> =
        withContext(Dispatchers.Default) { call() }
}
```

**Test `support/bottools/annotation/ClassFileText.kt`.** Its KDoc states that the class file's bytes are read as text, so
that its constant pool can be searched for names that reflection does not show, and that ISO-8859-1 maps each byte to one
char, so a search of the text is an exact search of the bytes.

```kotlin
package com.spartanlabs.testing.support.bottools.annotation

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertNotNull
//endregion

internal fun classFileText(type: Class<*>): String =
    assertNotNull(type.getResourceAsStream("${type.simpleName}.class"))
        .use { String(it.readBytes(), Charsets.ISO_8859_1) }
```

### 8.2 The contract suite

Four abstract classes in fixtures `storage/`, 59 cases. Each declares `protected abstract suspend fun openStore()`, returning
its store's interface. Every case is `@Test fun … = runTest { … }` and works on its own `val store = openStore()`. The rows
are in file order, and the region named above a table is the `//region` its cases stand in. `UNSTORABLE_TEXTS`,
`STORABLE_TEXTS`, `assertNotFound`, `assertCancelled` and `outOfOrder` are those of [§8.1](#81-shared-support). A write in a
table is followed by `getOrThrow()` unless the row asserts its result.

#### `AccountLinkStoreContract` (14 cases)

Its companion object, at the end of the class:

```kotlin
    private companion object {
        val ALICE = UserId(1)
        val BOB = UserId(2)
        val DOTA = GameId("dota2")
        val LEAGUE = GameId("league")
        val STEAM = AccountKind("steam")

        val dota = AccountLink(ALICE, DOTA, STEAM, "76561197960265728")

        fun link(user: UserId, game: GameId): AccountLink = AccountLink(user, game, STEAM, "account of $user")
    }
```

Region `link and read`:

| Case | Asserts |
|---|---|
| `a link is read back` | `link(dota)` returns `Result.success(Unit)`; `read(ALICE, DOTA)` is `Result.success(dota)` |
| `a link takes the place of the one before it` | with `second = AccountLink(ALICE, DOTA, AccountKind("epic"), "alice")`: link `dota`, then `link(second)` returns `Result.success(Unit)`; `read(ALICE, DOTA)` is `second` and `linksOf(ALICE)` is `Result.success(listOf(second))` |
| `reading a link that is not there is NotFound` | after linking `dota`, `read(ALICE, LEAGUE)` and `read(BOB, DOTA)` are `NotFound` of `DataSetName.AccountLinks` |
| `two users link one account` | with `same = AccountLink(BOB, DOTA, dota.kind, dota.account)`: link `dota` and `same`; `linksFor(setOf(ALICE, BOB), DOTA)` is `Result.success(listOf(dota, same))` |
| `an account is returned as it was given` | for each of `STORABLE_TEXTS` and `"\uD83D\uDE00".repeat(256)`: link `AccountLink(ALICE, DOTA, STEAM, account)`; `read(ALICE, DOTA)` is `Result.success` of that link |

Region `unlink`:

| Case | Asserts |
|---|---|
| `unlink says whether there was a link` | after linking `dota`, `unlink(ALICE, DOTA)` is `Result.success(true)`, again `Result.success(false)`; `read(ALICE, DOTA)` is `NotFound` of `AccountLinks` |
| `unlink leaves every other link` | with `others = listOf(link(ALICE, LEAGUE), link(BOB, DOTA))`: link each of `others + dota`; `unlink(ALICE, DOTA)` is `Result.success(true)`; each of `others` is read back by its `user` and `game` as `Result.success` of it |

Region `lists`:

| Case | Asserts |
|---|---|
| `the links of a user come in the order of their games` | with `games = listOf("dota2", "dota2.beta", "dota2_beta", "dota3", "league")`: link `link(ALICE, GameId(it))` for `games.outOfOrder()`, and `link(BOB, DOTA)`; `linksOf(ALICE).getOrThrow()` equals `games.map { link(ALICE, GameId(it)) }` |
| `a user without links has an empty list` | `openStore().linksOf(ALICE)` is `Result.success(emptyList())` |
| `the links for a game come in the order of their users' ids and leave out who has none` | `users` are `UserId` of `Long.MIN_VALUE`, `-1`, `1`, `9`, `10`, `Long.MAX_VALUE`, and `without = UserId(5)`; link `link(it, DOTA)` for `users.outOfOrder()`, `link(without, LEAGUE)` and `link(UserId(7), DOTA)`; `linksFor((users + without).outOfOrder().toSet(), DOTA).getOrThrow()` equals `users.map { link(it, DOTA) }`. A line comment says an id is ordered by the signed `Long` it is stored as, so one with the highest bit set comes first |
| `the links for no user are an empty list` | after linking `dota`, `linksFor(emptySet(), DOTA)` is `Result.success(emptyList())` |
| `a list returned before a write does not change with it` | link `dota`; keep `linksOf(ALICE).getOrThrow()` and `linksFor(setOf(ALICE), DOTA).getOrThrow()`; link `link(ALICE, LEAGUE)`; `unlink(ALICE, DOTA)` is `Result.success(true)`; both kept lists still equal `listOf(dota)` |
| `the links for more users than a page holds come whole` | with `users = List(MAX_PAGE_LIMIT + 1) { UserId(it + 1L) }`: link each; `linksFor(users.toSet(), DOTA).getOrThrow()` equals `users.map { link(it, DOTA) }` |

Region `cancellation`:

| Case | Asserts |
|---|---|
| `a cancelled caller reads nothing and changes nothing` | after linking `dota`, `assertCancelled` around each operation: `link(link(ALICE, LEAGUE))`, `unlink(ALICE, DOTA)`, `read(ALICE, DOTA)`, `linksOf(ALICE)` and `linksFor(setOf(ALICE), DOTA)`; then `linksOf(ALICE)` is `Result.success(listOf(dota))` |

#### `GuildSettingStoreContract` (10 cases)

Its companion object:

```kotlin
    private companion object {
        val GUILD = GuildId(10)
        val OTHER_GUILD = GuildId(11)
        val KEY = SettingKey("tracker.channel")
    }
```

Region `set and read`:

| Case | Asserts |
|---|---|
| `a value is read back, and the next one takes its place` | `set(GUILD, KEY, "first")` is `Result.success(Unit)`; `read(GUILD, KEY)` is `Result.success("first")`; the same two for `"second"` |
| `an empty value is a value` | after setting `""`, `read(GUILD, KEY)` is `Result.success("")` and `settingsOf(GUILD)` is `Result.success(listOf(GuildSetting(GUILD, KEY, "")))` |
| `a value is returned as it was given, whatever its length` | for each of `STORABLE_TEXTS` and `"\uD83D\uDE00".repeat(100_000)`: set it; `read` is `Result.success` of it |
| `reading a setting that is not there is NotFound` | after setting `"value"`, `read(GUILD, SettingKey("other.key"))` and `read(OTHER_GUILD, KEY)` are `NotFound` of `DataSetName.GuildSettings` |
| `a value that a store could change is refused and the one before it stays` | after setting `"before"`, for each of `UNSTORABLE_TEXTS`: `set` throws `IllegalArgumentException` and `read` is still `Result.success("before")` |

Region `clear`:

| Case | Asserts |
|---|---|
| `clear says whether there was a value and leaves every other one` | set `(GUILD, KEY, "value")`, `(GUILD, SettingKey("other.key"), "other")` and `(OTHER_GUILD, KEY, "elsewhere")`; `clear(GUILD, KEY)` is `Result.success(true)`, again `Result.success(false)`; `read(GUILD, KEY)` is `NotFound`; the other two read `"other"` and `"elsewhere"` |

Region `the list`:

| Case | Asserts |
|---|---|
| `the settings of a guild come in the order of their keys` | with `keys` the `SettingKey`s of `"feeds"`, `"feeds.channel"`, `"feeds2"`, `"feeds_channel"`, `"tracker.channel"`: set `"value of $it"` under `keys.outOfOrder()`, and `(OTHER_GUILD, KEY, "elsewhere")`; `settingsOf(GUILD).getOrThrow()` equals `keys.map { GuildSetting(GUILD, it, "value of $it") }` |
| `a list returned before a write does not change with it` | set `"before"`; keep `settingsOf(GUILD).getOrThrow()`; set `"after"`; the kept list still equals `listOf(GuildSetting(GUILD, KEY, "before"))` |
| `a guild without settings has an empty list` | `openStore().settingsOf(GUILD)` is `Result.success(emptyList())` |

Region `cancellation`:

| Case | Asserts |
|---|---|
| `a cancelled caller reads nothing and changes nothing` | after setting `"before"`, `assertCancelled` around each operation: `set(GUILD, KEY, "after")`, `clear(GUILD, KEY)`, `read(GUILD, KEY)` and `settingsOf(GUILD)`; then `read(GUILD, KEY)` is `Result.success("before")` |

#### `JobStateStoreContract` (14 cases)

Its companion object. `state(…)` builds the expected `JobState` of `JOB`:

```kotlin
    private companion object {
        val JOB = JobId("poll.dota2")

        // How many failures are recorded at once.
        const val FAILURES = 100

        val T1 = Instant.parse("2026-12-24T10:00:00.123Z")
        val T2 = T1 + 1.hours
        val T3 = T2 + 1.hours
        val T4 = T3 + 1.hours
        val T5 = T4 + 1.hours

        fun at(time: Instant): RecordedTime = RecordedTime.At(time)

        fun state(
            nextDueAt: RecordedTime = RecordedTime.NotYet,
            lastStartedAt: RecordedTime = RecordedTime.NotYet,
            lastSucceededAt: RecordedTime = RecordedTime.NotYet,
            consecutiveFailures: Int = 0,
            cursor: String = "",
        ): JobState = JobState(JOB, nextDueAt, lastStartedAt, lastSucceededAt, consecutiveFailures, cursor)
    }
```

Region `recording`, up to the concurrent case:

| Case | Asserts |
|---|---|
| `reading a job that never ran is NotFound` | after `recordStart(JobId("other"), T1)`, `read(JOB)` is `NotFound` of `DataSetName.JobStates` |
| `the first start makes the state` | `recordStart(JOB, T1)` is `Result.success(Unit)`; `read(JOB)` is `Result.success(state(lastStartedAt = at(T1)))` |
| `the first success makes the state` | `recordSuccess(JOB, T1, T2, "cursor")` is `Result.success(Unit)`; `read(JOB)` is `state(nextDueAt = at(T2), lastSucceededAt = at(T1), cursor = "cursor")` |
| `the first failure makes the state` | with `expected = state(nextDueAt = at(T2), consecutiveFailures = 1)`: `recordFailure(JOB, T2)` and then `read(JOB)` are each `Result.success(expected)` |
| `a start changes the last start only` | `recordSuccess(JOB, T1, T2, "cursor")`; `recordFailure(JOB, T3)` is a success; `recordStart(JOB, T4)`; `read(JOB)` is `state(at(T3), at(T4), at(T1), 1, "cursor")` |
| `each failure adds one, stores the next due time and keeps the rest` | `recordStart(JOB, T1)`, `recordSuccess(JOB, T2, T3, "cursor")`; `recordFailure(JOB, T4)` returns `state(at(T4), at(T1), at(T2), 1, "cursor")`; `recordFailure(JOB, T5)` returns `state(at(T5), at(T1), at(T2), 2, "cursor")`; `read(JOB)` is the second |

The concurrent case follows them:

```kotlin
    @Test
    fun `failures recorded at once are each counted, and each call returns its own count`() = runTest {
        val store = openStore()

        val counts = withContext(Dispatchers.Default) {
            List(FAILURES) { async { store.recordFailure(JOB, T1).getOrThrow().consecutiveFailures } }.awaitAll()
        }

        assertEquals((1..FAILURES).toList(), counts.sorted())
        assertEquals(FAILURES, store.read(JOB).getOrThrow().consecutiveFailures)
    }
```

The rest of region `recording`:

| Case | Asserts |
|---|---|
| `a success ends the failures and takes the place of the due time and the cursor` | `recordStart(JOB, T1)`, `recordSuccess(JOB, T1, T2, "before")`; `recordFailure(JOB, T3)` is a success; `recordSuccess(JOB, T4, T5, "")`; `read(JOB)` is `state(at(T5), at(T1), at(T4), 0, "")` |
| `a time is stored in whole milliseconds` | with `finer = 999_999.nanoseconds`: `recordStart(JOB, T1 + finer)`, `recordSuccess(JOB, T2 + finer, T3 + finer, "")`; `read(JOB)` is `state(at(T3), at(T1), at(T2))` |
| `a cursor is returned as it was given, whatever its length` | for each of `STORABLE_TEXTS` and `"\uD83D\uDE00".repeat(100_000)`: `recordSuccess(JOB, T1, T2, cursor)`; `read(JOB).getOrThrow().cursor` equals it |
| `a cursor that a store could change is refused and the state stays` | `recordSuccess(JOB, T1, T2, "before")`; keep `before = read(JOB)`; for each of `UNSTORABLE_TEXTS`: `recordSuccess(JOB, T3, T4, cursor)` throws `IllegalArgumentException` and `read(JOB)` equals `before` |
| `a job's records change no other job` | with `other = JobId("other")`: `recordStart(other, T1)`; keep `read(other)`; `recordStart(JOB, T2)`; `recordFailure(JOB, T3)` is a success; `read(other)` equals the kept one |

Region `clear`:

| Case | Asserts |
|---|---|
| `clear says whether there was a state and leaves every other one` | with `other = JobId("other")`: `recordFailure(it, T1)` is a success for `JOB` and `other`; `clear(JOB)` is `Result.success(true)`, again `Result.success(false)`; `read(JOB)` is `NotFound` of `JobStates`; `read(other).getOrThrow().consecutiveFailures` is 1; `recordFailure(JOB, T2).getOrThrow().consecutiveFailures` is 1 |

Region `cancellation`:

| Case | Asserts |
|---|---|
| `a cancelled caller reads nothing and changes nothing` | after `recordSuccess(JOB, T1, T2, "cursor")`, `assertCancelled` around each operation: `recordStart(JOB, T3)`, `recordSuccess(JOB, T3, T4, "")`, `recordFailure(JOB, T3)`, `clear(JOB)` and `read(JOB)`; then `read(JOB)` is `Result.success(state(nextDueAt = at(T2), lastSucceededAt = at(T1), cursor = "cursor"))` |

#### `PluginKvStoreContract` (21 cases)

The exception its throwing transforms use, and its companion object. The three page helpers follow a scan up to and with its
first page shorter than the limit:

```kotlin
    // Nothing but a transform throws this. Its class is compared and not the instance, because the coroutine library can
    // hand the caller of a store on another dispatcher a copy.
    private class TransformFailed : RuntimeException()

    private companion object {
        val PLUGIN = PluginId("reactionroles")
        val OTHER = PluginId("trivia")
        val GUILD = GuildId(20)
        val KEY = KvKey(PLUGIN, KvOwner.Global, "text")

        // How many updates run at once.
        const val UPDATES = 100

        val LIMITS_OUT_OF_RANGE = listOf(Int.MIN_VALUE, -1, 0, MAX_PAGE_LIMIT + 1, Int.MAX_VALUE)

        // In UTF-8 byte order. The last two are where UTF-16 order differs: U+FF5E sorts before U+1F600, whose first
        // UTF-16 unit is the smaller one.
        val TEXTS_IN_ORDER = listOf("A", "a", "a1", "ab", "b", "\u00E9", "\uFF5E", "\uD83D\uDE00")

        fun key(owner: KvOwner, text: String): KvKey = KvKey(PLUGIN, owner, text)

        // Every page of a scan of [PLUGIN], up to and with the first one shorter than [limit].
        suspend fun PluginKvStore.pagesOfPlugin(limit: Int): List<List<KvEntry>> =
            pages(limit) { entriesOfPlugin(PLUGIN, it, limit) }

        // Every page of a scan of [GUILD], up to and with the first one shorter than [limit].
        suspend fun PluginKvStore.pagesOfGuild(limit: Int): List<List<KvEntry>> =
            pages(limit) { entriesOfGuild(PLUGIN, GUILD, it, limit) }

        suspend fun pages(limit: Int, read: suspend (KvKey?) -> Result<List<KvEntry>>): List<List<KvEntry>> =
            buildList {
                do {
                    val page = read(lastOrNull()?.last()?.key).getOrThrow()
                    add(page)
                } while (page.size == limit)
            }
    }
```

Region `put, read and remove`:

| Case | Asserts |
|---|---|
| `a value is read back, and the next one takes its place` | `put(KEY, "first")` is `Result.success(Unit)`, `read(KEY)` is `Result.success("first")`; `put(KEY, "")` is `Result.success(Unit)`, `read(KEY)` is `Result.success("")` |
| `a key's text and a value are returned as they were given` | for each `text` of `STORABLE_TEXTS` and `"\uD83D\uDE00".repeat(256)`, with `entry = KvEntry(key(KvOwner.Global, text), text.repeat(100))`: put it; `read(entry.key)` is its value; `entriesOfPlugin(PLUGIN, limit = 2)` is `Result.success(listOf(entry))`; `remove(entry.key)` is `Result.success(true)` |
| `reading an entry that is not there is NotFound in the plugin's dataset` | after putting `KEY`, `read(key(KvOwner.Global, "other"))` is `NotFound` of `DataSetName.ofPlugin(PLUGIN)`; `read(KvKey(OTHER, KvOwner.Global, KEY.text))` is `NotFound` of `ofPlugin(OTHER)` |
| `one text under each plugin and owner is an entry of its own` | `owners` are `Global`, `Guild(GuildId(1))`, `Guild(GuildId(2))`, `User(UserId(1))`, `User(UserId(2))`, `Member(GuildId(1), UserId(1))`, `Member(GuildId(1), UserId(2))`, `Member(GuildId(2), UserId(1))`; `keys` are each owner under `PLUGIN`, then under `OTHER`, with the text `"text"`; put `"value $index"` under each; each reads back its own |
| `remove says whether there was an entry and leaves every other one` | with `other = key(KvOwner.User(UserId(1)), KEY.text)`: put `KEY` and `other`; `remove(KEY)` is `Result.success(true)`, again `Result.success(false)`; `read(KEY)` is `NotFound`; `read(other)` is `Result.success("other")` |
| `a value that a store could change is refused and the one before it stays` | after putting `"before"`, for each of `UNSTORABLE_TEXTS`: `put(KEY, value)` and `update(KEY) { value }` each throw `IllegalArgumentException`, and `read(KEY)` is still `Result.success("before")` |

Region `update`:

| Case | Asserts |
|---|---|
| `update gives the transform the stored value, or null, and stores what it returns` | with a list `seen` each transform adds its argument to: `update(KEY)` returning `"first"` gives `Result.success("first")`, returning `"second"` gives `Result.success("second")`; `seen` is `listOf(null, "first")`; `read(KEY)` is `"second"` |
| `a transform that throws writes nothing and its exception reaches the caller` | `store.update(KEY) { throw TransformFailed() }` throws a `TransformFailed`, and `read(KEY)` is `NotFound` of `ofPlugin(PLUGIN)`; after `put(KEY, "before")` it throws one again, and `read(KEY)` is still `Result.success("before")`; then `update(KEY) { "$it, after" }` is `Result.success("before, after")` |

The concurrent case follows them:

```kotlin
    @Test
    fun `updates made at once each run their transform once, on what the one before stored`() = runTest {
        val store = openStore()
        val runs = AtomicInteger()

        withContext(Dispatchers.Default) {
            repeat(UPDATES) {
                launch {
                    val updated = store.update(KEY) { value ->
                        runs.incrementAndGet()
                        ((value?.toInt() ?: 0) + 1).toString()
                    }
                    assertTrue(updated.isSuccess)
                }
            }
        }

        assertEquals(Result.success(UPDATES.toString()), store.read(KEY))
        assertEquals(UPDATES, runs.get())
    }
```

Region `the scan of a plugin`:

| Case | Asserts |
|---|---|
| `a plugin's entries come by guild, then user, then text in UTF-8 byte order` | `owners`, in this order: `Guild(GuildId(-5))`, `Member(GuildId(-5), UserId(3))`, `User(UserId(-7))`, `Global`, `User(UserId(8))`, `Member(GuildId(4), UserId(-1))`, `Guild(GuildId(4))`, `Member(GuildId(4), UserId(2))`, `Guild(GuildId(40))`; `entries` are, per owner, each of `TEXTS_IN_ORDER` as `KvEntry(key(owner, it), "value of $it")`; put them `outOfOrder()`, and `"value"` under `KvKey(OTHER, KvOwner.Global, "elsewhere")`; `entriesOfPlugin(PLUGIN, limit = MAX_PAGE_LIMIT).getOrThrow()` equals `entries`. A line comment says an id is ordered by the signed `Long` it is stored as, and one the owner lacks as 0 |
| `a plugin's pages hold every entry once, and a page shorter than the limit is the last` | with `entries = List(6) { KvEntry(key(KvOwner.Global, "text $it"), "value $it") }`, put `outOfOrder()`: `pagesOfPlugin(limit = 4)` is `entries.chunked(4)`; for limits 3 and 1 it is `entries.chunked(limit) + listOf(emptyList())`; for `MAX_PAGE_LIMIT` it is `listOf(entries)`. A line comment above the limit 3 says the last page is full, so only the empty one after it shows the end |
| `a scan goes on after an entry that is gone` | with `keys = List(4) { key(KvOwner.Global, "text $it") }`, each put: `last` is the last key of `entriesOfPlugin(PLUGIN, limit = 2)`; `remove(last)` is `Result.success(true)`; the keys of `entriesOfPlugin(PLUGIN, after = last, limit = 2)` are `keys.drop(2)` |
| `an entry written during a scan is met when it comes after the position` | with `(before, position, after) = List(3) { key(KvOwner.Global, "text $it") }`: put `position`; `entriesOfPlugin(PLUGIN, limit = 1)` holds its key alone; put `before` and `after`; the keys of `entriesOfPlugin(PLUGIN, after = position, limit = 2)` are `listOf(after)` |
| `a page returned before a write does not change with it` | put `"before"`; keep `entriesOfPlugin(PLUGIN, limit = 1).getOrThrow()`; put `"after"`; the kept page equals `listOf(KvEntry(KEY, "before"))` |
| `a plugin without entries has an empty page` | `entriesOfPlugin(PLUGIN, limit = 1)` and `entriesOfPlugin(PLUGIN, after = KEY, limit = 1)` are each `Result.success(emptyList())` |
| `a plugin's scan refuses a limit out of range and a position of another plugin` | each of `LIMITS_OUT_OF_RANGE` makes `entriesOfPlugin(PLUGIN, limit = limit)` throw `IllegalArgumentException`; so does `after = KvKey(OTHER, KvOwner.Global, "text")` with `limit = 1` |

Region `the scan of a guild`:

| Case | Asserts |
|---|---|
| `a guild's entries are its own and its members', by user and then text in UTF-8 byte order` | `owners`, in this order: `Member(GUILD, UserId(-1))`, `Guild(GUILD)`, `Member(GUILD, UserId(2))`, `Member(GUILD, UserId(10))`; `entries` built from them and `TEXTS_IN_ORDER` as in the plugin's order case; `elsewhere` are the keys `key(Global, "a")`, `key(User(UserId(2)), "a")`, `key(Guild(GuildId(GUILD.value - 1)), "a")`, `key(Member(GuildId(GUILD.value + 1), UserId(2)), "a")`, `KvKey(OTHER, Guild(GUILD), "a")`, each with the value `"elsewhere"`; put all `outOfOrder()`; `entriesOfGuild(PLUGIN, GUILD, limit = MAX_PAGE_LIMIT).getOrThrow()` equals `entries` |
| `a guild's pages hold every entry once and end at the guild's last` | with `entries = List(6) { KvEntry(key(KvOwner.Member(GUILD, UserId(it + 1L)), "text"), "value $it") }`, put `outOfOrder()`, and `"elsewhere"` under `key(KvOwner.Guild(GuildId(GUILD.value + 1)), "text")`: `pagesOfGuild(limit = 4)` is `entries.chunked(4)`; `pagesOfGuild(limit = 3)` is `entries.chunked(3) + listOf(emptyList())` |
| `a guild without entries has an empty page` | `openStore().entriesOfGuild(PLUGIN, GUILD, limit = 1)` is `Result.success(emptyList())` |
| `a guild's scan refuses a limit out of range and a position from outside the guild` | `outside` are `KvKey(OTHER, Guild(GUILD), "text")`, `key(Global, "text")`, `key(User(UserId(1)), "text")`, `key(Guild(GuildId(GUILD.value + 1)), "text")`, `key(Member(GuildId(GUILD.value + 1), UserId(1)), "text")`; each of `LIMITS_OUT_OF_RANGE` as the limit, and each of `outside` as `after` with `limit = 1`, throws `IllegalArgumentException` |

Region `cancellation`:

| Case | Asserts |
|---|---|
| `a cancelled caller reads nothing and changes nothing` | with an `AtomicInteger` `runs`, after putting `"before"`: `assertCancelled` around each operation: `put(KEY, "after")`, `remove(KEY)`, `update(KEY) { runs.incrementAndGet().toString() }`, `read(KEY)`, `entriesOfPlugin(PLUGIN, limit = 1)` and `entriesOfGuild(PLUGIN, GUILD, limit = 1)`; then `runs.get()` is 0 and `read(KEY)` is `Result.success("before")` |

### 8.3 Component set

**The eight runners,** in `component/bottools/storage/`. Each is one class that extends a contract class and overrides
`openStore`. It imports the store's interface, the store it creates and the contract class. One of each kind:

```kotlin
class InMemoryPluginKvStoreTest : PluginKvStoreContract() {
    override suspend fun openStore(): PluginKvStore = InMemoryStorage()
}
```

```kotlin
class SuspendingPluginKvStoreTest : PluginKvStoreContract() {
    override suspend fun openStore(): PluginKvStore = SuspendingStorage()
}
```

| Class | Extends | `openStore` returns | Cases |
|---|---|---|---|
| `InMemoryAccountLinkStoreTest` | `AccountLinkStoreContract` | `InMemoryStorage()` as `AccountLinkStore` | 14 |
| `InMemoryGuildSettingStoreTest` | `GuildSettingStoreContract` | `InMemoryStorage()` as `GuildSettingStore` | 10 |
| `InMemoryJobStateStoreTest` | `JobStateStoreContract` | `InMemoryStorage()` as `JobStateStore` | 14 |
| `InMemoryPluginKvStoreTest` | `PluginKvStoreContract` | `InMemoryStorage()` as `PluginKvStore` | 21 |
| `SuspendingAccountLinkStoreTest` | `AccountLinkStoreContract` | `SuspendingStorage()` as `AccountLinkStore` | 14 |
| `SuspendingGuildSettingStoreTest` | `GuildSettingStoreContract` | `SuspendingStorage()` as `GuildSettingStore` | 10 |
| `SuspendingJobStateStoreTest` | `JobStateStoreContract` | `SuspendingStorage()` as `JobStateStore` | 14 |
| `SuspendingPluginKvStoreTest` | `PluginKvStoreContract` | `SuspendingStorage()` as `PluginKvStore` | 21 |

**`component/bottools/storage/StoragePortsGateTest.kt`** (2 cases):

```kotlin
package com.spartanlabs.testing.component.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.storage.AccountLinkStore
import com.spartanlabs.bottools.storage.GuildSettingStore
import com.spartanlabs.bottools.storage.InMemoryStorage
import com.spartanlabs.bottools.storage.JobStateStore
import com.spartanlabs.bottools.storage.PluginKvStore
import com.spartanlabs.testing.support.bottools.annotation.classFileText
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertFalse
import kotlin.test.assertTrue
//endregion

class StoragePortsGateTest {

    @Test
    fun `implementing a port needs the opt-in of the inheritance marker`() {
        listOf(
            AccountLinkStore::class.java,
            GuildSettingStore::class.java,
            JobStateStore::class.java,
            PluginKvStore::class.java,
        ).forEach { port ->
            val text = classFileText(port)

            assertTrue(GATE in text, port.simpleName)
            assertTrue(MARKER in text, port.simpleName)
        }
    }

    @Test
    fun `the supplied store carries no gate`() {
        assertFalse(GATE in classFileText(InMemoryStorage::class.java))
    }

    private companion object {
        const val GATE = "kotlin/SubclassOptInRequired"
        const val MARKER = "com/spartanlabs/bottools/annotation/ExperimentalForInheritanceBotToolsApi"
    }
}
```

**`component/bottools/storage/StorageExceptionTest.kt`** (4 cases). The class holds `cause = IllegalStateException("below")`;
`kinds`, a `List<(Throwable) -> StorageException>` building, each with the given cause,
`NotFound(DataSetName.JobStates, it)`, `Conflict(DataSetName.JobStates, "a reason", it)`, `Busy(5.seconds, it)`,
`SchemaTooNew(found = 7, supported = 5, it)`, `Corrupt("a detail", it)` and `Unexpected(it)`; and
`private class LockedOut : StorageException.Busy(5.seconds)`.

| Case | Asserts |
|---|---|
| `each kind is a stackless BotToolsException that keeps its cause` | each of `kinds` built with `cause` is a `BotToolsException`, its `cause` is the same instance, and its `stackTrace` is empty |
| `a kind carries what it says about the failure` | `NotFound(AccountLinks).dataSet` is `AccountLinks`; `Busy(5.seconds).waited` is `5.seconds`; a `Conflict(AccountLinks, "a reason")` has `dataSet to reason` equal to `AccountLinks to "a reason"`; a `SchemaTooNew(found = 7, supported = 5)` has `found to supported` equal to `7 to 5`; `Corrupt("a detail").detail` is `a detail` |
| `a store's own kind is met as the one it refines` | a `Result<String>` failure of `LockedOut()`, folded with `foldFailure({ "a value" }, …)` whose failure branch gives `busy` for `is StorageException.Busy` and `another kind` otherwise, is `busy` |
| `a blank reason or detail is refused` | for `""` and `" "`: `Conflict(JobStates, text)` and `Corrupt(text)` each throw `IllegalArgumentException` |

**`component/bottools/storage/DataSetNameTest.kt`** (3 cases):

| Case | Asserts |
|---|---|
| `the longest plugin id has a dataset` | with `longest = "a".repeat(64)`, `DataSetName.ofPlugin(PluginId(longest)).value` is `kv.$longest` |
| `the constructor and parse hold one rule` | for `"a"`, `"core.account_links"`, `"kv." + "a".repeat(64)`: `parse(text)` is `Result.success(DataSetName(text))`; for `""`, `"Core"`, `"core..links"`, `" core"`, `"a".repeat(68)`, `"\uD83D"`: `DataSetName(text)` throws `IllegalArgumentException` and `parse(text)` fails with a `ValueFormatException` |
| `a name prints as its text and sorts as it` | `listOf(JobStates, ofPlugin(PluginId("trivia")), AccountLinks).sorted()`, each printed, is `core.account_links`, `core.job_states`, `kv.trivia`; `AccountLinks < GuildSettings` |

**`component/bottools/storage/StoredValuesTest.kt`** (6 cases). It holds `time = Instant.fromEpochMilliseconds(1_000)`,
`at = RecordedTime.At(time)`, a private `link(user: Long = 1, game = "dota2", kind = "steam", account = "account")` that
builds an `AccountLink`, and a private `state(…)` that builds a `JobState` of `JobId("job")` whose defaults are `NotYet`
three times, 0 and `""`. `families` is a `List<List<() -> Any>>`, each list a family of builders:

| Family | Builders, in order |
|---|---|
| `AccountLink` | `link()`, `link(user = 2)`, `link(game = "league")`, `link(kind = "epic")`, `link(account = "other")` |
| `GuildSetting` | `(GuildId(1), SettingKey("a"), "")`, `(GuildId(2), SettingKey("a"), "")`, `(GuildId(1), SettingKey("b"), "")`, `(GuildId(1), SettingKey("a"), "value")` |
| `JobState` | `state()`; `JobState(JobId("other"), NotYet, NotYet, NotYet, 0, "")`; `state(nextDueAt = at)`, `state(lastStartedAt = at)`, `state(lastSucceededAt = at)`, `state(consecutiveFailures = 1)`, `state(cursor = "cursor")` |
| `KvKey` | `(PluginId("a"), Global, "text")`, `(PluginId("b"), Global, "text")`, `(PluginId("a"), User(UserId(1)), "text")`, `(PluginId("a"), Global, "other")` |
| `KvEntry`, each key of `PluginId("a")` and `Global` | (`"text"`, `""`), (`"other"`, `""`), (`"text"`, `"value"`), as (key's text, value) |
| `KvOwner` | `Global`, `Guild(GuildId(1))`, `Guild(GuildId(2))`, `User(UserId(1))`, `User(UserId(2))`, `Member(GuildId(1), UserId(1))`, `Member(GuildId(2), UserId(1))`, `Member(GuildId(1), UserId(2))` |
| `RecordedTime` | `NotYet`, `at`, `At(Instant.fromEpochMilliseconds(1_001))` |

| Case | Asserts |
|---|---|
| `two values are equal, with one hash, when every property is` | in every family, each builder's two results are equal and have one `hashCode`, and are unequal to the result of every other builder of the family |
| `a text that no store may hold is refused by the value that would carry it` | for `"\u0000"` and `"\uD83D"`, each of these throws `IllegalArgumentException`: `link(account = text)`; `GuildSetting(GuildId(1), SettingKey("a"), text)`; `state(cursor = text)`; `KvKey(PluginId("a"), Global, text)`; `KvEntry(KvKey(PluginId("a"), Global, "text"), text)` |
| `an account and a key's text have 1 to 256 characters` | `""` and `"a".repeat(257)` are refused as an account and as a key's text with `IllegalArgumentException`; `"a".repeat(256)` is held by both, at length 256 |
| `a job's failures are never fewer than none` | `state(consecutiveFailures = -1)` throws `IllegalArgumentException` |
| `a recorded time holds whole milliseconds` | `At(time + 999_999.nanoseconds).time` is `time`; `At(time + 1.nanoseconds)` equals `at` |
| `a time beyond what a Long of milliseconds holds is kept as the nearest one it does` | the `time` of `At(Instant.fromEpochSeconds(Long.MAX_VALUE))` is `Long.MAX_VALUE` milliseconds from the epoch, and that of `At(Instant.fromEpochSeconds(Long.MIN_VALUE))` is `Long.MIN_VALUE` |

### 8.4 Deterministic set

**`deterministic/bottools/storage/StoredTextDeterministicTest.kt`** (2 cases). It holds `pair = "\uD83D\uDE00"`, two UTF-16
units and one character; `broken`, the texts `"\u0000"`, `"a\u0000b"`, `"\uD83D"`, `"\uDE00"`, `"a\uD83D"`, `"\uDE00a"`,
`"\uDE00\uD83D"` and `"\uD83D$pair"`; and `storable`, the texts `""`, `" "`, `"a"`, `"\u0001"`, `"\u007F"`, `"\uD7FF"`,
`"\uE000"`, `"\uFFFF"`, `pair` and `"\uDBFF\uDFFF"`.

| Case | Asserts |
|---|---|
| `a text without U+0000 and without an unpaired surrogate is storable` | `StoredText.requireStorable(it, "It")` accepts each of `storable`; for each of `broken` it throws `IllegalArgumentException` with the message `It must not hold U+0000 or an unpaired surrogate` |
| `a key is storable and has 1 to 256 characters, however many UTF-16 units they take` | `requireKey(it, "It")` accepts `"a"`, `" "`, `"a".repeat(256)`, `pair.repeat(256)`; it refuses `""`, `"a".repeat(257)`, `pair.repeat(257)` and `pair.repeat(256) + "a"` with the message `It must be 1 to 256 characters long`; it refuses each of `broken` |

**`deterministic/bottools/storage/StorageNamesDeterministicTest.kt`** (3 cases). It holds `phrase`, the text
`one or more dot-separated segments of lowercase letters and digits, each starting with a letter, with single underscores
allowed inside a segment, at most 67 characters in all`, on one line in the value.

| Case | Asserts |
|---|---|
| `the dataset names` | `AccountLinks`, `GuildSettings` and `JobStates` have the values `core.account_links`, `core.guild_settings`, `core.job_states`; `ofPlugin(PluginId("trivia")).value` is `kv.trivia` |
| `the phrase of a refused name` | `DataSetName("A")` throws with the message `The name is not valid: expected $phrase`; the failure of `parse("A")` has the message `The text is not valid: expected $phrase` |
| `the message of each failure kind` | `NotFound(AccountLinks)`: `Nothing is stored under this key in core.account_links`. `Conflict(AccountLinks, "a reason")`: `The call conflicts with core.account_links: a reason`. `Busy(5.seconds)`: `The store was still busy after 5s`. `SchemaTooNew(found = 7, supported = 5)`: `The stored data has version 7 and this release reads up to 5`. `Corrupt("a detail")`: `The stored data cannot be read: a detail`. `Unexpected(IllegalStateException("below"))`: `The store failed unexpectedly` |

### 8.5 Gating set

**`gating/bottools/storage/InMemoryStorageGatingTest.kt`** (4 cases). The class holds one `storage = InMemoryStorage()`.

| Case | Asserts |
|---|---|
| `an account link is stored, read and removed` | with `link = AccountLink(UserId(1), GameId("dota2"), AccountKind("steam"), "account")`: link it; `read(link.user, link.game)` is `Result.success(link)`; `unlink` is `Result.success(true)`; `read` then fails with `NotFound` |
| `a guild setting is stored, read and cleared` | set `"value"` under `GuildId(1)` and `SettingKey("tracker.channel")`; `read` is `Result.success("value")`; `clear` is `Result.success(true)`; `read` then fails with `NotFound` |
| `a job's runs are recorded, read and cleared` | with `job = JobId("poll")` and `now = Instant.fromEpochMilliseconds(0)`: `recordStart(job, now)`, `recordSuccess(job, now, now, "cursor")`; `recordFailure(job, now)` returns a count of 1; `read(job)` has the cursor `cursor`; `clear(job)` is `Result.success(true)` |
| `a plugin's entry is stored, updated, listed and removed` | with `key = KvKey(PluginId("trivia"), KvOwner.Guild(GuildId(1)), "score")`: put `"1"`; `update(key) { it + "2" }` is `Result.success("12")`; `entriesOfPlugin(key.plugin, limit = 1)` is `Result.success(listOf(KvEntry(key, "12")))`; `remove` is `Result.success(true)`; `read` then fails with `NotFound` |

### 8.6 Nonfunctional set

**`nonfunctional/bottools/storage/InMemoryStorageNonFunctionalTest.kt`** (2 cases): calls from eight threads lose nothing and
tear no page, and a page costs the same however many entries come after it. It imports `GuildId`, `JobId`, `PluginId`,
`InMemoryStorage`, `KvKey`, `KvOwner`, `MAX_PAGE_LIMIT`, `java.util.concurrent.Callable` and `Executors`,
`kotlin.time.Instant`, `kotlinx.coroutines.runBlocking`, and `kotlin.test.Test`, `assertEquals` and `assertTrue`.

```kotlin
class InMemoryStorageNonFunctionalTest {

    @Test
    fun `calls from many threads lose nothing and tear no page`() {
        val storage = InMemoryStorage()
        val pool = Executors.newFixedThreadPool(THREADS)

        try {
            val work = List(THREADS) { thread -> Callable { runBlocking { storage.useFrom(thread) } } }

            pool.invokeAll(work).forEach { it.get() }
        } finally {
            pool.shutdownNow()
        }

        runBlocking {
            assertEquals(THREADS * CALLS, storage.read(JOB).getOrThrow().consecutiveFailures)
            assertEquals(THREADS * CALLS / 2, storage.entriesOfPlugin(PLUGIN, limit = MAX_PAGE_LIMIT).getOrThrow().size)
        }
    }

    @Test
    fun `a page costs the same however many entries come after it`() {
        val pages = listOf<suspend (InMemoryStorage) -> Int>(
            { it.entriesOfPlugin(PLUGIN, limit = PAGE).getOrThrow().size },
            // One more than the guild holds, so that the scan has to notice where the guild ends.
            { it.entriesOfGuild(PLUGIN, GUILD, limit = PAGE + 1).getOrThrow().size },
        )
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

            assertTrue(ofLarge <= MAX_RATIO * ofSmall, "$ofSmall ns before few entries, $ofLarge ns before many")
        }
    }

    // One thread's share: a job's failure, an entry that stays and one that goes, and a page read between them.
    private suspend fun InMemoryStorage.useFrom(thread: Int) {
        repeat(CALLS) { call ->
            val key = key(GUILD, "$thread.$call")

            assertTrue(recordFailure(JOB, DUE).isSuccess)
            put(key, "value").getOrThrow()
            val page = entriesOfPlugin(PLUGIN, limit = PAGE).getOrThrow().map { it.key.text }
            assertEquals(page.distinct().sorted(), page)
            if (call % 2 == 0) assertEquals(Result.success(true), remove(key))
        }
    }

    // A store with one page of [GUILD]'s entries before [after] entries of another guild.
    private fun storageOf(after: Int): InMemoryStorage = InMemoryStorage().also { storage ->
        runBlocking {
            repeat(PAGE) { storage.put(key(GUILD, "text $it"), "value").getOrThrow() }
            repeat(after) { storage.put(key(NEXT_GUILD, "text $it"), "value").getOrThrow() }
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
        val DUE = Instant.fromEpochMilliseconds(0)

        const val THREADS = 8
        const val CALLS = 200

        const val PAGE = 100
        const val BATCH = 200
        const val WARM_UP = 10
        const val MEASURED = 20

        // Far above what noise makes of two equal costs, and far below what a walk over every entry after it costs.
        const val MAX_RATIO = 10

        fun key(guild: GuildId, text: String): KvKey = KvKey(PLUGIN, KvOwner.Guild(guild), text)
    }
}
```

**`nonfunctional/bottools/storage/StoredValuesNonFunctionalTest.kt`** (2 cases). It holds `plugin = PluginId("trivia")` and
`private const val SECRET = "sentinel-Zx9"`.

| Case | Asserts |
|---|---|
| `no value prints a stored text` | the `toString` of each of these does not hold `SECRET`: `AccountLink(UserId(1), GameId("dota2"), AccountKind("steam"), SECRET)`; `GuildSetting(GuildId(1), SettingKey("a"), SECRET)`; `JobState(JobId("a"), NotYet, NotYet, NotYet, 0, SECRET)`; `KvKey(plugin, Global, SECRET)`; `KvEntry(KvKey(plugin, Global, SECRET), SECRET)` |
| `no refusal and no miss holds the text it is about` | with `broken = "$SECRET\u0000"` and `tooLong = SECRET.repeat(100)`, each of these throws an `IllegalArgumentException` whose `toString` does not hold `SECRET`: an `AccountLink` as above with `broken`, and with `tooLong`; a `GuildSetting` with `broken`; a `JobState` with `broken`; `KvKey(plugin, Global, broken)` and `(…, tooLong)`; `KvEntry(KvKey(plugin, Global, "a"), broken)`. The failure of `InMemoryStorage().read(KvKey(plugin, Global, SECRET))` does not hold it either |

### 8.7 Sets this change does not use

Integration, end-to-end and user acceptance: no file, process or network is involved and no application journey changes. The
SQLite storage runs the suite in its integration set.

The change adds 146 test cases in all: the 59 of the suite run twice (118), and 28 others (component: 2, 4, 3 and 6;
deterministic: 2 and 3; gating: 4; nonfunctional: 2 and 2).

### 8.8 What to run (R-1025)

Only what exercises the change.

| Run | Why |
|---|---|
| `./gradlew :bottools-core:check` | the new tests, the five changed ones, `apiCheck`, the detekt tasks with `detektTestFixtures`, Dokka and the checks of what is published, `verifyNoPublishedTestFixtures` among them |
| `./gradlew :bottools-core:gatingTest :bottools-core:componentTest :bottools-core:deterministicTest :bottools-core:nonfunctionalTest` | each new class has a result file under its set's `bottools-core/build/test-results/<task>/`, which catches a class in the wrong package |
| `./gradlew :bottools-core:generatePomFileForMavenPublication :bottools-core:generateMetadataFileForMavenPublication` | the files under `bottools-core/build/publications/maven/` hold none of `junit`, `kotlin-test`, `coroutines-test`, `test-fixtures` |
| `./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate` | the new sources and the `storage` package page fold into the umbrella's jars and the root's API reference |

**Not run, and why.** The tests of build-logic: no build-logic file changes, and they build samples of their own. The tests
of the other modules: their sources are unchanged, and the dump shows that core only gains declarations.

**Not automated.** That another module's implementation without the opt-in fails to compile; the gate test reads the class
bytes instead. That a store outside this module passes the suite. That a store reports a broken stored row as `Corrupt`
([§5.10](#510-the-contract-suite)). How the API pages and the README read.

---

## 9. Risks and edge cases

- **A text codec accepts texts a store refuses.** `TextCodecs.text` takes U+0000 and an unpaired surrogate, so a typed write
  of one throws `IllegalArgumentException` until the typed settings
  ([#70](https://github.com/SpartanLaboratories/KotlinBottools/issues/70)) say how it is reported.
- **An ignored `Result`.** The compiler does not flag it, so a failed write can pass unnoticed. The KDoc says what each
  result holds.
- **A slow or re-entrant transform** holds every other call, and a call from inside it is not detected
  ([§5.7](#57-update)).
- **A transform's exception across a change of dispatcher.** With the coroutine library's
  [stack-trace recovery](https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/docs/topics/debugging.md#stacktrace-recovery)
  on, as it is in a JVM that runs with assertions, `withContext` can hand its caller a copy of an exception, of the same
  class and with the original as its cause. The contract therefore promises the exception and not the instance, and the suite
  compares the class.
- **Names are fixed for good.** The JVM names of the operations embed the id types' package and names, and later releases
  read the dataset names.
- **The key bound** can be raised and never lowered.
- **The gate** can be removed with nothing in the compiler or the dump noticing; the gate test holds it.
- **The cost case compares times.** It takes the smallest of many rounds against a bound of 10
  ([§3](#3-assumptions)).
- **Emptied groups** keep their empty maps ([§5.8](#58-the-in-memory-store)).
- **Times far outside the range** of a `Long` of milliseconds stop at its bounds.
- **A page is one step, a scan is not a snapshot.** Entries written between two pages may or may not be met, by their
  position.
- **The compiler is a release candidate,** and the gate test rests on how it writes the annotation.
- **Every call waits for one lock.** The store is for tests and for a small bot; a durable store is the other choice.
- **Compatibility.** Only additions; nothing is published; no other repository is affected.

---

## 10. Version control

- **Branch:** `feat/issue-69-keyed-stores`, cut from `main`. No commit sequence is proposed here.
- **Changes that land together as one coherent unit:** `feat(core): add the keyed stores and the in-memory storage`, with
  stages s1 to s5: the sixteen main files, the build file and the dump, the fixtures, the tests and the three repository
  documents. This plan, `consequences.md` and the dated note of [§6.10](#610-the-dated-note-in-the-phase-design) ride with
  it.
- **Not carried into this unit of change:** the generated board files the working tree holds, which are never edited by hand:
  `docs/plans/board.js`, `docs/plans/board.json` and `docs/plans/index.html`; and the `dashboard.html`, `plan.js` and
  `plan.json` of `docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/`, of its `68-logging-events/` folder and of
  this unit's folder, `69-storage-keyed-stores/`.

---

## 11. Interfaces with sibling units

**Consumed.**

- **[#64](https://github.com/SpartanLaboratories/KotlinBottools/issues/64) `failure-foundations`** (landed):
  `BotToolsException protected constructor(message: String?, cause: Throwable? = null)`;
  `ExperimentalForInheritanceBotToolsApi`; `foldFailure`, in one test.
- **[#65](https://github.com/SpartanLaboratories/KotlinBottools/issues/65) `test-fixtures-packaging`** (landed): the skip,
  the check `verifyNoPublishedTestFixtures`, the exemptions of `config/detekt/detekt.yml` and `detektTestFixtures`. Nothing
  of them changes.
- **[#66](https://github.com/SpartanLaboratories/KotlinBottools/issues/66) `ids-and-names`** (landed): `UserId`, `GuildId`,
  `GameId`, `AccountKind`, `PluginId`, `JobId`, `SettingKey`; `NameSyntax.requireValid(text, maxLength)` and
  `NameSyntax.parse(text, maxLength, make): Result<T>`.
- **[#67](https://github.com/SpartanLaboratories/KotlinBottools/issues/67) `text-codecs`** and
  **[#68](https://github.com/SpartanLaboratories/KotlinBottools/issues/68) `logging-events`** (landed): nothing.

**Provided,** in `com.spartanlabs.bottools.storage`. The four interfaces are gated; `equals`, `hashCode` and `toString` are
left out.

```kotlin
public value class DataSetName(public val value: String) : Comparable<DataSetName> {
    public companion object {
        public val AccountLinks: DataSetName
        public val GuildSettings: DataSetName
        public val JobStates: DataSetName
        public fun ofPlugin(plugin: PluginId): DataSetName
        public fun parse(text: String): Result<DataSetName>
    }
}

public abstract class StorageException internal constructor(message: String, cause: Throwable?) : BotToolsException {
    public open class NotFound(public val dataSet: DataSetName, cause: Throwable? = null) : StorageException
    public open class Conflict(
        public val dataSet: DataSetName, public val reason: String, cause: Throwable? = null,
    ) : StorageException
    public open class Busy(public val waited: Duration, cause: Throwable? = null) : StorageException
    public open class SchemaTooNew(
        public val found: Int, public val supported: Int, cause: Throwable? = null,
    ) : StorageException
    public open class Corrupt(public val detail: String, cause: Throwable? = null) : StorageException
    public open class Unexpected(cause: Throwable) : StorageException
}

public sealed interface RecordedTime {
    public data object NotYet : RecordedTime
    public class At(time: Instant) : RecordedTime { public val time: Instant }
}

public class AccountLink(user: UserId, game: GameId, kind: AccountKind, account: String)   // each a val
public class GuildSetting(guild: GuildId, key: SettingKey, value: String)                 // each a val
public class JobState(                                                                    // each a val
    job: JobId, nextDueAt: RecordedTime, lastStartedAt: RecordedTime, lastSucceededAt: RecordedTime,
    consecutiveFailures: Int, cursor: String,
)

public sealed interface KvOwner {
    public data object Global : KvOwner
    public class Guild(public val guild: GuildId) : KvOwner
    public class User(public val user: UserId) : KvOwner
    public class Member(public val guild: GuildId, public val user: UserId) : KvOwner
}
public class KvKey(plugin: PluginId, owner: KvOwner, text: String)                        // each a val
public class KvEntry(key: KvKey, value: String)                                           // each a val

public const val MAX_PAGE_LIMIT: Int = 1000

public interface AccountLinkStore {
    public suspend fun link(link: AccountLink): Result<Unit>
    public suspend fun unlink(user: UserId, game: GameId): Result<Boolean>
    public suspend fun read(user: UserId, game: GameId): Result<AccountLink>
    public suspend fun linksOf(user: UserId): Result<List<AccountLink>>
    public suspend fun linksFor(users: Set<UserId>, game: GameId): Result<List<AccountLink>>
}

public interface GuildSettingStore {
    public suspend fun read(guild: GuildId, key: SettingKey): Result<String>
    public suspend fun set(guild: GuildId, key: SettingKey, value: String): Result<Unit>
    public suspend fun clear(guild: GuildId, key: SettingKey): Result<Boolean>
    public suspend fun settingsOf(guild: GuildId): Result<List<GuildSetting>>
}

public interface JobStateStore {
    public suspend fun read(job: JobId): Result<JobState>
    public suspend fun recordStart(job: JobId, now: Instant): Result<Unit>
    public suspend fun recordSuccess(job: JobId, now: Instant, nextDueAt: Instant, cursor: String): Result<Unit>
    public suspend fun recordFailure(job: JobId, nextDueAt: Instant): Result<JobState>
    public suspend fun clear(job: JobId): Result<Boolean>
}

public interface PluginKvStore {
    public suspend fun read(key: KvKey): Result<String>
    public suspend fun put(key: KvKey, value: String): Result<Unit>
    public suspend fun remove(key: KvKey): Result<Boolean>
    public suspend fun update(key: KvKey, transform: (String?) -> String): Result<String>
    public suspend fun entriesOfPlugin(plugin: PluginId, after: KvKey? = null, limit: Int): Result<List<KvEntry>>
    public suspend fun entriesOfGuild(
        plugin: PluginId, guild: GuildId, after: KvKey? = null, limit: Int,
    ): Result<List<KvEntry>>
}

public class InMemoryStorage : AccountLinkStore, GuildSettingStore, JobStateStore, PluginKvStore
```

What each unit takes and must honour:

- **[#70](https://github.com/SpartanLaboratories/KotlinBottools/issues/70) `typed-settings`:**
  - its functions are extensions on `GuildSettingStore`;
  - a miss with no default is the store's own `NotFound(DataSetName.GuildSettings)`;
  - stored text that does not decode is `Corrupt(detail, cause)`, with the codec's `ValueFormatException` as the cause and a
    `detail` that never holds the text;
  - `set` throws `IllegalArgumentException` for a text that holds U+0000 or an unpaired surrogate, which `TextCodecs.text`
    accepts, so that unit decides how `writeParsed` reports such an input;
  - its tests run on `InMemoryStorage`.
- **[#71](https://github.com/SpartanLaboratories/KotlinBottools/issues/71) `storage-subscriptions-and-erasure`:**
  - `unsubscribe` returns `Result<Boolean>`, like every removal;
  - a time that may not have happened is a `RecordedTime`;
  - pages use `MAX_PAGE_LIMIT`, `requirePageLimit` and an exclusive `after` checked the same way;
  - the target and the cursor follow the text rule, the target with a length of its own;
  - `DataSetName` gains the constant for `core.subscriptions`;
  - `InMemoryStorage` gains the two interfaces under the same lock, its groups per user, guild and plugin being what an
    erasure removes;
  - `SuspendingStorage`, the suite, its support and the gate test's list of interfaces are extended in place;
  - an erasure report does not hold job states.
- **[#6](https://github.com/SpartanLaboratories/KotlinBottools/issues/6), the SQLite storage:**
  - runs the four classes of the suite in its integration set through
    `testImplementation(testFixtures(project(":bottools-core")))`, each subclass closing its store;
  - checks `limit` and `after` itself, because core's helpers are internal, and a raw text by building the value that carries
    it;
  - stores an absent owner id as `0`;
  - builds every stored name through `parse`, reports a row that a name, an id or a value type refuses as `Corrupt`, and
    tests that itself, because the suite cannot make such a row ([§5.10](#510-the-contract-suite));
  - lets a `CancellationException` through and never turns it into a failure;
  - lets what `update`'s transform throws reach the caller as a throw ([§9](#9-risks-and-edge-cases));
  - raises one of the six kinds or a subclass, and tests the kinds it raises.
- **[#7](https://github.com/SpartanLaboratories/KotlinBottools/issues/7), the bot runtime:** computes the next due time after
  a failure and passes it to `recordFailure`, whose returned count decides how it logs the failure.
- **[#5](https://github.com/SpartanLaboratories/KotlinBottools/issues/5), the command model:** `GuildSettingStore`,
  `PluginKvStore`, and `InMemoryStorage` for its tests.
- **[#72](https://github.com/SpartanLaboratories/KotlinBottools/issues/72) `configuration`:** nothing.
- **The ABI dump:** this unit regenerates it on top of #67's; #70, #71 and #72 regenerate it after this one.

---

## 12. Sequencing and follow-ups

The stages run in the order of [§5.11](#511-stages). [`consequences.md`](consequences.md) and the as-built record are written
with the work.

Left for later, beside what [§4](#4-non-goals) names with its owner:

- The stores graduate from the gate to `@SupportedExtension` once the SQLite storage and an application have built against
  them, recorded in the changelog.
- Marking the operations so that a consumer's compiler warns about an ignored `Result` (`@MustUseReturnValues`) is a choice
  for the whole library.
- The move to Kotlin 2.5.0, due before the first release
  ([the build skeleton's follow-ups](../../3-phase-1-build-skeleton/consequences.md#6-follow-ups)), runs the gate test again.

---

## 13. Considerations

None.
