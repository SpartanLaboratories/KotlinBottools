# Unpublished test fixtures: as built

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#65](https://github.com/SpartanLaboratories/KotlinBottools/issues/65),
  *"Phase 2 · 2 — Unpublished test fixtures in the build conventions"*, a sub-issue of
  [#4](https://github.com/SpartanLaboratories/KotlinBottools/issues/4).
- **Plan:** [`plan.md`](plan.md), with its earlier version in
  [`superseded/plan-2026-12-22.md`](superseded/plan-2026-12-22.md). **Parent design:** unit `test-fixtures-packaging` of
  [`../architecture.md`](../architecture.md) (§13.1, row 2), with the build changes of
  [§7.11](../architecture.md#711-build-changes).
- **Consequences:** [`consequences.md`](consequences.md) holds what the change leaves behind: the known gaps, the outcome
  of the assumptions, and the follow-ups.
- **Research:** the phase's [`../research/README.md`](../research/README.md), and its findings on packaging the contract
  suite, [`../research/contract-suite-packaging.md`](../research/contract-suite-packaging.md).
- **What this document is:** what the change built and what it measured on its branch,
  `feat/issue-65-unpublished-test-fixtures`, before the landing. Each part names the plan sections it is built to.

---

## 1. What was built

Everything below is at version `1.0.0-SNAPSHOT`. Nothing is published, tagged or released, and no module applies
`java-test-fixtures` ([plan §4](plan.md#no-module-applies-java-test-fixtures)).

- **The scan** ([plan §6.1](plan.md#61-the-scan)), `build-logic/src/main/kotlin/TestFixturesScan.kt`:
  - `FixturesScan(checkedVariants, findings)`, a data class with `plus` and `EMPTY`;
  - `TestFixturesScan`, with `VARIANT_PREFIX` (`testFixtures`), `CAPABILITY_SUFFIX` (`-test-fixtures`), `findingsOf` and
    `scan(file): Result<FixturesScan>`. A variant gives one finding when its name starts with the prefix and one for each
    capability whose name ends with the suffix, both compared case-sensitively, in the two texts the plan gives. The scan
    counts the entries of `variants` that are objects and drops the others; a file that is missing, is not JSON, is not a
    JSON object or has no `variants` list is a failure.
- **The check** ([plan §6.2](plan.md#62-the-task)), `build-logic/src/main/kotlin/VerifyNoPublishedTestFixtures.kt`: the
  metadata files are its `@InputFiles`, compared by file name and content, and the report is its `@OutputFile`. `verify()`
  removes the last report and reads the files in path order. It fails with `cannot read`, the scan's failure as the cause;
  with "no variant to verify" when no variant was counted; or with the findings, twenty listed and then `... and N more`,
  and the plan's fix sentence. Otherwise it writes `no test-fixtures variant in <n> variant(s) of <m> metadata file(s)`.
- **The registration** ([plan §6.3](plan.md#63-the-registration)): `BotToolsBuild.VERIFY_NO_PUBLISHED_TEST_FIXTURES_TASK`
  and `BotToolsBuild.registerVerifyNoPublishedTestFixtures(project)`, as the plan gives them.
- **The convention** ([plan §6.4](plan.md#64-the-convention)), `bottools.published-library.gradle.kts`:
  - its header names the skip and the four checks of what is published;
  - the region `test fixtures`, after `configure(KotlinJvm(…))`, skips `testFixturesApiElements`,
    `testFixturesRuntimeElements` and `testFixturesSourcesElements` under `plugins.withId("java-test-fixtures")`, each looked
    up with `configurations.findByName`, and logs the names it skipped at info;
  - every published module registers the check, which joins `check` and which every `AbstractPublishToMaven` task depends
    on beside `verifyReleasableMetadata`.
- **The detekt file** ([plan §6.6](plan.md#66-the-detekt-file-its-copy-and-its-pins)), `config/detekt/detekt.yml`:
  `InjectDispatcher` excludes `['**/src/test/**', '**/src/testFixtures/**']`; the nine rules each restate detekt's eight
  test paths, `MagicNumber` with `'**/*.kts'` after them, and end with `'**/testFixtures/**'`; the file holds one `style:`
  key, and neither source guard has an `excludes`. `SampleProject.DETEKT_CONFIG` equals the file, header included
  ([§4.5](#45-the-documentation-comments-are-worded-beyond-the-plans-text)).
- **The sample projects' support** ([plan §6.5](plan.md#65-the-sample-projects-support)): `SampleProject.FixturesOrder` and
  `SampleProject.withTestFixtures(module, order)`, which put `java-test-fixtures` on the line before or after the convention
  plugin's, after it by default, and add the `testFixturesApi` dependency on `junit-jupiter-api` and the undocumented
  `FixtureGreeter`, in a copy of the project.
- **The proofs** ([plan §6.7](plan.md#67-the-proofs-of-the-skip-and-the-check), [§6.8](plan.md#68-the-detekt-proofs),
  [§8](plan.md#8-test-plan)): the classes of [§3.2](#32-the-tests-that-ran).
- **The documents** ([plan §6.9](plan.md#69-readmemd-changelogmd-and-contributingmd)): `CONTRIBUTING.md` gains the
  test-fixtures coding rule and the command row of `verifyNoPublishedTestFixtures`, names the check in the `build` row and
  extends the detekt rule; `CHANGELOG.md` records the change under `[Unreleased]`, Added. `README.md` is unchanged.

---

## 2. Acceptance

| Acceptance criterion ([plan §1](plan.md#1-requirements)) | Result |
|---|---|
| The `.module` of a sample module that applies `java-test-fixtures`, in either plugin order, holds no `testFixtures…` variant and no `…-test-fixtures` capability; its POM lists no dependency only the fixtures bring; `verifyNoPublishedTestFixtures` and `check`, `detektTestFixtures` included, pass | Met: the integration test `TestFixturesSkipIntegrationTest`, on two modules that apply the plugins in opposite orders, and the end-to-end test `PublishToMavenLocalEndToEndTest`, on the files published to a Maven Local |
| A sample whose `.module` holds a variant named `testFixturesExtraApiElements`, and one whose `.module` holds a capability named `capable-test-fixtures`, each fail `verifyNoPublishedTestFixtures`, naming it, and `publishToMavenLocal` publishes neither module | Met: the integration test `VerifyNoPublishedTestFixturesIntegrationTest` |
| One seed per rule of the nine passes `detektTestFixtures` in `src/testFixtures`, and each is reported by `detektMain` in `src/main`, naming its rule | Met: the integration test `DetektTestFixturesExemptionsIntegrationTest` |
| `ForbiddenMethodCall`, `ForbiddenImport` and `SuspendFunSwallowedCancellation` each report a seed in `src/testFixtures` | Met: the integration tests `DetektForbiddenMethodCallIntegrationTest`, `DetektForbiddenImportIntegrationTest` and `DetektSuspendFunSwallowedCancellationIntegrationTest`, in each of which the seed fails `detektTestFixtures` |
| `./gradlew verifyNoPublishedTestFixtures` passes in all six modules, and `./gradlew detekt detektMain detektTest --continue` passes with the changed file | Met ([§3.1](#31-the-verification-runs)) |
| `./gradlew -p build-logic gatingTest` fails when the detekt file and `SampleProject.DETEKT_CONFIG` differ, when a restated list is not detekt's eight defaults plus `'**/testFixtures/**'`, when `testFixtures` appears in a rule beyond the ten, or when the file holds two `style:` keys | Met: four tests of the gating test `RootScriptsAgreementGatingTest` pin them, the copy, the nine lists, the ten rules and the one block per rule set, and pass on the files as they stand |

---

## 3. Measurements

### 3.1 The verification runs

The commands of [plan §8.7](plan.md#87-what-to-run-r-1025), run on the branch with the whole change in the working tree.
Every one passed.

| Command | Result |
|---|---|
| `./gradlew -p build-logic componentTest` and `deterministicTest`, each with `--tests` for the classes of the scan and the task | pass |
| `./gradlew -p build-logic gatingTest` | passes |
| `./gradlew -p build-logic integrationTest`, with `--tests` for the seven classes of the skip, the check and the detekt configuration, and again for the five existing classes plan §8.7 names | passes: all twelve classes |
| `./gradlew -p build-logic e2eTest`, with `--tests` for `PublishToMavenLocalEndToEndTest` and `StrictPinConsumerEndToEndTest` | passes |
| `./gradlew -p build-logic nonfunctionalTest --tests com.spartanlabs.testing.nonfunctional.bottools.buildlogic.ConfigurationCacheReuseNonFunctionalTest` | passes |
| `./gradlew verifyNoPublishedTestFixtures` | passes in all six modules |
| `./gradlew check --dry-run` | the new task is in the graph of every module's `check` |
| `./gradlew publishToMavenLocal -Dmaven.repo.local="$PWD/build/scratch-m2"` | passes; the new task runs before each module's publication |
| `./gradlew detekt detektMain detektTest --continue` | passes with the changed configuration |

The comments, KDoc and region markers of [§4.5](#45-the-documentation-comments-are-worded-beyond-the-plans-text) and
[§4.6](#46-comments-of-code-the-change-leaves-as-it-was-are-reworded), and those of the test classes, were last edited
after these runs; they reach no compiled class and no configuration value. On the final tree, `compileTestKotlin`, which
compiles every test class of `build-logic` in its one test source set, is up to date, and
`./gradlew -p build-logic componentTest --rerun deterministicTest --rerun gatingTest --rerun` passes: 180 tests in 16
classes, 47 in 5 and 29 in 3.

### 3.2 The tests that ran

Every test of every class below, all of them in `build-logic`, passed, and none was skipped. For each class the change adds
or changes, the number of tests its result file reports is given, and it equals the number the class declares.

| Set | Classes |
|---|---|
| component | `TestFixturesScanComponentTest` (11), `VerifyNoPublishedTestFixturesComponentTest` (15), `SampleProjectComponentTest` (4); and, in the run on the final tree, the set's thirteen other classes |
| deterministic | `TestFixturesScanDeterministicTest` (13); and, in the run on the final tree, the set's four other classes |
| gating | `RootScriptsAgreementGatingTest` (17), `BuildLogicPluginsGatingTest` (5); and `WorkflowsAgreementGatingTest`, which the task also runs |
| integration | `TestFixturesSkipIntegrationTest` (7), `VerifyNoPublishedTestFixturesIntegrationTest` (6), `DetektTestFixturesExemptionsIntegrationTest` (5), `DetektLoosenedRulesIntegrationTest` (8), `DetektForbiddenMethodCallIntegrationTest` (7), `DetektForbiddenImportIntegrationTest` (7), `DetektSuspendFunSwallowedCancellationIntegrationTest` (12); and `DokkaConventionIntegrationTest`, `JavaFloorCheckIntegrationTest`, `LoggingBackendCheckIntegrationTest`, `ReleasableMetadataIntegrationTest` and `KotlinLibraryConventionIntegrationTest` |
| e2e | `PublishToMavenLocalEndToEndTest` (5); and `StrictPinConsumerEndToEndTest` |
| nonfunctional | `ConfigurationCacheReuseNonFunctionalTest` (6) |

Not run, as plan §8.7 sets out: the test sets of the library modules, `./gradlew check` at the root, and `build-logic`'s
integration and end-to-end classes that run no `check`, publish task or detekt task.

The scan and the check have no gating class. `build-logic`'s gating classes read the root scripts, the detekt file, the
convention files and the workflows; its Kotlin classes, `ReleasableMetadataScan` and `VerifyReleasableMetadata` among them,
are tested in the component and deterministic sets.

### 3.3 The skip with the sources jar off

A sample project was also built by hand with the convention configuring `SourcesJar.None()` in place of
`SourcesJar.Sources()`, and with a module that applies `java-test-fixtures`. The skip logged the two variants it found,
`[testFixturesApiElements, testFixturesRuntimeElements]`; the generated `.module` held `apiElements` and `runtimeElements`
alone; `verifyNoPublishedTestFixtures` passed. No committed test makes this build
([consequences §5](consequences.md#5-known-gaps)).

---

## 4. Deviations from the plan

### 4.1 The metadata check is up to date in the publish build of the check proof

- **Departs from:** [`plan.md` §6.7](plan.md#67-the-proofs-of-the-skip-and-the-check),
  `VerifyNoPublishedTestFixturesIntegrationTest`, case `check fails and no seeded module is published`, which has the
  publish build's `:named:verifyReleasableMetadata` and `:capable:verifyReleasableMetadata` SUCCESS.
- **As built:** the two tasks are `UP_TO_DATE` in the publish build, and the case accepts SUCCESS or `UP_TO_DATE`.
- **Reasoning:** the `check` build before it ran and passed them on the same metadata, so Gradle does not run them again.
  Either outcome means the metadata check passed, so the fixtures check alone still holds the two publications back.
- **What that part of the plan was based on:** nothing outside the plan: §6.7 runs the two builds in one workspace, the
  publish build after `check`.

### 4.2 The tests pin cases beyond the tables of plan §8

- **Departs from:** the tables of [`plan.md` §8.1](plan.md#81-component-set), [§8.2](plan.md#82-deterministic-set),
  [§8.3](plan.md#83-gating-set), [§8.4](plan.md#84-integration-set) and
  [§8.5](plan.md#85-end-to-end-and-nonfunctional-sets), which list the behaviours each class locks down, and §8.1, which
  names no test class for `SampleProject`.
- **As built:** the classes also pin:
  - `TestFixturesScanComponentTest`: entries of a `variants` list that are not objects are dropped and not counted, and
    the failure for a file that is not JSON carries the parser's own words for the problem (`not parse properly`);
  - `TestFixturesScanDeterministicTest`: `findingsOf` renders a variant with no name as `'null'`, and a capability with no
    group or version as `null:<name>:null`; a capability name with the suffix in another case is no finding; and a
    `capabilities` entry that is not an object, or whose `name` is not a string, is ignored;
  - `SampleProjectComponentTest`, a class the plan does not name: `SampleProject.withTestFixtures` puts
    `java-test-fixtures` on the line before or after the convention plugin's, after it by default, and fails with
    `NoSuchElementException` for a missing build script and `IllegalArgumentException` for a script with no convention
    plugin line;
  - `VerifyNoPublishedTestFixturesComponentTest`: the cause of a `cannot read` failure is the scan's own failure, of the
    same type and message; exactly 20 findings are all listed, with no `... and N more` line; and the findings of several
    files are listed in the order of their paths;
  - `BuildLogicPluginsGatingTest`: `skip()` is called on the variants looked up by name;
  - `TestFixturesSkipIntegrationTest`: the two modules' build scripts hold the two plugins in opposite orders;
  - `PublishToMavenLocalEndToEndTest`: no entry of `lib-a`'s published main, sources and javadoc jars names
    `FixtureGreeter`, and the main jar holds the module's own class;
  - `ConfigurationCacheReuseNonFunctionalTest`: `:lib-a:verifyNoPublishedTestFixtures` passes in the first `check`, has an
    outcome in the first publication and is up to date in the second of each, and `:lib-a:detektTestFixtures` passes in
    the first `check`. The publication's task graph holds no detekt task, so `detektTestFixtures` is not asserted there.
- **Reasoning:** each pins a behaviour the code has that the tables leave open: what the scan does with entries of the
  wrong shape and how its failures read, how the task lists findings at the limit and across files, where the factory puts
  the plugin and when it fails, that the two modules of the skip proof apply the plugins in opposite orders, that no
  published jar holds a fixture class, and what the configuration cache stores and reuses.
- **What that part of the plan was based on:** for the scan's cases, the metadata shapes of research F3 and F4
  ([`../research/contract-suite-packaging.md`](../research/contract-suite-packaging.md)); for the rest, the plan's design
  of the factory ([§6.5](plan.md#65-the-sample-projects-support)) and of the proofs
  ([§6.7](plan.md#67-the-proofs-of-the-skip-and-the-check)).

### 4.3 The compliant shape in test fixtures is checked against the finding lines

- **Departs from:** [`plan.md` §6.8](plan.md#68-the-detekt-proofs), `DetektSuspendFunSwallowedCancellationIntegrationTest`,
  case `the rule's compliant shape passes in test fixtures`, which asserts that no line names `CompliantInFixtures.kt`.
- **As built:** the case asserts that no finding line, one starting `e: `, names it, whatever the rule.
- **Reasoning:** the sample turns detekt's debug output on, and detekt then prints its own command line,
  `java -jar detekt-cli-2.0.0-alpha.6-all.jar --input …`, which lists every file it reads, `CompliantInFixtures.kt` among
  them.
- **What that part of the plan was based on:** the rule's compliant shape as the phase research records it
  ([`../research/README.md`](../research/README.md#verification-results)), and #64's proofs of the two guards, which read
  detekt's finding lines alone for the same reason
  ([its as-built record, §4.10](../64-failure-foundations/final-implementation.md#410-the-two-new-proofs-read-detekts-finding-lines-only)).

### 4.4 A case name has a dash for the plan's colon

- **Departs from:** [`plan.md` §6.7](plan.md#67-the-proofs-of-the-skip-and-the-check), `TestFixturesSkipIntegrationTest`,
  case `the fixtures exist: their jar builds`.
- **As built:** the case is named `the fixtures exist - their jar builds`.
- **Reasoning:** a colon is not allowed in a backticked function name on the JVM, so the plan's name does not compile.
- **What that part of the plan was based on:** nothing outside the plan; the name is the plan's own.

### 4.5 The documentation comments are worded beyond the plan's text

- **Departs from:** [`plan.md` §6.1](plan.md#61-the-scan), which gives the KDoc of `FixturesScan.plus`, `findingsOf` and
  `scan`; [§6.2](plan.md#62-the-task), which gives that of `verify`; [§6.5](plan.md#65-the-sample-projects-support), which
  gives `FixturesOrder` on one line; and [§6.6](plan.md#66-the-detekt-file-its-copy-and-its-pins), which gives the header of
  the detekt file and its copy.
- **As built:**
  - `plus` has an `@param` and an `@return` line, and each entry of `FixturesOrder` a line of its own;
  - `findingsOf` gives one finding for the name "when the name starts with [VARIANT_PREFIX]" and one for each capability
    "whose name ends with [CAPABILITY_SUFFIX]";
  - `scan` has a paragraph on the file it reads: the `variants` list, the fields `findingsOf` reads, an entry that is not
    an object dropped and not counted, and the whole file read on the calling thread. Its `@return` says that
    `checkedVariants` counts the object entries and that the findings are in variant order;
  - `verify` says that it first removes the report of an earlier run, so a failing run leaves none, and that it reads each
    metadata file in full, one after another, on the thread that runs the task;
  - the header of the detekt file, and of `SampleProject.DETEKT_CONFIG` with it, reads "Eleven default rules are loosened.
    Two of them:" and "The other nine, which test code trips, leave test fixtures (src/testFixtures) alone", where the
    plan has "Two default rules are loosened:" and "Nine default rules that test code trips also leave test fixtures
    (src/testFixtures) alone".
- **Reasoning:** each comment states what its code does where the plan's text left it to the reader: the conditions of the
  two findings, the entries the count leaves out, the order of the findings, the report a failing run removes and the
  thread the files are read on. The nine are loosened as the two are, each by a setting of the file, so the header counts
  eleven.
- **What that part of the plan was based on:** for the scan, the metadata shapes of research F3 and F4
  ([`../research/contract-suite-packaging.md`](../research/contract-suite-packaging.md)); for the header, the file's header
  as #64 left it, which named the two rules it loosened
  ([its as-built record, §4.5](../64-failure-foundations/final-implementation.md#45-the-configurations-header-names-the-two-loosened-rules-and-the-sample-projects-copy-follows-the-file)).

### 4.6 Comments of code the change leaves as it was are reworded

- **Departs from:** [`plan.md` §6.3](plan.md#63-the-registration) and [§6.4](plan.md#64-the-convention), which change
  `BotToolsBuild.kt` and `bottools.published-library.gradle.kts` only where the registration, the skip and the wiring go.
- **As built:** in the same two files, comments on code the change does not otherwise touch are reworded, and no line of
  code changes with them:
  - in `BotToolsBuild.kt`, a line in `classFileMajor` says that Java 5's class files are major version 49 and that each
    release since has added one, and the KDoc of `registerVerifyReleasableMetadata` says that the task's `releaseTag` has
    no value, and the tag is not checked, when the Gradle property `bottools.releaseTag` is not set;
  - in the convention, the comment on the javadoc jar says that it is the module's own Dokka output, apart from the
    project site's reference; the comment on Dokka's language version says that it keeps the analysis at 2.5 when a later
    Dokka embeds a newer compiler; and the comment on the floor check's source input says that the tree is read in each
    build, so a module's first source file runs the check again.
- **Reasoning:** each comment now says what its code does: the arithmetic of `javaRelease + 44`, the release tag's absent
  value, which Dokka run builds the javadoc jar, why the language version is set, and why the source tree is an input of
  the floor check.
- **What that part of the plan was based on:** nothing; the plan leaves these lines as they were.

### 4.7 The change is one commit

- **Departs from:** [`plan.md` §10](plan.md#10-version-control), which splits the change into three commits.
- **As built:** the code, the tests, the configuration and the documents the three were to hold are one commit,
  `build: keep test fixtures out of every publication`.
- **Reasoning:** the three parts were finished and proved together before any of them was committed, so they were
  committed together.
- **What that part of the plan was based on:** the repository's commit convention as plan §10 applies it: Conventional
  Commits, each leaving the build green on its own.
