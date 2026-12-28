# Plan: the library on the organization's JVM build framework

- **Covers:** [SpartanLaboratories/KotlinBottools#89](https://github.com/SpartanLaboratories/KotlinBottools/issues/89),
  "Move the build onto the organization's JVM build framework (SpartanLabsBuildFramework 1.0.0)". The landing also closes
  [#102](https://github.com/SpartanLaboratories/KotlinBottools/issues/102) and
  [#79](https://github.com/SpartanLaboratories/KotlinBottools/issues/79).
- **Architecture:** [`../94-bottools-and-magicbot/architecture.md`](../94-bottools-and-magicbot/architecture.md#101-the-units-in-order),
  unit `library-on-the-framework`.
- **Branch:** `feat/issue-89-library-on-the-framework`.
- **What this plans:** the build of this library takes what the published build framework gives, and keeps what is its own.
- **Status:** planning only.
- **Target version:** `1.0.0-SNAPSHOT`, unchanged.

## Requirements

### Goals

1. The build stops keeping its own copies of what the framework publishes, and takes them from it: the framework
   `1.0.1` (the catalog and the plugins `build-jvm-library` and `build-publishing` under
   `io.github.spartanlaboratories`) and `markers-core` `1.0.0`.
2. The Java-floor check holds the classes under `META-INF/versions/N/` to the floor, unless `N` is a release above it
   (#102). The framework's check does this; no code of this repository is written for it.
3. The POM's SCM connection is `https` (#79). The framework's POM does this.
4. One convention plugin stays in `build-logic`, `bottools.published-library`. It applies both framework plugins and
   holds the values the six modules share, the skip of the three test-fixtures variants and
   `verifyNoPublishedTestFixtures`. A module states its name, its description and what it alone needs.
5. The framework's defaults are taken for the licence's name, the "View source" links (`HEAD`) and the developer
   connection. The modules' POM names stay stated.
6. `release.yml` has the shape of the framework's own caller of the organization's shared release workflow, with all six
   modules as the default.
7. A test of the build goes only where the framework proves the same thing. What tests this repository's scripts,
   workflows, skip, check, detekt overrides, strict-pin consumer and site stays, with the harness it needs.
8. The group and the version stand once, in the root's `gradle.properties`, and "Versioning" in `CONTRIBUTING.md` names
   that file.
9. What detekt `2.0.0-alpha.7` newly reports in test code is fixed in the test code. No rule is loosened for it.
10. The KDoc of `EventLog` that Logback `1.6.8` makes untrue is corrected, and the test that rests on the old output
    expects a number and a boolean.
11. "Publishing" in `CONTRIBUTING.md` holds no publish by hand and no hand check of the Kotlin version. Of snapshots it
    says what holds: none has been published, none is published by hand, a later roadmap step publishes them from the
    default branch, and until then a consumer builds against a checkout.
12. The annotation `com.spartanlabs.bottools.annotation.SupportedExtension` is deleted, with no alias.
13. The README, `CONTRIBUTING.md` and `[Unreleased]` in `CHANGELOG.md` are up to date.
14. The rule in `CONTRIBUTING.md` on Dokka's pull request 4628 goes: the framework's Dokka, `2.3.1`, carries it.
15. The library stays at `1.0.0-SNAPSHOT`. The four required checks of `main` keep their names: "Secret scan
    (gitleaks)", "Build (gradlew build)", "API docs (Dokka)" and "build-logic (TestKit)".

### Acceptance

1. `./gradlew build` passes, and `./gradlew -p build-logic test integrationTest e2eTest nonfunctionalTest` passes.
2. The published files differ from the baseline's only as listed below. Both sets are made with
   `./gradlew publishToMavenLocal -Dmaven.repo.local=<folder>`, once in a checkout of `576a1bd` and once on the branch,
   and compared module by module: the file names, the text of each POM and `.module` file, and each jar entry by entry.
   The two sets hold the same files, none added and none missing.

   | Published file | The only differences |
   |---|---|
   | every POM | licence name `The Apache License, Version 2.0` to `Apache-2.0`, its url to `https://www.apache.org/licenses/LICENSE-2.0.txt`, its distribution to `repo`; SCM connection `scm:git:git://github.com/…` to `scm:git:https://github.com/SpartanLaboratories/KotlinBottools.git`; SCM url without its trailing slash; `kotlin-stdlib` `2.5.0-RC` to `2.5.0` |
   | every `.module` | `kotlin-stdlib` `2.5.0`; the size and hash fields of a jar that changes follow it |
   | `bottools-core`'s POM | gains `io.github.spartanlaboratories:markers-core-jvm:1.0.0`, scope `compile` |
   | `bottools-core`'s `.module` | gains `io.github.spartanlaboratories:markers-core` `1.0.0` in its API and runtime variants |
   | `bottools-core`'s jar | loses `SupportedExtension.class`; `TextCodec.class` and `TextParser.class` change |
   | the sources jars of `bottools-core` and `bottools` | lose `SupportedExtension.kt`; `TextCodec.kt` and `TextParser.kt` change |
   | the javadoc jars of `bottools-core` and `bottools` | the page of `SupportedExtension` goes; "View source" links read `blob/HEAD` in place of `blob/main`; `@SupportedExtension` on `TextCodec` and `TextParser` is plain text in place of a link; one rendering change of Dokka `2.3.1` in `RecordedTime.At` |
   | the classes jars of the modules with no source, and the umbrella's | none |

   The footer, the style sheet and the logo of the pages are as before, and so is the root's aggregated index page.

   A consumer on Kotlin 2.4.21, in a build outside the checkout, compiles against the branch's set, also where it marks an
   interface of its own with `@SupportedExtension`.
3. `git diff 576a1bd -- '*/api/*.api'` shows the three lines of the old marker removed from
   `bottools-core/api/bottools-core.api`, and nothing else.
4. `bottools-core`'s `test` runs 776 cases (782 on the baseline, less the six of `SupportedExtensionTest`), none failed
   and none skipped. Among them, and in the linkage tests of `bottools-data-sqlite` and `bottools-stats`, the tests that
   rest on a pin pass: `TextCodecsDurationDeterministicTest`, `TextCodecsDurationTest`, `TextParserLinkageTest`,
   `ResultHelpersLinkageTest`, `JdaKtxLinkageTest`, `SerializationLinkageTest` and `EventLogTest`.
5. The following command prints nothing. On `576a1bd` it matches the scripts, the sources, the tests, the workflow and
   the documents that this plan changes or deletes, and no other file.

   ```bash
   git grep -nE 'bottools\.kotlin-library|BotToolsBuild\.(GROUP|VERSION|JDK_TOOLCHAIN|JAVA_FLOOR|TEST_PACKAGE_ROOT|TEST_SETS|LOGBACK_VERSION|JUNIT_BOM_VERSION|DOKKA_PUBLICATION_TASK|VERIFY_JAVA_FLOOR_TASK|VERIFY_NO_LOGGING_BACKEND_TASK|VERIFY_RELEASABLE_METADATA_TASK|classFileMajor|registerTestSetTasks|registerVerifyJavaFloor|registerVerifyNoLoggingBackend|registerVerifyReleasableMetadata)\b|bottools\.releaseTag|2\.5\.0-RC|2\.0\.0-alpha\.6|\b1\.6\.7\b|\b5\.11\.4\b|\b2\.3\.0\b|bottools[./]annotation[./]SupportedExtension' -- . ':!docs/plans' ':!docs/dashboards'
   ```
6. The `Release` workflow's rehearsal passes on this change's own pull request, which changes both files the workflow
   watches, so that run is the workflow's first. It warns once for each of the six artifacts that "a SNAPSHOT version is
   never released"
   ([`library-rehearse.yml`](https://github.com/SpartanLaboratories/.github/blob/main/.github/workflows/library-rehearse.yml):
   a rehearsal warns of it, a publish stops). It is no required check.

## Current state

### The baseline

The baseline is `576a1bd`, the head of `main`. There `./gradlew build` passes,
`./gradlew -p build-logic test integrationTest e2eTest nonfunctionalTest` passes, and `bottools-core` runs 782 test cases.

### The build today

- Plugin versions stand in [`settings.gradle.kts`](../../../settings.gradle.kts) (lines 5 to 9) and again, with three
  more, in [`build-logic/build.gradle.kts`](../../../build-logic/build.gradle.kts) (lines 14 to 20).
- [`bottools.kotlin-library`](https://github.com/SpartanLaboratories/KotlinBottools/blob/576a1bda22baf54300d46401f62c2e2deb00a9df/build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts)
  holds the compiler, the API dump, detekt, the tests and their dependencies.
- [`bottools.published-library`](../../../build-logic/src/main/kotlin/bottools.published-library.gradle.kts) holds the
  group and version (lines 25 and 26), the publication and its POM (29 to 62), the fixtures skip (71 to 77), the Dokka
  settings (85 to 106) and the checks of published output (110 to 134).
- [`BotToolsBuild`](../../../build-logic/src/main/kotlin/BotToolsBuild.kt) holds the constants, the version at line 45,
  and registers the test-set tasks and the checks.
- The root cause of #102 is `JavaFloorScan.isCheckedClass`
  (`build-logic/src/main/kotlin/JavaFloorScan.kt:110`), which leaves out every class under `META-INF/versions/`.
- The root cause of #79 is the `git://` connection at
  `build-logic/src/main/kotlin/bottools.published-library.gradle.kts:58`.
- `release.yml` checks a pushed version tag with `-Pbottools.releaseTag` and creates nothing.

### Facts about the framework and the tools

- **Framework `1.0.1`.** Its
  [changelog](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/1.0.1/CHANGELOG.md), under "Fixed",
  says that the Java-floor check "also checks the classes under `META-INF/versions/`, except those in the folder of a
  release above `javaFloor`", and that the umbrella-jar checks report a listed module that has no folder. The first is
  held by `JavaFloorScanDeterministicTest` ("in a jar a versioned class is held to the floor unless its folder is above
  it", "a class in a folder that names no release is held to the floor") and by `JavaFloorScanComponentTest` ("in a
  multi-release jar a class in a folder below the floor is held to the floor").
- **What a library states** for the framework is in its
  [README](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/1.0.1/README.md): the catalog's one
  line, `mavenCentral()` for plugins, both plugins at the root of a multi-module library, and in `spartanBuild` the
  repository's address, the POM description and the footer.
- **The catalog's versions** against this build's:

  | Tool | Today | Catalog `1.0.1` |
  |---|---|---|
  | Kotlin | `2.5.0-RC` | `2.5.0` |
  | detekt | `2.0.0-alpha.6` | `2.0.0-alpha.7` |
  | Dokka | `2.3.0` | `2.3.1` |
  | JUnit BOM | `5.11.4` | `5.14.5` |
  | Logback | `1.6.7` | `1.6.8` |
  | Maven publish plugin | `0.37.0` | `0.37.0` |
  | binary-compatibility validator | `0.18.2` | `0.18.2` |

  Its aliases are the plugins `build-base`, `build-jvm-library`, `build-publishing`, `kotlin-jvm`, `dokka`, `detekt`,
  `binary-compatibility-validator` and `vanniktech-maven-publish`, the libraries `junit-bom`, `kotlin-test-junit5` and
  `logback-classic`, and the version `kotlin`. It does not hold `markers-core`.
- **Dokka `2.3.1`** carries pull request 4628 ([release notes](https://github.com/Kotlin/dokka/releases/tag/v2.3.1)).
- **detekt `2.0.0-alpha.7`** moves one rule this repository configures, `ForEachOnRange`, from the rule set
  `performance` to `standard-library`. With [`detekt.yml`](../../../config/detekt/detekt.yml) unchanged, the analysis
  fails with "Property 'performance>ForEachOnRange' is misspelled or does not exist". It is built on the Kotlin `2.4.10`
  compiler ([its POM](https://repo1.maven.org/maven2/dev/detekt/detekt-kotlin-analysis-api/2.0.0-alpha.7/)), so
  `CONTRIBUTING.md`'s sentence on reduced accuracy still holds. With the key moved, 26 findings remain, all in
  `bottools-core`'s tests: 10 `StringShouldBeRawString` and 16 `UseEmptyCounterpart`.
- **Logback `1.6.8`'s `JsonEncoder`** writes a number and a boolean key-value as a JSON number and boolean. `1.6.7` wrote
  both as strings. One case fails for it: "the JSON encoder keeps each value one string" of
  `EventLogOutputIntegrationTest`.
- **Kotlin `2.5.0`** changes no API dump: all six are byte-identical until the marker moves.
- **The framework makes a module's publication after the module's script has run**
  ([`Publication.kt`](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/1.0.1/build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt),
  `addPublication`). Where the script has chosen the jars with `mavenPublishing { configure(…) }`, the publication stays
  as that call made it. The README documents that call as the way to choose the jars.
- **The skip of the fixtures variants depends on where it stands.** Today's skip alone publishes the third variant,
  `testFixturesSourcesElements`, which does not exist yet when the skip runs. The convention's own
  `configure(KotlinJvm(…))` before the skip keeps all three out. A skip in the convention's `afterEvaluate` keeps them out
  as well, only because of the order in which the framework registers its action.
- **`check` in a module on the framework** depends on `GenerateMavenPom`, `dokkaGeneratePublicationHtml`,
  `verifyJavaFloor`, `verifyReleasableMetadata`, `verifyNoLoggingBackend` and, where `umbrellaJars.modules` holds a
  module, `verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar`. So every module, also of a generated test project,
  needs a POM description: `pom.description` and `repository.url` are required when the POM is generated, and
  `apiDocs.footer` when a page is. The check reports stand at the same paths as today's.
- **The theme.** The framework takes the `.css` files of `docs/dokka/styles` and the files of `docs/brand`. Here those are
  `dokka-styles.css` and `spartan-laboratories-logo.png`, the two files today's convention names.
- **The root script needs both framework plugin lines.** Without both, Dokka's aggregate task passes and renders every
  module empty, and `verifyDocsAggregate` fails naming `[bottools-core]`. Without the JVM library plugin's line alone,
  the modules fail at configuration ("Dokka Gradle plugin failed to get extension kotlin").

## Assumptions

| Assumption | If it is false |
|---|---|
| The shared rehearsal, which cannot run before the pull request exists, passes for these six modules. Its checks of the POM's fields and of the jars agree with the files the build publishes | A fault of this repository is fixed in this change. A fault of the shared workflow is filed in `SpartanLaboratories/.github`, and the landing waits or records it |
| The repository's Actions settings let a workflow call the shared one of `SpartanLaboratories/.github` | The `Release` run does not start; the owner changes the setting before the landing |
| GitHub's runners reach Maven Central's copy of framework `1.0.1` and of its plugins' dependencies | The required checks fail at configuration. The landing waits until Central serves them |

## Non-goals

- The two layout faults of the API reference's narrow header
  ([#104](https://github.com/SpartanLaboratories/KotlinBottools/issues/104)).
- The wording of the fixtures check's failure message
  ([#76](https://github.com/SpartanLaboratories/KotlinBottools/issues/76)). `VerifyNoPublishedTestFixtures.kt` stays
  unchanged.
- What the state board records of system types
  ([#74](https://github.com/SpartanLaboratories/KotlinBottools/issues/74)).
- Publishing the test fixtures, and the framework's setting for them
  ([#17](https://github.com/SpartanLaboratories/KotlinBottools/issues/17)).
- Taking the root's API reference, the umbrella's folded jars, the theme or the shared values into the framework: a later
  unit of the roadmap.
- The first upload to Maven Central.
- Snapshots.
- A change of the version.
- Renaming a required check.
- The state board under `docs/dashboards/`. It is updated with the landing and is no file change of this plan.
- The organization's page on Dokka. Its lines on a convention plugin's own Dokka block are reworded in the
  organization's repository.

## Design

The one system here is the build of this library.

- The published framework gives a module its compilation, its checks and tests, and its publication.
- This repository holds one convention, `bottools.published-library`, with the values the six modules share and the guard
  that keeps test fixtures unpublished.
- Each module's script states its name, its description and its dependencies; the umbrella's also its folded jars and
  strict pins.
- The root's script holds the aggregated API reference and its check.
- `build-logic`'s tests hold what is this repository's own.
- The organization's shared workflow rehearses a release and tags it.

Dependencies run one way.

```mermaid
flowchart LR
    module["module script"] --> convention["bottools.published-library"]
    convention --> plugins["framework plugins<br>build-jvm-library, build-publishing"]
    root["root script"] -- "apply false" --> plugins
    root --> dokka["Dokka aggregate"]
```

What stays here, and until which later work takes it
([roadmap, section 7.1](../94-bottools-and-magicbot/architecture.md#71-the-build-frameworks-roadmap)):

| Stays | Until |
|---|---|
| The skip of the fixtures variants and its check | #17 |
| The root's API reference with `verifyDocsAggregate`, the umbrella's folded jars, the theme, the shared values | the roadmap's `roots-adopt` |
| The tests of this repository's scripts, workflows, strict-pin consumer and site | they are its own |
| The two experimental markers | they are its own |

No seam is added. `build-logic` is not published. `TextParser` and `TextCodec` stay in the Supported Extension tier, now
marked with the organization's annotation.

### The framework's catalog and the tools' versions

`io.github.spartanlaboratories:build-catalog:1.0.1` is imported as the catalog `spartan` in the root
`settings.gradle.kts` and in `build-logic/settings.gradle.kts`, which is a build of its own and reads no root setting. A
gating test keeps the two lines equal. No other line of a build script names a version of Kotlin, Dokka, detekt,
the validator, the Maven publish plugin, JUnit or the tests' Logback.

Plugins are found on Maven Central, and the toolchain resolver on the Gradle Plugin Portal. The modules resolve from
Maven Central, declared once in the root settings.

Options that do not fit:

- The versions written out here: each framework release changes several lines, and nothing keeps the set together.
- One line read by both settings scripts: a script would read and parse a file to save one line.
- Framework `1.0.0`: its Java-floor check does not look at versioned classes (#102).

### The module convention

One convention applies both framework plugins and holds what the six modules share.

| What | Today | After |
|---|---|---|
| JDK toolchain 21 | `BotToolsBuild.JDK_TOOLCHAIN` | framework (`javaToolchain` 21) |
| Java floor 21 | `BotToolsBuild.JAVA_FLOOR` | convention: `javaFloor = 21` (framework's default: 11) |
| Explicit API mode | Kotlin library convention | framework |
| Kotlin language and API version 2.5, in the compiler and in Dokka | convention, twice | framework (`kotlinLanguageVersion` "2.5") |
| `-Xjdk-release` equal to the floor | convention | framework |
| Declarations with the experimental marker left out of the dumps | `apiValidation` | convention: `experimentalMarker` |
| detekt over its default rules, one task per compilation on `check` | convention | framework: its own overrides, then `config/detekt/detekt.yml` |
| The seven test-set tasks, `test` over all of them, JUnit 5, `kotlin.test`, the launcher | convention, `BotToolsBuild.TEST_SETS` | framework; the convention's `testSets.packageSuffix = "bottools"` keeps the packages `com.spartanlabs.testing.<set>.bottools.*` |
| The tests' Logback | every module's test compile classpath | framework: test runtime classpath; `bottools-core`, whose tests compile against it, declares it |
| Maven Central upload and signing | published-library convention | framework |
| Themed module pages, "View source" links, KDoc required, warnings fail | convention | framework, with the convention's `apiDocs.footer` |
| The five checks of published output | `build-logic` | framework |

A module's script states its POM name and description in `spartanBuild { pom { … } }` and what it alone needs. The
convention's id stays `bottools.published-library`.

Options that do not fit:

- The framework's plugins applied in each module script: the shared values would be repeated six times.
- A second convention for a module that is not published: no module would apply it.
- Another id: the fixtures check's failure message names this one, and its wording is #76.

### The publication and its POM

The licence, the developer, the SCM block and the source links are the framework's. The repository's address, the
inception year, the names and the descriptions come from this repository. The group and the version stand in the root's
`gradle.properties`.

The convention calls `mavenPublishing { configure(KotlinJvm(…)) }` and chooses the jars the framework would choose. The
publication therefore exists while a module's script runs: the skip can reach its sources variant, and the umbrella's
script can name `sourcesJar`.

Options that do not fit:

- Overriding the framework's values back to today's wording: no consumer gains by it.
- The version in `BotToolsBuild`: the release rehearsal watches `gradle.properties`, and a version in code recompiles
  `build-logic`.

### The checks of published output

`verifyJavaFloor`, `verifyNoLoggingBackend`, `verifyReleasableMetadata`, `verifyUmbrellaSourcesJar` and
`verifyUmbrellaJavadocJar` come from the framework under the same names, with their reports at the same paths. They are
set through `spartanBuild { checks { … } }`, which here holds the umbrella's strict pins and the list of modules in its
folded jars. The framework's floor scan covers #102. The metadata check reads the release tag from the Gradle property
`spartanBuild.releaseTag`; nothing here passes it.

An option that does not fit: this repository's scans kept beside the framework's. Each fix would be made twice, and #102
is one that would have been.

### The `@SupportedExtension` marker

The marker is `com.spartanlabs.annotation.SupportedExtension` from `io.github.spartanlaboratories:markers-core:1.0.0`, an
`api` dependency of `bottools-core`. It has the targets, the `BINARY` retention and the `@MustBeDocumented` of the
annotation it replaces. That annotation, its test and its three dump lines go.

Options that do not fit:

- A deprecated `typealias` under the old name: nothing is published, so no one uses the name.
- `implementation` or `compileOnly`: the annotation stands on public declarations, and a consumer may mark seams of its
  own with it.

### The skip that keeps test fixtures unpublished

The skip of the three variants and `verifyNoPublishedTestFixtures` stand on top of the framework's publishing plugin,
their code unchanged, after the convention's `configure(KotlinJvm(…))`, so that the third variant exists when the skip
runs. This confirms the
[roadmap's assumption A3](../94-bottools-and-magicbot/architecture.md#3-assumptions) with that one adjustment.

Options that do not fit:

- Today's skip with no `configure` before it: the fixtures' sources would be published, and the check would fail the
  build.
- A skip in the convention's own `afterEvaluate`: it would rest on the order of the framework's inner actions.

### The root's API reference and its check

The aggregate, its theme block and `verifyDocsAggregate` stay. The root names both framework plugins with `apply false`,
so that it shares one classloader with the modules, and names Dokka through the catalog. Its own `repositories` block
goes.

Options that do not fit:

- Dropping the check: without the two plugin lines the aggregate is empty and the build passes.
- The root's theme taken from the framework: its publishing plugin themes the modules' pages only.

### The build's own tests and the API dumps

A test goes only where the framework proves the same thing. The harness's samples all apply the one convention. 21
classes that start nested builds become 12. The API dumps are made again and differ by the old marker's three lines.

Options that do not fit:

- Keeping every test: the classes that go would test the framework again, at several minutes a run.
- Dropping `build-logic`'s tests: the skip, its check, the detekt overrides, the workflows and the strict-pin consumer
  would be unproven, and the required check "build-logic (TestKit)" runs them.

### The contributing guide and the texts that name the old build

"Publishing", "Versioning", "Kotlin", the module layout and the coding rules in `CONTRIBUTING.md` describe the new build,
with `README.md`, `CHANGELOG.md` and the comments in code.

An option that does not fit: a bare link to the organization's pages. None of them names this library's modules, tag and
version.

### The release workflow

`release.yml` calls `SpartanLaboratories/.github/.github/workflows/library-release.yml@main` as its only `uses`. It
rehearses by default, on a pull request that changes the workflow or `gradle.properties`, and by hand for a commit of the
default branch. Started with `releases` after the publish, it makes the tag and the GitHub release. The default `modules`
are all six.

```mermaid
sequenceDiagram
    participant R as Release (this repository)
    participant S as library-release.yml
    participant P as Publish a library
    participant C as Maven Central
    R->>S: rehearse (pull request, or by hand)
    S-->>R: unsigned files built and checked
    P->>P: rehearse the merged commit
    P->>C: sign and upload, one deployment
    R->>S: started by hand with releases
    S-->>R: tag and GitHub release
```

Options that do not fit:

- The shared workflow pinned to a commit: each fix there would need a change here, and GitHub lets no workflow tag a
  commit whose workflow files differ from the default branch's.
- Today's check of a pushed tag: the tag is made after the publish, when a finding comes too late.

## File-by-file changes

**Failure paths.** No signature of the build's main code gains a failure path.
`BotToolsBuild.registerVerifyNoPublishedTestFixtures` keeps throwing Gradle's `InvalidUserDataException` where the task
name is taken, a programmer error. The new `marker` function of `build-logic/build.gradle.kts` is total. The framework's
checks fail the build by throwing. The new test cases read files through `ModuleSource`, whose `Result` each test unwraps
with `getOrThrow()`.

**Logging.** No event is added to the library or to the build. The convention's two INFO lines (the skipped variants, the
registered check) stay, and the framework logs its own registrations at INFO.

| id | name | brief | kind | steps |
|---|---|---|---|---|
| `framework-build` | The build on the framework | The six modules build on the organization's framework, with their checks and tests passing | work | `catalog: the framework's catalog in both settings files`; `convention: the one convention and the constants`; `modules: the root's and the modules' scripts`; `analysis: the rule set's moved key and the core's test code`; `own-tests: what goes and what stays of the build's own tests`; `gating: the agreement checks` |
| `shared-marker` | The shared `@SupportedExtension` | The two text seams carry the organization's Supported Extension marker | work | `dependency: markers-core as an api dependency of the core`; `seams: the two seams and their tests`; `dump: the core's API dump` |
| `release-workflow` | The release workflow | A release is rehearsed and tagged through the organization's shared workflow | work | `workflow: the call of the shared workflow`; `workflow-gating: its agreement check` |
| `texts` | The guide, the README and the changelog | The contributing guide, the README and the changelog describe the new build | work | `contributing: the contributing guide`; `readme: the README`; `changelog: the changelog`; `comments: the style sheet's comment` |
| `published-files` | The published files and the whole run | The published files differ from before only where intended, and every test passes | check | `builds: the build and both test suites whole`; `comparison: the published files against the baseline's, and a consumer's compile`; `pins: the old pins and names, and the API dumps` |

A comment whose code stays is kept, also where a script below does not show it.

### Stage `framework-build`

**Tests at its end:** `./gradlew build` and `./gradlew -p build-logic test integrationTest e2eTest nonfunctionalTest`.

#### `settings.gradle.kts`

The two blocks keep this shape, opening at column 0 and closing with a lone `}` at column 0:
`ModuleSource.rootBlock` reads them for the aggregation test. `rootProject.name` and the `include(…)` of the six are
unchanged.

```kotlin
pluginManagement {
    includeBuild("build-logic")
    repositories {
        mavenCentral()
        gradlePluginPortal()
    }
}

plugins {
    id("org.gradle.toolchains.foojay-resolver-convention") version "1.0.0"
}

dependencyResolutionManagement {
    repositories { mavenCentral() }
    // The build framework's version: here and in build-logic/settings.gradle.kts, kept equal by
    // RootScriptsAgreementGatingTest. Its catalog names the versions of Kotlin, Dokka, detekt, JUnit and the tests'
    // Logback.
    versionCatalogs { create("spartan") { from("io.github.spartanlaboratories:build-catalog:1.0.1") } }
}
```

#### `build-logic/settings.gradle.kts`

```kotlin
// A standalone build that holds the one convention every BotTools module applies, included by the root settings through
// pluginManagement { includeBuild("build-logic") }.

dependencyResolutionManagement {
    repositories {
        mavenCentral()
        gradlePluginPortal()
    }
    // The build framework's version, equal to the root settings' line; RootScriptsAgreementGatingTest checks it.
    versionCatalogs { create("spartan") { from("io.github.spartanlaboratories:build-catalog:1.0.1") } }
}

rootProject.name = "bottools-build-logic"
```

#### `build-logic/build.gradle.kts`

The `dependencies` block, with the function before it:

```kotlin
// The marker artifact of a plugin of the catalog, as a dependency.
fun marker(plugin: Provider<PluginDependency>): Provider<String> =
    plugin.map { "${it.pluginId}:${it.pluginId}.gradle.plugin:${it.version}" }

dependencies {
    // Marker artifacts, so that the convention can apply the framework's plugins by id with no version. The Maven
    // publish plugin's gives the convention the types of its `mavenPublishing` block.
    implementation(marker(spartan.plugins.build.jvm.library))
    implementation(marker(spartan.plugins.build.publishing))
    implementation(marker(spartan.plugins.vanniktech.maven.publish))

    // Test - JUnit 5. kotlin-dsl applies java-gradle-plugin, which already adds gradleTestKit() and
    // the plugin-under-test metadata to the `test` source set, so nothing else is declared. Gradle 9
    // needs an explicit launcher for JUnit 5 in a plain `test` source set.
    testImplementation(platform(spartan.junit.bom))
    testImplementation("org.junit.jupiter:junit-jupiter")
    // kotlin.test's assertions, running on JUnit 5. Its version follows the Kotlin plugin that
    // kotlin-dsl applies to this build, not the JUnit BOM.
    testImplementation(kotlin("test-junit5"))
    testRuntimeOnly("org.junit.platform:junit-platform-launcher")
}
```

The rest of the script changes only as follows:

- In the comment on the test sets (lines 34 to 40), the sentence "The modules' own task registration is not used here: a
  build's own classes are not on its build script's classpath." becomes "This build applies no plugin of the build
  framework, so it registers its own tasks."
- The comment above `readsRootScripts` (lines 78 to 81) names the modules' build files, the version catalog,
  `gradle.properties`, the detekt configuration, the stability markers and the workflows, compared with "this build's own
  scripts and convention plugin".
- The inputs of `readsRootScripts` gain `"../gradle.properties"`.
- The task summaries:
  - gating: "… the root scripts, the convention plugin's file and the workflows.";
  - component: "Component - the fixtures check and its scan, and the test harness, in isolation.";
  - integration: "… TestKit checks of the convention plugin …";
  - deterministic: "Deterministic - pure checks of the feature modules' list and of the test-fixtures scan.";
  - non-functional: "… configuration-cache reuse of the convention plugin …";
  - e2e: as it is.
- Every set task still has tests, so each keeps `isFailOnNoMatchingTests = true`.

#### `build-logic/src/main/kotlin/bottools.published-library.gradle.kts`

The whole file. `BuildLogicPluginsGatingTest` reads it: it wants the `plugins`, `spartanBuild` and `check` blocks closed
by a `}` at a line's start, `configure(KotlinJvm(` before the skip, and the text
`BotToolsBuild.registerVerifyNoPublishedTestFixtures(project)`.

```kotlin
//region 2. Intended Function
import com.vanniktech.maven.publish.JavadocJar
import com.vanniktech.maven.publish.KotlinJvm
import com.vanniktech.maven.publish.SourcesJar
import org.gradle.api.component.AdhocComponentWithVariants
import org.gradle.api.publish.maven.tasks.AbstractPublishToMaven
//endregion

// The convention every BotTools module applies. The organization's JVM build framework makes the module a Kotlin/JVM
// library with its checks, its tests, its API reference and its Maven Central publication. Here stand the values the six
// modules share and the skip that keeps a module's test fixtures out of every publication, with its check. A module states
// its own name and description, in `spartanBuild { pom { … } }`, and what it alone needs.

plugins {
    id("io.github.spartanlaboratories.build.jvm-library")
    id("io.github.spartanlaboratories.build.publishing")
}

spartanBuild {
    javaFloor = 21
    experimentalMarker = BotToolsBuild.EXPERIMENTAL_MARKER
    testSets { packageSuffix = "bottools" }
    repository { url = "https://github.com/SpartanLaboratories/KotlinBottools" }
    pom { inceptionYear = "2026" }
    apiDocs { footer = "&copy; 2026 Spartan Laboratories" }
}

//region publication
// The framework adds a publication of its own only after a module's script has run, and only when no script has made
// one. Made here, with the same jars, the publication already has the fixtures' sources variant when the skip below runs.
mavenPublishing {
    configure(KotlinJvm(javadocJar = JavadocJar.Dokka("dokkaGeneratePublicationHtml"), sourcesJar = SourcesJar.Sources()))
}
//endregion

//region test fixtures
// A module that applies java-test-fixtures publishes none of them. The Java plugin adds the fixtures' two variants to the
// java component, vanniktech adds a third, the fixtures' sources, when the sources jar is on, and each is skipped here by name.
// This callback is registered after configure(KotlinJvm(...)) above, so it runs after vanniktech's own callback on the same
// plugin id, whichever order a module applies the two plugins in: Gradle fails a skip of a variant that is not yet in the
// component. A module has no opt-out; verifyNoPublishedTestFixtures fails on any fixtures variant this skip does not reach.
plugins.withId("java-test-fixtures") {
    val javaComponent = components["java"] as AdhocComponentWithVariants
    val skipped = listOf("testFixturesApiElements", "testFixturesRuntimeElements", "testFixturesSourcesElements")
        .mapNotNull { variant -> configurations.findByName(variant) }
        .onEach { configuration -> javaComponent.withVariantsFromConfiguration(configuration) { skip() } }
    logger.info("bottools: skipped the test-fixtures variants {} in {}", skipped.map { it.name }, path)
}
//endregion

//region check of what is published
val verifyNoPublishedTestFixtures = BotToolsBuild.registerVerifyNoPublishedTestFixtures(project)

// No publication leaves the build, to any repository, before its metadata holds no test fixtures.
tasks.withType<AbstractPublishToMaven>().configureEach { dependsOn(verifyNoPublishedTestFixtures) }
tasks.named("check") {
    dependsOn(verifyNoPublishedTestFixtures)
}
//endregion
```

#### `build-logic/src/main/kotlin/BotToolsBuild.kt`

What stays keeps its KDoc and its body: `UMBRELLA`, `EXPERIMENTAL_MARKER`, `VERIFY_NO_PUBLISHED_TEST_FIXTURES_TASK`,
`FEATURE_MODULES` (`List<String>`, read-only) and
`registerVerifyNoPublishedTestFixtures(project: Project): TaskProvider<VerifyNoPublishedTestFixtures>`. The imports left
are `Project`, `GenerateModuleMetadata`, `TaskProvider` and `org.gradle.kotlin.dsl.register`. The object's KDoc becomes:

```kotlin
/**
 * Constants and helpers of the BotTools build, read by the convention plugin of this build, by the umbrella's build
 * script and by this build's tests.
 */
```

Removed: `TestSet`, `GROUP`, `VERSION`, `JDK_TOOLCHAIN`, `JAVA_FLOOR`, `TEST_PACKAGE_ROOT`, `LOGBACK_VERSION`,
`JUNIT_BOM_VERSION`, `DOKKA_PUBLICATION_TASK`, `VERIFY_JAVA_FLOOR_TASK`, `VERIFY_NO_LOGGING_BACKEND_TASK`,
`VERIFY_RELEASABLE_METADATA_TASK`, `TEST_SETS`, `classFileMajor`, `registerTestSetTasks`, `registerVerifyJavaFloor`,
`registerVerifyNoLoggingBackend` and `registerVerifyReleasableMetadata`.

#### Deleted from `build-logic/src/main/kotlin/`

`JavaFloorScan.kt`, `LoggingBackendScan.kt`, `ReleasableMetadataScan.kt`, `UmbrellaJarScan.kt`, `VerifyJavaFloor.kt`,
`VerifyNoLoggingBackend.kt`, `VerifyReleasableMetadata.kt`, `VerifyUmbrellaJavadocJar.kt`,
`VerifyUmbrellaSourcesJar.kt` and `bottools.kotlin-library.gradle.kts`. `TestFixturesScan.kt` and
`VerifyNoPublishedTestFixtures.kt` stay unchanged.

#### `build.gradle.kts` (root)

The `plugins` block becomes the following. The `repositories { mavenCentral() }` line goes. Everything else stays.

```kotlin
plugins {
    base
    // The framework's two plugins stand here, applied to nothing, so that the root and the modules share one classloader
    // with Dokka and the Kotlin plugin they bring. Without them the aggregate renders every module empty and the build
    // still passes; verifyDocsAggregate guards the page.
    alias(spartan.plugins.build.jvm.library) apply false
    alias(spartan.plugins.build.publishing) apply false
    kotlin("plugin.serialization") version spartan.versions.kotlin apply false
    alias(spartan.plugins.dokka)
}
```

#### `gradle.properties`

Gains, first:

```properties
# The group and the version of all six artifacts. The landing of a release takes -SNAPSHOT off the version.
group=io.github.spartanlaboratories
version=1.0.0-SNAPSHOT
```

#### The modules' scripts

In each, `mavenPublishing { pom { name.set(…); description.set(…) } }` becomes `spartanBuild { pom { … } }` with one
assignment for each value and today's texts. Where an assignment passes 120 characters, the text stands on the line below
it:

```kotlin
spartanBuild {
    pom {
        name = "BotTools SQLite storage"
        description =
            "SQLite storage for BotTools: every storage port on sqlite-jdbc, with migrations, backups and erasure."
    }
}
```

`bottools-core`, `bottools-data-sqlite` and `bottools-stats` have such a description.

`bottools-core/build.gradle.kts` also changes its dependencies. The `Test` configuration below `spartanBuild` stays.

```kotlin
    testImplementation(libs.kotlinx.coroutines.test)
    // The tests read what is logged, so they compile against the tests' logging backend.
    testImplementation(spartan.logback.classic)
    // The suite of the stores' contract is in the test fixtures, which are never published.
    testFixturesApi(platform(spartan.junit.bom))
```

`bottools-stats` still applies `id("org.jetbrains.kotlin.plugin.serialization")` with no version: the root's request
gives it.

`bottools/build.gradle.kts`, whole:

```kotlin
// The umbrella: the one coordinate a consumer depends on to get every feature module at one version. It has
// no source of its own; it re-exports the modules, pins each strictly, and publishes their sources and their
// API reference in its own jars.

plugins { id("bottools.published-library") }

val pin = version.toString()                      // the one version every pin and the metadata check read
val reexportedModuleSources: Configuration = configurations.create("reexportedModuleSources") {
    isCanBeConsumed = false; isCanBeResolved = true; isTransitive = false
}
dependencies {
    BotToolsBuild.FEATURE_MODULES.forEach { m ->
        api(project(":$m"))
        constraints { api("$group:$m") { version { strictly(pin) } } }   // published in dependencyConstraints[]
        reexportedModuleSources(project(path = ":$m", configuration = "sourcesElements"))
        dokka(project(":$m"))
    }
}
dokka { dokkaSourceSets.configureEach { suppress.set(true) } }      // the umbrella has no API of its own

//region the umbrella's jars and their guards
tasks.named<Jar>("sourcesJar") {
    dependsOn(reexportedModuleSources)
    from(provider { reexportedModuleSources.files.map(::zipTree) })
    exclude("META-INF/**"); duplicatesStrategy = DuplicatesStrategy.EXCLUDE
}

spartanBuild {
    pom {
        name = "BotTools"
        description = "Umbrella: re-exports every BotTools module."
    }
    checks {
        releaseMetadata { strictPins.putAll(BotToolsBuild.FEATURE_MODULES.associate { "$group:$it" to pin }) }
        // Each guard takes its expectation from the modules' real source files.
        umbrellaJars { modules.addAll(BotToolsBuild.FEATURE_MODULES) }
    }
}
//endregion
```

#### `config/detekt/detekt.yml`

- Lines 2 to 5 of the header become:

  ```yaml
  # The build framework's own configuration switches SuspendFunSwallowedCancellation on. Two more rules are switched on
  # here, each inactive by default:
  # - ForbiddenMethodCall is a source guard and needs type resolution, which the per-compilation tasks have (detektMain,
  #   detektTest and, in a module with test fixtures, detektTestFixtures); the plain `detekt` task drops it.
  ```
- The two lines `SuspendFunSwallowedCancellation:` and `active: true` under `coroutines` go.
- `ForEachOnRange`, with its `excludes`, moves from `performance` to a new block `standard-library` between
  `potential-bugs` and `style`.

#### The core's test code and one KDoc

Folder: `bottools-core/src/test/kotlin/com/spartanlabs/testing/`. No expectation changes but the JSON encoder's.

`component/bottools/config/ConfigPropertiesTest.kt`, the case "a text is read as Java's properties format":

```kotlin
        //language=properties
        val text = '\uFEFF' + """
            # a comment
            bot.a=1
            bot.b : two words${' '}
            ! another
            bot.c=x\u0041
            bot.d=C:\\data
            bot.a=2
            bot.e
        """.trimIndent() + "\n"
```

`component/bottools/config/ConfigReadTest.kt`, the case "a secret from a file loses its trailing line ends only":
`val twoLines = "s\nt"` stands before the map, and its last entry is `"$twoLines\n" to twoLines`.

`deterministic/bottools/text/TextCodecsListDeterministicTest.kt`, the case "the text table": the lines that hold an
escaped backslash use raw strings.

```kotlin
        assertEquals("""a\,b,c\\d""", texts.encode(listOf("a,b", """c\d""")))
        // the lines for "a" and for the empty list are unchanged
        assertEquals(Result.success(listOf("a,b", """c\d""")), texts.decode("""a\,b,c\\d"""))
        // the failure loop is unchanged
        assertEquals("""a\,b, c\\d""", texts.format(listOf("a,b", """c\d""")))
        assertEquals(Result.success(listOf("a,b", """c\d""")), texts.parse("""a\,b, c\\d"""))
```

`integration/bottools/config/ConfigFilesIntegrationTest.kt`, the text of "a properties file feeds a load" and of "a
properties file with a broken escape is a problem that names it and holds none of its text":

```kotlin
            //language=properties
            '\uFEFF' + listOf("bot.sharding.total=4", "bot.shutdown.grace = 20s", "# \u00E9")
                .joinToString("\r\n", postfix = "\r\n"),
```

```kotlin
        val file = Files.writeString(
            folder.resolve("broken.properties"),
            """
            bot.a=sentinel-Zx9
            bot.b=\u00zz
            """.trimIndent() + "\n",
        )
```

`integration/bottools/logging/EventLogOutputIntegrationTest.kt`: the text field of the record is
`text("reason", """x" event.name="config.loaded${'\n'}INFO forged""")`, and the last case becomes:

```kotlin
    @Test
    fun `the JSON encoder keeps a count a number, a flag a boolean and a text one string`() {
        // unchanged up to the first assertion, which becomes:
        assertTrue(/*language=JSON*/ """{"attempts":2},{"dry_run":false}""" in line, line)
```

`nonfunctional/bottools/logging/EventLogNonFunctionalTest.kt`: the forged entry of the list of texts becomes
`"""x" event.name="config.loaded${'\n'}INFO forged""",`.

`support/bottools/text/CodecCase.kt`: each `listOf()` with no element becomes `emptyList()` (16 places, lines 152 to 267).
The `channelId` and `messageId` entries, which then pass 120 characters, are written over several lines, one argument
each.

`bottools-core/src/main/kotlin/com/spartanlabs/bottools/logging/EventLog.kt`, the **Output** paragraph of the class KDoc:

```kotlin
 * **Output.** An event goes through kotlin-logging and slf4j to the logging backend the application chooses; BotTools
 * ships none. The event's name and its fields travel as slf4j key-value pairs, and the backend's layout or encoder
 * decides how they are printed. A plain text layout may print a quote inside a value unescaped, and a JSON encoder
 * keeps a text value one string; see [EventFields.text]. From 1.6.8 on, Logback's JSON encoder writes a count or a
 * duration as a number and a flag as a boolean. The record is handed to the backend on the calling thread, so a
 * backend that writes before it returns holds the caller for that long.
```

#### The build's own tests: what goes

Folder: `build-logic/src/test/kotlin/com/spartanlabs/testing/<set>/bottools/buildlogic/`. The framework's classes are in
the packages `com.spartanlabs.testing.<set>.…` of its modules
([tag `1.0.1`](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/tree/1.0.1)).

| Class here (cases) | Where the framework proves it |
|---|---|
| integration `ApiValidationIntegrationTest` (7) | build-jvm-library `ApiValidationIntegrationTest`, `ApiValidationComponentTest` |
| integration `DokkaConventionIntegrationTest` (8). Its two cases of a missing theme file describe behaviour that changes | build-publishing `ApiDocsIntegrationTest`, `ApiDocsComponentTest`, `PublicationIntegrationTest` |
| integration `JavaFloorCheckIntegrationTest` (5) | build-publishing `JavaFloorCheckIntegrationTest`, `VerifyJavaFloorComponentTest` |
| integration `KotlinLibraryConventionIntegrationTest` (9). Its Logback case describes behaviour that changes | build-jvm-library `CompilationIntegrationTest`, `CompilerSettingsComponentTest`, `TestSourceSetComponentTest`; build-base `StaticAnalysisIntegrationTest` |
| integration `LoggingBackendCheckIntegrationTest` (5) | build-publishing `LoggingBackendCheckIntegrationTest`, `VerifyNoLoggingBackendComponentTest` |
| integration `PublishedJvmVersionAttributeIntegrationTest` (2) | build-jvm-library `CompilationIntegrationTest`, "the published variants declare the floor" |
| integration `ReleasableMetadataIntegrationTest` (7). The real umbrella's pins stay held by `verifyReleasableMetadata` on its `check` | build-publishing `ReleasableMetadataIntegrationTest`, `ReleasableMetadataScanDeterministicTest` |
| integration `TestSetSelectionIntegrationTest` (6) | build-base `TestSetSelectionIntegrationTest`, `TargetSeamComponentTest`, `TestSetDeterministicTest` |
| integration `UmbrellaJarsIntegrationTest` (4) | build-publishing `UmbrellaJarsIntegrationTest`, `VerifyUmbrellaJarsComponentTest` |
| integration `VerifyNoLoggingBackendRegistrationIntegrationTest` (5) | build-publishing `LoggingBackendRegistrationIntegrationTest`, `ChecksRegistrationComponentTest` |
| component `BotToolsBuildComponentTest` (the test-set tasks) | build-base `TargetSeamComponentTest`, `TestSetDeterministicTest` |
| component `JavaFloorScan`, `LoggingBackendScan`, `ReleasableMetadataScan`, `UmbrellaJarScan`, `VerifyJavaFloor`, `VerifyNoLoggingBackend`, `VerifyReleasableMetadata`, `VerifyUmbrellaJars` (each `…ComponentTest`) | build-publishing, the classes of the same names |
| deterministic `JavaFloorScan`, `ReleasableMetadataScan`, `UmbrellaJarScan` (each `…DeterministicTest`) | build-publishing, the classes of the same names |
| deterministic `BotToolsBuildDeterministicTest`: six of its seven cases | build-base `TestSetDeterministicTest`; build-publishing `JavaFloorScanDeterministicTest` for the class-file major. The floor and the test packages this repository states are held by the new gating case |
| support `TestReports`, component `TestReportsComponentTest` | none needed: no test that stays reads test reports |

#### The build's own tests: what stays

**The harness** (`support/bottools/buildlogic/`).

`SampleProject.kt`:

- The settings template gains, before `rootProject.name`, `dependencyResolutionManagement { repositories { mavenCentral() } }`.
- `PUBLISHED_LIBRARY_BUILD_SCRIPT` gains `spartanBuild { pom { description = "A sample module." } }`.
- `GRADLE_PROPERTIES` gains, first, `group=io.github.spartanlaboratories` and `version=1.0.0-SNAPSHOT`.
- `publishedLibrary` builds its own file map: the settings, the module script, the properties with the Dokka V2 lines,
  `config/detekt/detekt.yml`, the greeter, its component test and the two theme placeholders.
- `publishedLibraryModules` builds its own map too, and the private `modules` helper folds into it.
- `kotlinLibrary`, `kotlinLibraryModules`, `KOTLIN_LIBRARY_BUILD_SCRIPT`, `withoutFile`, `COMPONENT_TEST_CLASS`,
  `METADATA_VERSION_TEST` with its test method and the `assertContentEquals` import go. `COMPONENT_TEST_PATH` and
  `GREETER_PATH` become private.
- `CONVENTION_PLUGIN_LINE` names `published-library` alone, and the `require` message of `withTestFixtures` with it.
- `DETEKT_CONFIG` is the new `detekt.yml`.
- `FIXTURES_DEPENDENCY` and the KDoc of `withTestFixtures` name `junit-jupiter-api:5.14.5`.
- The KDoc of the class, of `withTestFixtures` and of the factories speaks of the one convention, and names no member
  that goes.

The other support classes lose what no remaining test uses. `ModuleSource` and `ProjectWorkspace` are unchanged; the
KDoc of `BuildLogicSource` and of `NestedBuild` speaks of one convention plugin:

| Class | Goes | The component cases that go with it |
|---|---|---|
| `NestedBuild` | `build`, `buildAndFail`, and their names in the KDoc | none; `NestedBuildEnvironmentComponentTest` is unchanged |
| `JarClasses` | `majors`; the KDoc speaks of a jar's entries | "each class has its major version, also one under META-INF versions", "entries that are not classes have no major version", "a class shorter than a header is a failure"; "a file that does not exist and a file that is not a zip are failures" keeps its two `entries` assertions |
| `ModuleMetadata` | `variantAttributes`, `variant(name)`, `jvmVersion`, `JVM_VERSION_ATTRIBUTE`, `Dependency`, and `Variant`'s `attributes`, `dependencies`, `dependencyConstraints` and `files` | the two dependency and constraint cases, "the attributes of every variant are mapped by the variant's name", "an unknown variant is a failure that names the known ones" and the two JVM-version cases |

In `ModuleMetadataComponentTest`, the first case keeps its names and capabilities and is renamed "the variants come back
in file order with their capabilities"; "a variant that declares none of the lists has empty ones" becomes "a variant
that declares no capability has none"; the empty-list case drops its `variantAttributes` assertion.

`component/SampleProjectComponentTest.kt`: "AFTER_CONVENTION, the default, …" uses `publishedLibrary` and
`PUBLISHED_LINE`; `KOTLIN_LINE` goes.

`deterministic/BotToolsBuildDeterministicTest.kt` keeps only "the feature modules are the five module directory names";
its `testSetIds`, its unused imports and its KDoc follow.

**The integration tests.** `DetektForbiddenImport`, `DetektForbiddenMethodCall`, `DetektLoosenedRules`,
`DetektSuspendFunSwallowedCancellation` and `DetektTestFixturesExemptions` call `publishedLibrary` and
`publishedLibraryModules`. `TestFixturesSkip` and `VerifyNoPublishedTestFixtures` keep their code.

- The KDoc of `DetektForbiddenImportIntegrationTest` (line 26) and of `DetektForbiddenMethodCallIntegrationTest`
  (line 25) says "through `bottools.published-library`".
- `VerifyNoPublishedTestFixturesIntegrationTest`'s comment on `GROUP_PATH` calls it an independent oracle for the group
  of `gradle.properties`.
- `DetektSuspendFunSwallowedCancellationIntegrationTest` loses the cases "without the configuration file detekt fails,
  naming the missing file" and "with the rule switched off in the configuration file, check passes without the finding",
  with `noConfigCheck`, `ruleOffCheck`, their two builds, `CONFIG_PATH`, `MISSING_CONFIG_MESSAGE`, `RULE_OFF_CONFIG`, the
  `assertNotEquals` import and `ruleOffCheck` in the list of "no detekt analysis meets compiler errors". Its KDoc says
  that the framework's configuration switches the rule on, that it runs through `bottools.published-library`, and drops
  what it says of the two removed cases. build-base `DetektLayeringIntegrationTest` proves the layering of the files.

**The end-to-end tests.**

Each sample library's settings gain `repositories { mavenCentral(); gradlePluginPortal() }` inside `pluginManagement`,
and `dependencyResolutionManagement { repositories { mavenCentral() } }`. Each umbrella script gains
`spartanBuild { pom { description = "The sample umbrella." } }` and writes `$group` where it wrote
`BotToolsBuild.GROUP`.

`DokkaAggregationEndToEndTest.kt`:

- Its generated settings are the real `pluginManagement` block, the rest, and the real `dependencyResolutionManagement`
  block.
- `KOTLIN_REQUEST` gives way to `JVM_LIBRARY_REQUEST` (`"    alias(spartan.plugins.build.jvm.library) apply false"`) and
  `PUBLISHING_REQUEST` (`"    alias(spartan.plugins.build.publishing) apply false"`). The test checks that the root script
  holds both, and removes both for the third build. `withoutKotlin` and `noKotlinRun` are renamed `withoutFramework` and
  `noFrameworkRun`.
- The case becomes "without the framework's two plugins at the root the aggregate succeeds and the aggregate check
  fails", with the same assertions. The class KDoc follows.

`IncludedBuildEndToEndTest.kt`: the case "the library compiles the included build-logic and applies both plugins from it"
becomes "… and applies its convention plugin from it"; the comment at line 80 names `bottools.published-library`; the one
at line 107 names the group of `gradle.properties`; the KDoc speaks of one convention.

`PublishToMavenLocalEndToEndTest.kt`:

- The sample drops the umbrella module: `lib-a` with fixtures, `lib-b` without. `UMBRELLA` and `UMBRELLA_SCRIPT` go.
- `POM_SCRIPT` states `spartanBuild { pom { name = …; description = … } }`.
- "nothing is signed" and "no module has Maven Local among its repositories" go, with `repositoriesRun`,
  `REPOSITORIES_LINE` and `PRINT_REPOSITORIES`. The framework's `LibraryReleaseEndToEndTest` proves the unsigned snapshot
  and the signed release; the repositories are held by the new gating case.
- The POM case is cut to what the convention and the module state, and renamed "a module's POM carries its coordinates,
  the convention's values and its own name and description": group id, artifact id, version, name, description,
  inception year and url. The licence, developer and SCM assertions go; the framework's `PomComponentTest` proves them.
- The class KDoc follows; the comment on `VERSION` names the version of `gradle.properties`.

`StrictPinConsumerEndToEndTest.kt`: the KDoc's sentence "The convention plugin fixes every module's published version, so
the second version comes from a build without it" becomes "The library's `gradle.properties` gives every module one
version, so the second version comes from a build of its own"; the comment at line 144 names `gradle.properties`, and the
one on `SECOND_VERSION_BUILD` "the convention plugin".

**The non-functional test.** `ConfigurationCacheReuseNonFunctionalTest.kt` keeps its six cases: the framework proves its
own plugins under the configuration cache, not this convention's skip and check, nor the umbrella's folded sources jar.
Its `UMBRELLA_SCRIPT` keeps its head, its `dependencies` (with `$group`), its `dokka` line and its `sourcesJar` block, and
replaces the registration of the checks with:

```kotlin
            spartanBuild {
                pom { description = "The sample umbrella." }
                checks {
                    releaseMetadata { strictPins.putAll(pinned.associate { "${'$'}group:${'$'}it" to pin }) }
                    umbrellaJars { modules.addAll(pinned) }
                }
            }
```

The script's list of modules is named `pinned`: inside `dependencies { }` the name `modules` resolves to Gradle's
`DependencyHandler.modules`, and the script would not compile. The KDoc speaks of the one convention, and of the checks
the convention, the framework and the umbrella's settings add.

`HeaderStylesheetNonFunctionalTest`, `ProjectSiteAccessibilityNonFunctionalTest`, the two `TestFixturesScan` classes and
`VerifyNoPublishedTestFixturesComponentTest` are unchanged.

#### The gating tests

`RootScriptsAgreementGatingTest.kt`:

- "the root's plugin versions equal build-logic's markers" and "the Kotlin and serialization plugins are one version" go,
  with `rootVersion`, `markerVersion`, `buildLogicScript`, `KOTLIN_JVM`, `SERIALIZATION` and `DOKKA`.
- "the detekt configuration switches the swallowed-cancellation rule on" goes: the framework's configuration does it, and
  `DetektSuspendFunSwallowedCancellationIntegrationTest` proves it in a module.
- `FIXTURES_EXEMPT_RULES` names `"standard-library" to "ForEachOnRange"`.
- The comment on `DETEKT_TEST_PATHS` names detekt `2.0.0-alpha.7`, whose eight default test paths are the same.
- Three new cases, in the [test plan](#test-plan). The class KDoc follows.

`BuildLogicPluginsGatingTest.kt`:

- "both convention plugins exist as files" becomes "the published-library plugin is the only convention plugin".
- "the published-library plugin applies the Kotlin library plugin" becomes "the published-library plugin applies the
  framework's two plugins". `KOTLIN_LIBRARY` goes.
- New: "the published-library plugin states the Java floor and the test packages".
- The cases on the build's name, the skip and the wiring stay. The class KDoc follows.

### Stage `shared-marker`

**Tests at its end:** `./gradlew :bottools-core:build` and `./gradlew -p build-logic gatingTest`.

- `gradle/libs.versions.toml` gains `spartan-markers = "1.0.0"` under `[versions]` and
  `spartan-markers-core = { module = "io.github.spartanlaboratories:markers-core", version.ref = "spartan-markers" }`
  under `[libraries]`.
- `build-logic/…/gating/…/RootScriptsAgreementGatingTest.kt`: `PLANNED_VERSIONS` gains `"spartan-markers" to "1.0.0"`.
- `bottools-core/build.gradle.kts` gains `api(libs.spartan.markers.core)`.
- `bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation/SupportedExtension.kt` and
  `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/SupportedExtensionTest.kt` are
  deleted.
- `text/TextParser.kt` and `text/TextCodec.kt` (line 5 of each) import `com.spartanlabs.annotation.SupportedExtension`.
- `component/bottools/text/TextParserTest.kt:64` and `TextCodecTest.kt:85` expect
  `"Lcom/spartanlabs/annotation/SupportedExtension;"`.
- `./gradlew :bottools-core:apiDump` rewrites `bottools-core/api/bottools-core.api`: the three lines of the old marker go.

### Stage `release-workflow`

**Tests at its end:** `./gradlew -p build-logic gatingTest`.

`.github/workflows/release.yml`, whole. `ci.yml`, `pages.yml` and `secret-scan.yml` do not change.

```yaml
name: Release

# A release of the six artifacts, through the organization's shared workflow. By default it rehearses: it builds and
# tests one commit and checks the files that would go to Maven Central, unsigned. With `releases`, once the commit is
# published, it makes each tag and its GitHub release. The publish itself runs in SpartanLaboratories/.github
# (library-publish.yml); no secret stands here.
on:
  workflow_dispatch:
    inputs:
      commit:
        description: The full SHA of the commit to release, on the default branch
        type: string
        required: true
      coordinates:
        description: What the release holds, as group:artifactId:version, separated by spaces
        type: string
        required: true
      modules:
        description: The Gradle paths of those modules. Empty, all six
        type: string
      releases:
        description: 'Once published, the tags to make and their notes, in place of a rehearsal: [{"tag": "1.0.0", "notes": "..."}]'
        type: string
  pull_request:
    paths:
      - .github/workflows/release.yml
      - gradle.properties

permissions:
  contents: read

# One release at a time, and none is cut off by another.
concurrency:
  group: release-${{ github.event.pull_request.number || 'default' }}
  cancel-in-progress: false

jobs:
  release:
    name: Release
    permissions:
      contents: write        # for the tags and the releases; the rehearsal takes less
    # From main: a change to the shared workflow needs none here. GitHub lets no workflow tag a commit older than a change
    # to this file.
    uses: SpartanLaboratories/.github/.github/workflows/library-release.yml@main
    with:
      commit: ${{ inputs.commit || github.sha }}
      coordinates: ${{ inputs.coordinates || '' }}
      modules: ${{ inputs.modules || ':bottools-core :bottools-data-sqlite :bottools-http :bottools-stats :bottools-plugins :bottools' }}
      java-version: "21"
      releases: ${{ inputs.releases || '' }}
```

`WorkflowsAgreementGatingTest.kt`:

- "every action is pinned to one of the six planned commits" allows one exception, exactly
  `SpartanLaboratories/.github/.github/workflows/library-release.yml@main`, and only in `release.yml`. The exception is
  left out of the set compared with `PINNED_COMMITS`: `ci.yml` and `pages.yml` still use all six.
- "the Release workflow holds no write permission and triggers only on the four version tags" and `TAG_PATTERNS` give way
  to three cases, in the [test plan](#test-plan).
- The class KDoc follows. The cases on names and concurrency groups hold with the new file: its workflow name, job name
  and group are shared with no other file.

### Stage `texts`

**Tests at its end:** `./gradlew -p build-logic nonfunctionalTest --tests '*HeaderStylesheet*'`, for the style sheet's
comment.

#### `CONTRIBUTING.md`

Lines 12 to 15, the markers:

```markdown
- The Experimental tier's opt-in marker is `@ExperimentalBotToolsApi`; the marker that gates implementing a seam is
  `ExperimentalForInheritanceBotToolsApi`, which is the argument of `@SubclassOptInRequired` and `@OptIn` and is never
  applied to a declaration directly. Both are in `com.spartanlabs.bottools.annotation`, in `bottools-core`. The
  Supported Extension tier's marker is the organization's `@SupportedExtension`, from
  `io.github.spartanlaboratories:markers-core`, which `bottools-core` brings.
```

Line 24: "the fixtures' sources variant the publishing plugin adds" becomes "the fixtures' sources variant the Maven
publish plugin adds".

Lines 33 and 34, the first sentence of the bullet; the rest of the bullet stays, rewrapped:

```markdown
- `config/detekt/detekt.yml` holds what this repository adds to detekt's default rules and to the build framework's own
  configuration, which switches `SuspendFunSwallowedCancellation` on: the call ban, the import ban and eleven loosened
  rules.
```

Line 48, the row of `bottools-core`: "the stability markers" becomes "the experimental markers", and the last column
reads "JDA, kotlinx-coroutines, markers-core (`api`); jda-ktx, kotlin-logging, slf4j-api (`implementation`)".

Lines 55 to 60:

```markdown
The build runs on the organization's
[JVM build framework](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework): its JVM library plugin
compiles, checks and tests a module, and its publishing plugin publishes it. `build-logic/` holds the one convention
every module applies, `bottools.published-library`: both plugins, the values the six modules share (the Java floor, the
experimental marker, the test packages, the repository's address, the POM's inception year, the footer of the API
reference), and the skip that keeps test fixtures out of every publication, with its check.

To add a module: add its directory, a line in `settings.gradle.kts`, a `plugins {}` block applying
`bottools.published-library`, its POM name and description in `spartanBuild { pom { … } }`, and its name in
`BotToolsBuild.FEATURE_MODULES`, the root script's `featureModules` and the `modules` of
`.github/workflows/release.yml`; gating tests keep those three equal. The list of artifacts that `ci.yml` checks is kept
by hand. A module with no public declaration has a zero-byte ABI dump under `api/`; when the first declaration arrives,
run `./gradlew apiDump` and review the dump with the change.
```

Lines 89 to 94, under "Kotlin". The bullets that follow them stay, save the last:

```markdown
The build is on Kotlin 2.5, at language and API version 2.5. Consumers compile with Kotlin 2.4.0 or newer.

- The build framework sets the versions of Kotlin, Dokka, detekt, the binary-compatibility validator, the Maven publish
  plugin, JUnit and the tests' Logback. Its own version stands in two lines, the import of its catalog in the root
  `settings.gradle.kts` and in `build-logic/settings.gradle.kts`, which `RootScriptsAgreementGatingTest` keeps equal.
  Moving to another release of the framework changes those two lines and runs every test again, `build-logic`'s own
  included.
```

Lines 104 to 107, the rule on Dokka's pull request 4628, go.

Lines 109 to 123, "Publishing":

```markdown
## Publishing

Nothing of this library is published yet. A release goes out through GitHub Actions, never from a computer:

1. This repository's `Release` workflow rehearses it: it builds and tests one commit and checks the files that would go
   to Maven Central, unsigned. It runs on a pull request that changes the workflow or the root's `gradle.properties`,
   where the version stands, and by hand for a commit of the default branch that holds a release's version (it refuses a
   `-SNAPSHOT` one).
2. The organization's workflow
   [Publish a library](https://github.com/SpartanLaboratories/.github/actions/workflows/library-publish.yml) builds and
   tests the merged commit, signs the six artifacts and publishes them as one deployment. It holds the signing key and
   the Central account, and this repository holds neither.
3. The `Release` workflow, started with `releases`, then makes the tag, which is the version alone (`1.0.0`), and its
   GitHub release.

A version on Maven Central cannot be changed, removed or uploaded again.

No snapshot is published, by hand or by a workflow: publishing them from the default branch is a later step of the
[roadmap](docs/plans/94-bottools-and-magicbot/architecture.md). Until the first release a consumer builds against a
checkout of this repository, with Gradle's `--include-build`.
```

Lines 125 to 130, "Versioning":

```markdown
## Versioning

BotTools follows the organization's
[versioning standard](https://github.com/SpartanLaboratories/.github/blob/main/policy/public-surface/versioning.md).
The group and the version stand once, in the root's `gradle.properties`. The six artifacts (`bottools-core`,
`bottools-data-sqlite`, `bottools-http`, `bottools-stats`, `bottools-plugins` and `bottools`) share the version. A
`build:` or `ci:` change moves no version.
```

#### `README.md`

- Line 12: "the command model, bot runtime, storage ports and the experimental markers".
- Lines 20 and 21: "`bottools-core` holds the two experimental markers, `@ExperimentalBotToolsApi` and
  `ExperimentalForInheritanceBotToolsApi`, the failure model: …", the list going on as it is. The paragraph ends with a
  new sentence: "A seam an application may implement carries the organization's `@SupportedExtension`, from
  `markers-core`, which `bottools-core` brings."
- Lines 37 to 39: the sentence "The build is on the Kotlin 2.5 release candidate … before the first release." goes.
- Line 168:

  ```markdown
  JDK 21 or newer runs Gradle; the toolchain and the Java floor are 21. The build runs on the organization's
  [JVM build framework](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework), which sets the versions of
  Kotlin, Dokka and detekt.
  ```

#### `CHANGELOG.md`

- The header's link to the versioning standard becomes
  `https://github.com/SpartanLaboratories/.github/blob/main/policy/public-surface/versioning.md`; its sentence stays.
- "Added", the first entry (lines 13 to 16): "with the `build-logic` convention plugin `bottools.published-library`; the
  opt-in marker `@ExperimentalBotToolsApi`;" replaces the two conventions and the two markers.
- "Added", the logging events (lines 71 to 73): the entry ends at "and brings no logging backend."
- "Added", the test fixtures (line 47): "a fourth check of what is published" becomes "a check of what is published".
- "Changed", line 123: "the Kotlin Gradle plugin 2.5.0".
- "Changed", a new entry:

  ```markdown
  - The build runs on the organization's JVM build framework 1.0.1 in place of conventions of its own; the framework
    sets the versions of Kotlin, Dokka, detekt, JUnit and the tests' Logback. `@SupportedExtension` is the
    organization's, `com.spartanlabs.annotation.SupportedExtension` from
    `io.github.spartanlaboratories:markers-core`, an `api` dependency of `bottools-core`. The POMs name the licence
    `Apache-2.0`. The `Release` workflow is a call of the organization's shared one, which rehearses a release and
    makes its tag after the publish.
  ```
- "Fixed", two entries:

  ```markdown
  - The POMs' SCM connection is https; it named the `git://` protocol, which GitHub does not serve.
  - `verifyJavaFloor` holds the classes under `META-INF/versions/` to the floor, except those in the folder of a release
    above it.
  ```

#### `docs/dokka/styles/dokka-styles.css`

Lines 4 to 6 of the head comment; no rule of the sheet changes:

```css
 * Loaded by the root build.gradle.kts and, in each module, by the build framework's publishing plugin, which takes
 * every style sheet of this folder, as `pluginsConfiguration.html.customStyleSheets`. Dokka links them AFTER its own
 * style.css / main.css / ui-kit.min.css - so a same-specificity rule here wins. Almost everything in Dokka 2.x
```

### Stage `published-files`

It changes no file. It shows the [acceptance](#acceptance) points: 1 for the build and both suites, 2 for the published
files, 3 to 5 for the dumps, the core's run and the old pins and names. Acceptance 6 is read from the pull request.

## Documentation impact

| Level | What moves in this change |
|---|---|
| 1, API contracts | the KDoc of `EventLog` and of `BotToolsBuild` |
| 1, comments in build scripts, workflow and tests | every comment and test KDoc that names a removed convention, constant or test, as listed by file above |
| 2, the API reference | follows from level 1 and the sources: `SupportedExtension`'s page goes, the source links change |
| 3 | `README.md` needs its update (the markers, the toolchain line, the release candidate); `CONTRIBUTING.md`; `CHANGELOG.md`; this plan and the issue's `consequences.md`; dated notes on the follow-ups this change closes, in the consequences of the [build skeleton](../1-bottools-consolidation/3-phase-1-build-skeleton/consequences.md#6-follow-ups) (sections 5 and 6) and of the [core foundation](../1-bottools-consolidation/4-phase-2-core-foundation/consequences.md#6-follow-ups) (section 6) |
| 4 | the state board, updated with the landing; no file change of this plan |

## Test plan

No suite is left out: `bottools-core`'s code changes; the three test classes of `bottools-data-sqlite` and
`bottools-stats` are linkage tests against `bottools-core`, which this change compiles with another Kotlin version;
`bottools-http`, `bottools-plugins` and the umbrella have no tests, and their published files are compared instead;
`build-logic`'s tests exercise the build that changes. Each stage runs only what exercises it, and both suites run whole
once, at the end.

### New gating cases

Set **gating**, package `com.spartanlabs.testing.gating.bottools.buildlogic`, folder
`build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/`.

| Class | Case | Asserts |
|---|---|---|
| `RootScriptsAgreementGatingTest` | both settings scripts import the same build-catalog version, each once | with line comments taken out, `build-catalog` stands once in the root settings and once in `build-logic/settings.gradle.kts`, each in a `from("io.github.spartanlaboratories:build-catalog:<version>")`, and the two versions are equal |
| `RootScriptsAgreementGatingTest` | the root's gradle.properties holds the group and one version | its one line that starts with `group` is `group=io.github.spartanlaboratories`, and exactly one line sets `version`; no version is written in the test, so a release does not change it |
| `RootScriptsAgreementGatingTest` | the settings resolve the modules from Maven Central alone, and no build script declares a repository | the root settings' `dependencyResolutionManagement` block names `repositories` once, as `repositories { mavenCentral() }`; with line comments taken out, the root script, the six module scripts and the convention's script hold neither `repositories` nor `mavenLocal` |
| `BuildLogicPluginsGatingTest` | the published-library plugin is the only convention plugin | `src/main/kotlin` holds exactly one `*.gradle.kts` file, `bottools.published-library.gradle.kts` |
| `BuildLogicPluginsGatingTest` | the published-library plugin applies the framework's two plugins | its `plugins` block holds `id("io.github.spartanlaboratories.build.jvm-library")` and `id("io.github.spartanlaboratories.build.publishing")` |
| `BuildLogicPluginsGatingTest` | the published-library plugin states the Java floor and the test packages | its `spartanBuild` block holds `javaFloor = 21` and `testSets { packageSuffix = "bottools" }`. Nothing else holds the two: the floor check passes at whatever floor is stated, and a set's task that finds no test passes. The address and the inception year are held by `PublishToMavenLocalEndToEndTest`, the experimental marker by `apiCheck` on the core's dump, and the framework requires a footer |
| `WorkflowsAgreementGatingTest` | the Release workflow starts by hand and on a pull request that changes it or gradle.properties, and on nothing else | the keys of `on:` are exactly `workflow_dispatch` and `pull_request`; the `paths` are exactly `.github/workflows/release.yml` and `gradle.properties` |
| `WorkflowsAgreementGatingTest` | only the calling job of the Release workflow may write | the workflow's `permissions` are `contents: read`; with comments taken out, the one line that holds `write` is `contents: write`, inside the job |
| `WorkflowsAgreementGatingTest` | the Release workflow releases the feature modules and the umbrella by default | the default of `modules` equals `FEATURE_MODULES` and then `UMBRELLA`, each with a leading `:`, joined by spaces |

### Changed tests

| Set | Path | What it locks down after the change |
|---|---|---|
| gating | `build-logic/…/gating/…/{RootScriptsAgreement,BuildLogicPlugins,WorkflowsAgreement}GatingTest.kt` | the cases above and those that stay |
| component | `build-logic/…/component/…/{SampleProject,JarClasses,ModuleMetadata}ComponentTest.kt` | the harness members that stay |
| deterministic | `build-logic/…/deterministic/…/BotToolsBuildDeterministicTest.kt` | the five feature modules |
| integration | `build-logic/…/integration/…/Detekt*IntegrationTest.kt` | the framework's configuration with this repository's overrides, through the one convention |
| integration | `build-logic/…/integration/…/{TestFixturesSkip,VerifyNoPublishedTestFixtures}IntegrationTest.kt` | the skip and the check on top of the framework's publication |
| e2e | `build-logic/…/e2e/…/{DokkaAggregation,IncludedBuild,PublishToMavenLocal,StrictPinConsumer}EndToEndTest.kt` | the real root script, the included build, the published files and fixtures, the strict pins |
| nonfunctional | `build-logic/…/nonfunctional/…/ConfigurationCacheReuseNonFunctionalTest.kt` | the convention and the umbrella under the configuration cache |
| component | `bottools-core/…/component/bottools/{config/ConfigPropertiesTest,config/ConfigReadTest,text/TextParserTest,text/TextCodecTest}.kt` | as before; the two text seams carry the organization's marker |
| deterministic | `bottools-core/…/deterministic/bottools/text/TextCodecsListDeterministicTest.kt` | as before |
| integration | `bottools-core/…/integration/bottools/{config/ConfigFilesIntegrationTest,logging/EventLogOutputIntegrationTest}.kt` | as before, and the JSON types of a count, a flag and a text |
| nonfunctional | `bottools-core/…/nonfunctional/bottools/logging/EventLogNonFunctionalTest.kt` | as before |
| support | `bottools-core/…/support/bottools/text/CodecCase.kt` | the same cases |

There is no uat test.

### What cannot be tested automatically

- The `Release` rehearsal runs only on GitHub: on the pull request (acceptance 6).
- A publish to Maven Central, and the tag and release after it, happen first at the first release.
- The comparison of the published files and the consumer's compile (acceptance 2) are made once, by hand or script, and no
  test repeats them.

## Risks and edge cases

| Risk | What holds |
|---|---|
| Maven Central answers some networks with 429 | a mirror is set outside the repository and never committed |
| Gradle's daemon, the Kotlin daemon and the nested builds together need several GB | few workers, and never two builds at once |
| The nested builds need the network on their first run; every generated composite resolves `build-catalog` | the required check has the network; a cold TestKit home is covered by the 30-minute timeout |
| The two catalog lines drift apart | the gating case |
| A script of the umbrella's shape names a value `modules` | it does not compile; the value is named `pinned` or read from `BotToolsBuild` |
| A theme file goes missing | a module's Dokka task no longer fails. The root's does, since its script names both files, and `HeaderStylesheetNonFunctionalTest` reads the style sheet |
| `docs/dokka/styles` or `docs/brand` gains a file | every module's pages take it |
| A framework plugin line is lost from the root script | `DokkaAggregationEndToEndTest` and `verifyDocsAggregate` |
| A module has no POM description | `generatePomFileForMavenPublication` fails, naming the setting |
| A change of `release.yml` | no workflow can tag a commit older than it; the tag is then pushed from a computer |
| A consumer's view | the published differences of acceptance 2 are all of it; no API changes but the marker's package, which no released version has |

## Version control

- Topic branch `feat/issue-89-library-on-the-framework`.
- Everything lands together in one pull request: the build does not hold with half of it. Its parts and their
  conventional types:
  - `build:` the move, with the build's tests and the core's test code;
  - `refactor(core):` the marker, public names of an unreleased API;
  - `ci:` the release workflow;
  - `docs:` the texts.
- The landing closes #89, #79 and #102. No version moves.
- The working tree is clean at the baseline; there is nothing to keep out.
- Each commit carries the attribution trailers in force for the repository.

## Interfaces with sibling units

- **#17**, publishing through the framework's own test-fixtures setting: finds the skip and the check in
  `bottools.published-library.gradle.kts` and `BotToolsBuild`.
- **The roadmap's `roots-adopt`:** finds the root's script, the umbrella's folded jars, the theme and the shared values.
- **#16** (1.0.0): finds the version line in `gradle.properties`, the inputs of `release.yml` and the bare tag.
- **The roadmap's `snapshots`:** finds the "Publishing" text of `CONTRIBUTING.md` to change.
- **The roadmap's `magicbot`:** finds the framework's version of this library in the two catalog lines, when its
  composite needs both builds on one version.
- **The framework's published test harness:** finds 12 classes here that start nested builds: 7 integration, 4 e2e and
  1 non-functional.

## Sequencing and follow-ups

The stages run in the table's order; each passes its tests without a later one.

Earlier units left work for a Kotlin, detekt, JUnit, Logback or Dokka move. What this change does with it, to be recorded
in the issue's `consequences.md`:

| Left by | Follow-up | This change |
|---|---|---|
| [Build skeleton, §6](../1-bottools-consolidation/3-phase-1-build-skeleton/consequences.md#6-follow-ups) | the Kotlin pin to 2.5.0, with the hand check before a release | closes it: the catalog brings `2.5.0`, the "-RC" leaves the README and the changelog, the hand check goes. Nothing published was built from the candidate. The parent documents keep their wording, which names `2.5.0` as the version after it |
| [Build skeleton, §5](../1-bottools-consolidation/3-phase-1-build-skeleton/consequences.md#5-known-gaps) | no guard against a release on the release candidate | ends: there is no release candidate |
| [Build skeleton, §6](../1-bottools-consolidation/3-phase-1-build-skeleton/consequences.md#6-follow-ups) | Dokka to the release that carries pull request 4628 | closes it: Dokka `2.3.1`, and the rule goes. The modules' pages build with `failOnWarning`; none has the shape the rule barred |
| [Build skeleton, §6](../1-bottools-consolidation/3-phase-1-build-skeleton/consequences.md#6-follow-ups) | detekt to a release built on Kotlin 2.5.0, or a stable 2.x | stays open: `alpha.7` is built on `2.4.10`. The bump's tests run |
| [Build skeleton, §6](../1-bottools-consolidation/3-phase-1-build-skeleton/consequences.md#6-follow-ups) | the first release's tag form | the tag patterns go; the tag is the bare version |
| [Failure foundations, §6](../1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/consequences.md#6-follow-ups) | a detekt bump re-runs the four configuration classes and checks the keys; a Kotlin move runs the cross-module guard | run: the four `Detekt…` classes and `ResultHelpersLinkageTest`; the key of `ForEachOnRange` moves |
| [Test-fixtures packaging, §6](../1-bottools-consolidation/4-phase-2-core-foundation/65-test-fixtures-packaging/consequences.md#6-follow-ups) | a detekt bump re-runs the exemptions class; the proofs of the skip and check follow a publishing bump | run: `DetektTestFixturesExemptionsIntegrationTest`, the skip's and the check's classes |
| [Ids and names, §6](../1-bottools-consolidation/4-phase-2-core-foundation/66-ids-and-names/consequences.md#6-follow-ups) | the tests that call `parse` run on 2.5.0 | run with `bottools-core`'s `test` |
| [Text codecs, §6](../1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/consequences.md#6-follow-ups) | the duration table and the cross-module guard on 2.5.0 | run: `TextCodecsDurationDeterministicTest`, `TextParserLinkageTest` |
| [Logging events, §6](../1-bottools-consolidation/4-phase-2-core-foundation/68-logging-events/consequences.md#6-follow-ups) | the logger-name case on 2.5.0 | run: `EventLogTest` |
| [Keyed stores, §6](../1-bottools-consolidation/4-phase-2-core-foundation/69-storage-keyed-stores/consequences.md#6-follow-ups) and [subscriptions and erasure, §6](../1-bottools-consolidation/4-phase-2-core-foundation/71-storage-subscriptions-and-erasure/consequences.md#6-follow-ups) | the gate test on 2.5.0 | run: `StoragePortsGateTest` |
| [Typed settings, §6](../1-bottools-consolidation/4-phase-2-core-foundation/70-typed-settings/consequences.md#6-follow-ups) and [configuration, §6](../1-bottools-consolidation/4-phase-2-core-foundation/72-configuration/consequences.md#6-follow-ups) | the dump on 2.5.0 | made again: unchanged but for the marker |

Where a later framework release moves the validator, detekt or Dokka, the tests named here run again: that is the rule of
`CONTRIBUTING.md`'s "Kotlin" section. A later graduation of a gated seam to the Supported Extension tier uses the
organization's `@SupportedExtension`.

## Considerations

None.
