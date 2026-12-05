# Phase 1 — Build skeleton: as built

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#3](https://github.com/SpartanLaboratories/KotlinBottools/issues/3),
  *"Phase 1 — Build skeleton: multi-module build, conventions, CI and repository scaffolding"*, a sub-issue of
  [#1](https://github.com/SpartanLaboratories/KotlinBottools/issues/1).
- **Plan:** [`plan.md`](plan.md).
- **Consequences:** [`consequences.md`](consequences.md).

---

## Deviations from the plan

### The gating tasks' inputs include the `build-logic` build's own two scripts

- **Departs from:** [`plan.md`, File-by-file changes, `build-logic/`](plan.md#build-logic), where `readsRootScripts()`
  declares five inputs, all outside `build-logic`: `../settings.gradle.kts`, `../build.gradle.kts`,
  `../bottools*/build.gradle.kts`, `../gradle/libs.versions.toml` and `../.github/workflows/*.yml`.
- **As built:** `readsRootScripts()` in `build-logic/build.gradle.kts` declares those five and two more,
  `build-logic/settings.gradle.kts` and `build-logic/build.gradle.kts`. The function is used by `gatingTest` and `test`.
- **Reasoning:** the gating tests read both files. The root-scripts agreement test compares the plugin versions of the
  root settings with the marker dependencies in `build-logic/build.gradle.kts`, and the plugins test reads the build's
  name from `build-logic/settings.gradle.kts` ([`plan.md`, Test plan, `build-logic`](plan.md#build-logic-1)). A file a
  test reads is an input of the task that runs it; left undeclared, an edit to either file would not by itself make
  Gradle run the gating tests again on a machine that has already run them.
- **What that part of the plan was based on:** WebTools' `build-logic/build.gradle.kts`, which the plan adapts
  ([`plan.md`, The test sets and their tasks](plan.md#the-test-sets-and-their-tasks)); its own function of the same role
  declares the build's `build.gradle.kts` as an input.

### The three `registerVerify…` functions are built with their tasks, not in the step `constants`

- **Departs from:** [`plan.md`, S3 — build-logic foundation](plan.md#s3--build-logic-foundation), whose step `constants`
  writes all of `BotToolsBuild.kt` and passes the component test of every behaviour the Test plan names for it, before
  the steps `floor`, `logging` and `metadata` write the task types.
- **As built:** the step `constants` writes `BotToolsBuild.kt` without `registerVerifyJavaFloor`,
  `registerVerifyNoLoggingBackend` and `registerVerifyReleasableMetadata`, with the tests of everything else in it. Each
  of the three functions, and the component test that it wires its task's inputs, is added in the step that writes the
  task it registers: `floor`, `logging` and `metadata`. The file and its tests are the plan's once those steps end.
- **Reasoning:** each function returns a task type (`VerifyJavaFloor`, `VerifyNoLoggingBackend`,
  `VerifyReleasableMetadata`) that the later step writes, and those task files use `BotToolsBuild` in turn
  ([`plan.md`, File-by-file changes, `build-logic/`](plan.md#build-logic)). With the three functions in it,
  `BotToolsBuild.kt` does not compile at the step `constants`, and the order of the steps cannot be reversed.
- **What that part of the plan was based on:** the step table of the stage itself; no research finding or section of
  the parent design bears on the order of the steps.

### The umbrella-jar scan sorts the source files into their modules

- **Departs from:** [`plan.md`, File-by-file changes, `build-logic/`](plan.md#build-logic), where `UmbrellaJarScan` has
  three functions, `entries`, `sources` and `javadoc`, and each of the two tasks builds its map of module to source
  paths itself at execution.
- **As built:** `UmbrellaJarScan` has a fourth function,
  `moduleSources(rootDirectory, modules, sourceFiles): Map<String, List<String>>`, which sorts the source files into
  their modules by folder and returns each module's paths relative to its `src/main/kotlin` folder. Both
  `VerifyUmbrellaSourcesJar` and `VerifyUmbrellaJavadocJar` call it. The tasks' inputs, their output and what they
  check are the plan's.
- **Reasoning:** the two tasks need the same map from the same inputs. Built in each task, the same lines would stand
  twice and could be tested only through a task. As one function of the scan it is written once, touches no Gradle
  API like the rest of the scan, and has component tests of its own.
- **What that part of the plan was based on:** the design of the umbrella's jars
  ([`plan.md`, The umbrella and its strict pins](plan.md#the-umbrella-and-its-strict-pins)), which sets what each task
  checks and where its expectation comes from; no research finding bears on where the map is built.

### The integration and non-functional tests reach the plugins through TestKit's injected classpath

- **Departs from:** [`plan.md`, S4 — The convention plugins](plan.md#s4--the-convention-plugins), where a generated
  project applies the plugin under test through a composite that includes a copy of the `build-logic` sources
  (`BuildLogicSource`), for every TestKit test of the stage; the stage's check repeats it ("every generated project
  applies the plugins through the composite").
- **As built:** the integration and non-functional tests run their generated projects with TestKit's injected plugin
  classpath (`NestedBuild`'s default, `GradleRunner.withPluginClasspath()`). Only the end-to-end tests copy the
  `build-logic` sources into a generated composite and build them there. `build-logic/build.gradle.kts` is unchanged:
  `integrationTest` and `nonfunctionalTest` receive the two TestKit properties, and `e2eTest` alone also receives the
  source directory and declares `src/main` as an input.
- **Reasoning:** the plugin under test is the one in the working tree either way, since the injected classpath is the
  output of this build's own `main` source set with its runtime classpath, which holds the same Kotlin, Dokka and
  detekt plugins a composite would resolve. The included-build path has its own end-to-end test
  ([`plan.md`, Test plan, `build-logic`](plan.md#build-logic-1)), so nothing is left unproven. A composite for every
  integration test would compile the copied `build-logic` in each generated build and would need the source directory
  and the sources added to two more tasks.
- **What that part of the plan was based on:** WebTools' test harness, which the plan adapts
  ([`plan.md`, The test sets and their tasks](plan.md#the-test-sets-and-their-tasks)); there the injected classpath is
  the default of the nested builds and the copied sources serve the end-to-end tests.

### Without the detekt configuration file, detekt fails rather than running without the rule

- **Departs from:** [`plan.md`, Test plan, `build-logic`](plan.md#build-logic-1), whose row for
  `DetektSuspendFunSwallowedCancellationIntegrationTest` says that with `config/detekt/detekt.yml` absent the rule does
  not run.
- **As built:** with the file absent, `detektMain` and the plain `detekt` task fail with "Path '…/detekt.yml' passed to
  --config does not exist.", because `bottools.kotlin-library` passes the file's path to detekt whether or not it exists.
  The test asserts that failure and that the rule is not reported. A further generated project holds the file with the
  rule switched off (`active: false`, detekt's default); there `check` passes and the rule is not reported. The two
  together show that the file is required and that its one override is what switches the rule on.
- **Reasoning:** the test's purpose, proving the configuration file's role, stands; the absent file alone cannot show
  the override's part, because detekt stops before any rule runs.
- **What that part of the plan was based on:** the detekt findings
  ([research](research/detekt-on-the-toolchain.md)), which establish that the rule is inactive by default and that the
  file's override activates it; they do not say how the Gradle plugin treats a configured path that does not exist.

### The release-version case gives the release version to the metadata check alone

- **Departs from:** [`plan.md`, Test plan, `build-logic`](plan.md#build-logic-1), whose row for
  `ReleasableMetadataIntegrationTest` says that the check fails at a release version with a `-SNAPSHOT` dependency, in
  a generated umbrella-shaped build.
- **As built:** a generated module cannot be published at a release version. `bottools.published-library` sets the
  published coordinates to `BotToolsBuild.VERSION`, and the publishing plugin refuses a second setting ("The value for
  extension 'mavenPublishing' property … is final and cannot be changed any further"). The test therefore sets only the
  check's `publishedVersion` to `1.0.0`, while the umbrella stays at `1.0.0-SNAPSHOT`. It asserts that the check fails
  on each pinned module's snapshot version, and that it also reports the component's version as not the published one.
- **Reasoning:** the case still runs the real task in a real build over the metadata Gradle wrote, so the snapshot
  rule is shown end to end; the version mismatch beside it is the price of not changing the plugin. The check's
  component tests cover the snapshot rule alone on fixtures.
- **What that part of the plan was based on:** the design of the umbrella and its strict pins
  ([`plan.md`, The umbrella and its strict pins](plan.md#the-umbrella-and-its-strict-pins)), which sets the check's
  rules; it does not say how a generated build reaches a release version, and the shared version is set once, in
  `BotToolsBuild.VERSION`, by design.

### The Dokka aggregation end-to-end test is written in S6, after the root build script

- **Departs from:** [`plan.md`, S4 — The convention plugins](plan.md#s4--the-convention-plugins), whose step
  `e2e-and-cache-tests` holds the end-to-end tests of the Test plan, `DokkaAggregationEndToEndTest` among them.
- **As built:** `DokkaAggregationEndToEndTest` is written in S6, right after the step `root` writes the root
  `build.gradle.kts`. S4's step `e2e-and-cache-tests` holds the other three end-to-end tests and the configuration-cache
  test, and ends when they pass.
- **Reasoning:** the test reads the real root script's Dokka block and its `verifyDocsAggregate` task from the
  repository root ([`plan.md`, Test plan, `build-logic`](plan.md#build-logic-1)), and S6 writes that script; until then
  the root script is the earlier build's, so the test could not pass in S4. The other tests of the step read only
  `build-logic`.
- **What that part of the plan was based on:** the stage table ([`plan.md`, The stages](plan.md#the-stages)), which
  places every end-to-end test with the convention plugins; no research finding bears on the order.

### The build-logic plugins gating test is written in S7

- **Departs from:** [`plan.md`, Test plan, `build-logic`](plan.md#build-logic-1), which holds
  `BuildLogicPluginsGatingTest` (both convention plugin ids exist as files, `bottools.published-library` applies
  `bottools.kotlin-library`, the build identity is `bottools-build-logic`) while no stage of
  [`plan.md`, The stages](plan.md#the-stages) writes it.
- **As built:** it is written in [S7](plan.md#s7--the-umbrella), beside `RootScriptsAgreementGatingTest`, which S7
  writes. Until then `build-logic` has no gating test, and its `gatingTest` task, which fails on an empty run, is not
  run on its own; `test` runs the gating, component and deterministic packages together and passes.
- **Reasoning:** the stage table gives the test no place. The two gating tests are written together, so
  `gatingTest` gains both at once and S7's check runs it.
- **What that part of the plan was based on:** the stage table, which places `RootScriptsAgreementGatingTest` in S7
  and `WorkflowsAgreementGatingTest` in S10, and no gating test in S3 or S4.

### The gating tasks' inputs include the detekt configuration, the markers and the convention plugin files

- **Departs from:** [`plan.md`, File-by-file changes, `build-logic/`](plan.md#build-logic), where `readsRootScripts()`
  declares the root scripts, the modules' build files, the version catalog and the workflows as the gating tasks'
  inputs.
- **As built:** `readsRootScripts()` in `build-logic/build.gradle.kts` also declares `config/detekt/detekt.yml`, the
  folder `bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation` and `build-logic`'s own
  `src/main/kotlin/*.gradle.kts`. The function is used by `gatingTest` and `test`.
- **Reasoning:** the gating tests read these files: `RootScriptsAgreementGatingTest` checks that the detekt
  configuration activates the rule and that `BotToolsBuild.EXPERIMENTAL_MARKER` names an existing file and package, and
  `BuildLogicPluginsGatingTest` reads the two convention plugin files. A file a test reads is an input of the task that
  runs it; left undeclared, a change to one of them would not by itself make Gradle run the gating tests again.
- **What that part of the plan was based on:** WebTools' `build-logic/build.gradle.kts`, which the plan adapts, and
  the Test plan's rows for the two gating tests, which name what they read.

### A snapshot publication is signed when a signing key is configured

- **Departs from:** [`plan.md`, S8 — The real build](plan.md#s8--the-real-build), whose step `publish` expects the signing
  tasks to be skipped and no `.asc` file to be written at `1.0.0-SNAPSHOT`, and the comment in
  [`plan.md`, File-by-file changes, `build-logic/`](plan.md#build-logic) on `signAllPublications()`, "signing is skipped for
  a -SNAPSHOT version; releases are signed".
- **As built:** S8's publication to a scratch Maven Local ran each module's `signMavenPublication` and wrote `.asc`
  files beside every artifact, because the machine it ran on configures a signing key in its user-level Gradle
  properties, outside the repository. With no key configured, as in the end-to-end publication test, which runs on a
  Gradle home of its own, a snapshot publication is unsigned and its signing tasks are skipped. The comment in
  `bottools.published-library.gradle.kts` now says so; the plugin's behaviour is unchanged. Every other expectation of
  S8's `publish` step held: six artifact folders with their five files each, ten `strictly` pins in the umbrella's
  module metadata and none in its POM.
- **Reasoning:** signing a snapshot does no harm, and keeping `signAllPublications()` as it is keeps one signing path
  for snapshots and releases; the plan's expectation and the comment described a machine without a key.
- **What that part of the plan was based on:** the publishing findings on vanniktech's signing
  ([research](research/documentation-abi-and-publishing-gates.md)), read for a machine and a CI runner with no key.

### The parent documents and their superseded copies name no commit from before the history rewrite

- **Departs from:** [`plan.md`, S14 — The parent documents](plan.md#s14--the-parent-documents), whose check expects each
  superseded copy to equal `main`'s version of its document apart from its "Superseded by" note, its rewritten relative
  links and the "GitHub Pages" wording, and whose list of changes to the current `architecture.md` and `roadmap.md` names
  no change to their header lines.
- **As built:** in both superseded copies, every commit id from before the history rewrite reads "a commit from before
  the history rewrite" (in the architecture, the branch, its tip, the two baselines and the commit whose parent the legacy
  data was copied from; in the roadmap, the branch), and the pre-rewrite repository is named "its legacy name". The
  current `architecture.md` and `roadmap.md` carry the same wording in place of the same five commit ids, which `main`
  still holds there. Nothing else in the copies departs from `main`.
- **Reasoning:** a commit id from before the history rewrite resolves in no repository that is still public, and the
  repository that holds those commits is private; the documents name neither. The superseded copies and the current
  documents use one wording, so a reader comparing them meets the same text.
- **What that part of the plan was based on:** `main`'s versions of the two documents, which the plan's check compares
  the copies with, and the plan's list of the parent documents' changes, which named only the "under its legacy name"
  lines.

### The CI workflow's artifact check lists only directories

- **Departs from:** [`plan.md`, File-by-file changes, Workflows](plan.md#workflows), whose `ci.yml` step "Check the six
  published artifacts" takes the version folder with `ls "$base/bottools"` and requires the listing to be one line.
- **As built:** the step takes the version folder with `find "$base/bottools" -mindepth 1 -maxdepth 1 -type d -printf
  '%f\n'`, so only directories are listed, and still requires one line. Its comment says why. The rest of the step is the
  plan's.
- **Reasoning:** Maven Local keeps `maven-metadata-local.xml` beside the version folder, so `ls` lists two lines and the
  count fails; the required Build check would fail on every run. This was confirmed against a real publication to a
  scratch Maven Local.
- **What that part of the plan was based on:** the plan's own text of the step, which assumed the artifact's folder held
  the version folder alone.

### The landing page shows a dash for the API reference of the four modules with no source

- **Departs from:** [`plan.md`, File-by-file changes, The project site](plan.md#the-project-site), whose `index.html`
  lists the six artifacts with a link into the API reference and requires every relative link target to exist under
  `website/` or be supplied by `pages.yml`.
- **As built:** the API cell of `bottools-data-sqlite`, `bottools-http`, `bottools-stats` and `bottools-plugins` shows
  `&mdash;` in place of a link, as the umbrella's already did. `bottools-core`, the one module with source, keeps its
  link.
- **Reasoning:** the four modules have no source, so their folders in the API reference are empty and a link to them
  would serve the 404 page, against the plan's rule that every relative link target exists.
- **What that part of the plan was based on:** the six-artifact layout of the page, written before the API reference
  of an empty module had been seen.

### The Java floor check's failure path has an integration test

- **Departs from:** [`plan.md`, Test plan, `build-logic`](plan.md#build-logic-1), which names no integration test of
  `verifyJavaFloor`'s failure path, while [`plan.md`, S8 — The real build](plan.md#s8--the-real-build) says that path
  "is proved by the TestKit tests on generated jars".
- **As built:** the integration test `JavaFloorCheckIntegrationTest` (five tests) runs `check` on generated published
  modules: a module within the floor passes and writes the report, and a `runtimeOnly` file dependency holding a
  header-only class of major 66 (Java 22) fails `check` at `verifyJavaFloor`, naming the entry and its version, with no
  report written. The module's own classes above the floor and a library variant declaring another Java version stay
  with the component tests and the integration test `PublishedJvmVersionAttributeIntegrationTest`, since the
  convention, which sets the toolchain, the JVM target and the attribute, cannot produce them.
- **Reasoning:** S8 relies on a TestKit proof that no planned test gave. The dependency is `runtimeOnly` so that it
  is on the runtime classpath the check reads and off the compile classpath, whose readers would reject a header-only
  class before the check runs.
- **What that part of the plan was based on:** S8's row for the floor check, which does not mutate the real build and
  defers the failure path to TestKit.

### The logging check's registration tests are integration tests

- **Departs from:** [`plan.md`, Test plan, `build-logic`](plan.md#build-logic-1), whose component row for
  `VerifyNoLoggingBackendComponentTest` includes that `registerVerifyNoLoggingBackend` wires the runtime classpath's
  artifact files and their coordinates and that a second registration throws `InvalidUserDataException`.
- **As built:** the five registration tests are the integration test `VerifyNoLoggingBackendRegistrationIntegrationTest`,
  unchanged in what they assert: the task's name and group, the resolved files, their coordinates, the default barred
  list and the report's path, a file from no module, a backend among the resolved modules, and a second registration.
  The component test `VerifyNoLoggingBackendComponentTest` keeps the nine tests of the task's action.
- **Reasoning:** the registration tests resolve a real `runtimeClasspath` from jars and POMs published to a Maven
  repository in a local folder, and share a Gradle home outside the test's temporary directory: they cross the boundary
  of the component they test, which is what the integration tests cover.
- **What that part of the plan was based on:** the plan's grouping of each task's tests in one component test class.

### The build-logic component tests that use a temporary directory stay component tests

- **Departs from:** [`plan.md`, Test plan](plan.md#test-plan), which takes its sets from the organisation's testing
  standard, where a component test checks isolated behaviour with no external side effects.
- **As built:** the `build-logic` component tests that write and read files in a JUnit temporary directory (the scans'
  tests over generated jars, class directories and metadata files, and the task tests on a `ProjectBuilder` project)
  stay in the component tests, as the plan placed them.
- **Reasoning:** each temporary directory is private to its test and deleted after it; nothing is shared and nothing
  reaches the network, so the tests stay isolated and repeatable. The scans read files by nature, so a test of a scan
  writes the files it reads. The maintainer decided to keep them where they are.
- **What that part of the plan was based on:** the Test plan's rows, which place these tests in the component set.

### The scans' pure helpers have deterministic tests

- **Departs from:** [`plan.md`, Test plan, `build-logic`](plan.md#build-logic-1), whose one deterministic test is
  `BotToolsBuildDeterministicTest` with six tests.
- **As built:** three deterministic tests cover the scans' pure functions, beside their component tests, which are
  unchanged: `ReleasableMetadataScanDeterministicTest` (`ReleasableMetadataScan.tagViolation` and `MetadataScan.plus`),
  `UmbrellaJarScanDeterministicTest` (`UmbrellaJarScan.moduleSources`, `sources` and `javadoc`, over paths that are
  never opened) and `JavaFloorScanDeterministicTest` (`FloorScan.plus`). `BotToolsBuildDeterministicTest` has a seventh
  test, that release 5 maps to major 49 and an older release is rejected, and the component test
  `LoggingBackendScanComponentTest` has a case for coordinates without a group and a module name.
- **Reasoning:** these functions map input to output with no side effect, which is what the deterministic tests cover;
  the added cases cover the documented edges of `classFileMajor` and `barredBy` that no test reached.
- **What that part of the plan was based on:** the Test plan's rows, which covered the scans through component tests
  alone.

### No gating test covers the stability markers or the build-logic units

- **Departs from:** [`plan.md`, The test sets and their tasks](plan.md#the-test-sets-and-their-tasks), which takes the
  organisation's seven sets, where the gating tests cover the new and changed classes before each commit.
- **As built:** no gating test is added for `@SupportedExtension` and `@ExperimentalBotToolsApi` or for the
  `build-logic` units; the gating tests are the plan's three.
- **Reasoning:** each build's `test` task, which runs the gating, component and deterministic tests together, is the
  check run before each commit, and the markers' component tests cover them. The maintainer decided so.
- **What that part of the plan was based on:** the Test plan's rows, which give the gating set to the agreement checks
  between the build's files alone.

### The javadoc guard's failure paths and the site's accessibility have tests of their own

- **Departs from:** [`plan.md`, Test plan, `build-logic`](plan.md#build-logic-1), whose row for
  `UmbrellaJarsIntegrationTest` makes only the sources guard fail, whose row for `VerifyUmbrellaJarsComponentTest`
  names no capped violation list, and whose one non-functional test is `ConfigurationCacheReuseNonFunctionalTest`;
  the project site is checked only by [`plan.md`, S9 — The project site](plan.md#s9--the-project-site)'s one-off
  commands.
- **As built:**
  - the integration test `UmbrellaJarsIntegrationTest` has a third generated umbrella, whose javadoc jar leaves out
    one module's pages (`exclude("beta/**")`): the javadoc guard fails, naming `beta: beta/index.html is not in the
    javadoc jar`, and writes no report;
  - the component test `VerifyUmbrellaJarsComponentTest` has the javadoc task's case of the capped list: 25 modules
    with source and a jar of the root pages alone list 20 violations and end with `... and 6 more`;
  - the non-functional test `ProjectSiteAccessibilityNonFunctionalTest` reads `website/index.html` and
    `website/404.html` and checks that each page declares its language and has one `<main>`, that every image has an
    `alt` attribute, that every button has an accessible name, that every in-page link has its target on the page,
    and that every relative link names a file of the site or lies under `api/` or `assets/brand/`, which the GitHub
    Pages workflow supplies. With no HTML parser on the classpath, it reads the pages by their shape.
  - In `build-logic/build.gradle.kts`, `nonfunctionalTest` passes the repository root to its tests and declares the
    site's `*.html` pages as inputs, with relative path sensitivity.
- **Reasoning:** the javadoc guard had no failing case in a real build and its capped list no test, though both
  are behaviours of the plan's design. The site's pages had no repeatable check: S9's commands ran once, and a later
  edit to a page could break a link or an accessible name unseen. The maintainer decided to add the three.
- **What that part of the plan was based on:** the Test plan's rows, which tested the guards' shared behaviour through
  the sources guard, and S9's check of the site.

### The Java floor check takes only a module's Kotlin files as its source

- **Departs from:** [`plan.md`, File-by-file changes, `build-logic/`](plan.md#build-logic), whose listing of
  `bottools.published-library.gradle.kts` passes `fileTree("src/main/kotlin")` to `registerVerifyJavaFloor` as the
  module's sources.
- **As built:** the plugin passes `fileTree("src/main/kotlin") { include("**/*.kt") }`, and the comment above it says
  that any other file in the folder is no source.
- **Reasoning:** `VerifyJavaFloor`'s own KDoc says that a module whose sources hold no file passes with a count of
  zero. With the unfiltered tree, a file that is not Kotlin, such as a `.gitkeep` in a module with no source yet, made
  the check fail with "no class to verify". A `.gitkeep` in `bottools-http/src/main/kotlin` now leaves
  `:bottools-http:verifyJavaFloor` passing, with zero classes checked.
- **What that part of the plan was based on:** the plan's listing, which took the folder to hold Kotlin files alone.

### The test support classes have component tests of their own

- **Departs from:** [`plan.md`, Test plan, `build-logic`](plan.md#build-logic-1), which describes the test support
  classes under `support/bottools/buildlogic/` and names no test of them.
- **As built:** four component tests cover support classes: `JarClassesComponentTest` (the class-file versions,
  multi-release entries and entry names of a written jar), `ModuleMetadataComponentTest` (the variants, lookups and
  JVM version attribute of a written metadata file), `NestedBuildEnvironmentComponentTest` (the variables removed from
  a nested build's environment) and `TestReportsComponentTest` (the class names read from JUnit XML reports).
- **Reasoning:** the integration and end-to-end tests draw their conclusions through these classes, so a fault in one
  would pass or fail those tests for the wrong reason. The maintainer agreed each test as it was written.
- **What that part of the plan was based on:** the harness adapted from WebTools, whose support classes the plan takes
  as given.

### The umbrella's guards, the published POM and the project site have further tests

- **Departs from:** [`plan.md`, Test plan, `build-logic`](plan.md#build-logic-1), whose rows hold none of the cases
  below, and [`plan.md`, File-by-file changes, The project site](plan.md#the-project-site), whose `404.html` is the
  WebTools page, retitled.
- **As built:**
  - the integration test `UmbrellaJarsIntegrationTest` puts a `README.txt` in the `src/main/kotlin` of the generated
    module without source; both guards still pass with the same counts, so their `**/*.kt` filter leaves the file out;
  - the end-to-end test `PublishToMavenLocalEndToEndTest` reads a published module's `.pom` and checks what
    `bottools.published-library` sets for every module (the inception year 2026, the project URL, the Apache 2.0
    license's name and URL, the one developer `SpaSinghOut`, the SCM URL, connection and developer connection) and the
    name and description the module's own script sets;
  - the non-functional test `ProjectSiteAccessibilityNonFunctionalTest` accepts an `api/<module>/` link only when the
    module has a Kotlin source file, resolves `assets/brand/` to `docs/brand/` and requires the file there, and checks
    that each page has a heading and that every id an `aria-controls` names is on the page. Its task also takes
    `docs/brand/` and the modules' Kotlin sources as inputs;
  - the gating test `WorkflowsAgreementGatingTest` checks that the GitHub Pages workflow's "Assemble _site" step
    copies `docs/brand/` to `assets/brand/` and the Dokka output to `api/`, the two folders the site test takes as
    published;
  - `website/404.html` holds its "Not found" message in an `<h1>` in place of a paragraph, with the same classes, so
    the page has a heading.
- **Reasoning:** each case checks a behaviour the plan's design sets and no test reached: the filter of the guards'
  sources, the published POM's metadata, the targets of the site's links as the publication supplies them, and the
  headings and controls a screen reader relies on. The maintainer decided to add them.
- **What that part of the plan was based on:** the Test plan's rows and S9's one-off check of the site's links.
