# Failure foundations: as built

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#64](https://github.com/SpartanLaboratories/KotlinBottools/issues/64),
  *"Phase 2 · 1 — Failure base, Result helpers, suspendCatching and the inheritance marker"*, a sub-issue of
  [#4](https://github.com/SpartanLaboratories/KotlinBottools/issues/4).
- **Plan:** [`plan.md`](plan.md). **Parent design:** unit `failure-foundations` of
  [`../architecture.md`](../architecture.md) (§13.1, row 1).
- **Consequences:** [`consequences.md`](consequences.md) holds what the change leaves behind: the known gaps, the outcome
  of the plan's assumptions, and the follow-ups.
- **Research:** [`research/README.md`](research/README.md) for the two source guards, and the phase's
  [`../research/README.md`](../research/README.md) for the rest.
- **What this document is:** what the change built and what it measured on its branch, before the landing. The stage ids
  are those of the plan's two stage tables: s1 to s9 ([plan §5.4](plan.md#54-stages)) and, for the remediation, r1 to r7
  ([plan §14.1](plan.md#141-stages)).

---

## 1. What was built

Everything below is at version `1.0.0-SNAPSHOT`. Nothing is published, tagged or released.

- **s1, the failure base and the parse failure.** In `com.spartanlabs.bottools.failure`, in `bottools-core`:
  - `BotToolsException`, an abstract class with one protected constructor, `(message: String?, cause: Throwable? = null)`,
    which calls `Exception(message, cause, true, false)`: the instance is stackless and keeps suppression on. It declares no
    member and carries `@Suppress("AbstractClassCanBeConcreteClass")` ([§4.2](#42-bottoolsexception-suppresses-detekts-abstractclasscanbeconcreteclass)).
  - `ValueFormatException`, an open class with the public property `expected`. Its message is
    `The text is not valid: expected ` followed by `expected`; it has no cause; a blank `expected` throws
    `IllegalArgumentException` ([§4.1](#41-the-blank-checks-message-is-a-full-sentence)).
  - The component tests `BotToolsExceptionTest` and `ValueFormatExceptionTest`.
- **s2, the `Result` helpers and `suspendCatching`.**
  - `gradle/libs.versions.toml` gains `kotlinx-coroutines-test` on the `kotlinx-coroutines` version, and `bottools-core`
    declares it as `testImplementation`.
  - `com.spartanlabs.bottools.result`, in the file `Results.kt` (the JVM facade `ResultsKt`), holds the three public
    `inline` helpers `foldFailure`, `flatMap` and `recoverFailure`, with the bodies of
    [plan §6.2](plan.md#62-the-result-helpers), and the non-inline `suspendCatching`, with the body of
    [plan §6.3](plan.md#63-suspendcatching): the first statement of its `catch` is
    `if (e is CancellationException) currentCoroutineContext().ensureActive()`, and the function carries
    `@Suppress("TooGenericExceptionCaught")` under a comment that gives the reason
    ([§4.15](#415-the-note-that-the-ensureactive-line-must-not-be-reformatted-is-in-the-comment-above-suspendcatching)). Its
    KDoc holds the contract table, in the plan's order.
  - The component tests `FoldFailureTest`, `FlatMapTest`, `RecoverFailureTest` and `SuspendCatchingTest`; the last runs on
    `runTest` and holds no `try`/`catch`.
- **s3, the inheritance marker.** `ExperimentalForInheritanceBotToolsApi`, in `com.spartanlabs.bottools.annotation`:
  `@RequiresOptIn` at the error level, an empty `@Target()`, binary retention and `@MustBeDocumented`. It is not in
  `nonPublicMarkers`, and it gates no interface yet. Its component test, `ExperimentalForInheritanceBotToolsApiTest`, also
  gates a test-source interface with it and implements that interface under `@OptIn`.
- **The ABI dump** of `bottools-core`, regenerated with `apiDump` at the end of each of the three stages, gains:

  ```text
  public abstract interface annotation class com/spartanlabs/bottools/annotation/ExperimentalForInheritanceBotToolsApi : java/lang/annotation/Annotation {
  }

  public abstract class com/spartanlabs/bottools/failure/BotToolsException : java/lang/Exception {
  	protected fun <init> (Ljava/lang/String;Ljava/lang/Throwable;)V
  	public synthetic fun <init> (Ljava/lang/String;Ljava/lang/Throwable;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
  }

  public class com/spartanlabs/bottools/failure/ValueFormatException : com/spartanlabs/bottools/failure/BotToolsException {
  	public fun <init> (Ljava/lang/String;)V
  	public final fun getExpected ()Ljava/lang/String;
  }

  public final class com/spartanlabs/bottools/result/ResultsKt {
  	public static final fun flatMap (Ljava/lang/Object;Lkotlin/jvm/functions/Function1;)Ljava/lang/Object;
  	public static final fun foldFailure (Ljava/lang/Object;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;)Ljava/lang/Object;
  	public static final fun suspendCatching (Lkotlin/jvm/functions/Function1;Lkotlin/coroutines/Continuation;)Ljava/lang/Object;
  }
  ```

  The two entries it already held are unchanged, and `bottools-data-sqlite`'s dump stays empty. What differs from the
  plan's description of the dump is in [§4.13](#413-the-abi-dump-holds-three-functions-of-resultskt-under-their-own-names).
- **s4, the core checks.** `:bottools-core:check` passes with the new code ([§3.1](#31-the-verification-runs)).
- **s5, the cross-module guard.** `bottools-data-sqlite` declares `kotlinx-coroutines-test` as `testImplementation` and
  gains its first test source, the integration test `ResultHelpersLinkageTest`, in
  `com.spartanlabs.testing.integration.bottools.linkage`. Every case of
  [plan §6.6](plan.md#66-the-cross-module-guard) runs on `runBlocking(Dispatchers.Default)` and on `runTest`, and the file
  holds no `try`/`catch`. A failure kind declared in the file reaches the base's protected constructor from another
  module.
- **s6, the source guards.**
  - `config/detekt/detekt.yml` switches three rules on: `SuspendFunSwallowedCancellation`, as before;
    `ForbiddenMethodCall`, with `kotlin.mapCatching` and `kotlin.recoverCatching`, in every library module; and
    `ForbiddenImport`, with `java.time.Instant`, `java.time.Clock` and `java.time.Duration`, for the paths under
    `bottools-core` only. It also loosens two default rules
    ([§4.3](#43-maxlinelength-leaves-comment-lines-alone), [§4.4](#44-injectdispatcher-leaves-test-sources-alone)).
  - `SampleProject.DETEKT_CONFIG`, in the build-logic tests' support, is `internal` and holds the file as it stands, so
    every sample project is built with the repository's configuration.
  - The gating test `RootScriptsAgreementGatingTest` gains four tests: the configuration holds the call ban, it holds the
    import guard, the folder the import guard names exists and is a feature module, and the sample projects' copy equals
    the file.
- **s7, the nested-build proofs,** all in build-logic's integration set:
  - `DetektSuspendFunSwallowedCancellationIntegrationTest` gains the body `suspendCatching` ships with as an accepted
    fixture and the same body with braces around the `ensureActive()` call as a reported one, and derives its rule-off
    configuration from `SampleProject.DETEKT_CONFIG` by replacing the two lines of that one rule.
  - `DetektForbiddenMethodCallIntegrationTest` (new): a seeded `mapCatching` or `recoverCatching` fails `check` at
    `detektMain` and at `detektTest`; `map` and `recover` are not reported; the plain `detekt` task passes.
  - `DetektForbiddenImportIntegrationTest` (new): each banned import, one under an alias among them, fails every detekt
    task of a module named `bottools-core`, in main and in test sources; another `java.time` type is not reported; a star
    import is failed by `WildcardImport`; the same imports in a sibling module pass.
- **s8, the documents.** `README.md` says what `bottools-core` holds today; `CHANGELOG.md` has one entry under
  `[Unreleased]`, `Added`; `CONTRIBUTING.md` names the three markers, updates the `bottools-core` row of the module table
  and gains three items in its coding rules
  ([§4.14](#414-the-documents-name-the-two-default-rules-the-detekt-configuration-loosens)).
- **s9, the verification.** [§3](#3-measurements).

**The remediation** ([plan §14](plan.md#14-remediation)) changes what stages s1 to s9 built in three ways. It is built
as that section gives it, with no departure from it. No public signature changes, and `config/detekt/detekt.yml`,
`SampleProject`, the build scripts, `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` are as stage s8 left them.

- **r1, a captured cancellation in `foldFailure`.** In `Results.kt`:
  - The body of `foldFailure` is a `when` over the failure: a `BotToolsException` goes to `onFailure`; a
    `CancellationException` is thrown as the cause of a new `IllegalStateException`, whose message is "A captured
    CancellationException reached foldFailure as a failure; map it to a failure kind instead."; any other failure is
    rethrown, the same instance. The signature is unchanged.
  - The KDoc of `foldFailure` is that of [plan §14.3](plan.md#143-foldfailure-and-a-captured-cancellation), with a
    `@throws IllegalStateException` beside the `@throws Throwable`. The second paragraph of `recoverFailure`'s KDoc and
    the second limit of `suspendCatching`'s name the wrap; the contract table of `suspendCatching` is unchanged.
  - The component test `FoldFailureTest` gains two cases: a captured cancellation is thrown wrapped, with the same
    instance as its cause and the message above, and neither callback runs; and, on `runTest` under a `supervisorScope`,
    a timeout captured by `suspendCatching` fails the coroutine that folds it, which hands a `CoroutineExceptionHandler`
    an `IllegalStateException` that is not a `CancellationException` and whose cause is a `TimeoutCancellationException`.
  - The ABI dump is unchanged: `apiDump` rewrites nothing ([§3.5](#35-the-remediations-verification-runs)).
- **r2, a cancelled caller of `suspendCatching`.** The component test `SuspendCatchingTest` gains the two cases of
  [plan §14.4](plan.md#144-the-tests-of-the-wrap-and-of-a-cancelled-caller): a cancelled caller receives the value of a
  block that finishes, and is cancelled at its next `yield()`; and a cancelled caller whose block throws a
  `CancellationException` of its own ends with its own cancellation, not the block's. Every row of the contract table
  now has its component case.
- **r3, the wrap across modules.** The integration test `ResultHelpersLinkageTest`, in `bottools-data-sqlite`, gains one
  case in its `foldFailure` region, run on both contexts: a timeout captured by `suspendCatching` and folded with a
  lambda that suspends is thrown as an `IllegalStateException` that is not a `CancellationException`, its cause the
  `TimeoutCancellationException`, and the calling coroutine is still active.
- **r4, the gating, deterministic and nonfunctional tests of `bottools-core`,** each class in
  `com.spartanlabs.testing.<set>.bottools.<package>`, its name ending with its set:
  - the gating tests `BotToolsExceptionGatingTest`, `ValueFormatExceptionGatingTest`, `ResultsGatingTest` and
    `ExperimentalForInheritanceBotToolsApiGatingTest`, one smoke case for each unit;
  - the deterministic tests `ValueFormatExceptionDeterministicTest`, over the six phrases of
    [plan §14.5](plan.md#145-the-gating-deterministic-and-nonfunctional-sets), and `ResultsDeterministicTest`, one case
    for each helper over that section's rows;
  - the nonfunctional test `BotToolsExceptionNonFunctionalTest`, which builds batches of a stackless and of a traced
    probe under a recursion of 128 frames, alternating their order over the rounds, and asserts that the traced
    minimum is at least 5 times the stackless one. Its constants are the plan's: a depth of 128, a batch of 500, 20
    warm-up rounds and 30 measured ones.

  Each set's task runs its own classes ([§3.5](#35-the-remediations-verification-runs)).
- **r5, the pins of the two loosened rules,** in build-logic's tests:
  - In the gating test `RootScriptsAgreementGatingTest`, the helper `styleRule` is now `ruleOf`, which reads the block of
    any rule set, and two cases assert that the whole of `MaxLineLength`'s entry is `excludeCommentStatements: true` and
    the whole of `InjectDispatcher`'s is `excludes: ['**/src/test/**']`.
  - The integration test `DetektLoosenedRulesIntegrationTest` (new) builds one sample project with the repository's
    configuration: a dispatcher named in main sources fails `detektMain` under `InjectDispatcher` and the same
    declaration in test sources passes `detektTest`; a code line over 120 characters is reported under `MaxLineLength`,
    and a `//` line and a row of a KDoc table of that length are not.
- **r6, the records:** this document. [`consequences.md`](consequences.md) and
  [`research/README.md`](research/README.md) were brought up to date with the plan.
- **r7, the verification.** [§3.5](#35-the-remediations-verification-runs).

---

## 2. Acceptance

| Acceptance criterion ([plan §1](plan.md#1-requirements)) | Result |
|---|---|
| `:bottools-core:check` and `:bottools-data-sqlite:check` pass, `apiCheck` against the regenerated dump included | Met: both pass ([§3.1](#31-the-verification-runs)) |
| Each case of the contract table of `suspendCatching` is pinned by a component test, and the cancellation cases are pinned again across modules | Met: the component test `SuspendCatchingTest`, and the cancellation cases of the integration test `ResultHelpersLinkageTest`, each on a real dispatcher and on the test scheduler |
| A seeded `mapCatching` or `recoverCatching` fails `check` at `detektMain` and at `detektTest`; a seeded import of `java.time.Instant`, `Clock` or `Duration`, also aliased, fails `check` in a module named `bottools-core` and passes in a sibling; the braces variant of the `ensureActive` shape is reported and the shipped shape accepted; the nested builds run with the repository's `config/detekt/detekt.yml` | Met: the integration tests `DetektForbiddenMethodCallIntegrationTest`, `DetektForbiddenImportIntegrationTest` and `DetektSuspendFunSwallowedCancellationIntegrationTest`; every sample project is written from `SampleProject.DETEKT_CONFIG`, which the gating tests hold equal to the file |
| A gating test fails when the repository's detekt configuration and `SampleProject`'s copy differ, or when either guard is missing from the file | Met: the four new tests of the gating test `RootScriptsAgreementGatingTest` assert it, and pass on the files as they stand. Neither file was changed to watch one fail |
| `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` describe what `bottools-core` holds | Met: stage s8 ([§1](#1-what-was-built)) |
| A coroutine on `runTest` that runs `suspendCatching { withTimeout(10) { delay(1_000) } }.foldFailure(...)` fails with an `IllegalStateException` that is not a `CancellationException` and whose cause is the `TimeoutCancellationException`; the component set and, across modules, the integration set pin it | Met: the component test `FoldFailureTest`, and the integration test `ResultHelpersLinkageTest` on a real dispatcher and on the test scheduler |
| `:bottools-core:gatingTest`, `:bottools-core:deterministicTest` and `:bottools-core:nonfunctionalTest` each run their new classes and pass | Met: each task's results hold a file for each class of its set, and every test passed ([§3.5](#35-the-remediations-verification-runs)) |
| A gating test asserts the exact entries of `InjectDispatcher` and `MaxLineLength`, and a nested build shows a dispatcher named in main sources reported and one in test sources not, and an over-long code line reported and over-long comment lines not | Met: the two new cases of the gating test `RootScriptsAgreementGatingTest`, and the integration test `DetektLoosenedRulesIntegrationTest` |

---

## 3. Measurements

### 3.1 The verification runs

The commands of [plan §8.3](plan.md#83-what-to-run-r-1025), run on the branch with the whole change in the working tree.
Every one ends in `BUILD SUCCESSFUL`.

| Command | Result |
|---|---|
| `./gradlew :bottools-core:check` | passes: the tests, `apiCheck`, `detekt`, `detektMain`, `detektTest`, Dokka, `verifyJavaFloor`, `verifyNoLoggingBackend` and `verifyReleasableMetadata` |
| `./gradlew :bottools-data-sqlite:check` | passes: the cross-module test and the module's checks |
| `./gradlew detekt detektMain detektTest --continue` | passes in every library module; no finding of either guard, of `SuspendFunSwallowedCancellation`, `InjectDispatcher` or `MaxLineLength` |
| `./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate` | passes |
| `./gradlew -p build-logic gatingTest` | passes |
| `./gradlew -p build-logic integrationTest`, with `--tests` for the seven classes of plan §8.3 | passes: all seven classes |
| `./gradlew -p build-logic nonfunctionalTest --tests com.spartanlabs.testing.nonfunctional.bottools.buildlogic.ConfigurationCacheReuseNonFunctionalTest` | passes |

The two modules' `test` tasks were up to date in the first two runs, so they were run once more on their own with
`--rerun`: `./gradlew :bottools-core:test --rerun :bottools-data-sqlite:test --rerun` passes.

### 3.2 The tests that ran

Every test of every class below passed, and none was skipped.

| Set | Module | Classes |
|---|---|---|
| component | `bottools-core` | `BotToolsExceptionTest`, `ValueFormatExceptionTest`, `FoldFailureTest`, `FlatMapTest`, `RecoverFailureTest`, `SuspendCatchingTest`, `ExperimentalForInheritanceBotToolsApiTest`; and the two that were there before, `ExperimentalBotToolsApiTest` and `SupportedExtensionTest` |
| integration | `bottools-core` | `JdaKtxLinkageTest`, there before |
| integration | `bottools-data-sqlite` | `ResultHelpersLinkageTest` |
| gating | `build-logic` | `RootScriptsAgreementGatingTest`; and `BuildLogicPluginsGatingTest` and `WorkflowsAgreementGatingTest`, which the task also runs |
| integration | `build-logic` | `DetektSuspendFunSwallowedCancellationIntegrationTest`, `DetektForbiddenMethodCallIntegrationTest`, `DetektForbiddenImportIntegrationTest`, `KotlinLibraryConventionIntegrationTest`, `DokkaConventionIntegrationTest`, `JavaFloorCheckIntegrationTest`, `LoggingBackendCheckIntegrationTest` |
| nonfunctional | `build-logic` | `ConfigurationCacheReuseNonFunctionalTest` |

Not run, as plan §8.3 sets out: the tests of `bottools-http`, `bottools-stats` and `bottools-plugins`, and build-logic's
other integration classes, its end-to-end set and its component and deterministic sets.

### 3.3 The API reference

- The contract table of `suspendCatching` renders: its page, `com.spartanlabs.bottools.result/suspend-catching.html`,
  holds one table with a header row and the six rows of the contract, in `bottools-core`'s own reference and in the
  aggregated one.
- The packages `failure` and `result` have their pages in both, beside `annotation`.
- Dokka reports no undocumented declaration and no broken link: `dokkaGeneratePublicationHtml` is part of both `check`
  runs and of `verifyDocsAggregate`.

### 3.4 The compiled facade

`javap` on `com.spartanlabs.bottools.result.ResultsKt` lists `foldFailure`, `flatMap`, `recoverFailure` and
`suspendCatching`, each under its own name, and gives `recoverFailure` the flags `ACC_PUBLIC, ACC_STATIC, ACC_FINAL,
ACC_SYNTHETIC` ([§4.13](#413-the-abi-dump-holds-three-functions-of-resultskt-under-their-own-names)).

### 3.5 The remediation's verification runs

The commands of [plan §14.8](plan.md#148-what-to-run), run on the branch with stages r1 to r5 in the working tree. Every
one ends in `BUILD SUCCESSFUL`.

| Command | Result |
|---|---|
| `./gradlew :bottools-core:check` | passes: every test set of the module, `apiCheck`, `detekt`, `detektMain`, `detektTest` and Dokka |
| `./gradlew :bottools-core:apiDump`, then `git diff --exit-code bottools-core/api/` | the dump is unchanged: the diff is empty |
| `./gradlew :bottools-core:gatingTest :bottools-core:deterministicTest :bottools-core:nonfunctionalTest` | passes; `bottools-core/build/test-results/<task>/` holds a result file for each class of the task's set, and for no other class |
| `./gradlew :bottools-data-sqlite:check` | passes: the linkage test on both contexts, and the module's detekt |
| `./gradlew :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate` | passes |
| `./gradlew -p build-logic gatingTest` | passes |
| `./gradlew -p build-logic integrationTest --tests com.spartanlabs.testing.integration.bottools.buildlogic.DetektLoosenedRulesIntegrationTest` | passes |

- **Declared against run.** In each class the remediation adds or changes, the tests the result file reports are as many
  as the class declares, with none skipped: `FoldFailureTest`, `RecoverFailureTest`, `SuspendCatchingTest`,
  `ResultHelpersLinkageTest`, the
  seven new classes of `bottools-core`, `RootScriptsAgreementGatingTest` and `DetektLoosenedRulesIntegrationTest`.
- **The nonfunctional test's bound.** `:bottools-core:nonfunctionalTest`, run nine times in a row on one machine, passed
  each time, the case taking about 0.2 seconds. A passing run prints no figure: the two minima and their ratio are in
  the failure message alone.
- **The API reference.** In the module's reference and in the aggregated one, the pages of `foldFailure`,
  `recoverFailure` and `suspendCatching` link `IllegalStateException` to the standard library's page, and the last two
  link `foldFailure`'s page. Dokka reports no broken link.

### 3.6 The remediation's tests

Every test of every class below passed, and none was skipped.

| Set | Module | Classes |
|---|---|---|
| gating | `bottools-core` | `BotToolsExceptionGatingTest`, `ValueFormatExceptionGatingTest`, `ResultsGatingTest`, `ExperimentalForInheritanceBotToolsApiGatingTest` |
| component | `bottools-core` | `FoldFailureTest`, `RecoverFailureTest` and `SuspendCatchingTest`, with their new cases; and the module's other component tests, which `check` runs |
| deterministic | `bottools-core` | `ValueFormatExceptionDeterministicTest`, `ResultsDeterministicTest` |
| nonfunctional | `bottools-core` | `BotToolsExceptionNonFunctionalTest` |
| integration | `bottools-core` | `JdaKtxLinkageTest`, which `check` runs |
| integration | `bottools-data-sqlite` | `ResultHelpersLinkageTest`, with its new case |
| gating | `build-logic` | `RootScriptsAgreementGatingTest`, with its new cases; and `BuildLogicPluginsGatingTest` and `WorkflowsAgreementGatingTest`, which the task also runs |
| integration | `build-logic` | `DetektLoosenedRulesIntegrationTest` |

Not run, as plan §14.8 sets out: build-logic's other nested-build classes, the tests of `bottools-http`, `bottools-stats`
and `bottools-plugins`, the detekt tasks of the modules the remediation leaves untouched, and `verifyUmbrellaSourcesJar`.

---

## 4. Deviations from the plan

### 4.1 The blank check's message is a full sentence

- **Departs from:** [`plan.md` §6.1](plan.md#61-the-failure-base-and-parse-failure), whose code for `ValueFormatException`
  gives the `require` message `expected must not be blank`.
- **As built:** the message is `The expected value must not be blank`.
- **Reasoning:** the fuller wording was chosen during the build. Nothing reads the text: `ValueFormatExceptionTest`
  asserts the exception's type for each blank phrase, and the units that build on the class depend on the type alone
  ([plan §11](plan.md#11-interfaces-with-sibling-units)).
- **What that part of the plan was based on:** the failure model of
  [architecture §7.2](../architecture.md#72-failure-model-and-result-helpers), which sets that a precondition violation
  throws `IllegalArgumentException` and gives no text for it.

### 4.2 `BotToolsException` suppresses detekt's `AbstractClassCanBeConcreteClass`

- **Departs from:** [`plan.md` §6.1](plan.md#61-the-failure-base-and-parse-failure), whose code for `BotToolsException`
  carries no annotation.
- **As built:** the class carries `@Suppress("AbstractClassCanBeConcreteClass")`, under the one-line reason "Abstract with
  no abstract member by design: a bare instance has no meaning, only a kind does."
- **Reasoning:** detekt's default rule fires on an abstract class that declares no abstract member, and that is this
  class's design: it declares no member, and a feature release never adds an abstract one. Suppressing the rule on the
  class, with its reason beside it, was chosen during the build; the rule stays on for every other class.
- **What that part of the plan was based on:** the base as
  [architecture §7.2](../architecture.md#72-failure-model-and-result-helpers) gives it, and
  [`result-helpers-on-the-toolchain.md`](../research/result-helpers-on-the-toolchain.md) F6, which establishes what the
  four-argument constructor does.

### 4.3 `MaxLineLength` leaves comment lines alone

- **Departs from:** [`plan.md` §6.8, The configuration](plan.md#the-configuration), which gives the whole text of
  `config/detekt/detekt.yml` and whose `style:` block holds the two guards only.
- **As built:** the `style:` block also holds `MaxLineLength: excludeCommentStatements: true`. It applies wherever the
  file is read: every library module's detekt tasks, and every sample project.
- **Reasoning:** three rows of the contract table in `suspendCatching`'s KDoc
  ([plan §6.3](plan.md#63-suspendcatching)) pass 120 characters, and a row of a Markdown table cannot wrap. Exempting
  comment lines in the configuration was chosen during the build over suppressing the rule on the function and over
  turning the table into a list. Code lines keep the limit ([§4.6](#46-the-markers-opt-in-message-is-three-strings)).
- **What that part of the plan was based on:** the recommended configuration of
  [`research/detekt-forbidden-rules.md` §6](research/detekt-forbidden-rules.md#6-recommendation-for-this-repo), which covers
  the two guards; the table is that of
  [architecture §7.2](../architecture.md#72-failure-model-and-result-helpers), with the plan's sixth row.

### 4.4 `InjectDispatcher` leaves test sources alone

- **Departs from:** [`plan.md` §6.8, The configuration](plan.md#the-configuration), where the `coroutines:` block "stays
  contiguous and unchanged".
- **As built:** the `coroutines:` block gains `InjectDispatcher: excludes: ['**/src/test/**']` after the
  `SuspendFunSwallowedCancellation` entry. The lines of that entry are unchanged, and the gating test that matches them
  still passes.
- **Reasoning:** the cross-module test runs each case on `runBlocking(Dispatchers.Default)`, as
  [plan §6.6](plan.md#66-the-cross-module-guard) requires, and detekt's default `InjectDispatcher` reports a dispatcher
  named in code. Exempting test sources in the configuration was chosen during the build over suppressing the rule on the
  test's helper: a test may name the real dispatcher it runs on.
- **What that part of the plan was based on:** the cross-module probes of
  [`result-helpers-on-the-toolchain.md`](../research/result-helpers-on-the-toolchain.md) F1 and F4, which the test repeats
  on a real dispatcher and on the test scheduler.

### 4.5 The configuration's header names the two loosened rules, and the sample projects' copy follows the file

- **Departs from:** [`plan.md` §6.8, The configuration](plan.md#the-configuration), which gives a six-line header, and
  [The sample projects' copy](plan.md#the-sample-projects-copy), where `SampleProject.DETEKT_CONFIG` holds "the file above
  verbatim".
- **As built:** the header gains three lines: "Two default rules are loosened:", and one line for each of
  `InjectDispatcher` and `MaxLineLength` with its reason. `SampleProject.DETEKT_CONFIG` holds the file as it now stands,
  with those lines and the two entries of [§4.3](#43-maxlinelength-leaves-comment-lines-alone) and
  [§4.4](#44-injectdispatcher-leaves-test-sources-alone).
- **Reasoning:** the header says what the file overrides, so it names every override; and the copy is the file, which the
  gating test `the sample projects write the repository's detekt configuration` keeps true.
- **What that part of the plan was based on:** [plan §5.3](plan.md#53-how-the-guards-are-wired-and-proved): the copy is a
  literal that a gating equality keeps trustworthy.

### 4.6 The marker's opt-in message is three strings

- **Departs from:** [`plan.md` §6.4](plan.md#64-the-inheritance-marker), whose declaration writes the message as two
  concatenated strings.
- **As built:** `ExperimentalForInheritanceBotToolsApi`'s message is three concatenated strings. The text is the plan's,
  character for character.
- **Reasoning:** the plan's second string is 128 characters on one line, which `MaxLineLength` reports in code. The
  component test reads the message from the class file, where it is one constant.
- **What that part of the plan was based on:** the declaration in
  [`implementation-opt-in-and-binary-surface.md`](../research/implementation-opt-in-and-binary-surface.md) §6.

### 4.7 `BotToolsExceptionTest` builds its kinds as anonymous subclasses

- **Departs from:** [`plan.md` §8.1](plan.md#81-component-set-bottools-core), whose row for `BotToolsExceptionTest` reads
  "a subclass declared in the test".
- **As built:** the test builds its instances as anonymous subclasses, `object : BotToolsException("probe", cause) {}`, and
  declares no named subclass.
- **Reasoning:** chosen during the build. It lets one test build a kind that passes no cause,
  `object : BotToolsException("probe") {}`, and so check the default of the base's own constructor, with no second named
  class for that case. Every behaviour of the row is tested.
- **What that part of the plan was based on:** the base's shape in
  [architecture §7.2](../architecture.md#72-failure-model-and-result-helpers); no research finding bears on how the test
  builds its instances.

### 4.8 `RecoverFailureTest` has two tests more than the plan's row

- **Departs from:** [`plan.md` §8.1](plan.md#81-component-set-bottools-core), the row for `RecoverFailureTest`.
- **As built:** beside the row's behaviours, the test `the transform receives the same failure instance` asserts that
  `transform` is handed the failure the result holds, and the test `a captured cancellation passes through as a value`
  asserts that a captured `CancellationException` comes back as the same instance and is not thrown.
- **Reasoning:** the first pins for `recoverFailure` what the row for `FoldFailureTest` pins for `onFailure`: the
  callback receives the same instance, not a copy. The second pins the sentence of `recoverFailure`'s KDoc that sets it
  against the wrap in `foldFailure` ([plan §14.3](plan.md#143-foldfailure-and-a-captured-cancellation)).
- **What that part of the plan was based on:** the helper's body in [plan §6.2](plan.md#62-the-result-helpers).

### 4.9 The gating test of the import guard has no dot in its name

- **Departs from:** [`plan.md` §6.8, The gating tests](plan.md#the-gating-tests), which names the test
  `the detekt configuration holds the java.time import guard`.
- **As built:** the test is `the detekt configuration holds the java time import guard`.
- **Reasoning:** a dot is not allowed in a backticked function name on the JVM, so the plan's name does not compile.
- **What that part of the plan was based on:** nothing outside the plan; the name is the plan's own.

### 4.10 The two new proofs read detekt's finding lines only

- **Departs from:** [`plan.md` §6.8, The proofs](plan.md#the-proofs), whose assertions say "no line names
  `ForbiddenMethodCall`", "no line names `AllowedCalls.kt`" and "no line names `SiblingImports.kt`", and which ask for "a
  console line" or "a line" for each finding.
- **As built:** in `DetektForbiddenMethodCallIntegrationTest` and `DetektForbiddenImportIntegrationTest`, a private
  `findings()` helper keeps the output lines that start with `e: `, and every assertion about a finding, present or
  absent, reads those lines. The assertions on task outcomes and on the compiler-errors line read what they read in the
  plan.
- **Reasoning:** the plan turns detekt's debug output on in both projects. That output names every input file on the
  command line it prints, and names `ForbiddenMethodCall` in its notice that the rule "requires type resolution but it was
  run without it". Read against every line, "no line names" fails on a project that has no such finding.
- **What that part of the plan was based on:**
  [`research/detekt-forbidden-rules.md` §3.5](research/detekt-forbidden-rules.md#35-console-text-and-failure-question-5),
  which gives the finding line as `e: <absolute path>:<line>:<column> <message> [<rule id>]`, and the claims of
  [`research/README.md`](research/README.md#verification-results) on the plain task, where "only a debug-level line
  records" the dropped rule.

### 4.11 The seeded files of the two new proofs are generated from a list

- **Departs from:** [`plan.md` §6.8, The proofs](plan.md#the-proofs), whose two tables give each seeded file with its
  content, the functions named `mapped`, `recovered` and `instantOf` among them.
- **As built:** each class holds a list of its seeded files and builds each file's text with one function
  (`seedSource`, `coreSource`). Every seeded function is named after its file: `mapCatchingMain`, `recoverCatchingInTest`,
  `importsInstant`, and so on. The files, their paths, the call or import each holds and the two hand-written controls
  (`AllowedCalls.kt`, `SiblingImports.kt`) are the plan's.
- **Reasoning:** the seeded files differ only by their name and by the call or import they hold, and two functions of
  one name in one package do not compile, so each needs a name of its own; the file's name gives one.
- **What that part of the plan was based on:** the fixtures of
  [`research/detekt-forbidden-rules.md` §6](research/detekt-forbidden-rules.md#6-recommendation-for-this-repo).

### 4.12 `kotlinx.coroutines` imports have a group label of their own

- **Departs from:** [`plan.md` §6](plan.md#6-file-by-file-changes): "Imports in every new file are grouped under `//region`
  comments", with no group named for the coroutines library.
- **As built:** `Results.kt`, `SuspendCatchingTest` and `ResultHelpersLinkageTest` put their `kotlinx.coroutines` imports
  under the label `// 3.2.2 Coroutines`, inside the region `3. Utility / Catch-all`, after `// 3.2.1 Standard library`.
  `kotlinx.coroutines.test.runTest` sits with the test libraries, under `// 4.3 Testing`.
- **Reasoning:** the repository had no label for these imports: the one file that imported `kotlinx.coroutines` before,
  `JdaKtxLinkageTest`, holds its single such import in the region of the library it tests.
- **What that part of the plan was based on:** the repository's import grouping, which the plan cites and does not
  extend.

### 4.13 The ABI dump holds three functions of `ResultsKt`, under their own names

- **Departs from:** [`plan.md` §6.10](plan.md#610-the-abi-dump-and-the-version): the dump gains "the `ResultsKt` facade
  with the four functions under their mangled JVM names".
- **As built:** the generated dump holds `flatMap`, `foldFailure` and `suspendCatching` under those names, and no line for
  `recoverFailure` ([§1](#1-what-was-built)). The compiled facade holds all four functions under their own names; on
  `recoverFailure`, the one `inline` function with a reified type parameter, the compiler sets the synthetic flag
  ([§3.4](#34-the-compiled-facade)). The dump is `apiDump`'s output, and `apiCheck` passes against it.
- **Reasoning:** nothing was chosen: the dump is generated, and the plan's description of it did not hold. The four
  top-level functions, each of which takes or returns `kotlin.Result`, keep their names on the JVM, and the validator
  writes no line for `recoverFailure`.
- **What that part of the plan was based on:**
  [`implementation-opt-in-and-binary-surface.md`](../research/implementation-opt-in-and-binary-surface.md) F5, whose
  quoted dump lines are functions of a port interface, and from which
  [plan §2.2](plan.md#22-outside-world-facts-this-unit-rests-on) takes "a function that returns or takes `kotlin.Result`
  has a mangled JVM name in the dump".

### 4.14 The documents name the two default rules the detekt configuration loosens

- **Departs from:** [`plan.md` §6.9](plan.md#69-readme-and-changelog), whose `CHANGELOG.md` entry and `CONTRIBUTING.md`
  rules name the call ban and the import ban only, and whose "Coding rules" list gains two rules.
- **As built:** the `CHANGELOG.md` entry ends with a sentence on the two default rules the configuration loosens
  (`InjectDispatcher` for test sources, `MaxLineLength` for comment lines). The "Coding rules" list of `CONTRIBUTING.md`
  gains the plan's two rules, each with the detekt rule that enforces it, and a third item on what
  `config/detekt/detekt.yml` holds, which names the same two loosened rules and the copy `SampleProject` keeps.
- **Reasoning:** the configuration holds both loosened rules ([§4.3](#43-maxlinelength-leaves-comment-lines-alone),
  [§4.4](#44-injectdispatcher-leaves-test-sources-alone)), so a description of the file that named the two guards alone
  would be incomplete.
- **What that part of the plan was based on:** the configuration of
  [plan §6.8](plan.md#the-configuration) as first written.

### 4.15 The note that the `ensureActive` line must not be reformatted is in the comment above `suspendCatching`

- **Departs from:** [`plan.md` §9](plan.md#9-risks-and-edge-cases), "The accepted shape is textual": "KDoc and a comment
  above the line say it must not be reformatted"; and [`plan.md` §6.3](plan.md#63-suspendcatching), whose code gives the
  function a one-line reason above `@Suppress`.
- **As built:** the note is the second sentence of the line comment above the function, which now reads, over two lines:
  "Catching every Exception is this function's contract. The catch's first statement stays exactly as written: detekt's
  SuspendFunSwallowedCancellation rule compares its text." The accepted and the reported fixture of
  `DetektSuspendFunSwallowedCancellationIntegrationTest` hold the same two lines, so the accepted one is still the function
  as it ships and the braces are still the only difference between the two. The KDoc carries no such note, and no comment
  sits inside the `catch`.
- **Reasoning:** chosen during the build. The note is for whoever maintains the function, not for its callers, so it
  belongs in a comment and not in the KDoc; and nothing sits beside the statement the rule reads, so the `catch` stays
  the code of plan §6.3 to the character.
- **What that part of the plan was based on:**
  [architecture §7.2](../architecture.md#72-failure-model-and-result-helpers), "the exact form detekt's rule accepts", and
  [`result-helpers-on-the-toolchain.md`](../research/result-helpers-on-the-toolchain.md) F5.
