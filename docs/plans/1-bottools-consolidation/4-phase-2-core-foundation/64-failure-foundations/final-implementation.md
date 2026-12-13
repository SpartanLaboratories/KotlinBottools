# Failure foundations: as built

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#64](https://github.com/SpartanLaboratories/KotlinBottools/issues/64),
  *"Phase 2 · 1 — Failure base, Result helpers, suspendCatching and the inheritance marker"*, a sub-issue of
  [#4](https://github.com/SpartanLaboratories/KotlinBottools/issues/4).
- **Plan:** [`plan.md`](plan.md). **Parent design:** unit `failure-foundations` of
  [`../architecture.md`](../architecture.md) (§13.1, row 1).
- **Consequences:** [`consequences.md`](consequences.md) holds what the change leaves behind: the known gaps, the outcome
  of the assumptions, and the follow-ups.
- **Research:** [`research/README.md`](research/README.md) for the two source guards, and the phase's
  [`../research/README.md`](../research/README.md) for the rest.
- **What this document is:** what the change built and what it measured on its branch,
  `feat/issue-64-failure-foundations-2`, before the landing. Each part names the plan sections it is built to.

---

## 1. What was built

Everything below is at version `1.0.0-SNAPSHOT`. Nothing is published, tagged or released.

- **The failure base and the parse failure** ([plan §6.1](plan.md#61-the-failure-base-and-parse-failure)), in
  `com.spartanlabs.bottools.failure`, in `bottools-core`:
  - `BotToolsException`, an abstract class with one protected constructor, `(message: String?, cause: Throwable? = null)`,
    which calls `Exception(message, cause, true, false)`: the instance is stackless and keeps suppression on. It declares no
    member and carries `@Suppress("AbstractClassCanBeConcreteClass")` ([§4.2](#42-bottoolsexception-suppresses-detekts-abstractclasscanbeconcreteclass)).
    Its KDoc says that the message and the cause are fixed at construction and that the suppressed list grows
    ([§4.12](#412-the-kdoc-of-the-two-failure-classes-says-what-construction-fixes)).
  - `ValueFormatException`, an open class with the public property `expected`. Its message is
    `The text is not valid: expected ` followed by `expected`, as its KDoc states; it has no cause; a blank `expected`
    throws `IllegalArgumentException` ([§4.1](#41-the-blank-checks-message-is-a-full-sentence)).
- **The `Result` helpers and `suspendCatching`** ([plan §6.2](plan.md#62-the-result-helpers),
  [§6.3](plan.md#63-suspendcatching) and [§14.3](plan.md#143-foldfailure-and-a-captured-cancellation)), in
  `com.spartanlabs.bottools.result`, in the file `Results.kt` (the JVM facade `ResultsKt`):
  - the three public `inline` helpers `foldFailure`, `flatMap` and `recoverFailure`, with the bodies of plan §6.2. The body
    of `foldFailure` is a `when` over the failure: a `BotToolsException` goes to `onFailure`; a `CancellationException` is
    thrown as the cause of a new `IllegalStateException`, whose message is "A captured CancellationException reached
    foldFailure as a failure; map it to a failure kind instead."; any other failure is rethrown, the same instance;
  - the non-inline `suspendCatching`, with the body of plan §6.3: the first statement of its `catch` is
    `if (e is CancellationException) currentCoroutineContext().ensureActive()`, and the function carries
    `@Suppress("TooGenericExceptionCaught")` under a two-line comment that gives the reason and says that the statement
    stays as written ([§4.15](#415-the-note-that-the-ensureactive-line-must-not-be-reformatted-is-in-the-comment-above-suspendcatching));
  - their KDoc: that of `foldFailure` is the text plan §14.3 gives in full; that of `recoverFailure` sets it against
    `foldFailure` ([§4.13](#413-recoverfailures-kdoc-says-what-stays-the-same-and-what-foldfailure-throws)); that of
    `suspendCatching` holds the contract table, six rows in the plan's order
    ([§4.16](#416-the-second-row-of-suspendcatchings-contract-leaves-a-cancellationexception-to-the-rows-below-it)), and its
    second limit is the text of plan §14.3, which names the wrap.
- **The inheritance marker** ([plan §6.4](plan.md#64-the-inheritance-marker)). `ExperimentalForInheritanceBotToolsApi`, in
  `com.spartanlabs.bottools.annotation`: `@RequiresOptIn` at the error level, an empty `@Target()`, binary retention and
  `@MustBeDocumented`, its message written as three strings ([§4.6](#46-the-markers-opt-in-message-is-three-strings)). It
  is not in `nonPublicMarkers`, and no interface of the library carries it.
- **The coroutines test library** ([plan §6.5](plan.md#65-the-coroutines-test-library)). `gradle/libs.versions.toml` gains
  `kotlinx-coroutines-test` on the `kotlinx-coroutines` version, and `bottools-core` and `bottools-data-sqlite` declare it
  as `testImplementation`.
- **The tests of `bottools-core`** ([plan §8.1](plan.md#81-component-set-bottools-core),
  [§14.4](plan.md#144-the-tests-of-the-wrap-and-of-a-cancelled-caller) and
  [§14.5](plan.md#145-the-gating-deterministic-and-nonfunctional-sets)), each class in
  `com.spartanlabs.testing.<set>.bottools.<package>`. The name of each gating, deterministic and nonfunctional class ends
  with its set, and the gating, deterministic and nonfunctional tasks each run their own classes
  ([§3.1](#31-the-verification-runs)).
  - Component: `BotToolsExceptionTest`, which builds its kinds as anonymous subclasses
    ([§4.7](#47-bottoolsexceptiontest-builds-its-kinds-as-anonymous-subclasses)); `ValueFormatExceptionTest`;
    `FoldFailureTest`; `FlatMapTest`; `RecoverFailureTest`, with two tests beyond the plan's row
    ([§4.8](#48-recoverfailuretest-has-two-tests-more-than-the-plans-row)); `SuspendCatchingTest`; and
    `ExperimentalForInheritanceBotToolsApiTest`, which also gates a test-source interface with the marker and implements
    that interface under `@OptIn`.
    - `FoldFailureTest` holds the two cases of the wrap: a captured cancellation is thrown wrapped, with the same instance
      as its cause and the message above, and neither callback runs; and, on `runTest` under a `supervisorScope`, a
      timeout captured by `suspendCatching` fails the coroutine that folds it, which hands a `CoroutineExceptionHandler`
      an `IllegalStateException` that is not a `CancellationException` and whose cause is a
      `TimeoutCancellationException` ([§4.18](#418-foldfailuretests-timeout-case-says-where-it-reads-the-failure)).
    - `SuspendCatchingTest` runs on `runTest`, holds no `try`/`catch`, and has a case for every row of the contract
      table, among them the two cases of a cancelled caller, in which the block cancels its own caller.
  - Gating: `BotToolsExceptionGatingTest`, `ValueFormatExceptionGatingTest`, `ResultsGatingTest` and
    `ExperimentalForInheritanceBotToolsApiGatingTest`, one smoke case for each unit.
  - Deterministic: `ValueFormatExceptionDeterministicTest`, over the six phrases of plan §14.5, and
    `ResultsDeterministicTest`, one case for each helper over that section's rows.
  - Nonfunctional: `BotToolsExceptionNonFunctionalTest`, which builds batches of a stackless and of a traced probe under a
    recursion of 128 frames, alternating their order over the rounds, and asserts that the traced minimum is at least 5
    times the stackless one. Its constants are the plan's: a depth of 128, a batch of 500, 20 warm-up rounds and 30
    measured ones.
- **Imports**, in every new file, are grouped under `//region` comments as R-137 (Commenting) sets out
  ([plan §6](plan.md#6-file-by-file-changes)). The `kotlinx.coroutines` imports of `Results.kt`, `FoldFailureTest`,
  `SuspendCatchingTest` and `ResultHelpersLinkageTest` sit under its group `// 3.2.2 Kotlinx extensions`, and
  `kotlinx.coroutines.test.runTest` sits with the test libraries, under `// 4.3 Testing`.
- **The ABI dump** of `bottools-core` ([plan §6.10](plan.md#610-the-abi-dump-and-the-version)), regenerated with `apiDump`,
  gains:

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

  The two entries it already held are unchanged, and `bottools-data-sqlite`'s dump stays empty. The three entries of
  `ResultsKt` carry the functions' own names, and `recoverFailure`, the one `inline` function with a reified type
  parameter, has none; the compiled facade holds all four under their own names and marks `recoverFailure` synthetic
  ([§3.4](#34-the-compiled-facade)). `apiCheck` passes against the dump.
- **The cross-module guard** ([plan §6.6](plan.md#66-the-cross-module-guard) and
  [§14.4](plan.md#144-the-tests-of-the-wrap-and-of-a-cancelled-caller)). `bottools-data-sqlite` gains its first test
  source, the integration test `ResultHelpersLinkageTest`, in `com.spartanlabs.testing.integration.bottools.linkage`.
  Every case of plan §6.6 runs on `runBlocking(Dispatchers.Default)` and on `runTest`, and the file holds no `try`/`catch`.
  A failure kind declared in the file reaches the base's protected constructor from another module.
  - Its `foldFailure` region holds the case of plan §14.4: a timeout captured by `suspendCatching` and folded with a
    lambda that suspends is thrown as an `IllegalStateException` that is not a `CancellationException`, its cause the
    `TimeoutCancellationException`, and the calling coroutine stays active.
  - In its three cases of a cancelled caller, the block is held in `NonCancellable` between two `CompletableDeferred`
    signals: it completes the first once it is held, then waits on the second. The test cancels the caller once the first
    is complete and only then completes the second, so the cancellation arrives while the block is held, on either
    context, with no fixed delay.
- **The source guards** ([plan §6.8](plan.md#68-the-two-source-guards) and
  [§14.6](plan.md#146-the-two-loosened-detekt-rules)):
  - `config/detekt/detekt.yml` holds three rules switched on: `SuspendFunSwallowedCancellation`, already on before this
    change; `ForbiddenMethodCall`, with `kotlin.mapCatching` and `kotlin.recoverCatching`, in every library module; and
    `ForbiddenImport`, with `java.time.Instant`, `java.time.Clock` and `java.time.Duration`, for the paths under
    `bottools-core` only. It also loosens two default rules ([§4.3](#43-maxlinelength-leaves-comment-lines-alone),
    [§4.4](#44-injectdispatcher-leaves-test-sources-alone)), and its header names them
    ([§4.5](#45-the-configurations-header-names-the-two-loosened-rules-and-the-sample-projects-copy-follows-the-file)).
  - `SampleProject.DETEKT_CONFIG`, in the build-logic tests' support, is `internal` and holds the file as it stands, and
    `SampleProject` writes it into every sample project it builds. The two controls of
    `DetektSuspendFunSwallowedCancellationIntegrationTest` that test the file itself replace it: one with no
    configuration file, and one with the file with that rule switched off.
  - The gating test `RootScriptsAgreementGatingTest` gains six tests: the configuration holds the call ban; it holds the
    import guard; the folder the import guard names exists and is a feature module; the sample projects' copy equals the
    file; the whole of `MaxLineLength`'s entry is `excludeCommentStatements: true`; and the whole of
    `InjectDispatcher`'s is `excludes: ['**/src/test/**']`. A helper, `ruleOf`, reads the block of any rule set.
- **The nested-build proofs** ([plan §6.8, The proofs](plan.md#the-proofs) and
  [§14.6](plan.md#146-the-two-loosened-detekt-rules)), all in build-logic's integration set:
  - `DetektSuspendFunSwallowedCancellationIntegrationTest` gains the body `suspendCatching` ships with as an accepted
    fixture and the same body with braces around the `ensureActive()` call as a reported one, and derives its rule-off
    configuration from `SampleProject.DETEKT_CONFIG` by replacing the two lines of that one rule.
  - `DetektForbiddenMethodCallIntegrationTest` (new): a seeded `mapCatching` or `recoverCatching` fails `check` at
    `detektMain` and at `detektTest`; `map` and `recover` are not reported; the plain `detekt` task passes.
  - `DetektForbiddenImportIntegrationTest` (new): each banned import, one under an alias among them, fails every detekt
    task of a module named `bottools-core`, in main and in test sources; another `java.time` type is not reported; a star
    import is failed by `WildcardImport`; the same imports in a sibling module pass.
  - `DetektLoosenedRulesIntegrationTest` (new) builds one sample project with the repository's configuration: a
    dispatcher named in main sources fails `detektMain` under `InjectDispatcher` and the same declaration in test sources
    passes `detektTest`; a code line over 120 characters is reported under `MaxLineLength`, and a `//` line and a row of a
    KDoc table of that length are not.
- **The documents** ([plan §6.9](plan.md#69-readme-and-changelog)). `README.md` says what `bottools-core` holds;
  `CHANGELOG.md` has one entry under `[Unreleased]`, `Added`; `CONTRIBUTING.md` names the three markers, updates the
  `bottools-core` row of the module table and gains three items in its coding rules
  ([§4.14](#414-the-documents-name-the-two-default-rules-the-detekt-configuration-loosens)).
- **The branch** ([plan §10](plan.md#10-version-control)). `feat/issue-64-failure-foundations-2`, cut from `main`, holds the
  plan's commits 1 to 10 and, after them, commits the plan does not list
  ([§4.17](#417-the-branch-holds-commits-after-the-plans-ten)).
- **The verification** ([plan §8.3](plan.md#83-what-to-run-r-1025) and [§14.8](plan.md#148-what-to-run)):
  [§3](#3-measurements).

---

## 2. Acceptance

| Acceptance criterion ([plan §1](plan.md#1-requirements)) | Result |
|---|---|
| `:bottools-core:check` and `:bottools-data-sqlite:check` pass, `apiCheck` against the regenerated dump included | Met: both pass ([§3.1](#31-the-verification-runs)) |
| Each case of the contract table of `suspendCatching` is pinned by a component test, and the cancellation cases are pinned again across modules | Met: the component test `SuspendCatchingTest`, and the cancellation cases of the integration test `ResultHelpersLinkageTest`, each on a real dispatcher and on the test scheduler |
| A seeded `mapCatching` or `recoverCatching` fails `check` at `detektMain` and at `detektTest`; a seeded import of `java.time.Instant`, `Clock` or `Duration`, also aliased, fails `check` in a module named `bottools-core` and passes in a sibling; the braces variant of the `ensureActive` shape is reported and the shipped shape accepted; the nested builds run with the repository's `config/detekt/detekt.yml` | Met: the integration tests `DetektForbiddenMethodCallIntegrationTest`, `DetektForbiddenImportIntegrationTest` and `DetektSuspendFunSwallowedCancellationIntegrationTest`; the sample projects of these proofs are written with `SampleProject.DETEKT_CONFIG`, which the gating tests hold equal to the file |
| A gating test fails when the repository's detekt configuration and `SampleProject`'s copy differ, or when either guard is missing from the file | Met: four tests of the gating test `RootScriptsAgreementGatingTest` assert it (the call ban, the import guard, its folder and the copy), and pass on the files as they stand. Neither file was changed to see one fail |
| `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` describe what `bottools-core` holds | Met: the documents of [§1](#1-what-was-built) |
| A coroutine on `runTest` that runs `suspendCatching { withTimeout(10) { delay(1_000) } }.foldFailure(...)` fails with an `IllegalStateException` that is not a `CancellationException` and whose cause is the `TimeoutCancellationException`; the component set and, across modules, the integration set pin it | Met: the component test `FoldFailureTest`, and the integration test `ResultHelpersLinkageTest` on a real dispatcher and on the test scheduler |
| `:bottools-core:gatingTest`, `:bottools-core:deterministicTest` and `:bottools-core:nonfunctionalTest` each run their new classes and pass | Met: each task's results hold a file for each class of its set, and for no other class, and every test passed ([§3.1](#31-the-verification-runs)) |
| A gating test asserts the exact entries of `InjectDispatcher` and `MaxLineLength`, and a nested build shows a dispatcher named in main sources reported and one in test sources not, and an over-long code line reported and over-long comment lines not | Met: two tests of the gating test `RootScriptsAgreementGatingTest`, and the integration test `DetektLoosenedRulesIntegrationTest` |

---

## 3. Measurements

### 3.1 The verification runs

The commands of [plan §8.3](plan.md#83-what-to-run-r-1025) and [§14.8](plan.md#148-what-to-run), run on the branch with
the whole change in the working tree. Every one ends in `BUILD SUCCESSFUL`.

| Command | Result |
|---|---|
| `./gradlew :bottools-core:check` | passes: every test set of the module; `apiCheck`, which passes only when the dump is the one `apiDump` generates; `detekt`, `detektMain` and `detektTest`; Dokka; `verifyJavaFloor`, `verifyNoLoggingBackend` and `verifyReleasableMetadata` |
| `./gradlew :bottools-core:apiDump`, then `git diff --exit-code bottools-core/api/` | the dump is unchanged: the diff is empty |
| `./gradlew :bottools-core:gatingTest :bottools-core:deterministicTest :bottools-core:nonfunctionalTest` | passes; `bottools-core/build/test-results/<task>/` holds a result file for each class of the task's set (four, two and one), and for no other class |
| `./gradlew :bottools-data-sqlite:check` | passes: the cross-module test on both contexts, and the module's checks |
| `./gradlew detekt detektMain detektTest --continue` | passes; no finding of either guard, of `SuspendFunSwallowedCancellation`, of `InjectDispatcher` or of `MaxLineLength`. Detekt reads the main and test sources of `bottools-core` and the test sources of `bottools-data-sqlite` and `bottools-stats`; the other modules hold no source |
| `./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate` | passes |
| `./gradlew -p build-logic gatingTest` | passes |
| `./gradlew -p build-logic integrationTest`, with `--tests` for the eight classes of plan §8.3 and §14.8 | passes: all eight classes |
| `./gradlew -p build-logic nonfunctionalTest --tests com.spartanlabs.testing.nonfunctional.bottools.buildlogic.ConfigurationCacheReuseNonFunctionalTest` | passes |

A task that Gradle reports up to date last ran, and passed, on the same inputs. The tests were also run with `--rerun`,
so that no test result is an up-to-date one: `./gradlew :bottools-core:test --rerun :bottools-data-sqlite:test --rerun`
and `./gradlew -p build-logic gatingTest --rerun` pass. The `apiDump` run, which writes the dump file, was made on the
tree before its last KDoc and comment edits, which do not reach the dump; on the final tree, `apiCheck` passing shows the
same.

### 3.2 The tests that ran

Every test of every class below passed, and none was skipped. For each class the change adds or changes, the number of
tests its result file reports is given, and it equals the number the class declares.

| Set | Module | Classes |
|---|---|---|
| gating | `bottools-core` | `BotToolsExceptionGatingTest` (1), `ValueFormatExceptionGatingTest` (1), `ResultsGatingTest` (1), `ExperimentalForInheritanceBotToolsApiGatingTest` (1) |
| component | `bottools-core` | `BotToolsExceptionTest` (9), `ValueFormatExceptionTest` (11), `FoldFailureTest` (8), `FlatMapTest` (6), `RecoverFailureTest` (9), `SuspendCatchingTest` (13), `ExperimentalForInheritanceBotToolsApiTest` (8); and the two that were there before, `ExperimentalBotToolsApiTest` and `SupportedExtensionTest` |
| deterministic | `bottools-core` | `ValueFormatExceptionDeterministicTest` (1), `ResultsDeterministicTest` (3) |
| nonfunctional | `bottools-core` | `BotToolsExceptionNonFunctionalTest` (1) |
| integration | `bottools-core` | `JdaKtxLinkageTest`, there before |
| integration | `bottools-data-sqlite` | `ResultHelpersLinkageTest` (29) |
| gating | `build-logic` | `RootScriptsAgreementGatingTest` (14); and `BuildLogicPluginsGatingTest` and `WorkflowsAgreementGatingTest`, which the task also runs |
| integration | `build-logic` | `DetektSuspendFunSwallowedCancellationIntegrationTest` (10), `DetektForbiddenMethodCallIntegrationTest` (7), `DetektForbiddenImportIntegrationTest` (7), `DetektLoosenedRulesIntegrationTest` (7); and `KotlinLibraryConventionIntegrationTest`, `DokkaConventionIntegrationTest`, `JavaFloorCheckIntegrationTest` and `LoggingBackendCheckIntegrationTest` |
| nonfunctional | `build-logic` | `ConfigurationCacheReuseNonFunctionalTest` |

Not run, as plan §8.3 sets out: the tests of `bottools-http`, `bottools-stats` and `bottools-plugins`, and build-logic's
other integration classes, its end-to-end set and its component and deterministic sets.

### 3.3 The API reference

In `bottools-core`'s own reference and in the aggregated one:

- The contract table of `suspendCatching` renders: its page, `com.spartanlabs.bottools.result/suspend-catching.html`,
  holds one table with a header row and the six rows of the contract.
- The packages `failure` and `result` have their pages, beside `annotation`.
- The pages of `foldFailure`, `recoverFailure` and `suspendCatching` link `IllegalStateException` to the standard
  library's page, and the last two link `foldFailure`'s page.
- Dokka reports no undocumented declaration and no broken link: `dokkaGeneratePublicationHtml` is part of both `check`
  runs and of `verifyDocsAggregate`.

### 3.4 The compiled facade

`javap` on `com.spartanlabs.bottools.result.ResultsKt` lists `foldFailure`, `flatMap`, `recoverFailure` and
`suspendCatching`, each under its own name, and gives `recoverFailure` the flags `ACC_PUBLIC, ACC_STATIC, ACC_FINAL,
ACC_SYNTHETIC`. The dump the validator generates has no line for it ([§1](#1-what-was-built)).

### 3.5 The nonfunctional bound

`:bottools-core:nonfunctionalTest`, run nine times in a row on one machine, passed each time, the case taking about 0.2
seconds. A passing run prints no figure: the two minima and their ratio are in the failure message alone.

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
  file is read: every library module's detekt tasks, and the sample projects.
- **Reasoning:** four rows of the contract table in `suspendCatching`'s KDoc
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
  passes.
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
  `InjectDispatcher` and `MaxLineLength` with its reason. `SampleProject.DETEKT_CONFIG` holds the file as it stands, with
  those lines and the two entries of [§4.3](#43-maxlinelength-leaves-comment-lines-alone) and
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

### 4.12 The KDoc of the two failure classes says what construction fixes

- **Departs from:** [`plan.md` §6.1](plan.md#61-the-failure-base-and-parse-failure), whose two **KDoc** items say that
  `BotToolsException`'s KDoc states "an instance is immutable once built (the suppressed list is the JDK's own and is safe
  to read from any thread)", and that `ValueFormatException`'s states "there is no cause by design and a subclass that
  adds one takes it from its own parser, never from a parse of secret text".
- **As built:**
  - `BotToolsException`'s KDoc reads "The message and the cause are fixed at construction. The suppressed list grows as
    failures are attached; it is the JDK's own and is safe to read from any thread." Its `@param message` adds that the
    message is `null` when the failure has none.
  - `ValueFormatException`'s KDoc reads "There is no cause, by design: a parser's own exception quotes the input in its
    message." and says nothing of a cause a subclass adds. It states the message's form:
    `The message is "The text is not valid: expected " followed by [expected], and nothing else.`
- **Reasoning:**
  - An instance of the base is not immutable. Suppression is on, so its suppressed list grows after it is built: a
    `use {}` block attaches its close failures to it, and `BotToolsExceptionTest` asserts that `addSuppressed` is
    recorded. What construction fixes is the message and the cause: `Throwable` has no setter for its message, and after
    the four-argument constructor `initCause` refuses a cause with an `IllegalStateException`. The constructor takes a
    nullable message.
  - A subclass of `ValueFormatException` has no cause to pass: the class's one constructor passes none to the base, and
    the base fixes the cause at construction. The KDoc keeps the reason there is none, and states instead the message's
    form, which plan §6.1 fixes and on which the units that build on the class rely
    ([plan §11](plan.md#11-interfaces-with-sibling-units)).
- **What that part of the plan was based on:**
  [`suspend-catching-and-result-helpers.md`](../research/suspend-catching-and-result-helpers.md) F9, on what the
  four-argument constructor does, and [§6.5](../research/suspend-catching-and-result-helpers.md#65-the-failure-base), on
  why the base keeps suppression on: close failures attach. The rule that no message or cause carries the input is
  [architecture §7.2](../architecture.md#72-failure-model-and-result-helpers)'s.

### 4.13 `recoverFailure`'s KDoc says what stays the same and what `foldFailure` throws

- **Departs from:** [`plan.md` §14.3](plan.md#143-foldfailure-and-a-captured-cancellation), which gives the second
  paragraph of `recoverFailure`'s KDoc as "… Every other failure is passed through as a value, the same instance, one
  that is not a [BotToolsException] included, a captured [CancellationException] among them. [foldFailure] differs: it
  returns a plain value, so it throws such a failure: …".
- **As built:** the paragraph reads "A failure that is an [F], an instance of a subclass included, becomes the success
  [transform] returns. Every other failure is passed through as a value: the result returned holds the same exception
  instance this one held. That includes one that is not a [BotToolsException], a captured [CancellationException] among
  them. [foldFailure] differs: it returns a plain value, so it hands a [BotToolsException] to its `onFailure` and throws
  any other failure: the same instance, or, for a captured [CancellationException], wrapped in an
  [IllegalStateException]."
- **Reasoning:**
  - The helper builds the result it returns, `Result.failure(e)`, so what is the same instance is the exception that
    result holds, not the result.
  - "Such a failure" stood for every failure other than an `F`, which includes another kind of `BotToolsException`, and
    `foldFailure` hands every `BotToolsException` to `onFailure`. It throws only a failure that is not one.
- **What that part of the plan was based on:** the two helpers as
  [architecture §7.2](../architecture.md#72-failure-model-and-result-helpers) gives them, with its dated note of
  2026-12-13 on a captured cancellation: `foldFailure` narrows a failure to `BotToolsException`, and `recoverFailure`
  passes every other failure through as a value.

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
- **What that part of the plan was based on:** the configuration of [plan §6.8](plan.md#the-configuration), which holds
  the two guards and no loosened rule.

### 4.15 The note that the `ensureActive` line must not be reformatted is in the comment above `suspendCatching`

- **Departs from:** [`plan.md` §9](plan.md#9-risks-and-edge-cases), "The accepted shape is textual": "KDoc and a comment
  above the line say it must not be reformatted"; and [`plan.md` §6.3](plan.md#63-suspendcatching), whose code gives the
  function a one-line reason above `@Suppress`.
- **As built:** the note is the second sentence of the line comment above the function, which reads, over two lines:
  "Catching every Exception is this function's contract. The catch's first statement stays exactly as written: detekt's
  SuspendFunSwallowedCancellation rule compares its text." The accepted and the reported fixture of
  `DetektSuspendFunSwallowedCancellationIntegrationTest` hold the same two lines, so the accepted one is the function as
  it ships and the braces are the only difference between the two. The KDoc carries no such note, and no comment sits
  inside the `catch`.
- **Reasoning:** chosen during the build. The note is for whoever maintains the function, not for its callers, so it
  belongs in a comment and not in the KDoc; and nothing sits beside the statement the rule reads, so the `catch` is the
  code of plan §6.3 to the character.
- **What that part of the plan was based on:**
  [architecture §7.2](../architecture.md#72-failure-model-and-result-helpers), "the exact form detekt's rule accepts", and
  [`result-helpers-on-the-toolchain.md`](../research/result-helpers-on-the-toolchain.md) F5.

### 4.16 The second row of `suspendCatching`'s contract leaves a `CancellationException` to the rows below it

- **Departs from:** [`plan.md` §6.3](plan.md#63-suspendcatching), whose contract table, which the KDoc states, has as its
  second row "throws an `Exception`, `InterruptedException` included".
- **As built:** the row reads "throws an [Exception] other than a [CancellationException], [InterruptedException]
  included", with the same result, `Result.failure(e)`, the same instance. The table keeps its six rows in the plan's
  order.
- **Reasoning:** a `CancellationException` is an `Exception`, and the third and fourth rows give what happens to one: the
  caller's own cancellation when the calling coroutine is no longer active, and a failure while it is. Without the
  exclusion, the second row and those two would cover the same throw with different results.
- **What that part of the plan was based on:** the contract table of
  [architecture §7.2](../architecture.md#72-failure-model-and-result-helpers), whose second row reads as the plan's, and
  the behaviour table of
  [`suspend-catching-and-result-helpers.md` §6.2](../research/suspend-catching-and-result-helpers.md#62-behaviour-table),
  which keeps an ordinary exception and each kind of cancellation in rows of their own.

### 4.17 The branch holds commits after the plan's ten

- **Departs from:** [`plan.md` §10](plan.md#10-version-control), whose list of commits ends with commit 10.
- **As built:** `feat/issue-64-failure-foundations-2` holds the three research commits, then commits 1 to 10 as §10 lists
  them, then commits that §10 does not list. Among them are `test(core): pin that recoverFailure passes a captured
  cancellation through` ([§4.8](#48-recoverfailuretest-has-two-tests-more-than-the-plans-row)),
  `test(sqlite): make the cancelled-caller guard cases independent of timing` ([§1](#1-what-was-built), the cross-module
  guard), and two `docs:` commits that correct sentences of [`consequences.md`](consequences.md) and of this document.
- **Reasoning:** commits 1 to 10 are on the remote, and a pushed commit is not rewritten, so a change to what they hold is
  a commit of its own after them.
- **What that part of the plan was based on:** the repository's commit convention as plan §10 applies it: Conventional
  Commits, each leaving the build green on its own.

### 4.18 `FoldFailureTest`'s timeout case says where it reads the failure

- **Departs from:** [`plan.md` §14.4](plan.md#144-the-tests-of-the-wrap-and-of-a-cancelled-caller), which gives the code
  of the case `a timeout captured by suspendCatching fails the coroutine that folds it instead of ending it` with no
  comment.
- **As built:** a two-line comment above `supervisorScope` reads "The handler is where the launched coroutine's failure
  is observed; the supervisor keeps that failure from cancelling the test's scope." The code is the plan's.
- **Reasoning:** the case reads its result through a `CoroutineExceptionHandler` under a `supervisorScope`, and the code
  does not show why; the comment says it where the code is read.
- **What that part of the plan was based on:** nothing outside the plan: the bullet below the case in §14.4 gives the
  same account, that under `supervisorScope` a failed child hands its failure to the handler of its own context.
