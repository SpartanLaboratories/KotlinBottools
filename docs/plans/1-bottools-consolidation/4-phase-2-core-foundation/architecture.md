# Phase 2 — Core foundation: systems design

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#4](https://github.com/SpartanLaboratories/KotlinBottools/issues/4),
  *"Phase 2 — Core foundation: ids, failures, settings, storage ports and configuration"*, a sub-issue of
  [#1](https://github.com/SpartanLaboratories/KotlinBottools/issues/1) and unit 2, `core-foundation`, of the parent design
  ([`../architecture.md` §14](../architecture.md#14-decomposition)).
- **What this document is:** the systems design of `bottools-core`'s foundation. It names the systems, what each owns, the
  seams between them, their tiers, and the units the work is cut into. File lists, full signatures, per-function error
  handling and the test matrix belong to the plans written from it.
- **Status:** systems design — implementation plans to follow, one per unit of [§13](#13-decomposition).
- **Parent documents:** [`../architecture.md`](../architecture.md) (the grand design), [`../roadmap.md`](../roadmap.md)
  (Phase 2) and [`../consequences.md`](../consequences.md). The points of the parent this design changes are listed in
  [§11](#11-amendments-to-the-parent-design).
- **Evidence:** [`research/README.md`](research/README.md) holds the questions, the verification results and the summary;
  each `research/<topic>.md` file holds the detail. The earlier findings this design also rests on are in
  [`../research/`](../research/README.md) and
  [`../3-phase-1-build-skeleton/research/`](../3-phase-1-build-skeleton/research/README.md).
- **Baseline:** `main` at `400f9d2`. Code, and the parent documents in [§11](#11-amendments-to-the-parent-design), are
  cited as `path:line` at that commit.
- **Rules applied:** stability tiers (R-131), open-ended library design (R-132), logging (R-30), the named test sets
  (R-12), documentation levels (R-11) and planning documents (R-138).

---

## 1. Requirements

### 1.1 What the unit must achieve

`bottools-core` gains the foundation every later unit compiles against:

- **Ids.** `GuildId`, `UserId`, `ChannelId`, `RoleId` and `MessageId`, and the validated names the ports key data by.
- **Failures.** `BotToolsException` and the failure kinds of this unit's systems.
- **`Result` helpers and `suspendCatching`.** Public functions of `bottools-core`, for the library's other modules, for
  applications such as MagicBot and for plugin authors, with full KDoc and tests in core.
- **`Setting<T>` and its codecs.** One parsing vocabulary serves settings and configuration.
- **The storage ports,** complete for every operation the parent design names and for the flows of its §8.3 to §8.5, with
  `InMemoryStorage` and one port contract suite that the SQLite storage later runs unchanged.
- **Configuration.** `Secret`, `BotConfig` with every field and start-up validation the parent's §7.2 lists, and a public
  reader: typed lookups over the environment and a properties file, the `_FILE` form for secrets, and every problem
  collected. An application declares its own keys under its own prefix and gets one problem list covering its keys and
  the library's. `BotConfig.load` is built on the same machinery.
  - `BotConfig` is JDA-free: privileged intents are held as names.
  - The key prefix is a parameter of `load`.
  - The environment wins over the properties file, and the token is never read from the file.
  - Unknown keys are logged as warnings, not returned.
- **Logging events.** The list of event names lives in core, and later units add names to it.
- **Implementing a port needs an opt-in,** through the marker `ExperimentalForInheritanceBotToolsApi`.
- **The version** stays `1.0.0-SNAPSHOT`, which the modules already publish at
  (`build-logic/src/main/kotlin/BotToolsBuild.kt:45`).

Constraints the build already holds, which apply as they stand:

- Each test or logging library is declared with the first code that needs it: `kotlinx-coroutines-test`, kotlin-logging
  8.0.7 and slf4j-api 2.0.19 by units of this design, and MockK by a later unit ([§7.11](#711-build-changes)).
- The build stays on Kotlin 2.5 at language and API version 2.5, with the Kotlin Gradle plugin at 2.5.0-RC. The build
  accepts detekt 2.0.0-alpha.6's reduced accuracy on language features that exist only from 2.5.
- No documented class inherits, from a class in another module, a private member whose type comes from that module's
  `implementation` dependency (Dokka 2.3.0's regression 4620). Loggers are top-level `private val`s.
- No Kotlin context parameter appears in a public signature.
- The conventions in `build-logic`, with their seven test-set tasks, apply unchanged except where
  [§7.11](#711-build-changes) says otherwise.

### 1.2 Acceptance criteria

1. The port contract suite passes against `InMemoryStorage` in the component set.
2. `BotConfig.load` returns every configuration problem in one `Result`.

---

## 2. Current state

### 2.1 The repository

- **The module.** `bottools-core`'s only main sources are the two stability markers in
  `com.spartanlabs.bottools.annotation`: `@ExperimentalBotToolsApi`
  (`bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation/ExperimentalBotToolsApi.kt:27`,
  `@RequiresOptIn(level = ERROR)`, binary retention) and `@SupportedExtension` (`…/annotation/SupportedExtension.kt:20`).
  Its ABI dump holds those two declarations (`bottools-core/api/bottools-core.api:1`). It declares `api` JDA and
  kotlinx-coroutines, and `implementation` jda-ktx (`bottools-core/build.gradle.kts:7`).
- **The other modules.** `bottools-data-sqlite`, `bottools-http`, `bottools-stats` and `bottools-plugins` declare
  `api(project(":bottools-core"))` (`bottools-data-sqlite/build.gradle.kts:6`) and hold no main code.
- **The library convention** (`build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts`): explicit API mode (line
  23), language and API version 2.5 (lines 26–27), the validator with `ExperimentalBotToolsApi` in `nonPublicMarkers`
  (line 42), one type-resolving detekt task per Kotlin compilation joined to `check` by name (lines 54–57), JUnit 5 with
  kotlin-test (lines 62–64), logback as `testRuntimeOnly` (line 67), and the seven test-set tasks over the `test` source
  set's classes (line 72), each selecting `com.spartanlabs.testing.<set>.bottools`
  (`build-logic/src/main/kotlin/BotToolsBuild.kt:152`).
- **The published-library convention** (`build-logic/src/main/kotlin/bottools.published-library.gradle.kts`): Dokka with
  `failOnWarning` and `reportUndocumented` (lines 74 and 79), and `verifyJavaFloor`, `verifyNoLoggingBackend` and
  `verifyReleasableMetadata` joined to `check` (lines 91–106). The no-backend check reads each module's
  `runtimeClasspath` (line 99).
- **detekt.** `config/detekt/detekt.yml:5` switches `SuspendFunSwallowedCancellation` on. The convention's integration
  test holds the rethrow-first shape as its compliant fixture
  (`build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektSuspendFunSwallowedCancellationIntegrationTest.kt:236`).
- **The version catalog** (`gradle/libs.versions.toml`) has entries for JDA, jda-ktx, kotlinx-coroutines-core and
  kotlinx-serialization-json, and none for kotlin-logging, slf4j-api, MockK or `kotlinx-coroutines-test`. No module
  applies `java-test-fixtures`.
- **The earlier codebase** sits in the unbuilt `legacy/` folder. The parts whose roles the new systems take are the
  token reading of `Bot` (`legacy/src/main/kotlin/bottools/main/Bot.kt:65`, a `key.txt` file), the XML data access of
  `KotGDP` and its `DataAccessPoint` (`legacy/src/main/kotlin/bottools/dataprocessing/KotGDP.kt:18`, `:98`), and the
  string-valued `PropertyCommand` and `TargetablePropertyCommand`
  (`legacy/src/main/kotlin/bottools/commands/PropertyCommand.kt:6`, `:31`).

### 2.2 Verified outside-world facts the design rests on

Each is established in the findings file named; [`research/README.md`](research/README.md#verification-results) records
what held when the claims were checked.

| Fact | Source |
|---|---|
| The `ensureActive`-first body of `suspendCatching` is the idiom kotlinx.coroutines 1.11.0 documents and the shape detekt's rule accepts. Six cancellation cases run across modules on Kotlin 2.5.0 and 2.5.0-RC give the results the contract states, and a real detekt 2.0.0-alpha.6 run reports no finding for the body and one for each broken variant | [`suspend-catching-and-result-helpers.md`](research/suspend-catching-and-result-helpers.md) §6; [`result-helpers-on-the-toolchain.md`](research/result-helpers-on-the-toolchain.md) F4, F5 |
| KT-92303 (a `suspend inline` function returning `Result`, called from another module, hands back a boxed `Result`) does not reach non-suspend `inline` helpers: 29 cross-module shapes pass while the issue's sample fails in the same builds | [`result-helpers-on-the-toolchain.md`](research/result-helpers-on-the-toolchain.md) F1–F3 |
| `Exception(message, cause, true, false)` gives a stackless instance whose cause keeps its frames, in explicit API mode at 2.5 | the same file, F6 |
| `@SubclassOptInRequired` is stable at Kotlin 2.5, does not apply to a `fun interface`, and does not propagate to sub-interfaces. The validator 0.18.2 keeps a gated interface in the dump and records nothing of the gate | [`implementation-opt-in-and-binary-surface.md`](research/implementation-opt-in-and-binary-surface.md) F1–F3 |
| The JVM name of a method that takes a value-class id embeds a hash of the id class's qualified name | the same file, F5 |
| MockK 1.14.13 mocks a port method written `suspend fun …: Result<T>` | the same file, F7 |
| `kotlin.time.Instant`, `Clock` and `Duration` need no opt-in at API version 2.5, and their conversions to `java.time` are in `kotlin-stdlib` | [`time-types.md`](research/time-types.md) F1, F2 |
| `Duration.parseOrNull` reads `10s`, `1h 30m` and `PT1H30M`, and also accepts `Infinity` and negative values | [`result-helpers-on-the-toolchain.md`](research/result-helpers-on-the-toolchain.md) F8 |
| The compiler rejects a suspension point inside `synchronized` | [`storage-port-shapes.md`](research/storage-port-shapes.md) F6 |
| Text order differs between Kotlin's `String.compareTo` and SQLite's default collation for characters outside the Basic Multilingual Plane | the same file, F11 |
| With `java-test-fixtures` applied, vanniktech maven-publish 0.37.0 adds three test-fixtures variants to the publication, and no existing check fails when they reach the `.module` file and the POM. Explicit API mode, Dokka and the validator skip the `testFixtures` compilation; detekt gets a `detektTestFixtures` task | [`contract-suite-packaging.md`](research/contract-suite-packaging.md) F2–F7 |
| kotlin-logging 8.0.7's event builder, given a payload, takes slf4j 2's fluent path with one key-value per entry, and logback's default layout prints key-values | [`logging-events.md`](research/logging-events.md) F1, F3 |
| slf4j binds one provider and treats the choice between two as random | `LoggerFactory.bind()` in slf4j-api at `v_2.0.19`, and slf4j's error-codes page, as [`research/README.md`](research/README.md#verification-results) records them |
| JDA 6.7.0's `GatewayIntent` documents three privileged intents: `GUILD_MEMBERS`, `GUILD_PRESENCES` and `MESSAGE_CONTENT` | `net.dv8tion.jda.api.requests.GatewayIntent` at `v6.7.0` |

---

## 3. Assumptions

| Assumption | If it turns out false |
|---|---|
| A library built on one Kotlin version and called from a module built on another behaves as the same-version probes did. The helpers' bodies hold no suspension point | The cross-module guard of [§7.2](#72-failure-model-and-result-helpers) fails on the version change, and the helper concerned becomes non-inline before `1.0.0` |
| KT-92303's trigger is limited to `suspend inline` functions that return `Result`. The library publishes none | A second failing shape shows in the cross-module guard, and the shape leaves the public API |
| kotlinx.coroutines' stack-trace recovery leaves a stackless failure usable | Failures gain a recovered trace in debug mode only; no contract changes |
| `@Suppress("TooGenericExceptionCaught")` on `suspendCatching` passes this repository's full `check` as it passed a scratch build | The rule gets a scoped `excludes` entry in `config/detekt/detekt.yml` instead |
| detekt 2.0.0-alpha.6 offers `ForbiddenImport` and `ForbiddenMethodCall` | The two guards (the `java.time` names, and `mapCatching` and `recoverCatching`) are tests over the sources instead |
| The defaults of the four timeouts (10 s grace, 5 s cancel, 10 s JDA, 2 min ready) suit a small bot | Only the default values change, when the runtime unit measures them |
| An application builds against the configuration reader before `1.0.0`, so its shape is proven while it can still change | The reader ships `1.0.0` Experimental and graduates in a feature release |

---

## 4. Non-goals

- **No runtime, command model, SQLite storage or HTTP surface.** They are units 3 to 6a of the parent design.
- **No registry of settings, plugins, jobs, subscription kinds or event catalogues.** The runtime owns the registries; core
  ships the types they hold.
- **No constant for a name another module owns.** `GameId.Dota2`, a subscription kind or a plugin's id is defined by the
  module that owns it.
- **No clock type.** Ports take an explicit `now`, and wherever a clock is injected later it is `kotlin.time.Clock`.
- **No configuration library, `kotlin-reflect`, kotlinx-datetime or compiler plugin,** and no kotlinx-serialization type on
  core's API.
- **No reverse mapping from environment names to keys,** relaxed binding, profile or placeholder substitution, `.env`
  reading, hot reload or nested configuration objects.
- **No `mapFailure` helper** until a second call site exists, and no suspending `inline` helper.
- **No published test fixtures.** Publishing them is unit 18 of the parent design.
- **No move of the Kotlin, Dokka or detekt pins.** Each is a follow-up of the build skeleton
  ([its consequences §6](../3-phase-1-build-skeleton/consequences.md#6-follow-ups)).
- **No edit to `legacy/`.**

**Follow-ups this design leaves, each with its owner:**

- **MockK** is declared by the first later unit whose tests mock a collaborator, at 1.14.13 or newer. In the parent's
  order that is the command model (#5); a unit that needs no mock passes it on under the same rule.
- **The event-capture test helper** moves from core's test sources to core's test fixtures with the first module outside
  core that asserts an event (the SQLite storage, #6, or the WebTools adapter, #9).
- **The runtime's event names** (`plugin.installed`, `intents.resolved`, `shard.ready`, `bot.ready`,
  `commands.registered`, `job.degraded`, `job.recovered`, `bot.stopped`, `bot.failed`) join `CoreEvents` with the code
  that emits them (#7).
- **Graduation of port implementation** to a Supported Extension, once the SQLite storage and an application have built
  against the ports ([§10](#10-extension-and-stability)).
- **Graduation of the configuration reader and of the logging events,** each recorded in the changelog when a consumer
  has built against it.

> **Dated note, 2026-12-28 — the command model** ([`../5-phase-3-command-model/architecture.md`](../5-phase-3-command-model/architecture.md#113-the-phase-before-this-one-and-the-roadmap-of-bottools-and-magicbot)).
> **Here:** MockK is declared by the first later unit whose tests mock a collaborator. **Now:** The unit
> `jda-adapters` of #5 declares it.

---

## 5. Module and package layout

### 5.1 Packages

Everything is in `bottools-core`. The contract suite is in the module's unpublished `testFixtures` source set.

```
com.spartanlabs.bottools.annotation   The two existing markers, and ExperimentalForInheritanceBotToolsApi.
com.spartanlabs.bottools.failure      BotToolsException; ValueFormatException.
com.spartanlabs.bottools.result       foldFailure, flatMap, recoverFailure, suspendCatching.
com.spartanlabs.bottools.id           GuildId, UserId, ChannelId, RoleId, MessageId; the names SubscriptionKind, GameId,
                                      AccountKind, PluginId, JobId, SettingKey; the shared grammar (internal).
com.spartanlabs.bottools.text         TextParser, TextCodec, TextCodecs.
com.spartanlabs.bottools.setting      Setting<T>; typed access to GuildSettingStore.
com.spartanlabs.bottools.storage      The six ports and their value types; StorageException and its kinds;
                                      ErasureReport and DataSetName; InMemoryStorage; the page helpers.
com.spartanlabs.bottools.config       Secret; ConfigFailure, ConfigProblem; the reader; BotConfig and its values.
com.spartanlabs.bottools.logging      EventName, EventCatalogue, CoreEvents, EventLog, EventFields.

com.spartanlabs.testing.support.bottools.storage    The contract suite (testFixtures), selected by no test-set task.
com.spartanlabs.testing.<set>.bottools.<package>    Tests, by set (test).
```

`result`, `text` and `logging` are new package roots beside those the parent names
([§11](#11-amendments-to-the-parent-design)).

### 5.2 Dependency direction

```mermaid
graph TD
    annotation[annotation<br/>markers]
    failure[failure<br/>BotToolsException · ValueFormatException]
    result[result<br/>helpers · suspendCatching]
    id[id<br/>ids · names]
    text[text<br/>TextParser · TextCodec · TextCodecs]
    setting[setting<br/>Setting · typed access]
    storage[storage<br/>ports · kinds · InMemoryStorage]
    config[config<br/>Secret · reader · BotConfig]
    logging[logging<br/>EventName · EventLog]
    suite[[testFixtures<br/>contract suite]]
    kl[(kotlin-logging 8.0.7<br/>slf4j-api 2.0.19<br/>implementation)]
    co[(kotlinx-coroutines-core<br/>api)]

    result --> failure
    result --> co
    id --> failure
    text --> failure
    text --> id
    storage --> failure
    storage --> id
    storage --> annotation
    storage --> co
    setting --> text
    setting --> id
    setting --> storage
    logging --> id
    logging --> annotation
    logging -.-> kl
    config --> failure
    config --> text
    config --> id
    config --> logging
    config --> annotation
    suite --> storage
```

Solid edges are compile dependencies between packages, dotted edges `implementation` libraries. There are no cycles:
`ValueFormatException` sits in `failure`, not in `text`, so that the names in `id` can fail with it while the id codecs in
`text` depend on `id`. No package of this unit names a JDA type. No package depends on `config` or `setting`, and
`storage` depends on neither `text` nor `logging`.

### 5.3 What the unit exposes, and at which tier

| Stable Core | `@SupportedExtension` | Experimental | Internal |
|---|---|---|---|
| `ExperimentalForInheritanceBotToolsApi`; `BotToolsException`, `ValueFormatException`; `foldFailure`, `flatMap`, `recoverFailure`, `suspendCatching`; the five ids and the six names; `TextCodecs`; `Setting<T>` and its typed access; the six ports to call, and their value types; `StorageException` and its six kinds; `ErasureReport`, `DataSetName`; `InMemoryStorage`; `Secret`, `BotConfig`, `BotConfig.Builder`, `build`, `load`, `ConfigFailure`, `ConfigProblem`, `ShardTotal`, `ShardSelection`, `CommandRegistration`, the privileged-intent names | `TextParser`, `TextCodec` | behind `@ExperimentalBotToolsApi`: the reader (`ConfigKey`, `ConfigSchema`, `ConfigInputs`, `ConfigValues`, `ConfigReport`, `ConfigProperties`, `BotConfig.keys`, `BotConfig.from`), the logging events (`EventName`, `EventCatalogue`, `CoreEvents`, `EventLog`, `EventFields`) and the `Flow` page helpers; behind `ExperimentalForInheritanceBotToolsApi`: implementing a port | the names' grammar, `BotConfig`'s rule functions, the unknown-key computation, `InMemoryStorage`'s state |

[§10](#10-extension-and-stability) gives the reason for each.

### 5.4 Third-party libraries

| Library | Version | Scope | Arrives with |
|---|---|---|---|
| `org.jetbrains.kotlinx:kotlinx-coroutines-test` | 1.11.0, on the catalog's coroutines version | `testImplementation` of `bottools-core` and of `bottools-data-sqlite`; later `testFixturesApi` of `bottools-core` | the tests of `suspendCatching` and the cross-module guard; then the contract suite |
| `io.github.oshai:kotlin-logging-jvm` | 8.0.7 | `implementation` of `bottools-core` | the event emitter |
| `org.slf4j:slf4j-api` | 2.0.19 | `implementation` of `bottools-core` | the event emitter |
| `ch.qos.logback:logback-classic` | 1.6.7 (unchanged) | moves from `testRuntimeOnly` to `testImplementation` in the library convention | the tests that capture events |
| JUnit BOM with `junit-jupiter-api`, `kotlin-test` | the convention's pins | `testFixturesApi` of `bottools-core` | the contract suite |
| MockK | 1.14.13 or newer | — | no unit of this design ([§4](#4-non-goals)) |

No published runtime classpath gains a logging backend, so `verifyNoLoggingBackend` is unaffected.

---

## 6. System inventory

| System | One-sentence responsibility | Package |
|---|---|---|
| Stability markers | Say which seams may change and which may be implemented, through opt-in markers the compiler enforces | `annotation` |
| Failure model and `Result` helpers | Give every expected failure one stackless base and give callers the few functions that handle a `Result` safely, including around suspend calls | `failure`, `result` |
| Ids and names | Type every Discord snowflake and every string-keyed name the library stores, with one grammar for names | `id` |
| Text parsing and codecs | Turn text into typed values, and typed values into stored text, with one grammar per value type | `text` |
| Settings | Type a stored guild setting and read and write it through the settings port | `setting` |
| Storage ports | Define the snowflake-keyed contracts every stored thing goes through, with their failure kinds | `storage` |
| `InMemoryStorage` | Implement every port in memory as the reference the contract is proved against | `storage` |
| Port contract suite | Prove one implementation of the ports against the contract, for any implementation | `testFixtures` |
| Configuration | Read typed configuration from the environment and a properties file, collect every problem, and hold the bot's start-up configuration | `config` |
| Logging events | Name the events the library logs and emit them with typed fields, hiding the logging library | `logging` |
| Build changes | Carry the libraries, the unpublished test fixtures and the guards the systems above need | `build-logic`, the version catalog |

The storage ports, `InMemoryStorage` and the contract suite are three parts of one system: the core half of the parent's
storage ([`../architecture.md` §7.3](../architecture.md#73-storage)), whose other half is the SQLite storage. Configuration
is the part of the parent's bot runtime that owns `BotConfig` and `Secret` (its
[§7.2](../architecture.md#72-bot-runtime)). The build changes extend the parent's build skeleton. The other systems are
new parts of `bottools-core`.

---

## 7. Systems

### 7.1 Stability markers

**Owns.** The third marker, `ExperimentalForInheritanceBotToolsApi`, beside the two that exist. It is shaped as WebTools'
`ExperimentalForInheritanceWebToolsApi` is: `@RequiresOptIn(level = ERROR)`, binary retention, `@MustBeDocumented` and an
empty `@Target()`, so it can only be the argument of `@SubclassOptInRequired` and of `@OptIn`.

**Must not own.** Any decision about which seam is gated; each system places its own seams.

**How the gate behaves.** Calling, passing and mocking a gated interface need no opt-in. Implementing one, delegating to
it with `by`, extending it with a sub-interface or subclassing it does. A gated seam is a plain `interface`, never a
`fun interface`. `InMemoryStorage` carries `@OptIn` on its class, as `SqliteStorage` and every test fake will; no
compilation opts in module-wide, so a fake that lacks it does not compile.

**Why a third marker.** `ExperimentalBotToolsApi` as the gate would let a module-wide opt-in to "this may change" silently
grant "this may be implemented". A Supported Extension with no opt-in could not take new abstract members in feature
releases, which the ports will.

**Guard.** The validator's dump does not record the gate, so a component test reads each gated type's class bytes and
asserts that the annotation and the marker are present. The listed marker's name (`BotToolsBuild.EXPERIMENTAL_MARKER`,
`build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts:42`) is not a prefix of the new one, and
`nonPublicMarkers` does not change: gated interfaces stay in the dump.

**Failure model.** None at run time; a missing opt-in is a compile error.

### 7.2 Failure model and `Result` helpers

**Owns.** The base of every expected failure, the failure kind for text that does not parse, and the functions that
handle a `Result`.

**Must not own.** Any system's kinds: `StorageException` belongs to storage and `ConfigFailure` to configuration, as
`HttpFailure`, `ProviderFailure` and the others belong to their modules. It defines no `Either` and no two-parameter
result type.

**The base.**

```kotlin
public abstract class BotToolsException protected constructor(message: String?, cause: Throwable? = null) :
    Exception(message, cause, true, false)
```

The protected four-argument constructor turns the stack trace off and keeps suppression on, and a cause keeps its own
frames. `abstract` keeps the base open to other modules, applications and plugins, and a bare instance has no meaning. A
failure kind is an open class unless the closed set is the contract. Messages carry constant text and named,
non-sensitive fields, never a secret or a key's text.

**`ValueFormatException`** is an open kind for text that does not parse. Its `expected` is a phrase for the person who
typed the text ("a whole number from 1 to 10"), and it never carries the input, so a secret's text cannot reach a
message.

**The helpers** are public, non-suspend `inline` functions that reach no non-public declaration:

- `foldFailure` narrows a failure to `BotToolsException` and rethrows any other, because it ends the chain and a foreign
  `Throwable` has nowhere to go;
- `flatMap` chains two `Result`s;
- `recoverFailure<F>` recovers one kind and passes every other failure through as a value.

An inline body is compiled into its caller, so these three commit the library to the public declarations their bodies
touch: `Result.fold` and `BotToolsException`. The standard library's `mapCatching` and `recoverCatching` are never used
with a suspending lambda, because both call `runCatching`; a guard bans them in library code.

> **Dated note, 2026-12-13 — `foldFailure` and a captured cancellation**
> ([`64-failure-foundations/plan.md`](64-failure-foundations/plan.md#143-foldfailure-and-a-captured-cancellation)).
>
> `foldFailure` throws a captured `CancellationException` as the cause of an `IllegalStateException`, so the coroutine
> that folds it fails instead of ending as if it had been cancelled, and rethrows every other failure that is not a
> `BotToolsException`, the same instance. Its body therefore also commits the library to `CancellationException` and
> `IllegalStateException`. A captured cancellation, an inner timeout's above all, is mapped to a failure kind before a
> chain ends in `foldFailure`.

**`suspendCatching`.**

```kotlin
public suspend fun <T> suspendCatching(block: suspend () -> T): Result<T>
```

It is non-inline, with no receiver form, and replaces `runCatching` around every suspend call. Its contract:

| Case | Result |
|---|---|
| The block returns a value | success |
| The block throws an `Exception`, `InterruptedException` included | failure, the same instance |
| A `CancellationException` while the calling coroutine is no longer active | the caller's cancellation propagates |
| A `CancellationException` while the caller is still active (an inner `withTimeout`, the `await` of a cancelled `Deferred`, one thrown with nothing cancelled) | failure, unchanged |
| An `Error` | never caught |

The body checks the caller's own job with `currentCoroutineContext().ensureActive()` as the first statement of its
`catch`, the exact form detekt's rule accepts. Two limits are part of its KDoc: a `Flow`'s `emit` is never wrapped, and a
captured `CancellationException` is never rethrown without `ensureActive()`. The function carries
`@Suppress("TooGenericExceptionCaught")` with a one-line reason, because catching every `Exception` is its contract.

It is non-inline for two reasons: a `suspend inline` function returning `Result` is the shape KT-92303 breaks across
modules, and a non-inline body can be corrected in a bug-fix release without recompiling callers.

**Tier.** Stable Core ([§10](#10-extension-and-stability)). The contract rests on the calling coroutine's own job
state alone, the one point every source agrees on, and the component tests pin each case of the table above.

**Guards.**

- A test in a second module calls each helper and `suspendCatching` with lambdas that really suspend. It is
  `bottools-data-sqlite`'s first test source, in its integration set and in the package of the existing linkage tests,
  `com.spartanlabs.testing.integration.bottools.linkage`. A test inside core cannot see a cross-module defect, so this
  one runs on every change of Kotlin version.
- The convention's detekt integration test gains the `ensureActive`-first shape as an accepted fixture and a broken
  variant as a reported one, so a detekt bump is tested against the shape the library ships.

**Failure model.** The system defines it for the rest: an expected failure is a `Result.failure` holding a stackless
`BotToolsException` subclass; a precondition violation by the calling code is an `IllegalArgumentException` thrown, never
a `Result`; cancellation always propagates.

### 7.3 Ids and names

**Owns.** The five ids, the six stored names, and the one grammar for names.

**Must not own.** Any constant for a name another module owns, any registry, or any JDA type. Converting to and from JDA
is one call each way through the public constructor and `value` (`GuildId(guild.idLong)`), so core needs no conversion
functions.

**The ids.** `GuildId`, `UserId`, `ChannelId`, `RoleId` and `MessageId` are `@JvmInline value class`es over `Long`,
printed unsigned. Their package and names are fixed by this unit: the JVM name of every port method that takes an id
embeds the id class's qualified name, so a later move breaks every such method.

**The names.** `SubscriptionKind`, `GameId`, `AccountKind`, `PluginId`, `JobId` and `SettingKey` are each a
`@JvmInline value class` over a validated string, `Comparable`, with the text as `toString()`.

- **One grammar,** shared with `EventName` ([§7.10](#710-logging-events)): one or more segments joined by `.`, each
  `[a-z][a-z0-9]*(_[a-z0-9]+)*`, at most 64 characters. One internal validator serves every name type, so there is one
  test and one message. The grammar can loosen in a later release and never tighten, because a stored name that no longer
  parses is unreadable.
- **Two ways in.** The public constructor serves literals in code and throws `IllegalArgumentException`.
  `parse(text): Result<…>` is the only path for stored or typed data; it never trims or folds case, and fails with
  `ValueFormatException`. A value class's check runs only through its constructor, so every storage adapter and the
  importer build names through `parse`.
- **Constants live with their owner,** as an extension property on the name's companion (`GameId.Companion.Dota2` in the
  module that owns Dota 2). A test in the owning module touches each constant, because an invalid literal fails at class
  initialisation.
- **`GameId`, `AccountKind`, `PluginId` and `JobId` are core types** because the ports key data by them: account links
  by game and account kind, key-value rows by plugin, job state by job. The modules that give them meaning (the stats
  framework, the plugin host, the job runner) define the values.

**Failure model.** A literal that breaks the grammar throws at construction. Data that breaks it is
`Result.failure(ValueFormatException)`; a store that meets an unparsable stored name returns `Corrupt`.

> **Dated note, 2026-12-22 — an id refuses `0`, and an owner constant fails when it is read**
> ([`66-ids-and-names/plan.md`](66-ids-and-names/plan.md#1-requirements),
> [§9](66-ids-and-names/plan.md#9-risks-and-edge-cases)).
>
> An id is never `0`: each id's constructor throws `IllegalArgumentException` for `0` and accepts every other `Long`, a
> negative one included. `0` is how JDA and the stored data mark an absent id, and BotTools models that absence in the
> type that needs it, never as an id, so code that turns text or stored data into an id maps a `0` to its absence before
> it constructs one; the id codecs of [§7.4](#74-text-parsing-and-codecs) reject `0` in text.
>
> Kotlin allows no initializer on an extension property, so an owner's constant on a name's companion is written with a
> getter, `public val GameId.Companion.Dota2: GameId get() = GameId("dota2")`, and an invalid literal throws
> `IllegalArgumentException` each time the constant is read, not at class initialisation. A getter that returns a private
> top-level `val` checks the literal once instead, at the initialisation of the file's class, where an invalid one fails
> with `ExceptionInInitializerError`. Either way the owning module's test that reads every constant catches it.

### 7.4 Text parsing and codecs

**Owns.** The one vocabulary that turns text into typed values, for configuration keys and for settings alike.

**Must not own.** Where text comes from or goes to (the reader and the settings port do), or kotlinx-serialization.

```kotlin
@SupportedExtension
public fun interface TextParser<out T : Any> {
    public fun parse(input: String): Result<T>
}

@SupportedExtension
public interface TextCodec<T : Any> : TextParser<T> {
    public fun encode(value: T): String          // the stored form: canonical, never changes for an existing value
    public fun decode(text: String): Result<T>   // reads the stored form only, strict
    override fun parse(input: String): Result<T> // what a person types; defaults to decode of the trimmed input
    public fun format(value: T): String          // what a person sees; defaults to encode
    public val expects: String                   // a phrase for help and errors
}
```

- **`TextParser`** is parse-only, a `fun interface` whose member set is final, so a lambda is a parser. Configuration
  keys take one.
- **`TextCodec`** adds the stored form. Every supplied codec is therefore also a parser, and a configuration key and a
  setting of one type read the same spellings. New members arrive only with defaults.
- **Contract.** Implementations are pure and thread-safe. `decode` and `parse` return a failure for every bad input and
  never throw. `decode(encode(v)) == v`. A failure states what was expected, never the input.
- **`TextCodecs`** supplies one codec per value type, each grammar defined once:

  | Value | Stored form | Also accepted by `parse` |
  |---|---|---|
  | text, with a maximum length | as is | surrounding whitespace is trimmed |
  | whole numbers, with a range | canonical decimal | a leading `+` |
  | booleans | `true` or `false` | `yes`, `on`, `1`, `enable`, `enabled`; `no`, `off`, `0`, `disable`, `disabled`; ignoring ASCII case |
  | durations, with a finite, positive range | `Duration.toIsoString()` | every form `Duration.parseOrNull` reads: `10s`, `1h 30m`, `PT1H30M` |
  | the five ids | unsigned decimal | the matching mention; `0` is rejected |
  | enums, over the caller's `Enum.entries` | the constant's name, or a wire name | any ASCII case |
  | lists of an element codec | elements joined by `,`, with `\,` and `\\` as escapes | whitespace around elements; an empty element is a failure |

  No factory is `reified`, and none is `inline`.

**Interactions.** `Setting<T>` holds a `TextCodec<T>`; `ConfigKey<T>` holds a `TextParser<T>`; `BotConfig`'s own value
types (the shard range, the registration scope) are parsers in `config` built on the same seam.

**Failure model.** `Result.failure(ValueFormatException)`. A parser that throws is a defect of the parser; the
configuration reader turns it into a problem for that key, and the typed settings access reports stored text that does
not decode as `Corrupt`.

> **Dated note, 2026-12-22 — a supplied codec refuses a value it cannot hold, and the surface of `TextCodecs` is fixed**
> ([`67-text-codecs/plan.md`](67-text-codecs/plan.md#1-requirements),
> [§5.2](67-text-codecs/plan.md#52-what-each-codec-reads-and-writes),
> [§5.6](67-text-codecs/plan.md#56-error-handling-signature-by-signature); as built,
> [`67-text-codecs/final-implementation.md`](67-text-codecs/final-implementation.md)).
>
> A supplied codec's `encode` and `format` throw `IllegalArgumentException`, with a message that never holds the value,
> for a value the codec cannot hold: a text that is blank or over its maximum; a number or duration outside its range; an
> enum constant outside the entries the codec was built over; a list whose size is outside its range, or one holding an
> element the element codec refuses or whose stored form is empty. A value read through `decode` or `parse` is always
> held, so a typed write through a supplied codec fails before anything is stored and needs no check of its own. A codec
> a consumer writes may refuse in the same way, and nothing requires it to.
>
> `TextCodecs` is exactly six properties, `boolean`, `guildId`, `userId`, `channelId`, `roleId` and `messageId`, and seven
> functions, `text(maxLength: Int)`, `int(range: IntRange)`, `long(range: LongRange)`,
> `duration(range: ClosedRange<Duration>)`, `enumeration(entries: List<E>)`,
> `enumeration(entries: List<E>, wireName: (E) -> String)` and `list(element: TextCodec<T>, size: IntRange)`, each
> returning a `TextCodec`, with every parameter required. The empty list is the empty text, held only when `size`
> includes `0`.
>
> Each factory throws `IllegalArgumentException` when it is called, never later, for an argument it cannot use: a
> `maxLength` below `1`; an empty range of whole numbers; a range of durations that is empty, whose lower bound is not
> above zero or whose upper bound is infinite; empty entries, a spelling that is blank or has surrounding whitespace, or
> two spellings equal ignoring ASCII case, a constant listed twice under one spelling included
> ([its consequences, §5](67-text-codecs/consequences.md#5-known-gaps)); an empty `size` or one starting below `0`. An
> exception that `wireName` throws propagates.
>
> A text is held when it has at least one character that is not whitespace and at most `maxLength` Unicode code points,
> as JDA counts Discord's limits, and it is stored as it is, its whitespace kept.

### 7.5 Settings

**Owns.** `Setting<T>`, and typed access to the settings port.

**Must not own.** The registry of settings, their descriptions or who may change one (the runtime's), or the storage of
their text (the port's).

- **`Setting<T : Any>`** is one final class: a `SettingKey`, a `TextCodec<T>` and an optional default. `hasDefault` and
  `defaultValue(): Result<T>` expose the default without a `T?`. Equality is identity: equality on the key would hide two
  codecs stored under one key, so the runtime's registry rejects a duplicate key instead.
- **Typed access** is four extension functions on `GuildSettingStore`, which stays text in and text out:
  - `read` returns the stored value decoded, or else the default, or else `NotFound`. Stored text that does not decode is
    `Corrupt`, never a silent fall back to the default;
  - `write` encodes and stores;
  - `readFormatted` and `writeParsed` take a `Setting<*>` and work in a person's text, for the administrator's commands
    and for the command model's `property<T>(setting)`.
- **Keys are stored contract.** A setting's key follows the names' grammar with its owner as the first segment
  (`reactionroles.default_role`). A new setting needs no migration, because storage holds encoded text.

> **Dated note, 2026-12-28 — the command model** ([`../5-phase-3-command-model/architecture.md`](../5-phase-3-command-model/architecture.md#113-the-phase-before-this-one-and-the-roadmap-of-bottools-and-magicbot)).
> **Here:** Typed access is four functions on `GuildSettingStore`, used by "the command model's
> `property<T>(setting)`". **Now:** `PersonalSetting<T>` and typed access to `PluginKvStore` stand beside them. The
> command model's form is `PropertyCommand<T>` and the five verbs.

**Failure model.** `NotFound` (no stored value and no default), `Corrupt` (stored text that does not decode),
`ValueFormatException` (typed text that does not parse), and whatever the port returns, unchanged.

> **Dated note, 2026-12-24 — what a typed write checks, what a typed read reports, and typed text that no store takes**
> ([`70-typed-settings/plan.md`](70-typed-settings/plan.md#53-the-check-of-a-typed-value) §5.3,
> [§5.4](70-typed-settings/plan.md#54-reading),
> [§5.6](70-typed-settings/plan.md#56-a-persons-text)).
>
> - **Every typed write, and the constructor of a `Setting` with a default, checks that the encoded value decodes
>   again,** for every codec. That goes further than [the note in §7.4](#74-text-parsing-and-codecs), by which a write
>   through a supplied codec needs no check of its own. One rule for every codec needs no mark on the supplied ones, and
>   a supplied list can hold a consumer's element codec.
> - **A `Corrupt` of the typed read** names the setting's key and carries the codec's failure as its cause.
> - **Typed text whose stored text no store takes,** one that holds U+0000 or an unpaired surrogate, is a
>   `ValueFormatException` of `writeParsed`. The same value given to `write` throws `IllegalArgumentException`.
> - **The package `setting` also uses `failure` and `result`,** two edges that the diagram of
>   [§5.2](#52-dependency-direction) does not show. Neither closes a cycle.

### 7.6 Storage ports

**Owns.** Six ports, their value types, their failure kinds, and the contract every implementation meets.

**Must not own.** Any JDA, `java.sql` or serialization type; a transaction, connection or cursor in a signature; a
transaction that spans a suspension point; a clock; a list of subscription kinds, games or plugins; a schema.

**The ports.** Each is a plain `interface` gated with `ExperimentalForInheritanceBotToolsApi`. Every method is `suspend`,
is one complete unit of work, and returns `Result<T>` written out in the method. A miss is `NotFound`; a list query
returns an empty list on success.

| Port | Keyed by | Operations |
|---|---|---|
| `AccountLinkStore` | user and game; the value is an account kind and the account as text | link (an upsert), unlink, read one, the links of a user, the links of a set of users for one game |
| `SubscriptionStore` | guild, channel, kind and target | subscribe (insert-or-keep, returning the stored row), unsubscribe, read one, the subscriptions of a guild (paged), the due subscriptions of a kind (paged), `recordSuccess`, `recordFailure` with a pause threshold, `pause`, `resume` |
| `GuildSettingStore` | guild and `SettingKey` | read, set (an upsert of encoded text), clear, all settings of a guild |
| `JobStateStore` | `JobId` | read, `recordStart`, `recordSuccess` with the next due time and the cursor, `recordFailure` returning the updated state, clear |
| `PluginKvStore` | plugin, owner and key | read, put, remove, `update(key, transform)`, the entries of a plugin (paged), the entries of a plugin in a guild (paged) |
| `UserDataEraser` | user, or guild | `eraseUser`, `eraseGuild`, each one atomic operation across every store |

**Paging.** A paged read returns `Result<List<T>>` and takes `after` and `limit`; there is no page type and no opaque
token.

```kotlin
public suspend fun subscriptionsDue(
    kind: SubscriptionKind, now: Instant, after: DuePosition? = null, limit: Int,
): Result<List<Subscription>>
```

- `after` is an exclusive position built from the last element received, usable after a restart.
- `limit` runs from 1 to a documented maximum; a value outside it is a precondition violation. A page shorter than
  `limit` is the last.
- Order is pinned: ids by their stored `Long`, instants by epoch milliseconds, text by UTF-8 byte order.
- A due read is most-overdue first, by `(nextPollAt, key)` through `DuePosition`. A row recorded during a scan then
  leaves the due set without shifting the others, and a tick that ends early on a rate limit does not starve the rows that
  sort last. Lists per guild and key-value scans go by key.
- Within one scan a row is returned at most once, and a row that stays in the filter for the whole scan is returned once.
- Bounded reads stay unpaged: the settings of a guild, the links of a user, the links of a given set of users.
- Cold `Flow` page helpers are extension functions on the ports, never members, so implementations cannot diverge.

**`update(key, transform: (String?) -> String): Result<String>`.** The transform is not `suspend`. It runs at most once,
exactly once when the call succeeds, and is never retried. A throwing transform propagates unchanged and writes nothing.
The call returns the stored value, and a removal is `remove`. A call from a cancelled coroutine applies nothing. Job
state and subscriptions use named transitions instead, and settings a plain upsert.

**Account links.** A link is keyed by user and game, and `link` is an upsert. Any user may link any account: a link
records a claim the provider has confirmed exists, not proof of ownership, so the store holds no uniqueness rule beyond
its key, and the importer can carry over every legacy link, two members who recorded one account included.

**Subscriptions.**

- **The kind** is an open validated name. Core holds no list of kinds: the module that polls a kind defines its constant
  and the helpers that build and read its keys. The parent's `MatchFeed`, `GameNews` and `Feed` are such helpers, in the
  stats framework and the feeds plugin.
- **The target** is bounded text the store gives no meaning to: an account owner's user id in decimal, an app id, a feed
  URL.
- **The subject** is the person a row is about, stored apart from the key: `Nobody` or `User(id)`. It is sealed because
  the closed set is what the column holds. Erasure deletes by subject, whatever the kind.
- **Each row stores its cursor and its health:** last poll, last success, a stored `nextPollAt`, consecutive failures,
  last error and paused. A due read needs the stored `nextPollAt`: with only `now` as its time argument the store can
  decide "due" only from an instant the caller stored. Due reads exclude paused rows.
- **`recordFailure` returns the updated row,** so the caller logs the first failure and the threshold without a second
  read.

**Plugin key-value rows.** The owner is a closed four-case value: global, guild, user or member. Keys are free-form
bounded text, not names, because a plugin's keys embed ids.

**Erasure.** `eraseUser` and `eraseGuild` return an `ErasureReport`.

- Its counts are keyed by `DataSetName`, a logical dataset name and never a table name: `core.account_links`,
  `core.subscriptions`, `core.guild_settings`, and `kv.<pluginId>`. An in-memory store has no tables, and a name a person
  sees in a confirmation must survive a table's renaming. `DataSetName` uses the names' segment grammar, with a length
  bound that fits `kv.` before any `PluginId`.
- A store's fixed datasets are always present, with zeros, so a missing key means a store was not covered.
- Reports merge with `plus`, which sums per key and has an `Empty` identity, so the store's report and each plugin's
  combine.

**Time.** Ports take an explicit `now: Instant` and carry `kotlin.time.Instant` fields. A time that may not have
happened yet (the last poll of a new subscription, a job's next due time before its first run) is a sealed two-case
value, never `Instant?`. The contract is stated in whole milliseconds, the precision SQLite stores.

**Value types** are final plain classes with written-out `equals`, `hashCode` and `toString`, never `data class`es, so
each can gain a property in a feature release.

**The failure kinds.** `StorageException` is abstract, with six open kinds:

| Kind | Means | Carries |
|---|---|---|
| `NotFound` | a miss | the dataset |
| `Conflict` | the call would break a constraint the implementation enforces; no port has a uniqueness rule beyond its key | the dataset and a reason |
| `Busy` | the one transient kind | how long the call waited |
| `SchemaTooNew` | the stored data is from a newer library | both versions |
| `Corrupt` | stored data that cannot be read | a detail |
| `Unexpected` | anything else | the cause |

An implementation raises one of the six or a subclass of one, never a bare `StorageException`, so a caller branches on
the six with an `else` and stays correct when another module adds a kind under one of them. No kind carries a key's
text, which can hold a secret. Through `InMemoryStorage` the reachable kinds are `NotFound`, and `Corrupt` from the
typed settings read; the others are the SQLite storage's to raise and test.

**Flows of the parent design.**

| Flow | Port calls |
|---|---|
| [§8.3](../architecture.md#83-a-tracker-tick-that-posts-a-match), a tracker tick | due subscriptions of the match kind, in pages; the links of the page's users for the game, made distinct by the tracker; after each post `recordSuccess` with the cursor; on a messenger failure `recordFailure` with the pause threshold |
| [§8.4](../architecture.md#84-a-feed-poll-that-posts-new-items), a feed poll | due subscriptions of the feed kind, in pages; a denied URL: `pause`; a 200 or a 304: `recordSuccess` with the validators in the cursor; a failure: `recordFailure`, which pauses the row in the same unit of work when the count reaches the threshold |
| [§8.5](../architecture.md#85-delete-my-data), delete-my-data | `eraseUser`, then each plugin's report, merged with `plus` |
| A guild leave | `eraseGuild` |
| `feeds list`, `feeds unsubscribe`, `track on` and `off` | the subscriptions of a guild, `unsubscribe`, `subscribe` |
| The importer | `subscribe` keeps a live row, so a rerun cannot reset a cursor; `link` and `set` are upserts |
| A job iteration | `recordStart`, then `recordSuccess` or `recordFailure`, whose returned count decides the level of `job.degraded` |

> **Dated note, 2026-12-23 — removals, stored texts, the due time after a failure, and job states**
> ([`69-storage-keyed-stores/plan.md`](69-storage-keyed-stores/plan.md#1-requirements),
> [§5.2](69-storage-keyed-stores/plan.md#52-rules-that-hold-for-every-store),
> [§5.4](69-storage-keyed-stores/plan.md#54-names-keys-and-values),
> [§5.5](69-storage-keyed-stores/plan.md#55-job-states),
> [§5.6](69-storage-keyed-stores/plan.md#56-order-and-pages)).
>
> - **A removal returns `Result<Boolean>`.** It succeeds either way, `true` when something was removed and `false` when
>   nothing was there. The removals are unlink, the clear of a setting and of a job, the key-value remove and
>   `unsubscribe`.
> - **Stored texts.** A key-value key's text and an account are 1 to 256 characters long, counted as Unicode code points.
>   Setting values, key-value values and job cursors have no length limit and may be empty. Any of these texts is refused
>   with `IllegalArgumentException` when it holds a broken surrogate pair or U+0000.
> - **`JobStateStore`'s `recordFailure(job, nextDueAt)`** stores the next due time together with the failure, so a bot that
>   restarts waits out the delay after a failure.
> - **Job states are the dataset `core.job_states`,** the name a job's `NotFound` carries. The datasets of an erasure report
>   stay as listed above.
> - **A paging position from the scan of another plugin or guild** is refused with `IllegalArgumentException`.

> **Dated note, 2026-12-24 — subscriptions: rows met again in a scan, the changes to a row, and its texts**
> ([`71-storage-subscriptions-and-erasure/plan.md`](71-storage-subscriptions-and-erasure/plan.md#53-the-values) §5.3,
> [§5.4](71-storage-subscriptions-and-erasure/plan.md#54-transitions),
> [§5.5](71-storage-subscriptions-and-erasure/plan.md#55-order-and-pages)).
>
> - **"At most once within a scan" does not hold for a row recorded during a due scan** with a next poll time that is
>   already due. The next poll time is part of the order of a due scan, so such a row is met again when its new place is
>   after the position. A row whose next poll time does not change, and that is neither paused nor removed, is returned
>   exactly once.
> - **`subscribe(key, subject, nextPollAt, cursor)`** takes the cursor a new row starts from, the empty text unless one is
>   given. A row that is there keeps its own, so an import carries over a cursor and a rerun cannot reset one.
> - **`resume(key, nextPollAt)`** takes the time of the next poll, as the two recordings do.
> - **The last error** is cleared by a recorded success and by a resume. A pause keeps its reason there.
> - **A change to a row that is not there** (`recordSuccess`, `recordFailure`, `pause` or `resume`) is `NotFound` of
>   `core.subscriptions` and makes none.
> - **Stored texts.** A target is 1 to 2048 characters long, counted as Unicode code points. A cursor, an error and the
>   reason of a pause have no length limit and may be empty. Any of these texts is refused with
>   `IllegalArgumentException` when it holds a broken surrogate pair or U+0000.
> - **A paging position from the due scan of another kind** is refused with `IllegalArgumentException`.

### 7.7 `InMemoryStorage`

**Owns.** One public final class that implements all six ports, for tests and for a bot that needs no durability.

**Must not own.** A clock (every time is passed in), persistence, or any behaviour the contract does not state.

- **One lock covers every store,** which is what makes `eraseUser` and `eraseGuild` atomic across stores. A port call, an
  erasure and a page read are each one critical section over sorted maps whose comparators implement the contract's
  order. No live view leaves the lock.
- **The lock is a JVM lock held with no suspension inside.** The compiler rejects a suspension point inside it, so the
  rule cannot be broken by mistake. A call checks the caller's cancellation before it enters.
- **Rejected:** compare-and-set on immutable state (a lost race reruns the transform, breaking "at most once", and the
  JDK has no persistent sorted map); a coroutine `Mutex` (nothing stops a suspension inside it); a single-lane dispatcher
  (a thread hop per call for no gain).

**Failure model.** `NotFound` for a miss; a precondition violation throws; a throwing transform propagates and leaves the
state untouched.

### 7.8 The port contract suite

**Owns.** The executable statement of the ports' contract, for any implementation.

**Must not own.** Any implementation, any assertion about one implementation's internals, or a place in a published
artifact.

- **Where.** `bottools-core` applies `java-test-fixtures`. The suite is in the `testFixtures` source set, in
  `com.spartanlabs.testing.support.bottools.storage`, a package no test-set task selects.
- **Form.** One abstract class per port, each with a protected abstract factory for the store under test and tests
  written as `fun name() = runTest { … }`, with no state shared between tests and no `delay`.
- **Run here** by concrete subclasses in `com.spartanlabs.testing.component.bottools.storage` against `InMemoryStorage`,
  under `componentTest`. **Run later** by `bottools-data-sqlite`, which declares
  `testImplementation(testFixtures(project(":bottools-core")))` and subclasses the same classes in its integration set.
- **What it pins beyond the happy paths:** ordering, including a character outside the Basic Multilingual Plane; a scan
  that records rows as it goes; page boundaries and the `limit` precondition; `update`'s once-only rule under concurrent
  increments; atomic erasure as a concurrent reader sees it, on real threads; the fixed keys of an erasure report, so the
  in-memory and SQLite reports are equal for equal data; that a real suspension does not change a returned `Result`.
- **The suite reads `bottools-core`'s `internal` declarations,** which the Kotlin plugin allows the `testFixtures`
  compilation. A separate unpublished module would lose that and carry the whole library convention.

### 7.9 Configuration

**Owns.** `Secret`; the configuration failure; the reader; `BotConfig`, its values, its keys and its start-up
validations.

**Must not own.** What an application does with its own keys; plugin and provider needs (constructor arguments); guild
settings (stored data); the mapping of an intent name to JDA, or the fallback when an intent is missing (the runtime's).

**`Secret`** is a final class over a `String`, because JDA takes the token as one. Its value is read through `expose()`.
`toString` is constant, equality is by value through `MessageDigest.isEqual`, and `hashCode` is constant. It is not a
`data class`, not `Serializable` and not a `CharSequence`. Its KDoc names the comparison and promises no timing
property of its own.

**The reader** is declared keys resolved in one pass.

```kotlin
val schema = BotConfig.keys + ConfigSchema.of(databasePathKey, openDotaKeyKey)
val values = schema.read(ConfigInputs(prefix = "MAGICBOT")).getOrElse { return Result.failure(it) }
val config = BotConfig.from(values)
val databasePath = values[databasePathKey]
```

- **`ConfigKey<T>`** carries a canonical name, a `TextParser<T>`, and whether it is required, defaulted or secret. There
  is no optional kind: a key whose absence means something has a default that says so.
- **`ConfigSchema`** combines the library's keys and an application's, with cross-field checks. A check runs only when
  every key it names resolved, so each cross-field problem that can be determined comes back in the same pass. A check
  reports its problems through a `ConfigReport`.
- **`ConfigInputs`** holds the prefix, the environment map, the properties map and the function that reads a secret
  file. All are values, so the reader is tested without the process environment or a file.
- **`ConfigProperties`** parses a properties file into the map `ConfigInputs` takes. Where the file is kept is the
  application's choice.
- **`read`** returns `Result<ConfigValues>`, from which each key's value is taken by its key. Its failure is one
  `ConfigFailure` listing every `ConfigProblem`, the application's and the library's together, in schema order and
  then check order. `ConfigFailure` and `ConfigProblem` name keys and variables as text, so no Experimental type
  reaches the signature of `load`.
- **The declared set is the point.** It is what makes unknown-key detection, collision detection and the secrecy rule
  possible before any value is read. A reading session cannot know the set in advance, and binding onto a constructor
  needs reflection or a compiler plugin.
- **The classes are final.** What differs between consumers is the parser, the inputs and the checks, and each is a
  parameter.

**Names map forward only.** A key is dotted lowercase segments in kebab case, the form an operator writes; it is not a
stored name and does not use the names' grammar.

| Form | Rule | Example, prefix `MAGICBOT` |
|---|---|---|
| Environment | the prefix, `_`, then the key with `.` and `-` replaced by `_`, in upper case | `MAGICBOT_SHUTDOWN_CANCEL_TIMEOUT` |
| Properties | the prefix in lower case, `.`, then the key | `magicbot.shutdown.cancel-timeout` |
| Secret | the environment form with `_FILE`, then the environment form; no properties form | `MAGICBOT_TOKEN_FILE`, `MAGICBOT_TOKEN` |

Two keys with one environment form, a secret's `_FILE` form included, throw when the schema is assembled. There is no
relaxed binding and no reverse mapping, because an environment name cannot be mapped back exactly.

**Resolution of one key.** The environment wins, then the file, then the default or a missing-key problem. A blank
value is not set. Values are trimmed, and a secret read from a file loses trailing line terminators only. `X` and
`X_FILE` both set is a problem that names both variables, never their values. There is one `read` per prefix.

**Unknown keys** are the names under the prefix that no declared key of the one read accounts for. Environment names are
compared by the upper-case prefix, ignoring case, and file keys by the lower-case prefix. Each is one warning, the event
`config.unknown_key`, with the nearest declared name as a hint and never a value; none is returned. A secret's name in
the properties file is such a warning, with its own message. A schema may reserve a namespace another tool owns under the
prefix.

**`BotConfig`** is a final class with a private constructor and a `Builder` that has one `var` with a default per
field. `Builder.build()` and `BotConfig.load(prefix, environment, properties)` both return `Result<BotConfig>` and run
the same internal rule functions, so construction in code and loading share one validation. A feature release adds a
property and a `var`, so the ABI dump only grows.

| Field | Key | Accepts | Default |
|---|---|---|---|
| the token | `token` (environment only) | text with no whitespace | required |
| the shard total | `sharding.total` | `auto`, or a positive whole number | `Recommended` |
| the shard range | `sharding.range` | `first-last`, or one shard id | `All` |
| the allowed privileged intents | `intents.privileged` | a list of `GUILD_MEMBERS`, `GUILD_PRESENCES`, `MESSAGE_CONTENT`, in any ASCII case | empty |
| the bare prefix in servers | `typed.guild-prefix` | a boolean | `false` |
| the registration scope | `commands.registration` | `global`, or a guild id | `Global` |
| the shutdown grace | `shutdown.grace` | a duration | 10 s |
| the cancel timeout | `shutdown.cancel-timeout` | a duration | 5 s |
| the JDA shutdown timeout | `shutdown.jda-timeout` | a duration | 10 s |
| the ready timeout | `startup.ready-timeout` | a duration | 2 min |
| whether this process runs jobs | `jobs.enabled` | a boolean | `true` |
| erasure when the bot leaves a guild | `erasure.on-guild-leave` | a boolean | `false` |

> **Dated note, 2026-12-28 — the command model** ([`../5-phase-3-command-model/architecture.md`](../5-phase-3-command-model/architecture.md#113-the-phase-before-this-one-and-the-roadmap-of-bottools-and-magicbot)).
> **Here:** The keys of `BotConfig`. **Now:** Two more: `typed.prefix` and `commands.answer-deadline`.

- **The typed modes.** Mention mode and the bare prefix in direct messages are always on and have no key. The bare
  prefix in servers is the one switch. A later mode adds a key under `typed.`.
- **The privileged intents** are held as a set of names, with the three names as public constants. The names are JDA's
  `GatewayIntent` constant names, so the runtime maps each with no table, and no JDA type is in `BotConfig`'s signature.
- **An absence that means something is a sealed value,** never `T?`: `ShardTotal` (`Recommended` or `Fixed(n)`),
  `ShardSelection` (`All` or `Range`), `CommandRegistration` (`Global` or `Guild(GuildId)`). Each is sealed because the
  runtime exhausts it when it builds the shard manager and the registrar.
- **Durations** are `kotlin.time.Duration`, each with a finite, positive range.
- **The start-up validations:** the token is present and holds no whitespace; the shard total is recommended or
  positive; a shard range needs a fixed total and lies inside it; every timeout is finite and positive; every intent name
  is one of the three.
- **What it leaves to the runtime:** the bare prefix in servers without `MESSAGE_CONTENT` allowed is a start-up warning
  and a fall back to mention mode, as the parent's §7.1 says, and not a configuration problem.

**`config.loaded`** is logged once per read and names each key and its source (environment, file, secret file or
default), never a value.

**Failure model.** `Result.failure(ConfigFailure)` with every problem; a parser that throws an `Exception` becomes a
problem for its key. A schema that is itself wrong (a key outside the grammar, two keys with one environment form, a key
read that the schema does not hold) throws `IllegalArgumentException`: it is a programming error, independent of the
operator's input. The reader never throws on input.

> **Dated note, 2026-12-25 — what the configuration settles beyond this section**
> ([`72-configuration/plan.md`](72-configuration/plan.md#5-design) §5).
>
> - **A secret key takes a parser and a default like any other key,** beside the plain `ConfigKey.secret(name)`. An
>   application that can run without a secret gives the key a default of its own sealed type. Core ships no optional type.
> - **Each of the four timeouts is from 1 ms to 1 day,** in the reader and in `Builder.build()`. "Finite and positive"
>   would also take a value that no start or stop can use.
> - **The prefix is words of capital letters and digits joined by single underscores,** each starting with a letter. Any
>   other form throws `IllegalArgumentException`, as a wrong schema does.
> - **A secret file is UTF-8 text,** and a byte-order mark at its start is dropped. A problem never holds the path that a
>   `_FILE` variable gives, because the path is the variable's value.
> - **The nearest declared name is a hint only within two edits,** ignoring case.
> - **`config.loaded` also carries the prefix and the number of problems,** and is logged for a read that fails.
> - **A reserved namespace covers its own name and everything below it.** It silences the warning and nothing else.
> - **`ConfigProperties` reads an open reader or a path.** A file that is missing, that is not UTF-8 or that holds a broken
>   escape is a `ConfigFailure` of one problem without a key.
> - **An exception that a check throws leaves `read`.** A check is given values that were already read, so its exception
>   is a fault of the check. "The reader never throws on input" holds for the keys, their parsers and the files.
> - **The KDoc of `Secret` does not name the comparison.** It says that equality is by the text, and that nothing is promised
>   about how long a comparison takes. The comparison is the one named above
>   ([as built](72-configuration/final-implementation.md#the-kdoc-says-more-than-the-plans-text)).

```mermaid
sequenceDiagram
    participant A as Application
    participant S as ConfigSchema (library keys + application keys)
    participant I as ConfigInputs (prefix, environment, properties, secret files)
    participant P as TextParser per key
    participant L as EventLog
    A->>S: read(inputs)
    S->>I: per key: environment form, then properties form, then default
    S->>P: parse(trimmed text)
    P-->>S: Result (a failure becomes a problem for the key)
    S->>S: cross-field checks over the keys that resolved
    S->>L: config.unknown_key per undeclared name under the prefix (warning)
    S->>L: config.loaded (keys and sources, never values)
    alt any problem
        S-->>A: Result.failure(ConfigFailure(every problem))
    else none
        S-->>A: Result.success(ConfigValues)
        A->>A: BotConfig.from(values), values[ownKey]
    end
```

### 7.10 Logging events

**Owns.** The type of an event name, the catalogue that lists a module's names, core's catalogue, and the emitter.

**Must not own.** A logging backend; a module's plain diagnostic lines (each file keeps a top-level
`private val logger`); another module's event names; the rule for when a job's failure is a warning (the runtime's).

- **`EventName`** follows the names' grammar and shape ([§7.3](#73-ids-and-names)).
- **`EventCatalogue`** is an abstract class a module extends once with an object. It validates each name, rejects a
  duplicate and records the list. Constants are in `SCREAMING_SNAKE_CASE`, each with KDoc stating its level, when it fires
  and its fields. It is inherited across modules, so it holds no member whose type comes from an `implementation`
  dependency, which keeps it clear of Dokka's regression 4620.
- **`CoreEvents`** is `bottools-core`'s catalogue. It holds the names of events that core emits, each added with the
  code that emits it: `config.loaded` and `config.unknown_key` from this unit. The runtime's names join it with the
  runtime (#7), so each name arrives with its fields settled by the code beside it, and the operator's table never lists
  an event that nothing emits.
- **`EventLog`** is the emitter: a final class, created from the calling file's own lambda so the logger keeps the
  file's name, and held as a top-level `private val`. It hides kotlin-logging: no kotlin-logging or slf4j type is in a
  signature, an inline body, a supertype or a default argument, so none crosses a module boundary.
- **`EventFields`** are typed: ids, counts, flags, durations and bounded text. There is no overload for `Any`, `Secret`
  or a JDA entity, so "ids, never names" and "a secret is never logged" hold where values enter.
- **On the wire** an event goes through kotlin-logging's event builder with a payload, which takes slf4j 2's fluent
  path. The event name is the first key-value, under one key constant, `event.name`. logback's default layout prints
  key-values; a custom pattern needs `%kvp`, which the README says.
- **The operator's catalogue** is a table in `docs/` kept equal to the code by a drift test, with each catalogue's API
  reference page. One test checks that names are unique across catalogues.

**Tests.** Records are captured with logback's `ListAppender`, which needs logback on the test compile classpath
([§7.11](#711-build-changes)). A second, recording slf4j provider is not used, because slf4j binds one provider and the
choice between two is in effect random. A canary test reads a configuration that holds a sentinel secret and asserts
that no captured record carries it, in a key, a value, a message or an exception's text.

**Failure model.** Emission never fails a caller. A name outside the grammar or a duplicate in a catalogue throws at
class initialisation, which the catalogue's test meets first.

> **Dated note, 2026-12-23 — an `Error` reaches the caller**
> ([`68-logging-events/plan.md`, §5.2](68-logging-events/plan.md#52-how-an-event-is-logged)).
>
> "Emission never fails a caller" holds for an `Exception`: one thrown by the level check, the caller's block or the
> backend is caught, reported at WARN where the backend still can, and never reaches the caller. An `Error` is not
> caught. One thrown while an event is logged reaches the caller.

### 7.11 Build changes

One unit is the build alone: the conventions for unpublished test fixtures. Two modules need them, core for its
contract suite and `bottools-http` for `FakeApiClient`, and they must be in place before either applies the plugin,
because without them the fixtures reach the publication and no existing check fails. Every other change lands with the
first code that needs it ([§13](#13-decomposition)).

- **The version catalog** gains `kotlinx-coroutines-test` on the coroutines version, kotlin-logging and slf4j-api.
- **`bottools-core`** applies `java-test-fixtures` when the contract suite arrives, with the suite's `testFixturesApi`
  dependencies.
- **`bottools.published-library`** skips the three test-fixtures variants, each looked up by name, wherever the plugin is
  applied; `bottools-http`'s fixtures later need no further change. A new check fails on any test-fixtures variant or
  capability in a generated `.module` file, because without the skip the fixtures reach the `.module` file and the POM
  and every existing check still passes.
- **`config/detekt/detekt.yml`** adds `**/testFixtures/**` to the excludes of the rules that test code trips, restating
  their defaults. detekt's `detektTestFixtures` task joins `check` through the convention's by-name wiring, unchanged.
- **`bottools.kotlin-library`** declares logback as `testImplementation` instead of `testRuntimeOnly`.
- **Guards:** the cross-module test and the detekt fixture of [§7.2](#72-failure-model-and-result-helpers); a guard that
  keeps the `java.time` types sharing a name with a `kotlin.time` one out of core's imports; the ban on `mapCatching` and
  `recoverCatching`.
- **Unchanged:** explicit API mode, Dokka and the validator, which skip the `testFixtures` compilation by design; the
  seven test-set tasks; `verifyJavaFloor`, `verifyNoLoggingBackend`, `verifyReleasableMetadata` and the umbrella's checks;
  `-jvm-default`, which is never set to `disable`.

---

## 8. Interactions

Every boundary in this unit is a direct call. Nothing is an event, and the only shared mutable state is inside
`InMemoryStorage`'s lock.

| From | To | What crosses | Contract |
|---|---|---|---|
| any caller | `result` | a block or a `Result` | the helpers' contracts of §7.2 |
| `id` | `failure` | `ValueFormatException` from `parse` | data never enters a name unvalidated |
| `text` | `id` | the id codecs build and print ids | unsigned decimal is the stored form |
| `setting` | `storage` | encoded text through `GuildSettingStore` | the port never learns a setting's type |
| `setting` | `text` | a `TextCodec<T>` per setting | decode failure of stored text is `Corrupt` |
| `config` | `text` | a `TextParser<T>` per key | a failure states what was expected, never the input |
| `config` | `logging` | `config.loaded`, `config.unknown_key` | keys and sources, never values |
| `logging` | kotlin-logging | one event with its payload | no kotlin-logging type leaves `logging` |
| an implementation | `storage` | implements the gated ports with `@OptIn` | the contract suite |
| the contract suite | `storage` | drives a store through its ports | the same classes for every implementation |

```mermaid
graph LR
    subgraph core[bottools-core, main]
        ports[Storage ports]
        mem[InMemoryStorage]
    end
    subgraph fixtures[bottools-core, testFixtures — unpublished]
        suite[Contract suite<br/>abstract class per port]
    end
    subgraph coretest[bottools-core, test]
        memrun[component set:<br/>subclasses over InMemoryStorage]
    end
    subgraph sqlite[bottools-data-sqlite — a later unit]
        sq[SqliteStorage]
        sqrun[integration set:<br/>subclasses over SqliteStorage]
    end
    mem -- implements --> ports
    sq -- implements --> ports
    suite -- drives --> ports
    memrun -- extends --> suite
    sqrun -- extends --> suite
    memrun -- creates --> mem
    sqrun -- creates --> sq
```

---

## 9. Integration with existing systems and adoption

### 9.1 What the new systems attach to

| Existing part | How they meet |
|---|---|
| `com.spartanlabs.bottools.annotation` (`ExperimentalBotToolsApi.kt:27`, `SupportedExtension.kt:20`) | The third marker joins the package. `@ExperimentalBotToolsApi` marks the reader, the logging events and the page helpers; `@SupportedExtension` marks `TextParser` and `TextCodec`. Neither existing marker changes |
| `bottools.kotlin-library` (`build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts`) | Line 67's logback scope changes. Line 42's `nonPublicMarkers` and line 72's test-set tasks are used as they are |
| `bottools.published-library` (`build-logic/src/main/kotlin/bottools.published-library.gradle.kts`) | Gains the fixtures skip and the new check, joined to `check` beside the three at line 105 |
| `config/detekt/detekt.yml` | Gains the `testFixtures` excludes |
| `gradle/libs.versions.toml` | Gains three entries |
| `bottools-core/api/bottools-core.api` | Grows with each unit. Declarations behind `@ExperimentalBotToolsApi` stay out of it; gated ports stay in it |
| `bottools-data-sqlite` | Its test source set gains the cross-module guard; its main code is still empty |
| `README.md`, `CHANGELOG.md` | Each unit records what it adds; the README gains the `%kvp` note |

### 9.2 Adoption verdicts

For every existing file that uses a mechanism the new systems replace or sit beside:

| Existing file | Mechanism | Verdict |
|---|---|---|
| `build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektSuspendFunSwallowedCancellationIntegrationTest.kt:236` | the rethrow-first compliant fixture | **In scope now.** It gains the `ensureActive`-first shape the library ships, and a broken variant, with the unit that adds `suspendCatching` |
| `bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/JdaKtxLinkageTest.kt`, `bottools-stats/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/SerializationLinkageTest.kt` | linkage tests | **No change.** Neither catches an exception around a suspend call nor logs. The cross-module guard follows their package and set |
| `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/ExperimentalBotToolsApiTest.kt`, `SupportedExtensionTest.kt` | marker tests | **In scope now.** A third test of the same kind covers the new marker |
| `legacy/src/main/kotlin/bottools/main/Bot.kt:65` | the token from `key.txt` | **Follow-up: the bot runtime (#7).** `BotConfig` and `Secret` take the role when the runtime replaces `Bot`. The file is unbuilt and is deleted with `legacy/` in Phase 17 (#16) |
| `legacy/src/main/kotlin/bottools/dataprocessing/KotGDP.kt:18`, `:98`, `BaseXMLReader.kt`, `XMLReader.kt` | XML data access by path | **Follow-up: none in this repository.** The ports replace the role. The data, not the code, is read once by MagicBot's importer (MagicBot's track); the files leave with `legacy/` |
| `legacy/src/main/kotlin/bottools/commands/PropertyCommand.kt:6`, `:31` | string-valued get and set commands | **Follow-up: the command model (#5).** `property<T>(setting)` is built on `Setting<T>`, `readFormatted` and `writeParsed`; the per-user variant stores through `PluginKvStore` with the same `TextCodec` |
| every other file under `legacy/` | — | **No verdict here.** The parent's §10 holds them |

> **Dated note, 2026-12-28 — the command model** ([`../5-phase-3-command-model/architecture.md`](../5-phase-3-command-model/architecture.md#113-the-phase-before-this-one-and-the-roadmap-of-bottools-and-magicbot)).
> **Here:** The command model's `property<T>(setting)`. **Now:** The command model's form is `PropertyCommand<T>` and
> the five verbs. `PersonalSetting<T>` and typed access to `PluginKvStore` stand beside the four functions.

No built module holds a call site that could adopt a new system today: the four other feature modules have no main
code.

---

## 10. Extension and stability

| Surface | Open or closed, and why | Mechanism | Tier |
|---|---|---|---|
| `ExperimentalForInheritanceBotToolsApi` | closed: a marker | annotation, never removed | Stable Core |
| `BotToolsException` | open: every module, application and plugin adds failure kinds | abstract class, protected constructor | Stable Core |
| `ValueFormatException` | open: a codec author may refine it | open class | Stable Core |
| `foldFailure`, `flatMap`, `recoverFailure` | closed: functions | public `inline`, non-suspend | Stable Core |
| `suspendCatching` | closed: a function whose contract is defined by the caller's job state, which upstream does not dispute | public `suspend`, non-inline | Stable Core |
| The five ids, the six names | closed: a value class is final, and the stored form is the contract | `@JvmInline value class` | Stable Core |
| `TextParser` | open: an application writes parsers for its own types | `fun interface`, member set final | `@SupportedExtension` |
| `TextCodec` | open: a plugin writes codecs for its own types; new members arrive only with defaults | interface + the supplied `TextCodecs` | `@SupportedExtension` |
| `TextCodecs` | closed: supplied implementations, and the worked examples of the seam | object | Stable Core |
| `Setting<T>` and typed access | closed: a typed key, whose policy (description, who may change it) is the registry's | final class; extension functions | Stable Core |
| The six ports, to call | the library's contract with every stored thing | interfaces | Stable Core |
| The six ports, to implement | open, but the library adds methods in feature releases | `@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)` | Experimental to implement. It graduates to `@SupportedExtension`, recorded in the changelog, once the SQLite storage and an application have built against the ports; the gate comes off and the marker stays |
| `StorageException` and its six kinds | open: an implementation adds a kind under one of the six | abstract class; open classes | Stable Core |
| `SubscriptionSubject`, the key-value owner, the absent-time value | closed: each is exactly what its stored column can hold | sealed | Stable Core |
| The ports' other value types, `ErasureReport`, `DataSetName` | closed: values; each gains properties additively | final classes, no `data class` | Stable Core |
| `InMemoryStorage` | closed: the reference implementation; a different store implements the ports | final class | Stable Core |
| The `Flow` page helpers | additive sugar over a settled contract, unproven until the tracker and the feed poll use them | extension functions | Experimental |
| `Secret` | closed: its guarantees are its fixed behaviour | final class | Stable Core |
| `BotConfig`, `Builder`, `build`, `load` | closed: every policy number is a field with a default | final class + builder | Stable Core |
| `ShardTotal`, `ShardSelection`, `CommandRegistration` | closed: the runtime exhausts each | sealed | Stable Core |
| `ConfigFailure`, `ConfigProblem` | closed: values whose equality is their content; an application adds problems through checks | final classes | Stable Core |
| The reader: `ConfigKey`, `ConfigSchema`, `ConfigInputs`, `ConfigValues`, `ConfigReport`, `ConfigProperties`, `BotConfig.keys`, `BotConfig.from` | closed for now: parser, inputs and checks are parameters; it opens by interface when a second kind of source appears | final classes | Experimental until an application has built against it |
| `EventName`, `EventCatalogue`, `CoreEvents`, `EventLog`, `EventFields`, the event-name key | the catalogue is open (one object per module); the emitter is closed, because the consumer's backend is the swap point | abstract class; final classes | Experimental |

Two consequences of the tiers:

- **`BotConfig.load` is Stable Core while the reader under it is Experimental.** What `load` promises is its own
  behaviour: the key names, the name mapping, the resolution order and the problems it reports. Those are operator-facing
  and stable. The reader's types are not in `load`'s signature.
- **The library's own modules use Experimental core surface** (the emitter, and later the reader) by opting in. A change
  to it is made across the modules in one repository and one version.

---

## 11. Amendments to the parent design

This design changes the following points. Each is recorded by a dated note of 2026-12-06 in the document named, linking
here, and none is rewritten in place:

- in the parent architecture, a note in each of §5.1, §5.3, §5.4, §7.2, §7.3, §7.5, §7.6, §7.7, §8, §9 and §12, the one
  in §9 covering the clock wherever the document names it, and, beside the note on unit 0 in §14, one that names this
  design's units;
- in the roadmap, one note under Phase 2, which also covers what Phases 3, 4, 5 and 6a wait for;
- in the earlier research, a note beside each passage named.

### 11.1 The parent architecture

| Section, line | Says today | Becomes | Reason |
|---|---|---|---|
| §5.1, lines 407–408 | core's package roots | adds `result`, `text` and `logging`; `PluginId` and `JobId` are in `id`, and `JobState` is in `storage` | the ports key data by them, so they sit below the packages that give them meaning |
| §5.3, line 502; §12, line 1620 | port implementation is a `@SupportedExtension` in one table and Stable Core with an opt-in in the other | Stable Core to call; Experimental to implement behind `ExperimentalForInheritanceBotToolsApi`; a Supported Extension after graduation. The same marker gates `CommandContext` (§12 line 1613) and `ApiClient` (§5.3 line 504, §12 line 1625) | a Supported Extension cannot take new abstract members in a feature release |
| §5.3, lines 502 and 505; §7.5, lines 972 and 980; §12, line 1632 | `AccountKind` and `GameId` are stats types | both are core types in `id`. `AccountRef` and `AccountRefParser` stay in the stats framework | `AccountLinkStore` is keyed by them |
| §5.3, line 502; §12, line 1619 | `BotConfig`, `Secret`: Stable Core | adds the reader as Experimental; adds `TextParser` and `TextCodec` as Supported Extensions, `suspendCatching` and the helpers as Stable Core, and the logging events as Experimental | new public surface |
| §5.4, lines 528 and 544 | logback is `testRuntimeOnly` in the library's tests | `testImplementation` | tests capture records with logback's `ListAppender` |
| §5.4, lines 530–531 | `kotlinx-coroutines-test` and JUnit Jupiter are `testImplementation` | also `testFixturesApi` of `bottools-core`, with `kotlin-test` | the contract suite in the test fixtures runs on `runTest` and JUnit |
| §7.2, lines 743–747 | `BotConfig.load(env, file)` | `BotConfig.load(prefix, environment, properties)`; the fields, keys and defaults of [§7.9](#79-configuration); timeouts are `kotlin.time.Duration`; intents are names | the prefix is a parameter, and `BotConfig` is JDA-free |
| §7.2, lines 767–768; §9, lines 1337–1341; the dated note at lines 1405–1406 | a closed list of event names, logged through slf4j's fluent API, then through kotlin-logging | an open catalogue per module at the Experimental tier, emitted through core's `EventLog`, which wraps kotlin-logging's event builder; the name travels as the key-value `event.name` | the list grows with each module, and no kotlin-logging type may cross a module boundary |
| §7.2, line 772 | `JobSpec` holds the `JobId` | `JobId` is a core name in `id`; `JobSpec` uses it | `JobStateStore` is keyed by it |
| §7.3, lines 818–819 | a `SubscriptionKind` namespace of typed kinds, `MatchFeed(game, userId)`, `GameNews(game)`, `Feed(url)` | `SubscriptionKind` is an open validated name; the three are helpers over `(kind, target)` in the stats framework and the feeds plugin; the person a row is about is a stored subject; each row stores `nextPollAt` | core cannot name another module's games or feeds |
| §7.3, lines 822–823; §8.5, lines 1299–1300 | erasure returns per-table counts | counts per logical dataset name (`core.account_links`, `kv.<pluginId>`) | an in-memory store has no tables, and a name a person sees must survive a migration |
| §7.6, line 1032 | settings `defaultRole` and `welcomeMessage` | `reactionroles.default_role` and `reactionroles.welcome_message`. §7.7's `defaultRole` and `welcomeMessage` (line 1103) name the legacy data's elements (`legacy/src/main/kotlin/bottools/dataprocessing/GuildDataParser.kt:620`), which the importer reads and writes under the new keys | a setting key is a stored name under the names' grammar |
| §7.7, lines 1067–1070 | MagicBot loads `BotConfig` from `MAGICBOT_*` and reads its other values itself | MagicBot declares its own keys in a `ConfigSchema`, combines it with `BotConfig.keys` and makes one read | one problem list covers the application's keys and the library's |
| §8.3, line 1242; §8.4, lines 1278 and 1280 | `recordPoll` | `recordSuccess`, and `recordFailure` with a pause threshold; `pause` (line 1265) stands | the transitions are named, and the failure path returns the updated row |
| §9, lines 1311–1319 | one open `BotToolsException`; an internal `suspendCatching` that rethrows `CancellationException`; `foldFailure` | an abstract base with a protected constructor; `ValueFormatException`; a public `suspendCatching` with the contract of [§7.2](#72-failure-model-and-result-helpers); `flatMap` and `recoverFailure` beside `foldFailure` | the function serves other modules, applications and plugin authors, and rethrowing every `CancellationException` turns an inner timeout into a silent cancellation of the caller |
| §9, lines 1333–1336; §5.2, line 458; §7.2, line 753; §7.4, lines 887, 914 and 952 | clocks are `java.time` (`InstantSource`), one injected clock | time-line quantities are `kotlin.time` (`Instant`, `Clock`, `Duration`, and `TimeSource` for monotonic readings); the injected time is a wall `Clock` and a monotonic `TimeSource`; `java.time` stays for calendar quantities (`Schedule.DailyAt`) and at the JDA edge | the Kotlin types are stable at 2.5, and WebTools' cache and budget and the test scheduler run on `TimeSource` and `Duration` |
| §9, lines 1379–1390 | two markers | three markers; the gate's marker is named | [§7.1](#71-stability-markers) |

### 11.2 The roadmap

| Section | Says today | Becomes |
|---|---|---|
| [Phase 2](../roadmap.md#phase-2--core-foundation), scope | "the closed list of logging events" | the event catalogue and its emitter |
| Phases 3, 4, 5 and 6a, "Depends on" | Phase 2 | the units of [§13.2](#132-what-the-later-phases-need) |

### 11.3 The earlier research

| File, place | Says today | Becomes |
|---|---|---|
| [`../research/bot-runtime-design.md`](../research/bot-runtime-design.md) F4, line 113 | `java.time.Instant` and `InstantSource`, because the Kotlin types needed an opt-in on Kotlin 2.2 | `kotlin.time`, as above |
| the same file, F5, line 124 | `BotConfig.load(environment, file)` | the prefix is the first parameter |
| the same file, §6, lines 191–194 | `shutdown.cancelTimeout`, `shutdown.jdaTimeout` | `shutdown.cancel-timeout`, `shutdown.jda-timeout` |
| [`../research/sqlite-persistence-stack.md`](../research/sqlite-persistence-stack.md) F5 line 96 and §6 line 140 | due reads indexed by `(kind, last_polled_at)` | a stored `next_poll_at`, indexed by `(kind, paused, next_poll_at, guild_id, channel_id, target)` |
| the same file, §6 constraint 2 | `update(key, transform: (V?) -> V?)` | `(String?) -> String`, returning the stored value; a removal is `remove` |
| the same file, §6 constraints 1 and 4 | `recordPoll(key, cursor, outcome)`; the named operations `replaceLink` and `claimDueJob` | the named transitions; the ports' own operations, with `link` an upsert |
| the same file, §6 constraint 5 | per-table counts | counts per dataset name |
| the same file, §6 constraint 8 | ports may be `fun interface`s | a gated port is a plain `interface` |

---

## 12. Alternatives considered

| Rejected | Why it does not fit | What would have to be true for it to win |
|---|---|---|
| `suspendCatching` that rethrows every `CancellationException` (kotlin-result, WebTools, Now in Android) | an inner timeout, a cancelled `Deferred` and a stray `CancellationException` become a silent cancellation of the caller; it protects only a wrapped `Flow` `emit`, which this library's blocks almost never contain | the library's blocks commonly wrapping `emit` |
| `suspendCatching` as `suspend inline` | the shape KT-92303 breaks across modules; an inlined body cannot be fixed without recompiling callers | the defect fixed, and a measured cost of the non-inline call |
| An `Either` or two-parameter result type; a sealed failure hierarchy | other modules add stores and kinds; `kotlin.Result` with one open base is what the parent design fixed | a closed set of failures, which a plugin API cannot have |
| `KSerializer` as the settings codec | it puts kotlinx-serialization on core's API, reports bad input by exceptions and has no lenient form for a person's text | settings that are structured documents |
| Separate parser sets for configuration and settings | two grammars for one value type, which the two would spell differently | — |
| Two setting types, one always yielding a value; a default given at the read | the admin plugin and `property<T>` handle `Setting<*>` uniformly through one type | — |
| Equality of `Setting` on its key | it hides two codecs stored under one key | — |
| Sealed name sets, or an enum, in core | the set grows with every module, and core cannot name another module's games | a closed protocol |
| A page type or an opaque continuation token | a position built from the last element needs no encoding and survives a restart | positions that cannot be derived from an element |
| Due reads in key order | a tick that ends early on a rate limit starves the rows that sort last | ticks that always complete |
| A sealed `StorageException` | another module's store could add no kind, and each new kind would break an exhaustive `when` | a storage protocol the library exhausts |
| Erasure counts per table | an in-memory store has none, and a migration would rename what a person sees | — |
| A separate unpublished module for the contract suite | it loses `internal` access and carries explicit API mode, a dump and Dokka for a test suite | fixtures that must be published as their own artifact |
| `@TestFactory` or parameterized tests over implementations | they need every implementation on one classpath | — |
| A reading session for configuration; binding onto a constructor | a session cannot know the declared set before reading, so it cannot find unknown keys or collisions; binding needs reflection or a compiler plugin | dependent reads, where one key decides which others exist |
| Relaxed binding and camelCase keys | a camelCase-to-words conversion is lossy for acronyms, and accepting two spellings doubles the names to collide | — |
| `BotConfig` as a `data class`, or a constructor of defaults | `copy` and `componentN` change with every field; two construction paths to one validation | — |
| An enum of privileged intents, or JDA's `GatewayIntent`, in `BotConfig` | the first is a second list to keep equal to JDA's; the second puts a JDA type in a JDA-free signature | — |
| Event names as an enum per module, `const val` strings or a sealed hierarchy | an enum needs an interface to be open and grows as a source-compatibility trap; constants have no validation and no list; a sealed type cannot be extended by another module | — |
| The event name as a marker, the message text or the logger name | key-values are what logback's default layout prints and JSON encoders carry as fields | — |
| Each module calling kotlin-logging's event builder directly | the typed fields that enforce the id and secret rules would be copied per module | one module that logs |
| `java.time` for instants and clocks | `InstantSource` has no monotonic counterpart, so the one injected time would still be a pair, with a conversion at WebTools' and the test scheduler's seams | a toolchain where the Kotlin types need an opt-in |

---

## 13. Decomposition

### 13.1 The units

Each unit is a sub-issue of #4, planned and built on its own, and each leaves `main` green with a larger ABI dump.

> **Dated note, 2026-12-23 — the ABI dump and each unit**
> ([`68-logging-events/plan.md`](68-logging-events/plan.md#68-the-abi-dump-and-the-version)).
>
> Each unit leaves `main` green, and regenerates `bottools-core/api/bottools-core.api` when it adds a declaration the dump
> records. Declarations behind `@ExperimentalBotToolsApi` are not recorded, so the dump does not grow with unit 2, which
> adds no public declaration, or with unit 5, whose declarations are all Experimental. This holds for
> [§9.1](#91-what-the-new-systems-attach-to)'s row on the dump too. A public companion or nested class of an Experimental
> declaration carries the marker itself, because the build reads each class's own annotations.

| Order | Slug | Title | Scope | Depends on |
|---|---|---|---|---|
| 1 | `failure-foundations` | Failure base, `Result` helpers, `suspendCatching` and the inheritance marker | `BotToolsException` and `ValueFormatException`; `foldFailure`, `flatMap`, `recoverFailure` and `suspendCatching` with their KDoc and component tests; `ExperimentalForInheritanceBotToolsApi` and its test; the `kotlinx-coroutines-test` catalog entry; the cross-module guard in `bottools-data-sqlite`'s integration set; the `ensureActive`-first fixture in the convention's detekt test; the two source guards, the ban on `mapCatching` and `recoverCatching` and the guard on `java.time` names | — |
| 2 | `test-fixtures-packaging` | Unpublished test fixtures in the build conventions | Build configuration only: the skip of the three test-fixtures variants in `bottools.published-library`, the check that fails on a test-fixtures variant or capability in a `.module` file, and the `testFixtures` excludes in `config/detekt/detekt.yml`, each proved on sample projects as the existing gates are. It applies the plugin to no module | — (alongside 1 and 3) |
| 3 | `ids-and-names` | Ids and validated names | The five ids; the six names, their one grammar and their `parse`; the grammar's tests | 1 |
| 4 | `text-codecs` | The text parsing vocabulary | `TextParser`, `TextCodec` and every codec of `TextCodecs`, the duration and list codecs included; the round-trip tests; the cross-module check of a lambda parser | 3 |
| 5 | `logging-events` | Named logging events and their emitter | `EventName`, `EventCatalogue`, `EventLog`, `EventFields` and the event-name key; kotlin-logging and slf4j-api on `bottools-core`; logback as `testImplementation` in the library convention; the event-capture helper in core's test sources; the README's `%kvp` note | 3 |
| 6 | `storage-keyed-stores` | Storage failure kinds, the keyed stores, `InMemoryStorage` and the contract suite | `StorageException` and its six kinds; `DataSetName`; the paging contract; `GuildSettingStore`, `PluginKvStore` with `update`, `JobStateStore` and `AccountLinkStore` with their value types; `InMemoryStorage` over those four; `java-test-fixtures` on `bottools-core` and the suite's classes for the four ports, run in the component set; the test that reads the gate from class bytes | 2, 3 |
| 7 | `typed-settings` | `Setting<T>` and typed access to guild settings | `Setting<T>`; `read`, `write`, `readFormatted` and `writeParsed` on `GuildSettingStore`; their tests against `InMemoryStorage` | 4, 6 |
| 8 | `storage-subscriptions-and-erasure` | Subscriptions, atomic erasure and the completed contract suite | `SubscriptionStore` with its key, subject, health, `DuePosition` and due index; `UserDataEraser` and `ErasureReport`; the `Flow` page helpers; `InMemoryStorage` over all six ports; the suite's classes for the two ports, with the scan-while-recording, real-thread erasure and report tests. **Acceptance criterion 1 is met here** | 6 |
| 9 | `configuration` | Configuration reader, `Secret` and `BotConfig` | `Secret`; `ConfigFailure` and `ConfigProblem`; the reader; `BotConfig`, its builder, values, keys, rule functions and `load`; `CoreEvents` with `config.loaded` and `config.unknown_key`, the events table in `docs/` and its drift test; the canary test with a sentinel secret. **Acceptance criterion 2 is met here** | 4, 5 |

The names and the text vocabulary are separate units: the id codecs need the ids, while the keyed stores and the
emitter need the names and no codec, so neither waits for the codecs. Units 4, 5 and 6 can proceed side by side, as can
7, 8 and 9. Two units that touch `bottools-core/api/bottools-core.api` land one after the other, the later
one regenerating the dump.

Every unit updates `README.md` and `CHANGELOG.md` for what it adds. The module version does not change.

### 13.2 What the later phases need

Four phases are blocked by #4 as a whole. Each needs fewer units than that, and its "blocked by" link can name them.
A unit named here brings the units it depends on.

| Phase | Needs | Link to | Does not need |
|---|---|---|---|
| #5, the command model | the failure base, helpers and the marker (it gates `CommandContext`); ids; `TextCodec`; the settings and key-value ports with `InMemoryStorage` for its tests; `Setting<T>` and typed access for `property<T>` and the prefix; the emitter for the dispatcher's events | `typed-settings`, `logging-events` | `storage-subscriptions-and-erasure`, `configuration` |
| #6, SQLite storage | every port, the failure kinds, the contract suite through core's test fixtures, the emitter for its own events | `storage-subscriptions-and-erasure`, `logging-events` | `text-codecs`, `typed-settings`, `configuration` |
| #7, the bot runtime | `BotConfig`; every port; `Setting<T>` for its registry; the emitter and `CoreEvents` | `configuration`, `storage-subscriptions-and-erasure`, `typed-settings` (and #5, as today) | — |
| #8, the HTTP call surface | the failure base (`HttpFailure` extends it), the helpers, the marker (it gates `ApiClient`); the unpublished-fixtures convention for `FakeApiClient` | `failure-foundations`, `test-fixtures-packaging` | every other unit; the emitter is first needed by the WebTools adapter (#9) |

> **Dated note, 2026-12-28 — the command model** ([`../5-phase-3-command-model/architecture.md`](../5-phase-3-command-model/architecture.md#113-the-phase-before-this-one-and-the-roadmap-of-bottools-and-magicbot)).
> **Here:** The command model's `property<T>(setting)`. **Now:** The command model's form is `PropertyCommand<T>` and
> the five verbs. `PersonalSetting<T>` and typed access to `PluginKvStore` stand beside the four functions.

The release (#16) stays blocked by #4 itself.

---

## 14. Risks at the systems level

| Risk | Shape | Mitigation in the design |
|---|---|---|
| **A Stable Core function with a disputed neighbourhood.** kotlinx.coroutines #1814 and #3658 are open, and other libraries rethrow every `CancellationException` | `suspendCatching`, and every caller | the contract is defined by the caller's job state, not by what `await` or `withTimeout` throw; component tests pin each case; the function is non-inline, so a correction needs no recompilation of callers |
| **KT-92303 is open with no fix version,** and its trigger is narrowed, not explained | every public `inline` helper called across modules | the library publishes no `suspend inline` function that returns `Result`; a test in a second module runs on every Kotlin version change |
| **The build runs on a Kotlin release candidate** while 2.5.0 is released | the whole unit | the standard-library files this design relies on are byte-identical between the two; the move is a step of the release (#16) |
| **Names fixed now are fixed for good.** The JVM names of port methods embed the id classes' qualified names, and stored names, setting keys, dataset names and configuration keys are read by later versions and by operators | ids, names, `DataSetName`, `BotConfig`'s keys | all are fixed in this unit, before any release; the grammar can only loosen; `1.0.0-SNAPSHOT` publishes nothing a consumer has built against |
| **Ports grow before they are proven by a second implementation** | the six ports | implementing is gated, so adding a method breaks no one who did not opt in; the contract suite moves with the ports |
| **Two implementations drift apart** on ordering, paging or `update` | every caller of a port | one suite for both; text order is pinned as UTF-8 bytes and tested with a character outside the Basic Multilingual Plane; times are whole milliseconds |
| **The gate can be removed unnoticed,** because neither the dump nor the compiler sees it | the ports' evolution | the test that reads the annotation from class bytes |
| **Test fixtures reach a publication** | the `.module` file and POM of `bottools-core` | the skip, and a check that fails on any test-fixtures variant, landed before any module applies the plugin |
| **A value-class check is bypassed** by reflection, a mock or generated code | names built from data | data always enters through `parse`; storage adapters and the importer are bound by the contract suite and the names' KDoc |
| **A secret reaches a log or a message** | configuration | `Secret` has a constant `toString`; parsers report what was expected, never the input; the emitter has no field for a `Secret` or `Any`; the canary test |
| **Concurrency and performance.** `InMemoryStorage` serialises every call on one lock | a bot that runs on the in-memory store | the critical sections do no I/O and cannot suspend; the store is the reference and the small-bot option, and SQLite is the durable one |
| **An event's shape changes** while operators query it | log queries | the events are Experimental, the table in `docs/` records each change, and graduation is recorded in the changelog |
| **Cross-repository impact** | MagicBot | MagicBot reads its configuration through the reader and is the consumer that proves it; nothing changes in WebTools |

---

## 15. Considerations

None.
