# The named logging events: consequences

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#68](https://github.com/SpartanLaboratories/KotlinBottools/issues/68),
  *"Phase 2 · 5 — Named logging events and their emitter"*, a sub-issue of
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
  - [`research/README.md`](research/README.md): the evidence for the field keys and the treatment of texts;
  - the phase design, [`../architecture.md`](../architecture.md#131-the-units), unit `logging-events` (§13.1, row 5), with the
    system it implements in [§7.10](../architecture.md#710-logging-events);
  - the phase's findings on logging events, [`../research/logging-events.md`](../research/logging-events.md);
  - the phase's [`../consequences.md`](../consequences.md).

---

## 1. Published artifacts

None. Nothing is published and no version moves: the modules stay at `1.0.0-SNAPSHOT`.

- **`bottools-core`'s public API** gains the package `com.spartanlabs.bottools.logging`, all of it Experimental, behind the
  opt-in `@ExperimentalBotToolsApi`:
  - `EventName`, a name in the grammar of the validated names, with `EventName.KEY` (`event.name`) and `EventName.parse`;
  - `EventCatalogue`, the abstract class a module extends with one object that declares its names;
  - `EventLog`, the emitter, with `debug`, `info`, `warn` and `error`;
  - `EventFields`, the typed fields of one event.

  The ABI dump does not change, because the validator leaves out a class that carries the marker.
  [Plan §6.8](plan.md#68-the-abi-dump-and-the-version) says what holds the surface in its place.
- **Its runtime dependencies** gain kotlin-logging 8.0.7 (`io.github.oshai:kotlin-logging-jvm`) and slf4j-api 2.0.19. Both are
  `implementation`, so they reach a consumer's runtime classpath and never its compile classpath. JDA already asks for
  slf4j-api at that version. No logging backend is published, which `verifyNoLoggingBackend` checks.
- **What the artifact asks of a consumer.**
  - A backend made for slf4j 2. Without one the events are discarded and nothing fails.
  - `%kvp` in a pattern of the consumer's own, to see an event's name and fields.
  - One line of kotlin-logging's on standard output at first use, which a system property or an environment variable turns off.
  - The opt-in, to use the package.
- **The other artifacts are unchanged,** except the umbrella's sources and javadoc jars, which gain the `logging` package.
- **Nothing is fixed for good.** The types, the key `event.name` and the default keys can change in a feature release until they
  graduate, each change recorded in the changelog. An operator's queries depend on an event's name and keys from the first
  release that logs it.

---

## 2. Blast radius

### 2.1 This repository

- **`bottools-core`:** five new main files in the new package `logging` ([plan §6](plan.md#6-file-by-file-changes)); the two
  dependencies; tests in the gating, component, deterministic, integration and nonfunctional sets, under
  `com.spartanlabs.testing.<set>.bottools.logging`; the capture helper, in
  `com.spartanlabs.testing.support.bottools.logging` ([plan §8](plan.md#8-the-tests)). The shared table of name types gains a
  row for `EventName`, so the names' own tests cover it. The module's `test` task runs every set, so 200,000 generated texts,
  eight threads of 5,000 events each and a timing comparison run on every `check`
  ([`final-implementation.md` §3.3](final-implementation.md#33-what-the-heavier-cases-cost) has what they cost).
- **The build:** the version catalog gains two versions and two libraries, and `bottools.kotlin-library` declares logback as
  `testImplementation`. Every Kotlin module's test sources can then name logback's and slf4j's types; no runtime classpath and
  no published metadata moves for it ([plan §6.1](plan.md#61-the-build)). Two build tests change with it: the one on the pinned
  versions and the one on logback's place.
- **No other module changes.** The test sources of `bottools-data-sqlite` and `bottools-stats` compile against the changed
  convention and log nothing; `bottools-http` and `bottools-plugins` have no test sources. The root API reference gains the
  `logging` package page.
- **Documentation:** `README.md` (the list of what `bottools-core` holds, and a new section, "Logging"), `CHANGELOG.md`
  (`[Unreleased]`, one bullet under Added) and `CONTRIBUTING.md` (the `bottools-core` row of the module table, and a rule on
  events and plain log lines), as [plan §6.7](plan.md#67-readme-changelog-and-contributing) sets out.

### 2.2 GitHub

- **CI.** The build job's `./gradlew build` runs the new tests and checks the unchanged dump. The build-logic job runs the two
  changed build tests. The Dokka job renders the `logging` package page.
- **The project site.** Its next deployment, on the merge to `main`, carries that page in the aggregated reference.
- Nothing else on GitHub changes: no workflow, label, setting or release.

### 2.3 Documents and boards

- **The phase design's [§13.1](../architecture.md#131-the-units) carries a dated note of 2026-12-23** on which units regenerate
  the ABI dump. It holds for the dump's row in [§9.1](../architecture.md#91-what-the-new-systems-attach-to) too.
- **The phase design's [§7.10](../architecture.md#710-logging-events)** says that emission never fails a caller. That holds for
  an `Exception`; an `Error` reaches the caller ([plan §5.2](plan.md#52-how-an-event-is-logged)).
- **The documents of #66 and #67** count this unit among those that regenerate the dump
  ([#66](../66-ids-and-names/consequences.md#4-sibling-units-and-neighbouring-issues),
  [#67](../67-text-codecs/consequences.md#4-sibling-units-and-neighbouring-issues)). They stay as written, and the dated note
  corrects them.
- **The phase research's sketch of the emitter**
  ([`logging-events.md`](../research/logging-events.md#6-recommendation-for-this-repository)) is an illustration. The plan's
  shape differs from it: `EventName` has the shape of the other names, a block adds the fields where the sketch passes a
  finished set, and a failure's kind goes under `failure.kind` where the sketch has `error.kind`. The research stays as
  written.
- **The state boards** under `docs/dashboards/` are regenerated from the code when the work lands.
- **The work boards** of this issue and of the issues above it (#4, #1) record the change; they are generated.

---

## 3. Adoption

- **In scope, with this change:** nothing. No main source of a built module created a logger before it
  ([plan §2.1](plan.md#21-baseline)).
- **No change:** the unbuilt `legacy/` folder, whose files log through slf4j directly, in places with a member in the text
  (`legacy/src/main/kotlin/bottools/dataprocessing/GuildDataParser.kt:70`,
  `legacy/src/main/kotlin/bottools/commands/Command.kt:289`). They are not edited, and leave with the folder in Phase 17 (#16).
- **Later adopters** are this phase's configuration reader, the later phases
  ([§4](#4-sibling-units-and-neighbouring-issues)), and MagicBot and the plugins, which declare catalogues of their own.

---

## 4. Sibling units and neighbouring issues

What the change provides to other units is built as [plan §11](plan.md#11-interfaces-with-sibling-units) gives it, signature by
signature.

**The units of this phase** that this change meets ([architecture §13.1](../architecture.md#131-the-units)):

- **#64 `failure-foundations`** (landed). `EventName.parse` fails with its `ValueFormatException`, which the names' validator
  builds. Its two source guards hold the new code.
- **#65 `test-fixtures-packaging`** (landed) provides nothing to this change. The capture helper moves to test fixtures under
  its convention later ([§6](#6-follow-ups)).
- **#66 `ids-and-names`** (landed). `EventName` builds on the names' validator at the bound of 64, as
  [its consequences, §4](../66-ids-and-names/consequences.md#4-sibling-units-and-neighbouring-issues) ask. A field writes an id
  as its `toString()` and a name as its text. Nothing in `id` changes.
- **#67 `text-codecs`** (landed), **#69 `storage-keyed-stores`**, **#70 `typed-settings`** and
  **#71 `storage-subscriptions-and-erasure`** take nothing from `logging`, and it takes nothing from them.
- **#72 `configuration`**, which depends on this unit:
  - `CoreEvents` extends `EventCatalogue`, carries `@ExperimentalBotToolsApi` itself, and declares `config.loaded` and
    `config.unknown_key`. The drift test compares its `events` with the operator's table;
  - the reader logs both through an `EventLog`. A field longer than 512 characters, a list of keys for one, sets its own
    `maxLength`;
  - no function takes a `Secret`, but `text` takes any string. The canary test is what shows that a secret's text reaches no
    record: it captures with `captureEvents` and reads each record's `fields`;
  - the README's sentence that the library logs no event of its own goes.
- **The dump.** This unit leaves `bottools-core/api/bottools-core.api` as it is, so it lands in any order with the units that
  regenerate it.

**Neighbouring issues:**

- **The command model (#5)** and **the bot runtime (#7)** are parts of `bottools-core`, so their events join `CoreEvents` with
  the code that logs them; [the phase's consequences, §6](../consequences.md#6-follow-ups) name the runtime's nine. The runtime
  has `plugin` and `job` for its own ids, and `failure.kind` for a failure's kind.
- **The SQLite storage (#6)** and **the WebTools adapter (#9)** are the first modules outside core that may declare a catalogue
  or assert an event ([§6](#6-follow-ups)). Each opts in to the marker, and needs no logging library to log an event.
- **#56** asks that the library log through kotlin-logging in place of slf4j. This unit brings the first code of the new
  modules that logs, and it does so; the old call sites leave with `legacy/` (#16).
- **#58** asks that imports be grouped as the organisation's Commenting page sets out; the new files group theirs that way.
- **WebTools** is unchanged.

---

## 5. Known gaps

- **Any `EventName` can be logged,** one that no catalogue declares included. An operator's table is complete only for the names
  the catalogues hold.
- **Nothing checks that names are unique across catalogues,** while core has the only one planned
  ([plan §4](plan.md#no-check-that-names-are-unique-across-catalogues)).
- **A text field is as clean as its caller keeps it.** The other functions accept no person's name, entity or secret; `text`
  accepts any string.
- **An exception given as the cause prints its own message as it is,** line breaks included. The backend prints it, not the
  emitter ([plan §5.4](plan.md#54-the-treatment-of-a-text)).
- **On a plain text layout a `"` inside a value can look like the start of a further field.** A JSON encoder keeps the value one
  string.
- **A text can still move the punctuation beside it.** The direction marks U+200E, U+200F and U+061C stay in a text. In a
  viewer that applies the Unicode bidirectional algorithm each acts like a letter of its direction, so the punctuation next to
  it can be shown in another place. The record itself does not change. An ordinary letter of that direction does the same, so
  replacing the three marks would protect from nothing more, and would damage ordinary Arabic and Hebrew text
  ([`text-values.md` F6](research/text-values.md#f6-which-characters-break-a-line-drive-a-terminal-or-reorder-text)). Only a
  viewer that isolates each value closes this.
- **A pattern's `%C`, `%M` and `%L` name the emitter,** not the caller. The logger's name is the caller's file.
- **The key rule sees one record.** Two events can give one key two types, and a key can meet a name the backend or its encoder
  writes itself. The KDoc's guidance on keys is all that stands against either.
- **Log stores were read about, not run.** Spring Boot's structured formats, Elasticsearch and OpenSearch are known from their
  source and documentation ([`field-keys.md`](research/field-keys.md)); a store that was not examined may refuse a key.
- **An interrupt inside a block is lost.** The KDoc says that a block never waits. One that does, and is interrupted, has its
  `InterruptedException` reported, and the thread's interrupt status stays cleared.
- **The capture helper changes logback's process-wide state,** so the tests that use it run one after another, as they do now.
- **A value class's check can be bypassed,** for `EventName` as for the other names
  ([#66's known gaps](../66-ids-and-names/consequences.md#5-known-gaps)).
- **The cost case on a text of a million code points ended once in an `InternalError` of the JDK,** whose cause is not
  established ([`final-implementation.md` §3.3](final-implementation.md#33-what-the-heavier-cases-cost)). CI runs the case on
  every change, and it is to be watched there. In an application such an error would reach the caller, as every `Error` does.
- **Some behaviour was tried by hand and has no test**
  ([`final-implementation.md` §3.4](final-implementation.md#34-what-was-tried-by-hand)): a second module that logs with no
  logging library on its compile classpath, the README's Kotlin example, the KDoc's samples, and a negated infinite duration.
  How the API reference and the README read is not tested either.

**The plan's assumptions** ([plan §3](plan.md#3-assumptions)), as the build left them
([`final-implementation.md` §3](final-implementation.md#3-measurements)):

| Assumption | Outcome |
|---|---|
| Spring Boot's structured formats, Elasticsearch and OpenSearch treat keys as their source and documentation say | Open: none of them was run. Logback's default layout, its patterns and its `JsonEncoder` were, in the integration test `EventLogOutputIntegrationTest`, and print a record as [plan §8.5](plan.md#85-integration-set) says. It is settled when a record reaches such a store |
| Kotlin 2.5.0 compiles the lambda of `EventLog {}` so that the logger keeps the file's name, as the 2.5.0-RC compiler does | Held on 2.5.0-RC, the build's Kotlin: in the component test `EventLogTest` the logger has the name of the test's own file. The build has not moved to 2.5.0; the move runs the case again ([§6](#6-follow-ups)) |
| The sets' tasks run test classes one after another, as they do with no JUnit parallel setting in the repository | Held: the repository has no such setting, and the four classes that use the capture helper pass in the `test` task and in their sets' tasks. It holds as long as no parallel test run is turned on |

**The phase design's assumptions** ([architecture §3](../architecture.md#3-assumptions)): one bears on this unit, that
KT-92303's trigger is limited to `suspend inline` functions that return `Result` and that the library publishes none. The
change publishes none: `EventName.parse` returns a `Result` and is neither `suspend` nor `inline`, and no public function of
the package is `inline`. No test calls `parse` from another module, so the build does not exercise the trigger's limit.

---

## 6. Follow-ups

**Left by this change** ([plan §4](plan.md#4-non-goals) and [§12](plan.md#12-sequencing-and-follow-ups)), each open, with its owner:

- **The uniqueness test of event names** comes with the second catalogue, in the unit that adds it: the SQLite storage (#6) or
  the WebTools adapter (#9), whichever first declares names of its own.
- **The event-capture helper** moves from core's test sources to core's test fixtures with the first module outside core that
  asserts an event, #6 or #9. That module is also the first that logs with no logging library on its compile classpath.
- **`CoreEvents` with its two names, the operator's table with its drift test, and the canary test:** #72.

  > **Dated note, 2026-12-25.** Closed by `configuration` (#72)
  > ([its as-built record, §1](../72-configuration/final-implementation.md#1-what-was-built)).
- **The runtime's names** join `CoreEvents` with the code that logs them: #7.
- **The case that asserts the logger's name runs again on Kotlin 2.5.0,** because that name comes from how the compiler compiles
  `EventLog {}`. The move is a follow-up of
  [the build skeleton](../../3-phase-1-build-skeleton/consequences.md#6-follow-ups), due before the first release.
- **The graduation of the events** from Experimental, once a consumer has built against them, recorded in the changelog. It adds
  the package to the ABI dump.
