# The named logging events: EventName, EventCatalogue, EventLog and EventFields

## Association

- **Covers:** [SpartanLaboratories/KotlinBottools#68](https://github.com/SpartanLaboratories/KotlinBottools/issues/68),
  *"Phase 2 · 5 — Named logging events and their emitter"*, a sub-issue of
  [#4](https://github.com/SpartanLaboratories/KotlinBottools/issues/4), *"Phase 2 — Core foundation: ids, failures, settings,
  storage ports and configuration"*.
- **Architecture:** [`../architecture.md`](../architecture.md), unit `logging-events`
  ([§13.1](../architecture.md#131-the-units), row 5), with the system it implements in
  [§7.10](../architecture.md#710-logging-events), the build change in [§7.11](../architecture.md#711-build-changes),
  the package in [§5.1](../architecture.md#51-packages), the edges in [§5.2](../architecture.md#52-dependency-direction),
  the tiers in [§5.3](../architecture.md#53-what-the-unit-exposes-and-at-which-tier) and
  [§10](../architecture.md#10-extension-and-stability), the libraries in
  [§5.4](../architecture.md#54-third-party-libraries), the names' grammar in [§7.3](../architecture.md#73-ids-and-names),
  the seams in [§8](../architecture.md#8-interactions) and the attachment points in
  [§9.1](../architecture.md#91-what-the-new-systems-attach-to).
- **Research:** [`research/README.md`](research/README.md), the evidence for the field keys and the treatment of texts.
- **Consequences:** [`consequences.md`](consequences.md), what the change does to its surroundings and what it leaves behind.
- **Branch:** `feat/issue-68-logging-events`, cut from `main`; this plan is committed on it with the work it describes
  ([§10](#10-version-control)).
- **What this plans:** in `bottools-core`, package `com.spartanlabs.bottools.logging`: the value class `EventName`, the
  abstract class `EventCatalogue`, the emitter `EventLog` and its field set `EventFields`; kotlin-logging and slf4j-api as
  dependencies of `bottools-core`; logback on every module's test compile classpath; the event-capture helper in core's test
  sources; the tests; and the README, CHANGELOG and CONTRIBUTING lines that describe the events.
- **Status:** planning only.
- **Version:** unchanged, `1.0.0-SNAPSHOT`; nothing is published.

---

## 1. Requirements

**Goals.**

1. `bottools-core` exposes, in `com.spartanlabs.bottools.logging`, `EventName`, `EventCatalogue`, `EventLog` and
   `EventFields`. Everything public in the package is Experimental, behind `@ExperimentalBotToolsApi`.
2. An event has a name in the grammar every BotTools name shares. A module lists its names in one catalogue.
3. Logging an event never fails its caller.
4. A field is typed. No function takes `Any`, a `Secret`, a JDA entity or a nullable value.
5. A text from outside cannot start a new line, drive a terminal or reorder the rest of its line.
6. No kotlin-logging or slf4j type crosses the module boundary. A module that logs through `EventLog` needs neither library
   on its compile classpath.
7. A test in `bottools-core` can assert the events a piece of code logs.
8. The README says how an operator sees an event's fields.

**Acceptance criteria.**

- The four types behave as [§5](#5-design) states, and each behaviour has a test in [§8](#8-the-tests).
- `./gradlew :bottools-core:check` passes, with `bottools-core/api/bottools-core.api` unchanged
  ([§6.8](#68-the-abi-dump-and-the-version)) and `verifyNoLoggingBackend` among its checks.
- The two changed build tests pass.
- The test sources of the other modules compile.
- `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` carry the text of [§6.7](#67-readme-changelog-and-contributing).

---

## 2. Current state

### 2.1 Baseline

The baseline is `main` at `a782ccc`, after pull request #78.

- `bottools-core` has no `logging` package, and no main source of any module creates a logger.
- `bottools-core/build.gradle.kts:5-11` declares JDA and kotlinx-coroutines as `api` and jda-ktx as `implementation`. It
  declares no logging library.
- `gradle/libs.versions.toml:1-12` holds neither kotlin-logging nor slf4j.
- `build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts:67` declares logback 1.6.7 as `testRuntimeOnly`, so no test
  can name a logback type.
- The same script turns explicit API mode on (line 23) and registers `ExperimentalBotToolsApi` as a non-public marker for the
  ABI validator (line 42, with `BotToolsBuild.kt:64`).
- `build-logic/src/main/kotlin/bottools.published-library.gradle.kts:120` gives `verifyNoLoggingBackend` the
  `runtimeClasspath` to read.
- The names' grammar is in `bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/NameSyntax.kt`, an internal object with
  `NAME_MAX_LENGTH`, `isValid`, `expected`, `requireValid` and `parse`. `id/JobId.kt:30` is the shape a name type has.
- `failure/ValueFormatException.kt:17` is the failure `parse` returns. `annotation/ExperimentalBotToolsApi.kt:27` is the
  marker.
- `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt:229`
  (`PLANNED_VERSIONS`) lists every version the version catalog holds, and its case at line 122 compares the whole
  `[versions]` table with it.
- `build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/KotlinLibraryConventionIntegrationTest.kt:146`
  asserts logback on the test runtime classpath and not on the runtime classpath; its KDoc says so at line 39.
- `bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/id/NameKind.kt:38-45` is the table of name types the
  names' tests of four sets iterate.
- `bottools-core/api/bottools-core.api` is 261 lines and holds no logging class.

### 2.2 Outside-world facts this unit rests on

| Fact | Source |
|---|---|
| kotlin-logging 8.0.7's event builder, given a payload, takes slf4j 2's fluent path, with one key-value per entry in the map's order. The builder's block runs only when the level is on | [`logging-events.md`](../research/logging-events.md#f1-the-event-builder-and-how-its-payload-reaches-slf4j-2s-fluent-api) F1 |
| A logger is named from the lambda it is created with, cut at the first `Kt$` or `$` | [`logging-events.md`](../research/logging-events.md#f2-how-a-top-level-kotlinlogginglogger--is-named) F2 |
| Logback's default layout and its `JsonEncoder` print key-values; a pattern prints them only where it holds `%kvp` | [`logging-events.md`](../research/logging-events.md#f3-where-the-event-name-travels-key-value-marker-message-text-logger-name) F3 |
| Logback's `ListAppender` captures records, and needs logback on the test compile classpath | [`logging-events.md`](../research/logging-events.md#f6-asserting-an-emitted-event) F6 |
| `kotlin-logging-jvm` 8.0.7 does not bring slf4j-api, so a module that logs declares both. JDA 6.7.0 and logback 1.6.7 already ask for slf4j-api 2.0.19 | [`logging-backend-check.md`](../../3-phase-1-build-skeleton/research/logging-backend-check.md) |
| kotlin-logging 8.0.7 prints one line to standard output at first use, unless the system property `kotlin-logging.logStartupMessage` or the environment variable `KOTLIN_LOGGING_STARTUP_MESSAGE` is `false` | [`logging-backend-check.md`](../../3-phase-1-build-skeleton/research/logging-backend-check.md), its quotation of the source |
| The ABI validator leaves out a class that carries a non-public marker, by the annotations in its class file | [`documentation-abi-and-publishing-gates.md`](../../3-phase-1-build-skeleton/research/documentation-abi-and-publishing-gates.md) |
| Which keys a log format or store takes for the record itself, and why `message.id` can lose a record | [`field-keys.md`](research/field-keys.md) |
| Which characters break a line, drive a terminal or reorder text, and how logback's layouts and encoders print a value | [`text-values.md`](research/text-values.md) |

---

## 3. Assumptions

| Assumption | If it turns out false |
|---|---|
| Spring Boot's structured formats, Elasticsearch and OpenSearch treat keys as their source and documentation say. None of them was run | A default key or the key rule changes, which the Experimental tier allows |
| Kotlin 2.5.0 compiles the lambda of `EventLog {}` so that the logger keeps the file's name, as the 2.5.0-RC compiler does | The case that asserts the logger name fails on the move to 2.5.0, and the way the logger is named changes |
| The sets' tasks run test classes one after another, as they do with no JUnit parallel setting in the repository | The capture helper's records mix between classes, and it must capture per logger or the classes that use it must be kept serial |

---

## 4. Non-goals

### No catalogue for core

`CoreEvents`, the operator's table in `docs/`, its drift test and the canary test with a sentinel secret belong to
[#72](https://github.com/SpartanLaboratories/KotlinBottools/issues/72). Each name arrives with the code that emits it.

### No runtime event names

The runtime's names, such as `plugin.installed` and `bot.ready`, belong to
[#7](https://github.com/SpartanLaboratories/KotlinBottools/issues/7).

### No check that names are unique across catalogues

A catalogue refuses a duplicate of its own. This phase plans one catalogue, `CoreEvents`, so there is nothing to compare it
with. The unit that adds a second catalogue adds that check.

### No change to the text codecs or the names

`NameSyntax`, the id types, the name types and `TextCodecs` are used as they are.

### No logging backend and no change to the backend check

The library ships no backend. `verifyNoLoggingBackend` stays as it is, and kotlin-logging with slf4j-api passes it.

### No move of the capture helper to test fixtures

The helper stays in core's test sources. It moves to the test fixtures with the first module outside core that asserts an
event, [#6](https://github.com/SpartanLaboratories/KotlinBottools/issues/6) or
[#9](https://github.com/SpartanLaboratories/KotlinBottools/issues/9).

### No cross-module test

No class is added to `bottools-data-sqlite`. The package publishes no inline and no `suspend` function, which are what the
linkage tests guard, and the surface test pins that no signature names a logging library. The first module outside core that
logs an event compiles against the package with no logging library on its own classpath.

---

## 5. Design

### 5.1 Shape

Five new main files in `com.spartanlabs.bottools.logging`:

| File | Declares | Tier |
|---|---|---|
| `EventName.kt` | `public value class EventName`, a name of an event, with `EventName.KEY` and `EventName.parse` | Experimental |
| `EventCatalogue.kt` | `public abstract class EventCatalogue`, one module's list of names | Experimental |
| `EventLog.kt` | `public class EventLog`, the emitter | Experimental |
| `EventFields.kt` | `public class EventFields`, the fields of one event | Experimental |
| `LogText.kt` | `internal fun logText`, the treatment of a text | internal |

- The package depends on `annotation` and on `id` (the ids, the names and `NameSyntax`), the edges the architecture draws. The
  failure `EventName.parse` returns is built in `id`; `ValueFormatException` is imported for the KDoc's link alone. No package
  of core depends on `logging` yet.
- `EventName` has `JobId`'s shape: a value class, `Comparable`, checked in `init` at the names' bound of 64, with `toString`
  the text and `parse` through `NameSyntax.parse`. The marker is on the class and on its companion.
- `EventCatalogue` is the one class another module extends. None of its members, private ones included, has a type from an
  `implementation` dependency, which keeps it clear of Dokka's regression 4620. `EventLog`, which holds a logger, is final.
- `EventFields` has an internal constructor: only the emitter creates one.
- No public function is `inline`. No kotlin-logging or slf4j type is in a public or protected signature, a supertype or a
  default argument.

### 5.2 How an event is logged

```mermaid
flowchart TD
    call["debug, info, warn or error"] --> level{"level on?"}
    level -- no --> done["return; the block does not run"]
    level -- yes --> block["run the block once, on the calling thread;<br/>keep an Exception it throws"]
    block --> event["log the event: event.name first,<br/>then the fields in the order added"]
    event --> refused["one WARN line per field left out"]
    refused --> partial["if the block threw: one WARN line,<br/>with that exception as cause"]
    level -. "throws an Exception" .-> failed["one WARN line: the event could not be logged;<br/>if that fails too, nothing"]
    event -. "throws an Exception" .-> failed
```

- **Level off.** Nothing happens, and the block does not run.
- **The record.** Its first key-value is `event.name`, then the fields in the order the block added them. It holds a copy of
  them, so an `EventFields` kept after the call changes no record.
- **The message** is constant text. Values go into fields, and the message does not repeat the event's name. It gets the
  treatment of [§5.4](#54-the-treatment-of-a-text), with no cut.
- **The cause** is handed to the backend as it is.
- **Failures.** An `Exception` from the level check, the block or the backend is caught in one private helper, `failureOf`, and
  never reaches the caller. An `Error` passes through: one thrown by the block reaches the caller, and the event is not logged.
- **A block that throws** an `Exception` leaves the event logged with the fields added so far.

The report lines are plain lines at WARN on the same logger, with no key-value. `<name>` is the event's name and `<n>` the
field's position in the call, counted from 1 without `event.name`. No line's own text holds a key or a value; an exception given
as the cause prints its own message.

| When | Line | Cause |
|---|---|---|
| a field's key is outside the grammar | `The event <name> was logged without field <n>, whose key is not valid: expected <the names' phrase, at 64 characters>` | none |
| a field's key clashes with another | `The event <name> was logged without field <n>, whose key equals another key of the event, or one is the start of the other up to a dot` | none |
| the block threw | `The event <name> was logged with only a part of its fields` | the block's exception |
| the level check or the backend threw | `The event <name> could not be logged` | that exception |

The first three lines follow the event, so they are written only for a level that is on. If the backend throws while it logs
the event, the one line "could not be logged" is written in place of them.

**Concurrency.** `EventLog` holds only its logger and is safe to call from any thread. Each call creates its own
`EventFields`, which is not synchronised: it belongs to that call, and its block fills it on the calling thread.

### 5.3 Fields and keys

| Function | Default key | Value in the record |
|---|---|---|
| `guild(GuildId)` | `guild.id` | the id as unsigned decimal text |
| `user(UserId)` | `user.id` | the id as unsigned decimal text |
| `channel(ChannelId)` | `channel.id` | the id as unsigned decimal text |
| `role(RoleId)` | `role.id` | the id as unsigned decimal text |
| `message(MessageId)` | `message_id` | the id as unsigned decimal text |
| `plugin(PluginId)` | `plugin.id` | the name's text |
| `job(JobId)` | `job.id` | the name's text |
| `count(key, Int)`, `count(key, Long)` | none | a `Long` |
| `flag(key, Boolean)` | none | a `Boolean` |
| `duration(key, Duration)` | none | a `Long` of milliseconds |
| `text(key, value, maxLength = 512)` | none | the treated text |

- Every id function takes a `key` that replaces its default.
- The message's default key is `message_id`, not `message.id`: several log stores read a dot as nesting and lose a record
  whose `message` is both a text and an object ([`research/README.md`](research/README.md#the-keys)).
- `duration` adds `_ms` once, so `elapsed` becomes `elapsed_ms` and `wait_ms` stays. The fraction of a millisecond is dropped,
  and an infinite duration is `Long.MAX_VALUE`.
- The other four validated names, `SubscriptionKind`, `GameId`, `AccountKind` and `SettingKey`, go through `text`.
- A set of fields used more than once is an extension function of the module, `fun EventFields.x(…)`.

**The key rule.** A key is checked as it is finished, the `_ms` of a duration included. It is in the names' grammar, at most
64 characters in all. It does not equal a key the record already has, is not the start of one up to a dot, and is not
continued from one at a dot. `message` and `event.name` count as taken from the start. The first use of a key wins. A field
with a wrong key is left out; the event is logged with the others.

### 5.4 The treatment of a text

`logText(text, maxLength = Int.MAX_VALUE)` returns one safe line. It treats every text field, with the field's limit, and
every event's message, with no limit.

- A line feed, a carriage return and a tab become `\n`, `\r` and `\t`.
- Every other control character, U+2028, U+2029, U+202A to U+202E, U+2066 to U+2069 and an unpaired surrogate become `\u`
  and four lower-case hexadecimal digits.
- Everything else stays, the backslash and the double quote included. A backslash is not doubled, because nothing downstream
  would undo it and every Windows path would stay changed in the store.
- A finished text of more than `maxLength` code points is cut to end in the mark `\…` (a backslash and U+2026), which counts
  as two code points. No replacement and no surrogate pair is split. A limit below 2 counts as 2.

Two limits of the treatment:

- On a plain text layout a `"` inside a value can look like the start of a further field. A JSON encoder keeps the value one
  string.
- The backend prints an exception's own message as it is.

[`text-values.md`](research/text-values.md#6-recommendation-for-this-repository) holds the reasons for the replaced
characters and the limit of 512.

### 5.5 Stages

Each stage leaves the build green. A KDoc links to no type of a later stage, because Dokka fails on a link that does not
resolve: `EventName`, `EventCatalogue` and `EventFields` name the emitter in plain text until s5, which adds their links to
`EventLog`.

| id | name | brief | kind | steps |
|---|---|---|---|---|
| s1 | Logging libraries | The module can log, and its tests can use the logging backend | work | pins: change the two build tests; libraries: add the libraries and move logback |
| s2 | Event names | A module names its events and lists them | work | name: EventName and its row in the name table; catalogue: EventCatalogue and its test |
| s3 | Safe text | A text from outside is logged as one safe line | work | treatment: logText; examples: its examples and invariants |
| s4 | Typed fields | An event takes typed fields under checked keys | work | fields: EventFields; keys: its component and key tests |
| s5 | Emitter | A named event is logged and never fails its caller | work | capture: the capture helper; emitter: EventLog; cases: the component, surface and gating tests |
| s6 | Output and load | Records hold up in the backend's layouts and under load | work | output: the layout test; load: the nonfunctional test |
| s7 | Documents | The repository's documents describe the events | work | |
| s8 | Proof | The module and the build pass with the change | check | core: check bottools-core; build: run the two build tests; dependants: compile the other test sources |

### 5.6 Logging

The library logs no event of its own in this unit. `EventLog` writes:

- the caller's event, at the level of the function called;
- at most one WARN line per field left out, one for a block that threw, and one for an event that could not be logged
  ([§5.2](#52-how-an-event-is-logged)).

It writes no DEBUG or INFO line of its own, and offers no TRACE function. A logger set above WARN hides the report lines.

### 5.7 Error handling, signature by signature

A programmer's mistake in building a name or a catalogue throws. Data enters through `parse`, which returns a `Result`.
Emission departs from the `Result` rule: `debug`, `info`, `warn` and `error` return `Unit`, catch every `Exception`,
a programmer's mistake inside the block included, and report it at WARN. An event is a side record of the caller's work, and
failing to write it must not change what that work does.

| Signature | On failure | Expected failures | Programmer errors | Where a `Result` is unwrapped |
|---|---|---|---|---|
| `EventName(value: String)` | throws `IllegalArgumentException`, never holding `value` | none | a literal outside the grammar | — |
| `EventName.parse(text): Result<EventName>` | `Result.failure` of a `ValueFormatException`; never throws | text outside the grammar | none | by the caller; nothing in this unit |
| `EventName.compareTo`, `toString` | cannot fail | — | — | — |
| `EventCatalogue()`, `events` | cannot fail | — | — | — |
| `EventCatalogue.event(name): EventName` | throws `IllegalArgumentException`. In an `object` it surfaces at class initialisation as `ExceptionInInitializerError` with it as cause, and as `NoClassDefFoundError` at every later use | none | a name outside the grammar, or one already in the catalogue | — |
| `EventLog(source)` | does not guard the creation of the logger | none | — | — |
| `debug`, `info`, `warn`, `error` | return; a WARN line reports; an `Error` passes through | a backend or a block that throws an `Exception` | caught and reported like the others | — |
| `EventFields`' id functions, `count`, `flag`, `duration`, `text` | the field is left out and reported; they never throw | none | a wrong key | — |
| `entries`, `mistakes` (internal) | cannot fail | — | — | — |
| `logText(text, maxLength)` (internal) | never throws, for any text and any limit | — | none | — |
| `replacementOf(point)` (private) | never throws; `null` for a code point that stays | — | — | — |
| `emit` (private) | throws no `Exception` | what `failureOf` catches | — | — |
| `report` (private) | a failure to write the line is dropped | a backend that throws | — | — |
| `failureOf(action)` (private) | returns the `Exception` thrown, or `null`; an `Error` passes through | any `Exception` | — | — |
| `put` (private) | records why the field was left out | — | a wrong key | — |
| `mistakeIn(key, taken)` (private) | returns the reason, or `null`; never throws | — | — | — |

---

## 6. File-by-file changes

Every file the change touches. The tests are specified in [§8](#8-the-tests). Test paths are under each module's
`src/test/kotlin/com/spartanlabs/testing/`.

| File | Change | Stage |
|---|---|---|
| `gradle/libs.versions.toml` | two versions, two libraries | s1 |
| `bottools-core/build.gradle.kts` | two `implementation` dependencies | s1 |
| `build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts` | logback to `testImplementation` | s1 |
| `build-logic/…/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt` | two pinned versions | s1 |
| `build-logic/…/integration/bottools/buildlogic/KotlinLibraryConventionIntegrationTest.kt` | the logback case and its KDoc | s1 |
| `bottools-core/src/main/kotlin/com/spartanlabs/bottools/logging/EventName.kt` | new | s2 |
| `bottools-core/…/logging/EventCatalogue.kt` | new | s2 |
| `bottools-core/…/logging/LogText.kt` | new | s3 |
| `bottools-core/…/logging/EventFields.kt` | new | s4 |
| `bottools-core/…/logging/EventLog.kt` | new | s5 |
| `support/bottools/id/NameKind.kt` | one row | s2 |
| `component/bottools/id/NameComparisonTest.kt`, `NameConstructorTest.kt`, `NameParseTest.kt`, `deterministic/bottools/id/NamesDeterministicTest.kt`, `gating/bottools/id/NamesGatingTest.kt`, `nonfunctional/bottools/id/NamesNonFunctionalTest.kt` | KDoc only | s2 |
| `component/bottools/logging/EventCatalogueTest.kt` | new | s2 |
| `deterministic/bottools/logging/LogTextDeterministicTest.kt` | new | s3 |
| `component/bottools/logging/EventFieldsTest.kt`, `deterministic/bottools/logging/EventFieldKeysDeterministicTest.kt` | new | s4 |
| `support/bottools/logging/CaptureEvents.kt` | new | s5 |
| `component/bottools/logging/EventLogTest.kt`, `LoggingSurfaceTest.kt`, `gating/bottools/logging/EventLogGatingTest.kt` | new | s5 |
| `integration/bottools/logging/EventLogOutputIntegrationTest.kt`, `nonfunctional/bottools/logging/EventLogNonFunctionalTest.kt` | new | s6 |
| `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md` | as [§6.7](#67-readme-changelog-and-contributing) | s7 |

The listings below leave KDoc out; [§7](#7-documentation-impact) says what it holds. Their line comments go into the files. The
KDoc of a declaration that has a `@Suppress` stands above the reason and the annotation, as in `failure/BotToolsException.kt`.

### 6.1 The build

`gradle/libs.versions.toml`, under `[versions]`:

```toml
kotlin-logging = "8.0.7"
slf4j = "2.0.19"
```

and under `[libraries]`:

```toml
kotlin-logging = { module = "io.github.oshai:kotlin-logging-jvm", version.ref = "kotlin-logging" }
slf4j-api = { module = "org.slf4j:slf4j-api", version.ref = "slf4j" }
```

`bottools-core/build.gradle.kts`, beside `implementation(libs.jda.ktx)`:

```kotlin
    implementation(libs.kotlin.logging)
    implementation(libs.slf4j.api)
```

`bottools.kotlin-library.gradle.kts:67`: `testRuntimeOnly` becomes `testImplementation` for `logback-classic`. The comment
above it stays true.

`RootScriptsAgreementGatingTest`: `PLANNED_VERSIONS` gains `"kotlin-logging" to "8.0.7"` and `"slf4j" to "2.0.19"`.

`KotlinLibraryConventionIntegrationTest`:

- The class KDoc's last bullet becomes "have logback on the test compile and test runtime classpaths, and not on the runtime
  classpath."
- A field `testCompileClasspath: BuildResult`, filled in the set-up by
  `build.run("dependencies", "--configuration", "testCompileClasspath")`.
- The case `logback is on the test runtime classpath and not on the runtime classpath` is renamed
  `logback is on the test compile and test runtime classpaths and not on the runtime classpath`. It asserts that the
  `testCompileClasspath` report succeeded and holds `ch.qos.logback:logback-classic:${BotToolsBuild.LOGBACK_VERSION}`, then
  what it asserts today.

Write the two build tests first; both fail until the build changes.

`verifyNoLoggingBackend` and the other build tests are unaffected: they read `runtimeClasspath` or published metadata, and a
test configuration reaches neither. `LoggingBackendCheckIntegrationTest` declares the dependencies of its samples itself. The
check's advice, to move a backend to `testRuntimeOnly`, stays right: that scope keeps it off the runtime classpath too.

### 6.2 `EventName.kt`

```kotlin
package com.spartanlabs.bottools.logging

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.id.NameSyntax
//endregion

@ExperimentalBotToolsApi
@JvmInline
public value class EventName(public val value: String) : Comparable<EventName> {

    init {
        NameSyntax.requireValid(value, NameSyntax.NAME_MAX_LENGTH)
    }

    override fun compareTo(other: EventName): Int = value.compareTo(other.value)

    override fun toString(): String = value

    @ExperimentalBotToolsApi
    public companion object {

        public const val KEY: String = "event.name"

        public fun parse(text: String): Result<EventName> =
            NameSyntax.parse(text, NameSyntax.NAME_MAX_LENGTH) { EventName(it) }
    }
}
```

### 6.3 `EventCatalogue.kt`

```kotlin
package com.spartanlabs.bottools.logging

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
//endregion

// Abstract with no abstract member by design: a bare instance would be a list of nothing, only a module's own one is.
@Suppress("AbstractClassCanBeConcreteClass")
@ExperimentalBotToolsApi
public abstract class EventCatalogue protected constructor() {

    private val listed = LinkedHashSet<EventName>()

    public val events: List<EventName>
        get() = listed.toList()

    protected fun event(name: String): EventName =
        EventName(name).also { require(listed.add(it)) { "The event name $it is already in this catalogue" } }
}
```

`listed` needs no lock: it is written only while the object that extends the class is initialised.

### 6.4 `LogText.kt`

```kotlin
package com.spartanlabs.bottools.logging

internal fun logText(text: String, maxLength: Int = Int.MAX_VALUE): String {
    val limit = maxLength.coerceAtLeast(CUT_MARK.length)
    val result = StringBuilder()
    var index = 0
    var width = 0
    var cutAt = 0

    // width counts the code points of result with the next piece, and cutAt is where result still leaves room for the
    // mark. A piece is a code point or its whole replacement, so neither a surrogate pair nor a replacement is split.
    while (index < text.length) {
        val point = text.codePointAt(index)
        val piece = replacementOf(point) ?: Character.toString(point)

        width += piece.codePointCount(0, piece.length)
        if (width > limit) return result.substring(0, cutAt) + CUT_MARK
        result.append(piece)
        if (width <= limit - CUT_MARK.length) cutAt = result.length
        index += Character.charCount(point)
    }
    return result.toString()
}

// What ends a text that was cut: a backslash, as every replacement starts with, and an ellipsis.
private const val CUT_MARK = "\\\u2026"

// Beside the control characters: the line and paragraph separators with the five bidirectional embeddings and
// overrides, the four bidirectional isolates, and the surrogates, which reach this list only when they are unpaired.
private val REPLACED = listOf('\u2028'..'\u202E', '\u2066'..'\u2069', '\uD800'..'\uDFFF')

// The visible escape [point] is logged as, or null for a code point that stays as it is.
private fun replacementOf(point: Int): String? {
    val char = if (Character.isBmpCodePoint(point)) point.toChar() else return null

    return when {
        char == '\n' -> "\\n"
        char == '\r' -> "\\r"
        char == '\t' -> "\\t"
        char.isISOControl() || REPLACED.any { char in it } -> "\\u" + char.code.toShort().toHexString()
        else -> null
    }
}
```

The work stops at the first piece that does not fit, so a long text costs no more than the limit allows.

### 6.5 `EventFields.kt`

```kotlin
package com.spartanlabs.bottools.logging

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.JobId
import com.spartanlabs.bottools.id.MessageId
import com.spartanlabs.bottools.id.NameSyntax
import com.spartanlabs.bottools.id.PluginId
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.id.UserId
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration
//endregion

// One function per kind of value: the set of kinds is what keeps an entity, a secret or any other object out.
@Suppress("TooManyFunctions")
@ExperimentalBotToolsApi
public class EventFields internal constructor() {

    private val accepted = LinkedHashMap<String, Any>()
    private val refused = mutableListOf<String>()

    internal val entries: Map<String, Any>
        get() = accepted

    internal val mistakes: List<String>
        get() = refused

    public fun guild(id: GuildId, key: String = "guild.id") {
        put(key, id.toString())
    }

    public fun user(id: UserId, key: String = "user.id") {
        put(key, id.toString())
    }

    public fun channel(id: ChannelId, key: String = "channel.id") {
        put(key, id.toString())
    }

    public fun role(id: RoleId, key: String = "role.id") {
        put(key, id.toString())
    }

    public fun message(id: MessageId, key: String = "message_id") {
        put(key, id.toString())
    }

    public fun plugin(id: PluginId, key: String = "plugin.id") {
        put(key, id.value)
    }

    public fun job(id: JobId, key: String = "job.id") {
        put(key, id.value)
    }

    public fun count(key: String, value: Int) {
        put(key, value.toLong())
    }

    public fun count(key: String, value: Long) {
        put(key, value)
    }

    public fun flag(key: String, value: Boolean) {
        put(key, value)
    }

    public fun duration(key: String, value: Duration) {
        put(key.removeSuffix(MILLISECONDS) + MILLISECONDS, value.inWholeMilliseconds)
    }

    public fun text(key: String, value: String, maxLength: Int = TEXT_MAX_LENGTH) {
        put(key, logText(value, maxLength))
    }

    private fun put(key: String, value: Any) {
        val mistake = mistakeIn(key, RECORD_KEYS + accepted.keys)
        val position = accepted.size + refused.size + 1

        if (mistake == null) accepted[key] = value else refused += "field $position, whose $mistake"
    }
}

// The code points a text field holds unless the call says otherwise.
private const val TEXT_MAX_LENGTH = 512

// The unit a duration's key ends in.
private const val MILLISECONDS = "_ms"

// The keys every record has: the text of the event, as log formats name it, and the event's name.
@OptIn(ExperimentalBotToolsApi::class)
private val RECORD_KEYS = setOf("message", EventName.KEY)

// What is wrong with [key] beside the keys already [taken], or null. The phrase never holds a key.
private fun mistakeIn(key: String, taken: Set<String>): String? = when {
    !NameSyntax.isValid(key, NameSyntax.NAME_MAX_LENGTH) ->
        "key is not valid: expected ${NameSyntax.expected(NameSyntax.NAME_MAX_LENGTH)}"
    // A store that reads a dot as nesting holds a value or further keys at one place, never both.
    taken.any { it == key || it.startsWith("$key.") || key.startsWith("$it.") } ->
        "key equals another key of the event, or one is the start of the other up to a dot"
    else -> null
}
```

`RECORD_KEYS` is the one place that reads an Experimental declaration from outside a marked one, hence its `@OptIn`. The class
has 13 functions, over detekt's threshold of 11, hence its suppression.

### 6.6 `EventLog.kt`

```kotlin
package com.spartanlabs.bottools.logging

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import io.github.oshai.kotlinlogging.KotlinLogging
import io.github.oshai.kotlinlogging.Level
//endregion

@ExperimentalBotToolsApi
public class EventLog(source: () -> Unit) {

    private val logger = KotlinLogging.logger(source)

    public fun debug(
        event: EventName,
        message: String,
        cause: Throwable? = null,
        fields: EventFields.() -> Unit = {},
    ) {
        emit(Level.DEBUG, event, message, cause, fields)
    }

    public fun info(
        event: EventName,
        message: String,
        cause: Throwable? = null,
        fields: EventFields.() -> Unit = {},
    ) {
        emit(Level.INFO, event, message, cause, fields)
    }

    public fun warn(
        event: EventName,
        message: String,
        cause: Throwable? = null,
        fields: EventFields.() -> Unit = {},
    ) {
        emit(Level.WARN, event, message, cause, fields)
    }

    public fun error(
        event: EventName,
        message: String,
        cause: Throwable? = null,
        fields: EventFields.() -> Unit = {},
    ) {
        emit(Level.ERROR, event, message, cause, fields)
    }

    private fun emit(
        level: Level,
        event: EventName,
        message: String,
        cause: Throwable?,
        fields: EventFields.() -> Unit,
    ) {
        val failure = failureOf {
            if (logger.isLoggingEnabledFor(level)) {
                val given = EventFields()
                val unfinished = failureOf { given.fields() }

                logger.at(level) {
                    this.message = logText(message)
                    this.cause = cause
                    payload = mapOf(EventName.KEY to event.value) + given.entries
                }
                given.mistakes.forEach { report("The event $event was logged without $it") }
                if (unfinished != null) report("The event $event was logged with only a part of its fields", unfinished)
            }
        }

        if (failure != null) report("The event $event could not be logged", failure)
    }

    // The report is guarded too: what failed may be the logger itself, and then there is nowhere left to report to.
    private fun report(mistake: String, failure: Exception? = null) {
        failureOf { logger.warn(failure) { mistake } }
    }
}

// The exception [action] threw, or null. Catching every Exception is the emitter's contract, that no event fails its
// caller; an Error is no failure of an event and passes through.
@Suppress("TooGenericExceptionCaught")
private inline fun failureOf(action: () -> Unit): Exception? =
    try {
        action()
        null
    } catch (failure: Exception) {
        failure
    }
```

`emit` takes five parameters, which detekt allows.

### 6.7 README, CHANGELOG and CONTRIBUTING

**`README.md`**, the paragraph that lists what `bottools-core` holds (lines 19-25). The list gains one item at its end, so the
"and" before "the text parsing vocabulary" goes, and the paragraph ends:

> …; the text parsing vocabulary: `TextParser`, `TextCodec` and the supplied codecs of `TextCodecs` (booleans, bounded text,
> whole numbers, the five ids, durations, enums and lists); and the named logging events: `EventName`, `EventCatalogue`,
> `EventLog` and `EventFields`.

**`README.md`**, a new section between "What a consumer needs" and "The old framework":

````markdown
## Logging

BotTools logs through slf4j 2 and brings no logging backend: the application chooses one and configures it.

A named event carries its name under the key `event.name`, and its data as slf4j key-values beside a constant message.
Logback's default output and its `JsonEncoder` print key-values. A pattern of your own prints them only where it holds
`%kvp`, for example:

```xml
<pattern>%d{HH:mm:ss.SSS} %-5level %logger{36} -- %kvp %msg%n</pattern>
```

kotlin-logging, which BotTools logs with, prints one line to standard output at first use. The system property
`kotlin-logging.logStartupMessage=false`, or the environment variable `KOTLIN_LOGGING_STARTUP_MESSAGE=false`, turns it off.

The library logs no event of its own yet. A module or a bot logs its events with the API below. It is Experimental, behind the
opt-in `@ExperimentalBotToolsApi`: it may change incompatibly in a feature release until it graduates.

```kotlin
@file:OptIn(ExperimentalBotToolsApi::class)

import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.logging.EventCatalogue
import com.spartanlabs.bottools.logging.EventLog
import com.spartanlabs.bottools.logging.EventName

private val events = EventLog {}

object PollEvents : EventCatalogue() {
    /** INFO, once per closed poll. Fields: `guild.id`, `poll.votes`. */
    val CLOSED: EventName = event("poll.closed")
}

fun close(guild: GuildId, votes: Int) {
    events.info(PollEvents.CLOSED, "A poll closed") {
        guild(guild)
        count("poll.votes", votes)
    }
}
```
````

**`CHANGELOG.md`**, the last bullet of `[Unreleased]` → `### Added`:

```markdown
- The named logging events of `bottools-core`, in `com.spartanlabs.bottools.logging`, all Experimental. A module lists its
  event names in an `EventCatalogue`, each an `EventName` in the names' grammar, and logs them through an `EventLog`: a
  constant message beside the key-value `event.name` and the typed fields its block adds through `EventFields`. Logging an
  event never fails the caller. A field under a wrong key is left out and reported at WARN, and a text field is kept to one
  line and cut at 512 code points unless the call says otherwise. The types graduate from Experimental once a consumer has
  built against them. `bottools-core` logs through kotlin-logging and slf4j 2 and brings no logging backend; the convention
  `bottools.kotlin-library` puts Logback on every module's test compile classpath, where it was on the test runtime classpath
  only.
```

**`CONTRIBUTING.md`**, the module table's `bottools-core` row:

```markdown
| `bottools-core` | `io.github.spartanlaboratories:bottools-core` | `com.spartanlabs.bottools.*` | the stability markers; the failure base and the `Result` helpers; the snowflake ids and the validated names; the text parsing vocabulary; the named logging events | JDA, kotlinx-coroutines (`api`); jda-ktx, kotlin-logging, slf4j-api (`implementation`) |
```

**`CONTRIBUTING.md`**, under "Coding rules", after the bullet on logging backends:

```markdown
- A named event goes through `EventLog`, with a name from the module's own `EventCatalogue`. A plain diagnostic line goes
  through a top-level `private val logger`, in a module that declares kotlin-logging and slf4j-api as `implementation`.
```

### 6.8 The ABI dump and the version

`bottools-core/api/bottools-core.api` does not change. The build registers `ExperimentalBotToolsApi` as a non-public marker
(`bottools.kotlin-library.gradle.kts:42`), and every public class of the package carries it, companion included. So the dump
stays at 261 lines and `apiDump` is not run.

`apiCheck` passing on the unchanged file is itself a check. The validator reads each class's own annotations, so it fails if a
public class of the package lacks the marker, a companion or a nested class included.

With no entry in the dump, the Experimental surface is held by:

- the opt-in marker, at a consumer's compile time;
- `apiCheck`, as above;
- the surface test, which pins the public and protected members of the three classes ([§8.2](#82-component-set));
- the changelog, which records each change to it.

The version stays `1.0.0-SNAPSHOT`.

---

## 7. Documentation impact

**Level 1.** KDoc on every public and internal declaration, protected members included; `//region` import groups; the line
comments of the listings. The KDoc of each of the four types ends with one sentence: it is Experimental and may change
incompatibly in a feature release until it graduates. What the KDoc states beside that:

| Declaration | Content |
|---|---|
| `EventName` | what it is, with an example such as `config.loaded`; the grammar, as `JobId`'s KDoc states it; the constructor serves literals and data enters through `parse`; a module's names are declared in its `EventCatalogue`; `@property value`; `@throws IllegalArgumentException`, never holding `value` |
| `compareTo`, `toString` | orders by `value`; the text alone; `@param`, `@return` |
| `EventName`'s companion, `KEY`, `parse` | the key every event carries its name under, which no field can take; `parse` never throws, does not trim or fold case, fails with a `ValueFormatException` of the names' phrase, and is thread-safe; `@param`, `@return` |
| `EventCatalogue` | a module extends it once, with an `object`; one `SCREAMING_SNAKE_CASE` constant per event, set by its initialiser with `event("…")`, never by a getter or lazily, because names are registered during initialisation only and without a lock; each constant's KDoc states its level, when it fires and its fields |
| `events` | the names in declaration order; a new read-only copy on each read |
| `event` | `@param`, `@return`, `@throws IllegalArgumentException`, and how that surfaces from an `object` ([§5.7](#57-error-handling-signature-by-signature)) |
| `EventLog` | held as a top-level `private val events = EventLog {}`, so the logger is named after that file; the behaviour of [§5.2](#52-how-an-event-is-logged): the thread, the order, the failures, the report lines; thread-safe; `@param source`, the calling file's own empty lambda, which only names the logger |
| `debug`, `info`, `warn`, `error` | `@param event`; `message` is constant text, values go into fields, the name is not repeated; `cause` is printed by the backend as it is, its message included; `fields` runs only for a level that is on, once, on the calling thread; it only adds fields and never waits, and its receiver serves only that call |
| `EventFields` | the fields of one event; the key rule of [§5.3](#53-fields-and-keys); a wrong key leaves its field out; a set used more than once is an extension function; not thread-safe; the key guidance below |
| the id functions | `@param`; the default key and the value's form; on `message`, why the key is `message_id` |
| `count`, `flag`, `duration` | `@param`; what is recorded; for `duration`, `_ms` added once, the fraction dropped, an infinite value as `Long.MAX_VALUE` |
| `text` | `@param`; the treatment and the limit; on a plain text layout a `"` in a value can look like a further field; no secret and no person's name goes into a text |
| `entries`, `mistakes` | what each holds; no mistake holds a key or a value |
| `logText` | the treatment of [§5.4](#54-the-treatment-of-a-text) and both its limits; `@param`, `@return` |

The key guidance on `EventFields` carries the wording of
[`field-keys.md`](research/field-keys.md#wording-for-the-api-documentation): name a key under a first segment of your own; the
first segments and the bare names to avoid; no key that is the start of another; no two keys apart only by `.` and `_`; one
type and one meaning per key; the unit of a duration left to `duration`; keys under 50 characters. It adds
`user.target.id` for a second user, and `failure.kind` where `error.kind` would otherwise appear.

**Level 2.** Dokka gains the package page `logging`. `reportUndocumented` and `failOnWarning` apply, so every link in a KDoc
resolves. No documented class inherits a private member of a type from an `implementation` dependency
([§5.1](#51-shape)).

**Level 3.** `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` ([§6.7](#67-readme-changelog-and-contributing)); this plan and
[`consequences.md`](consequences.md); and the dated note in the phase design's [§13.1](../architecture.md#131-the-units) on which
units regenerate the ABI dump.

**Level 4.** The boards are generated; this change edits none by hand.

---

## 8. The tests

One class per file, in `bottools-core`, under `com.spartanlabs.testing.<set>.bottools.logging`; shared support under
`com.spartanlabs.testing.support.bottools.logging`. Each class has a KDoc in the form of its siblings, such as "Component
tests - …", and opts in with `@OptIn(ExperimentalBotToolsApi::class)`. The backend's test double is logback's
`ListAppender`. No second slf4j provider is added, and MockK is not added.

A test file that logs holds a top-level `private val events = EventLog {}`. `PROBE` below stands for
`EventName("probe.happened")`.

### 8.1 Shared support

`support/bottools/logging/CaptureEvents.kt`:

```kotlin
package com.spartanlabs.testing.support.bottools.logging

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.Level
import ch.qos.logback.classic.Logger
import ch.qos.logback.classic.spi.ILoggingEvent
import ch.qos.logback.core.read.ListAppender
import org.slf4j.LoggerFactory
//endregion

internal fun captureEvents(level: Level = Level.DEBUG, block: () -> Unit): List<ILoggingEvent> {
    val logger = LoggerFactory.getLogger("com.spartanlabs") as Logger
    val appender = ListAppender<ILoggingEvent>().apply { context = logger.loggerContext; start() }
    val before = logger.level
    val additive = logger.isAdditive

    logger.level = level
    logger.isAdditive = false
    logger.addAppender(appender)
    try {
        block()
    } finally {
        logger.detachAppender(appender)
        logger.isAdditive = additive
        logger.level = before
        appender.stop()
    }
    return appender.list.toList()
}

internal val ILoggingEvent.fields: List<Pair<String, Any?>>
    get() = keyValuePairs.orEmpty().map { it.key to it.value }
```

Its KDoc states that it changes logback's process-wide state and restores it, so tests that use it run one after another.

`support/bottools/id/NameKind.kt`: `NameKind.ALL` gains a seventh row,
`row(EventName::class.java, { EventName(it) }, { EventName.parse(it) })`, with `@OptIn(ExperimentalBotToolsApi::class)` on
`ALL` and the two imports. The names' existing tests in the component, deterministic, gating and nonfunctional sets then
cover `EventName` with no change to their code. The KDoc that counts "the six names" counts seven, in `NameKind.kt` (lines 14
and 37) and in `NameComparisonTest`, `NameConstructorTest`, `NameParseTest` (two places), `NamesDeterministicTest`,
`NamesGatingTest` and `NamesNonFunctionalTest`. `NameConstantTest` stays: it is about the six companions of the `id`
package.

### 8.2 Component set

**`component/bottools/logging/EventCatalogueTest.kt`.** Its catalogues are private objects of the test class: `Declared`
(`FIRST = event("probe.first")`, `SECOND = event("probe.second")`), `Twice` (`probe.first` declared twice) and `Outside`
(`"Probe First"`). Each failing object is used by one case only, since a class initialises once.

| Case | Asserts |
|---|---|
| `a catalogue lists its names in the order they are declared` | `Declared.events` equals `listOf(FIRST, SECOND)`; `FIRST.value` is `probe.first` |
| `each read of the list is a copy that cannot change the catalogue` | two reads are not the same instance; after `(Declared.events as? MutableList<EventName>)?.add(EventName("probe.extra"))` the list is still `FIRST, SECOND` |
| `a name declared twice fails at class initialisation and at every later use` | reading `Twice.ONE` throws `ExceptionInInitializerError` whose cause is an `IllegalArgumentException` with the message `The event name probe.first is already in this catalogue`; reading it again throws `NoClassDefFoundError` |
| `a name outside the grammar fails with the names' message` | reading `Outside.ONE` throws `ExceptionInInitializerError` whose cause is an `IllegalArgumentException` with the message `The name is not valid: expected ` followed by `NameSyntax.expected(64)`; it does not hold `Probe` |

**`component/bottools/logging/EventFieldsTest.kt`.** Each case builds an `EventFields` with its internal constructor and reads
`entries` as a list of pairs and `mistakes`.

| Case | Asserts |
|---|---|
| `every id function writes its default key and the id's text` | `GuildId(42)`, `UserId(-1L)`, `ChannelId(3)`, `RoleId(4)`, `MessageId(5)`, `PluginId("reminders")`, `JobId("reminders.sweep")` give `guild.id` `42`, `user.id` `18446744073709551615`, `channel.id` `3`, `role.id` `4`, `message_id` `5`, `plugin.id` `reminders`, `job.id` `reminders.sweep`, all `String`; no mistake |
| `every id function takes a key in place of its default` | with `guild.source.id`, `user.target.id`, `channel.target.id`, `role.target.id`, `reply_id`, `plugin.other.id` and `job.other.id`, the entries have those keys, in that order |
| `counts are longs and a flag is a boolean` | `count("attempts", 3)`, `count("rows", 5_000_000_000L)`, `flag("dry_run", true)` give `3L`, `5000000000L`, `true` |
| `a duration is whole milliseconds under a key that ends in _ms once` | `elapsed` of 1500 microseconds gives `elapsed_ms` `1L`; `wait_ms` of 2 seconds gives `wait_ms` `2000L`; `retry.after` of 3 seconds gives `retry.after_ms` `3000L`; `forever` of `Duration.INFINITE` gives `forever_ms` `Long.MAX_VALUE` |
| `a text field holds the treated text within its limit` | `text("reason", "a\nb", 3)` gives `a\…` (the mark); 513 `a` give 510 `a` and the mark; 512 `a` stay whole |
| `a wrong key leaves its field out and says which field and why` | see below |

The last case makes these calls in order: `text("SECRET Key", "v")`, `count("attempts", 1)`, `count("attempts", 2)`,
`text("event.name", "forged")`, `text("message.length", "x")`, `text("event", "x")`, `user(UserId(1))`, `text("user", "x")`,
`text("user.id.kind", "x")`, `text("user.name", "fine")`, `text("message", "x")`, `count("a".repeat(65), 1)` and
`duration("", 1.milliseconds)`. The entries are `attempts` `1L`, `user.id` `1` and `user.name` `fine`. The mistakes are ten
texts, `field <n>, whose ` and a reason: "not valid" for fields 1, 12 and 13, and "equals another key" for fields 3, 4, 5, 6,
8, 9 and 11, each reason as [§5.2](#52-how-an-event-is-logged) words it.

**`component/bottools/logging/EventLogTest.kt`.** It holds a private extension
`EventFields.member(guild: GuildId, user: UserId)` that adds both ids.

| Case | Asserts |
|---|---|
| `each function logs one record at its level under the name of this file` | `debug`, `info`, `warn`, `error` give four records at DEBUG, INFO, WARN, ERROR, each with the one field `event.name` `probe.happened` and the logger name `com.spartanlabs.testing.component.bottools.logging.EventLogTest` |
| `a record carries the name first, then the fields in the order the block adds them` | see below |
| `a level that is off neither runs the block nor logs` | under `captureEvents(Level.INFO)`, `debug` with a block that sets a flag gives no record, and the flag is unset |
| `the block runs once, on the calling thread` | a counter in the block ends at 1; the block's thread is the test's |
| `a block that throws leaves the event logged with the fields so far and a warning after it` | a block of `count("attempts", 1)`, `check(false) { "block failed" }`, `flag("later", true)` gives an INFO record with `event.name` and `attempts`, then a WARN record with no field, the message of [§5.2](#52-how-an-event-is-logged) and a throwable whose message is `block failed` |
| `an Error thrown in the block reaches the caller and nothing is logged` | `assertFailsWith<NotImplementedError>` around a call whose block throws one; the capture is empty |
| `a wrong key is reported by its position, with no key and no value` | `text("SECRET Key", "token")`, `count("attempts", 1)`, `count("attempts", 2)` give the event with `event.name` and `attempts` `1L`, then two WARN records with the exact lines for field 1 and field 3 and no field |
| `a field set kept after the call changes no record` | after the block keeps its receiver, adding `two` to it leaves the record with `event.name` and `one` |
| `an extension function of a module adds the same fields to two events` | two events that call `member` each carry `guild.id` and `user.id` after `event.name` |
| `an appender that fails is reported and the call returns` | the captured records are one WARN, `The event probe.happened could not be logged`, with a throwable whose message is `the appender failed` |
| `a backend that fails at the level check leaves the call returning` | the call returns, and the filter was asked at least once, so the failure was real |

The record case calls `info(PROBE, "Something\nhappened", cause)` with every id of the table above, `count("attempts", 3)`,
`count("rows", 5_000_000_000L)`, `flag("dry_run", true)`, `duration("elapsed", 1500.microseconds)`,
`duration("wait_ms", 2.seconds)`, `duration("forever", Duration.INFINITE)` and `text("reason", "a\nb", 3)`. It asserts one
INFO record; the formatted message `Something\nhappened` with a literal backslash and `n`; a throwable that is the same
instance as `cause` (through `ThrowableProxy.throwable`); and the whole field list, `event.name` first and the fields in the
call's order with the values of `EventFieldsTest`.

The two failing backends are built in the test and removed in `finally`. The first is an appender on the logger
`com.spartanlabs`, at DEBUG and not additive, whose level and additivity are restored. `given` is a started `ListAppender`,
and the case reads its list:

```kotlin
private class FailingAppender(private val given: ListAppender<ILoggingEvent>) : Appender<ILoggingEvent> by given {
    override fun doAppend(event: ILoggingEvent) {
        if (!event.keyValuePairs.isNullOrEmpty()) error("the appender failed")
        given.doAppend(event)
    }
}
```

The second is a `TurboFilter` whose `decide` counts its calls and then throws, added to the logger context with
`addTurboFilter` and removed from its `turboFilterList`.

**`component/bottools/logging/LoggingSurfaceTest.kt`.** By reflection. A member's name is read up to the `-` of a mangled
name, names that hold `$` are left out, and parameter types are written by simple name.

| Case | Asserts |
|---|---|
| `the three classes declare exactly these public and protected methods` | `EventCatalogue`: `getEvents()`, `event(String)`. `EventLog`: `debug`, `info`, `warn`, `error`, each `(String, String, Throwable, Function1)`. `EventFields`: `guild`, `user`, `channel`, `role`, `message` as `(long, String)`; `plugin`, `job` as `(String, String)`; `count(String, int)`, `count(String, long)`, `flag(String, boolean)`, `duration(String, long)`, `text(String, String, int)` |
| `the emitter and the field set are final and the catalogue is abstract` | the modifiers; `EventLog`'s one public constructor takes a `Function0`; `EventCatalogue`'s one constructor is protected and takes nothing; none of the three has a public or protected field. `EventFields`' internal constructor shows as public in bytecode, so it is not asserted |
| `the event-name key is a constant` | a `private const val PINNED_KEY: String = EventName.KEY` compiles and equals `event.name` |
| `no signature or supertype of the package names a logging library` | over `EventName`, its companion, `EventCatalogue`, `EventLog` and `EventFields`: the generic superclass, interfaces, and the parameter, return and field types of public and protected members hold none of `io.github.oshai`, `org.slf4j` or `ch.qos.logback` |

### 8.3 Deterministic set

**`deterministic/bottools/logging/LogTextDeterministicTest.kt`.**

| Case | Asserts |
|---|---|
| `each worked example gives its listed text` | the 32 rows of [the worked examples](research/text-values.md#worked-examples), as a table of limit, input and output, each passed to `logText`; a "default" limit is passed as 512. Rows 6 and 7 differ: a backslash stays as it is, so `C:\temp` stays `C:\temp` and a typed backslash and `n` stay unchanged |
| `a text with no limit keeps its length` | `logText` of 10,000 `a` returns them all |
| `generated texts keep the invariants` | see below |

The generated case takes `java.util.Random(68)` and makes 200,000 texts of 0 to 13 pieces, each piece one of `a`, space, `"`,
backslash, U+000A, U+000D, U+0009, U+0000, U+001B, U+0085, U+2028, U+202E, U+2066, U+1F600, U+D800, U+DE00 and U+200D, with
a limit of `random.nextInt(16) - 2`. For each output:

- it holds at most `max(limit, 2)` code points;
- it holds no code point below 32, from 127 to 159, from U+2028 to U+202E, from U+2066 to U+2069 or from U+D800 to U+DFFF;
- it is `logText(text)`, or it ends in the mark, `logText(text)` starts with the rest of it, and `logText(text)` is longer
  than `max(limit, 2)`;
- when cut, the part before the mark is `logText` of some prefix of the input's code points, so nothing is split;
- treating it again with the same limit leaves it unchanged.

**`deterministic/bottools/logging/EventFieldKeysDeterministicTest.kt`.**

| Case | Asserts |
|---|---|
| `a key is accepted or refused beside the keys the record has` | for each row below: add the keys taken with `count`, then the key; accepted means it joins the entries with no mistake; refused means the entries are unchanged and the one mistake is of the row's kind |
| `a duration's key is checked as it is written` | `duration` under 61 `a` is accepted and under 62 `a` is not valid; `duration("wait", …)` after `count("wait_ms", 1)` clashes |
| `the library's own keys stand together and take no name a log format uses` | the seven id functions with their default keys, on one field set, are all accepted, and give the seven keys of [§5.3](#53-fields-and-keys). Neither they nor `EventName.KEY` is one of the bare names, and none of the seven starts with one of the first segments, that [`field-keys.md`](research/field-keys.md#wording-for-the-api-documentation) says to avoid |

`EventName.KEY` is left out of the first-segment check: it is the record's own key, the reason a caller's key does not start
with `event`.

| Keys taken | Key | Outcome |
|---|---|---|
| none | `poll.votes`, `a`, `a_b.c_2`, 64 `a`, `events`, `event.id`, `message_id`, `messages` | accepted |
| `user.id` | `user.name`, `user_id` | accepted |
| `poll.id` | `poll.option.id` | accepted |
| none | empty text, `Poll`, `poll votes`, `poll-votes`, `poll.`, `.poll`, `poll..id`, `poll__id`, `1poll`, 65 `a`, `poll.é` | not valid |
| none | `message`, `event.name`, `message.length`, `event`, `event.name.first` | equals another key |
| `poll.votes` | `poll.votes` | equals another key |
| `poll.id` | `poll` | equals another key |
| `poll` | `poll.id` | equals another key |
| `poll.option` | `poll.option.id` | equals another key |
| `a.b.c` | `a.b` | equals another key |

### 8.4 Gating set

**`gating/bottools/logging/EventLogGatingTest.kt`.**

| Case | Asserts |
|---|---|
| `an event of a catalogue is logged with its name and one field` | with a private catalogue holding `STARTED = event("smoke.started")`, `info(STARTED, "Started") { count("attempts", 1) }` gives one INFO record with the message `Started` and the fields `event.name` `smoke.started`, `attempts` `1L` |

### 8.5 Integration set

**`integration/bottools/logging/EventLogOutputIntegrationTest.kt`.** One record is captured from
`info(PROBE, "A panel failed")` with `guild(GuildId(42))`, `count("attempts", 2)`, `flag("dry_run", false)` and
`text("reason", "x\" event.name=\"config.loaded\nINFO forged")`. Each layout and the encoder are given the logger context and
started. The JSON encoder writes every value as text. In every case the output, less its final line separator, holds no line
feed and no carriage return.

| Case | Asserts |
|---|---|
| `the default layout prints every key-value on one line` | `TTLLLayout`: holds `event.name="probe.happened" guild.id="42" attempts="2" dry_run="false" reason="x" event.name="config.loaded\nINFO forged"` and ends in `A panel failed` |
| `a pattern with kvp prints the key-values` | `%-5level %logger{0} -- %kvp %msg%n` gives `INFO  EventLogOutputIntegrationTest -- ` then the same key-values, a space and `A panel failed` |
| `a pattern without kvp prints none` | `%-5level %logger{0} -- %msg%n` gives `INFO  EventLogOutputIntegrationTest -- A panel failed` |
| `the JSON encoder keeps each value one string` | `JsonEncoder`: holds `{"attempts":"2"},{"dry_run":"false"}`, `{"reason":"x\" event.name=\"config.loaded\\nINFO forged"}` and `"message":"A panel failed"` |

### 8.6 Nonfunctional set

**`nonfunctional/bottools/logging/EventLogNonFunctionalTest.kt`.**

| Case | Asserts |
|---|---|
| `events logged from eight threads each carry their own fields alone` | eight threads log 5,000 events each with `count("thread", …)` and `count("call", …)`; there are 40,000 records, each with exactly `event.name`, `thread`, `call`, and 40,000 distinct pairs |
| `no hostile text or message breaks its line on the default layout` | for each of `a\nb`, `a\r\nb`, `\u001b[31mred`, `a\u0000b`, `a\u0085b`, `a\u2028b\u2029c`, `abc\u202edef`, `\u2066a\u2069`, `a\uD800b` and `x" event.name="config.loaded\nINFO forged` (escapes as Kotlin writes them), as both message and text field: the `TTLLLayout` line holds no control character, nothing from U+2028 to U+202E or U+2066 to U+2069, and no surrogate |
| `no report holds a refused key or value` | `text("SECRET Key", "token-Zx9")`, `text("message.secret_zx9", "token-Zx9")`, `count("Token-Zx9", 1)` give the event with `event.name` alone and three reports; no record's `TTLLLayout` line holds `secret`, `token` or `zx9` in any case |
| `a text of a million code points costs no more than one just past the limit` | `logText(input, 512)` over 513 and over 1,000,000 `a`, compared as `NamesNonFunctionalTest` compares: batches of 10,000 calls, 20 warm-up rounds and 30 measured, the order alternating, and the smallest time of the long input at most 20 times that of the short one |

### 8.7 Sets this change does not use

End-to-end and user acceptance: no application journey changes, and the library logs no event that an operator could accept
yet.

### 8.8 What to run (R-1025)

Only what exercises the change; nothing that belongs only to an untouched module.

| Run | Why |
|---|---|
| `./gradlew :bottools-core:check` | the new tests, the names' tests with their new row, `apiCheck`, the detekt tasks, Dokka and the checks of what is published, `verifyNoLoggingBackend` among them |
| `./gradlew :bottools-core:gatingTest :bottools-core:componentTest :bottools-core:deterministicTest :bottools-core:integrationTest :bottools-core:nonfunctionalTest` | each new class has a result file under its set's `bottools-core/build/test-results/<task>/`, which catches a class in the wrong package |
| `./gradlew -p build-logic gatingTest --tests com.spartanlabs.testing.gating.bottools.buildlogic.RootScriptsAgreementGatingTest` | the two new pins |
| `./gradlew -p build-logic integrationTest --tests com.spartanlabs.testing.integration.bottools.buildlogic.KotlinLibraryConventionIntegrationTest` | logback's new place, in a nested build |
| `./gradlew :bottools-data-sqlite:compileTestKotlin :bottools-stats:compileTestKotlin` | these test sources compile against the changed convention |
| `./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate` | the new sources and the `logging` package page fold into the umbrella's jars and the root's API reference |

**Not run, and why.** The tests of `bottools-data-sqlite` and `bottools-stats`: their sources are unchanged and they log
nothing; the compile is the proof. `bottools-http`, `bottools-plugins` and `bottools` have no test sources. The other
build-logic classes: their samples name no logback type, and the classpaths and metadata they assert do not change.

**Not automated.** That a second module logs through `EventLog` with no logging library on its compile classpath; the surface
test pins the signatures that would break it. How Spring Boot, Elasticsearch and OpenSearch take a record. How the Dokka
pages and the README read.

---

## 9. Risks and edge cases

- **A block must not block.** It runs on the calling thread before the event is logged, and it cannot suspend. A block that
  waits all the same and is interrupted loses the interrupt: the `InterruptedException` is caught and reported, and the
  thread's interrupt status, which the waiting call cleared, is not set again.
- **Cancellation.** A `CancellationException` thrown inside the block is caught and reported too. The coroutine stays
  cancelled and sees it at its next suspension point.
- **Caller data.** A pattern's `%C`, `%M` and `%L` name the emitter, not the caller. The logger name is the caller's file.
- **A value that imitates a field, and an exception's raw message** ([§5.4](#54-the-treatment-of-a-text)).
- **A store that was not examined** may refuse a key. A caller can give another key, for an id field too.
- **The key rule sees one record.** It cannot see two events that give one key two types, or a key that meets a name the
  backend or its encoder writes itself.
- **A text field cannot be proved free of a person's name or a secret.** The types keep entities and secrets out of the other
  functions; what goes into `text` is the caller's to hold to.
- **Any `EventName` can be logged,** in a catalogue or not. A catalogue lists what a module declares, not what it logs.
- **The capture helper changes process-wide state.** Tests that use it cannot run in parallel.
- **The compiler is a release candidate,** and how the logger is named comes from how it compiles a lambda
  ([§3](#3-assumptions)). One case asserts the name.
- **Cost of a level that is off.** The level check and the caller's lambda object; the functions are not inline.
- **Consumers gain two runtime dependencies,** kotlin-logging 8.0.7 and slf4j-api 2.0.19. JDA already brings slf4j-api at that
  version. slf4j 2 ignores a backend made for slf4j 1.7 and discards the records
  ([`logging-backend-check.md`](../../3-phase-1-build-skeleton/research/logging-backend-check.md#3-findings) F2).
- **The startup line.** kotlin-logging prints it at the first logger, which the README covers.
- **Compatibility.** Nothing public is removed or changed, and nothing is added outside the Experimental tier. No other
  repository is affected.

---

## 10. Version control

- **Branch:** `feat/issue-68-logging-events`, cut from `main`. No commit sequence is proposed here.
- **Changes that land together as one coherent unit:** `feat(core): add named logging events`, with stages s1 to s7: the
  build change and its two tests, the five main files, core's tests and support, and the three repository documents. The build
  change lands with the first code that needs it. This plan, `consequences.md` and the dated note in the phase design's
  [§13.1](../architecture.md#131-the-units) ride with it.
- **Not carried into this unit of change:** the generated board files the working tree holds, which are never edited by hand:
  `docs/plans/board.js`, `docs/plans/board.json` and `docs/plans/index.html`; and the `dashboard.html`, `plan.js` and
  `plan.json` of `docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/`, of its `67-text-codecs/` folder and of this
  unit's folder, `68-logging-events/`.

---

## 11. Interfaces with sibling units

**Consumed.**

- **#66 `ids-and-names`** (landed): `NameSyntax.NAME_MAX_LENGTH`, `NameSyntax.isValid(text, maxLength): Boolean`,
  `NameSyntax.expected(maxLength): String`, `NameSyntax.requireValid(text, maxLength)` and
  `NameSyntax.parse(text, maxLength, make): Result<T>`; `toString()` of the five ids; `value` of `PluginId` and `JobId`.
- **#64 `failure-foundations`** (landed): `ValueFormatException(expected: String)`, built by `NameSyntax.parse`.
- **#65 `test-fixtures-packaging`** (landed): its convention for test fixtures, which the capture helper moves to later.
- **#67 `text-codecs`** (landed): nothing.

**Provided.** All Experimental, in `com.spartanlabs.bottools.logging`:

```kotlin
public value class EventName(public val value: String) : Comparable<EventName> {
    public companion object {
        public const val KEY: String = "event.name"
        public fun parse(text: String): Result<EventName>
    }
}

public abstract class EventCatalogue protected constructor() {
    public val events: List<EventName>
    protected fun event(name: String): EventName
}

public class EventLog(source: () -> Unit) {
    public fun debug(event: EventName, message: String, cause: Throwable? = null, fields: EventFields.() -> Unit = {})
    public fun info(event: EventName, message: String, cause: Throwable? = null, fields: EventFields.() -> Unit = {})
    public fun warn(event: EventName, message: String, cause: Throwable? = null, fields: EventFields.() -> Unit = {})
    public fun error(event: EventName, message: String, cause: Throwable? = null, fields: EventFields.() -> Unit = {})
}

public class EventFields internal constructor() {
    public fun guild(id: GuildId, key: String = "guild.id")
    public fun user(id: UserId, key: String = "user.id")
    public fun channel(id: ChannelId, key: String = "channel.id")
    public fun role(id: RoleId, key: String = "role.id")
    public fun message(id: MessageId, key: String = "message_id")
    public fun plugin(id: PluginId, key: String = "plugin.id")
    public fun job(id: JobId, key: String = "job.id")
    public fun count(key: String, value: Int)
    public fun count(key: String, value: Long)
    public fun flag(key: String, value: Boolean)
    public fun duration(key: String, value: Duration)
    public fun text(key: String, value: String, maxLength: Int = 512)
}
```

- **#72 `configuration`:** the catalogue for `CoreEvents`, the emitter, a larger `maxLength` for a field that needs one, and
  `captureEvents` with `ILoggingEvent.fields` for the canary test. `CoreEvents` carries `@ExperimentalBotToolsApi` itself, as
  every public object or nested class built on these types does in this library, or `apiCheck` fails. The README's sentence
  that the library logs no event of its own goes with the first one it logs.
- **#7, the runtime:** `plugin`, `job`, and `text("failure.kind", …)`.
- **#5, #6 and #9:** the emitter, field extensions and catalogues of their own. A module that logs only named events declares
  no logging library. One that also writes plain lines declares kotlin-logging and slf4j-api as `implementation`.
- **The ABI dump.** The documents of #66 and #67 say this unit grows `bottools-core.api`. It does not
  ([§6.8](#68-the-abi-dump-and-the-version)), so it needs no order with the units that regenerate the dump.

---

## 12. Sequencing and follow-ups

The stages run in the order of [§5.5](#55-stages). [`consequences.md`](consequences.md) and the as-built record are written
with the work.

Left for later, beside what [§4](#4-non-goals) names with its owner:

- The events graduate from Experimental once a consumer has built against them, recorded in the changelog.
- The move to Kotlin 2.5.0, due before the first release
  ([the build skeleton's follow-ups](../../3-phase-1-build-skeleton/consequences.md#6-follow-ups)), runs the case that pins the
  logger name again.

---

## 13. Considerations

None.
