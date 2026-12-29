# Failure foundations: consequences

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#64](https://github.com/SpartanLaboratories/KotlinBottools/issues/64),
  *"Phase 2 · 1 — Failure base, Result helpers, suspendCatching and the inheritance marker"*, a sub-issue of
  [#4](https://github.com/SpartanLaboratories/KotlinBottools/issues/4).
- **What this document is:** what the change does to its surroundings and what it leaves behind:
  - the published artifacts;
  - the blast radius in this repository, on GitHub and in the documents;
  - adoption;
  - the sibling units and the neighbouring issues;
  - the known gaps;
  - the follow-ups.

  It is written with the plan and brought up to date once the change is built.
- **Related:**
  - [`plan.md`](plan.md): the change, file by file;
  - [`research/README.md`](research/README.md): the evidence for the two source guards;
  - the phase design, [`../architecture.md`](../architecture.md#131-the-units), unit `failure-foundations` (§13.1, row 1);
  - the phase's [`../consequences.md`](../consequences.md).

---

## 1. Published artifacts

None. Nothing is published and no version moves: the modules stay at `1.0.0-SNAPSHOT`.

- **`bottools-core`'s public API** gains, at the Stable Core tier:
  - `BotToolsException` and `ValueFormatException`, in `com.spartanlabs.bottools.failure`;
  - `foldFailure`, `flatMap`, `recoverFailure` and `suspendCatching`, in `com.spartanlabs.bottools.result`, on the JVM
    facade `ResultsKt`;
  - `ExperimentalForInheritanceBotToolsApi`, in `com.spartanlabs.bottools.annotation`.

  The ABI dump, `bottools-core/api/bottools-core.api`, records the two classes, the marker, and three functions of
  `ResultsKt`: `flatMap`, `foldFailure` and `suspendCatching`, each under its own name. `recoverFailure` has no line:
  the compiler marks an `inline` function with a reified type parameter synthetic, and the validator leaves synthetic
  members out. No line records an inline body. The marker stays out of `nonPublicMarkers`
  ([plan §6.10](plan.md#610-the-abi-dump-and-the-version)).
- **What the artifact asks of a consumer.** Nothing new at runtime: the functions need kotlinx-coroutines, which
  `bottools-core` already exposes as `api`. `kotlinx-coroutines-test` is a test dependency of two modules and reaches no
  published metadata.
- **A captured cancellation at the end of a chain.** `foldFailure` throws a captured `CancellationException` as the
  cause of an `IllegalStateException`, so a coroutine that folds one fails instead of ending as if it had been
  cancelled. A consumer maps a captured cancellation, an inner timeout's above all, to a failure kind of its own before
  the chain ends ([plan §14.3](plan.md#143-foldfailure-and-a-captured-cancellation)).
- **Names fixed for good.** The packages `failure` and `result`, the facade `ResultsKt` (from the file name `Results.kt`),
  the four functions' signatures, under which each function keeps its own name on the JVM, and the marker's name. The
  three helpers are public `inline` functions, so a caller compiled against them carries their bodies, which bind the
  library to `Result.fold` and `BotToolsException`, and, in `foldFailure`, to `CancellationException` and
  `IllegalStateException` ([plan §9](plan.md#9-risks-and-edge-cases)).

---

## 2. Blast radius

### 2.1 This repository

- **`bottools-core`:** four new main files; component tests under
  `com.spartanlabs.testing.component.bottools` in the packages `failure`, `result` and `annotation`; gating,
  deterministic and nonfunctional tests under `com.spartanlabs.testing.gating.bottools`, `.deterministic.bottools` and
  `.nonfunctional.bottools` ([plan §14.5](plan.md#145-the-gating-deterministic-and-nonfunctional-sets)); a test
  dependency on `kotlinx-coroutines-test`; the regenerated dump. The module's `test` task runs every set, so the
  nonfunctional test, which compares the construction cost of a stackless failure with a traced exception, runs on every
  `check`, in well under a second.
- **`bottools-data-sqlite`** gains its first test source, the cross-module guard, in its integration set, and the same test
  dependency. Its main code and its dump stay empty.
- **`gradle/libs.versions.toml`:** `[libraries]` gains `kotlinx-coroutines-test` on the `kotlinx-coroutines` version;
  `[versions]`, which a gating test pins, does not change.
- **`config/detekt/detekt.yml`** holds the two source guards beside the existing rule. They apply to every module that
  applies the library convention: `bottools-core`, `bottools-data-sqlite`, `bottools-http`, `bottools-stats`,
  `bottools-plugins` and the umbrella `bottools`. The call ban reads every source set the type-resolving tasks read in each
  of them; the import guard reads `bottools-core`'s source sets only. No source of these modules trips either today.
  detekt does not analyse `build-logic`, and the unbuilt `legacy/` is outside the build.
- **The same file loosens two default rules** for every one of those modules: `InjectDispatcher` leaves test sources
  alone, so a test may name the real dispatcher it runs on, and `MaxLineLength` leaves comment lines alone, so a KDoc
  table row may pass 120 characters. A dispatcher named in main sources and an over-long code line are still reported;
  a gating test pins each entry and a nested build proves both
  ([plan §14.6](plan.md#146-the-two-loosened-detekt-rules)).
- **`build-logic`'s tests.** `SampleProject` writes the repository's own configuration into every sample project, so every
  nested build that runs a detekt task runs the two guards as well (the classes in
  [plan §8.3](plan.md#83-what-to-run-r-1025)). Their samples call no banned function, and none of their modules is named
  `bottools-core`. `RootScriptsAgreementGatingTest` gains six tests, three nested-build classes are new (the two guards'
  proofs and the proof of the two loosened rules), and the swallowed-cancellation class gains the two fixtures of the
  shape `suspendCatching` ships.
- **Documentation:** `README.md`, `CHANGELOG.md` (`[Unreleased]`) and `CONTRIBUTING.md` (the markers, the module table, the
  coding rules), as [plan §6.9](plan.md#69-readme-and-changelog) sets out.

### 2.2 GitHub

- **CI.** The build job (`./gradlew build`) runs the new tests of every set, since `test` runs every set in a library
  module, and the two guards and the two loosened rules in every module's detekt tasks. The build-logic job runs the
  extended gating test and the four nested-build classes of the detekt configuration; each of the three new classes adds
  a nested build of some minutes to it.
- Nothing else on GitHub changes: no workflow, label, setting or release.

### 2.3 Documents and boards

- **The two architecture documents carry a dated note of 2026-12-13** on `foldFailure` and a captured cancellation,
  pointing to [plan §14.3](plan.md#143-foldfailure-and-a-captured-cancellation): the phase's
  [`architecture.md` §7.2](../architecture.md#72-failure-model-and-result-helpers), whose text says `foldFailure`
  narrows a failure to `BotToolsException` and rethrows any other, and that the helpers' bodies bind the library to
  `Result.fold` and `BotToolsException`; and the roadmap's
  [`architecture.md` §9](../../architecture.md#9-cross-cutting-principles), whose text says `foldFailure` narrows to the
  base and rethrows others. Each note says that `foldFailure` throws a captured `CancellationException` wrapped in an
  `IllegalStateException` and rethrows every other failure that is not a `BotToolsException`.
- **The research describes the plain rethrow and stays as written,** as the record of what was found: the phase's
  research summary ([`../research/README.md`](../research/README.md)) and its findings
  [`suspend-catching-and-result-helpers.md`](../research/suspend-catching-and-result-helpers.md) and
  [`result-helpers-on-the-toolchain.md`](../research/result-helpers-on-the-toolchain.md), and the roadmap's finding
  [`idiomatic-kotlin-api-shape.md`](../../research/idiomatic-kotlin-api-shape.md). None says what happens to a captured
  `CancellationException`.
- **The state boards** under `docs/dashboards/` are regenerated from the code when the work lands.
- **The work boards** of this issue and of the issues above it (#4, #1) record the change; they are generated.

---

## 3. Adoption

- **In scope, with this change** ([architecture §9.2](../architecture.md#92-adoption-verdicts)): the detekt convention's
  integration test gains the shape `suspendCatching` ships and its braces variant; the marker tests gain a third of their
  kind.
- **No change:**
  - the two linkage tests, `JdaKtxLinkageTest` in `bottools-core` and `SerializationLinkageTest` in `bottools-stats`.
    Neither catches an exception around a suspend call; the cross-module guard follows their package and set.
  - `build-logic`'s own `runCatching` and `mapCatching` calls, in its main sources and in its test support
    (`BuildLogicSource`, `JarClasses`, `ModuleMetadata`, `ModuleSource`, `ProjectWorkspace`), and in one integration
    test, `PublishedJvmVersionAttributeIntegrationTest`. `build-logic` depends on no coroutines library, its lambdas do
    not suspend, and detekt does not analyse it.
- **No built module** holds a call site that could adopt the new functions today: `bottools-core`'s main code holds only the
  markers, and the other feature modules have no main code.
- **Later adopters** are every later unit of the phase and every later phase ([§4](#4-sibling-units-and-neighbouring-issues)),
  and MagicBot once it builds against the library.

---

## 4. Sibling units and neighbouring issues

**The units of this phase** that this change meets ([architecture §13.1](../architecture.md#131-the-units)):

- **#65 `test-fixtures-packaging`** (either order). Both change `config/detekt/detekt.yml`. The file keeps one `style:`
  key: an entry #65 adds for a rule of the `style` rule set goes inside the block this change adds. Neither guard gets
  an `excludes`: #65's `**/testFixtures/**` goes only to the rules test code trips, and the gating tests fail on an
  `excludes` under either guard. Whichever of the two lands second makes `SampleProject.DETEKT_CONFIG` equal to the file
  again; the gating equality fails until it does ([plan §11](plan.md#11-interfaces-with-sibling-units)).

  > **Dated note, 2026-12-22.** Closed by `test-fixtures-packaging` (#65), which lands second: `SampleProject.DETEKT_CONFIG`
  > equals the file again, `MagicNumber` sits in this change's `style:` block, neither guard has an `excludes`, and the
  > gating equality passes
  > ([its as-built record, §1](../65-test-fixtures-packaging/final-implementation.md#1-what-was-built)).
- **#66 `ids-and-names`, #67 `text-codecs`, #72 `configuration`** build on `ValueFormatException(expected: String)` as
  [plan §6.1](plan.md#61-the-failure-base-and-parse-failure) fixes it: open, `expected` public, no cause, a blank `expected`
  refused. They pass a constant phrase, never the input.
- **#69 `storage-keyed-stores`** gates its ports with `@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)`,
  adds the class-bytes test of the gate, extends `BotToolsException` with `StorageException` through its protected
  constructor, and adds `kotlinx-coroutines-test` to core's test fixtures on this change's catalog entry.

  > **Dated note, 2026-12-23.** Closed by `storage-keyed-stores` (#69): its four stores carry the gate, a test reads it from
  > their class files, `StorageException` extends `BotToolsException`, and core's test fixtures declare
  > `kotlinx-coroutines-test` from this catalog entry
  > ([its as-built record, §1](../69-storage-keyed-stores/final-implementation.md#1-what-was-built)).
- **#68 `logging-events`, #70 `typed-settings`, #71 `storage-subscriptions-and-erasure`** are held by the two guards, and
  call the helpers and `suspendCatching` by the signatures of [plan §6.2](plan.md#62-the-result-helpers) and
  [§6.3](plan.md#63-suspendcatching) wherever they handle a `Result` or wrap a suspend call.
- **The dump.** Units that touch `bottools-core/api/bottools-core.api` land one after the other; this one lands first.
- **Every unit that ends a chain in `foldFailure`** maps a captured `CancellationException`, an inner timeout's above
  all, to a failure kind of its own first: `foldFailure` throws one wrapped in an `IllegalStateException`, which fails
  the calling coroutine ([plan §11](plan.md#11-interfaces-with-sibling-units)).

**Neighbouring issues:**

- **#8, the HTTP call surface:** `HttpFailure` extends `BotToolsException`, and its calls are wrapped with
  `suspendCatching`. A timeout around a call is captured as a `TimeoutCancellationException`, which #8 maps to a failure
  kind of its own before a chain ends in `foldFailure`.
- **#5 (the command model), #6 (the SQLite storage) and #7 (the bot runtime)** use the failure model and the helpers. #6's
  main code joins `bottools-data-sqlite`, which already holds the cross-module guard.

---

## 5. Known gaps

- **What the two guards cannot see:** a name written in full in code, a typealias declared elsewhere, `@Suppress` on either
  rule, and an unbound reference such as `Result<Int>::mapCatching`, which carries no cancellation risk
  ([plan §9](plan.md#9-risks-and-edge-cases)).
- **A star import,** `import java.time.*`, is failed by detekt's default `WildcardImport`, not by the import guard, at
  detekt 2.0.0-alpha.6.
- **The import guard rests on a folder name.** Renaming `bottools-core` or setting a detekt base path would switch it off;
  the gating test and the nested proof notice either.
- **The sample projects' copy of the configuration** is a literal, kept equal to the file by a gating test alone.
- **The accepted shape of `suspendCatching` is textual:** a reformat of the first statement of its `catch` fails
  `detektMain`.
- **KT-92303 is open with no fix version.** Its control is not built, as the library publishes no `suspend inline`
  function that returns `Result`.
- **The Dokka rendering** of `suspendCatching`'s contract table is checked by reading the generated page.
- **The ABI dump records no inline body, and no line for `recoverFailure`.** A change to the body of `foldFailure`,
  `flatMap` or `recoverFailure`, or any change to `recoverFailure`'s signature, passes `apiCheck`. The component tests,
  the cross-module guard and review hold them ([plan §6.10](plan.md#610-the-abi-dump-and-the-version)).
- **A coroutine being cancelled can fail instead of ending cancelled.** The wrap in `foldFailure` reads no coroutine
  state, so a coroutine that is being cancelled when it folds a captured `CancellationException` completes failed, the
  wrapper its final cause: after a `cancel()` from another thread that lands between `suspendCatching` and
  `foldFailure`, or when code other than `suspendCatching` captured the coroutine's own cancellation
  ([plan §9](plan.md#9-risks-and-edge-cases)).
- **The real-dispatcher half of the cross-module guard has no time bound.** Every case of `ResultHelpersLinkageTest`
  runs on `runBlocking(Dispatchers.Default)` as well as on `runTest`, and the first sets no timeout, so a defect that
  left a case waiting would hang the integration task instead of failing it. Each case is built to end on its own: a
  block that waits is released or cancelled by the test, and the three cases of a cancelled caller hand off through two
  `CompletableDeferred` signals that the test completes
  ([`final-implementation.md` §1](final-implementation.md#1-what-was-built)). On the test scheduler, the same cases run
  under `runTest`'s timeout.

**The plan's assumptions** ([plan §3](plan.md#3-assumptions)), as the build left them
([`final-implementation.md` §3](final-implementation.md#3-measurements)):

| Assumption | Outcome |
|---|---|
| The plain-name entries `kotlin.mapCatching` and `kotlin.recoverCatching` match the two functions | Held: the call-ban proof reports each in main and in test sources |
| detekt 2.0.0-alpha.6 resolves the Kotlin 2.5 standard library without analysis errors | Held: no nested build's output holds the compiler-errors line |
| `@Suppress("TooGenericExceptionCaught")` on `suspendCatching` passes the full `check` | Held: `:bottools-core:check` passes with it |
| `@Target()` is emitted as an empty `java.lang.annotation.Target` | Held: the marker's component test reads it |
| Stack-trace recovery leaves a stackless failure thrown across a suspension usable | Not exercised: no test throws a stackless failure across a suspension. It stays an assumption; were it false, failures would gain a recovered trace in debug mode only |
| A library built on one Kotlin version behaves when called from a module built on another | Not exercised: the library and its caller build on the same Kotlin version. The helpers' bodies, the wrap included, hold no suspension point, and the cross-module guard checks the call on the next Kotlin move |
| Test code needs no `try`/`catch` around a suspend call | Held: `detektTest` passes in both modules, and no test file of the change holds a `try`/`catch` |

**The phase design's assumptions** that concern this unit ([architecture §3](../architecture.md#3-assumptions)): three
are rows of the table above (the Kotlin version, stack-trace recovery and the `@Suppress` on `suspendCatching`), and the
other two stand as follows.

| Assumption | Outcome |
|---|---|
| KT-92303's trigger is limited to `suspend inline` functions that return `Result`, and the library publishes none | Held as far as the build reaches: the library publishes no `suspend inline` function, and the cross-module guard shows no second failing shape. Each of the three inline helpers and `suspendCatching` is called from a second module with lambdas that really suspend, on a real dispatcher and on the test scheduler |
| detekt 2.0.0-alpha.6 offers `ForbiddenImport` and `ForbiddenMethodCall` | Held: both guards are those detekt rules, in `config/detekt/detekt.yml`, and the nested-build proofs show each reporting its seeded violations and passing its controls |

---

## 6. Follow-ups

Each with its owner:

- **The class-bytes test of the gate** and the first gated ports: #69.

  > **Dated note, 2026-12-23.** Closed by `storage-keyed-stores` (#69): the four keyed stores are the first gated ports, and
  > `StoragePortsGateTest` reads the gate from their class files
  > ([its as-built record, §1](../69-storage-keyed-stores/final-implementation.md#1-what-was-built)).
- **`mapFailure`:** the first unit with a second call site ([architecture §4](../architecture.md#4-non-goals)).

  > **Dated note, 2026-12-24.** `typed-settings` (#70) has the first call site in `bottools-core`: its `read` passes a
  > codec's failure on as the cause of a `Corrupt` ([its plan, §4](../70-typed-settings/plan.md#no-mapfailure-helper)). The
  > helper waits for the second.

  > **Dated note, 2026-12-29.** `command-options` (#110) has the second: the reading of a `textOption` turns a parser's
  > failure into an `Unparseable`
  > ([its plan, §4](../../5-phase-3-command-model/110-command-options/plan.md#no-mapfailure-helper)). The helper is a change
  > of its own, left open in
  > [its consequences, §6](../../5-phase-3-command-model/110-command-options/consequences.md#6-follow-ups).
- **A `detektTestFixtures` seed for the two guards:** whichever change first applies `java-test-fixtures` to a sample
  project (#65) or to `bottools-core` (#69).

  > **Dated note, 2026-12-22.** Closed by `test-fixtures-packaging` (#65): a seed of each guard in a sample's
  > `src/testFixtures` fails `detektTestFixtures`, naming its rule
  > ([its as-built record, §2](../65-test-fixtures-packaging/final-implementation.md#2-acceptance)).
- **`kotlinx-coroutines-test` in core's test fixtures:** #69, on the catalog entry this change adds.

  > **Dated note, 2026-12-23.** Closed by `storage-keyed-stores` (#69): `bottools-core` declares it for its test fixtures
  > from that entry ([its as-built record, §1](../69-storage-keyed-stores/final-implementation.md#1-what-was-built)).
- **A detekt bump** re-runs the four nested-build classes of the detekt configuration: those of the swallowed-cancellation
  rule and the two guards, and the proof of the two loosened rules. At 2.0.0-alpha.7 the import guard matches star
  imports with their star and rules move between rule sets, so the keys of `config/detekt/detekt.yml` and of its copy are
  checked then. The detekt pin stays the build skeleton's follow-up
  ([its consequences, §6](../../3-phase-1-build-skeleton/consequences.md#6-follow-ups)).
- **A Kotlin version move** runs the cross-module guard; a helper that fails it becomes non-inline before `1.0.0`.
- **Deleting the first branch,** `feat/issue-64-failure-foundations`, which holds commits 1 to 4 as first committed:
  this issue's landing, once the work has landed from `feat/issue-64-failure-foundations-2`
  ([plan §10](plan.md#10-version-control)).
