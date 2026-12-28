# The library on the organization's JVM build framework: as built

- **Covers:** [SpartanLaboratories/KotlinBottools#89](https://github.com/SpartanLaboratories/KotlinBottools/issues/89),
  *"Move the build onto the organization's JVM build framework (SpartanLabsBuildFramework 1.0.0)"*, with
  [#79](https://github.com/SpartanLaboratories/KotlinBottools/issues/79), the POM's `git://` address, and
  [#102](https://github.com/SpartanLaboratories/KotlinBottools/issues/102), the classes the Java-floor check left out.
- **Plan:** [`plan.md`](plan.md), for the unit `library-on-the-framework` of
  [the roadmap](../94-bottools-and-magicbot/architecture.md#101-the-units-in-order).
- **Consequences:** [`consequences.md`](consequences.md): what the change does around it, its known gaps, the outcome of
  the plan's assumptions, and the follow-ups.
- **Branch:** `feat/issue-89-library-on-the-framework`.

---

## What was built

The library's build stands on the organization's JVM build framework `1.0.1`, as [the plan designs it](plan.md#design)
but for the [deviations](#deviations). The six artifacts stay at `1.0.0-SNAPSHOT`, and nothing is published or tagged.

- **The framework's catalog** ([plan](plan.md#the-frameworks-catalog-and-the-tools-versions)): both settings scripts
  import `io.github.spartanlaboratories:build-catalog:1.0.1` as `spartan`. It brings Kotlin `2.5.0`, Dokka `2.3.1`,
  detekt `2.0.0-alpha.7`, the JUnit BOM `5.14.5`, the tests' Logback `1.6.8`, the Maven publish plugin `0.37.0` and the
  binary-compatibility validator `0.18.2`. The modules resolve from Maven Central, declared once, in the root settings.
- **The one convention** ([plan](plan.md#the-module-convention)): `bottools.published-library` applies the framework's
  two plugins and states what the six modules share: the Java floor 21, the experimental marker, the package suffix of
  the tests, the repository's address, the inception year and the footer. Beside it `build-logic` holds `BotToolsBuild`,
  `TestFixturesScan` and `VerifyNoPublishedTestFixtures`.
- **The two defects:** every POM's SCM connection is `https` (#79). The Java-floor check, now the framework's, holds the
  classes under `META-INF/versions/N/` to the floor unless `N` is a release above it (#102).
- **The skip of the test fixtures** ([plan](plan.md#the-skip-that-keeps-test-fixtures-unpublished)): the convention
  makes the publication itself, with the jars the framework would choose, so all three fixtures variants exist when the
  skip runs. `verifyNoPublishedTestFixtures`, its class unchanged, is on `check` and runs before every publication.
- **The modules' scripts** ([plan](plan.md#the-modules-scripts)): each states its POM name, its description and its
  dependencies. The umbrella also pins its five modules strictly, and hands the pins and the modules to the framework's
  checks of the metadata and of its two folded jars. `bottools-core` declares the tests' Logback, which its tests
  compile against.
- **The root** ([plan](plan.md#the-roots-api-reference-and-its-check)): it names the framework's two plugins and the
  serialization compiler plugin, applied to nothing, and keeps the aggregated API reference with `verifyDocsAggregate`.
  `gradle.properties` holds the group and the version.
- **The marker** ([plan](plan.md#the-supportedextension-marker)): `TextParser` and `TextCodec` carry
  `com.spartanlabs.annotation.SupportedExtension` from `markers-core` `1.0.0`, an `api` dependency of `bottools-core`.
  The library's own annotation, its test and its lines in the API dump are gone.
- **detekt and the core's code** ([plan](plan.md#the-cores-test-code-and-one-kdoc)): `detekt.yml` names `ForEachOnRange`
  in the rule set `standard-library` and leaves `SuspendFunSwallowedCancellation` to the framework's configuration. The
  core's test code has no finding of the newer detekt. The KDoc of `EventLog` says that from `1.6.8` on Logback's JSON
  encoder writes a count or a duration as a number and a flag as a boolean.
- **The release workflow** ([plan](plan.md#the-release-workflow)): `release.yml` calls the organization's shared
  workflow, by hand or on a pull request that changes it or `gradle.properties`. Only the calling job may write, no run
  cuts off another, and the default is all six modules.
- **The build's own tests** ([plan](plan.md#the-builds-own-tests-what-stays)): 25 classes, counted by set under
  [Measurements](#measurements).
- **The texts** ([plan](plan.md#stage-texts)): `README.md`, `CONTRIBUTING.md`, `CHANGELOG.md` and the head comment of
  the API reference's style sheet read as the plan words them.

---

## Acceptance

| Point of [the plan](plan.md#acceptance) | Result |
|---|---|
| 1, the build and both suites | Both commands pass ([Measurements](#measurements)) |
| 2, the published files | The branch and the baseline publish the same files, five for each of the six artifacts. They differ where the plan lists it, and [in more places](#the-published-files-differ-in-more-places-than-the-plans-list). The root's aggregated index page and the pages' logo are byte for byte the baseline's |
| 2, a consumer | A build of its own on Kotlin `2.4.21` and Java 21, with the umbrella as its one dependency, compiles and runs. It resolves `kotlin-stdlib` `2.5.0` and `markers-core` `1.0.0`, and marks an interface of its own with `@SupportedExtension` |
| 3, the API dumps | The old marker's three lines leave `bottools-core/api/bottools-core.api`. No other dump changes |
| 4, the core's run | 776 cases, none failed and none skipped. The tests that rest on a pin pass in all three modules that have them |
| 5, the old names and pins | The plan's command prints nothing |
| 6, the release rehearsal | It runs on this change's own pull request alone. What holds without that run stands with [the plan's assumptions](consequences.md#5-known-gaps) |

## Measurements

986 cases in 136 classes pass; none fails and none is skipped. The cases, with the classes in brackets:

| Set | `build-logic` | `bottools-core` | `bottools-data-sqlite` | `bottools-stats` | All |
|---|---|---|---|---|---|
| gating | 35 (3) | 70 (12) | | | 105 (15) |
| component | 39 (6) | 559 (59) | | | 598 (65) |
| integration | 50 (7) | 22 (5) | 39 (2) | 1 (1) | 112 (15) |
| deterministic | 14 (2) | 98 (24) | | | 112 (26) |
| e2e | 16 (4) | | | | 16 (4) |
| nonfunctional | 16 (3) | 27 (8) | | | 43 (11) |
| All | 170 (25) | 776 (108) | 39 (2) | 1 (1) | 986 (136) |

| Run | Result |
|---|---|
| `./gradlew build`, every one of its 109 tasks run | passes in 1 min 26 s |
| `./gradlew -p build-logic test integrationTest e2eTest nonfunctionalTest`, with the nested builds' downloads on disk | passes in 5 min 42 s |
| the API reference: the pages of each module and the aggregate generated again, then `verifyDocsAggregate` | passes with no warning |

The builds took Maven Central's artifacts from a mirror. Comments edited after these runs change no signature, behaviour
or assertion.

---

## Deviations

### Two gating cases write "gradle properties" for the file's name

- **Departs from:** [`plan.md`, New gating cases](plan.md#new-gating-cases), which names a case of
  `RootScriptsAgreementGatingTest` "the root's gradle.properties holds the group and one version", and one of
  `WorkflowsAgreementGatingTest` "the Release workflow starts by hand and on a pull request that changes it or
  gradle.properties, and on nothing else".
- **As built:** "the root's gradle properties hold the group and one version" and "the Release workflow starts by hand
  and on a pull request that changes it or gradle properties, and on nothing else". What they assert is the plan's.
- **Why:** a Kotlin function name in backticks cannot hold a full stop on the JVM.
- **What that part of the plan was based on:** the roadmap, by which the library calls the shared release workflow
  ([section 7.4](../94-bottools-and-magicbot/architecture.md#74-the-organizations-release-process)) and a release is a
  landing that moves the version
  ([section 10.5](../94-bottools-and-magicbot/architecture.md#105-the-releases-and-what-waits-for-each)). Both hold, and
  neither names a test.

### The published files differ in more places than the plan's list

- **Departs from:** [`plan.md`, Acceptance](plan.md#acceptance), point 2, which lists the only differences of the
  published files from the baseline's. For `bottools-core` it names `TextCodec` and `TextParser` in the classes jar and
  the sources jar. For the javadoc jars it names the removed page, the "View source" links, the marker's name as plain
  text and one rendering change in `RecordedTime.At`, and it calls the style sheet unchanged.
- **As built:** beside the listed differences, an entry-by-entry comparison shows the following.

  | Published file | Entry | Difference | Cause |
  |---|---|---|---|
  | sources jars of `bottools-core` and `bottools` | `EventLog.kt` | one sentence of the class KDoc | the plan's change to that KDoc |
  | `bottools-core`'s jar | `EventLog.class`, `EventLogKt.class` | line numbers only | the KDoc is one line longer |
  | javadoc jars of both | the page of `EventLog` | the same sentence | the plan's change to that KDoc |
  | javadoc jars of both | the six pages in `-event-log/` | the "View source" links into `EventLog.kt` point one line further down | the KDoc is one line longer |
  | javadoc jars of both | the index pages of `ConfigInputs`, `RecordedTime` and `RecordedTime.At`, and the constructor page of `Setting` | references to a constructor's parameters are links to the constructor's page; they were unresolved in `bottools-core`'s jar and named a page `--root--.html` in the umbrella's | Dokka `2.3.1` |
  | javadoc jars of both | the index pages of `BotToolsException` and `StorageException` | the same references: still unresolved in `bottools-core`'s jar, with another `data-unresolved-link` id; links to the constructor's page in the umbrella's | Dokka `2.3.1` |
  | javadoc jars of both | `suspend-catching.html` | the hash in the class name `commenttable@<hash>` of its code samples | the hash changes from run to run |
  | javadoc jars of both | the index page of the package `annotation`, the navigation, `scripts/pages.json` and, in `bottools-core`'s, `package-list` | no entry for `SupportedExtension` | its page is gone |
  | javadoc jars of both | `styles/dokka-styles.css` | the head comment only | the plan's change to that comment |

- **Why:** the causes in the table are checked. The baseline's sources with Dokka `2.3.1` in place of `2.3.0`, and
  nothing else changed, give exactly the differences the table puts down to Dokka, in both jars. Two builds of the
  baseline with Dokka `2.3.0` give two hashes. No signature, instruction or style rule differs.
- **What that part of the plan was based on:**
  [the plan's facts on the tools](plan.md#facts-about-the-framework-and-the-tools), which take Dokka's changes from
  [its release notes](https://github.com/Kotlin/dokka/releases/tag/v2.3.1), and
  [section 7.1 of the roadmap](../94-bottools-and-magicbot/architecture.md#71-the-build-frameworks-roadmap), by which
  Dokka's version comes with the framework.

### Two cases of `ReleasableMetadataIntegrationTest` stay, in the end-to-end tests

- **Departs from:** [`plan.md`, What goes](plan.md#the-builds-own-tests-what-goes), which removes the class and says
  that the framework proves its seven cases.
- **As built:** the framework proves five of them. The other two are kept here:
  - `StrictPinConsumerEndToEndTest`, "the umbrella's POM manages every pinned module at the pin and holds no strictly";
  - `PublishToMavenLocalEndToEndTest`, "every module's metadata asks for the standard library at the build's Kotlin
    version". The expected version is the one the nested build's own Kotlin plugin reports.
- **Why:** the framework's tests read strict pins in the module metadata alone. None reads the `dependencyManagement`
  block of an umbrella's POM, which carries the pins to a Maven consumer. They check that `kotlin-stdlib` is asked for
  and resolves, and not at which version.
- **What that part of the plan was based on:** the framework's
  [class of the same name][bf-metadata-test] at its tag `1.0.1`, and
  [section 7.1 of the roadmap](../94-bottools-and-magicbot/architecture.md#71-the-build-frameworks-roadmap), which keeps
  the tests of the library's own strict-pin consumer here.

### Four cases more than the plan's list

- **Departs from:** [`plan.md`, New gating cases](plan.md#new-gating-cases), which lists nine cases, and
  [What stays](plan.md#the-builds-own-tests-what-stays), where `ConfigurationCacheReuseNonFunctionalTest` keeps its six.
- **As built:** beside those:
  - `RootScriptsAgreementGatingTest`, "the umbrella pins every feature module strictly and hands them all to the checks
    of its pins and its jars";
  - `RootScriptsAgreementGatingTest`, "no build script sets a group, a version or coordinates";
  - `WorkflowsAgreementGatingTest`, "no run of the Release workflow cuts off another, and the releases it is given reach
    the shared workflow";
  - `ConfigurationCacheReuseNonFunctionalTest`, "the umbrella's two jar guards and its metadata check pass in the first
    check".
- **Why:** each holds a setting whose loss fails no other test. Without the umbrella's `strictPins` and
  `umbrellaJars.modules` the framework checks no pin and skips both jar guards. A module's own `version` would replace
  the one of `gradle.properties`. With `cancel-in-progress: true` one release would stop another halfway, and without
  `releases` the workflow only ever rehearses.
- **What that part of the plan was based on:**
  [section 7.1 of the roadmap](../94-bottools-and-magicbot/architecture.md#71-the-build-frameworks-roadmap), by which
  the tests of the library's own scripts and workflows stay here.

[bf-metadata-test]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/1.0.1/build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ReleasableMetadataIntegrationTest.kt
