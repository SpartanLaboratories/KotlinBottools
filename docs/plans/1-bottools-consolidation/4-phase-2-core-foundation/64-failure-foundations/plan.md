# Failure foundations: the failure base, the `Result` helpers, `suspendCatching` and the inheritance marker

## Association

- **Covers:** [SpartanLaboratories/KotlinBottools#64](https://github.com/SpartanLaboratories/KotlinBottools/issues/64),
  *"Phase 2 · 1 — Failure base, Result helpers, suspendCatching and the inheritance marker"*, a sub-issue of
  [#4](https://github.com/SpartanLaboratories/KotlinBottools/issues/4), *"Phase 2 — Core foundation: ids, failures, settings,
  storage ports and configuration"*.
- **Architecture:** [`../architecture.md`](../architecture.md), unit `failure-foundations` (§13.1, row 1), with the
  systems it implements in [§7.1](../architecture.md#71-stability-markers),
  [§7.2](../architecture.md#72-failure-model-and-result-helpers) and [§7.11](../architecture.md#711-build-changes).
- **Branch:** `feat/issue-64-failure-foundations`, cut from `main`. This plan document is committed in the same commit as
  the first stage of the implementation it describes ([§10](#10-version-control)).
- **What this plans:** the stackless failure base `BotToolsException` and the parse failure `ValueFormatException`; the
  helpers `foldFailure`, `flatMap` and `recoverFailure` and the function `suspendCatching`; the marker
  `ExperimentalForInheritanceBotToolsApi`; the `kotlinx-coroutines-test` catalog entry; the cross-module test in
  `bottools-data-sqlite`; the detekt proof of the shape `suspendCatching` ships; and two source guards, a ban on
  `mapCatching` and `recoverCatching` and a ban on three `java.time` imports in `bottools-core`. Its remediation
  ([§14](#14-remediation)) adds three things: `foldFailure` throws a captured `CancellationException` wrapped in a
  non-cancellation exception; `bottools-core` gains gating, deterministic and nonfunctional tests of the four units; and
  the two default detekt rules the configuration loosens are pinned and proved.
- **Status:** stages s1 to s9 are built; what was built and measured is in
  [`final-implementation.md`](final-implementation.md). The remediation of [§14](#14-remediation) is planned. The plan the
  nine stages were built to is kept as [`superseded/plan-2026-12-13.md`](superseded/plan-2026-12-13.md).
- **Version:** unchanged, `1.0.0-SNAPSHOT`.

---

## 1. Requirements

**Goals.**

1. `bottools-core` exposes, at the Stable Core tier, `BotToolsException`, `ValueFormatException`, `foldFailure`, `flatMap`,
   `recoverFailure`, `suspendCatching` and, as the marker of the inheritance gate, `ExperimentalForInheritanceBotToolsApi`.
2. Every expected failure the library and its plugins produce can be one stackless `BotToolsException` subclass carried in a
   `Result`; a precondition violation by calling code is an `IllegalArgumentException`; cancellation always propagates.
3. A suspend call is wrapped with `suspendCatching`, never with `runCatching`, `mapCatching` or `recoverCatching`, and the
   build enforces the last two.
4. `bottools-core` uses the `kotlin.time` types `Instant`, `Clock` and `Duration`, and the build enforces that no source of
   `bottools-core` imports the `java.time` types of the same names.
5. The helpers and `suspendCatching` work when called from another module with lambdas that really suspend, on every
   Kotlin version the build moves to; a test in a second module proves it.
6. The detekt configuration the nested sample builds use is the repository's own, so every proof of a guard proves the
   file the build reads.
7. A `CancellationException` captured as a failure that reaches `foldFailure`, which ends a chain, does not end the
   coroutine as if it had been cancelled: `foldFailure` throws it wrapped in a non-cancellation exception, so the
   coroutine fails.
8. The four units of `bottools-core` (`BotToolsException`, `ValueFormatException`, the helpers of `Results.kt` and
   `ExperimentalForInheritanceBotToolsApi`) are tested in every set that applies to them: gating, component,
   deterministic and nonfunctional.
9. The two default detekt rules the configuration loosens are loosened exactly as far as it says: `InjectDispatcher` for
   test sources only, `MaxLineLength` for comment lines only.

**Acceptance criteria.**

- `./gradlew :bottools-core:check :bottools-data-sqlite:check` passes, `apiCheck` against the regenerated dump included.
- Each case of the contract table of `suspendCatching` ([§6.3](#63-suspendcatching)) is pinned by a component test and
  the cancellation cases are pinned again across modules.
- A seeded `mapCatching` or `recoverCatching` fails `check` at `detektMain` and at `detektTest`; a seeded import of
  `java.time.Instant`, `Clock` or `Duration` (also aliased) fails `check` in a module named `bottools-core` and passes in
  a sibling module; the braces variant of the `ensureActive` shape is reported and the shipped shape is accepted; the
  nested builds reading each of these run with the repository's `config/detekt/detekt.yml`.
- A gating test fails when the repository's detekt configuration and `SampleProject`'s copy differ, or when either guard
  is missing from the file.
- `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` describe what `bottools-core` holds.
- A coroutine on `runTest` that runs `suspendCatching { withTimeout(10) { delay(1_000) } }.foldFailure(...)` fails with an
  `IllegalStateException` that is not a `CancellationException` and whose cause is the `TimeoutCancellationException`;
  the component set and, across modules, the integration set pin it ([§14.3](#143-foldfailure-and-a-captured-cancellation),
  [§14.4](#144-the-tests-of-the-wrap-and-of-a-cancelled-caller)).
- `:bottools-core:gatingTest`, `:bottools-core:deterministicTest` and `:bottools-core:nonfunctionalTest` each run their new
  classes and pass ([§14.5](#145-the-gating-deterministic-and-nonfunctional-sets)).
- A gating test asserts the exact entries of `InjectDispatcher` and `MaxLineLength`, and a nested build shows a dispatcher
  named in main sources reported and one in test sources not, and an over-long code line reported and over-long comment
  lines not ([§14.6](#146-the-two-loosened-detekt-rules)).

---

## 2. Current state

### 2.1 Baseline

`main` at `84ed6ea`. No code changed outside `docs/` between the architecture's baseline (`400f9d2`) and `84ed6ea`, and
no sibling unit has landed.

- **`bottools-core` main sources** are `annotation/ExperimentalBotToolsApi.kt` and `annotation/SupportedExtension.kt`; its
  dump `bottools-core/api/bottools-core.api` holds those two annotation classes. `bottools-core/build.gradle.kts`
  declares `api(libs.jda)`, `api(libs.kotlinx.coroutines.core)` and `implementation(libs.jda.ktx)`.
- **`bottools-data-sqlite`** declares `api(project(":bottools-core"))` only, holds no source and has an empty dump.
- **The catalog** `gradle/libs.versions.toml` has `[versions]` pinned exactly by
  `RootScriptsAgreementGatingTest` (`PLANNED_VERSIONS`); `[libraries]` is not pinned.
- **detekt.** `config/detekt/detekt.yml` is a three-line header comment and the `coroutines:
  SuspendFunSwallowedCancellation: active: true` block, which `RootScriptsAgreementGatingTest` matches with a regular
  expression that needs the block contiguous. `bottools.kotlin-library.gradle.kts` sets `buildUponDefaultConfig`, the root
  project's config file and no base path; each Kotlin compilation gets a type-resolving task joined to `check` by name.
- **The sample projects** of build-logic's tests write their own copy of the configuration:
  `SampleProject.kt` holds `private val DETEKT_CONFIG` (the `coroutines` block alone, commented "The repository's one
  rule override."). `DetektSuspendFunSwallowedCancellationIntegrationTest` seeds violations in nested builds, asserts one
  console line holding the rule id and the fixture's file name (`reportsRuleIn`), asserts that no output holds
  "compiler errors found during analysis", and holds a rule-off constant described as "The repository's configuration with
  its one override turned back to detekt's default".
- **build-logic's `integrationTest`** starts nested builds and does not set `bottools.root.dir`; `gatingTest` sets it and
  reads root files through `ModuleSource.rootFile(...)`, with `../config/detekt/detekt.yml` a declared input.
- **No library module calls `runCatching`, `mapCatching` or `recoverCatching`** and none imports a `java.time` type
  (`grep` over the five feature modules and the umbrella; `build-logic`'s own main sources use `runCatching` and are not
  covered by the library convention or by detekt).
- **Documentation that becomes stale:** `README.md` lines 19–20; `CHANGELOG.md` `## [Unreleased]` / `### Added`;
  `CONTRIBUTING.md` lines 12–13 (the markers), line 24 (the `bottools-core` row, "Contents today") and the "Coding rules"
  list.
- **Conventions in force:** explicit API mode; Dokka with `reportUndocumented` and `failOnWarning`; imports grouped under
  `//region` comments; each test class in its own file under `com.spartanlabs.testing.<set>.bottools.<package>`.

### 2.2 Outside-world facts this unit rests on

| Fact | Source |
|---|---|
| `if (e is CancellationException) currentCoroutineContext().ensureActive()` as the first statement of `catch (e: Exception)` is the idiom kotlinx.coroutines 1.11.0 documents. A real detekt 2.0.0-alpha.6 type-resolving run reports no `SuspendFunSwallowedCancellation` for it, and reports one for the braces variant, for a statement placed before it and for no handling | [`../research/result-helpers-on-the-toolchain.md`](../research/result-helpers-on-the-toolchain.md) F5; [`../research/suspend-catching-and-result-helpers.md`](../research/suspend-catching-and-result-helpers.md) F1, §6.1 |
| `@Suppress("TooGenericExceptionCaught")` on the function gives a scratch build with no finding | the same, F5 |
| The three helpers called across modules with lambdas that suspend return what they return in their own module; 65 of 68 probes pass on Kotlin 2.5.0 and 2.5.0-RC, the three that fail being the KT-92303 controls | [`../research/result-helpers-on-the-toolchain.md`](../research/result-helpers-on-the-toolchain.md) F1, F2 |
| KT-92303's trigger is a `suspend inline` function that returns `Result` and holds a reified type parameter and a lambda; the issue is open with no fix version | the same, F2 |
| Six cancellation cases of `suspendCatching` across modules give the results the contract states | the same, F4 |
| `Exception(message, cause, true, false)` gives a stackless instance, suppression stays on and a cause keeps its frames, in explicit API mode at 2.5 | the same, F6; [`../research/suspend-catching-and-result-helpers.md`](../research/suspend-catching-and-result-helpers.md) F9 |
| `mapCatching` and `recoverCatching` each wrap the lambda in `runCatching`, and `SuspendFunSwallowedCancellation` matches `kotlin.runCatching` only | [`../research/suspend-catching-and-result-helpers.md`](../research/suspend-catching-and-result-helpers.md) F8 |
| `@SubclassOptInRequired` is stable at 2.5, does not apply to a `fun interface`, does not propagate to sub-interfaces; an empty `@Target()` marker is accepted as its argument and as an `@OptIn` argument; the validator keeps a gated interface in the dump and matches `nonPublicMarkers` by name prefix | [`../research/implementation-opt-in-and-binary-surface.md`](../research/implementation-opt-in-and-binary-surface.md) F1–F3, §6 |
| The top-level functions of `ResultsKt` keep their plain JVM names, though each takes or returns `kotlin.Result`; the validator writes no line for `recoverFailure`, the `inline` function with a reified type parameter, which the compiler marks synthetic; the dump holds signatures, never an inline body. The mangled names that [`implementation-opt-in-and-binary-surface.md`](../research/implementation-opt-in-and-binary-surface.md) F5 measures are those of interface methods, and its claim that a function returning `Result` is mangled does not hold for these | the build: `bottools-core/api/bottools-core.api` and `javap` on `ResultsKt` ([`final-implementation.md` §3.4](final-implementation.md#34-the-compiled-facade)); [`research/README.md`](research/README.md#verification-results) |
| On the JVM, `kotlin.coroutines.cancellation.CancellationException` is `java.util.concurrent.CancellationException`, a subclass of `IllegalStateException` | kotlinx.coroutines 1.11.0, `jvmMain/Exceptions.kt`; the JDK 21 class |
| A coroutine whose body ends with a `CancellationException` completes cancelled: its parent is not cancelled and no `CoroutineExceptionHandler` is called. Any other exception fails it: it cancels a parent, and a child of a supervisor hands it to its own handler. A job that is cancelling and then throws another exception takes the first non-cancellation exception as its final cause | kotlinx.coroutines 1.11.0, `commonMain/JobSupport.kt` (`cancelParent`, `getFinalRootCause`) and `commonMain/CoroutineExceptionHandler.kt` |
| `kotlin.time.Instant`, `Clock` and `Duration` need no opt-in at API version 2.5; the `java.time` types of the same simple names are `java.time.Instant`, `Clock` and `Duration` | [`../research/time-types.md`](../research/time-types.md) F1, F2, F7, §5 |
| detekt 2.0.0-alpha.6 carries both rules, inactive and with no default `excludes`. `ForbiddenMethodCall` needs type resolution, matches the callable's fully qualified name (`kotlin.mapCatching` for a top-level function of package `kotlin`) and the plain `detekt` task drops it without an error. A `methods` list replaces the five defaults. `ForbiddenImport` reads import lines only, matches the imported name with the alias left out, and does not match `import java.time.*` at alpha.6, which the default `WildcardImport` fails. A path filter is matched against `./` plus the path relative to the root project directory. A console line is `e: <absolute path>:<line>:<column> <message> [<rule id>]`. One finding fails the task | [`research/detekt-forbidden-rules.md`](research/detekt-forbidden-rules.md) §3, §6; [`research/README.md`](research/README.md#verification-results) |

---

## 3. Assumptions

| Assumption | If it turns out false |
|---|---|
| The plain-name `value` entries `kotlin.mapCatching` and `kotlin.recoverCatching` match the two functions under detekt's resolution of the Kotlin 2.5 standard library | The seeded builds of [§6.8](#68-the-two-source-guards) show no finding; the entries become the signature form `kotlin.mapCatching(kotlin.Result, kotlin.Function1)` and `kotlin.recoverCatching(kotlin.Result, kotlin.Function1)` (it spells function types, which alpha.7 changes) |
| detekt 2.0.0-alpha.6 resolves the Kotlin 2.5 standard library in the files of this unit without analysis errors | The assertion that no output holds "compiler errors found during analysis" fails; the guard cannot be proved until detekt moves, and the unit stops at the stage that meets it |
| `@Suppress("TooGenericExceptionCaught")` on `suspendCatching` passes the repository's full `check` as it passed the scratch build | `TooGenericExceptionCaught` gets a scoped `excludes` entry for `Results.kt` in `config/detekt/detekt.yml`, restating the rule's default `excludes` ([architecture §3](../architecture.md#3-assumptions)); the accepted-shape fixture then carries the same entry |
| Kotlin emits `java.lang.annotation.Target` with an empty value array for `@Target()` on an annotation class | The marker's target test reads the class file for the absence of every target instead |
| kotlinx.coroutines' stack-trace recovery leaves a stackless failure thrown across a suspension usable (it keeps its type and message) | Failures gain a recovered trace in debug mode only; no contract changes ([architecture §3](../architecture.md#3-assumptions)) |
| A library built on one Kotlin version and called from a module built on another behaves as the same-version probes did; the helpers' bodies hold no suspension point | The cross-module guard of [§6.6](#66-the-cross-module-guard) fails on the version change, and the helper concerned becomes non-inline before `1.0.0` ([architecture §3](../architecture.md#3-assumptions)) |
| Test code in `bottools-core` and `bottools-data-sqlite` can avoid `try`/`catch` around suspend calls (it uses `assertFailsWith`, `suspendCatching` and `Result` APIs) | `detektTest` reports `SuspendFunSwallowedCancellation` in the test; the test is rewritten, never excluded |

---

## 4. Non-goals

Each item is cited from outside this plan.

### No `mapFailure` helper

Mapping one failure kind to another is `fold(onSuccess = ..., onFailure = { Result.failure(Mapped(it)) })` until a second
call site exists ([architecture §4](../architecture.md#4-non-goals)). Adding `mapFailure` later is source and binary
compatible.

### No test that reads the gate from class bytes

The test that reads `@SubclassOptInRequired` and the marker from each port's class bytes belongs to unit 6,
`storage-keyed-stores` (#69), which gates the first ports. This unit gates no interface; its marker test uses a test-source
interface only to prove the marker serves as the gate's argument.

### No `contract` blocks on the helpers

The three helpers declare no `contract`. An inline body commits the library to `Result.fold` and `BotToolsException`
([architecture §7.2](../architecture.md#72-failure-model-and-result-helpers)); a contract can be added later without
breaking source or binary compatibility.

### No `suspend inline` helper

No `suspend inline` function that returns `Result` is published (the shape of KT-92303). The control case of that issue
cannot be built without adding such a function to core's main code, so the cross-module guard leaves it out
([result-helpers-on-the-toolchain.md](../research/result-helpers-on-the-toolchain.md) F2).

### No module-wide opt-in to the inheritance marker

No compilation of any module opts in to `ExperimentalForInheritanceBotToolsApi` through a compiler option. An implementer
carries `@OptIn` on its class, so a test fake that forgets it does not compile.

### No guard against suppressing the two source guards

`@Suppress("ForbiddenMethodCall")` and `@Suppress("ForbiddenImport")` silence the rules, and nothing here detects the
suppression. Review catches it.

---

## 5. Design

### 5.1 Shape

Everything is in `bottools-core` except the cross-module test and the build and guard changes.

```
bottools-core
  com.spartanlabs.bottools.failure     BotToolsException.kt, ValueFormatException.kt
  com.spartanlabs.bottools.result      Results.kt  (foldFailure, flatMap, recoverFailure, suspendCatching; facade ResultsKt)
  com.spartanlabs.bottools.annotation  ExperimentalForInheritanceBotToolsApi.kt  (beside the two existing markers)
bottools-data-sqlite
  src/test: the cross-module guard (integration set)
config/detekt/detekt.yml               the two source guards
build-logic (tests only)               the repository's configuration as the sample projects' copy; the proofs
```

`result` depends on `failure` and on kotlinx-coroutines (`api` of core already); `failure` and `annotation` depend on nothing.
No type of this unit names a JDA type.

### 5.2 How `suspendCatching` treats the calling coroutine

```mermaid
sequenceDiagram
    participant C as Calling coroutine
    participant S as suspendCatching
    participant B as block
    C->>S: suspendCatching { ... }
    S->>B: block()
    alt the block returns a value
        B-->>S: value
        S-->>C: Result.success(value)
    else the block throws an Exception e
        B-->>S: e
        opt e is a CancellationException
            S->>C: currentCoroutineContext().ensureActive()
            Note over C,S: the caller is cancelled: its own cancellation is thrown here
        end
        S-->>C: Result.failure(e), the same instance
    else the block throws an Error
        B-->>C: the Error propagates, never caught
    end
```

### 5.3 How the guards are wired and proved

```mermaid
graph LR
    yml["config/detekt/detekt.yml"] -->|"read by detekt, detektMain, detektTest of every library module"| mods["bottools-core, bottools-data-sqlite, ..."]
    yml ---|"equal, pinned by"| gate["RootScriptsAgreementGatingTest"]
    copy["SampleProject.DETEKT_CONFIG"] ---|"equal, pinned by"| gate
    copy -->|"written into every sample project"| nested["nested builds"]
    nested --> proofs["Detekt*IntegrationTest classes"]
```

`SampleProject.DETEKT_CONFIG` is a literal copy, not a read of the repository file: build-logic's `integrationTest` starts
nested builds without `bottools.root.dir`, so only the gating set can read the root file, and the gating assertion is
what makes the copy trustworthy.

### 5.4 Stages

Each stage leaves the build green. The stage ids are used in the file-by-file sections ([§6](#6-file-by-file-changes)) and
in the commit breakdown ([§10](#10-version-control)).

| id | name | brief | kind | steps |
|---|---|---|---|---|
| s1 | Failure base and parse failure | Adds the stackless failure base and the parse failure kind, with their tests and their entries in the ABI dump. | work | a: BotToolsException and its test; b: ValueFormatException and its test; c: The ABI dump |
| s2 | Result helpers and suspendCatching | Adds the three Result helpers and suspendCatching, tested on the coroutines test library, with their entries in the ABI dump. | work | a: Catalog entry and core test dependency; b: Results.kt; c: Tests of the three helpers; d: Tests of suspendCatching; e: The ABI dump |
| s3 | Inheritance marker | Adds the marker that gates implementing a seam, with its test and its entry in the ABI dump. | work | a: ExperimentalForInheritanceBotToolsApi; b: Its component test; c: The ABI dump |
| s4 | Core checks | The core module builds and passes every check with the new code. | check | a: Run the core module's checks |
| s5 | Cross-module guard | Calls the helpers and suspendCatching from a second module on real suspension. | work | a: Test dependency of bottools-data-sqlite; b: The linkage test |
| s6 | Source guards | Switches on the call ban and the java.time import guard in the shared detekt configuration. | work | a: The two rules in detekt.yml; b: The sample projects' copy of the configuration; c: The gating tests |
| s7 | Nested-build proofs | Proves the two guards and the shipped shape of suspendCatching on sample projects. | work | a: Shipped-shape fixtures; b: The call-ban proof; c: The import-guard proof |
| s8 | Documents | Brings the README, the CHANGELOG and CONTRIBUTING up to date. | work | a: README; b: CHANGELOG; c: CONTRIBUTING |
| s9 | Verification | Runs every check and test the change exercises. | check | a: Run the commands of section 8.3 |

`apiCheck` is part of `check`, so each stage that adds public API regenerates the dump before it ends
([§6.10](#610-the-abi-dump-and-the-version)).

The remediation's stages, r1 to r7, follow these nine; their table is in [§14.1](#141-stages).

### 5.5 Logging

This unit logs nothing and adds no logging dependency. The functions are pure or inert, kotlin-logging reaches core with
its own unit, and a failure is a value the caller handles and logs once: `suspendCatching` logging what it returns would
log it twice. The events a later unit adds for the callers of these functions are that unit's. Test and build code logs as
the existing nested-build support does (`NestedBuild` logs each build's command and duration at info).

### 5.6 Error handling, signature by signature

Principles: an expected failure is a `Result.failure` holding a `BotToolsException`; a precondition violation by the
calling code throws `IllegalArgumentException`; cancellation propagates, and a cancellation captured as a failure that
reaches the end of a chain is thrown wrapped, so it fails the coroutine; an `Error` is never caught.

| Signature | On failure it returns | Expected failures (a `Result`) | Programmer errors and the rest (thrown) | Where a `Result` is unwrapped |
|---|---|---|---|---|
| `BotToolsException(message, cause)` | cannot fail | — | — | — |
| `ValueFormatException(expected)` | cannot fail for a non-blank `expected` | — | blank `expected`: `IllegalArgumentException` | — |
| `foldFailure(onSuccess, onFailure)` | the value of the callback that ran | a `BotToolsException` failure is handed to `onFailure` | a captured `CancellationException` is thrown wrapped, the cause of an `IllegalStateException` ([§14.3](#143-foldfailure-and-a-captured-cancellation)); any other failure that is not a `BotToolsException` is rethrown, the same instance; an exception from a callback propagates | here: it ends the chain |
| `flatMap(transform)` | `Result.failure`, the receiver's failure, same instance | the receiver's failure passes through | an exception from `transform` propagates (it is not captured) | by the caller |
| `recoverFailure<F, T>(transform)` | `Result.failure`, the receiver's failure unchanged, when it is not an `F` | a failure of any other kind passes through as a value | an exception from `transform` propagates | by the caller |
| `suspendCatching(block)` | `Result.failure(e)` for an `Exception`, the same instance | every `Exception` the block throws, `InterruptedException` and a `CancellationException` thrown while the caller is active included | the caller's own cancellation is thrown (by `ensureActive`); an `Error` propagates | by the caller |

---

## 6. File-by-file changes

Every file the change touches:

| File | Change | Stage |
|---|---|---|
| `bottools-core/src/main/kotlin/com/spartanlabs/bottools/failure/BotToolsException.kt` | new | s1 |
| `bottools-core/src/main/kotlin/com/spartanlabs/bottools/failure/ValueFormatException.kt` | new | s1 |
| `bottools-core/src/main/kotlin/com/spartanlabs/bottools/result/Results.kt` | new | s2 |
| `bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation/ExperimentalForInheritanceBotToolsApi.kt` | new | s3 |
| `gradle/libs.versions.toml` | `[libraries]` gains one entry | s2 |
| `bottools-core/build.gradle.kts` | `testImplementation(libs.kotlinx.coroutines.test)` | s2 |
| `bottools-core/api/bottools-core.api` | regenerated | s1, s2, s3 |
| `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/failure/BotToolsExceptionTest.kt` | new | s1 |
| `.../component/bottools/failure/ValueFormatExceptionTest.kt` | new | s1 |
| `.../component/bottools/result/FoldFailureTest.kt`, `FlatMapTest.kt`, `RecoverFailureTest.kt`, `SuspendCatchingTest.kt` | new | s2 |
| `.../component/bottools/annotation/ExperimentalForInheritanceBotToolsApiTest.kt` | new | s3 |
| `bottools-data-sqlite/build.gradle.kts` | `testImplementation(libs.kotlinx.coroutines.test)` | s5 |
| `bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/ResultHelpersLinkageTest.kt` | new | s5 |
| `config/detekt/detekt.yml` | header rewritten; `style:` block added | s6 |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/support/bottools/buildlogic/SampleProject.kt` | `DETEKT_CONFIG` becomes the repository's file, `internal` | s6 |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt` | extended | s6 |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektSuspendFunSwallowedCancellationIntegrationTest.kt` | extended | s7 |
| `.../integration/bottools/buildlogic/DetektForbiddenMethodCallIntegrationTest.kt` | new | s7 |
| `.../integration/bottools/buildlogic/DetektForbiddenImportIntegrationTest.kt` | new | s7 |
| `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md` | updated | s8 |

The files the remediation touches are listed in [§14.2](#142-file-by-file-changes).

Imports in every new file are grouped under `//region` comments as R-137 sets out; the sections below show imports only where a choice is made.

### 6.1 The failure base and parse failure

Stage s1. Both classes are Stable Core.

**`bottools-core/src/main/kotlin/com/spartanlabs/bottools/failure/BotToolsException.kt`** (new):

```kotlin
package com.spartanlabs.bottools.failure

public abstract class BotToolsException protected constructor(
    message: String?,
    cause: Throwable? = null,
) : Exception(message, cause, true, false)
```

- **Shape.** `abstract` keeps the base open to every module, application and plugin and gives a bare instance no meaning;
  the constructor is `protected`; the four-argument `Exception` constructor turns the stack trace off (`writableStackTrace
  = false`) and keeps suppression on (`enableSuppression = true`). No member is declared, so `fillInStackTrace` is
  Throwable's own and leaves the trace empty.
- **KDoc** states: this is the base of every expected failure, carried in a `Result`, and a kind extends it; the instance is
  stackless, so `stackTrace` is empty before and after a throw and `fillInStackTrace` keeps it empty, and a log of a
  failure with no cause shows its type and message only, so a kind that wraps lower-level behaviour passes the `cause`,
  which keeps its own frames and prints them; suppression stays on, so `use {}` close failures attach; a message carries
  constant text and named, non-sensitive fields, never a secret or a key's text; an instance is immutable once built
  (the suppressed list is the JDK's own and is safe to read from any thread). `@param message`, `@param cause`.
- **Error handling.** None: the constructor cannot fail.
- **Consumer surface (R-132).** The class is open for extension from any module; the protected constructor with its
  defaulted `cause` is the seam. A feature release may add a protected constructor or a member with a default; it never
  adds an abstract member.

**`bottools-core/src/main/kotlin/com/spartanlabs/bottools/failure/ValueFormatException.kt`** (new):

```kotlin
package com.spartanlabs.bottools.failure

public open class ValueFormatException(public val expected: String) :
    BotToolsException("The text is not valid: expected $expected") {

    init {
        require(expected.isNotBlank()) { "expected must not be blank" }
    }
}
```

- **Shape.** One constructor parameter, `expected`, a phrase for the person who typed the text ("a whole number from 1
  to 10"); the property is `public val` and final; the class is `open` so a codec author may refine it. There is **no
  `cause` parameter and no input parameter**: a parser's own exception (a `NumberFormatException`, for one) quotes the
  input in its message, so carrying it as a cause would let a secret's text reach a message.
- **Message.** Exactly `"The text is not valid: expected "` followed by `expected`, with no trailing full stop; for
  `"a whole number from 1 to 10"` it reads `The text is not valid: expected a whole number from 1 to 10`.
- **Precondition.** A blank `expected` (empty, spaces, tabs, line breaks) throws `IllegalArgumentException` from `init`; the
  failure model treats every precondition so. The base constructor has run by then and its stackless instance is
  discarded.
- **KDoc** states: the kind is for text that does not parse; `expected` says what was expected and never holds, quotes or
  derives from the input, so a secret cannot reach a message; there is no cause by design and a subclass that adds one
  takes it from its own parser, never from a parse of secret text; the instance is stackless; open for refinement.
  `@property expected`, `@throws IllegalArgumentException if [expected] is blank`.
- **Consumer surface.** A later release may add a secondary constructor or a property with a default; a `cause` parameter
  is never added. Units 3 (`ids-and-names`), 4 (`text-codecs`) and 9 (`configuration`) build on this exact shape.

### 6.2 The `Result` helpers

Stage s2. **`bottools-core/src/main/kotlin/com/spartanlabs/bottools/result/Results.kt`** (new; the JVM facade is
`ResultsKt`, part of the binary contract from the first release). The three helpers are `public`, non-suspend `inline`,
reach no non-public declaration (so none needs `@PublishedApi`), and declare no `contract`:

```kotlin
public inline fun <T, R> Result<T>.foldFailure(
    onSuccess: (T) -> R,
    onFailure: (BotToolsException) -> R,
): R = fold(onSuccess) { e ->
    when (e) {
        is BotToolsException -> onFailure(e)
        is CancellationException -> throw IllegalStateException(
            "A captured CancellationException reached foldFailure as a failure; map it to a failure kind instead.",
            e,
        )
        else -> throw e
    }
}

public inline fun <T, R> Result<T>.flatMap(transform: (T) -> Result<R>): Result<R> =
    fold({ transform(it) }, { Result.failure(it) })

public inline fun <reified F : BotToolsException, T> Result<T>.recoverFailure(transform: (F) -> T): Result<T> =
    fold({ Result.success(it) }, { e -> if (e is F) Result.success(transform(e)) else Result.failure(e) })
```

- **`foldFailure`** ends a chain: it narrows a failure to `BotToolsException` and **rethrows any other failure**, the
  same instance, because a foreign `Throwable` has nowhere to go (a programming error, or something a port should not have
  returned). The one exception is a captured `CancellationException`, which it throws **wrapped**, as the cause of an
  `IllegalStateException`, so that the coroutine that folds it fails instead of ending as if it had been cancelled
  ([§14.3](#143-foldfailure-and-a-captured-cancellation)).
- **`flatMap`** chains two results; a failure skips `transform` and is returned as the same instance.
- **`recoverFailure<F, T>`** recovers one kind (a subclass instance matches) and **passes every other failure through as a
  value**, a foreign one included: it returns a `Result`, so the failure has somewhere to go. The asymmetry with
  `foldFailure` is documented in both KDocs.
- **KDoc of each** states what it rethrows or lets propagate: an exception thrown by `transform`, `onSuccess` or
  `onFailure` propagates (these are not captured); `foldFailure` rethrows a failure that is not a `BotToolsException`,
  and throws a captured cancellation wrapped (its KDoc is in [§14.3](#143-foldfailure-and-a-captured-cancellation)).
  `@param` for every parameter and type parameter, `@return`, `@throws` for the rethrow, and one example each; the
  `recoverFailure` example gives the type through the lambda's parameter (`recoverFailure { e: NotFound -> default }`),
  because a call that names `F` must name `T` too.
- **Why an inline body is acceptable here.** 65 of 68 probes pass across modules with lambdas that really suspend
  ([`result-helpers-on-the-toolchain.md`](../research/result-helpers-on-the-toolchain.md) F1, F2), the three failures
  being the controls of KT-92303, whose trigger needs a `suspend inline` function that returns `Result`. The cross-module guard ([§6.6](#66-the-cross-module-guard)) keeps checking it on every Kotlin move.
- **Consumer surface.** Closed: functions. A later release may add `mapFailure` or a `contract`; neither breaks a caller.

### 6.3 `suspendCatching`

Stage s2, in the same file:

```kotlin
// Catching every Exception is this function's contract.
@Suppress("TooGenericExceptionCaught")
public suspend fun <T> suspendCatching(block: suspend () -> T): Result<T> =
    try {
        Result.success(block())
    } catch (e: Exception) {
        if (e is CancellationException) currentCoroutineContext().ensureActive()
        Result.failure(e)
    }
```

- **Form.** Non-inline, no receiver form (a `T.suspendCatching` adds an extension on every type for no gain). It is
  non-inline because a `suspend inline` function that returns `Result` is the shape KT-92303 breaks across modules, and
  because a non-inline body can be corrected in a bug-fix release without recompiling callers.
- **The first statement of the `catch` is exactly** `if (e is CancellationException) currentCoroutineContext().ensureActive()`:
  no braces, no other receiver, no statement before it. detekt's `SuspendFunSwallowedCancellation` compares the text.
  `CancellationException` is `kotlin.coroutines.cancellation.CancellationException`; `currentCoroutineContext` and
  `ensureActive` are `kotlinx.coroutines` imports.
- **`@Suppress("TooGenericExceptionCaught")`** sits on the function with the one-line reason above it.
- **Contract (the KDoc states this table, in this order):**

| The block ... | `suspendCatching` returns or throws |
|---|---|
| returns a value | `Result.success(value)` (a `Result` the block returns is not flattened) |
| throws an `Exception`, `InterruptedException` included | `Result.failure(e)`, the same instance |
| throws a `CancellationException` while the calling coroutine is no longer active | the caller's own cancellation is thrown; the instance may differ from the one the block threw |
| throws a `CancellationException` while the caller is still active (an inner `withTimeout`, the `await` of a cancelled `Deferred`, one thrown with nothing cancelled) | `Result.failure`, unchanged |
| throws an `Error` | never caught; it propagates |
| returns normally, or throws a non-cancellation exception, while the caller is cancelled | the value or the failure; the cancellation is seen at the caller's next suspension point |

- **Limits stated in the KDoc.** Never wrap the `emit` of a `Flow`: a downstream operator's abort is a
  `CancellationException` that this function would capture. Never rethrow a captured `CancellationException` without
  `ensureActive()`; map it to a failure kind instead. `foldFailure` throws one that reaches it wrapped, which fails the
  coroutine ([§14.3](#143-foldfailure-and-a-captured-cancellation) gives the wording).
- **KDoc** also carries: `@param block`, `@return`, `@throws CancellationException` (the caller's own),
  and that the function reads only the calling coroutine's own job state. No diagram is embedded: the function has one
  branch and the table states every case; the sequence diagram of [§5.2](#52-how-suspendcatching-treats-the-calling-coroutine)
  is the level-3 view.
- **Consumer surface.** Closed: a function. Its contract is defined by the caller's job state, the one point every source
  agrees on; a correction is a bug-fix release.

### 6.4 The inheritance marker

Stage s3. **`bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation/ExperimentalForInheritanceBotToolsApi.kt`**
(new), the declaration of [`implementation-opt-in-and-binary-surface.md`](../research/implementation-opt-in-and-binary-surface.md)
§6 with its KDoc:

```kotlin
@RequiresOptIn(
    level = RequiresOptIn.Level.ERROR,
    message = "Implementing or delegating to this BotTools seam is Experimental and may change in a minor release. " +
        "Using the supplied implementations needs no opt-in. Opt in with @OptIn(ExperimentalForInheritanceBotToolsApi::class).",
)
@Target()
@Retention(AnnotationRetention.BINARY)
@MustBeDocumented
public annotation class ExperimentalForInheritanceBotToolsApi
```

- **KDoc** (as that section words it): the marker says a seam's implementation is Experimental, because the library adds
  members to its ports and base types in feature releases; Stable Core, never removed; applied only as the argument of
  `@SubclassOptInRequired` on gated types and of `@OptIn` where one is implemented, delegated to with `by` or
  subclassed, never to a declaration directly; separate from `ExperimentalBotToolsApi` (opting in to one does not opt in
  to the other); calling, passing and matching a gated type and using a supplied implementation need no opt-in; opt in at
  the narrowest scope.
- **Not added to `nonPublicMarkers`** (`bottools.kotlin-library.gradle.kts` is untouched): gated interfaces must stay in the
  dump. The name does not begin with `ExperimentalBotToolsApi`, which is what the validator's prefix match would catch.
- **No interface is gated in this unit.**
- **Consumer surface.** Closed: a marker. Stable Core.

### 6.5 The coroutines test library

Stage s2 (core) and s5 (`bottools-data-sqlite`).

- **`gradle/libs.versions.toml`**, `[libraries]` gains
  `kotlinx-coroutines-test = { module = "org.jetbrains.kotlinx:kotlinx-coroutines-test", version.ref = "kotlinx-coroutines" }`.
  `[versions]` is unchanged, so `PLANNED_VERSIONS` still holds.
- **`bottools-core/build.gradle.kts`**, `dependencies` gains `testImplementation(libs.kotlinx.coroutines.test)` after
  `implementation(libs.jda.ktx)`, with no comment: the module's other dependencies carry none but JDA's.
- **`bottools-data-sqlite/build.gradle.kts`**, `dependencies` gains `testImplementation(libs.kotlinx.coroutines.test)`
  beside `api(project(":bottools-core"))`.
- No published runtime classpath changes, so `verifyNoLoggingBackend` and `verifyJavaFloor` are unaffected. Later,
  core's contract suite adds the same library as `testFixturesApi` (unit 6).

### 6.6 The cross-module guard

Stage s5. **`bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/ResultHelpersLinkageTest.kt`**
(new; integration set; package `com.spartanlabs.testing.integration.bottools.linkage`, the package of `JdaKtxLinkageTest`).
A test inside core cannot see a cross-module defect, because the inlined helper bodies are compiled into a caller in
another module; this is the first test source of `bottools-data-sqlite`.

- **The package.** `linkage` is the package of the repository's cross-module guard tests, whichever module holds them:
  `JdaKtxLinkageTest` in `bottools-core`, `SerializationLinkageTest` in `bottools-stats` and this class. It mirrors no
  production package, because what such a test checks is the link between modules, not one package of the module that
  holds it.

- **Support declared in the file (private):** `class LocalFailure(message: String) : BotToolsException(message)` (a subclass
  from another module, which also proves the protected constructor is reachable); `suspend fun suspendInt(value: Int): Int`
  (`delay(1)`, then `value + 1`); `suspend fun suspendResult(value: Int): Result<Int>` (`yield()`, then
  `Result.success(value + 1)`); and `inBothContexts(body: suspend CoroutineScope.() -> Unit)`, which runs `body` on
  `runBlocking(Dispatchers.Default)` and on `runTest`.
- **Cases, each run through `inBothContexts` and each checked by equality, `getOrThrow()` and `.map {}` after a real
  suspension (`delay(1)`, `yield()` or a call of a `suspend fun`):**
  - `flatMap`: a lambda that suspends and returns `Result.success`; two chained suspending `flatMap`s; a lambda that calls
    `suspendResult`; a lambda that calls `suspendCatching` inside; `suspendCatching { }.flatMap { }`; on a failure the
    lambda is skipped and the failure returned; a lambda that returns `Result.failure`.
  - `recoverFailure`: `<LocalFailure, Int>` with a suspending lambda on a `LocalFailure`; `<ValueFormatException, Int>` on
    a core failure; `<BotToolsException, Int>`; on another kind the failure comes back untouched; on a success the value is
    kept; `T = Result<Int>` with a `suspend fun` in the lambda.
  - `foldFailure`: `R = Int` and `R = String` with a suspending lambda in either branch; `R = Result<Int>` with
    `{ delay(1); Result.success(it + 1) }`, equality, `getOrThrow()` and `.map {}`; a `suspend fun` call in a branch; a
    foreign failure (`IllegalStateException`) is rethrown, asserted with `assertFailsWith`; a timeout captured by
    `suspendCatching` is thrown wrapped ([§14.4](#144-the-tests-of-the-wrap-and-of-a-cancelled-caller)).
  - `suspendCatching`: `{ delay(1); 5 }` with `getOrThrow()` and `.map {}`; a block that returns `Result.success(5)` gives
    `Success(Success(5))`; a block that calls `suspendResult`; a failure from `error("boom")`; and the cancellation cases of
    the contract: the caller cancelled while the block is suspended in `awaitCancellation()` (the caller's cancellation
    propagates and nothing after the call runs); the block throws a `CancellationException` while the caller is active
    (failure, same instance); an inner `withTimeout` (failure holding a `TimeoutCancellationException`); a cancelled
    caller whose block, held in `NonCancellable`, then throws an `IOException` (the failure is returned, then the caller is
    cancelled at its next `yield()`); a cancelled caller whose block finishes normally (the value is returned); a
    cancelled caller whose block throws a `CancellationException` with another message (the caller's cancellation
    propagates).
- **No `try`/`catch` in the test:** the detekt rule applies to test code. Failures are observed with `assertFailsWith` and
  `suspendCatching` itself.
- **The KT-92303 control is left out.** It needs a `suspend inline` function that returns `Result` in core's main code,
  which the library publishes none of; the control is recorded in
  [`../research/result-helpers-on-the-toolchain.md`](../research/result-helpers-on-the-toolchain.md) F2.
- **Error handling.** The test asserts; a failing case fails the test with its own message.

### 6.7 The detekt fixture of the shipped shape

Stage s7. **`DetektSuspendFunSwallowedCancellationIntegrationTest.kt`** (build-logic, integration set; extended, no new
nested build):

- **Accepted fixture.** The compliant project (`dtc`) gains a second file, `src/main/kotlin/sample/Catching.kt`, holding
  `suspendCatching` exactly as it ships (with its `@Suppress("TooGenericExceptionCaught")` and the comment above it), made
  `internal` and used by `internal suspend fun pauseAndCatch(): Result<Unit> = suspendCatching { delay(1) }`. The existing
  rethrow-first `Pause.kt` stays. The project's `check` passes, and no line names the rule and `Catching.kt`.
- **Reported fixture.** The seeded project (`dts`) gains `src/main/kotlin/sample/BracesCatching.kt`, the same function
  under another name with the braces variant `if (e is CancellationException) { currentCoroutineContext().ensureActive() }`
  and the same `@Suppress`, used by `internal suspend fun pauseBraced()`, so the rule is the only finding. `check` reports a
  line holding `SuspendFunSwallowedCancellation` and `BracesCatching.kt`.
- **The configuration.** The nested builds now write `SampleProject.DETEKT_CONFIG`, the repository's file
  ([§6.8](#68-the-two-source-guards)). `RULE_OFF_CONFIG` is derived from it by replacing the exact text of the
  `SuspendFunSwallowedCancellation:` line and the `active: true` line under it with the same two lines ending
  `active: false`, never every `active: true` (that would switch the two guards off as well), and is checked to differ from
  it, so the rule-off build proves that the file's override switches the rule on and that the guards load beside it. Its comment becomes "The repository's configuration with the swallowed-cancellation
  rule turned back to detekt's default."
- **KDoc of the class** gains the two shapes (the accepted `ensureActive`-first body as `suspendCatching` ships it, the
  reported braces variant) and says the builds run with the repository's configuration.
- **A detekt bump** re-runs this class against the shape the library ships.

### 6.8 The two source guards

Stage s6 (the configuration, the copy and the gating tests) and s7 (the proofs).

#### The configuration

**`config/detekt/detekt.yml`**, rewritten as follows. The `coroutines:` block stays contiguous and unchanged; the `style:`
block follows it. The text contains no `$` and no `"""`, so `SampleProject` can hold it as a raw string.

```yaml
# Only the overrides live here: buildUponDefaultConfig keeps the rest of detekt's default rule set.
# Three rules are switched on, each inactive by default:
# - SuspendFunSwallowedCancellation needs type resolution, which only detektMain and detektTest have; the
#   convention plugin puts both on `check`.
# - ForbiddenMethodCall is a source guard and needs type resolution as well; the plain `detekt` task drops it.
# - ForbiddenImport is a source guard that reads import lines only, so every detekt task runs it.
coroutines:
  SuspendFunSwallowedCancellation:
    active: true

style:
  ForbiddenMethodCall:
    active: true
    # This list replaces detekt's five inactive defaults (print, println, the two BigDecimal constructors and
    # measureTimeMillis): it is everything the rule bans in this build. There is no `excludes`, so it reads every
    # source set the type-resolving tasks read, in every library module.
    methods:
      - value: 'kotlin.mapCatching'
        reason: 'It wraps its lambda in runCatching, which catches the caller''s cancellation around a suspend call. Use suspendCatching, or fold.'
      - value: 'kotlin.recoverCatching'
        reason: 'It wraps its lambda in runCatching, which catches the caller''s cancellation around a suspend call. Use suspendCatching, or fold.'
  ForbiddenImport:
    active: true
    # Only bottools-core's sources, in every source set: the pattern is matched against the file's path relative to the
    # root project directory, written ./bottools-core/src/<set>/kotlin/...
    includes: ['**/bottools-core/**']
    # One entry per name. There is no java.time or java.time.* entry: that would also ban OffsetDateTime, LocalTime and
    # ZoneId, and a star import is failed by detekt's default WildcardImport.
    forbiddenImports:
      - value: 'java.time.Instant'
        reason: 'bottools-core uses kotlin.time.Instant.'
      - value: 'java.time.Clock'
        reason: 'bottools-core uses kotlin.time.Clock.'
      - value: 'java.time.Duration'
        reason: 'bottools-core uses kotlin.time.Duration.'
```

- **Call ban.** The plain-name value matches the one declaration of each function in package `kotlin`, however the call is
  written (an implicit receiver, an alias import). The signature form is not used: it spells function types, which
  alpha.7 changes, and adds no precision. Both entries are `@InlineOnly` standard-library extensions on `Result`.
- **Import guard.** The filter is the mechanism detekt's own `**/test/**` excludes use, so it names `bottools-core`'s
  sources in every source set (main, test and, once core has them, test fixtures) and nothing in another module.
  Other `java.time` types stay allowed; other modules meet `java.time` at their own edges.
- **Where each runs.** `ForbiddenMethodCall` runs in `detektMain`, `detektTest` (and `detektTestFixtures` once a module
  has fixtures); the plain `detekt` task drops it without an error. `ForbiddenImport` runs in all of them, so one finding
  can print twice in one build.
- **What a finding prints.** ``e: <absolute path>:<line>:<column> The method `kotlin.mapCatching` has been forbidden:
  <reason> [ForbiddenMethodCall]`` and ``... The import `java.time.Instant` has been forbidden: <reason> [ForbiddenImport]``.
  One finding fails its task ("Analysis failed with N issues.").
- **What the rules cannot see** ([§9](#9-risks-and-edge-cases)): a fully qualified name in code, a typealias, an unbound
  reference such as `Result<Int>::mapCatching`, a suppression.
- **Detekt stays at 2.0.0-alpha.6.**

#### The sample projects' copy

**`SampleProject.kt`** (`build-logic/src/test/.../support/bottools/buildlogic/`):

- `DETEKT_CONFIG` becomes `internal val DETEKT_CONFIG: String` in the companion, with KDoc ("The repository's
  `config/detekt/detekt.yml`, comments included; a gating test keeps the two equal"), holding the file above verbatim as
  a `//language=yaml` raw string with `trimIndent() + "\n"`. The old comment "The repository's one rule override." goes.
- The KDoc of `kotlinLibrary` and `kotlinLibraryModules` ("`config/detekt/detekt.yml`, which the plugin reads from the
  root project") says the file is the repository's configuration.
- Every factory already writes the constant, so every nested build runs with the real configuration; no factory
  signature changes.

#### The gating tests

**`RootScriptsAgreementGatingTest.kt`** (gating set; extended; its class KDoc gains "the detekt configuration holds the
two source guards, and the sample projects write it unchanged"):

| Test | Locks down |
|---|---|
| `the detekt configuration switches the swallowed-cancellation rule on` (kept) | the existing regular expression still matches the unchanged `coroutines:` block |
| `the detekt configuration holds the call ban` (new) | with `#` comment lines removed, `style:` holds `ForbiddenMethodCall` with `active: true`, a `methods` list whose `value`s are exactly `kotlin.mapCatching` and `kotlin.recoverCatching`, each with a non-blank `reason`, and no `includes` or `excludes` under it |
| `the detekt configuration holds the java.time import guard` (new) | `ForbiddenImport` with `active: true`, `includes: ['**/bottools-core/**']`, `forbiddenImports` values exactly `java.time.Instant`, `java.time.Clock`, `java.time.Duration`, each with a non-blank `reason`, no `java.time` or `java.time.*` entry, and no `excludes` under it |
| `the import guard names a folder that exists` (new) | `bottools-core` is a directory of the repository root and `BotToolsBuild.FEATURE_MODULES` holds it, so a rename cannot switch the guard off unnoticed |
| `the sample projects write the repository's detekt configuration` (new) | `SampleProject.DETEKT_CONFIG.replace("\r", "")` equals the file's text with `"\r"` removed, the normalisation the existing detekt test already uses |

The helper that removes `#` comment lines is a private function of the test, beside `uncommented`.

#### The proofs

Stage s7. Two new classes in `build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/`, one per
rule, beside `DetektSuspendFunSwallowedCancellationIntegrationTest`. One class per rule keeps each class to one rule id, one
sample project and one set of assertions, as the existing class does, so a failing proof names its guard; the cost of a
nested build is the build, not the class, and each class runs exactly one new sample project. The two small private
helpers (`workspace`, `appendedTo`) are repeated in each, as the support classes are not worth a new shared file for ten
lines. Every seed is `internal` and used, so no other rule's finding muddies an assertion (an unused import is flagged by
`UnusedImports`); every project turns detekt's debug output on, appended to each module's `build.gradle.kts` as the
existing class does; and every class asserts that no output holds "compiler errors found during analysis", because an
unresolved call reports nothing.

**`DetektForbiddenMethodCallIntegrationTest.kt`** (one project, `SampleProject.kotlinLibrary("sample")` plus the debug
block; builds: `apiDump`, then the plain `detekt`, then `check --continue`, as the existing class orders them):

| File | Content |
|---|---|
| `src/main/kotlin/sample/MapCatchingMain.kt` | `internal fun mapped(): Result<Int> = Result.success(1).mapCatching { it + 1 }` |
| `src/main/kotlin/sample/RecoverCatchingMain.kt` | `internal fun recovered(): Result<Int> = Result.success(1).recoverCatching { 0 }` |
| `src/test/kotlin/sample/MapCatchingInTest.kt` | the same call as `MapCatchingMain.kt`, under another function name |
| `src/test/kotlin/sample/RecoverCatchingInTest.kt` | the same call as `RecoverCatchingMain.kt`, under another function name |
| `src/main/kotlin/sample/AllowedCalls.kt` | the control: `Result.success(1).map { it + 1 }` and `.recover { 0 }` |

Assertions: every fixture compiles (`apiDump`'s `:compileKotlin` and `check`'s `:compileTestKotlin` succeed); the plain
`:detekt` succeeds and no line names `ForbiddenMethodCall`; `check` fails with `:detektMain` and `:detektTest` both FAILED;
a console line holds the rule id, each seeded file's name and the banned name (`kotlin.mapCatching` or
`kotlin.recoverCatching`); a line holds `suspendCatching`, so the reason names the replacement; no line names
`AllowedCalls.kt`; no output holds the compiler-errors line.

**`DetektForbiddenImportIntegrationTest.kt`** (one project, `SampleProject.kotlinLibraryModules("sample", "bottools-core",
"sibling")` plus the debug block on both modules; builds: `apiDump`, then `check --continue`):

| File | Content |
|---|---|
| `bottools-core/src/main/kotlin/sample/core/ImportsInstant.kt` | `import java.time.Instant` and `internal fun instantOf(value: Instant): Instant = value` |
| `.../ImportsClock.kt`, `.../ImportsDuration.kt` | the same for `java.time.Clock` and `java.time.Duration` |
| `.../ImportsAliased.kt` | `import java.time.Instant as JavaInstant`, used |
| `.../ImportsOffsetDateTime.kt` | an allowed `java.time.OffsetDateTime` import, used |
| `.../ImportsStar.kt` | `import java.time.*`, used through `OffsetDateTime` |
| `bottools-core/src/test/kotlin/sample/core/ImportsInTest.kt` | `import java.time.Instant`, used |
| `sibling/src/main/kotlin/sample/sibling/SiblingImports.kt` | the three banned imports, used |

The file names are chosen so that none is a substring of another. Assertions: every fixture compiles; `check` fails;
`:bottools-core:detektMain` and `:bottools-core:detektTest` are FAILED and so is the plain `:bottools-core:detekt` (the
rule runs there); a line holds `ForbiddenImport`, the file's name and the banned name for `ImportsInstant.kt`,
`ImportsClock.kt`, `ImportsDuration.kt`, `ImportsAliased.kt` (the message names `java.time.Instant`, the alias left out)
and `ImportsInTest.kt`; a line holds `WildcardImport` and `ImportsStar.kt`; no line starting `e:` names
`ImportsOffsetDateTime.kt`; no line names `SiblingImports.kt`; `:sibling:detektMain` and `:sibling:detekt` succeed; no
output holds the compiler-errors line. The assertions on the star import make no claim about what `ForbiddenImport` does
with it, which alpha.7 changes.

### 6.9 README and CHANGELOG

Stage s8; R-135 requires the README and CHANGELOG to move with the change, and `CONTRIBUTING.md` carries the rules the
guards enforce.

- **`README.md`** (needs the update). Lines 19–20 ("Today `bottools-core` holds the two stability markers ...") become: today
  `bottools-core` holds the three stability markers, `@SupportedExtension`, `@ExperimentalBotToolsApi` and
  `ExperimentalForInheritanceBotToolsApi`, and the failure model: `BotToolsException`, `ValueFormatException`,
  `foldFailure`, `flatMap`, `recoverFailure` and `suspendCatching`. The planned-shape table row for `bottools-core` stays.
- **`CHANGELOG.md`**, `## [Unreleased]` / `### Added`, one entry in the file's style (a single bullet, wrapped near 120
  characters): the failure model of `bottools-core` (`BotToolsException`, the stackless base of every expected failure, and
  `ValueFormatException`); the `Result` helpers `foldFailure`, `flatMap` and `recoverFailure`; `suspendCatching`, which turns
  an exception into a failure without swallowing the calling coroutine's cancellation; the marker
  `ExperimentalForInheritanceBotToolsApi`, which gates implementing a seam; `kotlinx-coroutines-test` in the version
  catalog; a test in `bottools-data-sqlite` that calls the helpers across modules; and two detekt guards, a ban on
  `mapCatching` and `recoverCatching` in every library module and a ban on importing `java.time.Instant`, `Clock` and
  `Duration` in `bottools-core`.
- **`CONTRIBUTING.md`**:
  - the markers bullet (lines 12–13) names the three markers and says `ExperimentalForInheritanceBotToolsApi` is the
    argument of `@SubclassOptInRequired` and `@OptIn` and is never applied to a declaration directly;
  - the `bottools-core` row of the module table (line 24), "Contents today", becomes "the stability markers; the failure
    base and the `Result` helpers";
  - the "Coding rules" list gains two rules: a suspend call is wrapped with `suspendCatching`, never `runCatching`,
    `mapCatching` or `recoverCatching`, and `bottools-core` uses the `kotlin.time` types `Instant`, `Clock` and `Duration`
    (other `java.time` types stay allowed at calendar and JDA edges); detekt's `ForbiddenMethodCall` and `ForbiddenImport`
    enforce the call ban and the import ban, `config/detekt/detekt.yml` holds them, and `SampleProject` keeps a copy that
    a gating test keeps equal.

### 6.10 The ABI dump and the version

Stages s1 to s3, each before it ends. `./gradlew :bottools-core:apiDump` regenerates `bottools-core/api/bottools-core.api`;
the diff is reviewed, never edited by hand. Across the three stages it adds `BotToolsException` (abstract, a protected constructor, and whatever synthetic default-argument
constructor the compiler emits for it), `ValueFormatException`, the `ResultsKt` facade, and the marker as
`public abstract interface annotation class`. The facade's lines are `flatMap`, `foldFailure` and `suspendCatching`, each
under its own name: a top-level function that takes or returns `kotlin.Result` keeps its name on the JVM. `recoverFailure`
has no line: the compiler marks an `inline` function with a reified type parameter synthetic, since no caller can call it
without inlining it, and the validator leaves synthetic members out. A line records a signature only, never an inline
body. So `apiCheck` catches a change to the signature of `flatMap`, `foldFailure` or `suspendCatching`, and nothing else
of these four: not a change to an inline body, and not a change to `recoverFailure` at all ([§9](#9-risks-and-edge-cases)).
The marker stays out of `nonPublicMarkers`. The two existing entries do not change. `bottools-data-sqlite`'s dump stays empty (tests are not in
it). The version stays `1.0.0-SNAPSHOT`; nothing is published. Units that touch the dump land one after the other; this
one lands first.

---

## 7. Documentation impact

- **Level 1** (R-11). KDoc on every new public declaration, with `@param`, `@return` and `@throws` as the contracts above
  state; the one-line reason above `@Suppress` in `Results.kt`; `//region` import groups in every new file;
  `//language=yaml` and `//language=kotlin` hints on every raw string of the build-logic tests that holds YAML or Kotlin;
  the updated class KDocs of `DetektSuspendFunSwallowedCancellationIntegrationTest` and `RootScriptsAgreementGatingTest`
  and the updated KDoc of `SampleProject`. The cross-module test and the two new nested-build classes carry a class KDoc
  stating what they prove, in the style of the existing ones.
- **Level 2.** Dokka renders the new KDoc and fails the build on an undocumented public declaration or a broken link; the
  contract table of `suspendCatching` must render (verified by `dokkaGeneratePublicationHtml`). New package pages
  `failure` and `result` appear in the module and in the aggregated reference.
- **Level 3.** `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` ([§6.9](#69-readme-and-changelog)); this plan.
- **Level 4.** The state boards are generated from the code when the work lands; nothing in this plan edits a board
  ([§10](#10-version-control)).

---

## 8. Test plan

The tables below hold every test of the change by set. The remediation's own rows, each with its class, file, cases and
task, are in [§14.4](#144-the-tests-of-the-wrap-and-of-a-cancelled-caller),
[§14.5](#145-the-gating-deterministic-and-nonfunctional-sets) and [§14.6](#146-the-two-loosened-detekt-rules); the rows
below point to them.

### 8.1 Component set (`bottools-core`)

Package root `com.spartanlabs.testing.component.bottools`, under
`bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/`; one class per file.

| Path (under `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/`) | Behaviours locked down |
|---|---|
| `failure/BotToolsExceptionTest.kt` | a subclass declared in the test has an empty stack trace when built, after a throw and catch, and after `fillInStackTrace()` (which returns the same instance); a cause keeps its own frames and `printStackTrace` prints `Caused by:` and a frame of the cause; `addSuppressed` is recorded; `message` and `cause` are kept and `cause` defaults to `null`; the class is abstract and every non-synthetic constructor is protected |
| `failure/ValueFormatExceptionTest.kt` | `expected` is kept; the message equals `The text is not valid: expected a whole number from 1 to 10` for that phrase, and two instances' messages differ only by the phrase; there is no cause (`cause` is `null`, and the only public constructor takes one `String`); a blank `expected` (empty, spaces, tab and line break) throws `IllegalArgumentException`; it is a `BotToolsException`, stackless, not final and not abstract, and a subclass written in the test works |
| `result/FoldFailureTest.kt` | `onSuccess` runs on a success; `onFailure` receives the same `BotToolsException` instance; a foreign failure (`IllegalStateException`, and an `Error`) is rethrown, the same instance, with neither callback run; an exception from either callback propagates; a captured `CancellationException` is thrown wrapped, with neither callback run; a timeout captured by `suspendCatching` fails the coroutine that folds it ([§14.4](#144-the-tests-of-the-wrap-and-of-a-cancelled-caller)) |
| `result/FlatMapTest.kt` | a success chains and a second chain on its result works; the `transform` failure is returned; a failure, kind or foreign, skips `transform` and is returned as the same instance; an exception from `transform` propagates |
| `result/RecoverFailureTest.kt` | an `F` failure is recovered, a subclass of `F` included; another `BotToolsException` kind passes through unchanged (same instance); a foreign failure passes through as a value, not rethrown; a success is kept and `transform` is not run; `F = BotToolsException` recovers any kind; an exception from `transform` propagates |
| `result/SuspendCatchingTest.kt` | on `runTest`: (1) a value; (2) an `IOException` returns the same instance; (3) `InterruptedException` is captured; (4) a `launch` cancelled while the block is in `delay` never runs the code after the call and the job completes cancelled; (5) the same under an outer `withTimeout`, which surfaces `TimeoutCancellationException` from the outer call; (6) an inner `withTimeout` returns a failure holding a `TimeoutCancellationException` while the caller stays active; (7) the `await` of a cancelled `Deferred` returns a failure; (8) a `CancellationException` thrown with nothing cancelled returns a failure and the caller carries on; (9) `OutOfMemoryError`, `StackOverflowError`, `NoClassDefFoundError` and `AssertionError` propagate (`assertFailsWith`); (10) a cancelled caller whose block throws an `IOException` receives the failure and is cancelled at its next `yield()`; (11) a block that returns a `Result` gives a nested `Result`, not a flattened one; (12) a cancelled caller whose block finishes normally receives the value and is cancelled at its next `yield()`; (13) a cancelled caller whose block throws a `CancellationException` of its own is cancelled with its own cancellation, not the block's ([§14.4](#144-the-tests-of-the-wrap-and-of-a-cancelled-caller)). No `try`/`catch` appears in the file |
| `annotation/ExperimentalForInheritanceBotToolsApiTest.kt` | patterned on `ExperimentalBotToolsApiTest`: `@MustBeDocumented` present; binary retention (`RetentionPolicy.CLASS`); no members; the JVM `@Target` is present and empty; the class file holds `kotlin/RequiresOptIn` and `ERROR` and no `WARNING`; the class file holds the message text; the fully qualified name is `com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi` and is not prefixed by `ExperimentalBotToolsApi`'s name; a test-source interface gated with `@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)` has an implementation carrying `@OptIn(ExperimentalForInheritanceBotToolsApi::class)`, which compiles only if the marker serves as the gate's argument, and calling the gated interface through a supplied implementation needs no opt-in |

### 8.2 Gating, integration, deterministic and nonfunctional sets

| Set | Path | Behaviours locked down |
|---|---|---|
| gating (`bottools-core`) | `bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/{failure,result,annotation}/` | one smoke case per unit ([§14.5](#145-the-gating-deterministic-and-nonfunctional-sets)) |
| gating (build-logic) | `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt` | the five rows of the table in [§6.8](#the-gating-tests), and the exact entries of the two loosened rules ([§14.6](#146-the-two-loosened-detekt-rules)) |
| integration (`bottools-data-sqlite`) | `bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/ResultHelpersLinkageTest.kt` | the cases of [§6.6](#66-the-cross-module-guard), each on `runBlocking(Dispatchers.Default)` and on `runTest`, the wrapped timeout of [§14.4](#144-the-tests-of-the-wrap-and-of-a-cancelled-caller) included |
| integration (build-logic) | `build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektSuspendFunSwallowedCancellationIntegrationTest.kt` | the shipped `ensureActive`-first body is accepted; the braces variant is reported; the rule-off configuration derived from the repository's file passes without the finding; the existing cases still hold on the repository's configuration |
| integration (build-logic) | `.../integration/bottools/buildlogic/DetektForbiddenMethodCallIntegrationTest.kt` | [§6.8](#the-proofs): `mapCatching` and `recoverCatching` fail `detektMain` and `detektTest`; the plain `detekt` passes; the control passes |
| integration (build-logic) | `.../integration/bottools/buildlogic/DetektForbiddenImportIntegrationTest.kt` | [§6.8](#the-proofs): three imports and an aliased import fail in `bottools-core`, in main and test; a sibling module passes; an allowed `java.time` import passes; a star import fails through `WildcardImport` |
| integration (build-logic) | `.../integration/bottools/buildlogic/DetektLoosenedRulesIntegrationTest.kt` | [§14.6](#146-the-two-loosened-detekt-rules): a dispatcher named in main sources is reported and one in test sources is not; an over-long code line is reported and over-long comment lines are not |
| deterministic (`bottools-core`) | `bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/{failure,result}/` | input-to-output tables of the three helpers and of `ValueFormatException`'s message ([§14.5](#145-the-gating-deterministic-and-nonfunctional-sets)) |
| nonfunctional (`bottools-core`) | `bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/failure/` | the construction cost of a stackless failure against a traced exception ([§14.5](#145-the-gating-deterministic-and-nonfunctional-sets)) |

**Not automated.** The `ForbiddenMethodCall` finding on an unbound reference (`Result<Int>::mapCatching`) is proved by no
detekt test and by none here; it carries no cancellation risk. The effect of `@Suppress` on either guard is not tested. The
KT-92303 control is not built ([§4](#no-suspend-inline-helper)). The Dokka rendering of the contract table is checked by
reading the generated page, not by a test.

### 8.3 What to run (R-1025)

Only what exercises the change; nothing that belongs only to an untouched module.

| Run | Why |
|---|---|
| `./gradlew :bottools-core:check` | the new component tests and the rest of core's `test` (core is touched), `apiCheck` against the regenerated dump, `detekt`, `detektMain`, `detektTest`, Dokka, `verifyJavaFloor`, `verifyNoLoggingBackend` and `verifyReleasableMetadata` |
| `./gradlew :bottools-data-sqlite:check` | the cross-module test (the module's `test` task runs every test of its source set, this integration-set class included; the per-set tasks are not on `check`) and the module's checks |
| `./gradlew detekt detektMain detektTest --continue` | the configuration is shared, so every library module's detekt tasks read the two new rules; these are analysis tasks, not test suites of an untouched module |
| `./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate` | core's new sources and pages fold into the umbrella's jars and the root aggregate |
| `./gradlew -p build-logic gatingTest` | the extended gating test, which also reads the file and `SampleProject` |
| `./gradlew -p build-logic integrationTest --tests <class>` for `DetektSuspendFunSwallowedCancellationIntegrationTest`, `DetektForbiddenMethodCallIntegrationTest`, `DetektForbiddenImportIntegrationTest`, `KotlinLibraryConventionIntegrationTest`, `DokkaConventionIntegrationTest`, `JavaFloorCheckIntegrationTest` and `LoggingBackendCheckIntegrationTest` | the nested builds that run a detekt task, directly or through `check`, with the changed sample configuration |
| `./gradlew -p build-logic nonfunctionalTest --tests com.spartanlabs.testing.nonfunctional.bottools.buildlogic.ConfigurationCacheReuseNonFunctionalTest` | it runs `check` twice on a sample, so it reads the changed configuration |

**Not run, and why.** The tests of `bottools-http`, `bottools-stats` and `bottools-plugins` (untouched modules; their
detekt tasks run above and nothing else of theirs changes). build-logic's other integration classes, its end-to-end set
and its component and deterministic sets: they run no detekt task (`ApiValidation`, `Umbrella`, `ReleasableMetadata`,
`TestSetSelection` and `PublishedJvmVersionAttribute` run `apiCheck`, a dry run or non-detekt tasks; the end-to-end builds
publish and aggregate, never run `check`), and the only value of the shared support they use that changes is the
configuration text that only detekt reads. The project-site accessibility test is unaffected: `bottools-core` already
holds Kotlin source, so the pages it expects exist.

The first nested-build run needs the network; each new nested build costs minutes, so the plan adds two sample projects
and extends two existing ones.

The remediation runs a smaller set, given with its reasons in [§14.8](#148-what-to-run).

---

## 9. Risks and edge cases

- **What the guards cannot see.** A name written in full in code (`java.time.Instant.now()`) has no import directive; a
  typealias declared elsewhere hides a name; `@Suppress` silences either rule; an unbound reference such as
  `Result<Int>::mapCatching` may not be reported (no detekt test proves it), and it carries no cancellation risk, because a
  lambda passed through a reference is not inlined and cannot hold a suspend call. A star import `import java.time.*` is
  not matched by `ForbiddenImport` at alpha.6 and is failed by the default `WildcardImport`, which still holds after
  alpha.7 changes the matching.
- **The accepted shape is textual.** `SuspendFunSwallowedCancellation` accepts only the exact one-line
  `if (e is CancellationException) currentCoroutineContext().ensureActive()` as the first statement. A formatter or an
  edit that adds braces or a statement before it makes `detektMain` fail on `Results.kt`; the real file is checked by core's
  `check`, and the fixture copy by the nested build. KDoc and a comment above the line say it must not be reformatted.
- **detekt is a pre-release.** 2.0.0-alpha.6 is pinned exactly; alpha.2 renamed `ForbiddenImport`'s options and alpha.7
  matches star imports with their star and moves rules between rule sets. A bump re-runs the four nested-build classes of
  this unit, which is what verifies the guards and the two loosened rules; a misspelled key fails fast at configuration
  load.
- **`includes` couples the import guard to a folder name.** Renaming `bottools-core` or setting a detekt base path would
  switch the guard off silently. The gating test that requires the folder, and the nested proof that seeds the same import
  in a module of that name and in a sibling, protect it.
- **The copy of the configuration can drift.** `SampleProject.DETEKT_CONFIG` is a literal; the gating equality is the only
  protection, and a merge that edits one and not the other fails it.
- **A second unit edits the same file.** `test-fixtures-packaging` also changes `config/detekt/detekt.yml`; the later of the
  two keeps the gating equality ([§11](#11-interfaces-with-sibling-units)).
- **Public inline bodies are binary commitments.** The three helpers commit the library to `Result.fold` and
  `BotToolsException`, and `foldFailure` to `CancellationException` and `IllegalStateException` as well; changing any of
  them breaks callers compiled against the inline body. A caller compiled against the body without the wrap rethrows a
  captured cancellation until it is recompiled. The dump records none of this ([§6.10](#610-the-abi-dump-and-the-version)),
  so `apiCheck` does not catch a change to a body, nor any change to `recoverFailure`; review and the component and
  cross-module tests are what hold them. KT-92303 is open with no fix version and its trigger is narrowed, not explained;
  the cross-module test runs on every Kotlin move, and the fallback is a non-inline helper before `1.0.0`.
- **A cancelled coroutine can fail instead of ending cancelled.** The wrap in `foldFailure` reads no coroutine state: it
  cannot, being a non-suspend inline function. A coroutine that is being cancelled when it folds a captured
  `CancellationException` therefore completes failed, with the wrapper as its final cause, instead of completing
  cancelled: the job takes its first non-cancellation exception as its cause, and a parent or a handler sees a failure.
  Two cases lead there: a `cancel()` from another thread that lands after `suspendCatching` returned the captured
  cancellation and before `foldFailure` folds it, and code other than `suspendCatching` (a hand-written `catch`) that
  captures the coroutine's own cancellation. `suspendCatching` itself throws the caller's own cancellation whenever the
  caller is no longer active when it catches one. Mapping a captured cancellation to a failure kind before the chain ends
  avoids both, as the KDoc of
  `foldFailure` and of `suspendCatching` says.
- **Stackless failures.** A log of a failure with no cause shows its type and message only; a kind that wraps lower-level
  behaviour must pass the cause. Coroutine stack-trace recovery in debug mode (`-ea`, as in Gradle test runs) cannot give a
  stackless instance frames; it affects only a failure rethrown across a suspension.
- **`expected` is the caller's text.** `ValueFormatException` cannot stop a caller from interpolating the input into
  `expected`; the KDoc says never to, and codecs of units 3, 4 and 9 pass constant phrases.
- **Names fixed for good.** The facade `ResultsKt` (the file name `Results.kt`), the package names `failure`, `result` and
  `annotation`, and the helpers' signatures are part of the binary contract; on the JVM each function keeps its own name.
- **A cancelled caller still gets a value back.** `suspendCatching` returns the block's value or failure when the caller is
  cancelled but the block did not throw a `CancellationException`; the cancellation is seen at the next suspension point.
  This is the contract, not a defect, and a test pins it.
- **`recoverFailure` call syntax.** A call that names the kind explicitly must name the value type too
  (`recoverFailure<NotFound, Int> { }`); the lambda-parameter form infers both. The KDoc example uses it.
- **Concurrency.** None of the functions holds shared state; `suspendCatching` reads only the calling coroutine's context.
  **Performance:** the helpers are inline; `suspendCatching` is one call and one boxed `Result`; stackless instances avoid
  the cost of filling a trace in polling paths. The nonfunctional test of [§14.5](#145-the-gating-deterministic-and-nonfunctional-sets)
  holds the last claim to a bound; no other figure is measured.
- **Cross-repository impact.** None: WebTools and MagicBot are not touched. MagicBot and later modules call these functions
  once they land.

---

## 10. Version control

- **Branch:** `feat/issue-64-failure-foundations-2`, cut from `main`. It takes the place of
  `feat/issue-64-failure-foundations`, which holds commits 1 to 4 as first committed (see **The rebuild of commits 1 and
  2** below).
- **Commits** (Conventional Commits; each leaves `./gradlew build` green on its own; the version does not change; commit
  trailers as the repository's convention requires). Commits 1 to 4 hold stages s1 to s9 and are on the branch; commits 5
  to 10 hold the remediation of [§14](#14-remediation).
  1. `feat(core): add the failure base, the Result helpers, suspendCatching and the inheritance marker`. Stages s1 to s4:
     the four main files, the catalog entry, core's test dependency, the component tests, the regenerated dump, the plan
     document as stages s1 to s9 were built to it (its text is kept as
     [`superseded/plan-2026-12-13.md`](superseded/plan-2026-12-13.md)), so `git log --follow` binds the plan to the work,
     and the **`MaxLineLength` entry** of `config/detekt/detekt.yml`. The KDoc of `Results.kt` holds table rows over 120
     characters, which `detekt` reports without the entry. After commit 1 the file reads:

     ```yaml
     # Only the overrides live here: buildUponDefaultConfig keeps the rest of detekt's default rule set.
     # SuspendFunSwallowedCancellation is inactive by default and needs type resolution, which only
     # detektMain and detektTest have; the convention plugin puts both on `check`.
     # MaxLineLength, a default rule, leaves comment lines alone: a KDoc table row cannot wrap.
     coroutines:
       SuspendFunSwallowedCancellation:
         active: true

     style:
       MaxLineLength:
         excludeCommentStatements: true
     ```

  2. `test(sqlite): add the cross-module guard of the Result helpers and suspendCatching`. Stage s5: the module's test
     dependency, the linkage test, and the **`InjectDispatcher` entry** of `config/detekt/detekt.yml`. The test runs its
     cases on `Dispatchers.Default`, which `detektTest` reports without the entry. After commit 2 the file reads:

     ```yaml
     # Only the overrides live here: buildUponDefaultConfig keeps the rest of detekt's default rule set.
     # SuspendFunSwallowedCancellation is inactive by default and needs type resolution, which only
     # detektMain and detektTest have; the convention plugin puts both on `check`.
     # Two default rules are loosened:
     # - InjectDispatcher leaves test sources alone: a test may name the real dispatcher it runs on.
     # - MaxLineLength leaves comment lines alone: a KDoc table row cannot wrap.
     coroutines:
       SuspendFunSwallowedCancellation:
         active: true
       InjectDispatcher:
         excludes: ['**/src/test/**']

     style:
       MaxLineLength:
         excludeCommentStatements: true
     ```

  3. `build: add the call ban and the java.time import guard and prove them`. Stages s6 and s7: `detekt.yml` at its final
     text (the header naming the three rules switched on and the two loosened, and the two guards placed in the `style:`
     block before `MaxLineLength`), `SampleProject`, the gating test and the three integration classes. After it,
     `bottools-core` and `bottools-data-sqlite` still pass detekt, since neither calls a banned function or imports a
     banned name.
  4. `docs: record the failure foundations in the README, CHANGELOG and CONTRIBUTING`. Stage s8, with this folder's
     [`consequences.md`](consequences.md) and [`final-implementation.md`](final-implementation.md) as the build of stages
     s1 to s9 left them.
  5. `fix(core): throw a captured cancellation from foldFailure wrapped in an IllegalStateException`. Stage r1:
     `Results.kt`, `FoldFailureTest.kt`, this plan with its §14, and `superseded/plan-2026-12-13.md`, so the plan that
     describes the remediation is bound to it. The dump does not change.
  6. `test(core): pin what a cancelled caller of suspendCatching receives`. Stage r2: the two cases of
     `SuspendCatchingTest.kt`.
  7. `test(sqlite): check across modules that foldFailure wraps a captured timeout`. Stage r3: the case of
     `ResultHelpersLinkageTest.kt`.
  8. `test(core): add the gating, deterministic and nonfunctional tests of the failure foundations`. Stage r4: the seven
     new classes.
  9. `test(build): pin and prove the two default detekt rules the configuration loosens`. Stage r5:
     `RootScriptsAgreementGatingTest.kt` and `DetektLoosenedRulesIntegrationTest.kt`.
  10. `docs: record the remediation of the failure foundations`. Stage r6: `consequences.md`, `research/README.md` and
      `final-implementation.md`.
- **The rebuild of commits 1 and 2.** Commits 1 to 4 are made again on the new branch so that the first two each carry
  their entry of
  `config/detekt/detekt.yml` as above: as first committed, commit 1 failed `detekt` on `Results.kt` and commit 2 failed
  `detektTest` on the linkage test, because both entries arrived with commit 3. Commit 3 then changes the file from the
  text commit 2 leaves to its final text, and commit 4 is unchanged. Each rebuilt commit is checked on its own before
  commit 5 is made: commit 1 with `./gradlew :bottools-core:check`, commit 2 with
  `./gradlew :bottools-data-sqlite:check`, and commit 3 with `./gradlew -p build-logic gatingTest`. The tree of commit 4
  is the tree the first branch holds. The first branch is on the remote, with no pull request open; nothing on it is
  overwritten, the work lands from the new branch, and the first branch is deleted once it has.
- **Not carried into these commits.** The board files the working tree holds: `docs/plans/board.js`, `board.json` and
  `index.html`; the `dashboard.html`, `plan.js` and `plan.json` of `docs/plans/1-bottools-consolidation/`, of
  `.../4-phase-2-core-foundation/` and of this folder; and `docs/dashboards/index.html` and `systems.json`. They are
  generated, never edited by hand. The JVM crash logs at the repository root are ignored by `.gitignore`.

---

## 11. Interfaces with sibling units

- **#65 `test-fixtures-packaging`** (either order). Both units change `config/detekt/detekt.yml`: this one adds the
  `style:` block and rewrites the header; #65 adds `**/testFixtures/**` to the `excludes` of the rules test code trips. The
  unit that lands second rebases the file and updates `SampleProject.DETEKT_CONFIG` to match, and the gating equality of
  [§6.8](#the-gating-tests) fails until it does. The file keeps one `style:` key: an entry #65 adds for a rule of the
  `style` rule set goes inside this unit's `style:` block, never under a second `style:` key. #65 adds no `excludes` to
  either guard: both read test fixtures as they read every other source set, and the gating tests of
  [§6.8](#the-gating-tests) fail on an `excludes` under either. `ForbiddenImport`'s `includes` already covers core's future
  `testFixtures`. #65 proves its conventions on sample projects; when one applies `java-test-fixtures`, a seeded
  `mapCatching` in `src/testFixtures` can be added to the proofs of this unit's call-ban class (the `detektTestFixtures`
  task reads it).
- **Units 3 `ids-and-names` (#66), 4 `text-codecs` (#67), 9 `configuration` (#72).** This unit provides
  `ValueFormatException(expected: String)`: open; `expected` public; no cause; the message built from `expected` as in
  [§6.1](#61-the-failure-base-and-parse-failure); a blank `expected` throws `IllegalArgumentException`. They pass a
  constant phrase and never the input.
- **Unit 6 `storage-keyed-stores` (#69).** This unit provides the marker `ExperimentalForInheritanceBotToolsApi` (Stable Core,
  empty `@Target()`, binary retention, `@MustBeDocumented`) and leaves `nonPublicMarkers` unchanged. Unit 6 gates its ports
  with `@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)`, adds the class-bytes test of the gate
  ([§4](#no-test-that-reads-the-gate-from-class-bytes)), and its `StorageException` extends `BotToolsException` through the
  protected constructor. It adds `kotlinx-coroutines-test` as `testFixturesApi` of core, on the catalog entry this unit
  adds.
- **Every later unit and phase** (for example #8, the HTTP call surface, whose `HttpFailure` extends the base). They wrap
  every suspend call with `suspendCatching`; call the helpers by the signatures of [§6.2](#62-the-result-helpers);
  map a captured `CancellationException`, an inner timeout's above all, to a failure kind of their own before a chain
  ends in `foldFailure`, which otherwise throws it wrapped in an `IllegalStateException`
  ([§14.3](#143-foldfailure-and-a-captured-cancellation)); extend the stackless `BotToolsException` through its
  protected constructor, passing the `cause` when a kind wraps lower-level behaviour; and are held by the two guards,
  which read every library module's source sets (the import guard reads `bottools-core` only).
- **The dump.** Units that touch `bottools-core/api/bottools-core.api` land one after the other; this one lands first and
  every later unit regenerates the dump with its own change.

---

## 12. Sequencing and follow-ups

- **Order.** s1 to s4 first (they are the code and leave the guards off), then s5 (needs core's functions), then s6 and s7
  together (the guards are switched on in the commit that proves them), then s8; s9 runs last. Commit 1 carries the plan.
  The remediation follows, after commits 1 and 2 carry their entries of `config/detekt/detekt.yml`
  ([§10](#10-version-control)): r1 to r6 in order, each in its own commit, and r7 last. r3 needs r1's wrap; r2, r4 and
  r5 need nothing from r1 and keep their places so that the history reads in the order of the stage table. Commit 5
  carries this plan with its §14.
- **Follow-ups, each owned:**
  - the class-bytes test of the gate and the first gated ports: unit 6 (#69);
  - `mapFailure`: the first unit with a second call site;
  - a `detektTestFixtures` seed for the two guards: whichever unit first applies `java-test-fixtures` to a sample project
    (#65 proves the convention on one) or to core (unit 6, #69).

  What the change leaves behind, these follow-ups included, is recorded in [`consequences.md`](consequences.md).

---

## 13. Considerations

None.

---

## 14. Remediation

Stages s1 to s9 are built, as [`final-implementation.md`](final-implementation.md) records. The remediation changes the
built unit in three ways and brings its records up to date:

- `foldFailure` throws a captured `CancellationException` wrapped in an `IllegalStateException`, so the coroutine that
  folds it fails instead of ending as if it had been cancelled (goal 7);
- the four units of `bottools-core` gain their gating, deterministic and nonfunctional tests (goal 8);
- the two default detekt rules the configuration loosens are pinned by the gating test and proved on a sample project
  (goal 9).

Everything else stays as built. No public signature changes and the ABI dump does not change. `config/detekt/detekt.yml`,
`SampleProject`, the build scripts, `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` are not touched
([§14.2](#142-file-by-file-changes) gives the reasons).

### 14.1 Stages

Each stage leaves the build green and is one commit ([§10](#10-version-control), commits 5 to 10; r7 runs before the
last of them is made).

| id | name | brief | kind | steps |
|---|---|---|---|---|
| r1 | Captured cancellation in foldFailure | foldFailure throws a captured CancellationException wrapped in an IllegalStateException, with its documentation and component tests; the ABI dump stays as it is. | work | a: The body of foldFailure; b: The KDoc of foldFailure, recoverFailure and suspendCatching; c: The component tests of the wrap; d: The ABI dump unchanged |
| r2 | Cancelled caller of suspendCatching | Pins what a cancelled caller receives from a block that finishes and from one that throws a cancellation of its own. | work | a: The two component cases |
| r3 | Cross-module wrap | Checks from a second module that foldFailure throws a captured timeout wrapped. | work | a: The linkage case |
| r4 | Gating, deterministic and nonfunctional tests | Adds the three missing test sets for the four units of bottools-core. | work | a: The gating tests; b: The deterministic tests; c: The nonfunctional test; d: Each set's task runs its classes |
| r5 | Loosened-rule pins | Pins the two loosened detekt rules in the gating test and proves them on a sample project. | work | a: The gating cases; b: The nested-build proof |
| r6 | Records | Records what r1 to r5 built, beside the corrected consequences and research note. | work | a: final-implementation.md; b: consequences.md and research/README.md |
| r7 | Verification | Runs every check and test the remediation exercises. | check | a: Run the commands of section 14.8 |

### 14.2 File-by-file changes

| File | Change | Stage |
|---|---|---|
| `bottools-core/src/main/kotlin/com/spartanlabs/bottools/result/Results.kt` | the body of `foldFailure`; the KDoc of `foldFailure`, `recoverFailure` and `suspendCatching` | r1 |
| `bottools-core/api/bottools-core.api` | unchanged: `apiDump` leaves it as it is | r1 |
| `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/FoldFailureTest.kt` | two cases, their imports, a property and the class KDoc | r1 |
| `.../component/bottools/result/SuspendCatchingTest.kt` | two cases (the working tree holds them) | r2 |
| `bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/ResultHelpersLinkageTest.kt` | one case and the import of `assertIsNot` | r3 |
| `bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/failure/BotToolsExceptionGatingTest.kt` | new | r4 |
| `.../gating/bottools/failure/ValueFormatExceptionGatingTest.kt` | new | r4 |
| `.../gating/bottools/result/ResultsGatingTest.kt` | new | r4 |
| `.../gating/bottools/annotation/ExperimentalForInheritanceBotToolsApiGatingTest.kt` | new | r4 |
| `bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/failure/ValueFormatExceptionDeterministicTest.kt` | new | r4 |
| `.../deterministic/bottools/result/ResultsDeterministicTest.kt` | new | r4 |
| `bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/failure/BotToolsExceptionNonFunctionalTest.kt` | new | r4 |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt` | two cases; `styleRule` becomes `ruleOf`; the class KDoc | r5 |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektLoosenedRulesIntegrationTest.kt` | new | r5 |
| this folder's `final-implementation.md` | what r1 to r5 built and measured, and any departure from this section | r6 |
| this folder's `consequences.md` and `research/README.md` | amended with this plan ([§14.7](#147-records)) | r6 |

**Not touched, and why.**

- `README.md` names the functions of the failure model and describes none of their failure paths.
- `CHANGELOG.md`: the `[Unreleased]` entry that adds the failure model names `foldFailure` among its functions and
  describes the cancellation handling of `suspendCatching` only, which the wrap does not change. No released version has
  the rethrow, so there is nothing to record as changed or fixed, and the new tests add nothing a consumer sees.
- `CONTRIBUTING.md`: its coding rules say nothing of `foldFailure`'s failure paths, its rule on the loosened detekt rules
  stays true, and its commands table already lists the per-set tasks.
- `config/detekt/detekt.yml` and `SampleProject.kt`: the gating cases and the proof read them as they are. So no other
  nested-build class needs to run again.

### 14.3 `foldFailure` and a captured cancellation

Stage r1. In `Results.kt`, the signature of `foldFailure` stays as it is and the body becomes:

```kotlin
public inline fun <T, R> Result<T>.foldFailure(
    onSuccess: (T) -> R,
    onFailure: (BotToolsException) -> R,
): R = fold(onSuccess) { e ->
    when (e) {
        is BotToolsException -> onFailure(e)
        is CancellationException -> throw IllegalStateException(
            "A captured CancellationException reached foldFailure as a failure; map it to a failure kind instead.",
            e,
        )
        else -> throw e
    }
}
```

- **What is thrown.** A captured `CancellationException` (`kotlin.coroutines.cancellation.CancellationException` and
  every subclass, `TimeoutCancellationException` included) is thrown as the cause of a new `IllegalStateException`,
  the cause being the same instance. Every other failure that is not a `BotToolsException` is rethrown, the same
  instance, and a `BotToolsException` goes to `onFailure`, as before.
- **Why `IllegalStateException`.** It is not a `CancellationException`, so a coroutine whose body throws it fails: its
  parent is cancelled with it, or, under a supervisor, the handler of its own context receives it
  ([§2.2](#22-outside-world-facts-this-unit-rests-on)). A captured cancellation that reaches the end of a chain is a
  state the calling code should not reach, which is what `IllegalStateException` says when `check` and `error` throw it.
  It adds no public type and nothing to the dump. On the JVM a `CancellationException` is itself an
  `IllegalStateException`, so each test of the wrap asserts that the thrown exception is not a `CancellationException`
  as well as its type.
- **The message** is a literal in the body: a public inline function can reach only public declarations, and a public
  constant would add to the API for one message. It names what was captured, where it arrived and what to do.
- **The toolchain.** The body holds no suspension point, calls no suspend function, adds no reified type parameter and
  reaches only public declarations, which is what
  [`result-helpers-on-the-toolchain.md`](../research/result-helpers-on-the-toolchain.md) F1 found safe across modules.
  The cross-module case of [§14.4](#144-the-tests-of-the-wrap-and-of-a-cancelled-caller) calls it with a lambda that
  suspends.
- **detekt.** `UseCheckOrError` reports a `throw IllegalStateException(...)` with no argument or one string argument,
  and this throw has two. `ThrowsCount` allows two `throw` expressions in a function, the body's count.
  `TooGenericExceptionThrown` names `Error`, `Exception`, `Throwable` and `RuntimeException` only. The message's line is
  115 characters, inside `MaxLineLength`'s 120.
- **The dump.** The dump records the signature, which does not change, and never a body: after
  `./gradlew :bottools-core:apiDump`, `bottools-core/api/bottools-core.api` is unchanged and `apiCheck` passes.

**The KDoc of `foldFailure`**, in full:

```kotlin
/**
 * Ends a chain of results: turns a success or an expected failure into one value.
 *
 * A failure that is not a [BotToolsException] is thrown: it is a programming error, or something a port should not
 * have returned, and this function has no [Result] to carry it in.
 * - A captured [CancellationException] is thrown as the cause of an [IllegalStateException], so that the coroutine that
 *   folds it fails instead of ending as if it had been cancelled. The wrap reads no coroutine state, so a coroutine
 *   that is itself being cancelled fails with it too. Map a captured cancellation, such as an inner timeout's, to a
 *   failure kind before the chain ends.
 * - Any other is rethrown, the same instance.
 *
 * [recoverFailure] differs: it returns a [Result], so it passes such a failure through as a value.
 *
 * An exception thrown by [onSuccess] or [onFailure] is not captured; it propagates.
 *
 * ```kotlin
 * val reply: String = parseCount(text).foldFailure(
 *     onSuccess = { count -> "Counted $count" },
 *     onFailure = { failure -> failure.message ?: "That did not work" },
 * )
 * ```
 *
 * @param T the type of the success value.
 * @param R the type both branches produce.
 * @param onSuccess maps the success value.
 * @param onFailure maps the expected failure.
 * @return what [onSuccess] or [onFailure] returned.
 * @throws IllegalStateException if the failure is a [CancellationException], which is its cause.
 * @throws Throwable the failure itself, if it is neither a [BotToolsException] nor a [CancellationException].
 */
```

**The KDoc of `recoverFailure`.** Its second paragraph becomes: "A failure that is an [F], an instance of a subclass
included, becomes the success [transform] returns. Every other failure is passed through as a value, the same
instance, one that is not a [BotToolsException] included, a captured [CancellationException] among them. [foldFailure]
differs: it returns a plain value, so it throws such a failure: the same instance, or, for a captured
[CancellationException], wrapped in an [IllegalStateException]."

**The KDoc of `suspendCatching`.** Its second limit becomes: "Never rethrow a captured [CancellationException] without
`ensureActive()`. Map it to a failure kind instead: [foldFailure] throws one that reaches it wrapped in an
[IllegalStateException], which fails the calling coroutine." The contract table does not change.

Dokka renders the three with `failOnWarning`, so every new link (`[IllegalStateException]`, `[CancellationException]`,
`[foldFailure]`) must resolve, in the module's pages and in the aggregated reference.

### 14.4 The tests of the wrap and of a cancelled caller

None of these files holds a `try`/`catch`: a failure is read with `assertFailsWith`, a `CoroutineExceptionHandler` or
`invokeOnCompletion`.

**`FoldFailureTest`** (component set, stage r1; `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/FoldFailureTest.kt`;
task `./gradlew :bottools-core:componentTest`). The six existing cases stay, the case of a foreign
`IllegalStateException` among them. The class KDoc becomes: "Component tests - [foldFailure] in isolation: a success
goes to `onSuccess`, an expected failure reaches `onFailure` as the same [BotToolsException] instance, a captured
`CancellationException` is thrown wrapped in an `IllegalStateException`, any other failure is rethrown as the same
instance, neither callback running on either path, and an exception thrown by a callback propagates; a timeout captured
by `suspendCatching` fails the coroutine that folds it." The class gains a property for the message, written on two
lines, since one line would pass 120 characters:

```kotlin
private val wrapMessage =
    "A captured CancellationException reached foldFailure as a failure; map it to a failure kind instead."
```

and two cases:

```kotlin
@Test
fun `a captured cancellation is thrown wrapped in an IllegalStateException and neither callback runs`() {
    val captured = CancellationException("captured")
    var ran = false

    val thrown = assertFailsWith<IllegalStateException> {
        Result.failure<Int>(captured).foldFailure({ ran = true }, { ran = true })
    }

    assertIsNot<CancellationException>(thrown)
    assertSame(captured, thrown.cause)
    assertEquals(wrapMessage, thrown.message)
    assertFalse(ran)
}

@Test
fun `a timeout captured by suspendCatching fails the coroutine that folds it instead of ending it`() = runTest {
    var failure: Throwable? = null
    var continued = false

    supervisorScope {
        launch(CoroutineExceptionHandler { _, e -> failure = e }) {
            suspendCatching { withTimeout(10) { delay(1_000) } }.foldFailure({ 1 }, { 0 })
            continued = true
        }
    }

    val thrown = assertIs<IllegalStateException>(failure)
    assertIsNot<CancellationException>(thrown)
    assertIs<TimeoutCancellationException>(thrown.cause)
    assertFalse(continued)
}
```

- The second case is the chain of goal 7. Under `supervisorScope` a failed child hands its failure to
  the handler of its own context, which takes the place of `runTest`'s, so the test reads the failure as a value. A
  coroutine that ended cancelled would call no handler, and `failure` would stay `null`. The cause is asserted by type,
  not by instance, since stack-trace recovery may give the coroutine a copy of the timeout.
- New imports, in the file's groups: `com.spartanlabs.bottools.result.suspendCatching`;
  `kotlin.coroutines.cancellation.CancellationException`; `kotlinx.coroutines.CoroutineExceptionHandler`,
  `TimeoutCancellationException`, `delay`, `launch`, `supervisorScope` and `withTimeout`; `kotlin.test.assertIs`,
  `assertIsNot` and `kotlinx.coroutines.test.runTest`.

**`SuspendCatchingTest`** (component set, stage r2; same folder; task `./gradlew :bottools-core:componentTest`). Two
cases, cases (12) and (13) of [§8.1](#81-component-set-bottools-core), each on `runTest` in a `launch`ed coroutine:

| Case | Asserts |
|---|---|
| `a cancelled caller receives the value of a block that finishes` | the block cancels its caller and returns `5`: the caller receives `Result.success(5)`, never runs the code after its next `yield()`, and its job ends cancelled |
| `a cancelled caller's own cancellation replaces one its block throws` | the block cancels its caller with a `CancellationException` of message `the caller's`, then throws one of message `the block's`: the caller never runs the code after the call, its job ends cancelled, and the cause `invokeOnCompletion` receives has the message `the caller's` |

**`ResultHelpersLinkageTest`** (integration set, stage r3;
`bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/ResultHelpersLinkageTest.kt`;
task `./gradlew :bottools-data-sqlite:integrationTest`, and `test`). One case in the `foldFailure` region, after
`foldFailure rethrows a foreign failure`, which stays as it is:

```kotlin
@Test
fun `foldFailure throws a captured timeout wrapped in an IllegalStateException`() = inBothContexts {
    val thrown = assertFailsWith<IllegalStateException> {
        suspendCatching { withTimeout(10) { delay(1_000) } }.foldFailure({ suspendInt(1) }, { -1 })
    }

    assertIsNot<CancellationException>(thrown)
    assertIs<TimeoutCancellationException>(thrown.cause)
    assertTrue(isActive)
}
```

- `assertFailsWith<IllegalStateException>` alone would also pass on the unwrapped `TimeoutCancellationException`, which
  is an `IllegalStateException` on the JVM; `assertIsNot` is what fails without the wrap. The `onSuccess` lambda calls
  a suspend function, so the inlined body is compiled into this module with a lambda that suspends. `assertTrue(isActive)`
  shows the calling coroutine still active once the wrapper is caught.
- New import: `kotlin.test.assertIsNot`, in the testing group.

### 14.5 The gating, deterministic and nonfunctional sets

Stage r4. Each class sits in `com.spartanlabs.testing.<set>.bottools.<package>`, `<package>` being its unit's production
package. Its name ends with its set (`…GatingTest`, `…DeterministicTest`, `…NonFunctionalTest`), as build-logic's test
classes do, which tells it apart from the component test of the same unit. Its KDoc opens with the set's name, as
build-logic's do ("Gating tests - …", "Deterministic tests - …", "Non-functional tests - …"), and its imports are
grouped under `//region` comments.

Each set's task selects its package, `com.spartanlabs.testing.<set>.bottools.*`, and passes when nothing matches, so a
class in the wrong package would run in no set's task and fail nothing. Step r4 d checks each task's results for its
classes ([§14.8](#148-what-to-run)). In a library module `test`, and so `check`, runs every set.

**Gating set** (task `./gradlew :bottools-core:gatingTest`). One smoke case per unit, which a contributor runs before
a commit; the component set holds the rest of each unit's behaviour.

| Class (under `bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/`) | Case | Asserts |
|---|---|---|
| `failure/BotToolsExceptionGatingTest.kt` | `a kind keeps its message and cause and carries no stack trace` | `object : BotToolsException("a kind", cause) {}`, with `cause = IllegalStateException("lower level")`: `message` is `a kind`, `cause` is the same instance and `stackTrace` is empty |
| `failure/ValueFormatExceptionGatingTest.kt` | `a parse failure names what was expected` | `ValueFormatException("a date")`: `message` is `The text is not valid: expected a date`, `expected` is `a date` and `stackTrace` is empty |
| `result/ResultsGatingTest.kt` | `the four functions chain a value through and recover an expected failure` | on `runTest`: `suspendCatching { 2 }.flatMap { Result.success(it + 1) }.foldFailure({ it }, { -1 })` is `3`, and `suspendCatching<Int> { throw ValueFormatException("a whole number") }.recoverFailure { _: ValueFormatException -> 7 }.foldFailure({ it }, { -1 })` is `7` |
| `annotation/ExperimentalForInheritanceBotToolsApiGatingTest.kt` | `a seam gated by the marker is implemented under an opt-in` | a private interface `GatedPort` with one function, gated with `@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)`, and a private class `OptedInPort` implementing it under `@OptIn(ExperimentalForInheritanceBotToolsApi::class)`: a call through `GatedPort` returns the implementation's value. The file compiles only if the marker serves as the gate's argument. The names differ from the component test's `GatedSeam` and `SuppliedSeam` |

**Deterministic set** (task `./gradlew :bottools-core:deterministicTest`). Each case is a run of `assertEquals` pairs,
a literal input and its literal output, as build-logic's deterministic tests are written. The rows are value-level ones
the component set does not hold; which callback runs, the same-instance checks, the failures passed through and the
exceptions that propagate stay in the component set.

`deterministic/bottools/failure/ValueFormatExceptionDeterministicTest.kt`, class `ValueFormatExceptionDeterministicTest`,
one case, `each phrase is kept verbatim in expected and at the end of the message`. For each phrase below,
`ValueFormatException(phrase).expected` equals the phrase and `message` equals `The text is not valid: expected `
followed by the phrase:

| Phrase | What the row covers |
|---|---|
| `a time of day` | a plain phrase |
| ` a time of day ` | a space before and after, kept (the message holds two spaces after `expected`) |
| `une heure à venir` | text beyond ASCII |
| `a number\nfrom 1 to 10` | an inner line break, kept |
| `x` | one character |
| `"a " + "very ".repeat(60) + "long phrase"` | a phrase of over 300 characters |

`deterministic/bottools/result/ResultsDeterministicTest.kt`, class `ResultsDeterministicTest`, one case per helper, with
`kind = ValueFormatException("a count")`:

| Case | Input | Output |
|---|---|---|
| `flatMap maps each success to the result of its step` | `Result.success(1).flatMap { Result.success(it + 1) }` | `Result.success(2)` |
| | `Result.success(Int.MAX_VALUE).flatMap { Result.success(it.toLong() + 1) }` | `Result.success(2_147_483_648L)` |
| | `Result.success<Int?>(null).flatMap { Result.success(it == null) }` | `Result.success(true)` |
| | `Result.success(Result.success(5)).flatMap { it }` | `Result.success(5)` |
| `foldFailure maps each value and each kind to its text` (`onSuccess = { "value $it" }`, `onFailure = { it.message.orEmpty() }`) | `Result.success(0)` | `value 0` |
| | `Result.success(Int.MIN_VALUE)` | `value -2147483648` |
| | `Result.success<Int?>(null)` | `value null` |
| | `Result.failure<Int>(kind)` | `The text is not valid: expected a count` |
| | `Result.failure<Int>(object : BotToolsException(null) {})` | the empty text |
| `recoverFailure maps each success and each recovered kind to its value` (`recoverFailure { e: ValueFormatException -> e.expected.length }`) | `Result.success(3)` | `Result.success(3)` |
| | `Result.success(Int.MIN_VALUE)` | `Result.success(Int.MIN_VALUE)` |
| | `Result.failure<Int>(kind)` | `Result.success(7)` |
| | `Result.failure<Int>(LongerFormat("an hour of the day"))`, `LongerFormat` a private subclass of `ValueFormatException` in the file | `Result.success(18)` |

**Nonfunctional set** (task `./gradlew :bottools-core:nonfunctionalTest`).
`nonfunctional/bottools/failure/BotToolsExceptionNonFunctionalTest.kt`, class `BotToolsExceptionNonFunctionalTest`, one
case, `a stackless failure built deep in a call stack costs a small fraction of a traced exception`. It holds the claim
the base is stackless for: a failure built on every pass of a busy path does not pay for a stack trace.

- **Probes.** Two private classes differing only in the stack trace: `StacklessProbe : BotToolsException("probe")` and
  `TracedProbe : Exception("probe")`.
- **One measurement** builds a batch of 500 instances of one probe at the bottom of a recursion 128 frames deep,
  stores each in a preallocated array, and returns the elapsed `System.nanoTime()`. The recursion is a plain private
  function, not `tailrec`, so the frames are real: filling a stack trace costs in proportion to the depth, and building a
  stackless instance does not.
- **Rounds.** 20 warm-up rounds, whose figures are discarded, then 30 measured rounds. Each round measures both probes,
  the order alternating from one round to the next.
- **The statistic** is each probe's minimum over the measured rounds: load only ever adds time, so the minimum is the
  figure load touches least.
- **The assertion.** The traced minimum is at least 5 times the stackless minimum. The failure message gives both minima
  in nanoseconds and their ratio.
- **Two checks keep the comparison honest:** every stackless instance built has an empty `stackTrace`, and a traced
  instance has at least 128 frames.
- **The constants** (`DEPTH = 128`, `BATCH = 500`, `WARM_UP_ROUNDS = 20`, `MEASURED_ROUNDS = 30`, `MIN_RATIO = 5`) sit
  in the class's companion, each with a one-line comment, and the measuring is split into private functions so that the
  case stays within detekt's default size and nesting limits.

It cannot flake on a loaded machine, for these reasons:

- It compares two figures measured in the same rounds, never a time against a fixed limit, so a slower or busier
  machine slows both probes.
- The minimum over interleaved rounds leaves out a pause (garbage collection, compilation, a busy core) that falls on one
  batch.
- The bound sits far below the measured ratio. A scratch program doing the same measurement on JDK 21.0.9, on 32 cores,
  gave a ratio of about 160 at depth 128 on an idle machine, about 155 with 128 other JVMs running it at the same
  time, and 44 in interpreted mode (`-Xint`) under that load. A bound of 5 leaves a factor of about 9 below the worst
  of these.
- Every instance stays reachable, so escape analysis cannot remove the work measured, and the depth is fixed.

It takes well under a second, and it runs on every `check`.

### 14.6 The two loosened detekt rules

Stage r5.

**The gating cases.** `RootScriptsAgreementGatingTest.kt` (build-logic, gating set; task
`./gradlew -p build-logic gatingTest`):

- The private helper `styleRule(config, rule)` becomes `ruleOf(config, ruleSet, rule)`, which reads the block of any
  rule set. It takes the text after `"\n$ruleSet:\n"` in `"\n$config"`, because the configuration without its comment
  lines starts with `coroutines:` and has no line break before it; the rest is the body `styleRule` has. Its comment
  reads: "The lines under one rule of a rule set's block: those indented deeper than the rule's own line." The two
  existing callers pass `"style"`.
- Two cases:

  | Case | Asserts |
  |---|---|
  | `the detekt configuration exempts comment lines alone from the line limit` | `ruleOf(detektConfig, "style", "MaxLineLength")` equals `    excludeCommentStatements: true`, so the rule stays active at detekt's default limit and nothing else of it changes |
  | `the detekt configuration exempts test sources alone from the dispatcher rule` | `ruleOf(detektConfig, "coroutines", "InjectDispatcher")` equals `    excludes: ['**/src/test/**']`, so the rule stays active on main sources with detekt's default dispatcher names, and only test sources are left out |

- The class KDoc's last clause becomes: "and the detekt configuration switches the swallowed-cancellation rule on, holds
  the two source guards and loosens two default rules no further than comment lines and test sources, and the sample
  projects write it unchanged."

**The proof.** `build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektLoosenedRulesIntegrationTest.kt`
(integration set; new; task `./gradlew -p build-logic integrationTest --tests com.spartanlabs.testing.integration.bottools.buildlogic.DetektLoosenedRulesIntegrationTest`).

- **A class of its own.** The plain `detekt` task reports an over-long code line too, and the call-ban proof asserts that
  its plain `detekt` passes, so the seed cannot join that project. Each existing class proves one rule on one project,
  and one new project proves both loosened rules in one nested build.
- **Conventions,** as `DetektForbiddenMethodCallIntegrationTest` has them: `@TestInstance(PER_CLASS)`; private
  `workspace` and `appendedTo` helpers; the builds run in `@BeforeAll` through `NestedBuild.run`, and the workspaces close
  in `@AfterAll`; the regions `setup`, `cases` and `fixtures`; findings read from detekt's finding lines only, those
  starting `e: `, since its debug output names files and rules on other lines; seeds generated from a list, each
  declaration named after its file.
- **The project.** `SampleProject.kotlinLibrary("sample")`, whose `build.gradle.kts` is appended with the coroutines
  library and detekt's debug output, as `DetektSuspendFunSwallowedCancellationIntegrationTest`'s `COROUTINES_AND_DEBUG`
  appends them (the class holds its own copy of that constant); workspace label `dlr`. It is built with the
  repository's configuration, which the sample projects write unchanged.
- **Seeds.** The long text is generated (`"x".repeat(LIMIT)`, `LIMIT = 120`), so no line of the test file is over the
  limit itself. The seeds are `internal const val`s and `internal` functions, because `MayBeConstant` reports a top-level
  `val` holding a constant and `FunctionOnlyReturningConstant` a function returning one, and an `internal` declaration
  is in no dump.

  | File | Content |
  |---|---|
  | `src/main/kotlin/sample/DispatcherInMain.kt` | `internal suspend fun dispatcherInMain(): Int = withContext(Dispatchers.Default) { 1 }`, with its two imports |
  | `src/test/kotlin/sample/DispatcherInTest.kt` | the same declaration, as `dispatcherInTest` |
  | `src/main/kotlin/sample/LongCodeLine.kt` | `internal const val LONG_CODE_LINE: String = "<LIMIT x characters>"` |
  | `src/main/kotlin/sample/LongCommentLines.kt` | a `//` comment line holding `LIMIT` `x` characters above `internal const val COMMENTED: String = "short"`, and a KDoc whose table row holds `LIMIT` `x` characters above `internal const val DOCUMENTED: String = "short"` |

- **Builds.** `apiDump`, then `check --continue`, since `detekt` and `detektMain` both fail and each must run.
- **Cases:**

  | Case | Asserts |
  |---|---|
  | `every fixture compiles` | `:compileKotlin` (in `apiDump`) and `:compileTestKotlin` (in `check`) succeed |
  | `a dispatcher named in main sources is reported` | `:detektMain` FAILED, and a finding line holds `InjectDispatcher` and `DispatcherInMain.kt` |
  | `a dispatcher named in test sources is not reported` | `:detektTest` succeeds, and no finding line names `DispatcherInTest.kt` |
  | `an over-long code line is reported` | a finding line holds `MaxLineLength` and `LongCodeLine.kt` |
  | `over-long comment lines are not reported` | no finding line names `LongCommentLines.kt` |
  | `the seeded lines are longer than the limit` | the seeded code line and both seeded comment lines are each over 120 characters, so the two cases before it cannot pass on short lines |
  | `no detekt analysis meets compiler errors` | no output holds `compiler errors found during analysis`: an unresolved dispatcher would report nothing |

- **Class KDoc:** "Integration tests - TestKit checks that the two default rules `config/detekt/detekt.yml` loosens are loosened no
  further than it says: `InjectDispatcher` reports a dispatcher named in main sources and leaves one in test sources
  alone, and `MaxLineLength` reports an over-long code line and leaves over-long comment lines alone, a `//` line and a
  KDoc table row." It goes on to give the project, its builds and the compiler-errors check, as the other proofs' KDoc
  does.

### 14.7 Records

Stage r6.

- `final-implementation.md` records what r1 to r5 built, the runs of [§14.8](#148-what-to-run) and their results, and
  each departure from this section with its reasoning, as it records stages s1 to s9.
- [`consequences.md`](consequences.md) is amended with this plan: the ABI dump as built and the gaps it leaves (an inline
  body, and any change to `recoverFailure`, passes `apiCheck`); the two loosened rules among the configuration's changes;
  the gating cases, the proof and the three new sets among the tests; the wrap's effect on later units and on a
  cancelled caller; the outcome of each assumption of [§3](#3-assumptions); and the neighbouring documents that still
  describe the rethrow.
- [`research/README.md`](research/README.md) gains, in its verification results, the note that the dump claim of
  `implementation-opt-in-and-binary-surface.md` F5 did not hold in the build for the top-level functions of `ResultsKt`.

### 14.8 What to run

Only what exercises the remediation.

| Run | Why |
|---|---|
| `./gradlew :bottools-core:check` | the wrap and its component tests, the two cases of r2 and the three new sets (core's `test` runs every set), `apiCheck` against the dump, detekt on the new tests, and Dokka on the changed KDoc |
| `./gradlew :bottools-core:apiDump`, then `git diff --exit-code bottools-core/api/` | the dump is unchanged |
| `./gradlew :bottools-core:gatingTest :bottools-core:deterministicTest :bottools-core:nonfunctionalTest` | each set's task runs its own classes: `bottools-core/build/test-results/<task>/` holds a result file for each class of the set (four, two and one) |
| `./gradlew :bottools-data-sqlite:check` | the linkage case on both contexts, and the module's detekt |
| `./gradlew :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate` | the changed KDoc in the umbrella's javadoc jar and in the aggregated reference |
| `./gradlew -p build-logic gatingTest` | the two new gating cases and `ruleOf` under the existing ones |
| `./gradlew -p build-logic integrationTest --tests com.spartanlabs.testing.integration.bottools.buildlogic.DetektLoosenedRulesIntegrationTest` | the proof |

**Not run, and why.** build-logic's other nested-build classes: neither `config/detekt/detekt.yml` nor `SampleProject`
changes, and they share nothing else the remediation changes. The tests of `bottools-http`, `bottools-stats` and
`bottools-plugins`, and the detekt tasks of every module but the two touched: their sources and the configuration they
read are unchanged. `verifyUmbrellaSourcesJar`: the set of source files it checks is unchanged.

### 14.9 Risks

- **The wrap and a cancelled caller.** [§9](#9-risks-and-edge-cases), "A cancelled coroutine can fail instead of ending
  cancelled".
- **The nonfunctional bound rests on timings.** Its design keeps load out of the ratio ([§14.5](#145-the-gating-deterministic-and-nonfunctional-sets)).
  A failure prints both minima; a ratio near the bound means the probes or the JVM changed, and the bound is not moved to
  make one run pass.
- **The test-source exclusion rests on detekt's path form.** `**/src/test/**` is matched against `./` followed by the
  file's path from the root project directory: `./src/test/kotlin/sample/DispatcherInTest.kt` in the sample, and
  `./bottools-data-sqlite/src/test/...` in the repository. A detekt release that matches another form fails the proof's
  test-source case, and the repository's own `detektTest` on the linkage test with it.
- **`ruleOf` reads text, not YAML.** It relies on two-space indentation and one block per rule set. A reformatted file
  fails the gating cases rather than passing them.
- **Two branches.** Until the first branch is deleted, the remote holds both; a clone that fetched the first one
  switches to the new branch rather than merging the two.
