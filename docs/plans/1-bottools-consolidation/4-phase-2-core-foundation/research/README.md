# Phase 2 — Core foundation: research

This file holds the questions this unit's design rests on that need evidence from outside this repository, and the
earlier findings that already answer the others. Each new question is answered by its own findings file in this folder.
The verification of the claims those findings rest on, and the summary of what they establish, follow below.

**What is already established and not asked again.** The following findings are current: the versions they name are the
ones this build pins, and nothing newer contradicts them. They are cited instead of researched again.

| What the design needs | Answered by |
|---|---|
| Expected failures and misses as `kotlin.Result` carrying stackless subclasses of one open `BotToolsException`; sealed sets only for closed protocols; the cost of the envelope and the narrowing helper that contains it | [`../../research/idiomatic-kotlin-api-shape.md`](../../research/idiomatic-kotlin-api-shape.md) §3 F6, F9 |
| `runCatching` around a suspend call swallows cancellation, and library code never writes it; the `withTimeout` trap; the supervisor and the exception handler | the same file, §3 F7 |
| Identifiers as `@JvmInline value class`es over `Long`, printed unsigned, with JDA conversions one call each way | the same file, §3 F4 |
| What an opt-in marker must be, the levels comparable libraries use, `@SubclassOptInRequired` from Kotlin 2.1.0 and its use on kotlinx.coroutines' `SharedFlow`, the validator's `nonPublicMarkers`, explicit API mode, JVM default methods for interface evolution | the same file, §3 F8 |
| No configuration library in `bottools-core`; `BotConfig`'s fields; the token from `…_TOKEN_FILE` or `…_TOKEN` in a masking `Secret`, never in the properties file; the `_FILE` rules; the start-up validations; `config.loaded` naming keys and sources, never values | [`../../research/bot-runtime-design.md`](../../research/bot-runtime-design.md) §3 F5 |
| The fields a job's persisted state holds: next due, last started, last succeeded, consecutive failures, a cursor | the same file, §3 F4 |
| The ports' shape constraints: one unit of work per method, `update(key, transform)`, `Result` with the failure kinds `NotFound`, `Conflict`, `Busy`, `SchemaTooNew`, `Corrupt` and `Unexpected`, paged reads, one subscription type for every kind with its cursor and health, atomic erasure returning counts, settings as encoded text, idempotent upserts for the importer | [`../../research/sqlite-persistence-stack.md`](../../research/sqlite-persistence-stack.md) §6, and §3 F5 for the owner columns of plugin key-value rows and the shared subscription table |
| kotlin-logging 8.0.7 and slf4j-api 2.0.19 as `implementation` dependencies of a module that logs, no backend in any published runtime, logback 1.6.7 as the tests' backend, and the build's check for a backend | [`../../3-phase-1-build-skeleton/research/logging-backend-check.md`](../../3-phase-1-build-skeleton/research/logging-backend-check.md) |
| What a library at language and API version 2.5 asks of its consumers, and which language features are stable at 2.5; context parameters stable from 2.4.0 except context arguments and callable references | [`../../3-phase-1-build-skeleton/research/kotlin-2-5-consumers.md`](../../3-phase-1-build-skeleton/research/kotlin-2-5-consumers.md) §3 F1, F9 |
| Dokka 2.3.0's regression 4620 and the class shape that triggers it | [`../../3-phase-1-build-skeleton/research/documentation-abi-and-publishing-gates.md`](../../3-phase-1-build-skeleton/research/documentation-abi-and-publishing-gates.md) §3 F3 |
| detekt 2.0.0-alpha.6's type-resolving tasks, and what `SuspendFunSwallowedCancellation` needs to run | [`../../3-phase-1-build-skeleton/research/detekt-on-the-toolchain.md`](../../3-phase-1-build-skeleton/research/detekt-on-the-toolchain.md) |

**Where an earlier finding is asked again.** Three earlier findings rest on premises that have changed, and the questions
below take them up again:

- `suspendCatching` was an internal helper. It is now public, documented and tested in `bottools-core` for every caller,
  so its exact behaviour on cancellation, and what it catches, become part of a published contract (question 1).
- The configuration loader was one closed function. The reading machinery is now public, and applications read their own
  keys through it (question 2).
- The runtime research chose `java.time` for clocks and instants because `kotlin.time.Instant` and `kotlin.time.Clock` were
  not stable on the Kotlin 2.2 toolchain of the time. The build is now at language and API version 2.5 (question 6).

**What is read directly, not researched.** The organisation's rules on stability tiers (R-131), open-ended library design
(R-132), logging (R-30) and test sets (R-12), and the earlier units' documents, are read where the design applies them.

