# Unpublished test fixtures: consequences

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#65](https://github.com/SpartanLaboratories/KotlinBottools/issues/65),
  *"Phase 2 · 2 — Unpublished test fixtures in the build conventions"*, a sub-issue of
  [#4](https://github.com/SpartanLaboratories/KotlinBottools/issues/4).
- **What this document is:** what the change does to its surroundings and what it leaves behind:
  - the published artifacts;
  - the blast radius in this repository, on GitHub and in the documents;
  - adoption;
  - the sibling units and the neighbouring issues;
  - the known gaps, and the outcome of the plan's assumptions;
  - the follow-ups.

  It is written with the plan and brought up to date once the change is built.
- **Related:**
  - [`plan.md`](plan.md): the change, file by file;
  - [`final-implementation.md`](final-implementation.md): the change as built, and what it measured;
  - the phase design, [`../architecture.md`](../architecture.md#131-the-units), unit `test-fixtures-packaging` (§13.1, row 2),
    with the systems it implements in [§7.8](../architecture.md#78-the-port-contract-suite) and
    [§7.11](../architecture.md#711-build-changes);
  - the phase's findings on packaging the contract suite,
    [`../research/contract-suite-packaging.md`](../research/contract-suite-packaging.md);
  - the phase's [`../consequences.md`](../consequences.md).

---

## 1. Published artifacts

None. Nothing is published and no version moves: the modules stay at `1.0.0-SNAPSHOT`, and no ABI dump changes.

- **Every publication is checked first.** The six published modules, `bottools-core`, `bottools-data-sqlite`,
  `bottools-http`, `bottools-stats`, `bottools-plugins` and the umbrella `bottools`, each register
  `verifyNoPublishedTestFixtures`. It runs in the module's `check` and before every task that publishes one of the module's
  publications, to Maven Local or to Maven Central, and fails on a variant named `testFixtures…` or a capability named
  `…-test-fixtures` in a generated `.module` file ([plan §6.1](plan.md#61-the-scan), [§6.4](plan.md#64-the-convention)).
  No module carries either, so every publication holds the five files it held before: the `.jar`, the `-sources.jar`, the
  `-javadoc.jar`, the `.module` file and the POM.
- **A module with test fixtures publishes none of them.** No module applies `java-test-fixtures` yet. One that does still
  publishes those five files: its `.module` file holds `apiElements`, `runtimeElements` and `sourcesElements` alone, its POM
  lists no dependency that only the fixtures bring, and no `-test-fixtures` jar is published
  ([plan §5.2](plan.md#52-how-the-skip-and-the-check-meet-a-publication)). Inside the build the fixtures are compiled,
  packaged by `testFixturesJar` and on the module's own test classpath.
- **What the artifacts ask of a consumer:** nothing new.

---

## 2. Blast radius

### 2.1 This repository

- **`build-logic`'s main sources:** two new files, `TestFixturesScan.kt` and `VerifyNoPublishedTestFixtures.kt`; in
  `BotToolsBuild.kt`, the task's name and its registration function; in `bottools.published-library.gradle.kts`, the skip,
  the registration and the two hooks ([plan §6](plan.md#6-file-by-file-changes)).
- **Every published module** runs one more task in `check`. It reads one small file per publication and is up to date after
  a pass. No module's build script, library source, ABI dump or catalog entry changes.
- **`config/detekt/detekt.yml`** gives nine default rules an `excludes` list of their own, detekt's test paths restated with
  `**/testFixtures/**` at the end, and adds `**/src/testFixtures/**` to `InjectDispatcher`'s list
  ([plan §6.6](plan.md#66-the-detekt-file-its-copy-and-its-pins)). The file applies to the six modules, which all apply the
  library convention. In their main and test sources each of the nine reaches what detekt's defaults have it reach, and none
  of the six has a `src/testFixtures` yet, so no finding changes today. The two source guards, `SuspendFunSwallowedCancellation`
  and `MaxLineLength` are as they were.
- **`build-logic`'s tests:**
  - `SampleProject` gains `withTestFixtures` and `FixturesOrder`, and its copy of the detekt configuration follows the file;
  - the two gating classes pin the skip, the check's two hooks and the ten `testFixtures` entries of the detekt file
    ([plan §8.3](plan.md#83-gating-set));
  - three component classes, one of them for the factory
    ([`final-implementation.md` §4.2](final-implementation.md#42-the-tests-pin-cases-beyond-the-tables-of-plan-8)), and one
    deterministic class are new ([plan §8.1](plan.md#81-component-set), [§8.2](plan.md#82-deterministic-set));
  - three integration classes are new, for the skip, the check and the detekt exemptions, and the four classes of the detekt
    configuration seed `src/testFixtures` as well ([plan §8.4](plan.md#84-integration-set));
  - the Maven Local end-to-end test and the configuration-cache test each give one module test fixtures
    ([plan §8.5](plan.md#85-end-to-end-and-nonfunctional-sets)).

  Every other class is unchanged ([plan §8.6](plan.md#86-the-existing-classes-and-whether-they-change)).
- **Documentation:** `CONTRIBUTING.md` (the `build` row, a row for the new check, a coding rule for test fixtures and the
  detekt rule) and `CHANGELOG.md` (`[Unreleased]`), as [plan §6.9](plan.md#69-readmemd-changelogmd-and-contributingmd) sets
  out. `README.md` does not change: it names no build check, version or detekt rule.

### 2.2 GitHub

- **CI.** The build job's `./gradlew build` runs the new check in the six modules, and its `publishToMavenLocal` runs it
  before each publication; the step that checks the six published artifacts finds the same five files per module. The
  build-logic job runs the new and extended tests: four new nested-build workspaces lengthen it, and five existing ones
  compile test fixtures as well.
- **Release.** The release workflow's `./gradlew build verifyReleasableMetadata` runs the new check through `build`, and
  every task that publishes a publication to Maven Central depends on it.
- Nothing else on GitHub changes: no workflow, label, setting or release.

### 2.3 Documents and boards

- **The phase research names other rules to restate.** Its finding F7, in
  [`../research/contract-suite-packaging.md`](../research/contract-suite-packaging.md), lists rules that are not the nine
  the change restates ([plan §5.3](plan.md#53-what-the-detekt-exemption-is)). The finding stays as written, as the record of
  what was found, and the phase research's verification results record what the build found against it
  ([`../research/README.md`](../research/README.md#verification-results)).
- **The state boards** under `docs/dashboards/` are regenerated from the code when the work lands.
- **The work boards** of this issue and of the issues above it (#4, #1) record the change; they are generated.

---

## 3. Adoption

- **In scope, with this change:** the four nested-build classes of the detekt configuration give their samples test
  fixtures and seed them; `SampleProject`'s copy of the configuration follows the file; the Maven Local end-to-end test and
  the configuration-cache test give `lib-a` test fixtures.
- **No change:**
  - the three existing checks of what is published, `verifyJavaFloor`, `verifyNoLoggingBackend` and
    `verifyReleasableMetadata`. They sit beside the new check, and with the skip in place they read the variants they read
    today: the phase research observed the floor and metadata checks count two library variants with the skip and four
    without it, and the logging check read no fixtures dependency either way (F4);
  - the umbrella's two jar checks, which read each module's `src/main/kotlin` and the re-exported `sourcesElements`, never the
    fixtures' sources (F4);
  - `bottools.kotlin-library`, whose by-name detekt wiring puts `detektTestFixtures` on `check` as it is, and explicit API
    mode, Dokka and the validator, which leave the `testFixtures` compilation alone by design
    ([plan §4](plan.md#4-non-goals));
  - `ModuleMetadataComponentTest`, which names `testFixturesApiElements` only as a variant the umbrella's metadata lacks.
- **No module adopts the conventions with this change:** none applies `java-test-fixtures`
  ([plan §4](plan.md#no-module-applies-java-test-fixtures)).
- **Later adopters** are `bottools-core`, with the contract suite (#69), `bottools-http`, with `FakeApiClient` (#8), and any
  later module that applies the plugin. None of them needs a change to the build ([§4](#4-sibling-units-and-neighbouring-issues)).

---

## 4. Sibling units and neighbouring issues

**The units of this phase** that this change meets ([architecture §13.1](../architecture.md#131-the-units)):

- **#64 `failure-foundations`** (landed). Its two source guards and `SuspendFunSwallowedCancellation` stay as they are, byte
  for byte, and hold test fixtures as they hold test sources; a seed in `src/testFixtures` proves each
  ([plan §6.8](plan.md#68-the-detekt-proofs)). `InjectDispatcher`'s list gains the fixtures path, and `MaxLineLength` is
  unchanged. The file keeps one `style:` key, `MagicNumber` joining the block #64 added, and `SampleProject.DETEKT_CONFIG`
  stays equal to the file as it changes. This carries out what #64 leaves to this unit: the `detektTestFixtures` seed for
  the two guards ([its consequences, §6](../64-failure-foundations/consequences.md#6-follow-ups)) and the copy of the
  configuration kept equal to the file, with no `excludes` on either guard and `**/testFixtures/**` only on the rules test
  code trips ([its §4](../64-failure-foundations/consequences.md#4-sibling-units-and-neighbouring-issues)).
- **#69 `storage-keyed-stores`**, the first to apply `java-test-fixtures`, to `bottools-core`, with the contract suite. It
  relies on, and changes none of:
  - the skip, whichever order `bottools-core` applies the two plugins in, with no `withVariantsFromConfiguration` of its own;
  - `:bottools-core:verifyNoPublishedTestFixtures` in `:bottools-core:check` and before each of its publications, with no
    wiring of its own;
  - the nine exemptions and the dispatcher exemption, for the suite's backtick names, its many tests per class, its literal
    test data and its tests on real threads;
  - `detektTestFixtures` on `check`, with type resolution.

  The suite is held to both guards and to `SuspendFunSwallowedCancellation`: `bottools-core/src/testFixtures` is inside the
  import guard's `includes`. A rule outside the ten that the suite trips is fixed in the suite, or suppressed on its
  declaration with a one-line reason ([plan §11](plan.md#11-interfaces-with-sibling-units)). This change lands before #69.

  > **Dated note, 2026-12-23.** Closed by `storage-keyed-stores` (#69): `bottools-core` applies `java-test-fixtures` under
  > these conventions and changes none of them
  > ([its as-built record, §1](../69-storage-keyed-stores/final-implementation.md#1-what-was-built)), and the suite
  > passes `detektTestFixtures` with no suppression
  > ([§2](../69-storage-keyed-stores/final-implementation.md#2-acceptance)).
- **#71 `storage-subscriptions-and-erasure`** completes the contract suite in core's test fixtures under the same
  conventions, with no change to the build.

  > **Dated note, 2026-12-24.** Closed by `storage-subscriptions-and-erasure` (#71): the suite has a class for each of the
  > six ports ([its as-built record, §1](../71-storage-subscriptions-and-erasure/final-implementation.md#1-what-was-built)),
  > and no convention and no build file changes with it
  > ([its consequences, §2.1](../71-storage-subscriptions-and-erasure/consequences.md#21-this-repository)).
- **#66 `ids-and-names`, #67 `text-codecs`, #68 `logging-events`, #70 `typed-settings` and #72 `configuration`** neither
  provide nor expect anything of this change.
- **The dump.** This change touches no ABI dump, so it takes no place in the order of the units that do.

**Neighbouring issues:**

- **#8, the HTTP call surface,** applies `java-test-fixtures` to `bottools-http` for `FakeApiClient` and needs no change to
  the build: the skip, the check and the exemptions apply wherever the plugin is applied, and the import guard reads
  `bottools-core` alone.
- **#6, the SQLite storage,** runs core's contract suite in `bottools-data-sqlite`'s integration set through
  `testImplementation(testFixtures(project(":bottools-core")))`
  ([architecture §7.8](../architecture.md#78-the-port-contract-suite)). The skip takes the fixtures' variants out of the
  published component alone; the configurations that dependency resolves stay in the build ([§5](#5-known-gaps)). #6, or the
  WebTools adapter (#9), also moves the event-capture helper into core's test fixtures, under these conventions.
- **#17, Phase 18,** publishes the test fixtures: it removes or conditions the skip and relaxes the check, each in one place,
  and turns explicit API mode and Dokka on for the fixtures. The proofs of the skip, of the check and of the Maven Local
  publication assert the opposite of what it wants, so they change with it ([plan §11](plan.md#11-interfaces-with-sibling-units)).
- **Other repositories:** none is touched; MagicBot and WebTools are not affected.

---

## 5. Known gaps

- **The check knows test fixtures by their names.** A variant named otherwise, whose capability does not end in
  `-test-fixtures`, passes it whatever it holds; the convention reserves the prefix and the suffix for test fixtures, and
  `CONTRIBUTING.md` says so ([plan §9](plan.md#9-risks-and-edge-cases)).
- **The check's failure message credits `java-test-fixtures` with all three variants.** Its last sentence says that
  `bottools.published-library` "skips the three variants of java-test-fixtures"; the plugin adds two of them, and
  vanniktech adds the third, the fixtures' sources variant ([plan §2.2](plan.md#22-outside-world-facts-this-unit-rests-on),
  [§6.2](plan.md#62-the-task)). `VerifyNoPublishedTestFixturesComponentTest` pins the sentence as it stands. The skip
  names all three; only the sentence is inexact.
- **`**/testFixtures/**` matches a directory of that name anywhere in a path,** as detekt's own `**/test/**` does: a package
  directory named `testFixtures` in main sources would be exempt from the nine rules. `InjectDispatcher`'s entry is anchored at
  `src/`. No source set or package of that name exists, and the gating test pins the ten entries.
- **No nested build shows that the nine rules still leave `src/test` alone under their restated lists.** Each list holds
  detekt's default test paths again, and the gating test pins every path of the nine lists; the proofs run the nine rules on
  main sources and test fixtures alone ([plan §6.6](plan.md#66-the-detekt-file-its-copy-and-its-pins),
  [§6.8](plan.md#68-the-detekt-proofs), [§8.6](plan.md#86-the-existing-classes-and-whether-they-change)).
- **No sample project consumes one module's test fixtures from another.** The proofs read each module's own fixtures. That
  `testFixtures(project(…))` still resolves under the skip rests on the phase research, which observed it in
  `bottools-data-sqlite`'s test run, and on spring-framework's build, which pairs the same skip with that dependency between
  its modules ([research §2](../research/contract-suite-packaging.md#2-bottom-line),
  [§4](../research/contract-suite-packaging.md#4-how-comparable-projects-do-it)).
- **No release to Maven Central is exercised.** The hook is proved on `publishToMavenLocal`, a task of the same class,
  `AbstractPublishToMaven`, as the tasks that publish to Maven Central
  ([plan §8.6](plan.md#86-the-existing-classes-and-whether-they-change)).
- **The skip's path for a missing sources variant has no proof.** `findByName` passes over `testFixturesSourcesElements` when
  it is missing, and the skip then skips and logs the other two variants, but no module can make it missing: the convention
  always configures the sources jar, and a module script cannot configure it again. Only an edit of the convention reaches
  the path. A composite sample could make that edit in its copy of the convention, and no proof does, because no module can
  reach the path ([plan §9](plan.md#9-risks-and-edge-cases), [§8.6](plan.md#86-the-existing-classes-and-whether-they-change)).
  A sample built by hand took the path once
  ([`final-implementation.md` §3.3](final-implementation.md#33-the-skip-with-the-sources-jar-off)).

**The plan's assumptions** ([plan §3](plan.md#3-assumptions)), as the build left them
([`final-implementation.md` §3](final-implementation.md#3-measurements)):

| Assumption | Outcome |
|---|---|
| The seeds of plan §6.7 and §6.8 trip only the rule each is written for | Held: every seed ran. In test fixtures `detektTestFixtures` passes and no finding names a seed of the nine, so no rule outside them reports one; in main sources each is reported by its own rule. The seeds of the two guards and of `SuspendFunSwallowedCancellation` each fail `detektTestFixtures`, naming the rule, and the rule's compliant shape passes |
| The Kotlin Gradle plugin creates the `testFixtures` compilation, and so `detektTestFixtures` and `compileTestFixturesKotlin`, with `java-test-fixtures` applied before the convention plugin as well as after it | Held: in both modules of the skip proof, one for each order, `compileTestFixturesKotlin`, `testFixturesJar` and `detektTestFixtures` succeed |
| A feature registered with `registerFeature` on a source set of its own, with or without a `capability(…)` call, generates metadata and a POM with no error in a published module | Held: the check proof's `named` module registers one without the call and its `capable` module one with it; both generate their metadata with no error, and the features' variants reach the `.module` past the skip |
| Gradle's Kotlin DSL resolves `the<JavaPluginExtension>()`, `sourceSets.create(…)` and `registerFeature(name) { … }` in a module script whose plugins come from a convention plugin | Held: the check proof's module scripts call all three, the feature's block with its receiver, and compile |
| A string-invoked configuration, `"testFixturesApi"("…")`, resolves in either plugin order | Held: both modules of the skip proof, one for each order, declare the fixtures' dependency in that form, and build |
| No default rule that is active and has no test-path `excludes` is tripped by a contract suite, or its trips are fixed in the suite's code | Not exercised: no contract suite exists yet. It stays an assumption, which #69 meets first ([§4](#4-sibling-units-and-neighbouring-issues)) |
| detekt 2.0.0-alpha.6 matches a restated list in `excludes` the same way as the default one it replaces | Held: under its restated list each of the nine rules reports its seed in `src/main` and leaves it alone in `src/testFixtures` |

> **Dated note, 2026-12-23.** The assumption that no other active rule is tripped by a contract suite held in
> `storage-keyed-stores` (#69), the first to exercise it: `detektTestFixtures` passes over the suite, which has no
> suppression ([its as-built record, §2](../69-storage-keyed-stores/final-implementation.md#2-acceptance)).

None of the phase design's assumptions ([architecture §3](../architecture.md#3-assumptions)) concerns this unit.

---

## 6. Follow-ups

Each with its owner:

- **`java-test-fixtures` on `bottools-core`,** with the contract suite: #69.

  > **Dated note, 2026-12-23.** Closed by `storage-keyed-stores` (#69), for the four keyed stores
  > ([its as-built record, §1](../69-storage-keyed-stores/final-implementation.md#1-what-was-built)).
  > #71 completes the suite.

  > **Dated note, 2026-12-24.** #71 has completed it
  > ([its as-built record, §1](../71-storage-subscriptions-and-erasure/final-implementation.md#1-what-was-built)).
- **`java-test-fixtures` on `bottools-http`,** with `FakeApiClient`: #8.
- **The first module that consumes another module's test fixtures,** `bottools-data-sqlite` with the SQLite storage (#6),
  is the first build here to resolve them under the skip ([§5](#5-known-gaps)).
- **Publishing the test fixtures:** Phase 18 (#17).
- **An exemption for any of the six inactive rules** that carry detekt's test paths, `StringLiteralDuplication`,
  `LateinitUsage`, `KDocReferencesNonPublicProperty`, `UndocumentedPublicClass`, `UndocumentedPublicFunction` and
  `UndocumentedPublicProperty`: the change that activates it ([plan §4](plan.md#no-exemption-of-the-six-inactive-rules)).
- **A detekt bump** also re-runs the exemptions class, beside the four classes #64's consequences name
  ([its §6](../64-failure-foundations/consequences.md#6-follow-ups)), and checks the rule-set keys of the nine rules, since
  2.0.0-alpha.7 moves rules between rule sets. The detekt pin stays the build skeleton's follow-up
  ([its consequences, §6](../../3-phase-1-build-skeleton/consequences.md#6-follow-ups)).
- **A Gradle or vanniktech maven-publish bump** re-runs the proofs of the skip and the check: a fourth test-fixtures variant
  fails the check by its name, and the skip then names it ([plan §9](plan.md#9-risks-and-edge-cases)).
- **A proof of the skip with the sources variant missing,** where it skips and logs two variants: the change that moves the
  convention off `SourcesJar.Sources()`, which lets a module take that path ([§5](#5-known-gaps)).
- **The failure message's last sentence,** a one-line change of the string in `VerifyNoPublishedTestFixtures.kt`, to say
  that the convention skips the variants `java-test-fixtures` and vanniktech add, with the assertion of
  `VerifyNoPublishedTestFixturesComponentTest` that pins it ([§5](#5-known-gaps)): the next change to the check, or #17 at
  the latest, which publishes the fixtures and so rewrites the message ([§4](#4-sibling-units-and-neighbouring-issues)).
