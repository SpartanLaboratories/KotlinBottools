# Phase 1 — Build skeleton: as built

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#3](https://github.com/SpartanLaboratories/KotlinBottools/issues/3),
  *"Phase 1 — Build skeleton: multi-module build, conventions, CI and repository scaffolding"*, a sub-issue of
  [#1](https://github.com/SpartanLaboratories/KotlinBottools/issues/1). Folded in and closed by the same change:
  [#29](https://github.com/SpartanLaboratories/KotlinBottools/issues/29) ([its plan](29-dokka-and-project-site/plan.md)) and
  [#33](https://github.com/SpartanLaboratories/KotlinBottools/issues/33) ([its plan](33-logging-backend/plan.md)). The landing
  also closes [#57](https://github.com/SpartanLaboratories/KotlinBottools/issues/57).
- **Plan:** [`plan.md`](plan.md). S1 and S2 were built to the version it replaced, kept at
  [`superseded/plan-2026-11-23.md`](superseded/plan-2026-11-23.md); the move to Kotlin 2.5 leaves both stages as they are
  ([plan, The move to Kotlin 2.5](plan.md#the-move-to-kotlin-25-and-the-work-already-built)). **Parent design:** unit
  `build-skeleton` of [`../architecture.md`](../architecture.md) (§14, unit 1).
- **Consequences:** [`consequences.md`](consequences.md) holds what the change leaves behind: the known gaps, the outcome of
  each of the plan's assumptions, and the follow-ups.
- **Research:** [`research/README.md`](research/README.md).
- **What this document is:** what the change built and what it measured on its branch, before the landing. The landing and
  the settings after it ([S15](plan.md#s15--the-landing), [S16](plan.md#s16--settings-after-the-landing)) follow the commit
  of this record; the issue's resolution comment reports their reads.

---

## 1. What was built

Everything below is at version `1.0.0-SNAPSHOT`, in `BotToolsBuild.VERSION`. Nothing is published, tagged or released.

- **The Gradle wrapper** is Gradle 9.7.1, with the distribution's published checksum; `gradle/wrapper/gradle-wrapper.jar` and
  the logo are the only binary files in the tree.
- **The 7.x sources.** The 46 tracked files of `src/` stand under `legacy/src/` as pure renames. No settings file includes
  the folder, no module compiles it, and nothing else in the build names it
  ([plan, The `legacy/` folder](plan.md#the-legacy-folder)).
- **The root build.** `settings.gradle.kts` holds the plugin versions (Kotlin/JVM and the serialization compiler plugin at
  `2.5.0-RC`, Dokka at `2.3.0`), the foojay resolver 1.0.0 and the six includes. `build.gradle.kts` builds the aggregated
  API reference of the five feature modules and checks it with `verifyDocsAggregate`. `gradle.properties` turns the
  configuration cache and Dokka's V2 mode on. The version catalog holds JDA 6.7.0, jda-ktx 0.15.0, kotlinx-coroutines 1.11.0
  and kotlinx-serialization 1.13.0, and `config/detekt/detekt.yml` holds the one override that activates
  `SuspendFunSwallowedCancellation`.
- **`build-logic`,** an included build whose root project is `bottools-build-logic`:
  - `BotToolsBuild`: the group, the version, the JDK 21 toolchain and the Java floor of 21 as two separate constants, the
    module list, the seven test sets, and the functions that register the test-set tasks and the three check tasks;
  - `bottools.kotlin-library`: explicit API mode; language and API version 2.5; `jvmTarget` and `-Xjdk-release` from the
    floor on the JDK 21 toolchain; the binary-compatibility validator 0.18.2 with `@ExperimentalBotToolsApi` in
    `nonPublicMarkers`; detekt 2.0.0-alpha.6 with `detektMain` and `detektTest` on `check`; JUnit 5, kotlin-test and
    logback 1.6.7 for the tests alone; the seven test-set tasks;
  - `bottools.published-library`: vanniktech 0.37.0 with the group and version set; the Dokka output as the javadoc jar; Dokka
    2.3.0 with `reportUndocumented`, `failOnWarning`, source sets at "2.5" and the organisation's theme; `verifyJavaFloor`,
    `verifyNoLoggingBackend` and `verifyReleasableMetadata` on `check`, the last also before every publication;
  - the pure, `Result`-returning scans and the typed check tasks over them: the Java floor, the logging backend, the release
    metadata and the umbrella's two jars;
  - its own tests in six of the seven sets (§3.1), on the harness adapted from WebTools'.
- **The six modules.**
  - `bottools-core`: JDA 6.7.0 and kotlinx-coroutines 1.11.0 as `api`, jda-ktx 0.15.0 as `implementation`; the stability
    markers `@SupportedExtension` and `@ExperimentalBotToolsApi` in `com.spartanlabs.bottools.annotation`, with their
    component tests and the JDA linkage test.
  - `bottools-stats`: the serialization compiler plugin and kotlinx-serialization-json 1.13.0, with the serialization linkage
    test and no main source.
  - `bottools-data-sqlite`, `bottools-http` and `bottools-plugins`: a build file and an ABI dump each, and no source.
  - The umbrella `bottools`: the five modules as `api`, each with a `strictly` constraint at the shared version; their sources
    folded into its sources jar and their pages into its javadoc jar, each jar checked by its guard.

  `bottools-core`'s ABI dump holds the two annotation classes; the other five dumps are empty.
- **The project site.** `website/` holds the hand-written landing page with `robots.txt`, `sitemap.xml` and its `README.md`,
  and WebTools' `404.html`, stylesheet, script and icon. The logo is in `docs/brand/` and the Dokka theme in
  `docs/dokka/styles/`, applied in each module's Dokka configuration and at the root.
- **The workflows.** `ci.yml` (`CI`, with the jobs `Build (gradlew build)`, `API docs (Dokka)` and `build-logic (TestKit)`),
  `pages.yml` (`GitHub Pages`, the site with the aggregated API reference at `api/`) and `release.yml` (`Release`, verify
  only, on a pushed version tag in either form, the lettered ones included), every action pinned to a commit.
- **The repository files.** `LICENSE` (Apache-2.0, "Copyright 2026 Spartan Laboratories"), `CONTRIBUTING.md`, the README
  stub with the consumer statement, and the changelog's versioning statement and `[Unreleased]` entries.
- **The CI files' follow-ups.** The comments, docstrings, help text and message text of `secret_scan.py`,
  `allowlist_controls.py` and `secret-scan.yml` are corrected, the ignore list says why its root-only names start with `/`,
  and it ignores `__pycache__/` ([plan, The CI files' follow-ups](plan.md#the-ci-files-follow-ups)). No scan behaves
  differently (§3.4).
- **The documents.** The parent `architecture.md` and `roadmap.md` are rewritten for Kotlin 2.5, with their landed versions
  kept under `../superseded/`; the architecture carries three dated notes of 2026-11-18 (§1.1, §5.4, §9) and the parent
  consequences one (§1). Each Phase 0 follow-up this change closes is marked closed by a dated note in its own document
  ([consequences, §6](consequences.md#6-follow-ups)).
- **Imports.** Every Kotlin file of the change groups its imports as the organisation's commenting rule sets out
  ([plan, Documentation impact](plan.md#documentation-impact)).

---

## 2. Acceptance

| Requirement ([plan, Requirements](plan.md#requirements)) | Result |
|---|---|
| 1. Six artifacts, one version, module directories equal to artifact ids, JVM only | Met: the six artifacts publish to a scratch Maven Local with their five files each (§3.3); the gating test `RootScriptsAgreementGatingTest` holds the include list and the directories to `BotToolsBuild.FEATURE_MODULES` |
| 2. `build-logic` with the two convention plugins, the second setting `group` and `version` | Met: the gating test `BuildLogicPluginsGatingTest`; the end-to-end test `IncludedBuildEndToEndTest` resolves the umbrella and every module to projects through a composite |
| 3. JDK 21 toolchain, Kotlin 2.5 at language and API version 2.5, Gradle 9.7.1, foojay 1.0.0, a Java floor of 21 set apart from the toolchain | Met: the integration tests `KotlinLibraryConventionIntegrationTest` (the compile task at 2.5 and 2.5, class metadata `[2, 5, 0]`, major 65) and `PublishedJvmVersionAttributeIntegrationTest`; `verifyJavaFloor` in all six modules (§3.2), with its component, deterministic and integration tests. The move to `2.5.0` is a follow-up ([consequences, §6](consequences.md#6-follow-ups)) |
| 4. Explicit API, Dokka, the ABI check, detekt; `./gradlew build` passes from a clean clone | Met on a clean copy of the change set (§3.3), each gate failing where it should; the hosted `Build (gradlew build)` run is read at the landing ([S15](plan.md#s15--the-landing)) |
| 5. One task per test set over its package | Met: the component test `BotToolsBuildComponentTest` and the integration test `TestSetSelectionIntegrationTest` |
| 6. The two stability markers | Met: the component tests `SupportedExtensionTest` and `ExperimentalBotToolsApiTest`; the opt-in check of S8's consumer (§3.3) |
| 7. The umbrella's jar guards, strict pins and `verifyReleasableMetadata` before any publish | Met: §3.3; the integration tests `ReleasableMetadataIntegrationTest` and `UmbrellaJarsIntegrationTest`, the end-to-end test `StrictPinConsumerEndToEndTest` |
| 8. The walking skeleton's compile-level checks and the consumer compile on Kotlin 2.4 | Met: the integration tests `JdaKtxLinkageTest`, `SerializationLinkageTest` and `ApiValidationIntegrationTest`, the end-to-end test `PublishToMavenLocalEndToEndTest`; the consumer compile on Kotlin 2.4.21 (§3.3) |
| 9. `ci.yml`, `pages.yml`, `release.yml` | Met in the files: the gating test `WorkflowsAgreementGatingTest` and S10's reads (§3.5); GitHub's parsing and the hosted runs are read at the landing |
| 10. `CONTRIBUTING.md`, `CHANGELOG.md`, `LICENSE`, the README stub | Met: S11's checks |
| 11. The project site, the theme, the Dokka javadoc jar, the CI Dokka job, the GitHub Pages source | Met for the files and the build: the integration test `DokkaConventionIntegrationTest`, the end-to-end test `DokkaAggregationEndToEndTest`, the non-functional test `ProjectSiteAccessibilityNonFunctionalTest`; the GitHub Pages source is set by the landing before its merge ([P1](plan.md#the-repository-settings)) |
| 12. The 46 files under an unbuilt `legacy/`, scanned clean at their new paths | Met: S2's renames; S13's scans (§3.4) |
| 13. No published logging backend; logback for the tests alone; `verifyNoLoggingBackend` | Met: the check in all six modules (§3.2); the integration tests `LoggingBackendCheckIntegrationTest`, `KotlinLibraryConventionIntegrationTest` and `VerifyNoLoggingBackendRegistrationIntegrationTest`, the scan's and the task's component tests; S8's mutation |
| 14. The ruleset and the merge settings after the landing | Comes with the landing's settings ([S16](plan.md#s16--settings-after-the-landing), P2 and P3) |
| 15. The CI files' follow-ups, with no scan's behaviour changed | Met: §3.4 |
| 16. The issue texts of #3 and #1 | Comes with the landing's settings (S16, P4 and P5) |
| 17. Nothing released; entries under `[Unreleased]`; the hand check of the Kotlin pin | Met: no version moves, nothing is published; `CONTRIBUTING.md`'s publishing section holds the hand check |
| 18. What a consumer needs, in the README and proven on Kotlin 2.4.21 | Met: the README stub; §3.3 |

---

## 3. Measurements

### 3.1 The tests by set

Every test passes, and none is skipped.

| Set | `build-logic` | `bottools-core` | `bottools-stats` |
|---|---|---|---|
| gating | 18 in 3 classes | — | — |
| component | 150 in 13 classes | 13 in 2 classes | — |
| deterministic | 34 in 4 classes | — | — |
| integration | 66 in 11 classes | 4 in 1 class | 1 in 1 class |
| e2e | 15 in 4 classes | — | — |
| nonfunctional | 11 in 2 classes | — | — |
| uat | — | — | — |
| **all** | **294 in 37 classes** | **17** | **1** |

By class:

- **gating:** `BuildLogicPluginsGatingTest` 3, `RootScriptsAgreementGatingTest` 8, `WorkflowsAgreementGatingTest` 7.
- **component:** `BotToolsBuildComponentTest` 8, `JarClassesComponentTest` 5, `JavaFloorScanComponentTest` 18,
  `LoggingBackendScanComponentTest` 16, `ModuleMetadataComponentTest` 10, `NestedBuildEnvironmentComponentTest` 3,
  `ReleasableMetadataScanComponentTest` 17, `TestReportsComponentTest` 7, `UmbrellaJarScanComponentTest` 15,
  `VerifyJavaFloorComponentTest` 14, `VerifyNoLoggingBackendComponentTest` 9, `VerifyReleasableMetadataComponentTest` 16,
  `VerifyUmbrellaJarsComponentTest` 12; in `bottools-core`, `SupportedExtensionTest` 6 and `ExperimentalBotToolsApiTest` 7.
- **deterministic:** `BotToolsBuildDeterministicTest` 7, `JavaFloorScanDeterministicTest` 3,
  `ReleasableMetadataScanDeterministicTest` 7, `UmbrellaJarScanDeterministicTest` 17.
- **integration:** `ApiValidationIntegrationTest` 7, `DetektSuspendFunSwallowedCancellationIntegrationTest` 8,
  `DokkaConventionIntegrationTest` 8, `JavaFloorCheckIntegrationTest` 5, `KotlinLibraryConventionIntegrationTest` 9,
  `LoggingBackendCheckIntegrationTest` 5, `PublishedJvmVersionAttributeIntegrationTest` 2,
  `ReleasableMetadataIntegrationTest` 7, `TestSetSelectionIntegrationTest` 6, `UmbrellaJarsIntegrationTest` 4,
  `VerifyNoLoggingBackendRegistrationIntegrationTest` 5; in `bottools-core`, `JdaKtxLinkageTest` 4; in `bottools-stats`,
  `SerializationLinkageTest` 1.
- **e2e:** `DokkaAggregationEndToEndTest` 3, `IncludedBuildEndToEndTest` 2, `PublishToMavenLocalEndToEndTest` 4,
  `StrictPinConsumerEndToEndTest` 6.
- **nonfunctional:** `ConfigurationCacheReuseNonFunctionalTest` 4, `ProjectSiteAccessibilityNonFunctionalTest` 7.

The modules' tests run under their set's task and again under `test`. `build-logic`'s `test` runs its gating, component and
deterministic tests; `integrationTest`, `e2eTest` and `nonfunctionalTest` start nested Gradle builds and run on their own.

### 3.2 The checks of the modules

The reports each module's `check` writes, from `./gradlew build` on the change set:

| Module | `verifyJavaFloor` (classes at major 65 or lower) | `verifyNoLoggingBackend` (artifacts checked) | `verifyReleasableMetadata` |
|---|---|---|---|
| `bottools-core` | 2 own classes in 1 jar; 10,433 on the runtime classpath | 23 | 2 library variants at `1.0.0-SNAPSHOT` |
| `bottools-data-sqlite` | 0 own; 10,435 | 24 | 2 library variants |
| `bottools-http` | 0 own; 10,435 | 24 | 2 library variants |
| `bottools-stats` | 0 own; 10,803 | 27 | 2 library variants |
| `bottools-plugins` | 0 own; 10,435 | 25 | 2 library variants |
| `bottools` | 0 own; 10,803 | 30 | 2 library variants, with the five strict edges |

Each module's two library variants declare `org.gradle.jvm.version` 21. The umbrella's sources jar holds the 2 source files of
its 1 module with source, and its javadoc jar that module's pages. The Dokka publications of every module and the root
aggregate, run again from scratch, finish with no warning.

### 3.3 The real build (S8)

A copy of the change set, made as [S8](plan.md#s8--the-real-build) says (every tracked and every new, non-ignored file), gave:

- **The build.** `./gradlew build` succeeds in 38 s on this machine. The dry run lists `apiCheck` six times, and each of the
  six projects schedules its three checks, its Dokka publication, `apiCheck`, `detektMain` and `detektTest`; the root
  schedules its aggregate and `verifyDocsAggregate`. The four feature modules without main source and the umbrella run
  `compileKotlin` and `detektMain` as `NO-SOURCE`. The log holds no warning, no "Unsupported Kotlin plugin version", no
  "Kotlin plugin loaded in multiple projects" and no "compiler errors found during analysis" line.
- **The publication.** `publishToMavenLocal` into a scratch repository writes six artifact folders, each version folder with
  `.jar`, `-sources.jar`, `-javadoc.jar`, `.pom` and `.module`, and runs `verifyReleasableMetadata` before each publication.
  The umbrella's `.module` holds ten `"strictly": "1.0.0-SNAPSHOT"` pins, all in `dependencyConstraints[]`, and its POM none.
  Every `.module` carries a plain `kotlin-stdlib` requirement of `2.5.0-RC`. With a signing key configured on the machine,
  each publication is also signed (§4.18).
- **Inside the build,** the umbrella's compile classpath resolves the five modules to their projects; Gradle 9's report
  quotes the path (`project ':bottools-core'`), so the plan's search pattern for it finds no line.
- **The consumer,** a build on the Kotlin JVM plugin 2.4.21 against the scratch repository, compiles. `bottools-core` is
  selected at `1.0.0-SNAPSHOT` by its strict constraint; `kotlin-stdlib` 2.5.0-RC is selected on its compile and runtime
  classpaths; JDA 6.7.0 and kotlinx-coroutines 1.11.0 are on its compile classpath and jda-ktx is not. A call to an
  `@ExperimentalBotToolsApi` declaration fails to compile without `@OptIn`, naming the opt-in requirement, and compiles with it.
- **The mutations,** each made once in the copy, failed as the plan's table expects: the undocumented class at Dokka and at
  `apiCheck`; the missing visibility modifier at `compileKotlin`; the swallowed cancellation at `detektMain`, while the plain
  `detekt` passes; logback at `verifyNoLoggingBackend`, naming the jar, its coordinates and the fix; `require` in place of
  `strictly` at `verifyReleasableMetadata`; the root without the Kotlin plugin at `verifyDocsAggregate`. Without
  `-Xjdk-release` the floor check still passes, as expected.
- **The configuration cache.** The second `./gradlew build --configuration-cache` reuses the entry, in 1 s, and neither run
  reports a problem.

### 3.4 The secret-scan files (S12 and S13)

- **No behaviour changed.** Both scripts parse, and with their docstrings and `help=` text set aside their syntax trees equal
  `main`'s, in the version S12 committed and as they stand in the change set, with some comments and docstrings worded
  further. The workflow's only changes outside comments are the two `::error` lines. `__pycache__/` under `.github/scripts/`
  is ignored. "counts by rule id only" is gone from the workflow and the changelog.
- **The hygiene procedure's re-runs** (S13), over the change set as it stood after S12, gave 226 `ok` lines and no stop:
  `clone` 17, `scans` 14, `canary` 21, `controls` 42, `mutations` 42, `negatives` 64, `workflow-run` 22, `log-filter` 4, with
  the tools and blocks at their recorded sizes and checksums. The scans read `legacy/` at its new paths, the new files and the
  logo, and find nothing. `commits_scanned` equals `expected_commits` for both selections, 170 for the branches and 177 for
  all refs: the clone's branch holds 171 commits, one of which carries no change the scan counts, so the count is one below
  the plan's description of it. The pull request's `Secret scan (gitleaks)` check scans the change set as it lands
  ([S15](plan.md#s15--the-landing)).

### 3.5 The site and the workflows (S9 and S10)

- **The site.** Every relative link target of the landing page exists under `website/`, or lies under `api/` or
  `assets/brand/`, which the GitHub Pages workflow supplies; the page parses.
- **The workflows.** The three files are present; the six action commits are the only pins, each checked against its
  release tag; `release.yml` grants no write permission; `pages: write` and `id-token: write` sit under the deploy job alone;
  `ci.yml` has no path filter and no job-level condition.

---

## 4. Deviations from the plan

### 4.1 The gating tasks' inputs include every file the gating tests read

- **Departs from:** [`plan.md`, File-by-file changes, `build-logic/`](plan.md#build-logic), where `readsRootScripts()`
  declares five inputs, all outside `build-logic`: `../settings.gradle.kts`, `../build.gradle.kts`,
  `../bottools*/build.gradle.kts`, `../gradle/libs.versions.toml` and `../.github/workflows/*.yml`.
- **As built:** `readsRootScripts()` in `build-logic/build.gradle.kts`, used by `gatingTest` and `test`, declares those five
  and also `build-logic`'s own `settings.gradle.kts` and `build.gradle.kts`, its `src/main/kotlin/*.gradle.kts`,
  `config/detekt/detekt.yml` and the folder `bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation`.
- **Reasoning:** the gating tests read each of these files. `RootScriptsAgreementGatingTest` compares the root settings'
  plugin versions with the marker dependencies in `build-logic/build.gradle.kts`, checks that the detekt configuration
  activates the rule, and that `BotToolsBuild.EXPERIMENTAL_MARKER` names an existing file and package;
  `BuildLogicPluginsGatingTest` reads the build's name from `build-logic/settings.gradle.kts` and the two convention plugin
  files. A file a test reads is an input of the task that runs it; left undeclared, a change to one of them would not by
  itself make Gradle run the gating tests again on a machine that has already run them.
- **What that part of the plan was based on:** WebTools' `build-logic/build.gradle.kts`, which the plan adapts
  ([`plan.md`, The test sets and their tasks](plan.md#the-test-sets-and-their-tasks)) and whose function of the same role
  declares its build's `build.gradle.kts`; and the Test plan's rows for the two gating tests
  ([`plan.md`, Test plan, `build-logic`](plan.md#build-logic-1)), which name what they read.

### 4.2 Three pieces are built in later steps than the stage table gives them

- **Departs from:** [`plan.md`, The stages](plan.md#the-stages): the step `constants` of
  [S3](plan.md#s3--build-logic-foundation) writes all of `BotToolsBuild.kt`; S4's step `e2e-and-cache-tests`
  ([S4](plan.md#s4--the-convention-plugins)) holds every end-to-end test of the Test plan; and no stage writes
  `BuildLogicPluginsGatingTest`, which the [Test plan](plan.md#build-logic-1) holds.
- **As built:**
  - the step `constants` writes `BotToolsBuild.kt` without `registerVerifyJavaFloor`, `registerVerifyNoLoggingBackend` and
    `registerVerifyReleasableMetadata`; each of the three, with the component test of its wiring, is written in the step that
    writes the task it registers: `floor`, `logging` and `metadata`;
  - `DokkaAggregationEndToEndTest` is written in S6, right after the step `root` writes the root `build.gradle.kts`; S4's step
    holds the other three end-to-end tests and the non-functional configuration-cache test;
  - `BuildLogicPluginsGatingTest` is written in S7, beside `RootScriptsAgreementGatingTest`, and S7's check runs `gatingTest`
    over both.

  `BotToolsBuild.kt` and the tests are the plan's once those steps end.
- **Reasoning:** each `registerVerify…` function returns a task type a later step writes, and those task files use
  `BotToolsBuild` in turn, so with the three functions in it `BotToolsBuild.kt` does not compile at the step `constants`. The
  aggregation test reads the real root script's Dokka block and `verifyDocsAggregate` from the repository root, and S6 writes
  that script, so the test could not pass in S4. The stage table gives the plugins gating test no place, and `gatingTest`
  fails on an empty run, so the two gating tests of S7 are written together.
- **What that part of the plan was based on:** the stage table itself, which places `RootScriptsAgreementGatingTest` in S7,
  `WorkflowsAgreementGatingTest` in S10 and no gating test in S3 or S4; no research finding or section of the parent design
  bears on the order of the steps.

### 4.3 The umbrella-jar scan sorts the source files into their modules

- **Departs from:** [`plan.md`, File-by-file changes, `build-logic/`](plan.md#build-logic), where `UmbrellaJarScan` has
  three functions, `entries`, `sources` and `javadoc`, and each of the two tasks builds its map of module to source paths
  itself at execution.
- **As built:** `UmbrellaJarScan` has a fourth function,
  `moduleSources(rootDirectory, modules, sourceFiles): Map<String, List<String>>`, which sorts the source files into their
  modules by folder and returns each module's paths relative to its `src/main/kotlin` folder. Both `VerifyUmbrellaSourcesJar`
  and `VerifyUmbrellaJavadocJar` call it. The tasks' inputs, their output and what they check are the plan's.
- **Reasoning:** the two tasks need the same map from the same inputs. Built in each task, the same lines would stand twice
  and could be tested only through a task. As one function of the scan it is written once, touches no Gradle API like the
  rest of the scan, and has component and deterministic tests of its own.
- **What that part of the plan was based on:** the design of the umbrella's jars
  ([`plan.md`, The umbrella and its strict pins](plan.md#the-umbrella-and-its-strict-pins)), which sets what each task checks
  and where its expectation comes from; no research finding bears on where the map is built.

### 4.4 The integration and non-functional tests reach the plugins through TestKit's injected classpath

- **Departs from:** [`plan.md`, S4 — The convention plugins](plan.md#s4--the-convention-plugins), where a generated project
  applies the plugin under test through a composite that includes a copy of the `build-logic` sources (`BuildLogicSource`),
  for every TestKit test of the stage; the stage's check repeats it ("every generated project applies the plugins through the
  composite").
- **As built:** the integration and non-functional tests run their generated projects with TestKit's injected plugin
  classpath (`NestedBuild`'s default, `GradleRunner.withPluginClasspath()`). Only the end-to-end tests copy the `build-logic`
  sources into a generated composite and build them there. `integrationTest` and `nonfunctionalTest` receive the two TestKit
  properties, and `e2eTest` alone also receives the source directory and declares `src/main` as an input.
- **Reasoning:** the plugin under test is the one in the working tree either way, since the injected classpath is the output
  of this build's own `main` source set with its runtime classpath, which holds the same Kotlin, Dokka and detekt plugins a
  composite would resolve. The included-build path has its own end-to-end test
  ([`plan.md`, Test plan, `build-logic`](plan.md#build-logic-1)), so nothing is left unproven. A composite for every
  integration test would compile the copied `build-logic` in each generated build and would need the source directory and
  the sources added to two more tasks.
- **What that part of the plan was based on:** WebTools' test harness, which the plan adapts
  ([`plan.md`, The test sets and their tasks](plan.md#the-test-sets-and-their-tasks)); there the injected classpath is the
  default of the nested builds and the copied sources serve the end-to-end tests.

### 4.5 The seeded detekt violation declares its visibility and its return type

- **Departs from:** [`plan.md`, S4 — The convention plugins](plan.md#s4--the-convention-plugins) and the Test plan's row for
  `DetektSuspendFunSwallowedCancellationIntegrationTest` ([`plan.md`, Test plan, `build-logic`](plan.md#build-logic-1)),
  whose seeded violation is `suspend fun f() = runCatching { delay(1) }`, and the detekt row of S8's mutations
  ([`plan.md`, S8 — The real build](plan.md#s8--the-real-build)), which adds the same line, with the qualified `delay`, to
  `bottools-core`.
- **As built:** the integration test's fixture is `internal suspend fun pause(): Result<Unit> = runCatching { delay(1) }`, and S8's
  mutation `internal suspend fun f(): Result<Unit> = runCatching { kotlinx.coroutines.delay(1) }`. Each fails `check` at
  `detektMain`, naming `SuspendFunSwallowedCancellation`, while the plain `detekt` task passes.
- **Reasoning:** every module of the build compiles in explicit API mode, where a top-level function with no visibility
  modifier and no declared return type is a compile error. A fixture that does not compile makes `check` fail for that
  reason too, so its failure would not show the rule alone. An `internal` function with its return type compiles and keeps
  the shape the rule exists for, a `runCatching` around a suspend call.
- **What that part of the plan was based on:** the shape the rule reports, from the detekt findings
  ([research, F1 to F3 and F10](research/detekt-on-the-toolchain.md#3-findings)); no finding bears on a fixture's visibility
  or return type.

### 4.6 Without the detekt configuration file, detekt fails rather than running without the rule

- **Departs from:** [`plan.md`, Test plan, `build-logic`](plan.md#build-logic-1), whose row for
  `DetektSuspendFunSwallowedCancellationIntegrationTest` says that with `config/detekt/detekt.yml` absent the rule does not
  run.
- **As built:** with the file absent, `detektMain` and the plain `detekt` task fail with "Path '…/detekt.yml' passed to
  --config does not exist.", because `bottools.kotlin-library` passes the file's path to detekt whether or not it exists. The
  test asserts that failure and that the rule is not reported. A further generated project holds the file with the rule
  switched off (`active: false`, detekt's default); there `check` passes and the rule is not reported. The two together show
  that the file is required and that its one override is what switches the rule on.
- **Reasoning:** the test's purpose, proving the configuration file's role, stands; the absent file alone cannot show the
  override's part, because detekt stops before any rule runs.
- **What that part of the plan was based on:** the detekt findings
  ([research](research/detekt-on-the-toolchain.md#3-findings)), which establish that the rule is inactive by default and that
  the file's override activates it; they do not say how the Gradle plugin treats a configured path that does not exist.

### 4.7 The release-version case gives the release version to the metadata check alone

- **Departs from:** [`plan.md`, Test plan, `build-logic`](plan.md#build-logic-1), whose row for
  `ReleasableMetadataIntegrationTest` says that the check fails at a release version with a `-SNAPSHOT` dependency, in a
  generated umbrella-shaped build.
- **As built:** a generated module cannot be published at a release version. `bottools.published-library` sets the published
  coordinates to `BotToolsBuild.VERSION`, and the publishing plugin refuses a second setting ("The value for extension
  'mavenPublishing' property … is final and cannot be changed any further"). The test therefore sets only the check's
  `publishedVersion` to `1.0.0`, while the umbrella stays at `1.0.0-SNAPSHOT`. It asserts that the check fails on each pinned
  module's snapshot version, and that it also reports the component's version as not the published one.
- **Reasoning:** the case still runs the real task in a real build over the metadata Gradle wrote, so the snapshot rule is
  shown end to end; the version mismatch beside it is the price of not changing the plugin. The check's component tests
  cover the snapshot rule alone on fixtures.
- **What that part of the plan was based on:** the design of the umbrella and its strict pins
  ([`plan.md`, The umbrella and its strict pins](plan.md#the-umbrella-and-its-strict-pins)), which sets the check's rules; it
  does not say how a generated build reaches a release version, and the shared version is set once, in
  `BotToolsBuild.VERSION`, by design.

### 4.8 The Java floor check's failure path has an integration test

- **Departs from:** [`plan.md`, Test plan, `build-logic`](plan.md#build-logic-1), which names no integration test of
  `verifyJavaFloor`'s failure path, while [`plan.md`, S8 — The real build](plan.md#s8--the-real-build) says that path "is
  proved by the TestKit tests on generated jars".
- **As built:** the integration test `JavaFloorCheckIntegrationTest` (five tests) runs `check` on generated published
  modules: a module within the floor passes and writes the report, and a `runtimeOnly` file dependency holding a header-only
  class of major 66 (Java 22) fails `check` at `verifyJavaFloor`, naming the entry and its version, with no report written.
  The module's own classes above the floor and a library variant declaring another Java version stay with the component
  tests and the integration test `PublishedJvmVersionAttributeIntegrationTest`, since the convention, which sets the
  toolchain, the JVM target and the attribute, cannot produce them.
- **Reasoning:** S8 relies on a test of the failure path in a generated build, which no planned integration test gave. The
  dependency is `runtimeOnly` so that it is on the runtime classpath the check reads and off the compile classpath, whose
  readers would reject a header-only class before the check runs.
- **What that part of the plan was based on:** S8's row for the floor check, which does not mutate the real build and defers
  the failure path to the tests on generated jars.

### 4.9 The logging check's registration tests are integration tests

- **Departs from:** [`plan.md`, Test plan, `build-logic`](plan.md#build-logic-1), whose component row for
  `VerifyNoLoggingBackendComponentTest` includes that `registerVerifyNoLoggingBackend` wires the runtime classpath's artifact
  files and their coordinates and that a second registration throws `InvalidUserDataException`.
- **As built:** the five registration tests are the integration test `VerifyNoLoggingBackendRegistrationIntegrationTest`,
  asserting the task's name and group, the resolved files, their coordinates, the default barred list and the report's path,
  a file from no module, a backend among the resolved modules, and a second registration. The component test
  `VerifyNoLoggingBackendComponentTest` keeps the nine tests of the task's action.
- **Reasoning:** the registration tests resolve a real `runtimeClasspath` from jars and POMs published to a Maven repository
  in a local folder, and share a Gradle home outside the test's temporary directory: they cross the boundary of the component
  they test, which is what the integration tests cover.
- **What that part of the plan was based on:** the plan's grouping of each task's tests in one component test class.

### 4.10 The build-logic component tests that use a temporary directory stay component tests

- **Departs from:** the definition of the component set that [`plan.md`, Test plan](plan.md#test-plan) takes from the
  organisation's testing standard, where a component test checks isolated behaviour with no external side effects.
- **As built:** the `build-logic` component tests that write and read files in a JUnit temporary directory (the scans' tests
  over generated jars, class directories and metadata files, and the task tests on a `ProjectBuilder` project) are component
  tests, as the Test plan's rows place them.
- **Reasoning:** each temporary directory is private to its test and deleted after it; nothing is shared and nothing reaches
  the network, so the tests stay isolated and repeatable. The scans read files by nature, so a test of a scan writes the files
  it reads.
- **What that part of the plan was based on:** the Test plan's rows, which place these tests in the component set.

### 4.11 The scans' pure helpers have deterministic tests

- **Departs from:** [`plan.md`, Test plan, `build-logic`](plan.md#build-logic-1), whose one deterministic test is
  `BotToolsBuildDeterministicTest`, with six tests.
- **As built:** three deterministic tests cover the scans' pure functions, beside their component tests:
  `ReleasableMetadataScanDeterministicTest` (`ReleasableMetadataScan.tagViolation` and `MetadataScan.plus`),
  `UmbrellaJarScanDeterministicTest` (`UmbrellaJarScan.moduleSources`, `sources` and `javadoc`, over paths that are never
  opened) and `JavaFloorScanDeterministicTest` (`FloorScan.plus`). `BotToolsBuildDeterministicTest` has a seventh test, that
  release 5 maps to major 49 and an older release is rejected, and the component test `LoggingBackendScanComponentTest` has a
  case for coordinates without a group and a module name.
- **Reasoning:** these functions map input to output with no side effect, which is what the deterministic tests cover; the
  added cases cover the documented edges of `classFileMajor` and `barredBy` that no test reached.
- **What that part of the plan was based on:** the Test plan's rows, which covered the scans through component tests alone.

### 4.12 No gating test covers the stability markers or the build-logic units

- **Departs from:** [`plan.md`, The test sets and their tasks](plan.md#the-test-sets-and-their-tasks), which takes the
  organisation's seven sets, where the gating tests cover the new and changed classes before each commit.
- **As built:** the gating tests are the plan's three, which check the agreement between the build's files; none covers
  `@SupportedExtension`, `@ExperimentalBotToolsApi` or a `build-logic` unit.
- **Reasoning:** each build's `test` task, which runs the gating, component and deterministic tests together, is the check
  run before each commit, and the component tests cover the markers and the units.
- **What that part of the plan was based on:** the Test plan's rows, which give the gating set to the agreement checks
  between the build's files alone.

### 4.13 The test support classes have component tests of their own

- **Departs from:** [`plan.md`, Test plan, `build-logic`](plan.md#build-logic-1), which describes the test support classes
  under `support/bottools/buildlogic/` and names no test of them.
- **As built:** four component tests cover support classes: `JarClassesComponentTest` (the class-file versions,
  multi-release entries and entry names of a written jar), `ModuleMetadataComponentTest` (the variants, lookups and JVM
  version attribute of a written metadata file), `NestedBuildEnvironmentComponentTest` (the variables removed from a nested
  build's environment) and `TestReportsComponentTest` (the class names read from JUnit XML reports).
- **Reasoning:** the integration and end-to-end tests draw their conclusions through these classes, so a fault in one would
  pass or fail those tests for the wrong reason.
- **What that part of the plan was based on:** the harness adapted from WebTools, whose support classes the plan takes as
  given.

### 4.14 The umbrella's jar guards, the published POM, the workflows and the project site have further tests

- **Departs from:** [`plan.md`, Test plan, `build-logic`](plan.md#build-logic-1), whose row for `UmbrellaJarsIntegrationTest`
  makes only the sources guard fail, whose row for `VerifyUmbrellaJarsComponentTest` names no capped violation list, whose
  row for `PublishToMavenLocalEndToEndTest` checks which files are published and not what the POM says, whose row for
  `WorkflowsAgreementGatingTest` does not read how the site is assembled, and whose one non-functional test is
  `ConfigurationCacheReuseNonFunctionalTest`; the project site is checked only by the one-off commands of
  [`plan.md`, S9 — The project site](plan.md#s9--the-project-site), and its `404.html` is the WebTools page, retitled
  ([`plan.md`, File-by-file changes, The project site](plan.md#the-project-site-1)).
- **As built:**
  - `UmbrellaJarsIntegrationTest` has a third generated umbrella, whose javadoc jar leaves out one module's pages
    (`exclude("beta/**")`): the javadoc guard fails, naming `beta: beta/index.html is not in the javadoc jar`, and writes no
    report. Its module without source holds a `README.txt` in `src/main/kotlin`, and both guards pass with the same counts, so
    their `**/*.kt` filter leaves the file out;
  - `VerifyUmbrellaJarsComponentTest` has the javadoc task's case of the capped list: 25 modules with source and a jar of the
    root pages alone list 20 violations and end with `... and 6 more`;
  - `PublishToMavenLocalEndToEndTest` reads a published module's `.pom` and checks what `bottools.published-library` sets for
    every module (the inception year 2026, the project URL, the Apache 2.0 license's name and URL, the one developer
    `SpaSinghOut`, the SCM URL, connection and developer connection) and the name and description the module's own script
    sets;
  - `WorkflowsAgreementGatingTest` checks that the GitHub Pages workflow's "Assemble _site" step copies `docs/brand/` to
    `assets/brand/` and the Dokka output to `api/`;
  - the non-functional test `ProjectSiteAccessibilityNonFunctionalTest` reads `website/index.html` and `website/404.html`
    and checks that each page declares its language and has one `<main>` and a heading; that every image has an `alt`
    attribute and every button an accessible name; that every in-page link and every id an `aria-controls` names is on the
    page; and that every relative link names a file of the site or lies under `api/` or `assets/brand/`, which the
    GitHub Pages workflow supplies. An `api/<module>/` link passes only for a module with a Kotlin source file, and an
    `assets/brand/` link only when the file exists in `docs/brand/`. With no HTML parser on the classpath, the test reads the
    pages by their shape. `nonfunctionalTest` passes it the repository root and declares the site's pages, `docs/brand/` and
    the modules' Kotlin sources as inputs, with relative path sensitivity;
  - `website/404.html` holds its "Not found" message in an `<h1>` in place of a paragraph, with the same classes, so the page
    has a heading.
- **Reasoning:** each case checks a behaviour the plan's design sets and no planned test reached: the javadoc guard's failure
  in a real build and its capped list, the filter of the guards' sources, the published POM's metadata, the two folders the
  site's links take as published, and the targets, headings and controls a reader of the site relies on. S9's commands ran
  once, and a later edit to a page could break a link or an accessible name unseen; the non-functional test repeats them on
  every run of its task.
- **What that part of the plan was based on:** the Test plan's rows, which tested the guards' shared behaviour through the
  sources guard, and S9's one-off check of the site.

### 4.15 The Java floor check takes only a module's Kotlin files as its source

- **Departs from:** [`plan.md`, File-by-file changes, `build-logic/`](plan.md#build-logic), whose listing of
  `bottools.published-library.gradle.kts` passes `fileTree("src/main/kotlin")` to `registerVerifyJavaFloor` as the module's
  sources.
- **As built:** the plugin passes `fileTree("src/main/kotlin") { include("**/*.kt") }`, and the comment above it says that any
  other file in the folder is no source.
- **Reasoning:** `VerifyJavaFloor`'s own KDoc says that a module whose sources hold no file passes with a count of zero. With
  the unfiltered tree, a file that is not Kotlin, such as a `.gitkeep` in a module with no source yet, made the check fail
  with "no class to verify". With the filter, a `.gitkeep` in `bottools-http/src/main/kotlin` leaves
  `:bottools-http:verifyJavaFloor` passing, with zero classes checked.
- **What that part of the plan was based on:** the plan's listing, which took the folder to hold Kotlin files alone.

### 4.16 The root build script keeps the serialization compiler plugin on its classpath

- **Departs from:** [`plan.md`, File-by-file changes, Root](plan.md#root), whose root `build.gradle.kts` requests
  `id("org.jetbrains.kotlin.jvm") apply false` beside Dokka and no other Kotlin plugin.
- **As built:** the root `plugins` block also requests `id("org.jetbrains.kotlin.plugin.serialization") apply false`, and its
  comment says that Dokka and the two Kotlin Gradle plugins, Kotlin/JVM and the serialization compiler plugin, share one
  plugin classloader on the root classpath.
- **Reasoning:** the organisation's Dokka standard keeps the Kotlin plugins on the root project's plugin classpath with
  `apply false`, so that Dokka and the Kotlin Gradle plugins load in one classloader. `bottools-stats` applies the
  serialization compiler plugin, so the root declares it beside Kotlin/JVM; the versions come from the root settings, which
  `RootScriptsAgreementGatingTest` keeps equal to `build-logic`'s markers.
- **What that part of the plan was based on:** the gates findings, whose F5 states the rule for the Kotlin plugins on the
  root ([research, F5](research/documentation-abi-and-publishing-gates.md#3-findings)) and whose recommendation for the root
  names the Kotlin/JVM plugin alone
  ([research, §6](research/documentation-abi-and-publishing-gates.md#6-recommendation-for-this-repository)).

### 4.17 S8's mutations are undone from the checkout's files

- **Departs from:** [`plan.md`, S8 — The real build](plan.md#s8--the-real-build), whose clean copy gets a scratch repository
  of its own, and whose mutations are undone there with `git checkout -- . && git clean -fdq`, a clean `git status --short`
  being part of the check.
- **As built:** the copy is made as step 1 says, without a repository of its own. Each mutated file is restored by copying it
  back from the checkout, and the copy is then compared with the checkout file by file: after the last mutation the two
  differ only in three board files, which changed in the checkout while S8 ran. The two mutations whose row names
  more than one outcome, the undocumented class and the swallowed cancellation, run with `--continue`, so that every outcome
  shows.
- **Reasoning:** the copy's only purpose is to keep the checkout unmutated, and a comparison with the checkout shows the
  restore as surely as a repository's status would, without a commit of the change set in a scratch repository.
- **What that part of the plan was based on:** S8's own procedure; no research finding bears on it.

### 4.18 A snapshot publication is signed when a signing key is configured

- **Departs from:** [`plan.md`, S8 — The real build](plan.md#s8--the-real-build), whose step `publish` expects the signing
  tasks to be skipped and no `.asc` file to be written at `1.0.0-SNAPSHOT`, and the comment in
  [`plan.md`, File-by-file changes, `build-logic/`](plan.md#build-logic) on `signAllPublications()`, "signing is skipped for a
  -SNAPSHOT version; releases are signed".
- **As built:** S8's publication to a scratch Maven Local ran each module's `signMavenPublication` and wrote `.asc` files
  beside every artifact, because the machine it ran on configures a signing key in its user-level Gradle properties, outside
  the repository. With no key configured, as in the end-to-end publication test, which runs on a Gradle home of its own, a
  snapshot publication is unsigned and its signing tasks are skipped. The comment in `bottools.published-library.gradle.kts`
  says so; the plugin's behaviour is unchanged. Every other expectation of S8's `publish` step held (§3.3).
- **Reasoning:** signing a snapshot does no harm, and keeping `signAllPublications()` as it is keeps one signing path for
  snapshots and releases; the plan's expectation and the comment described a machine without a key.
- **What that part of the plan was based on:** the plan's reading of vanniktech's signing rule
  ([`plan.md`, Current state](plan.md#current-state)) as a skip at a snapshot version. The earlier findings it cites state
  the rule in full: signing is not required for a snapshot, and a configured key still signs it
  ([`../research/unreleased-build-consumption.md`, F4](../research/unreleased-build-consumption.md#3-findings)). The gates
  findings saw the signing task skipped on a machine with no key
  ([research, F4](research/documentation-abi-and-publishing-gates.md#3-findings)).

### 4.19 The landing page shows a dash for the API reference of the four modules with no source

- **Departs from:** [`plan.md`, File-by-file changes, The project site](plan.md#the-project-site-1), whose `index.html` lists
  the six artifacts with a link into the API reference and requires every relative link target to exist under `website/` or
  be supplied by `pages.yml`.
- **As built:** the API cell of `bottools-data-sqlite`, `bottools-http`, `bottools-stats` and `bottools-plugins` shows
  `&mdash;` in place of a link, as the umbrella's does. `bottools-core`, the one module with source, keeps its link.
- **Reasoning:** the four modules have no source, so their folders in the API reference are empty and a link to them would
  serve the 404 page, against the plan's rule that every relative link target exists.
- **What that part of the plan was based on:** the six-artifact layout of the page. The gates findings had observed that the
  aggregate holds an empty folder and no page for a module with no source
  ([research, F6](research/documentation-abi-and-publishing-gates.md#3-findings)).

### 4.20 The copied site assets and the Dokka theme name BotTools in their header comments

- **Departs from:** [`plan.md`, File-by-file changes, The project site](plan.md#the-project-site-1), where
  `website/assets/styles.css` and `website/assets/site.js` are copied from WebTools and only the 404 page's text names
  BotTools, and [`plan.md`, S6](plan.md#s6--modules-and-root-build), whose step `theme-assets` copies
  `docs/dokka/styles/dokka-styles.css` and checks its blob id against WebTools'.
- **As built:** the header comment of each of the three files names BotTools in place of WebTools, and the Dokka theme's
  header names `bottools.published-library` as the plugin that loads it. Nothing else in them differs from WebTools' files;
  the Dokka stylesheet's blob id is no longer WebTools'. The logo keeps its blob id.
- **Reasoning:** a header comment describes the file in the repository that holds it; WebTools' names there would send a
  reader to a project and a plugin this repository does not have.
- **What that part of the plan was based on:** the plan's copies of WebTools' files at a fixed commit, checked byte for byte
  so that the copy is known to be complete.

### 4.21 The CI workflow's artifact check lists only directories

- **Departs from:** [`plan.md`, File-by-file changes, Workflows](plan.md#workflows), whose `ci.yml` step "Check the six
  published artifacts" takes the version folder with `ls "$base/bottools"` and requires the listing to be one line.
- **As built:** the step takes the version folder with `find "$base/bottools" -mindepth 1 -maxdepth 1 -type d -printf
  '%f\n'`, so only directories are listed, and still requires one line. Its comment says why. The rest of the step is the
  plan's.
- **Reasoning:** Maven Local keeps `maven-metadata-local.xml` beside the version folder, so `ls` lists two lines and the count
  fails; the required Build check would fail on every run. A real publication to a scratch Maven Local shows both entries.
- **What that part of the plan was based on:** the plan's own text of the step, which assumed the artifact's folder held the
  version folder alone.

### 4.22 `CONTRIBUTING.md`'s Kotlin rules name the serialization compiler plugin's generated members

- **Departs from:** [`plan.md`, File-by-file changes, Repository files](plan.md#repository-files), whose *Kotlin* section of
  `CONTRIBUTING.md` names one cause of detekt's line "There were N compiler errors found during analysis": a language
  feature that exists only from Kotlin 2.5.
- **As built:** the section has one more rule: detekt analyses code without the kotlinx-serialization compiler plugin, so a
  direct call to a member that plugin generates, such as `Probe.serializer()`, is reported as a compiler error; the
  type-driven calls `Json.encodeToString(value)` and `Json.decodeFromString<T>(text)` are used instead.
  `SerializationLinkageTest` uses them, and the build's detekt output holds no such line.
- **Reasoning:** with `Probe.serializer()` in `SerializationLinkageTest`, `bottools-stats:detektTest` printed "There were 2
  compiler errors found during analysis", each an unresolved reference to `serializer`: the member exists only once the
  compiler plugin has run, and detekt's analysis does not run it. Its rules then analyse that file with reduced accuracy, as
  in a file that uses a feature of Kotlin 2.5, but the cause lies in the compiler plugin, not in the version skew.
- **What that part of the plan was based on:** the detekt findings
  ([research, F13 to F15](research/detekt-on-the-toolchain.md#3-findings)) and the research summary
  ([§1](research/README.md#1-static-analysis-with-detekt)), which name a language feature that exists only from Kotlin 2.5
  and an unresolvable classpath class as the causes of the line, and not a compiler plugin's generated members.

### 4.23 The parent documents and their superseded copies name no commit from before the history rewrite

- **Departs from:** [`plan.md`, S14 — The parent documents](plan.md#s14--the-parent-documents), whose check expects each
  superseded copy to equal `main`'s version of its document apart from its "Superseded by" note, its rewritten relative links
  and the "GitHub Pages" wording, and whose list of changes to the current `architecture.md` and `roadmap.md` names no change
  to their header lines.
- **As built:** in both superseded copies, every commit id from before the history rewrite reads "a commit from before the
  history rewrite" (in the architecture, the branch, its tip, the two baselines and the commit whose parent the legacy data
  was copied from; in the roadmap, the branch), and the pre-rewrite repository is named "its legacy name". The current
  `architecture.md` and `roadmap.md` carry the same wording in place of the same five commit ids, which `main` still holds
  there. Nothing else in the copies departs from `main`.
- **Reasoning:** a commit id from before the history rewrite resolves in no repository that is still public, and the
  repository that holds those commits is private; the documents name neither. The superseded copies and the current documents
  use one wording, so a reader comparing them meets the same text. The planning documents committed earlier that still name
  such ids are [#60](https://github.com/SpartanLaboratories/KotlinBottools/issues/60)'s
  ([consequences, §6](consequences.md#6-follow-ups)).
- **What that part of the plan was based on:** `main`'s versions of the two documents, which the plan's check compares the
  copies with, and the plan's list of the parent documents' changes, which named only the "under its legacy name" lines.
