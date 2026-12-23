# The named logging events: as built

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#68](https://github.com/SpartanLaboratories/KotlinBottools/issues/68),
  *"Phase 2 · 5 — Named logging events and their emitter"*, a sub-issue of
  [#4](https://github.com/SpartanLaboratories/KotlinBottools/issues/4).
- **Plan:** [`plan.md`](plan.md). **Parent design:** unit `logging-events` of [`../architecture.md`](../architecture.md)
  ([§13.1](../architecture.md#131-the-units), row 5), with the system it implements in
  [§7.10](../architecture.md#710-logging-events).
- **Consequences:** [`consequences.md`](consequences.md) holds what the change leaves behind: the known gaps, the outcome of
  the assumptions, and the follow-ups.
- **Research:** [`research/README.md`](research/README.md), the evidence for the field keys and the treatment of texts.
- **What this document is:** what the change built and what it measured on its branch, `feat/issue-68-logging-events`, before
  the landing. Each part names the plan sections it is built to.

---

## 1. What was built

Everything is at version `1.0.0-SNAPSHOT`. Nothing is published.

- **The build** ([plan §6.1](plan.md#61-the-build)). The version catalog pins kotlin-logging 8.0.7 and slf4j 2.0.19, and
  `bottools-core` declares `kotlin-logging-jvm` and `slf4j-api` as `implementation`. `bottools.kotlin-library` declares logback
  as `testImplementation`.
- **`EventName` and `EventCatalogue`** ([plan §6.2](plan.md#62-eventnamekt), [§6.3](plan.md#63-eventcataloguekt)): the name of
  an event, in the names' grammar, with `EventName.KEY` and `EventName.parse`; and the abstract class a module extends once to
  list its names.
- **`logText`** ([plan §6.4](plan.md#64-logtextkt)), internal: the treatment that keeps a text to one safe line and cuts it at a
  limit.
- **`EventFields`** ([plan §6.5](plan.md#65-eventfieldskt)): the typed fields of one event, under the key rule of
  [plan §5.3](plan.md#53-fields-and-keys).
- **`EventLog`** ([plan §6.6](plan.md#66-eventlogkt)): the emitter, with `debug`, `info`, `warn` and `error`.
- **The tests** ([plan §8](plan.md#8-the-tests)): nine new classes, listed in [§3.2](#32-the-new-test-classes), and the helper
  `captureEvents` with `ILoggingEvent.fields`. `NameKind.ALL` has a seventh row, for `EventName`, so the names' tests of four
  sets cover it. Two build tests changed: the one on the pinned versions and the one on logback's place.
- **The documents** ([plan §6.7](plan.md#67-readme-changelog-and-contributing)): the README's list and its new section
  "Logging", the changelog's entry, and the contributing guide's module row and rule on events.
- **The commit** ([plan §10](plan.md#10-version-control)): `feat(core): add named logging events`, with the plan and
  `consequences.md`. The comments of the five main files, of six test classes in `bottools-core` and of the two build tests,
  and one sentence of the changelog, were last edited after it and are not in it. Those edits change no signature, no
  behaviour and no assertion.

The code of the five main files is the plan's listings, unchanged. Their comments say more than the plan's text
([Deviations](#the-documentation-comments-and-the-changelog-say-more-than-the-plans-text)).

---

## 2. Acceptance

| Acceptance criterion ([plan §1](plan.md#1-requirements)) | Result |
|---|---|
| The four types behave as plan §5 states, and each behaviour has a test in plan §8 | Met: every case plan §8 lists is written and passes, with nine more ([Deviations](#deviations)) |
| `./gradlew :bottools-core:check` passes, with the ABI dump unchanged and `verifyNoLoggingBackend` among its checks | Met: `apiCheck` passes on the unchanged `bottools-core.api`, 261 lines |
| The two changed build tests pass | Met. On the build without the change, the case on the pinned versions and the case on logback's place fail, and no other case of the two classes |
| The test sources of the other modules compile | Met, for `bottools-data-sqlite` and `bottools-stats`, the two that have test sources |
| `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` carry the text of plan §6.7 | Met, with one sentence of the changelog's entry in other words ([Deviations](#the-documentation-comments-and-the-changelog-say-more-than-the-plans-text)) |

---

## 3. Measurements

### 3.1 The verification runs

The commands of [plan §8.8](plan.md#88-what-to-run-r-1025), run on the branch. Every one passed.

| Command | Result |
|---|---|
| `./gradlew :bottools-core:check` | the `test` task ran 311 tests in 62 classes, with no failure and no skip; `apiCheck`, the three detekt tasks, Dokka and the checks of what is published pass |
| the five set tasks of `bottools-core` | gating 16 tests, component 202, deterministic 65, integration 15, nonfunctional 13; each new class has its result file under its own set |
| `RootScriptsAgreementGatingTest` in `build-logic` | 17 tests pass |
| `KotlinLibraryConventionIntegrationTest` in `build-logic` | 9 tests pass |
| `./gradlew :bottools-data-sqlite:compileTestKotlin :bottools-stats:compileTestKotlin` | passes |
| `./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate` | passes; the umbrella's sources jar holds the five files of `logging`, and the root API reference has the package's page with one page for each of the four types |

The set tasks, the two build tests, the two compilations and the umbrella's jar checks ran on comments older than the final
ones, and the `test` task on older comments in two of the test classes ([§1](#1-what-was-built)). The detekt tasks, Dokka and
the root API reference ran on the final sources.

### 3.2 The new test classes

| Set | Classes, with their number of tests |
|---|---|
| gating | `EventLogGatingTest` (4) |
| component | `EventCatalogueTest` (4), `EventFieldsTest` (6), `EventLogTest` (15), `LoggingSurfaceTest` (4) |
| deterministic | `LogTextDeterministicTest` (5), `EventFieldKeysDeterministicTest` (3) |
| integration | `EventLogOutputIntegrationTest` (4) |
| nonfunctional | `EventLogNonFunctionalTest` (4) |

### 3.3 What the heavier cases cost

Times from the module's `check` and from the set's own task:

| Case | `check` | Set task |
|---|---|---|
| 200,000 generated texts keep the invariants (deterministic) | 0.5 s | 0.6 s |
| 40,000 events from eight threads (nonfunctional) | 0.2 s | 0.3 s |
| a text of a million code points against one of 513 (nonfunctional) | 6.3 s | 5.0 s |

The last case asserts that the long text's smallest time is at most 20 times the short one's. A passing run prints neither time
nor their ratio.

**That case ended once in an error of the JDK.** In one run of the `test` task it ended in `java.lang.InternalError: Storage is
not completely initialized, 0 bytes left`, thrown inside the JDK's own string concatenation, which `logText` calls to add the
mark to a text it cuts. It is not the case's assertion on time. On the same code the case passed in 31 runs of its class and in
at least five of the whole `test` task. By the JDK's source, `0 bytes left` means that the text was written whole and that only
the JDK's own record of its encoding was wrong. The cause is not established.

### 3.4 What was tried by hand

No test keeps these ([plan §8.8](plan.md#88-what-to-run-r-1025)). Each was tried once on the classes as built:

- A module that compiles against `bottools-core` and the standard library alone declares a catalogue and an extension of
  `EventFields`, and logs an event. With the logging libraries added at run time, logback's default layout prints the event's
  name and fields, and the logger has the name of that module's file.
- The README's Kotlin example and the samples in the KDoc of `EventLog`, `EventCatalogue` and `EventFields` compile on the same
  classpath. The generated pages of the three types hold their samples as Kotlin code blocks.
- `duration` records a negated `Duration.INFINITE` as `Long.MIN_VALUE`.

---

## Deviations

The code of the main files, the build, the README and the contributing guide are as the plan states them. The tests hold more
than [plan §8](plan.md#8-the-tests) lists, and the documentation comments and the changelog say more than the plan's text.

### The gating set has three more cases

- **Departs from:** [plan §8.4](plan.md#84-gating-set), which gives `EventLogGatingTest` one smoke case.
- **As built:** three more smoke cases:
  - `each function logs at its own level and a level that is off logs nothing` captures from INFO up: `info`, `warn` and `error`
    each log at their level, and `debug` logs nothing and does not run its block;
  - `typed fields are recorded and a clashing key is left out and reported` asserts an id, a flag and a duration in whole
    milliseconds under a key that ends in `_ms`, and the one report on the field left out;
  - `an event is logged with its text made safe although a key is wrong and the block throws` asserts the treated text, the event
    logged with it, and the two reports in their order.
- **Reasoning:** the gating set runs before every push. With the plan's case alone, a break in the levels, in the typed fields and
  the key rule, in the treatment of a text or in the promise that an exception never reaches the caller would pass it.
- **What that part of the plan was based on:** nothing outside the plan. The behaviours the cases show are the phase design's
  ([§7.10](../architecture.md#710-logging-events)).

### The emitter's component test has four more cases and a harder failing backend

- **Departs from:** [plan §8.2](plan.md#82-component-set), `EventLogTest`.
- **As built:**
  - `each function hands on its own message, cause and field` calls `debug`, `info`, `warn` and `error`, each with a message, a
    cause and a field of its own;
  - `a wrong key is reported before the block that then throws` asserts the event, then the report on the field, then the report
    on the block;
  - `a message longer than a text field's limit is logged whole` logs a message of 513 characters;
  - `a backend that fails at the level check alone is reported with its exception` has a filter that throws on the first
    question only, and expects the one line "could not be logged" with that exception, the same instance, as its cause;
  - the block of `an appender that fails is reported and the call returns` also adds a wrong key and throws, and the case still
    expects the one line "could not be logged".
- **Reasoning:** the plan's cases pass a cause and fields through `info`, and never a cause through the other three functions, so
  one that dropped its cause would pass. [Plan §5.2](plan.md#52-how-an-event-is-logged) sets the order of the reports and says
  that a failing backend's one line stands in place of them; each of the plan's cases has one failure at a time. The
  same section says that a message is never cut, which no case of the plan shows, and that a failing level check is reported,
  which the plan's case cannot show because its filter fails the report too.
- **What that part of the plan was based on:** the phase design's failure model for the events
  ([§7.10](../architecture.md#710-logging-events)), and the phase's findings on capturing a record
  ([`logging-events.md` F6](../research/logging-events.md#f6-asserting-an-emitted-event)).

### The treatment of a text is tested on every character it replaces

- **Departs from:** [plan §8.3](plan.md#83-deterministic-set), `LogTextDeterministicTest`.
- **As built:** `every replaced character gives its own escape` gives `logText` each of the 2,124 characters of
  [plan §5.4](plan.md#54-the-treatment-of-a-text), alone and inside a text, and compares it with its escape. The characters are
  written out in the test. `the neighbours of the replaced separators, reordering characters and surrogates stay` holds
  U+2027, U+202F, U+2065, U+206A, U+D7FF and U+E000.
- **Reasoning:** the worked examples and the generated texts hold only some characters of each range, so U+202A to U+202D,
  U+2067 and U+2068 were in none of them, and a range one character too wide would pass.
- **What that part of the plan was based on:** the findings' [replaced characters](research/text-values.md#the-replaced-characters)
  and their [worked examples](research/text-values.md#worked-examples).

### The documentation comments and the changelog say more than the plan's text

- **Departs from:**
  - [plan §7](plan.md#7-documentation-impact), what each KDoc states;
  - [plan §6.7](plan.md#67-readme-changelog-and-contributing), the changelog's entry;
  - [plan §1](plan.md#1-requirements), goals 3 and 5, and [§5.3](plan.md#53-fields-and-keys), the value of an infinite
    duration;
  - the line comments of the listings in [plan §6.3](plan.md#63-eventcataloguekt) to [§6.6](plan.md#66-eventlogkt).
- **As built:**
  - Four statements differ from the plan's:
    - An `Exception` never reaches the caller, and an `Error` does. The KDoc of `EventLog` says both, and the KDoc of its four
      functions the first. The changelog says "An exception while an event is logged is reported at WARN and never reaches the
      caller", where the plan has "Logging an event never fails the caller".
    - `Duration.INFINITE` is recorded as `Long.MAX_VALUE`, and its negation as `Long.MIN_VALUE`. The plan names only the first.
    - Of the characters that reorder a line, the KDoc of `logText` and `text` names the ones replaced: the bidirectional
      embeddings, overrides and isolates. The plan's goal is that a text cannot reorder the rest of its line, and the
      direction marks, which stay, still have a weak effect of that kind
      ([`consequences.md` §5](consequences.md#5-known-gaps)).
    - The reason given for the default key `message_id` is the key rule: `message` is taken from the start, so no key can be
      `message` or begin with `message.`. The plan gives the log stores that read a dot as nesting.
  - Three KDocs state more than plan §7 lists:
    - `EventFields` says what a field may hold: the kinds of value its functions take, that a record with a user's or a
      message's id is data about a person, and that no field may carry a secret.
    - `EventLog` says where an event goes: through kotlin-logging and slf4j to the application's backend, which gets it on the
      calling thread.
    - `EventCatalogue` says from which threads its list can be read, for an `object` and for any other subclass.
  - The line comments on the two suppressions and on `failureOf` are in other words than the listings'. `emit`, `put` and
    `replacementOf` have line comments the listings lack, and three regions divide `EventFields`.
- **Reasoning:** the code is the plan's, and the comments state what it does at its edges.
  [Plan §5.2](plan.md#52-how-an-event-is-logged) itself lets an `Error` through, so a promise that an event never fails its
  caller would be wrong. A consumer reads the API reference without the plan, so what a record can say about a person, and
  which thread waits for the backend, stand there.
- **What that part of the plan was based on:**
  - for the failures, the phase design: emission never fails a caller ([§7.10](../architecture.md#710-logging-events)), and
    `suspendCatching` never catches an `Error` ([§7.2](../architecture.md#72-failure-model-and-result-helpers));
  - for the reordering,
    [`text-values.md` F6](research/text-values.md#f6-which-characters-break-a-line-drive-a-terminal-or-reorder-text);
  - for the keys, the [wording](research/field-keys.md#wording-for-the-api-documentation) `field-keys.md` gives for the API
    documentation;
  - for the infinite duration, nothing outside the plan.