**The unit's blast radius needs no research.** It is surveyed directly in the design. The new code lives in `bottools-core`
and its tests. The change touches `bottools-core/build.gradle.kts`, the version catalog, the module's ABI dump, the README
and the changelog. The four other feature modules declare `api(project(":bottools-core"))` but hold no code that calls it
yet. The parts of the earlier codebase whose roles the new systems take are the token and settings reading of `Bot`, the
data access of `KotGDP`, `D`, `B`, `DataAccessPoint` and `Database.kt`, and the string values of `PropertyCommand`
([architecture §10.2, §10.3](../../architecture.md#10-integration-with-existing-systems-and-adoption)). They sit in the
unbuilt `legacy/` folder and are not edited.

**The current state the questions start from.**

- **The module.** `bottools-core` holds the two stability markers in `com.spartanlabs.bottools.annotation`:
  `@SupportedExtension`, and `@ExperimentalBotToolsApi` (`@RequiresOptIn(level = ERROR)`, binary retention, targets class,
  function, property, constructor and type alias). It declares `api` JDA 6.7.0 and kotlinx-coroutines 1.11.0, and
  `implementation` jda-ktx 0.15.0. Its tests are two component tests of the markers and one integration test of the
  jda-ktx linkage. The version catalog has no entry for kotlin-logging, slf4j-api, MockK or `kotlinx-coroutines-test`.
- **The build.** The Kotlin Gradle plugin 2.5.0-RC, at language and API version 2.5, on a JDK 21 toolchain with a Java
  floor of 21 and Gradle 9.7.1. Every module compiles with `explicitApi()`. Dokka 2.3.0 runs with `reportUndocumented` and
  `failOnWarning`, and the `bottools` umbrella aggregates every module's Dokka and re-exports each module's `sourcesElements`,
  with checks on its sources and javadoc jars. The binary-compatibility validator 0.18.2 runs in `check` with
  `ExperimentalBotToolsApi` in `nonPublicMarkers`. detekt 2.0.0-alpha.6 runs one type-resolving task per Kotlin
  compilation on `check`, with `SuspendFunSwallowedCancellation` active; its compiler is Kotlin 2.4.10, so a file that uses
  a language feature that exists only from Kotlin 2.5 is analysed with reduced accuracy and does not fail the build.
  vanniktech maven-publish 0.37.0 publishes the modules at `1.0.0-SNAPSHOT`. Tests run on JUnit 5 (BOM 5.11.4) with
  kotlin-test, logback-classic 1.6.7 on the test runtime only, and seven test-set tasks that select the
  `com.spartanlabs.testing.<set>.bottools` packages of the `test` source set. `verifyNoLoggingBackend` reads each
  published module's `runtimeClasspath`. No module applies `java-test-fixtures`.
- **Constraints already in force.** No Kotlin context parameters in a public signature. Until the Dokka pin moves to a
  release with the fix of regression 4620, no documented class inherits, from a class in another module, a private member
  typed from that module's `implementation` dependency, such as a class-level logger, so loggers are top-level
  `private val`s.

---

## The questions

### 1. How should `suspendCatching` treat cancellation, and which `Result` helpers sit beside it?

Library code never wraps a suspend call in `runCatching`, because `runCatching` catches the `CancellationException` that
carries a coroutine's cancellation. `suspendCatching` takes its place. It is a public function of `bottools-core`, beside
the `Result` helpers, called by the library's other modules, by applications such as MagicBot and by plugin authors. Its
KDoc states exactly what it catches and what it lets through, and tests in `bottools-core` prove both. Its tier is Stable
Core when the evidence settles that behaviour, and Experimental when it leaves it open. detekt 2.0.0-alpha.6's
`SuspendFunSwallowedCancellation` also flags a `catch` of `CancellationException` or a supertype around a suspend call
unless the clause rethrows `CancellationException` first or starts with `ensureActive()`.

- **Options worth comparing.**
  - Rethrow every `CancellationException`, then wrap everything else.
  - Catch, then check the calling coroutine with `ensureActive()`, so that only the caller's own cancellation propagates and
    a `CancellationException` raised by something else (an inner `withTimeout`, the `await` of a cancelled `Deferred`)
    becomes a failure value.
  - A combination: the caller's cancellation always propagates, and a timeout or a foreign `CancellationException` is
    handled by a rule of its own.
  - What it catches: every `Throwable`, as `runCatching` does; `Exception` only; or every `Throwable` except the fatal ones
    (`VirtualMachineError`, `LinkageError`, `InterruptedException` and the like).
  - Its form: `suspend inline` with a non-suspending block, or a plain `suspend` function taking a `suspend` block; with or
    without a receiver form.
  - The helpers beside it: `foldFailure`, which narrows a failure to `BotToolsException` and rethrows anything else, and any
    other helper a caller of `Result`-returning ports needs (recovering or mapping one failure kind, chaining `Result`s).
- **Requirements an answer must meet.**
  - A caller's own cancellation is never turned into a value: the cancelled coroutine stops at once.
  - The implementation passes `SuspendFunSwallowedCancellation` at detekt 2.0.0-alpha.6 without a suppression.
  - Failures stay `kotlin.Result` carrying stackless `BotToolsException` subclasses; there is no `Either` or two-parameter
    result type.
  - A public `inline` function never needs `@PublishedApi` on a non-public declaration. Because an inline body is compiled
    into the caller, the answer says what inlining would commit the library to, and whether that bears on the tier.
  - It works on kotlinx.coroutines 1.11.0 at language and API version 2.5, and its behaviour can be proved by tests in the
    component set.
- **Evidence that would settle it.** kotlinx.coroutines' issues and documentation on `runCatching` and cancellation (#1814
  and what followed it), on `ensureActive` and `currentCoroutineContext()`, and on `TimeoutCancellationException`; the
  rule's source and tests at detekt 2.0.0-alpha.6, for the shapes it accepts; the cancellation-safe catching helpers of
  comparable libraries (kotlin-result's coroutine module, Arrow's `catch` and its fatal-error rule, others in current use);
  any proposal for such a function in Kotlin or kotlinx.coroutines; the known pitfalls.
- **Findings file:** [`suspend-catching-and-result-helpers.md`](suspend-catching-and-result-helpers.md).

### 2. What shape should the configuration reader take, shared by applications and the library?

Configuration reading is public in `bottools-core`. It offers typed lookups over environment variables and an optional
properties file, the `_FILE` form for secrets with the value held in a masking `Secret`, and every problem collected. An
application declares its own keys under its own prefix and gets one problem list covering its keys and the library's.
`BotConfig.load` is built on the same machinery. The reader is Experimental until an application has built against it.

- **Options worth comparing.**
  - Declared keys: typed key objects, each with its name, parser, default or requiredness and whether it is a secret,
    resolved in one read that returns every problem.
  - A reading session: typed lookups that record problems as they go, and a closing step that returns the assembled value
    or every problem.
  - Binding keys onto a class's constructor, only as far as it can work without reflection or a compiler plugin.
  - How a key's name gives both its environment form (`MAGICBOT_SHARDING_TOTAL`) and its properties-file form
    (`sharding.total`), or each source naming keys its own way.
  - How the reader tells, once the library's keys and the application's are all declared, which keys under the prefix
    nobody declared.
- **Requirements an answer must meet.**
  - The JDK and the Kotlin standard library only: no configuration library, no `kotlin-reflect`, no compiler plugin.
  - The environment and the file contents are inputs, so the reader is testable without the process environment or a file.
  - The environment wins over the properties file.
  - The key prefix is a parameter. `BotConfig.load` reads the library's keys under the prefix the application passes, and
    the application's keys are read in the same pass.
  - Every problem, each a key and a message, comes back in one `Result` failure. Problems with the application's keys and
    the library's come back together, never only the first.
  - Unknown keys under the prefix are logged as warnings, not returned.
  - The token is read only from `…_TOKEN_FILE` or `…_TOKEN`, never from the properties file. It is never logged and never
    shown by `toString`.
  - Typed values the library needs: text, whole numbers, booleans, durations, a shard range with its total, privileged
    intents held as names (no JDA type in `BotConfig`'s signature), and command registration either to a development
    guild, by id, or global. An application adds parsers for its own types.
  - No public read returns `T?`: an optional key has a default or a modelled absent state.
  - No `data class` in API that must evolve. `BotConfig` gains fields in feature releases.
- **Evidence that would settle it.** Hoplite (its accumulating results, its environment mapping, `Masked`); Spring Boot's
  configuration-properties binding (relaxed names, and the failure report that lists every invalid property); SmallRye
  Config's environment-variable mapping rules; Ktor's `ApplicationConfig`; Kord Extensions' `env()`; Arrow's error
  accumulation; the API shape of comparable readers in other languages where it informs a Kotlin design;
  `java.util.Properties` (the encoding of `load(Reader)` against `load(InputStream)`, escapes, duplicate keys); the `_FILE`
  convention's documented forms; how secret-holding types are shaped in comparable libraries (`toString`, `equals`, how
  the value is read).
- **Findings file:** [`configuration-reader.md`](configuration-reader.md).

### 3. What shape should the storage ports and their in-memory reference take where the storage research left it open?

The ports' shape constraints are settled
([`../../research/sqlite-persistence-stack.md`](../../research/sqlite-persistence-stack.md) §6). These points are not:

- what a paged read returns and how a caller continues it, for `subscriptionsDue(kind, now, after, limit)` and for the
  scans of plugin key-value rows per plugin and per guild;
- whether the transform of `update(key, transform)` runs exactly once, what a throwing transform does, and what the call
  returns;
- how an open set of subscription kinds is keyed. The store keys a subscription by guild, channel, kind and target, with
  the kind an open string. The typed kinds, such as the match feed of a linked account, a game's news or a feed URL, are
  defined by the modules that poll them;
- whether the failure kinds under `StorageException` are a closed (sealed) set or open;
- what the erasure report's counts are keyed by, when an in-memory store has no tables, and how reports from several
  sources merge;
- how `InMemoryStorage` makes every port call one atomic unit of work, makes `eraseUser` and `eraseGuild` atomic across
  every store, and keeps reads consistent, under concurrent coroutines.

- **Options worth comparing.**
  - Pages: `Result<List<T>>`, with the caller passing the last key back as `after`; a page type carrying the items and a
    continuation; a `Flow` of pages built on top of the port.
  - In-memory concurrency: one immutable state value swapped by compare-and-set; a coroutine `Mutex`; a JVM lock held
    with no suspension inside; a single-lane dispatcher, as the SQLite writer uses.
  - Kinds: a value class over a validated string, with constants defined by each owning module; an open class hierarchy;
    a sealed type in core.
- **Requirements an answer must meet.**
  - Every method is one complete unit of work. Nothing exposes a transaction, a connection or a cursor, and no transaction
    spans a suspension point.
  - Parameters and results are value-class ids and immutable data, never JDA, `java.sql` or serialization types. Returns
    are `Result<T>`, a miss is `Result.failure(NotFound)`, and a list query returns an empty list on success.
  - One contract suite passes against `InMemoryStorage` now and against `SqliteStorage` later. `SqliteStorage` has one
    writer on `Dispatchers.IO.limitedParallelism(1)` and a few read-only connections. Whatever the contract promises about
    atomicity, ordering, paging and `update` holds for both.
  - The ports cover every operation the parent design names and the flows that use them:
    - a tracker tick reads due subscriptions in pages and the distinct linked accounts behind them, then records each
      poll's cursor on success and its health on failure;
    - a feed poll reads due feed subscriptions in pages, records each poll, and pauses a subscription after a failure
      threshold;
    - delete-my-data runs one atomic erasure over every store, which returns counts that merge with the plugins' own
      reports.
  - Open by default: a sealed set only where the closed set is the contract.
  - The library adds port methods in feature releases.
- **Evidence that would settle it.** Comparable ports with an in-memory and a database implementation behind one contract
  test (Ktor's `SessionStorage`, Red-DiscordBot's configuration drivers and their shared tests, others in current use);
  Spring Data's keyset scrolling (`Window`, `ScrollPosition`); Jetpack DataStore's `updateData`; the documented semantics of
  `ConcurrentHashMap.compute` and `MutableStateFlow.update`; kotlinx.coroutines' `Mutex` and `limitedParallelism`; keyset
  pagination practice; the failure hierarchies of data-access libraries (Spring's `DataAccessException`, Room, Exposed).
- **Findings file:** [`storage-port-shapes.md`](storage-port-shapes.md).

### 4. How should typed guild settings, their codecs and the open string-keyed names the ports use be modelled?

A `Setting<T>(key, codec, default)` types each stored setting while storage holds encoded text, so a new setting needs no
migration. A setting may have no default: the default role of a reaction-role message has none. Administrators read and
set settings as text through the admin plugin, so a setting's codec both encodes for storage and parses and formats what
an administrator types and sees. The ports also key data by names whose set grows with each module: subscription kinds,
the games and account kinds of linked accounts, plugin ids (the owners of plugin key-value rows) and job ids. The registry
of settings belongs to the runtime. This unit ships the `Setting<T>` type, its codecs and the store.

- **Options worth comparing.**
  - The codec: a library-owned interface (`encode(T): String`, `decode(String): Result<T>`), or kotlinx-serialization's
    `KSerializer` with a string format, which would put kotlinx-serialization on `bottools-core`'s API.
  - Defaults: one `Setting<T>` with an optional default, whose read fails with `NotFound` when there is neither a stored
    value nor a default; two setting types, one of which always yields a value; a default given at the read.
  - Supplied codecs: text, whole numbers, booleans, enums by name (with no public `reified` factory), the id types,
    durations, lists.
  - Names: value classes over validated strings (dotted lowercase segments, a length limit), with constants owned by the
    module that defines them; how a name is created from a literal in code and from stored or typed data.
- **Requirements an answer must meet.**
  - No public read returns `T?`. Expected failures return `Result`.
  - No public `reified` or `inline` factory that reaches a non-public declaration, and no `data class` in API that must
    evolve.
  - A key's and a name's stored form is the contract: it is stable across releases.
  - Values that identify a person are ids, never names.
  - JDA-free.
- **Evidence that would settle it.** Typed-key prior art: Jetpack DataStore's preference keys, Ktor's `AttributeKey`,
  Red-DiscordBot's `Config` registration and defaults, Kord Extensions' storage units, Hoplite's decoders, Spring's
  `Converter`. Kotlin's guidance on value classes with validation and private constructors, and `Enum.entries` for enum
  codecs without `reified`. Naming conventions for namespaced keys.
- **Findings file:** [`settings-and-names.md`](settings-and-names.md).

### 5. Which opt-in marker gates implementing a core interface, and how do the published interfaces behave at the binary level on Kotlin 2.5?

Calling a port is Stable Core. Implementing one needs an opt-in, because the library adds methods to the ports in feature
releases. `@SubclassOptInRequired` is the mechanism.

- WebTools ships `ExperimentalForInheritanceWebToolsApi` on its ports. It is `@RequiresOptIn(level = ERROR)`, binary
  retention and `@MustBeDocumented`, with an empty `@Target()`, so that it can only be the argument of
  `@SubclassOptInRequired`.
- kotlinx.coroutines gates `SharedFlow` with `ExperimentalForInheritanceCoroutinesApi`.
- `bottools-core` already has `ExperimentalBotToolsApi`, listed in the validator's `nonPublicMarkers`.
- The library's own `bottools-data-sqlite` implements the ports from another module, and tests implement them as fakes.

- **Options worth comparing.**
  - A marker for inheritance only, on the WebTools and kotlinx.coroutines model.
  - `ExperimentalBotToolsApi` as the argument of `@SubclassOptInRequired`.
  - Implementing as a Supported Extension, with no compiler-enforced opt-in.
- **Requirements an answer must meet.**
  - The gated interfaces stay in the ABI dump, stable to call, while implementing them needs the opt-in. The answer
    establishes what the binary-compatibility validator 0.18.2's `nonPublicMarkers` does with an interface annotated
    `@SubclassOptInRequired(X)`, both when `X` is a listed marker and when it is not.
  - Dokka 2.3.0, with `reportUndocumented` and `failOnWarning`, documents the marker and the gated interfaces without a
    warning.
  - The answer establishes:
    - whether `@SubclassOptInRequired` is stable at Kotlin 2.5 or itself experimental;
    - what it does on a `fun interface` used through a lambda, on an anonymous object, on delegation with `by`, on a
      sub-interface, and on an implementer in the same module, such as `InMemoryStorage`.
  - Value-class ids and `kotlin.Result` in suspend interface methods. The answer establishes:
    - the mangled JVM names those methods get in the dump;
    - any open compiler defect on Kotlin 2.5 with a `Result` or a value class returned from a suspend interface method or
      overridden across modules;
    - whether MockK, the organisation's mocking library, now handles `suspend … : Result<T>` (its issue #1073), which
      decides whether this unit's tests need MockK at all.
- **Evidence that would settle it.** Kotlin's documentation and release notes on opt-in and `@SubclassOptInRequired` up to
  2.5; Kotlin's issue tracker on it, and on value classes and `Result` in suspend functions; the validator's source at
  0.18.2; Dokka 2.3.0's behaviour; WebTools' marker and its uses in `webtools-http`; kotlinx.coroutines' marker; MockK's
  issues and its newest release.
- **Findings file:** [`implementation-opt-in-and-binary-surface.md`](implementation-opt-in-and-binary-surface.md).

### 6. Which time types should core's public signatures use on Kotlin 2.5?

Core's public signatures carry time in three places:

- the ports carry timestamps: a subscription's last poll and last success, a job's next due and last run, and the `now`
  passed to `subscriptionsDue`;
- configuration carries durations: the shutdown and ready timeouts;
- settings codecs may carry durations.

The parent design uses `java.time` (`Instant`, and an injected `InstantSource`). It chose it when the toolchain was Kotlin
2.2, where `kotlin.time.Instant` and `kotlin.time.Clock` were not stable. They are stable from Kotlin 2.3.0, and the build
is now at language and API version 2.5. Other facts bear on the choice:

- The runtime's daily schedules need a time of day and a zone, which the Kotlin standard library does not have.
- WebTools' clock seam is `WallClock`, in epoch milliseconds.
- JDA reports times as `java.time.OffsetDateTime`.
- SQLite stores epoch milliseconds.

- **Options worth comparing.**
  - `java.time` throughout: `Instant`, `InstantSource`, `java.time.Duration`.
  - `kotlin.time` throughout: `Instant`, `Clock`, `Duration`.
  - `kotlin.time.Duration` for durations, with `java.time` instants and clock.
  - kotlinx-datetime, only if nothing else serves, since it would be a dependency of every consumer.
- **Requirements an answer must meet.**
  - One injected clock drives the jobs, the HTTP cache and budget, and tests on virtual time with `kotlinx-coroutines-test`.
  - No public signature of a stable tier needs an opt-in, on JDK 21 at language and API version 2.5.
  - Conversions to JDA's and WebTools' time types are cheap and lossless at millisecond precision.
  - Durations in configuration text read naturally (`10s`, or ISO-8601), and a value that does not parse is a problem
    like any other.
- **Evidence that would settle it.** Kotlin 2.3 to 2.5 release notes and the standard library's API documentation for
  `kotlin.time.Instant`, `Clock`, their conversions to and from `java.time`, and `Duration.parse`'s formats;
  kotlinx-datetime's migration notes; `kotlinx-coroutines-test`'s time sources; what comparable Kotlin libraries built on
  Kotlin 2.3 or later expose.
- **Findings file:** [`time-types.md`](time-types.md).

### 7. How is one port contract suite packaged so that it runs against the in-memory store here and against SQLite later, without being published?

One contract suite lives in `bottools-core`'s unpublished `java-test-fixtures` source set. This unit runs it against
`InMemoryStorage` in the component set. `bottools-data-sqlite` later runs the same suite against `SqliteStorage` in its
integration set. The build's gates (the current state above) apply per module, and no module applies `java-test-fixtures`
yet. `bottools-http`'s own test fixtures come in a later unit.

- **Options worth comparing.**
  - `java-test-fixtures` in `bottools-core`, consumed as `testFixtures(project(":bottools-core"))`, with its variants kept
    out of publication.
  - A separate, unpublished module that holds the suite.
  - The suite's form: abstract classes, one per port; JUnit 5 test interfaces with default methods; dynamic tests from a
    `@TestFactory`; parameterized tests over implementations.
- **Requirements an answer must meet.**
  - Nothing from the fixtures reaches a published artifact, the published module metadata, the umbrella's jars or the API
    reference, and the publication and release-metadata checks keep passing.
  - Each gate either applies to the fixtures as it should or skips them by design: explicit API mode, Dokka, the
    validator, and detekt's type-resolving task for the new compilation.
  - The suite exercises suspend ports with `kotlinx-coroutines-test` 1.11.0's `runTest`, or the answer says why not, on
    JUnit 5 and kotlin-test. A concrete subclass in each module's test source set runs it under that set's task.
  - The fixtures see what they need of `bottools-core`, including its `internal` declarations where the design needs them,
    across the `main`, `testFixtures` and `test` compilations at Kotlin 2.5.
  - It works with Gradle 9.7.1's configuration cache.
- **Evidence that would settle it.**
  - Gradle's `java-test-fixtures` documentation, and how its variants are kept out of a publication.
  - The Kotlin Gradle plugin: how it associates the `testFixtures` compilation with `main` and `test` with
    `testFixtures`, and the scope of explicit API mode.
  - The sources of vanniktech maven-publish 0.37.0, Dokka 2.3.0 and the validator 0.18.2: how each selects source sets
    and treats test fixtures.
  - detekt's per-compilation tasks.
  - JUnit 5's inheritance of test methods from abstract classes and from interfaces' default methods.
  - Builds that publish a library without its test fixtures, or with them on purpose.
- **Findings file:** [`contract-suite-packaging.md`](contract-suite-packaging.md).

### 8. How does library code emit named logging events through kotlin-logging, and what form does the list of event names take?

Library code logs through kotlin-logging 8.0.7, an `implementation` dependency that never appears in a public signature,
on slf4j-api 2.0.19. No backend is shipped, and logback 1.6.7 is the tests' backend.

- Events carry a name from a closed list (`config.loaded`, `plugin.installed`, `intents.resolved`, `shard.ready`,
  `bot.ready`, `commands.registered`, `job.degraded`, `job.recovered`, `bot.stopped`, `bot.failed`, and others) together
  with key-values.
- Values that identify a person are ids, never names. A secret is never logged.
- The first failure of a job logs at WARN, and repeats log at DEBUG.
- The list lives in `bottools-core` at the Experimental tier, and each later module adds its own names.
- Loggers are top-level `private val`s.
- `BotConfig.load` logs `config.loaded`, and a warning for each unknown key.

- **Options worth comparing.**
  - The event name as a key-value (`event=config.loaded`), through kotlin-logging's event builder and slf4j 2's fluent API;
    as an slf4j `Marker`; as the message text; as the logger's name.
  - The list's form: an enum per module; a value class over a validated name, with constants per module; `const val`
    strings; a sealed hierarchy.
  - How tests assert an event: logback's `ListAppender`, which needs logback on the test compile classpath; a test-only
    slf4j backend; a library-side sink.
- **Requirements an answer must meet.**
  - kotlin-logging and slf4j stay out of every public signature, inline body, supertype and default argument.
  - The names are documented and stable enough for an operator's log queries, while the list may grow.
  - Component-set tests can assert that an event was emitted with its key-values, with no logging backend in any
    published runtime.
  - logback's default text output shows the event name.
- **Evidence that would settle it.** kotlin-logging 8.0.7's source (its event builder, how its payload reaches slf4j 2's
  fluent API, how a top-level logger is named); slf4j 2.0.19's fluent API; logback 1.6's rendering of key-values and its
  JSON encoders; structured-logging naming conventions (OpenTelemetry's event names, Elastic Common Schema); how libraries
  publish a catalogue of their log events; the organisation's own libraries' practice, where they have one.
- **Findings file:** [`logging-events.md`](logging-events.md).

### 9. Do the `Result` helpers, `suspendCatching` and the failure base behave on this build's toolchain when called from another module?

The answers to questions 1, 2, 5 and 6 rest in part on reading sources rather than running them. Kotlin 2.5.0 has a
regression, KT-92303: a `suspend inline` function returning `Result`, declared in one module and called from another,
hands its caller a boxed `Result` when the inlined call suspends. The helpers beside `suspendCatching` (`foldFailure`,
`flatMap`, `recoverFailure`) are public, `inline` and not `suspend`, return `Result` or a caller-chosen type, and are called
from other modules with lambdas that suspend. Whether they share the defect decides whether they can stay `inline`.

- **Options worth comparing.**
  - The helpers stay public, non-suspend and `inline`.
  - The helpers become non-inline: a `suspend` form taking a `suspend` lambda, a plain form taking a plain lambda, or both.
  - The helpers stay `inline`, with the defect's shapes documented and covered by a cross-module test.
- **Requirements an answer must meet.**
  - A helper called from another module, with a lambda that really suspends, returns the value or failure it would return
    in its own module, on Kotlin 2.5.0 and on 2.5.0-RC, the version the build pins.
  - The `ensureActive`-first body of `suspendCatching` passes `SuspendFunSwallowedCancellation` at detekt
    2.0.0-alpha.6 in a real run, and a variant that breaks the rule's accepted shape is reported, so the run is known to
    inspect the body.
  - `BotToolsException`'s supertype call to the protected four-argument `Exception` constructor compiles in explicit API
    mode at language and API version 2.5, and an instance has an empty stack trace while its cause keeps its own.
  - A non-suspend `fun interface` method returning `Result`, implemented by a lambda in another module, returns its value
    without a second wrapping.
  - `Duration.parseOrNull` reads the forms configuration accepts (`10s`, `1h 30m`, `PT1H30M`) and returns null, without
    throwing, for the forms it rejects; the `kotlin.time` types in a public signature need no opt-in at API version 2.5.
- **Evidence that would settle it.** Small builds compiled and run on Kotlin 2.5.0 and 2.5.0-RC, with the declarations in
  one module and the callers in another; a detekt 2.0.0-alpha.6 run with type resolution on the recommended body; KT-92303
  and the issues it links.
- **Findings file:** [`result-helpers-on-the-toolchain.md`](result-helpers-on-the-toolchain.md).

---

## Verification results

Each findings file ends with the load-bearing claims its recommendation rests on. All 172 were checked again on 2026-12-06
against their sources, at the version or date each names, and every source was reached. 168 hold against their sources
and one fails. The other three record what the compiled probes of question 9 showed; no source opened contradicts them.
None is left unclear.

| Findings file | Claims | Hold | Fail |
|---|---|---|---|
| [`suspend-catching-and-result-helpers.md`](suspend-catching-and-result-helpers.md) | 35 | 35 | 0 |
| [`configuration-reader.md`](configuration-reader.md) | 18 | 18 | 0 |
| [`storage-port-shapes.md`](storage-port-shapes.md) | 19 | 19 | 0 |
| [`settings-and-names.md`](settings-and-names.md) | 16 | 16 | 0 |
| [`implementation-opt-in-and-binary-surface.md`](implementation-opt-in-and-binary-surface.md) | 15 | 15 | 0 |
| [`time-types.md`](time-types.md) | 22 | 22 | 0 |
| [`contract-suite-packaging.md`](contract-suite-packaging.md) | 14 | 14 | 0 |
| [`logging-events.md`](logging-events.md) | 20 | 19 | 1 |
| [`result-helpers-on-the-toolchain.md`](result-helpers-on-the-toolchain.md) | 13 | 10, and 3 observed | 0 |

**The claim that fails.** `logging-events.md` claim 20 cites the slf4j manual for what slf4j does with two providers on one
classpath, and the manual does not say it. The behaviour holds in the code: `LoggerFactory.bind()` at `v_2.0.19`
([lines 195–198](https://github.com/qos-ch/slf4j/blob/v_2.0.19/slf4j-api/src/main/java/org/slf4j/LoggerFactory.java))
warns "Class path contains multiple SLF4J providers" and binds the first provider in the list `ServiceLoader` builds in
classpath order, and slf4j's [error codes page](https://www.slf4j.org/codes.html) says the choice is to be treated as
random. The finding's conclusion, that the test classpath carries one provider and no second, recording one, stands on
that source.

**Claims that hold with a narrower reading.** Fourteen claims hold with a caveat. Three rest on experiments, listed
below. Four differ from their sources in wording only: a paraphrase, or a quoted comment that differs from the line it
names while the quoted code matches. The other seven, and one claim whose source puts it in an implementation note,
change what a finding may be used for or where its source is read:

- `suspend-catching-and-result-helpers.md` claim 18. kotlinx.coroutines' `FlowExceptions.kt` shows that
  `AbortFlowException` is a `CancellationException`. That a collector's `emit` throws it rests on claim 14, not on that file.
- `configuration-reader.md` claim 16. The time stability of `MessageDigest.isEqual` is an `@implNote` of the JDK's
  implementation, not part of the method's specification. `Secret`'s documentation can say it compares through
  `MessageDigest.isEqual`; it cannot promise constant time as a contract of its own.
- `storage-port-shapes.md` claim 18. Red-DiscordBot runs one shared suite once per backend, choosing the backend with the
  `RED_STORAGE_TYPE` environment variable in separate tox environments; there is no test file per backend. The
  shared-suite pattern the finding takes from it holds.
- `settings-and-names.md` claim 2. Ktor's `AttributeKey` is a `data class` over its name and its `TypeInfo`, so its
  equality includes the type and its name is more than a diagnostic. The finding's recommendation for `Setting<T>`,
  identity equality with the runtime's registry rejecting a duplicate key, does not rest on Ktor's equality.
- `settings-and-names.md` claim 10. Spring's issue #32324 is closed as completed (2024-03-01): Spring now calls a value
  class's constructor function. The hazard it illustrates remains for any reflective or generated construction, which is
  why every storage adapter and the importer build names through `parse`.
- `time-types.md` claim 6. The standard library has `TimeSource.asClock` and no conversion the other way, while
  kotlinx-datetime 0.8.0 still ships a deprecated `Clock.asTimeSource()`. The claim is true of the standard library, which
  is all `bottools-core` depends on.
- `contract-suite-packaging.md` claim 5. vanniktech maven-publish adds the test fixtures' sources variant only when the
  module's sources jar is configured as sources, as this build's is. The recommended skip looks each variant up by name and
  skips only those that exist, so it holds either way.
- `contract-suite-packaging.md` claim 14. WebTools' default branch is `master`; the claim's `blob/main` link is dead, and
  the text it quotes is at `webtools-http/build.gradle.kts` lines 70–71 and 92 on `master` at `3cbbd37`.

**Experiments not reproduced.** Three claims rest on an experiment and were checked against source only:

- `configuration-reader.md` F6, the measured behaviours of `java.util.Properties` on JDK 23.0.2. Its `loadConvert` is
  byte-identical at `jdk-21+35` and `jdk-23+37`, so the measurements carry to the JDK 21 toolchain.
- `implementation-opt-in-and-binary-surface.md` claim 10, that KT-77950 does not reproduce on Kotlin 2.5.0-RC. The issue
  itself is open and its quotes match.
- `time-types.md` claim 14, WebTools' measurement of a cache entry's lifetime on real and virtual time. The quoted
  document holds both quotes.

The probes of `result-helpers-on-the-toolchain.md` (its claims 2, 5 and 13) are observations of builds run on Kotlin
2.5.0 and 2.5.0-RC; the sources beside them hold. KT-92303 is open: `Submitted`, with no fix version, last updated
2026-12-03. detekt's rule accepts the cancellation check only as the first statement of the `catch`, written exactly
`if (e is CancellationException) currentCoroutineContext().ensureActive()`: it compares the receiver and the selector
text, so `coroutineContext.ensureActive()` or a braced body is reported.

**Newer releases than the versions cited.** None changes a cited fact:

- Kotlin 2.5.0 is final on Maven Central since 2026-12-02. The standard-library files cited (`Clock.kt`, `Instant.kt`,
  `Duration.kt`, `Clocks.kt` and both conversion files) and `OptIn.kt` are byte-identical between `v2.5.0-RC` and
  `v2.5.0`. The build pins the Kotlin Gradle plugin at 2.5.0-RC.
- detekt 2.0.0-alpha.7 (2026-11-29) leaves `SuspendFunSwallowedCancellation`'s logic and tests as alpha.6 has them, and
  `ForbiddenMethodCall` still inactive by default.
- logback 1.6.8 (2026-11-19) keeps `ListAppender` and `AppenderBase` unchanged, and its rewritten `JsonEncoder` still
  writes key-values. slf4j 2.0.20 leaves `DefaultLoggingEventBuilder` unchanged. logstash-logback-encoder 9.0 keeps the
  key-value logic on Jackson 3.
- MockK 1.14.13 (2026-12-01) is the newest release, and its issue #1073 is open.
- Gradle 9.9.3 keeps the test-fixtures text cited at 9.7.1. vanniktech maven-publish 0.37.0 and the binary-compatibility
  validator 0.18.2 are still the newest releases.

**Claims about this repository.** Checked directly against the code, and all hold:

- `build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts`: line 42 lists `ExperimentalBotToolsApi` in
  `nonPublicMarkers`, line 67 declares logback `testRuntimeOnly`, and line 72 hands the seven test-set tasks the `test`
  source set's classes and runtime classpath.
- `build-logic/src/main/kotlin/bottools.published-library.gradle.kts` line 99: the no-backend check reads each published
  module's `runtimeClasspath`.
- `config/detekt/detekt.yml` lines 5–6 switch `SuspendFunSwallowedCancellation` on.
- `DetektSuspendFunSwallowedCancellationIntegrationTest.kt` line 236 holds the rethrow-first shape that passes the rule
  in a real build.
- The two markers in `com.spartanlabs.bottools.annotation` are declared as the current state above describes, and they
  are `bottools-core`'s only main sources. The version catalog has no entry for kotlin-logging, slf4j-api, MockK or
  `kotlinx-coroutines-test`.
- The test-support package `com.spartanlabs.testing.support.bottools.buildlogic` exists in `build-logic`'s tests.
- `legacy/src/main/kotlin/bottools/commands/PropertyCommand.kt` lines 6–30 hold `PropertyCommand`, and line 31 starts
  `TargetablePropertyCommand`.
- The parent architecture's lines cited by the findings (659–661, 809–814, 980, 1032–1035, 1311 and 1428) say what the
  findings quote.

**Did not hold in the build.** What a unit's build found against a finding its plan rests on:

- `contract-suite-packaging.md` F7, on the rules whose `excludes` gain `'**/testFixtures/**'`. Of the eight rules it names
  as the ones a contract suite hits, `StringLiteralDuplication` and `LateinitUsage` are inactive by default at detekt
  2.0.0-alpha.6, so they report nothing to exempt; and it leaves out `InstanceOfCheckForException`, `ForEachOnRange` and
  `SpreadOperator`, which are active and carry detekt's test paths, so each reports test code in `src/testFixtures` that
  trips it ([default-detekt-config.yml at v2.0.0-alpha.6](https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-core/src/main/resources/default-detekt-config.yml),
  lines 145, 238, 404, 407 and 491). `test-fixtures-packaging` (#65) restates the nine active rules of the fifteen that
  carry the test paths. In its nested builds each of the nine reports a seed in `src/main`, naming its rule, and leaves the
  same seed alone in `src/testFixtures`
  ([its as-built record, §2](../65-test-fixtures-packaging/final-implementation.md#2-acceptance)). The finding's other
  claims that those builds reach held there: `detektTestFixtures` joins `check`, and it runs with type resolution, since
  `ForbiddenMethodCall` and `SuspendFunSwallowedCancellation`, which need it, report their seeds in test fixtures.
- `time-types.md` [§5](time-types.md#5-pitfalls-and-regrets), item 8, on cutting a time to whole milliseconds. It says, as
  the function's KDoc does, that `Instant.toEpochMilliseconds()` drops the part below a millisecond toward zero. That holds
  from the epoch on. For a time before the epoch the function returns the earlier millisecond: on Kotlin 2.5.0-RC, a time
  one nanosecond before the epoch is cut to one millisecond before it, where a cut toward zero gives the epoch.
  `RecordedTimeDeterministicTest` shows it in `storage-subscriptions-and-erasure` (#71)
  ([its as-built record, §3.2](../71-storage-subscriptions-and-erasure/final-implementation.md#32-the-test-classes)). No
  design changes with it: the unit's plan states what the function does
  ([its §2.2](../71-storage-subscriptions-and-erasure/plan.md#22-outside-world-facts-this-unit-rests-on)), and the item's
  advice, to compare stored times at whole milliseconds, holds.

---

## Summary

The findings settle every point the questions raised. Where two findings define the same thing separately, the
resolution below is the one the design takes: one grammar for names, one vocabulary for parsing text into typed values,
and a stored due time for subscriptions.

### Failures and the `Result` helpers

- **The base.** Expected failures stay `kotlin.Result` carrying stackless subclasses of one base:
  `public abstract class BotToolsException protected constructor(message: String?, cause: Throwable? = null) :
  Exception(message, cause, true, false)`. The protected four-argument constructor turns the stack trace off and keeps
  suppression on, and a cause keeps its own frames (observed with subclasses in two modules,
  [`result-helpers-on-the-toolchain.md`](result-helpers-on-the-toolchain.md) F6). This leaves no initialisation-order trap
  and no extra public member, which an override of `fillInStackTrace` has
  ([`suspend-catching-and-result-helpers.md`](suspend-catching-and-result-helpers.md) §6.5). `abstract` keeps the base
  open to other modules and plugins, and nothing needs a bare instance of it.
- **The kinds.** A failure kind is an open class unless the closed set is the contract. `StorageException` is abstract,
  with six open kinds (`NotFound`, `Conflict`, `Busy`, `SchemaTooNew`, `Corrupt`, `Unexpected`). An implementation raises
  one of them or a subclass of one, so a caller branches on the six with an `else`
  ([`storage-port-shapes.md`](storage-port-shapes.md) §6.5). A kind carries the dataset name and what its handling needs,
  never a key's text, which can hold a secret. `Unexpected` carries the cause, and `Busy` is the one transient kind. Text
  that does not parse is an open `ValueFormatException` whose `expected` is a phrase for the person who typed it
  ([`settings-and-names.md`](settings-and-names.md) §6).
- **The helpers.** `foldFailure` narrows a failure to the base and rethrows any other. `flatMap` chains. `recoverFailure<F>`
  recovers one kind and passes every other failure through as a value. All three are public, non-suspend `inline`
  functions, and none reaches a non-public declaration.
  - KT-92303, a Kotlin 2.5.0 regression, hands a caller a boxed `Result` from a `suspend inline` function declared in
    another module. It does not reach these helpers: 29 cross-module shapes with lambdas that suspend pass on 2.5.0 and on
    2.5.0-RC, while the issue's own sample fails in the same builds
    ([`result-helpers-on-the-toolchain.md`](result-helpers-on-the-toolchain.md) F1–F3).
  - The library publishes no `suspend inline` function that returns `Result`, and a suspending helper, if one is ever
    needed, is non-inline.
  - A test in one module cannot see the defect, so a call from a second module guards these shapes on every change of
    Kotlin version.
- **Not added.** A `mapFailure` waits for a second call site. The standard library's `mapCatching` and `recoverCatching`
  are not used with suspending lambdas, because both call `runCatching`. An `Either` or a two-parameter result type, and a
  sealed failure hierarchy, do not fit: other modules add stores and kinds.

### `suspendCatching`

- **The contract.** `public suspend fun <T> suspendCatching(block: suspend () -> T): Result<T>`, non-inline, with no
  receiver form.
  - A value is returned as a success. Any `Exception` is returned as a failure, the same instance.
  - On a `CancellationException` it first calls `currentCoroutineContext().ensureActive()`. The caller's own cancellation
    therefore propagates, and any other `CancellationException` is returned as the failure, unchanged: an inner
    `withTimeout`, the `await` of a cancelled `Deferred`, or one thrown with nothing cancelled.
  - An `Error` is never caught.
  - `InterruptedException` is captured like any other `Exception`. Coroutines turn interruption into cancellation
    through `runInterruptible`, and the other path, an `ExecutorService` shutting down and interrupting a blocked thread,
    does not reach this library's coroutine code.
- **The evidence.** This is the idiom kotlinx.coroutines 1.11.0's own documentation gives in three places, and the shape
  detekt's rule is written to accept
  ([`suspend-catching-and-result-helpers.md`](suspend-catching-and-result-helpers.md) §2, §6).
  - Six cancellation cases, run across modules on 2.5.0 and 2.5.0-RC, give the results the contract states
    ([`result-helpers-on-the-toolchain.md`](result-helpers-on-the-toolchain.md) F4).
  - A real detekt 2.0.0-alpha.6 run reports no `SuspendFunSwallowedCancellation` finding for the body. It reports each
    variant that breaks the accepted shape (F5).
- **The behaviour is settled.** Upstream still disputes what a coroutines library should do with a `CancellationException`
  that is not the caller's: kotlinx.coroutines #1814 and #3658 are both open. The contract is defined by the caller's job
  state, not by what `await` or `withTimeout` throw, so that dispute does not move it.
- **Where sources disagree.** kotlin-result, WebTools and Now in Android rethrow every `CancellationException`, and Arrow
  rethrows it with its fatal set.
  - That shape turns an inner timeout, a cancelled `Deferred` and a stray `CancellationException` into a silent
    cancellation of the caller, the trap WebTools patches by hand.
  - It protects only a wrapped `Flow` `emit`, which this library's blocks almost never contain.
  - The `ensureActive` contract holds, with two limits stated in its KDoc: a `Flow`'s `emit` is never wrapped, and a
    captured `CancellationException` is never rethrown without `ensureActive()`.
- **detekt's `TooGenericExceptionCaught`.** This rule is active by default and reports `catch (e: Exception)` in this body,
  and in the rethrow-first shape alike (F5).
  - The function catches every `Exception` by contract, so it carries `@Suppress("TooGenericExceptionCaught")` with a
    one-line reason. The suppression names that rule only.
  - A rule-scoped `excludes` in `detekt.yml` also gives a clean run. It is not used, because it ties the configuration to
    one file's path and must restate the rule's default test paths.

### Identifiers and names

- **The ids.** `GuildId`, `UserId`, `ChannelId`, `RoleId` and `MessageId` stay `@JvmInline value class`es over `Long`, printed
  unsigned ([`../../research/idiomatic-kotlin-api-shape.md`](../../research/idiomatic-kotlin-api-shape.md) §3 F4).
  - Their package and names are fixed now. The JVM name of every port method that takes an id embeds the id class's
    qualified name, so moving one later breaks every such method
    ([`implementation-opt-in-and-binary-surface.md`](implementation-opt-in-and-binary-surface.md) §5).
  - Each id's `value` property carries KDoc, which `reportUndocumented` requires.
- **The names.** `SubscriptionKind`, `GameId`, `AccountKind`, `PluginId`, `JobId`, `SettingKey` and `EventName` are each a
  `@JvmInline value class` over a validated string, with one grammar: one or more segments joined by `.`, each
  `[a-z][a-z0-9]*(_[a-z0-9]+)*`, at most 64 characters ([`settings-and-names.md`](settings-and-names.md) §6). The logging
  finding proposed a narrower pattern for `EventName` and wrote its name type to follow the shared one
  ([`logging-events.md`](logging-events.md) §8). One grammar keeps one validator, one round-trip test and one message.
  - The public constructor serves literals in code and throws `IllegalArgumentException`.
  - `parse(text): Result<…>` is the only path for stored or typed data, and never trims or folds case. A value class's
    `init` runs only through its constructor, so storage adapters and the importer build names through `parse`.
  - `toString()` is the bare text, equality is the text's, and names are `Comparable`.
- **Constants.** A constant for a name another module owns lives in that module, as an extension property on the name's
  companion (`GameId.Companion.Dota2`). Core defines none of them. A test in the owning module touches each constant,
  because an invalid literal fails at class initialisation.

### Settings, codecs and one parsing vocabulary

- **The codec** is a library-owned `TextCodec<T : Any>` ([`settings-and-names.md`](settings-and-names.md) §2, §6). It has:
  - the stored form: `encode`, and a strict `decode` returning `Result`;
  - the administrator's form: a lenient `parse`, defaulting to `decode` of the trimmed input, and `format`, defaulting to
    `encode`;
  - `expects`, a phrase for help and errors.

  `KSerializer` would put kotlinx-serialization on core's API, report bad input by exceptions and offer no lenient form.
- **One parsing vocabulary.** Configuration and settings both turn text into typed values, and their two findings define
  separate sets (`ConfigParser` with `ConfigParsers`, and `TextCodecs`) that accept different spellings of a boolean.
  They are one seam.
  - A parse-only `fun interface TextParser<out T : Any>` is the base, and `TextCodec<T>` extends it.
  - Configuration keys take a `TextParser`, and every supplied codec is one.
  - Each value type has one grammar, defined once:
    - booleans are stored as `true` or `false`, and accept one documented set of spellings;
    - whole numbers take a range;
    - durations take a finite, positive range and read through `Duration.parseOrNull`;
    - ids read their unsigned decimal form or the matching mention;
    - enums match by name, ignoring case, over the caller's `Enum.entries`;
    - lists split on unescaped commas, with `\,` and `\\` as escapes.
  - A lambda `TextParser` and a `TextCodec` object declared in one module and used through `TextParser` in another
    return their value with no second wrapping (observed,
    [`result-helpers-on-the-toolchain.md`](result-helpers-on-the-toolchain.md) F7).
  - A failure reports what was expected, never the input, so a secret's text never reaches a problem list.
  - The duration and list codecs ship with the rest, because configuration needs both and the duration type is settled.
- **The setting.** `Setting<T : Any>` is one final class, Stable Core, with an optional default and identity equality.
  - A read returns the stored value decoded, or else the default, or else `NotFound`. Stored text that does not decode is
    `Corrupt`, never a silent fall back to the default.
  - `hasDefault` and `defaultValue(): Result<T>` expose the default without a `T?`.
  - Equality on the key would hide two codecs stored under one key. The runtime's registry rejects a duplicate key
    instead.
  - Typed access is a set of extensions on `GuildSettingStore`: `read`, `write`, and `readFormatted` and `writeParsed`,
    which the administrator's commands use.

### Configuration

- **Declared keys, resolved in one pass** ([`configuration-reader.md`](configuration-reader.md) §2, §6).
  - A `ConfigKey<T>` carries a canonical name, a parser, and whether it is required, defaulted or secret.
  - The library's keys and an application's combine into one `ConfigSchema`, with cross-field checks.
  - One `read(ConfigInputs(prefix, environment, properties, secretFiles))` returns `Result<ConfigValues>`. Its failure is
    one `ConfigFailure` listing every problem, the application's and the library's together.
  - The declared set is what makes unknown-key detection, collision detection and the secrecy rule possible before any
    value is read. A reading session cannot know that set in advance, and binding onto a constructor needs reflection or a
    compiler plugin.
- **Names map forward only.** A key is dotted lowercase segments in kebab case.
  - Its environment form is the prefix, then the key with `.` and `-` replaced by `_`, in upper case:
    `MAGICBOT_SHUTDOWN_CANCEL_TIMEOUT`.
  - Its properties form carries the prefix in lower case: `magicbot.shutdown.cancel-timeout`.
  - The secret `token` reads `MAGICBOT_TOKEN_FILE`, then `MAGICBOT_TOKEN`, and has no properties form.
  - Two keys with one environment form throw when the schema is assembled. There is no relaxed binding and no reverse
    mapping, because an environment name cannot be mapped back exactly.
  - Configuration keys keep kebab segments, the naming strategy SmallRye Config's mappings use by default, while stored
    names and event names keep the names' grammar: a configuration key is what an operator writes in a file, not a value
    the library stores.
  - The parent design's camelCase shutdown keys become `shutdown.grace`, `shutdown.cancel-timeout` and
    `shutdown.jda-timeout`. `sharding.total`, `sharding.range` and `jobs.enabled` stand.
- **Resolution of one key.**
  - The environment wins, then the file, then the default or a missing-key problem.
  - A blank value is not set.
  - Values are trimmed, and a secret read from a `_FILE` loses trailing line terminators only.
  - `X` and `X_FILE` both set is a problem that names both variables, never their values.
  - There is one `read` per prefix.
- **Unknown keys.** They are the names under the prefix that no declared key in the one read accounts for. Environment
  names are compared by the upper-case prefix, ignoring case, and file keys by the lower-case prefix.
  - Each is one warning, with the nearest declared name as a hint and never a value. None is returned.
  - A schema may reserve a namespace that another tool owns under the prefix.
- **`Secret`** is a final class over a `String`, because JDA takes the token as a `String` and the environment hands one out.
  - Its value is read through `expose()`.
  - `toString` is constant.
  - Equality is by value through `MessageDigest.isEqual`, time-stable in the JDK's implementation though not by its
    specification.
  - `hashCode` is constant.
  - It is not a `data class` and not `Serializable`.
- **`BotConfig`** is a final class with a private constructor and a `Builder`, one `var` with a default per field.
  - `Builder.build()` and `BotConfig.load(prefix, environment, properties)` both return `Result<BotConfig>` and run the
    same internal rule functions, so construction in code and loading share one validation.
  - Its fields are:
    - the token;
    - the shard total (`Recommended` or `Fixed(n)`) and range;
    - the allowed privileged intents, as names;
    - the typed-mode switches;
    - the registration scope (`Global` or `Guild(GuildId)`);
    - the shutdown timeouts and the ready timeout, as `kotlin.time.Duration`;
    - `jobs.enabled`;
    - erase-on-guild-leave.
  - A feature release adds a property and a `var`, so the ABI dump only grows.
  - An absence that means something is a sealed domain value, never `T?`.
- **Tiers.**
  - `BotConfig`, its `Builder`, `build`, `load`, `Secret`, `ConfigFailure` and `ConfigProblem` use no Experimental type,
    so they are Stable Core.
  - The reader (`ConfigKey`, `ConfigSchema`, `ConfigInputs`, `ConfigValues`, `BotConfig.keys` and `BotConfig.from`) is
    Experimental until an application has built against it.
- **`config.loaded`** names each key and its source, never a value.
- **Not fixed.** The material read does not fix the key names of the typed-mode switches or the list of privileged-intent
  names. The three JDA constant names map to JDA without a JDA type in the signature.

### Storage ports and `InMemoryStorage`

- **The ports.** `AccountLinkStore`, `SubscriptionStore`, `GuildSettingStore`, `JobStateStore`, `PluginKvStore` and
  `UserDataEraser` ([`storage-port-shapes.md`](storage-port-shapes.md) §6).
  - Every method is one complete unit of work returning `Result<T>`, written out in each method. A miss is `NotFound`,
    and a list query returns an empty list on success.
  - Parameters and results are value-class ids and immutable plain classes.
- **Paging.**
  - A paged read returns `Result<List<T>>` and takes `after` and `limit`. `after` is an exclusive position built from
    the last element received. `limit` runs from 1 to a documented maximum, and a value outside it is a precondition
    failure. A page shorter than `limit` is the last.
  - Order is pinned: ids by their stored `Long`, instants by epoch milliseconds, text by UTF-8 byte order.
  - A due read comes most-overdue first, by `(nextPollAt, key)` through a `DuePosition`. A row recorded during a scan
    then leaves the due set without shifting the others, and a tick that ends early on a rate limit does not starve the
    rows that sort last. Lists per guild and key-value scans go by key.
  - Cold `Flow` page helpers are extension functions, Experimental until the tracker and the feed poll have used them.
    Bounded reads stay unpaged.
- **`update(key, transform: (String?) -> String): Result<String>`.**
  - The transform is not `suspend`. It runs at most once, exactly once when the call succeeds, and is never retried.
  - A throwing transform propagates unchanged and writes nothing.
  - The call returns the stored value. A call from a cancelled coroutine applies nothing.
  - Job state and subscriptions use named transitions, and settings a plain upsert of encoded text.
- **Subscriptions.**
  - A subscription is keyed by guild, channel, kind and target. The target is bounded text: an account owner's user id
    in decimal, an app id, or a feed URL.
  - The person a row is about is a separate stored subject, `Nobody` or `User(id)`. It is the one sealed type here,
    because the closed set is what the column holds. Erasure deletes by subject, whatever the kind.
  - Each row stores its cursor and its health: last poll, last success, a stored `nextPollAt`, consecutive failures,
    last error and paused.
  - `recordSuccess`, `recordFailure(…, pauseAfter)`, `pause` and `resume` change the health. `recordFailure` returns the
    updated row, so the caller logs the first failure and the threshold without a second read. Due reads exclude paused
    rows.
  - `subscribe` is insert-or-keep, so a rerun of the importer cannot reset a live cursor.
  - Core holds no list of kinds. A module that polls a kind defines its constant and the helpers that build and read its
    keys.
- **Plugin key-value rows** are keyed by plugin, owner and key. The owner is a closed four-case value: global, guild, user
  or member, stored as `(guild_id, user_id)` with `0` for absent.
- **Erasure.** `eraseUser` and `eraseGuild` are each one atomic operation across every store, returning an `ErasureReport`.
  - Its counts are keyed by logical dataset names (`core.account_links`, `core.subscriptions`, `core.guild_settings`,
    `kv.<pluginId>`), never table names. A store's fixed datasets are always present.
  - Reports merge with `plus`, which sums per key and has an `Empty` identity, so the store's report and each plugin's
    combine.
- **Absent times** are a modelled state, never `Instant?`, and `JobState` is a plain class.
- **`InMemoryStorage`** is one public class that implements all six ports over sorted maps, under one JVM lock held with no
  suspension inside.
  - The compiler enforces the no-suspension rule: a suspension point inside `synchronized` or `withLock` is an error.
  - A port call, an erasure across stores and a page read are each one critical section.
  - It takes no clock, because every time is passed in.
- **Rejected for `InMemoryStorage`.**
  - Compare-and-set on immutable state: a lost race reruns the transform, and the JDK has no persistent sorted map.
  - A coroutine `Mutex`: nothing stops a suspension inside it.
  - A single-lane dispatcher: it costs a thread hop per call for no gain.
- **The contract suite pins:**
  - ordering, including a character outside the Basic Multilingual Plane;
  - a scan that records rows as it goes;
  - page boundaries;
  - `update`'s once-only rule under concurrent increments;
  - atomic erasure as a concurrent reader sees it, on real threads;
  - equal reports from the in-memory and the SQLite implementations.

### The implementation opt-in and the binary surface

- **The marker.** `ExperimentalForInheritanceBotToolsApi` is the argument of `@SubclassOptInRequired` on every interface the
  library extends in feature releases
  ([`implementation-opt-in-and-binary-surface.md`](implementation-opt-in-and-binary-surface.md) §2, §6).
  - It is shaped like WebTools' marker: `@RequiresOptIn(level = ERROR)`, binary retention, `@MustBeDocumented` and an
    empty `@Target()`. It is Stable Core and never removed.
  - Calling, passing and mocking a gated interface need no opt-in. Implementing one, delegating to it with `by`, extending
    it with a sub-interface or subclassing it does.
- **What it replaces.**
  - Reusing `ExperimentalBotToolsApi` is rejected: a module-wide opt-in to "this may change" would silently grant "this
    may be implemented".
  - A Supported Extension with no opt-in is rejected: it cannot take new abstract members in feature releases, which its
    semantic-versioning promise forbids.
- **How the gate behaves.**
  - `@SubclassOptInRequired` is stable at Kotlin 2.5.
  - It does not apply to a `fun interface`, so a gated seam is a plain `interface`.
  - It does not propagate to sub-interfaces or nested classes.
  - `InMemoryStorage`, and later `SqliteStorage`, carry `@OptIn` on their classes, and test fakes carry it on the fake. No
    test compilation opts in module-wide, so a fake that lacks it does not compile.
- **The dump.** The binary-compatibility validator 0.18.2 keeps gated interfaces in the dump and records nothing of the
  gate. A component test therefore reads each gated type's class bytes and asserts that the annotation and the marker are
  there.
- **Ids and `Result` in suspend methods.** Value-class ids and `Result` in non-inline `suspend` interface methods work across
  modules on 2.5.0-RC, through `by` and as default methods. `-jvm-default=disable` is never set (KT-78303).
- **Graduation.** Once the SQLite storage and an application have built against a port, implementing it becomes a Supported
  Extension: the gate comes off, `@SupportedExtension` goes on, and the changelog records it. The marker stays.

### Time

- **The types.** Time-line quantities use `kotlin.time`: `Instant`, `Clock`, `Duration`, and `TimeSource` for monotonic
  readings ([`time-types.md`](time-types.md) §2, §6). `java.time` is kept for calendar quantities (`LocalTime`, `ZoneId`)
  and at the JDA edge.
  - These types are stable since Kotlin 2.3. A public signature that carries them compiles at API version 2.5, with
    warnings as errors and no opt-in (observed,
    [`result-helpers-on-the-toolchain.md`](result-helpers-on-the-toolchain.md) F8).
  - The conversions to and from `java.time` are stable, lossless and in `kotlin-stdlib`.
  - kotlinx-datetime is not needed.
- **The decisive fact is the seam the runtime must meet.** WebTools' cache and budget run on `kotlin.time.TimeSource` and
  `Duration`, and `kotlinx-coroutines-test`'s scheduler exposes a stable `TimeSource`. `InstantSource` has no monotonic
  counterpart, so the one injected time is a pair: a wall `Clock` and a monotonic `TimeSource`. A fake wall clock is
  `testScheduler.timeSource.asClock(start)`.
- **Core needs no clock type.** Ports take an explicit `now: Instant` and carry `Instant` fields. Wherever a clock is
  injected it is `kotlin.time.Clock`, with `Clock.System` as the default and no wrapper interface.
- **Durations.**
  - Configuration durations read through `Duration.parseOrNull` after trimming: `10s`, `1h 30m` and `PT1H30M`.
  - Each takes a finite, positive range, because the parser also accepts `Infinity` and negative values.
  - Codec durations are stored as `toIsoString()`.
- **Instants.** SQLite stores epoch milliseconds, and the contract suite runs on whole-millisecond readings so both
  stores agree.
- **A guard** keeps the `java.time` types that share a name with the `kotlin.time` ones out of core's imports.

### The contract suite

- **The form** ([`contract-suite-packaging.md`](contract-suite-packaging.md) §2, §6).
  - `bottools-core` applies `java-test-fixtures`.
  - Each port has one abstract class in `com.spartanlabs.testing.support.bottools.storage`, a package no test-set task
    selects. It has a protected abstract factory and tests written `fun name() = runTest { … }`.
  - A subclass in `com.spartanlabs.testing.component.bottools.storage` runs it against `InMemoryStorage` under
    `componentTest`. The SQLite module later subclasses it in `…integration.bottools.storage`.
- **Publication.** The three test-fixtures variants are skipped in `bottools.published-library`, each looked up by name.
  - Without the skip, the `.module` file and the POM carry test dependencies and every existing check still passes
    (observed).
  - A new check therefore fails on any test-fixtures variant or capability in a generated `.module` file.
- **The gates.**
  - The Kotlin plugin lets the suite read `bottools-core`'s `internal` declarations (observed).
  - Explicit API mode applies to main compilations only. Dokka and the validator skip the set.
  - detekt runs `detektTestFixtures` on `check`, and `config/detekt/detekt.yml` adds `**/testFixtures/**` to the excludes
    of the rules that test code trips, restating their defaults.
- **Dependencies.** The suite's `testFixturesApi` dependencies are the JUnit BOM with `junit-jupiter-api`, `kotlin-test`
  and `kotlinx-coroutines-test`.
- **Rejected.**
  - A separate unpublished module: it loses `internal` access and carries the whole library convention.
  - `@TestFactory` or parameterized tests over implementations: they need every implementation on one classpath.

### Logging events

- **Emission** ([`logging-events.md`](logging-events.md) §2, §6). Events go through kotlin-logging's event builder.
  - With a payload, the builder takes slf4j 2's fluent path, one key-value per entry.
  - The event name is the first key-value, `event.name`.
  - logback's zero-configuration layout prints key-values. A custom pattern needs `%kvp`, which the README says.
  - JSON encoders carry the key as a field.
  - The key is one constant at the Experimental tier. OpenTelemetry's logback appender reads `otel.event.name` instead,
    and moving to it is a one-line change.
- **The list.** `EventName` uses the names' grammar.
  - Each module that owns names has one `EventCatalogue` object (`CoreEvents` here). The catalogue validates each name,
    rejects a duplicate and records the list.
  - Constants are in `SCREAMING_SNAKE_CASE`, each with KDoc stating its level, when it fires and its fields.
  - A drift test keeps a table in `docs/` equal to the code, and one test checks that names are unique across
    catalogues.
  - `EventCatalogue` is inherited across modules, so it holds no member whose type comes from an `implementation`
    dependency, which keeps it clear of Dokka's regression 4620.
- **The emitter.** A public Experimental emitter in core hides kotlin-logging, so no kotlin-logging type crosses a module
  boundary.
  - Its typed fields take ids, counts, flags, durations and bounded text, with no overload for `Any`, `Secret` or a JDA
    entity, so the id and secret rules hold where values enter.
  - Loggers stay top-level `private val`s, named after the file's facade class without its `Kt` ending.
- **Tests.** Tests capture records with logback's `ListAppender`.
  - `logback-classic` moves from `testRuntimeOnly` to `testImplementation` in the library convention. No published
    runtime classpath changes.
  - A second, recording slf4j provider is rejected, because slf4j binds one provider, in effect at random.
  - A canary test asserts that no record carries a sentinel secret.

### Libraries each part brings

- **`kotlinx-coroutines-test` 1.11.0.** A new version-catalog entry on the coroutines version, for the contract suite and
  the tests of `suspendCatching`.
- **kotlin-logging 8.0.7 and slf4j-api 2.0.19.** `implementation` dependencies of `bottools-core`, added with the first
  code that logs: the emitter and `BotConfig.load`.
- **logback-classic 1.6.7** moves to `testImplementation`, as above.
- **MockK** has nothing to mock here.
  - The suite runs on the real `InMemoryStorage`.
  - Configuration tests pass values.
  - The helpers' tests need no collaborator.

  The first later unit that mocks declares MockK 1.14.13 or newer. That version handles a port method written
  `suspend fun …: Result<T>`, and a hand-written fake is always available.
- **Never added:** a configuration library, kotlinx-datetime or `kotlin-reflect`, and no kotlinx-serialization type on
  core's API.

### What this changes in the earlier designs

- **Clocks.** [`../../research/bot-runtime-design.md`](../../research/bot-runtime-design.md) chose `java.time` because the
  Kotlin types were not stable on the 2.2 toolchain. On 2.5 they are: the time line moves to `kotlin.time`, and the
  injected time becomes the pair above.
- **The due index.** [`../../research/sqlite-persistence-stack.md`](../../research/sqlite-persistence-stack.md) indexed due
  reads by `(kind, last_polled_at)`. A stored `next_poll_at` replaces that, with the index
  `(kind, paused, next_poll_at, guild_id, channel_id, target)`. The other columns stand.
- **The parent architecture.** The following points of it no longer hold as written:
  - the internal `suspendCatching` that rethrows every `CancellationException`;
  - `SubscriptionKind` as a set of typed kinds in core;
  - erasure counts per table;
  - the camelCase configuration keys;
  - `java.time` clocks;
  - `BotConfig.load(env, file)`, which now takes the prefix;
  - MagicBot reading its own keys outside the library's reader;
  - port implementation, listed as a Supported Extension in one table and as Stable Core with an opt-in in another.

### What stays uncertain

- **Kotlin versions.** Both modules of each probe ran on the same Kotlin version. A library built on one version and used
  from another was not run. The helpers' bodies hold no suspension point, so no difference is expected.
- **KT-92303's trigger** is narrowed, not explained. Another `suspend inline` shape could fail, and the library publishes
  none.
- **Stack-trace recovery.** How kotlinx.coroutines' stack-trace recovery treats a stackless failure was not probed.
- **The suppression run.** `@Suppress("TooGenericExceptionCaught")` was run on the function in a scratch build, not in this
  repository's full `check`.
- **detekt rules for the guards.** Whether detekt 2.0.0-alpha.6 offers `ForbiddenImport` and `ForbiddenMethodCall` for the
  `java.time` import guard and a ban on `mapCatching` was not checked. A test over the sources is the fallback.
- **OpenTelemetry's event conventions** are at Development status, and the deprecation of `event.name` there could move
  again.
