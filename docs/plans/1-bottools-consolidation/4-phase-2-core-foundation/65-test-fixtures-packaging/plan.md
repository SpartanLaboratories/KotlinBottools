# Unpublished test fixtures: the skip, the check and the detekt exemptions

## Association

- **Covers:** [SpartanLaboratories/KotlinBottools#65](https://github.com/SpartanLaboratories/KotlinBottools/issues/65),
  *"Phase 2 · 2 — Unpublished test fixtures in the build conventions"*, a sub-issue of
  [#4](https://github.com/SpartanLaboratories/KotlinBottools/issues/4), *"Phase 2 — Core foundation: ids, failures,
  settings, storage ports and configuration"*.
- **Architecture:** [`../architecture.md`](../architecture.md), unit `test-fixtures-packaging` (§13.1, row 2), with the
  systems it implements in [§7.8](../architecture.md#78-the-port-contract-suite) and
  [§7.11](../architecture.md#711-build-changes), and the facts it rests on in
  [§2.1](../architecture.md#21-the-repository), [§4](../architecture.md#4-non-goals),
  [§9.1](../architecture.md#91-what-the-new-systems-attach-to), [§13.2](../architecture.md#132-what-the-later-phases-need)
  and [§14](../architecture.md#14-risks-at-the-systems-level).
- **Branch:** `feat/issue-65-unpublished-test-fixtures`, cut from `main` at `d08368e`; this plan document is committed on it
  with the work it describes ([§10](#10-version-control)).
- **What this plans:** build configuration alone, in three parts and their proofs on sample projects.
  - `bottools.published-library` skips the three test-fixtures variants, the two `java-test-fixtures` adds and the sources
    variant vanniktech adds with them, each looked up by name, wherever the plugin is applied, with no per-module opt-out.
  - A fourth check of what is published, `verifyNoPublishedTestFixtures`, fails on a test-fixtures variant or capability in
    a generated `.module` file, joins `check` and runs before every publication.
  - `config/detekt/detekt.yml` leaves `src/testFixtures` alone in nine default rules that test code trips and in
    `InjectDispatcher`, and keeps both source guards and the swallowed-cancellation rule reading it.
  - It applies the plugin to no module and adds no library code.
- **Status:** planning only.
- **Version:** unchanged, `1.0.0-SNAPSHOT`; no module version moves.

---

## 1. Requirements

**Goals.**

1. **The skip.** `bottools.published-library` skips `testFixturesApiElements`, `testFixturesRuntimeElements` and
   `testFixturesSourcesElements` in the `java` component, each looked up by name, wherever `java-test-fixtures` is applied.
   The third variant is vanniktech maven-publish 0.37.0's: it adds it when `SourcesJar.Sources()` is configured, as this
   build does. No module can opt out. The skip holds whether a module applies `java-test-fixtures` before or after the
   convention plugin.
2. **The check.** `verifyNoPublishedTestFixtures` (task class `VerifyNoPublishedTestFixtures`, pure scan object
   `TestFixturesScan`, `BotToolsBuild.registerVerifyNoPublishedTestFixtures`, constant
   `BotToolsBuild.VERIFY_NO_PUBLISHED_TEST_FIXTURES_TASK`) follows the pattern of the three existing checks:
   - the scan returns a `Result` for a file-read failure; the task maps a failure to a `GradleException`, lists at most 20
     findings, and on success writes a one-line report;
   - it is registered in every published module, the five feature modules and the umbrella included, whether or not the module applies
     `java-test-fixtures`;
   - it reads every variant of each generated `.module` file, that is, the files of the module's `GenerateModuleMetadata`
     tasks, and not the library variants alone, because the fixtures' sources variant is a documentation variant;
   - it fails on any variant whose name starts with `testFixtures` and on any variant carrying a capability whose name ends
     with `-test-fixtures`;
   - it fails when the module generates no module metadata, as its siblings fail on nothing to check;
   - it runs in `check`, beside the three existing checks, and before every `AbstractPublishToMaven` task, as
     `verifyReleasableMetadata` does.
3. **detekt.** In `config/detekt/detekt.yml`:
   - nine rules gain `'**/testFixtures/**'`, each restating detekt's eight default test paths before the new entry:
     `naming>FunctionNaming`, `complexity>TooManyFunctions`, `style>MagicNumber` (which also keeps its default
     `'**/*.kts'`), `potential-bugs>UnsafeCallOnNullableType`, `exceptions>ThrowingExceptionsWithoutMessageOrCause`,
     `exceptions>TooGenericExceptionCaught`, `exceptions>InstanceOfCheckForException`, `performance>ForEachOnRange` and
     `performance>SpreadOperator`;
   - `coroutines>InjectDispatcher` becomes `excludes: ['**/src/test/**', '**/src/testFixtures/**']`;
   - the file keeps exactly one `style:` key, and neither guard (`ForbiddenMethodCall`, `ForbiddenImport`) gets an
     `excludes`; `**/testFixtures/**` goes to no rule beyond those ten;
   - the header comment states what the file now holds;
   - detekt's `detektTestFixtures` task joins `check` through the convention's existing by-name wiring, unchanged.
4. **The copy and its pins.** `SampleProject.DETEKT_CONFIG` equals `config/detekt/detekt.yml`; the gating equality test
   enforces it. `RootScriptsAgreementGatingTest` pins the changed dispatcher entry, the nine restated lists and the single
   `style:` key, and keeps the guards' no-excludes pins and the `MaxLineLength` pin.
5. **Proofs on sample projects,** as the existing gates are proved:
   - **the skip,** on a published module that applies `java-test-fixtures`, in both plugin orders: its generated `.module`
     carries no fixtures variant or capability, its POM lists no dependency the fixtures alone bring, and
     `verifyNoPublishedTestFixtures` passes;
   - **the check,** on modules whose metadata carries a fixtures variant past the skip: `check` fails and
     `publishToMavenLocal` stops, naming the variant or the capability;
   - **the nine exemptions,** on one sample with `java-test-fixtures`: code that trips each rule passes `detektTestFixtures`
     in `src/testFixtures` and fails `detektMain` in `src/main`;
   - **the dispatcher exemption,** with a fixtures case and the existing `src/main` control;
   - **the guards and the rule still read the fixtures:** a `mapCatching` or `recoverCatching`, a `java.time.Instant` import
     in a module named `bottools-core`, and a swallowed cancellation each fail `detektTestFixtures`.
6. **Documents.** `CONTRIBUTING.md` and `CHANGELOG.md` describe the change; `README.md` does not change
   ([§7](#7-documentation-impact)). The convention script's header comment and the comment of its checks region say what is
   true afterwards. The new declarations carry KDoc.
7. **Nothing else changes:** explicit API mode, Dokka, the binary-compatibility validator, the seven test-set tasks,
   `verifyJavaFloor`, `verifyNoLoggingBackend`, `verifyReleasableMetadata`, the umbrella's checks, `-jvm-default`, every module
   script, the ABI dumps and the CI workflows. The fixtures' own `testFixtures…` dependencies are declared by the module that
   applies the plugin ([§11](#11-interfaces-with-sibling-units)). The fixtures stay unpublished.

**Acceptance criteria.**

- A generated `.module` of a sample module that applies `java-test-fixtures`, in either plugin order, holds no variant named
  `testFixtures…` and no capability named `…-test-fixtures`; its POM holds the dependency the fixtures alone bring in no
  entry; `verifyNoPublishedTestFixtures` passes, and so does the sample's `check`, `detektTestFixtures` included.
- A sample whose `.module` holds a variant named `testFixturesExtraApiElements`, and one whose `.module` holds a capability
  named `capable-test-fixtures`, each fail `verifyNoPublishedTestFixtures`, naming it; `publishToMavenLocal` of that build
  publishes neither module.
- A sample with `java-test-fixtures` whose `src/testFixtures` holds one seed per rule of the nine passes `detektTestFixtures`,
  and each of the same nine seeds in `src/main` is reported by `detektMain`, naming its rule.
- `ForbiddenMethodCall`, `ForbiddenImport` and `SuspendFunSwallowedCancellation` each report a seed in `src/testFixtures`.
- `./gradlew verifyNoPublishedTestFixtures` passes in all six modules of the repository, and `./gradlew detekt detektMain
  detektTest --continue` passes with the changed file.
- `./gradlew -p build-logic gatingTest` fails when the repository's detekt file and `SampleProject.DETEKT_CONFIG` differ,
  when a restated list is not detekt's eight defaults plus `'**/testFixtures/**'`, when `testFixtures` appears in any rule
  beyond the ten, or when the file holds two `style:` keys.

---

## 2. Current state

### 2.1 Baseline

`main` at `d08368e` (the merge of PR #73, which landed `failure-foundations`, #64). The working tree holds only generated
board files and this folder.

- **`build-logic/src/main/kotlin/bottools.published-library.gradle.kts`** (107 lines):
  - the header comment, lines 8–11, ends "… the themed API reference, and the three checks of what is published, all joined to
    `check`";
  - line 34 is `configure(KotlinJvm(javadocJar = JavadocJar.Dokka(BotToolsBuild.DOKKA_PUBLICATION_TASK), sourcesJar =
    SourcesJar.Sources()))`;
  - the checks region is lines 90–107: `verifyJavaFloor`, `verifyNoLoggingBackend` and `verifyReleasableMetadata` are
    registered on lines 91–100, line 103 is `tasks.withType<AbstractPublishToMaven>().configureEach {
    dependsOn(verifyReleasableMetadata) }`, and lines 104–106 make `check` depend on the Dokka task and the three checks.
- **`build-logic/src/main/kotlin/BotToolsBuild.kt`** (270 lines): the `VERIFY_…_TASK` constants are lines 85–97; the
  `registerVerify…` functions are `registerVerifyJavaFloor` (line 186), `registerVerifyNoLoggingBackend` (line 221) and
  `registerVerifyReleasableMetadata` (line 254). The last feeds `moduleMetadata.from(project.tasks.withType(
  GenerateModuleMetadata::class.java))`, a collection read when the task graph is built, so a publication created after
  the registration is covered.
- **The three checks' shape.** `ReleasableMetadataScan.kt` holds the pure scan, `scan(...)` returning `Result<MetadataScan>`
  from a `runCatching`, with `MetadataScan(checkedVariants, violations)` and its `plus`; it reads library variants only
  (`org.gradle.category == library`). `VerifyReleasableMetadata.kt` is an abstract `DefaultTask` with `@InputFiles`
  `@PathSensitive(NAME_ONLY)` `moduleMetadata`, an `@OutputFile` `report`, and an action that deletes the stale report,
  unwraps each file's `Result` with `getOrElse { throw GradleException("$path: cannot read $file: …", it) }`, fails on
  nothing to check, caps the listing at 20 and writes a one-line summary. `LoggingBackendScan.kt` and
  `VerifyNoLoggingBackend.kt` follow the same pattern.
- **`bottools.kotlin-library.gradle.kts`:** detekt with `buildUponDefaultConfig = true` and the root project's
  `config/detekt/detekt.yml` (lines 46–50), and, over `kotlin.target.compilations.configureEach`, `check` depending on
  `detekt<Compilation>` by name (lines 54–57). The compilation `testFixtures` exists once `java-test-fixtures` is applied,
  so `detektTestFixtures` joins `check` with no change.
- **`config/detekt/detekt.yml`** (42 lines), as #64 left it: a nine-line header comment; `coroutines:` with
  `SuspendFunSwallowedCancellation: active: true` and `InjectDispatcher: excludes: ['**/src/test/**']`; one `style:` block
  with `ForbiddenMethodCall` (two `methods`, no `includes` or `excludes`), `ForbiddenImport` (`includes:
  ['**/bottools-core/**']`, three `forbiddenImports`, no `excludes`) and `MaxLineLength: excludeCommentStatements: true`. The
  header says three rules are switched on, two are loosened and type resolution exists "only" for `detektMain` and
  `detektTest`, which stops being true once a module has fixtures.
- **Build-logic's tests** (`build-logic/src/test/kotlin/com/spartanlabs/testing/`):
  - `support/bottools/buildlogic/SampleProject.kt` holds `internal val DETEKT_CONFIG` (lines 269–314), a raw string equal to
    the file, written by every factory; no factory applies `java-test-fixtures`.
  - `gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt` pins the equality (line 189), the swallowed-cancellation
    block, both guards, `MaxLineLength` and `InjectDispatcher` (lines 144–190); its private helpers are
    `withoutHashComments`, `ruleOf(config, ruleSet, rule)`, `values` and `reasons`.
  - The four detekt integration classes build their samples as below; `ModuleMetadata` parses a `.module` file's variants,
    attributes, capabilities (as `group:name:version`) and files.
- **Detekt integration classes, as built.** Each is `@TestInstance(PER_CLASS)`, with private `workspace(label, sample)` and
  `appendedTo(path, text)` helpers, runs its builds in `@BeforeAll` through `NestedBuild.run` (`apiDump`, then
  `check --continue`; the method-call class runs the plain `detekt` between them), reads findings from lines starting
  `e: `, and asserts that no output holds "compiler errors found during analysis". They are
  `DetektSuspendFunSwallowedCancellationIntegrationTest` (five workspaces), `DetektForbiddenMethodCallIntegrationTest`
  (workspace `dfm`, `SampleProject.kotlinLibrary("sample")`), `DetektForbiddenImportIntegrationTest` (workspace `dfi`,
  `kotlinLibraryModules("sample", "bottools-core", "sibling")`) and `DetektLoosenedRulesIntegrationTest` (workspace `dlr`).
- **No module applies `java-test-fixtures`:** core does in #69, `bottools-http` in #8.
- **Where the check's and the skip's seams are exercised today.** The release process builds (`build`) before it publishes;
  CI runs `./gradlew build` then `./gradlew publishToMavenLocal` (`ci.yml` lines 36 and 38); `release.yml` line 41 runs
  `./gradlew build verifyReleasableMetadata "-Pbottools.releaseTag=$TAG"`. A direct run of a publish task, such as
  `publishToMavenLocal -Dmaven.repo.local=<folder>` or the hand release command of CONTRIBUTING.md "Publishing", runs no
  `check`.
- **Documents.** `CONTRIBUTING.md`: coding rules lines 7–27 (the detekt-file rule is line 24), the `build` row line 63, the
  `verifyReleasableMetadata` row line 69, "Publishing" line 95. `CHANGELOG.md`: `## [Unreleased]` line 9 with `### Added`,
  `### Changed` and `### Removed`. `README.md` names no build check and sends readers to `CONTRIBUTING.md` for the build.

### 2.2 Outside-world facts this unit rests on

| Fact | Source |
|---|---|
| With `java-test-fixtures` applied, vanniktech maven-publish 0.37.0 adds a third variant, `testFixturesSourcesElements`, when the sources jar is configured as `SourcesJar.Sources`: `setupTestFixtures` runs under `project.plugins.withId("java-test-fixtures")` and calls `addTestFixturesSourcesJar`. Gradle's documented skip covers two variants only. Without any skip the `.module` carries all three, each with the capability `<module>-test-fixtures`, the POM lists the fixtures' dependencies as optional compile dependencies, and every existing check passes. With three by-name skips the `.module` holds `apiElements`, `runtimeElements` and `sourcesElements` | [`../research/contract-suite-packaging.md`](../research/contract-suite-packaging.md) F3, F4; [`Platform.kt`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/Platform.kt) and [`TestFixtures.kt`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/workaround/TestFixtures.kt) at 0.37.0; [Gradle 9.7.1, Testing in Java & JVM projects](https://docs.gradle.org/9.7.1/userguide/java_testing.html) |
| `withVariantsFromConfiguration` throws when the configuration was not added by an earlier `addVariantsFromConfiguration`. A `plugins.withId("java-test-fixtures")` callback registered after `mavenPublishing { configure(KotlinJvm(…)) }` runs after vanniktech's callback on the same id, in either plugin order (observed in both). The sources variant exists only when the sources jar is on, so each variant is looked up with `configurations.findByName` | [`DefaultAdhocSoftwareComponent.java` at v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/publish/src/main/java/org/gradle/api/publish/internal/component/DefaultAdhocSoftwareComponent.java); [`../research/contract-suite-packaging.md`](../research/contract-suite-packaging.md) F3; [`../research/README.md`](../research/README.md#verification-results), claim 5, which holds with the narrower reading that the sources variant exists only when the sources jar is configured as sources |
| vanniktech maven-publish 0.37.0 adds `testFixturesSourcesElements` only under `SourcesJar.Sources`; under `SourcesJar.Empty` or `SourcesJar.None` it adds none. Its `configure(platform)` sets the extension's `platform` property and finalizes it before it configures the platform, so a second `configure(…)` in a module script fails at configuration, and `configureBasedOnAppliedPlugins` returns at once when a platform is set | [`Platform.kt` at 0.37.0](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/Platform.kt) (`SourcesJar`, lines 523–550; `setupTestFixtures`, lines 653–668); [`MavenPublishBaseExtension.kt` at 0.37.0](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt) (`configure`, lines 444–449; `configureBasedOnAppliedPlugins`, lines 468–475); [Gradle 9.7.1, Lazy configuration](https://docs.gradle.org/9.7.1/userguide/lazy_configuration.html#unmodifiable_property): after `finalizeValue()`, "any further attempts to change the value of the property will fail" |
| `registerFeature(name) { usingSourceSet(…) }` adds the feature's `<name>ApiElements` and `<name>RuntimeElements` variants to the single `java` component when the feature is published (`spec.isPublished()`, true unless `disablePublication()` is called); the variant names are `name + "ApiElements"` and `name + "RuntimeElements"`; a feature with no `capability(…)` call gets `<project name>-<feature name in kebab case>` (`ProjectDerivedCapability`), and one with a `capability(group, name, version)` call gets that; a feature name matches `[a-zA-Z0-9]+` | [`DefaultJavaPluginExtension.java`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/jvm/plugins-java-base/src/main/java/org/gradle/api/plugins/internal/DefaultJavaPluginExtension.java), [`DefaultJavaFeatureSpec.java`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/jvm/plugins-java-base/src/main/java/org/gradle/api/plugins/internal/DefaultJavaFeatureSpec.java) and [`ProjectDerivedCapability.java`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/dependency-management/src/main/java/org/gradle/internal/component/external/model/ProjectDerivedCapability.java), all at v9.7.1 |
| `publishAndReleaseToMavenCentral` depends on `publishAllPublicationsToMavenCentralRepository`, which Gradle's maven-publish makes depend on each `publish<Publication>PublicationToMavenCentralRepository`, a `PublishToMavenRepository` and so an `AbstractPublishToMaven`; a hook on `AbstractPublishToMaven` therefore stops the hand release | [`MavenPublishBaseExtension.kt` at 0.37.0](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt) (lines 159–165); [Gradle 9.7.1, the Maven Publish plugin](https://docs.gradle.org/9.7.1/userguide/publishing_maven.html) |
| The Kotlin plugin creates the `testFixtures` compilation when `java-test-fixtures` is applied and associates it with `main` (so the fixtures read `main`'s `internal` declarations) and `test` with it; explicit API mode, Dokka's `reportUndocumented` and the validator skip it; detekt registers `detektTestFixtures` and, with the build's by-name wiring, runs it type-resolved on `check` | [`../research/contract-suite-packaging.md`](../research/contract-suite-packaging.md) F1, F2, F5, F6, F7 |
| detekt 2.0.0-alpha.6's default configuration lists the same eight test paths, `'**/test/**', '**/androidTest/**', '**/commonTest/**', '**/jvmTest/**', '**/androidUnitTest/**', '**/androidInstrumentedTest/**', '**/jsTest/**', '**/iosTest/**'`, as `excludes` of 15 rules (`MagicNumber` also lists `'**/*.kts'` after them). Nine are active: `FunctionNaming`, `TooManyFunctions`, `MagicNumber`, `UnsafeCallOnNullableType`, `ThrowingExceptionsWithoutMessageOrCause`, `TooGenericExceptionCaught`, `InstanceOfCheckForException`, `ForEachOnRange`, `SpreadOperator`. Six are inactive: `StringLiteralDuplication`, `LateinitUsage`, `KDocReferencesNonPublicProperty`, `UndocumentedPublicClass`, `UndocumentedPublicFunction`, `UndocumentedPublicProperty`. `InjectDispatcher` is active with no default `excludes` | [`default-detekt-config.yml` at v2.0.0-alpha.6](https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-core/src/main/resources/default-detekt-config.yml), read for this plan (`gh api "repos/detekt/detekt/contents/detekt-core/src/main/resources/default-detekt-config.yml?ref=v2.0.0-alpha.6" -H "Accept: application/vnd.github.raw"`), lines 50–72, 147–154, 240–281, 332, 406–409, 493, 536, 673 |
| A list in `config/detekt/detekt.yml` replaces the default list of the same key, so each list is restated in full | [`../research/contract-suite-packaging.md`](../research/contract-suite-packaging.md) F7; the precedent is `InjectDispatcher`'s `excludes` in the file today |
| Each rule's trigger, read from its source and default at the tag: `TooManyFunctions` reports a file, class or object whose function count is greater than 11 (`>`, internal and private functions counted); `MagicNumber` ignores `-1`, `0`, `1` and `2`, property, constant, local-variable and named-argument positions, and extension functions, and reports `value * 37` in an expression body; `FunctionNaming` reports a name that does not match `[a-z][a-zA-Z0-9]*`, a backticked name included; `ThrowingExceptionsWithoutMessageOrCause` reports a no-argument call of `IllegalStateException`, `IllegalArgumentException`, `IndexOutOfBoundsException`, `NullPointerException`, `RuntimeException`, `Exception`, `Throwable` and three others, throw or not; `TooGenericExceptionCaught` reports a catch of `Exception`, `Error`, `Throwable`, `RuntimeException`, `NullPointerException`, `IndexOutOfBoundsException` and two others unless the parameter is named `_`, or starts `ignore` or `expected`; `UnsafeCallOnNullableType` (type resolution) reports `!!` on a nullable type; `InstanceOfCheckForException` (type resolution) reports an `is` or `as` check of the catch parameter against a subtype of its type; `ForEachOnRange` reports `forEach` on a range expression; `SpreadOperator` (type resolution) reports `*array` unless the array is a vararg parameter or an array constructor call. `SwallowedException` (active, no test excludes) accepts a catch parameter named `_`, or starting `ignore` or `expected`, or passed as the cause of a thrown exception | detekt sources at v2.0.0-alpha.6: `TooManyFunctions.kt`, `FunctionNaming.kt`, `ThrowingExceptionsWithoutMessageOrCause.kt`, `UnsafeCallOnNullableType.kt`, `InstanceOfCheckForException.kt`, `ForEachOnRange.kt` and `SpreadOperator.kt`, and the default configuration above |
| detekt matches an `excludes` pattern against `./` followed by the file's path from the root project directory, so `**/testFixtures/**` matches `./src/testFixtures/kotlin/…` and `./bottools-core/src/testFixtures/kotlin/…` | [`../64-failure-foundations/plan.md`](../64-failure-foundations/plan.md#146-the-two-loosened-detekt-rules) §14.6 and [`final-implementation.md`](../64-failure-foundations/final-implementation.md) |

---

## 3. Assumptions

| Assumption | If it turns out false |
|---|---|
| The seeds of [§6.7](#67-the-proofs-of-the-skip-and-the-check) and [§6.8](#68-the-detekt-proofs), designed against the rule sources and the default configuration above, trip only the rule each is written for. No seed has been run yet | The first run shows another rule reporting a seed, or the rule reporting none. The seed changes, never the configuration, and is kept clear of every rule not under test, as the detekt seeds of `failure-foundations` are kept clear of `MayBeConstant` and `FunctionOnlyReturningConstant` |
| The Kotlin Gradle plugin creates the `testFixtures` compilation, and so `detektTestFixtures` and `compileTestFixturesKotlin`, when `java-test-fixtures` is applied before the convention plugin as well as after it (the research observed the skip in both orders, and the compilation in the module-script order) | The BEFORE module of the skip proof has no compiled fixtures: its source is not compiled and its `detektTestFixtures` is absent. The proof of the skip (metadata, POM, check) is unchanged; the assertions on `:detektTestFixtures` and `:compileTestFixturesKotlin` apply to the AFTER module only, and the finding goes to `consequences.md` |
| A published feature registered with `registerFeature` on a source set of its own, with or without a `capability(…)` call, generates metadata and a POM with no error in a published module (Gradle may print a POM-metadata warning for the variant, which is not a failure) | The seed is replaced by a hand-built `AdhocComponentWithVariants` variant added with `addVariantsFromConfiguration` under the same name or capability; the check and its proof are unchanged |
| Gradle's Kotlin DSL resolves `the<JavaPluginExtension>()`, `sourceSets.create(…)` and `registerFeature(name) { … }` in a module script whose plugins come from a convention plugin, with the `Action` receiver (`sam-with-receiver`) the repository's scripts already rely on | The seed spells the receiver out (`registerFeature("…", Action<FeatureSpec> { … })`) |
| A string-invoked configuration, `"testFixturesApi"("…")`, resolves in either plugin order (the configuration exists once `java-test-fixtures` is applied, and the line comes after the `plugins {}` block) | The dependency is declared inside `configurations.named("testFixturesApi") { … }` or after evaluation |
| No default rule that is active and has no test-path `excludes` is tripped by a contract suite, or its trips are fixed in the suite's code. The nine and `InjectDispatcher` are the rules whose exemption the research and the architecture ask for | #69 finds one: it fixes the code or suppresses it on the declaration with a one-line reason, as any test source would; a new exemption is a change to `config/detekt/detekt.yml` with its own proof, owned by whichever unit meets it |
| detekt 2.0.0-alpha.6 matches a restated list in `excludes` the same way as the default one it replaces | A nested-build proof of [§6.8](#68-the-detekt-proofs) fails on the first rule it reaches; the key names are checked against the default configuration at the tag |

---

## 4. Non-goals

Each item is cited from outside this plan.

### No module applies `java-test-fixtures`

`bottools-core` applies it with the contract suite in #69, and `bottools-http` with `FakeApiClient` in #8
([architecture §7.8](../architecture.md#78-the-port-contract-suite), [§7.11](../architecture.md#711-build-changes)). This unit
adds no source under any module's `src/testFixtures`, no `testFixtures…` dependency and no catalog entry.

### No published test fixtures

Publishing them is Phase 18 (#17) ([architecture §4](../architecture.md#4-non-goals)). The skip has no opt-out so that the
only way to publish fixtures is the later edit of one convention, with its proofs
([§11](#11-interfaces-with-sibling-units)).

### No per-module opt-out of the skip or the check

A module cannot un-skip a variant or switch the check off, and the task has no property that allows a variant.

### No exemption of the two source guards, or of the swallowed-cancellation rule, for fixtures

`ForbiddenMethodCall` and `ForbiddenImport` get no `excludes`, and `SuspendFunSwallowedCancellation` stays active on
`detektTestFixtures`. The fixtures are held to what test sources are held to, and to those three
([#64's plan §11](../64-failure-foundations/plan.md#11-interfaces-with-sibling-units)).

### No exemption of the six inactive rules

`StringLiteralDuplication`, `LateinitUsage`, `KDocReferencesNonPublicProperty`, `UndocumentedPublicClass`,
`UndocumentedPublicFunction` and `UndocumentedPublicProperty` carry detekt's test paths too, and are inactive, so no
finding needs the exemption. A rule that becomes active joins the list with the change that activates it
([§9](#9-risks-and-edge-cases)).

### No change to explicit API mode, Dokka, the validator or the other checks

They skip the `testFixtures` compilation by design ([architecture §7.11](../architecture.md#711-build-changes),
[research F2, F5 and F6](../research/contract-suite-packaging.md)). Their behaviour on a module with fixtures is observed by the proof of the skip, not changed.

### No change to the `bottools.kotlin-library` convention

Its by-name detekt wiring, its logback scope and its test-set tasks stay as they are.

---

## 5. Design

### 5.1 Shape

```
build-logic/src/main/kotlin
  TestFixturesScan.kt                 FixturesScan, TestFixturesScan   (pure: reads one .module file, touches no Gradle API)
  VerifyNoPublishedTestFixtures.kt    the task
  BotToolsBuild.kt                    VERIFY_NO_PUBLISHED_TEST_FIXTURES_TASK, registerVerifyNoPublishedTestFixtures
  bottools.published-library.gradle.kts   the skip, the registration, the two hooks
config/detekt/detekt.yml              the nine restated lists, the dispatcher entry, the header
build-logic/src/test                  SampleProject.withTestFixtures; the proofs; the pins
CONTRIBUTING.md, CHANGELOG.md
```

`TestFixturesScan` depends on nothing but `groovy.json.JsonSlurper` and `java.io.File`, as `ReleasableMetadataScan` does.
`VerifyNoPublishedTestFixtures` depends on `TestFixturesScan`. The convention script depends on `BotToolsBuild`. Nothing in
`bottools-core`, any other module or any ABI dump changes.

### 5.2 How the skip and the check meet a publication

```mermaid
graph LR
    jtf["java-test-fixtures<br/>(Gradle) adds testFixturesApiElements<br/>and testFixturesRuntimeElements"] --> comp["java component"]
    vk["vanniktech adds<br/>testFixturesSourcesElements"] --> comp
    skip["bottools.published-library:<br/>plugins.withId skips the three by name"] -->|"withVariantsFromConfiguration { skip() }"| comp
    feat["any other variant that carries<br/>a testFixtures name or a -test-fixtures capability"] -.->|"not skipped"| comp
    comp --> gen["GenerateModuleMetadata<br/>(.module)"]
    gen --> chk["verifyNoPublishedTestFixtures"]
    chk -->|"joins"| check["check"]
    chk -->|"runs first"| pub["every AbstractPublishToMaven task"]
```

The skip removes what Gradle and vanniktech add. The check is the second line of defence: it reads the generated `.module`
file, so it fails on the fixtures variants if the skip is removed or a later Gradle or vanniktech release adds a fourth, and
on a feature a module registers under the fixtures' name or capability, which the by-name skip does not reach. The skip has
no opt-out, so the only seeds that reach the check are variants the skip does not name; the proofs of
[§6.7](#67-the-proofs-of-the-skip-and-the-check) use two such features.

**The order of plugins.** The skip's callback is registered in the convention script after
`mavenPublishing { configure(KotlinJvm(…)) }`, which registers vanniktech's callback on the same plugin id. If a module
applies `java-test-fixtures` after the convention plugin, Gradle runs the two callbacks in registration order, vanniktech's
first; if it applies the plugin before, vanniktech's callback runs inside `configure(…)` and ours runs immediately
after. In both orders the three variants exist when the skip names them.

### 5.3 What the detekt exemption is

The fixtures are test code that sits in a source set detekt's defaults do not name. After this change `src/testFixtures` is
exempt from exactly the rules `src/test` is exempt from, at their defaults, plus the dispatcher rule's exemption, which the
repository grants `src/test` alone today; and it is held to everything else, the two source guards and
`SuspendFunSwallowedCancellation` included.

| Rule set | Rule | Restated list ends with |
|---|---|---|
| `naming` | `FunctionNaming` | `'**/iosTest/**', '**/testFixtures/**'` |
| `complexity` | `TooManyFunctions` | the same |
| `style` | `MagicNumber` | `'**/iosTest/**', '**/*.kts', '**/testFixtures/**'` |
| `potential-bugs` | `UnsafeCallOnNullableType` | `'**/iosTest/**', '**/testFixtures/**'` |
| `exceptions` | `ThrowingExceptionsWithoutMessageOrCause`, `TooGenericExceptionCaught`, `InstanceOfCheckForException` | the same |
| `performance` | `ForEachOnRange`, `SpreadOperator` | the same |
| `coroutines` | `InjectDispatcher` | `excludes: ['**/src/test/**', '**/src/testFixtures/**']` (anchored under `src`, as its existing entry is) |

The nine restate the pattern `**/testFixtures/**`, which, like detekt's own `**/test/**`, matches any path segment of that
name; `InjectDispatcher` keeps the anchored form of its existing entry.

### 5.4 Stages

Each stage leaves the build green. The stage ids are used in the file-by-file sections ([§6](#6-file-by-file-changes)) and in
the commit breakdown ([§10](#10-version-control)).

| id | name | brief | kind | steps |
|---|---|---|---|---|
| s1 | The scan and the check task | Adds the scan of module metadata for test-fixtures variants and capabilities and the task that fails the build on one, with their tests. | work | a: FixturesScan and TestFixturesScan; b: VerifyNoPublishedTestFixtures; c: Registration function and constant in BotToolsBuild; d: Component and deterministic tests |
| s2 | The convention | Skips the three test-fixtures variants in the published-library convention and joins the new check to check and to every publication. | work | a: The skip; b: Registration, hook and check wiring; c: Header and region comments; d: The convention's gating pins |
| s3 | Sample project support | Lets a sample project apply java-test-fixtures, before or after the convention plugin. | work | a: SampleProject.withTestFixtures and FixturesOrder |
| s4 | Skip and check proofs | Proves on sample projects that the skip keeps the fixtures out of a publication and that the check fails on a variant the skip does not reach. | work | a: The skip proof; b: The check proof; c: Publication to a scratch repository; d: Configuration-cache reuse |
| s5 | Convention checks | The convention's tests pass and every module of the repository passes the new check. | check | a: Run the commands of section 8.7 for s1 to s4 |
| s6 | detekt exemptions | Leaves test fixtures alone in the nine rules that test code trips and in the dispatcher rule, and keeps the sample projects' copy equal. | work | a: The detekt file; b: The sample projects' copy; c: The gating pins |
| s7 | detekt proofs | Proves the exemptions on sample projects and that the two source guards and the swallowed-cancellation rule still read test fixtures. | work | a: The nine rules; b: The dispatcher rule; c: The call ban; d: The import guard; e: The swallowed-cancellation rule |
| s8 | Documents | Brings CONTRIBUTING and the CHANGELOG up to date with the change. | work | a: CONTRIBUTING; b: CHANGELOG |
| s9 | Verification | Runs every check and test the change exercises. | check | a: Run the commands of section 8.7 |

s7 needs s3 (the factory), and s6 and s7 land together; s6 may be built before or after s1 and s2. `config/detekt/detekt.yml`, `SampleProject.DETEKT_CONFIG`
and the gating pins change together in s6, as the gating equality requires.

### 5.5 Logging

The build code logs through the Gradle project logger, as the existing registrations do; kotlin-logging is the library code's.
The events:

| Event | Level | Where |
|---|---|---|
| `bottools: registered verifyNoPublishedTestFixtures in <project path>` | info | `registerVerifyNoPublishedTestFixtures`, as its siblings |
| `bottools: skipped the test-fixtures variants [<names>] in <project path>` | info | the skip's callback; lists the variants it found and skipped: all three, as the convention always configures the sources jar ([§9](#9-risks-and-edge-cases)) |
| the failure of the check | error, as the `GradleException` Gradle prints | `VerifyNoPublishedTestFixtures.verify`: the message names the task, each finding and the fix |

A passing check logs nothing and leaves its one-line report, as its siblings do, so an unchanged module's metadata is not read
again. The tests log as the nested-build support does.

### 5.6 Error handling, signature by signature

An expected failure is a `Result` or a `GradleException` that tells the person what to change; a programmer error throws.

| Signature | On failure it returns | Expected failures | Programmer errors (thrown) | Where a `Result` is unwrapped |
|---|---|---|---|---|
| `FixturesScan(checkedVariants: Int, findings: List<String>)`, `plus`, `EMPTY` | cannot fail | — | — | — |
| `TestFixturesScan.findingsOf(label: String, variant: Map<*, *>): List<String>` | cannot fail: a field of the wrong type is read as absent | — | — | — |
| `TestFixturesScan.scan(file: File): Result<FixturesScan>` | `Result.failure` | the file is missing or unreadable, is not JSON, is not a JSON object, or has no `variants` list | — | `VerifyNoPublishedTestFixtures.verify`, per file |
| `VerifyNoPublishedTestFixtures.verify()` | throws `GradleException` | a finding in the metadata; no variant to verify; a file that cannot be read (the scan's failure, as the cause) | — | here: it ends the chain |
| `BotToolsBuild.registerVerifyNoPublishedTestFixtures(project)` | returns the `TaskProvider` | — | a second registration on the project: Gradle's `InvalidUserDataException` | — |
| the skip's callback in the script | — | none a module can reach: `findByName` passes over a variant that does not exist, silently, and only the sources variant could be missing, under a sources-jar option other than `SourcesJar.Sources()`, which the convention never configures ([§9](#9-risks-and-edge-cases)) | no `java` component (`UnknownDomainObjectException`) and a component that is not an `AdhocComponentWithVariants` (`ClassCastException`) cannot happen once `java-test-fixtures` has applied `java-library`; a skip registered before its variant is added would fail metadata generation, which the registration order prevents | — |
| `SampleProject.withTestFixtures(module, order)` | returns a new sample | — | the build script is missing from the sample: `NoSuchElementException`, as `withoutFile` throws; the script has no plain convention plugin line to anchor on: `IllegalArgumentException` | — |

A scan's failure is unwrapped once, in the task, and becomes a `GradleException` that names the task path and the file. The
scan uses `runCatching` as `ReleasableMetadataScan` does: it is a non-suspend function in build code, which the library's
`suspendCatching` rule does not reach.

### 5.7 What a module's build script can reach

`build-logic` is not a published artifact: its declarations sit in the default package and are read by this repository's
convention plugins and module scripts. The new reachable surface is `BotToolsBuild.registerVerifyNoPublishedTestFixtures`,
`BotToolsBuild.VERIFY_NO_PUBLISHED_TEST_FIXTURES_TASK`, the task class and its two inputs (`moduleMetadata`, `report`),
`TestFixturesScan` and `FixturesScan`, each public so that a module script and the tests can name them, as the siblings
are. None of them offers an opt-out: the task has no property that allows a variant, and the skip is not a function a module
can call. The ABI dumps and every published artifact are unchanged ([§9](#9-risks-and-edge-cases)).

---

## 6. File-by-file changes

| File | Change | Stage |
|---|---|---|
| `build-logic/src/main/kotlin/TestFixturesScan.kt` | new | s1 |
| `build-logic/src/main/kotlin/VerifyNoPublishedTestFixtures.kt` | new | s1 |
| `build-logic/src/main/kotlin/BotToolsBuild.kt` | constant and registration function | s1 |
| `build-logic/src/main/kotlin/bottools.published-library.gradle.kts` | the skip, the registration, the hooks, the comments | s2 |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/support/bottools/buildlogic/SampleProject.kt` | `withTestFixtures`, `FixturesOrder`; `DETEKT_CONFIG` | s3, s6 |
| `config/detekt/detekt.yml` | header, nine lists, dispatcher entry | s6 |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt` | extended | s6 |
| `.../gating/bottools/buildlogic/BuildLogicPluginsGatingTest.kt` | two cases | s2 |
| `.../component/bottools/buildlogic/TestFixturesScanComponentTest.kt` | new | s1 |
| `.../component/bottools/buildlogic/VerifyNoPublishedTestFixturesComponentTest.kt` | new | s1 |
| `.../deterministic/bottools/buildlogic/TestFixturesScanDeterministicTest.kt` | new | s1 |
| `.../integration/bottools/buildlogic/TestFixturesSkipIntegrationTest.kt` | new | s4 |
| `.../integration/bottools/buildlogic/VerifyNoPublishedTestFixturesIntegrationTest.kt` | new | s4 |
| `.../integration/bottools/buildlogic/DetektTestFixturesExemptionsIntegrationTest.kt` | new | s7 |
| `.../integration/bottools/buildlogic/DetektLoosenedRulesIntegrationTest.kt` | extended | s7 |
| `.../integration/bottools/buildlogic/DetektForbiddenMethodCallIntegrationTest.kt` | extended | s7 |
| `.../integration/bottools/buildlogic/DetektForbiddenImportIntegrationTest.kt` | extended | s7 |
| `.../integration/bottools/buildlogic/DetektSuspendFunSwallowedCancellationIntegrationTest.kt` | extended (one workspace) | s7 |
| `.../e2e/bottools/buildlogic/PublishToMavenLocalEndToEndTest.kt` | extended | s4 |
| `.../nonfunctional/bottools/buildlogic/ConfigurationCacheReuseNonFunctionalTest.kt` | extended | s4 |
| `CONTRIBUTING.md`, `CHANGELOG.md` | updated | s8 |

Imports in every new file are grouped under `//region` comments; the sections below show imports only where
a choice is made. Every raw string that holds YAML, Kotlin, JSON or a regular expression carries its `//language=` hint.

### 6.1 The scan

Stage s1. **`build-logic/src/main/kotlin/TestFixturesScan.kt`** (new, default package):

```kotlin
//region 2. Intended Function
import groovy.json.JsonSlurper
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

/**
 * What one scan of a Gradle Module Metadata file looked at and what it found. Immutable: a scan is a value, and [plus]
 * returns a new one.
 *
 * @property checkedVariants how many variants the scan examined, of any category.
 * @property findings one line per variant and reason that makes the metadata publish test fixtures; empty when none does.
 */
data class FixturesScan(val checkedVariants: Int, val findings: List<String>) {

    /** The combination of this scan and [other]: the counts added, this scan's findings followed by [other]'s. */
    operator fun plus(other: FixturesScan): FixturesScan =
        FixturesScan(checkedVariants + other.checkedVariants, findings + other.findings)

    /** The neutral scan. */
    companion object {
        /** A scan that examined nothing and found nothing. */
        val EMPTY: FixturesScan = FixturesScan(0, emptyList())
    }
}

/**
 * The pure checks behind the `verifyNoPublishedTestFixtures` task: they read a Gradle Module Metadata file as a consumer
 * receives it and report every variant that publishes test fixtures, touching no Gradle API.
 *
 * Every variant is read, whatever its category: the fixtures' sources variant is a documentation variant. A variant publishes
 * test fixtures when its name starts with [VARIANT_PREFIX], or when it carries a capability whose name ends with
 * [CAPABILITY_SUFFIX]. Both comparisons are exact and case-sensitive.
 */
object TestFixturesScan {

    /** The start of the name of every variant `java-test-fixtures` and vanniktech add: `testFixtures`. */
    const val VARIANT_PREFIX: String = "testFixtures"

    /** The end of the name of the capability they carry: `-test-fixtures`. */
    const val CAPABILITY_SUFFIX: String = "-test-fixtures"

    /**
     * The findings of one variant: first one for its name, then one for each of its capabilities, in file order.
     *
     * @param label the file as the findings name it, `<publication folder>/<file name>`.
     * @param variant one entry of the file's `variants` list; a field of another type than the file format gives is read as absent.
     * @return the finding lines, empty when the variant publishes no test fixtures.
     */
    fun findingsOf(label: String, variant: Map<*, *>): List<String>

    /**
     * Reads one Gradle Module Metadata file and finds the variants that publish test fixtures.
     *
     * @param file the `module.json` or `.module` file.
     * @return the scan, one variant per count; or a failure when [file] is missing or unreadable, is not JSON, is not a JSON
     *   object or has no `variants` list.
     */
    fun scan(file: File): Result<FixturesScan> = runCatching { … }
}
```

The two finding texts (the format [§8.2](#82-deterministic-set) pins):

- `<label>: variant '<name>' is a test-fixtures variant: its name starts with testFixtures`
- `<label>: variant '<name>' carries the test-fixtures capability <group>:<name>:<version>: its name ends with -test-fixtures`

`scan` parses with `JsonSlurper().parse(file)`, requires a `Map` root and a `variants` list (`IllegalArgumentException("$file is
not a JSON object")` and `IllegalArgumentException("No 'variants' list in $file")` inside the `runCatching`, as its siblings
word them), takes the label from the parent folder and file name (`maven/module.json`), and returns
`FixturesScan(variants.size, variants.flatMap { findingsOf(label, it) })` over the entries that are objects. A capability is
read from `capabilities[]` as `{group, name, version}`; a capability whose `name` is not a string is ignored.

### 6.2 The task

Stage s1. **`build-logic/src/main/kotlin/VerifyNoPublishedTestFixtures.kt`** (new):

```kotlin
/**
 * Fails the build when a module's Gradle Module Metadata publishes test fixtures.
 *
 * It reads every variant of the metadata files a consumer would receive, and fails when:
 * - a variant's name starts with `testFixtures`;
 * - a variant carries a capability whose name ends with `-test-fixtures`;
 * - there is nothing to check: no variant in [moduleMetadata].
 *
 * `bottools.published-library` skips the variants `java-test-fixtures` and vanniktech add, so a failure means that skip was
 * removed, that a later release added another variant, or that a module registered a feature under the fixtures' name or
 * capability. The task is registered by `BotToolsBuild.registerVerifyNoPublishedTestFixtures`, wired into `check` and run
 * before every publication. It writes a one-line summary to [report] when it passes, so unchanged metadata is not read again.
 */
abstract class VerifyNoPublishedTestFixtures : DefaultTask() {

    /** The Gradle Module Metadata files the module generates, one per publication. */
    @get:InputFiles
    // Content plus file name is enough: the directory only serves the failure label.
    @get:PathSensitive(PathSensitivity.NAME_ONLY)
    abstract val moduleMetadata: ConfigurableFileCollection

    /** The summary written when no variant publishes test fixtures. */
    @get:OutputFile
    abstract val report: RegularFileProperty

    /**
     * Runs the check and writes [report].
     *
     * @throws GradleException listing the findings (at most 20) and the fix when a variant publishes test fixtures, when an
     *   input file cannot be read, or when there is nothing to check.
     */
    @TaskAction
    fun verify()
}
```

`verify()`: delete the last run's report first, so a failing run leaves none; sort the files by path; unwrap each file's
`TestFixturesScan.scan` with `getOrElse { throw GradleException("$path: cannot read $file: ${it.message}", it) }` and fold
the scans with `FixturesScan::plus` from `FixturesScan.EMPTY`; fail with
`"$path: no variant to verify in the Gradle Module Metadata: ${files.map { it.name }}"` when `checkedVariants == 0`; fail
with the failure message when `findings` is not empty; otherwise write
`no test-fixtures variant in <n> variant(s) of <m> metadata file(s)\n` to the report, creating its folder. The failure
message is:

```
<path>: the module metadata publishes test fixtures:
  - <finding>          (at most 20, then "  ... and N more")
Test fixtures stay out of every publication. bottools.published-library skips the three variants of java-test-fixtures; remove whatever else publishes a variant named testFixtures… or a capability named …-test-fixtures.
```

The class holds a `private companion object { const val MAX_LISTED: Int = 20 }`, as its siblings do. Its inputs are two file
properties and no `Project` reference, so it is configuration-cache safe as they are.

### 6.3 The registration

Stage s1. **`BotToolsBuild.kt`** gains, beside the other task-name constants (after line 97):

```kotlin
/**
 * The task name `verifyNoPublishedTestFixtures`: the check that no generated Gradle Module Metadata file carries a
 * test-fixtures variant or capability.
 */
const val VERIFY_NO_PUBLISHED_TEST_FIXTURES_TASK: String = "verifyNoPublishedTestFixtures"
```

and, after `registerVerifyReleasableMetadata`:

```kotlin
/**
 * Registers the [VerifyNoPublishedTestFixtures] task `verifyNoPublishedTestFixtures` on [project], checking every Gradle Module
 * Metadata file the project generates. The caller wires it into `check` and before every publication. On success the task
 * writes its one-line summary to `build/reports/published-test-fixtures/verifyNoPublishedTestFixtures.txt`; on failure it
 * writes nothing.
 *
 * @param project the module the task is registered on.
 * @return the task provider.
 * @throws org.gradle.api.InvalidUserDataException if a task named `verifyNoPublishedTestFixtures` already exists on [project].
 */
fun registerVerifyNoPublishedTestFixtures(project: Project): TaskProvider<VerifyNoPublishedTestFixtures> =
    project.tasks.register<VerifyNoPublishedTestFixtures>(VERIFY_NO_PUBLISHED_TEST_FIXTURES_TASK) {
        group = "verification"
        description = "Verifies that no test-fixtures variant or capability is published in the Gradle Module Metadata."
        // Every publication's metadata, whichever task generates it and whenever the publication is created: the collection
        // is read when the task graph is built.
        moduleMetadata.from(project.tasks.withType(GenerateModuleMetadata::class.java))
        report.set(project.layout.buildDirectory.file("reports/published-test-fixtures/$VERIFY_NO_PUBLISHED_TEST_FIXTURES_TASK.txt"))
    }.also { project.logger.info("bottools: registered {} in {}", VERIFY_NO_PUBLISHED_TEST_FIXTURES_TASK, project.path) }
```

No new import is needed: `GenerateModuleMetadata`, `Project`, `TaskProvider` and `register` are imported already.

### 6.4 The convention

Stage s2. **`bottools.published-library.gradle.kts`**:

- **Imports.** The first region gains `import org.gradle.api.component.AdhocComponentWithVariants`, in the file's order.
- **Header comment** (lines 8–11) becomes: "The convention every published BotTools module applies on top of `bottools.kotlin-library`: the shared group and version, the
  Maven Central publication with its sources jar and its Dokka javadoc jar, the skip that keeps a module's test fixtures out
  of every publication, the themed API reference, and the four checks of what is published, all joined to `check`. A module
  adds only its own `mavenPublishing { pom { name; description } }`."
- **The skip,** a new region after `//region publication` (so after `configure(KotlinJvm(…))`):

  ```kotlin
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
  ```

- **The checks region** (comment and wiring):

  ```kotlin
  //region checks of what is published
  val verifyJavaFloor = …                                  // unchanged
  val verifyNoLoggingBackend = …                           // unchanged
  val verifyReleasableMetadata = BotToolsBuild.registerVerifyReleasableMetadata(project)
  val verifyNoPublishedTestFixtures = BotToolsBuild.registerVerifyNoPublishedTestFixtures(project)

  // No publication leaves the build, to any repository, before its metadata is verified and holds no test fixtures.
  tasks.withType<AbstractPublishToMaven>().configureEach { dependsOn(verifyReleasableMetadata, verifyNoPublishedTestFixtures) }
  tasks.named("check") {
      dependsOn(
          BotToolsBuild.DOKKA_PUBLICATION_TASK,
          verifyJavaFloor,
          verifyNoLoggingBackend,
          verifyReleasableMetadata,
          verifyNoPublishedTestFixtures,
      )
  }
  //endregion
  ```

- The check is registered whether or not the module applies `java-test-fixtures`: it sits outside the skip's callback.
- **Failure and logging.** As [§5.5](#55-logging) and [§5.6](#56-error-handling-signature-by-signature) state.

### 6.5 The sample projects' support

Stage s3. **`SampleProject.kt`** (build-logic tests, support) gains one instance method and one nested enum, and is the home
of the seeds' shared text:

```kotlin
/** Where `java-test-fixtures` stands in a module's `plugins {}` block, relative to its convention plugin. */
enum class FixturesOrder { BEFORE_CONVENTION, AFTER_CONVENTION }

/**
 * Returns a copy of this project in which [module], or the single-module project's root, also applies `java-test-fixtures`.
 * This project is unchanged. The copy holds:
 * - `id("java-test-fixtures")` in the module's `plugins {}` block, on the line before or after the convention plugin's, as
 *   [order] says;
 * - `"testFixturesApi"("org.junit.jupiter:junit-jupiter-api:5.11.4")`, a dependency only the fixtures bring, so a POM that
 *   lists it published them;
 * - `src/testFixtures/kotlin/sample/FixtureGreeter.kt`, a class with no KDoc and no explicit visibility, which explicit API
 *   mode and Dokka's undocumented-declaration report do not reach.
 *
 * @param module the module directory, which is also its project name; `null` for a single-module project.
 * @param order where the plugin stands; after the convention plugin by default.
 * @return the new project description.
 * @throws NoSuchElementException if the project holds no build script for [module].
 * @throws IllegalArgumentException if the script has no plain `id("bottools.kotlin-library")` or
 *   `id("bottools.published-library")` line to anchor on, as the root script of a multi-module sample, which says
 *   `apply false`, has not.
 */
fun withTestFixtures(module: String? = null, order: FixturesOrder = FixturesOrder.AFTER_CONVENTION): SampleProject
```

Implementation notes. The anchor is the first line matching `(?m)^    id\("bottools\.(?:kotlin|published)-library"\)$` in
the module's script; `BEFORE_CONVENTION` inserts `    id("java-test-fixtures")` and a line break before it,
`AFTER_CONVENTION` after it. The method appends this block to the script:

```kotlin
//language=kotlin
private val FIXTURES_DEPENDENCY: String = "\n" + """
    dependencies {
        "testFixturesApi"("org.junit.jupiter:junit-jupiter-api:5.11.4")
    }
    """.trimIndent() + "\n"

//language=kotlin
private val FIXTURE_GREETER: String = """
    package sample

    // No KDoc and no explicit visibility, on purpose: explicit API mode and Dokka's undocumented-declaration report do not reach test fixtures.
    class FixtureGreeter {
        fun greet(name: String): String = "Hello, " + name
    }
    """.trimIndent() + "\n"
```

It is written to `<module>/src/testFixtures/kotlin/sample/FixtureGreeter.kt`, or without the folder for the root. The string
form `"testFixturesApi"(…)` resolves whichever order the plugins apply in. `5.11.4` is the JUnit BOM version of the build,
written out as an independent oracle.

The KDoc of `SampleProject`, `kotlinLibrary` and `publishedLibraryModules` gains no change beyond a pointer to
`withTestFixtures`; their factories' output is unchanged.

### 6.6 The detekt file, its copy and its pins

Stage s6.

**`config/detekt/detekt.yml`**, rewritten as follows. The `coroutines:` block stays first and contiguous, and keeps its
first rule as it is, because `RootScriptsAgreementGatingTest` and the swallowed-cancellation integration class match it as
text. The text contains no `$` and no `"""`, so `SampleProject` can hold it as a raw string. The file keeps one `style:` key;
`MagicNumber` is inside it, between `ForbiddenImport` and `MaxLineLength`.

```yaml
# Only the overrides live here: buildUponDefaultConfig keeps the rest of detekt's default rule set.
# Three rules are switched on, each inactive by default:
# - SuspendFunSwallowedCancellation needs type resolution, which the per-compilation tasks have (detektMain,
#   detektTest and, in a module with test fixtures, detektTestFixtures); the convention plugin puts each on `check`.
# - ForbiddenMethodCall is a source guard and needs type resolution as well; the plain `detekt` task drops it.
# - ForbiddenImport is a source guard that reads import lines only, so every detekt task runs it.
# Two default rules are loosened:
# - InjectDispatcher leaves test sources and test fixtures alone: a test may name the real dispatcher it runs on.
# - MaxLineLength leaves comment lines alone: a KDoc table row cannot wrap.
# Nine default rules that test code trips also leave test fixtures (src/testFixtures) alone, as detekt's defaults leave
# test sources alone: FunctionNaming, TooManyFunctions, MagicNumber, UnsafeCallOnNullableType,
# ThrowingExceptionsWithoutMessageOrCause, TooGenericExceptionCaught, InstanceOfCheckForException, ForEachOnRange and
# SpreadOperator. detekt's test paths stop at `**/test/**` and its siblings, and a list set here replaces the default
# list, so each of the nine restates detekt's eight paths, keeps any other default entry and ends with
# `**/testFixtures/**`. Neither source guard has an `excludes`: fixtures are held to both.
coroutines:
  SuspendFunSwallowedCancellation:
    active: true
  InjectDispatcher:
    excludes: ['**/src/test/**', '**/src/testFixtures/**']

complexity:
  TooManyFunctions:
    excludes: ['**/test/**', '**/androidTest/**', '**/commonTest/**', '**/jvmTest/**', '**/androidUnitTest/**', '**/androidInstrumentedTest/**', '**/jsTest/**', '**/iosTest/**', '**/testFixtures/**']

exceptions:
  InstanceOfCheckForException:
    excludes: ['**/test/**', '**/androidTest/**', '**/commonTest/**', '**/jvmTest/**', '**/androidUnitTest/**', '**/androidInstrumentedTest/**', '**/jsTest/**', '**/iosTest/**', '**/testFixtures/**']
  ThrowingExceptionsWithoutMessageOrCause:
    excludes: ['**/test/**', '**/androidTest/**', '**/commonTest/**', '**/jvmTest/**', '**/androidUnitTest/**', '**/androidInstrumentedTest/**', '**/jsTest/**', '**/iosTest/**', '**/testFixtures/**']
  TooGenericExceptionCaught:
    excludes: ['**/test/**', '**/androidTest/**', '**/commonTest/**', '**/jvmTest/**', '**/androidUnitTest/**', '**/androidInstrumentedTest/**', '**/jsTest/**', '**/iosTest/**', '**/testFixtures/**']

naming:
  FunctionNaming:
    excludes: ['**/test/**', '**/androidTest/**', '**/commonTest/**', '**/jvmTest/**', '**/androidUnitTest/**', '**/androidInstrumentedTest/**', '**/jsTest/**', '**/iosTest/**', '**/testFixtures/**']

performance:
  ForEachOnRange:
    excludes: ['**/test/**', '**/androidTest/**', '**/commonTest/**', '**/jvmTest/**', '**/androidUnitTest/**', '**/androidInstrumentedTest/**', '**/jsTest/**', '**/iosTest/**', '**/testFixtures/**']
  SpreadOperator:
    excludes: ['**/test/**', '**/androidTest/**', '**/commonTest/**', '**/jvmTest/**', '**/androidUnitTest/**', '**/androidInstrumentedTest/**', '**/jsTest/**', '**/iosTest/**', '**/testFixtures/**']

potential-bugs:
  UnsafeCallOnNullableType:
    excludes: ['**/test/**', '**/androidTest/**', '**/commonTest/**', '**/jvmTest/**', '**/androidUnitTest/**', '**/androidInstrumentedTest/**', '**/jsTest/**', '**/iosTest/**', '**/testFixtures/**']

style:
  ForbiddenMethodCall:            # unchanged: active, the two methods, no includes or excludes
  ForbiddenImport:                # unchanged: active, includes ['**/bottools-core/**'], the three imports, no excludes
  MagicNumber:
    excludes: ['**/test/**', '**/androidTest/**', '**/commonTest/**', '**/jvmTest/**', '**/androidUnitTest/**', '**/androidInstrumentedTest/**', '**/jsTest/**', '**/iosTest/**', '**/*.kts', '**/testFixtures/**']
  MaxLineLength:
    excludeCommentStatements: true
```

(The two `# unchanged` lines stand for the existing blocks, comments included, which stay verbatim; they are
not part of the file.) The header's comment lines wrap at 120 characters; the list lines are one line each, as the existing
`InjectDispatcher` entry is. The new entry comes last in every list, `MagicNumber`'s `'**/*.kts'` before it.

**`SampleProject.kt`: `DETEKT_CONFIG`** holds the file above verbatim (the same `//language=yaml` raw string with
`trimIndent() + "\n"`), so the existing factories write it into every nested build unchanged. Its KDoc stays: "The
repository's `config/detekt/detekt.yml`, comments included; a gating test keeps the two equal."
`DetektSuspendFunSwallowedCancellationIntegrationTest`'s `RULE_OFF_CONFIG` replaces the exact two lines
`  SuspendFunSwallowedCancellation:\n    active: true\n`, which the new file holds as the old one did, so it needs no change.

**`RootScriptsAgreementGatingTest.kt`** (gating set; the class KDoc's last clause becomes "… holds the two source guards,
loosens two default rules no further than comment lines and test sources and test fixtures, leaves test fixtures alone in nine
rules that test code trips, and the sample projects write it unchanged"):

| Test | Locks down |
|---|---|
| `the detekt configuration exempts test sources and test fixtures alone from the dispatcher rule` (the existing case, changed) | `ruleOf(detektConfig, "coroutines", "InjectDispatcher")` equals `    excludes: ['**/src/test/**', '**/src/testFixtures/**']` |
| `the nine rules that test code trips restate detekt's test paths and add the test fixtures` (new) | for each of the nine, `ruleOf(detektConfig, <rule set>, <rule>)` equals `    excludes: [` + the eight default paths + (`'**/*.kts'` for `MagicNumber` alone) + `'**/testFixtures/**'` + `]`; the eight paths are written out in the test, as an independent oracle of detekt's default configuration at the tag the pin names |
| `test fixtures are left alone in those ten rules and in no other` (new) | the non-comment lines of the file that hold `testFixtures` number exactly ten, and each of the ten rules' block holds one; so neither guard, `MaxLineLength` nor any other rule names the fixtures |
| `the detekt configuration holds one block per rule set` (new) | the top-level keys of the file are unique, and `style:` appears once, so a new `style` rule goes in the existing block |
| the existing cases for the call ban, the import guard, the import guard's folder, `MaxLineLength` and the copy's equality (kept) | unchanged: the guards have no `includes` or `excludes` beyond the import guard's one `includes`, and `MaxLineLength` is exactly `    excludeCommentStatements: true` |

The nine are a list in the companion of the test: `naming`/`FunctionNaming`, `complexity`/`TooManyFunctions`,
`style`/`MagicNumber`, `potential-bugs`/`UnsafeCallOnNullableType`, `exceptions`/`ThrowingExceptionsWithoutMessageOrCause`,
`exceptions`/`TooGenericExceptionCaught`, `exceptions`/`InstanceOfCheckForException`, `performance`/`ForEachOnRange` and
`performance`/`SpreadOperator`. `ruleOf` reads text, not YAML: it relies on two-space indentation and one block per rule set,
which the file keeps.

**`BuildLogicPluginsGatingTest.kt`** (stage s2; its class KDoc gains "and the published-library plugin skips the three
test-fixtures variants and wires the fixtures check") gets two cases, each reading the script with its `//` comment lines
dropped and starting no build:

| Test | Locks down |
|---|---|
| `the published-library plugin skips the three test-fixtures variants by name` | the script holds `plugins.withId("java-test-fixtures")`, the three names `testFixturesApiElements`, `testFixturesRuntimeElements`, `testFixturesSourcesElements`, `configurations.findByName` and `withVariantsFromConfiguration`, and the `withId` call comes after `configure(KotlinJvm(` |
| `the published-library plugin registers the fixtures check, joins it to check and runs it before every publication` | the script calls `BotToolsBuild.registerVerifyNoPublishedTestFixtures(project)`; the `AbstractPublishToMaven` hook and the `check` wiring each name `verifyNoPublishedTestFixtures` |

### 6.7 The proofs of the skip and the check

Stage s4. Every class is `@TestInstance(PER_CLASS)` with private `workspace` and `appendedTo` helpers, runs its builds in
`@BeforeAll` through `NestedBuild.run` and closes its workspaces in `@AfterAll`, in the regions `setup`, `cases` and
`fixtures`, as `ReleasableMetadataIntegrationTest` does. The first nested-build run needs the network.

**`TestFixturesSkipIntegrationTest.kt`** (integration set; new).

- **The project.** Workspace `tfs`:
  `SampleProject.publishedLibraryModules("sample", "fixtures-after", "fixtures-before")`
  `.withTestFixtures("fixtures-after", SampleProject.FixturesOrder.AFTER_CONVENTION)`
  `.withTestFixtures("fixtures-before", SampleProject.FixturesOrder.BEFORE_CONVENTION)`. Each module's script then holds
  `plugins { id("bottools.published-library"); id("java-test-fixtures") }` or the reverse, the `testFixturesApi` dependency
  and `FixtureGreeter`.
- **Builds.** `apiDump`, then `check generatePomFileForMavenPublication testFixturesJar` (one build; every task runs in both
  modules).
- **Cases,** for each of the two modules (a loop over a two-entry list, the module named in each message):

  | Case | Asserts |
  |---|---|
  | `the fixtures exist: their jar builds` | `:<module>:compileTestFixturesKotlin` and `:<module>:testFixturesJar` SUCCESS, so an absent variant is not an absent fixture |
  | `the generated module metadata holds no test-fixtures variant` | `ModuleMetadata.parse(<module>/build/publications/maven/module.json)`: no variant name starts with `testFixtures`; `apiElements`, `runtimeElements` and `sourcesElements` are present |
  | `the generated module metadata holds no test-fixtures capability` | no variant's capability, read as `group:name:version`, has a name ending `-test-fixtures` |
  | `the POM lists no dependency that only the fixtures bring` | `<module>/build/publications/maven/pom-default.xml` does not contain `junit-jupiter-api` |
  | `the fixtures check passes` | `:<module>:verifyNoPublishedTestFixtures` SUCCESS, and its report holds `no test-fixtures variant in` |
  | `check passes with the fixtures, detektTestFixtures included` | `:<module>:detektTestFixtures` and `:<module>:check` SUCCESS; explicit API mode, Dokka's `reportUndocumented` and the validator did not reach the undocumented class with no visibility modifier |

  The `detektTestFixtures` and `compileTestFixturesKotlin` assertions on the BEFORE module hold the assumption of
  [§3](#3-assumptions).

**`VerifyNoPublishedTestFixturesIntegrationTest.kt`** (integration set; new).

- **The project.** Workspace `tfk`: `SampleProject.publishedLibraryModules("sample", "plain", "named", "capable")`, with the
  seeds appended to the scripts of `named` and `capable`. `plain` has no fixtures and no seed: the check is registered and
  passes in a module that does not apply `java-test-fixtures`. In the test, `$` in a seed is written `${'$'}`.

  The name seed (`named`): a feature whose name starts with `testFixtures`, on a source set of its own. Its variants are
  `testFixturesExtraApiElements` and `testFixturesExtraRuntimeElements`, which the by-name skip does not name, and its
  default capability is `named-test-fixtures-extra`, which does not end in `-test-fixtures`, so only the name is at fault.

  ```kotlin
  //language=kotlin
  val NAME_SEED: String = "\n" + """
      // A feature named like the fixtures, on a source set of its own, that the java component publishes: the by-name skip does not reach it.
      val featureSources = the<JavaPluginExtension>().sourceSets.create("testFixturesExtra")
      the<JavaPluginExtension>().registerFeature("testFixturesExtra") {
          usingSourceSet(featureSources)
      }
      """.trimIndent() + "\n"
  ```

  The capability seed (`capable`): a feature whose name does not start with `testFixtures`, with the capability the fixtures
  carry. Its variants are `extrasApiElements` and `extrasRuntimeElements`, and each carries
  `io.github.spartanlaboratories:capable-test-fixtures:1.0.0-SNAPSHOT`, so only the capability is at fault.

  ```kotlin
  //language=kotlin
  val CAPABILITY_SEED: String = "\n" + """
      // A feature of another name that carries the fixtures' capability: the by-name skip does not reach it.
      val featureSources = the<JavaPluginExtension>().sourceSets.create("extras")
      the<JavaPluginExtension>().registerFeature("extras") {
          usingSourceSet(featureSources)
          capability(project.group.toString(), "${'$'}{project.name}-test-fixtures", project.version.toString())
      }
      """.trimIndent() + "\n"
  ```

- **Builds.** `apiDump`; `check --continue` (the root `check` selects every module's); then
  `publishToMavenLocal --continue -Dmaven.repo.local=<workspace>/m2`.
- **Cases:**

  | Case | Asserts |
  |---|---|
  | `a module that applies no fixtures plugin passes the check` | `:plain:verifyNoPublishedTestFixtures` SUCCESS in `check`, its report written, and `plain` published to `m2` |
  | `the seeded variants reach the module metadata past the skip` | `named/build/publications/maven/module.json` holds a variant named `testFixturesExtraApiElements`; `capable`'s holds a variant with a capability named `capable-test-fixtures`; so the failures below are of the seed, not of something else |
  | `a variant named like the fixtures fails check, naming the variant` | `:named:verifyNoPublishedTestFixtures` FAILED; the output holds `testFixturesExtraApiElements`, `testFixturesExtraRuntimeElements` and `its name starts with testFixtures` |
  | `a capability named like the fixtures' fails check, naming the capability` | `:capable:verifyNoPublishedTestFixtures` FAILED; the output holds `capable-test-fixtures` and `its name ends with -test-fixtures` |
  | `check fails and no seeded module is published` | the `check` build ends `BUILD FAILED`; in the publish build `:named:verifyNoPublishedTestFixtures` and `:capable:verifyNoPublishedTestFixtures` FAILED, `:named:publishMavenPublicationToMavenLocal` and `:capable:publishMavenPublicationToMavenLocal` were not run (`task(…)` is `null`), and `m2/io/github/spartanlaboratories/named` and `…/capable` do not exist while `…/plain` does; the publish build's `:named:verifyReleasableMetadata` and `:capable:verifyReleasableMetadata` are SUCCESS, so the fixtures check alone holds the two publications back |
  | `the failing check wrote no report` | `named` and `capable` hold no `build/reports/published-test-fixtures/verifyNoPublishedTestFixtures.txt` |

**`PublishToMavenLocalEndToEndTest.kt`** (e2e; extended). Its sample's `lib-a` also applies `java-test-fixtures`
(`.withTestFixtures("lib-a")`, in the `library()` chain before `.under(LIBRARY)`), the class KDoc says "`lib-a` (with source
and test fixtures)", and one case is added: `the fixtures of lib-a are published in no file`: the five files of the existing case are in
`lib-a`'s folder of the scratch Maven Local, and no file name there holds `test-fixtures`; the published `.module` holds no
variant named `testFixtures…` and no capability named `…-test-fixtures`; the published POM does not contain
`junit-jupiter-api`. The existing cases are unchanged.

**`ConfigurationCacheReuseNonFunctionalTest.kt`** (nonfunctional; extended). Its `library()` also applies `java-test-fixtures`
to `lib-a` (`.withTestFixtures("lib-a")`), so the first and second `check` and `publishToMavenLocal` store and reuse a
configuration-cache entry with the skip's callback, the new task in each of its three modules and `detektTestFixtures` in the graph, and
report no problem. The four cases are unchanged; the class KDoc gains the fixtures module.

### 6.8 The detekt proofs

Stage s7. Each seed is `internal` and is named after its file, so a seed in `src/main` and its twin in `src/testFixtures`
never redeclare one another (the fixtures compile against `main`'s classes), and no other rule meets it; each file ends with
a line break. Every project turns detekt's debug output on, appended to the module script as the existing classes do, and
every class keeps its assertion that no output holds "compiler errors found during analysis", because
`UnsafeCallOnNullableType`, `InstanceOfCheckForException` and `SpreadOperator` need type resolution and an unresolved call
reports nothing.

**`DetektTestFixturesExemptionsIntegrationTest.kt`** (integration set; new).

- **The project.** Workspace `dte` (`dtx` is the swallowed-cancellation class's):
  `SampleProject.kotlinLibrary("sample").withTestFixtures().appendedTo("build.gradle.kts", DEBUG)`, plus
  `src/main/kotlin/sample/SeedFailure.kt`:

  ```kotlin
  package sample

  internal class SeedFailure(cause: Throwable) : Exception(cause)
  ```

  and, for each row below, `src/main/kotlin/sample/<Stem>InMain.kt` and `src/testFixtures/kotlin/sample/<Stem>InFixtures.kt`
  with the same body, each declaration named after its file (`magicInMain`, `magicInFixtures`).
- **The seeds,** one per rule. Each is written for its rule's trigger as [§2.2](#22-outside-world-facts-this-unit-rests-on)
  reads it, and holds nothing another active rule reports (no private member, no `throw` of a generic type, nothing the
  repository's configuration bans, no number outside `-1` to `2` except the one `MagicNumber` seed):

  | Stem | Rule | Body (`<n>` = the file's own name) |
  |---|---|---|
  | `BadName` | `FunctionNaming` | ``internal fun `bad name in main`(value: Int): Int = value`` (`in fixtures` in the twin) |
  | `ManyFunctions` | `TooManyFunctions` | twelve top-level `internal fun <n>1(value: Int): Int = value` to `<n>12`: one more than the 11 allowed per file |
  | `Magic` | `MagicNumber` | `internal fun <n>(value: Int): Int = value * 37` |
  | `Bang` | `UnsafeCallOnNullableType` | `internal fun <n>(text: String?): Int = text!!.length` |
  | `Bare` | `ThrowingExceptionsWithoutMessageOrCause` | `internal fun <n>(): IllegalStateException = IllegalStateException()` |
  | `Catch` | `TooGenericExceptionCaught` | `internal fun <n>(text: String): Int = try { text.length } catch (e: Exception) { throw SeedFailure(e) }`: the parameter is not named `expected`, and the exception is passed as the cause, so `SwallowedException` accepts it |
  | `Typed` | `InstanceOfCheckForException` | `import java.io.FileNotFoundException` and `import java.io.IOException`; `internal fun <n>(text: String): Int = try { text.length } catch (expected: IOException) { if (expected is FileNotFoundException) 1 else 0 }`: `IOException` is not a generic name, and `expected` is the name `SwallowedException` accepts |
  | `Range` | `ForEachOnRange` | `internal fun <n>(limit: Int, action: (Int) -> Unit) { (1..limit).forEach(action) }` |
  | `Spread` | `SpreadOperator` | `internal fun <n>(parts: Array<String>): String = joined<n>(*parts)` and `internal fun joined<n>(vararg parts: String): String = parts.joinToString()`: the array is not a vararg parameter, so the copy is reported |

- **Builds.** `apiDump`, then `check --continue`: `detektMain` and `detektTestFixtures` are the two detekt tasks that read the
  seeds, and `detektMain` fails.
- **Cases:**

  | Case | Asserts |
  |---|---|
  | `every fixture compiles` | `:compileKotlin` (in `apiDump`) and `:compileTestFixturesKotlin` (in `check`) SUCCESS |
  | `each seed in main sources is reported by its rule` (one assertion per row) | `:detektMain` FAILED, and a finding line holds the rule id and `<Stem>InMain.kt` |
  | `no seed in test fixtures is reported` | `:detektTestFixtures` SUCCESS, and no finding line names a file ending `InFixtures.kt` |
  | `the seeds are as long as the twelve-function and the one-number rows say` | the `TooManyFunctions` seed holds more than 11 functions, and the `Magic` seed's number is outside `-1..2`, so neither case can pass on a short seed |
  | `no detekt analysis meets compiler errors` | no output of the builds holds the compiler-errors line |

  The class KDoc states the rule each seed is written for and that the fixtures pass because the exemptions say so, never
  because the seeds are clean.

**`DetektLoosenedRulesIntegrationTest.kt`** (integration set; extended).

- The sample becomes `SampleProject.kotlinLibrary("sample").withTestFixtures()`, and `COROUTINES_AND_DEBUG` gains
  `"testFixturesImplementation"("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.11.0")`, because the fixtures' compile
  classpath does not hold `main`'s `implementation` dependencies.
- A fifth seed, `src/testFixtures/kotlin/sample/DispatcherInFixtures.kt`, built by the existing `dispatcherSource`. The
  existing `DispatcherInMain.kt` is the `src/main` control.
- Cases added: `a dispatcher named in test fixtures is not reported` (`:detektTestFixtures` SUCCESS, no finding line names
  `DispatcherInFixtures.kt`); `every fixture compiles` also asserts `:compileTestFixturesKotlin`. The class KDoc says test
  sources and test fixtures.

**`DetektForbiddenMethodCallIntegrationTest.kt`** (integration set; extended).

- The sample becomes `SampleProject.kotlinLibrary("sample").withTestFixtures()`; `FIXTURES = "src/testFixtures/kotlin/sample"`.
- Two seeds join `SEEDS`: `$FIXTURES/MapCatchingInFixtures.kt` to `kotlin.mapCatching` and
  `$FIXTURES/RecoverCatchingInFixtures.kt` to `kotlin.recoverCatching`; `seedSource` already builds them from the file name.
- Cases changed: `a banned call fails check at detektMain and at detektTest` also asserts `:detektTestFixtures` FAILED, and its
  name says "and at detektTestFixtures"; `each banned call is reported with …` covers the two new files by the loop;
  `every fixture compiles` also asserts `:compileTestFixturesKotlin`. The plain `detekt` case is unchanged.

**`DetektForbiddenImportIntegrationTest.kt`** (integration set; extended).

- `modules` gains `.withTestFixtures(CORE)`; `CORE_FIXTURES = "$CORE/src/testFixtures/kotlin/sample/core"`.
- One seed joins `SEEDS`: `seed(CORE_FIXTURES, "ImportsInFixtures.kt", "java.time.Instant", "Instant", "java.time.Instant")`, in the
  module named `bottools-core`, whose `includes: ['**/bottools-core/**']` covers it.
- Cases changed: `a banned import fails check at every detekt task of the guarded module` lists `detektTestFixtures` too;
  `each banned import is reported …` covers the new seed by the loop; `every fixture compiles` asserts
  `:bottools-core:compileTestFixturesKotlin`. The sibling module has no fixtures and its assertions are unchanged.

**`DetektSuspendFunSwallowedCancellationIntegrationTest.kt`** (integration set; extended with one workspace).

- **A sixth workspace,** `dtf`, so the existing `check` of the first, which runs without `--continue`, still reaches its one
  failure: `SampleProject.kotlinLibrary("sample").withTestFixtures()` with `COROUTINES_FIXTURES_AND_DEBUG`, which is
  `COROUTINES_AND_DEBUG` plus `"testFixturesImplementation"("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.11.0")`, and two
  files:
  - `src/testFixtures/kotlin/sample/PauseInFixtures.kt`: `import kotlinx.coroutines.delay` and
    `internal suspend fun pauseInFixtures(): Result<Unit> = runCatching { delay(1) }`, the seeded shape of the class;
  - `src/testFixtures/kotlin/sample/CompliantInFixtures.kt`: the class's compliant fixture, under the name
    `compliantInFixtures` (the `try`, a `CancellationException` rethrown first, an `IllegalStateException` returned as a failure).
- **Builds.** `apiDump`, then `check --continue`.
- **Cases added:** `runCatching around a suspend call fails check at detektTestFixtures, naming the rule` (`:detektTestFixtures`
  FAILED, and a line holds the rule id and `PauseInFixtures.kt`); `the rule's compliant shape passes in test fixtures` (no
  line names `CompliantInFixtures.kt`); `no detekt analysis meets compiler errors` covers the new build. The class KDoc gains
  the fixtures case.

### 6.9 `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md`

Stage s8; R-135 requires the CHANGELOG and, where a README names the change, the README to move with it.

- **`README.md`: no update.** It names no build check, no module version and no detekt rule, and sends readers to
  `CONTRIBUTING.md` for the build; nothing it says becomes stale.
- **`CHANGELOG.md`**, `## [Unreleased]` / `### Added`, one entry in the file's style (a single bullet, wrapped near 120
  characters), since no version moves: the conventions for unpublished test fixtures: `bottools.published-library` skips the
  three test-fixtures variants (`testFixturesApiElements`, `testFixturesRuntimeElements` and `testFixturesSourcesElements`)
  of every module that applies `java-test-fixtures`, with no per-module opt-out; `verifyNoPublishedTestFixtures`, a fourth
  check of what is published, fails on a test-fixtures variant or capability in a generated `.module` file, joins `check` and
  runs before every publication; and `config/detekt/detekt.yml` leaves `src/testFixtures` alone in `InjectDispatcher` and in
  nine rules that test code trips, while the two source guards and `SuspendFunSwallowedCancellation` still read it. No module
  applies the plugin yet.
- **`CONTRIBUTING.md`:**
  - the `./gradlew build` row (line 63) names the new check among the list: "… the Java floor, logging-backend, metadata and
    test-fixtures checks, …";
  - a command row after `verifyReleasableMetadata`'s (line 69): `| ./gradlew verifyNoPublishedTestFixtures | checks that no
    generated module metadata file carries a test-fixtures variant or capability; every publication runs it first |`;
  - a coding rule, after the logging-backend rule (line 17): test fixtures stay out of every publication; a module may apply
    `java-test-fixtures`, `bottools.published-library` skips its three variants, and `verifyNoPublishedTestFixtures` fails the
    build on a variant named `testFixtures…` or a capability named `…-test-fixtures` in any generated `.module` file; there is
    no per-module opt-out, and publishing the fixtures is a later change to the convention;
  - the detekt-file coding rule (line 24) is extended: `InjectDispatcher` leaves test sources and test fixtures alone; nine
    rules that test code trips (`FunctionNaming`, `TooManyFunctions`, `MagicNumber`, `UnsafeCallOnNullableType`,
    `ThrowingExceptionsWithoutMessageOrCause`, `TooGenericExceptionCaught`, `InstanceOfCheckForException`, `ForEachOnRange` and
    `SpreadOperator`) also leave `src/testFixtures` alone, each restating detekt's list of test paths, which stops at
    `**/test/**`; neither source guard has an exemption, so fixtures are held to both.

---

## 7. Documentation impact

- **Level 1** (R-11). KDoc on every new declaration: `FixturesScan`, `TestFixturesScan` and its two constants and functions,
  `VerifyNoPublishedTestFixtures` and its two properties and `verify`, `VERIFY_NO_PUBLISHED_TEST_FIXTURES_TASK`,
  `registerVerifyNoPublishedTestFixtures`, `SampleProject.withTestFixtures` and `FixturesOrder`, each with `@param`, `@return`
  and `@throws` as [§5.6](#56-error-handling-signature-by-signature) states them. The convention script's header comment, the
  comment of its new `test fixtures` region and the comment of its checks region; the rewritten header of
  `config/detekt/detekt.yml`; the updated class KDocs of `RootScriptsAgreementGatingTest`, `BuildLogicPluginsGatingTest`, the
  four extended detekt classes, `PublishToMavenLocalEndToEndTest` and `ConfigurationCacheReuseNonFunctionalTest`; a class KDoc on
  each new test class stating what it proves, in the style of the existing ones; `//region` import groups and `//language=`
  hints in every new file.
- **Level 2.** None. `build-logic` is not rendered by Dokka, no published declaration changes, and the module API
  references and the aggregated reference are unchanged.
- **Level 3.** `CONTRIBUTING.md` and `CHANGELOG.md` ([§6.9](#69-readmemd-changelogmd-and-contributingmd)); this plan. The
  README needs no update: it names no check, no version and no rule.
- **Level 4.** The state boards and work boards are generated when the work lands; nothing in this plan edits one.

---

## 8. Test plan

Every test of the change by set, with its package and path. The build-logic test root is
`build-logic/src/test/kotlin/com/spartanlabs/testing/`; the package of a file is its folder, with `/` as `.`. One class per
file. Tests of the library modules do not change.

### 8.1 Component set

Package `com.spartanlabs.testing.component.bottools.buildlogic`, under `component/bottools/buildlogic/`; task
`./gradlew -p build-logic componentTest`.

| Path | Behaviours locked down |
|---|---|
| `TestFixturesScanComponentTest.kt` (new; mirrors `ReleasableMetadataScanComponentTest`; hand-written `.module` JSON with the variant names and capabilities research F3 and F4 record) | clean metadata with `apiElements`, `runtimeElements` and `sourcesElements` has no finding and counts three; the control state of F4, those three plus `testFixturesApiElements` (java-api), `testFixturesRuntimeElements` (java-runtime) and `testFixturesSourcesElements` (category `documentation`, file `bottools-core-1.0.0-SNAPSHOT-test-fixtures-sources.jar`), each with the capability `io.github.spartanlaboratories:bottools-core-test-fixtures:1.0.0-SNAPSHOT`, counts six and has six findings, three by name and three by capability; a documentation variant is read (the sources variant alone is a finding); a variant named `testFixturesExtraApiElements` with its default capability `bottools-core-test-fixtures-extra` has one finding, by name; a variant named `extrasApiElements` with the capability `bottools-core-test-fixtures` has one finding, by capability; names and capabilities that merely resemble the pattern have none (`fixturesApiElements`, `TestFixturesApiElements`, `apiTestFixtures`, the capability `bottools-core`, the capability `bottools-core-test-fixtures-extra`); a variant with no `attributes` and no `capabilities` is counted and has no finding; an empty `variants` list counts zero and has no finding; a file that is missing, is not JSON, is a JSON array or has no `variants` list is a failure whose message names the file or the problem; the label names the publication folder and file |
| `VerifyNoPublishedTestFixturesComponentTest.kt` (new; mirrors `VerifyReleasableMetadataComponentTest`; `ProjectBuilder`, the action called directly) | clean metadata passes and writes `no test-fixtures variant in 3 variant(s) of 1 metadata file(s)`; two publications are counted together; no metadata file fails with "no variant to verify"; a file whose `variants` list is empty fails the same; a finding fails with a message that starts `:verifyNoPublishedTestFixtures:`, holds the finding line and the fix, and writes no report; a stale report is removed by a failing run; an unreadable file fails with `cannot read` and the file, with the scan's failure as the cause; 21 findings list 20 and "... and 1 more". The registration: the task is named `verifyNoPublishedTestFixtures` and sits in the `verification` group with a description; it carries a report under `build/reports/published-test-fixtures`; it picks up the metadata task of a publication created after it; it registers on a project that never applied `java-test-fixtures`; a second registration fails with `InvalidUserDataException` naming the task |

### 8.2 Deterministic set

Package `com.spartanlabs.testing.deterministic.bottools.buildlogic`, under `deterministic/bottools/buildlogic/`; task
`./gradlew -p build-logic deterministicTest`.

| Path | Behaviours locked down |
|---|---|
| `TestFixturesScanDeterministicTest.kt` (new; mirrors `ReleasableMetadataScanDeterministicTest`) | `VARIANT_PREFIX` is `testFixtures` and `CAPABILITY_SUFFIX` is `-test-fixtures`, written out; `findingsOf` as an input-to-output table: a variant named `testFixturesApiElements` with no capability gives exactly the first finding text of [§6.1](#61-the-scan); a variant with a capability named `x-test-fixtures` gives exactly the second; a variant with both gives the name line first, then the capability line; two matching capabilities give two lines in file order; a field of the wrong type (a numeric `name`, a `capabilities` that is not a list, a capability with no `name`) gives no line and no failure; `plus` adds the counts and puts this scan's findings before the other's; `EMPTY` is neutral on either side; combining returns a new scan and leaves both operands as they were |

### 8.3 Gating set

Package `com.spartanlabs.testing.gating.bottools.buildlogic`, under `gating/bottools/buildlogic/`; task
`./gradlew -p build-logic gatingTest`.

| Path | Behaviours locked down |
|---|---|
| `RootScriptsAgreementGatingTest.kt` (extended) | the dispatcher entry is exactly `['**/src/test/**', '**/src/testFixtures/**']`; each of the nine rules is exactly detekt's eight paths, plus `'**/*.kts'` for `MagicNumber`, plus `'**/testFixtures/**'`; `testFixtures` appears in ten rules and no other; the file holds one block per rule set and one `style:` key; the existing pins of the call ban, the import guard, its folder, `MaxLineLength` and the copy's equality hold |
| `BuildLogicPluginsGatingTest.kt` (extended) | the convention script holds the by-name skip of the three variants after `configure(KotlinJvm(`, registers the check, joins it to `check` and runs it before every publication |

### 8.4 Integration set

Package `com.spartanlabs.testing.integration.bottools.buildlogic`, under `integration/bottools/buildlogic/`; task
`./gradlew -p build-logic integrationTest`. The nested builds are those of [§6.7](#67-the-proofs-of-the-skip-and-the-check)
and [§6.8](#68-the-detekt-proofs).

| Path | Behaviours locked down |
|---|---|
| `TestFixturesSkipIntegrationTest.kt` (new) | in both plugin orders, a published module that applies `java-test-fixtures` generates a `.module` with no `testFixtures…` variant and no `…-test-fixtures` capability, a POM without the fixtures' dependency, passes `verifyNoPublishedTestFixtures` and `check` with `detektTestFixtures`, and its fixtures jar still builds |
| `VerifyNoPublishedTestFixturesIntegrationTest.kt` (new) | a module with no fixtures passes; a feature named `testFixtures…` and a feature with a `…-test-fixtures` capability each reach the `.module` past the skip, fail `verifyNoPublishedTestFixtures` naming the variant or the capability, fail `check`, stop `publishToMavenLocal` before the module's publication and leave no report |
| `DetektTestFixturesExemptionsIntegrationTest.kt` (new) | each of the nine seeds is reported by its rule in `src/main` and passes `detektTestFixtures` in `src/testFixtures` |
| `DetektLoosenedRulesIntegrationTest.kt` (extended) | a dispatcher named in test fixtures is not reported; the three existing cases hold |
| `DetektForbiddenMethodCallIntegrationTest.kt` (extended) | `mapCatching` and `recoverCatching` in `src/testFixtures` fail `detektTestFixtures` |
| `DetektForbiddenImportIntegrationTest.kt` (extended) | `java.time.Instant` imported in `src/testFixtures` of a module named `bottools-core` fails `detektTestFixtures` |
| `DetektSuspendFunSwallowedCancellationIntegrationTest.kt` (extended) | `runCatching` around a suspend call in `src/testFixtures` fails `detektTestFixtures`; the compliant shape passes |

### 8.5 End-to-end and nonfunctional sets

| Set and path | Behaviours locked down |
|---|---|
| e2e, `e2e/bottools/buildlogic/PublishToMavenLocalEndToEndTest.kt` (extended) | a module that applies `java-test-fixtures` publishes the five files of any module and none of the fixtures; the published `.module` and POM carry nothing of them |
| nonfunctional, `nonfunctional/bottools/buildlogic/ConfigurationCacheReuseNonFunctionalTest.kt` (extended) | `check` and `publishToMavenLocal` store and reuse their configuration-cache entry, with no problem reported, in a build where one module applies `java-test-fixtures` and each of its three modules registers the new check |

### 8.6 The existing classes, and whether they change

| Class | Changes? | Why |
|---|---|---|
| `ReleasableMetadataScanComponentTest`, `ReleasableMetadataScanDeterministicTest`, `VerifyReleasableMetadataComponentTest`, `ReleasableMetadataIntegrationTest` | no | `ReleasableMetadataScan` and its task are unchanged; the integration class publishes through the new hook and is run |
| `VerifyNoLoggingBackendRegistrationIntegrationTest`, `LoggingBackendScanComponentTest`, `VerifyNoLoggingBackendComponentTest` | no | the logging check is unchanged; its registration test resolves a `runtimeClasspath`, which the new check has none of, so the new registration test mirrors `VerifyReleasableMetadataComponentTest` instead |
| `JavaFloorScanComponentTest`, `JavaFloorScanDeterministicTest`, `VerifyJavaFloorComponentTest` | no | the floor scan is unchanged |
| `BotToolsBuildComponentTest`, `BotToolsBuildDeterministicTest` | no | they pin the test-set tasks and constants of the test sets, and no check's task name or registration; the new registration is tested in `VerifyNoPublishedTestFixturesComponentTest` |
| `ModuleMetadataComponentTest` and `ModuleMetadata` | no | the parser already reads variants, capabilities and files, which the skip proof uses |
| `DokkaConventionIntegrationTest`, `JavaFloorCheckIntegrationTest`, `LoggingBackendCheckIntegrationTest`, `KotlinLibraryConventionIntegrationTest` | no | the first three run `check` on a published sample, which now runs the new check and reads the changed file, and `KotlinLibraryConventionIntegrationTest` runs `detektMain`, which reads it; so they run ([§8.7](#87-what-to-run-r-1025)) |
| `ApiValidationIntegrationTest`, `TestSetSelectionIntegrationTest`, `PublishedJvmVersionAttributeIntegrationTest`, `UmbrellaJarsIntegrationTest` | no | they run a dry run, a test-set selection, the metadata task or the umbrella's jar guards, and neither the new task nor a detekt task |
| `IncludedBuildEndToEndTest`, `DokkaAggregationEndToEndTest` | no | they build jars, metadata and the Dokka aggregate, and run no publish task and no `check` |
| `StrictPinConsumerEndToEndTest` | no | it publishes to a folder, so the new hook runs, and it runs ([§8.7](#87-what-to-run-r-1025)) |
| `WorkflowsAgreementGatingTest` | no | the workflows are unchanged: `build` runs `check`, which now holds the new check |

**Not automated.**

- A real release run through `publishAndReleaseToMavenCentral`, which needs Central credentials: the hook is proved on
  `publishToMavenLocal`, a task of the same class (`AbstractPublishToMaven`).
- A future Gradle or vanniktech release that adds a fourth fixtures variant: it is what the check exists to catch, and no
  test simulates it beyond the seeds.
- The skip with the fixtures' sources variant missing, where `findByName` passes over `testFixturesSourcesElements` and the
  callback skips and logs the other two. No module can reach it: the convention configures `SourcesJar.Sources()` and reads
  no property for it, vanniktech adds the sources variant whenever `java-test-fixtures` is applied under that option, and a
  module script that calls `configure(KotlinJvm(…))` again fails at configuration instead of changing it
  ([§2.2](#22-outside-world-facts-this-unit-rests-on), [§9](#9-risks-and-edge-cases)). Only an edit of the convention
  reaches it. A composite sample could make that edit: `BuildLogicSource.copyInto` copies build-logic's sources, the
  convention script among them, into the workspace of an end-to-end test, where the test can change them before its build
  runs. The case is left out because no module can reach it.
- The nine rules on `src/test` under their restated lists. Each list holds detekt's eight test paths again, and the gating
  test pins every path of the nine lists ([§8.3](#83-gating-set)); the proofs of [§6.8](#68-the-detekt-proofs) run the nine
  rules on `src/main` and `src/testFixtures`, which shows detekt reading a restated list, and seed no `src/test`. The case
  is left out because the restated paths are detekt's own, pinned one by one.

### 8.7 What to run (R-1025)

Only what exercises the change; nothing that belongs only to an untouched module. Commands run from the repository root.

| Run | Why |
|---|---|
| `./gradlew -p build-logic componentTest --tests com.spartanlabs.testing.component.bottools.buildlogic.TestFixturesScanComponentTest --tests com.spartanlabs.testing.component.bottools.buildlogic.VerifyNoPublishedTestFixturesComponentTest` | the scan, the task and the registration |
| `./gradlew -p build-logic deterministicTest --tests com.spartanlabs.testing.deterministic.bottools.buildlogic.TestFixturesScanDeterministicTest` | the scan's input-to-output table |
| `./gradlew -p build-logic gatingTest` | the changed pins, the copy's equality and the convention script's pins (the set reads root files and starts no build) |
| `./gradlew -p build-logic integrationTest --tests com.spartanlabs.testing.integration.bottools.buildlogic.TestFixturesSkipIntegrationTest --tests com.spartanlabs.testing.integration.bottools.buildlogic.VerifyNoPublishedTestFixturesIntegrationTest --tests com.spartanlabs.testing.integration.bottools.buildlogic.DetektTestFixturesExemptionsIntegrationTest --tests com.spartanlabs.testing.integration.bottools.buildlogic.DetektLoosenedRulesIntegrationTest --tests com.spartanlabs.testing.integration.bottools.buildlogic.DetektForbiddenMethodCallIntegrationTest --tests com.spartanlabs.testing.integration.bottools.buildlogic.DetektForbiddenImportIntegrationTest --tests com.spartanlabs.testing.integration.bottools.buildlogic.DetektSuspendFunSwallowedCancellationIntegrationTest` | the two new proofs of the skip and the check, the new proof of the exemptions, and the four extended detekt classes |
| `./gradlew -p build-logic integrationTest --tests com.spartanlabs.testing.integration.bottools.buildlogic.DokkaConventionIntegrationTest --tests com.spartanlabs.testing.integration.bottools.buildlogic.JavaFloorCheckIntegrationTest --tests com.spartanlabs.testing.integration.bottools.buildlogic.LoggingBackendCheckIntegrationTest --tests com.spartanlabs.testing.integration.bottools.buildlogic.ReleasableMetadataIntegrationTest --tests com.spartanlabs.testing.integration.bottools.buildlogic.KotlinLibraryConventionIntegrationTest` | the nested builds that run `check`, a publish task or a detekt task on a sample that now registers the new check or reads the changed file |
| `./gradlew -p build-logic e2eTest --tests com.spartanlabs.testing.e2e.bottools.buildlogic.PublishToMavenLocalEndToEndTest --tests com.spartanlabs.testing.e2e.bottools.buildlogic.StrictPinConsumerEndToEndTest` | the extended publication, and the other build that publishes through the new hook |
| `./gradlew -p build-logic nonfunctionalTest --tests com.spartanlabs.testing.nonfunctional.bottools.buildlogic.ConfigurationCacheReuseNonFunctionalTest` | the new task and the skip under the configuration cache |
| `./gradlew verifyNoPublishedTestFixtures` | the check runs in all six modules of the repository and passes: the published output of the five feature modules and the umbrella is shown free of fixtures without running their tests |
| `./gradlew check --dry-run` | the new task is in the graph of every module's `check` |
| `./gradlew publishToMavenLocal -Dmaven.repo.local="$PWD/build/scratch-m2"` | the publication of all six modules runs the new check first, as CI's second step does; a snapshot publication is signed where a signing key is configured and unsigned where none is ([the build skeleton's as-built record, §4.18](../../3-phase-1-build-skeleton/final-implementation.md#418-a-snapshot-publication-is-signed-when-a-signing-key-is-configured)) |
| `./gradlew detekt detektMain detektTest --continue` | the configuration is shared, so every library module's analysis tasks read the changed file; these are analysis tasks, not test suites of an untouched module |

**Not run, and why.** The test sets of `bottools-core`, `bottools-data-sqlite`, `bottools-http`, `bottools-stats` and
`bottools-plugins`: no module source, build script, dump or dependency changes, so their tests do not exercise the change;
the five feature modules and the umbrella are proven unaffected by `verifyNoPublishedTestFixtures` and the publication above.
`./gradlew check` at the root, which would run those tests. build-logic's other classes of [§8.6](#86-the-existing-classes-and-whether-they-change) that run
no `check`, publish task or detekt task. `apiCheck`, Dokka and `verifyDocsAggregate`: they skip the fixtures source set by
design and no module has one.

The first nested-build run needs the network. The change adds four nested workspaces (`tfs`, `tfk`, `dte`, `dtf`), each a few
minutes; the other proofs extend the workspaces that exist.

---

## 9. Risks and edge cases

- **A fourth fixtures variant.** The skip names three variants; Gradle documents two and vanniktech added the third. A later
  release of either that adds another is not skipped, and `verifyNoPublishedTestFixtures` fails on it by name prefix or
  capability. That is the check's purpose; the fix is one more name in the skip.
- **The skip and the plugin order.** A skip registered before its variant exists fails at metadata generation
  ([§5.2](#52-how-the-skip-and-the-check-meet-a-publication)). The callback's place after `configure(KotlinJvm(…))` is what
  makes both orders work; moving it up the script breaks the second. The gating case pins the order, and the skip proof runs
  both.
- **The sources jar is always on.** The convention configures `SourcesJar.Sources()` and reads no property for it, so
  vanniktech adds `testFixturesSourcesElements` whenever a module applies `java-test-fixtures`; it would add none under
  `SourcesJar.Empty()` or `SourcesJar.None()`. A module script cannot change the option: vanniktech's `configure` sets and
  finalizes the publication's platform, so a second `configure(KotlinJvm(…))` fails at configuration
  ([§2.2](#22-outside-world-facts-this-unit-rests-on)). `findByName` keeps the skip correct if an edit of the convention
  turns the sources jar off: it then passes over the sources variant, skips the other two and logs two names. No proof
  takes that path, which a composite sample could reach only by editing its copy of the convention
  ([§8.6](#86-the-existing-classes-and-whether-they-change)).
- **No metadata, no check.** A module that generates no `.module` file fails the check with "no variant to verify", as its
  siblings do: a module that disables module metadata does not pass silently.
- **The check's names are the Gradle names.** A variant named `testFixtures…` by a module for another purpose fails the
  check. The convention reserves the prefix and the `-test-fixtures` capability suffix for fixtures; CONTRIBUTING.md says so.
- **`**/testFixtures/**` matches any path segment of that name.** A package directory named `testFixtures` in `main` would be
  exempt from the nine rules, as a package named `test` is from detekt's own paths. `InjectDispatcher`'s `**/src/testFixtures/**`
  is anchored. No source set or package of that name exists, and the gating test pins the ten entries.
- **A rule that becomes active.** The six inactive rules carry detekt's test paths. When one is switched on by detekt's
  defaults (a detekt bump) or by this file, the fixtures' exemption for it is added with the change that activates it; a
  detekt bump re-runs the four detekt classes and the new exemptions class, which fail on a rule that moved sets or keys.
- **The copy of the configuration can drift.** `SampleProject.DETEKT_CONFIG` is a literal; the gating equality is the only
  protection, and the file's nine long list lines are the likeliest place for a one-sided edit.
- **detekt is a pre-release.** 2.0.0-alpha.6 is pinned exactly; alpha.7 moves rules between rule sets, which would move a
  key of the nine. A misspelled key fails fast at configuration load.
- **The seeds rest on rule triggers read from source, not run** ([§3](#3-assumptions)): a seed may be reported by a second
  rule, which fails `detektTestFixtures` for the wrong reason. Each case asserts both the rule and the file, so a wrong
  reason is visible.
- **Fixtures see `main`'s `implementation` dependencies only through the fixtures' own configuration.** A fixtures source that
  uses a library `main` declares as `implementation` needs `testFixturesImplementation` or `testFixturesApi`; the samples that
  use coroutines declare it.
- **Windows.** The nested workspaces live under `build/testkit/projects`, not `@TempDir`, as the harness does for file locks.
- **Concurrency and performance.** The task reads one small JSON file per publication and is up to date after a pass; it holds
  no shared state. `check` gains one task per module.
- **Cross-repository impact.** None: no other repository is touched. MagicBot and WebTools are not affected.
- **Compatibility.** Nothing a consumer can reach changes: no published artifact, no ABI dump, no module version, no
  `.module` or POM of any module that does not apply the plugin.

---

## 10. Version control

- **Branch:** `feat/issue-65-unpublished-test-fixtures`, cut from `main`. The commits are made on it and each leaves
  `./gradlew build` and `./gradlew -p build-logic gatingTest` green; the version does not change; commit trailers as the
  repository's convention requires.
- **Changes that land together, and their types:**
  1. `build: skip the test-fixtures variants of every publication and check that none is published` (stages s1 to s4): the
     convention script, `BotToolsBuild.kt`, the scan and the task, `SampleProject.withTestFixtures`, the component,
     deterministic, gating (convention pins), integration (skip and check), end-to-end and nonfunctional tests, and this plan
     document, so the history binds the plan to the work. It carries no change to `config/detekt/detekt.yml`.
  2. `build: leave test fixtures alone in the detekt rules that test code trips` (stages s6 and s7): `config/detekt/detekt.yml`,
     `SampleProject.DETEKT_CONFIG` and `RootScriptsAgreementGatingTest` in the one change, since the gating equality fails if
     any of the three differs; with the new exemptions class and the four extended detekt classes, which need the factory of
     change 1.
  3. `docs: record the unpublished test fixtures in CONTRIBUTING and the CHANGELOG` (stage s8).
- **Not carried into these commits.** The board files the working tree holds: `docs/plans/board.js`, `board.json` and
  `index.html`; the `dashboard.html`, `plan.js` and `plan.json` of `docs/plans/1-bottools-consolidation/`, of
  `.../4-phase-2-core-foundation/`, of `.../64-failure-foundations/` and of this folder. They are generated, never edited by
  hand. Flag any other pre-existing working-tree change for a separate commit.

---

## 11. Interfaces with sibling units

- **#64 `failure-foundations`** (landed, PR #73). This unit is the later of the two that change `config/detekt/detekt.yml`, so
  it rebases nothing and keeps the gating equality itself. It pins itself to the code as built:
  - **The detekt file's guards.** `ForbiddenMethodCall` has `active: true`, two `methods` (`kotlin.mapCatching`,
    `kotlin.recoverCatching`, each with a non-blank `reason`) and no `includes` or `excludes`; `ForbiddenImport` has `active:
    true`, `includes: ['**/bottools-core/**']`, three `forbiddenImports` (`java.time.Instant`, `Clock`, `Duration`) and no
    `excludes`. Both stay byte-for-byte, comments included, inside the file's one `style:` block; `MagicNumber` is added to
    that block and no second `style:` key is written.
  - **The loosenings.** `MaxLineLength: excludeCommentStatements: true` is unchanged. `InjectDispatcher`'s entry changes from
    `['**/src/test/**']` to `['**/src/test/**', '**/src/testFixtures/**']`; the `coroutines:` block stays first and
    contiguous, and `SuspendFunSwallowedCancellation: active: true` stays its first rule, because the existing gating regular
    expression and `RULE_OFF_CONFIG` match that text.
  - **The gating pins.** `RootScriptsAgreementGatingTest` keeps its cases for the call ban, the import guard, its folder,
    `MaxLineLength` and the copy; the dispatcher case changes; its `ruleOf(config, ruleSet, rule)`, `values`, `reasons` and
    `withoutHashComments` helpers are used as they are.
  - **`SampleProject.DETEKT_CONFIG`** stays `internal val` in the companion, a `//language=yaml` raw string ending
    `trimIndent() + "\n"`, written by `kotlinLibrary` and by the multi-module factories; it changes to the new file and
    nowhere else.
  - **The four detekt classes** keep their structure: `@BeforeAll` builds through `NestedBuild.run`, `apiDump` then
    `check --continue`, findings read from `e: ` lines, the compiler-errors assertion. Their samples gain `withTestFixtures`
    and one seed each, as #64's plan §11 anticipates ("a seeded `mapCatching` in `src/testFixtures` can be added"; the import
    guard's `includes` already covers core's `testFixtures`).
  - It expects nothing further from #64.
- **#69 `storage-keyed-stores`** (not landed; the first to apply `java-test-fixtures`, to `bottools-core`). It relies on this
  unit for, and only for, the following; it changes none of it.
  - **The skip.** `bottools-core`'s `.module` and POM carry no fixtures variant, capability or dependency after #69 adds
    `` `java-test-fixtures` `` to its `plugins {}` block in either position beside `bottools.published-library` and declares
    the fixtures' dependencies (`testFixturesApi(platform(…junit-bom…))`, `junit-jupiter-api`, `kotlin("test")` and
    `libs.kotlinx.coroutines.test`, which #64 added to the catalog). #69 writes no `withVariantsFromConfiguration`.
  - **The check and its hook.** `:bottools-core:verifyNoPublishedTestFixtures` runs in `:bottools-core:check` and before
    `publishToMavenLocal` with no wiring from #69.
  - **The nine exemptions and the dispatcher exemption.** The suite (`fun name() = runTest { … }`, a dozen tests per class,
    literal test data, real-thread tests that name `Dispatchers.Default` or `Dispatchers.IO`) is not reported by
    `FunctionNaming`, `TooManyFunctions`, `MagicNumber`, `UnsafeCallOnNullableType`,
    `ThrowingExceptionsWithoutMessageOrCause`, `TooGenericExceptionCaught`, `InstanceOfCheckForException`, `ForEachOnRange`,
    `SpreadOperator` or `InjectDispatcher`.
  - **`detektTestFixtures` on `check`,** type-resolved, through the by-name wiring, with no change from #69.
  - **The guards still hold its fixtures.** The suite uses no `mapCatching` or `recoverCatching`, imports no `java.time.Instant`,
    `Clock` or `Duration` (it uses `kotlin.time`), and wraps every suspend call with `suspendCatching` or a `try` that
    rethrows `CancellationException` first, since `bottools-core/src/testFixtures/…` is inside the import guard's `includes`
    and inside `detektTestFixtures`.
  - **A rule outside the ten** that the suite trips is #69's to fix in the suite, or to suppress on the declaration with a
    one-line reason; a new exemption would be a change to the file with a proof of its own.
  - #69 provides nothing to this unit, and this unit lands first ([architecture §14](../architecture.md#14-risks-at-the-systems-level)).
- **#8, the HTTP call surface** (a later issue). It applies `java-test-fixtures` to `bottools-http` for `FakeApiClient` and
  needs no further build change: the skip, the check and the nine exemptions are path- and plugin-based, not per module, and
  `ForbiddenImport` reads `bottools-core` only.
- **#17, Phase 18.** Publishing the fixtures means un-skipping the three variants and relaxing the check, in one place each:
  - **What it changes:** the `test fixtures` region of `bottools.published-library` (removed, or conditioned on a property of
    the publishing module); `VerifyNoPublishedTestFixtures`, which would stop failing on the variants of a module that
    publishes them; `-Xexplicit-api=strict` on the fixtures compilation; Dokka's `suppress` on the `testFixtures` source set; the
    review of the nine exemptions and the dispatcher exemption, since a published suite is library code.
  - **What it meets:** `TestFixturesSkipIntegrationTest`, `VerifyNoPublishedTestFixturesIntegrationTest` and the e2e case of
    `PublishToMavenLocalEndToEndTest` assert the opposite of what it wants, so they change with it; `verifyReleasableMetadata` and
    `verifyJavaFloor` read library variants and so read the fixtures' two automatically; the gating pins of the ten
    `testFixtures` entries and `BuildLogicPluginsGatingTest`'s skip case change; CONTRIBUTING.md's coding rule and the
    CHANGELOG entry are superseded; the fixtures' sources variant is a documentation variant, so `verifyReleasableMetadata`
    does not read it.
- **Units 3 to 5 and 7 to 9** (`ids-and-names`, `text-codecs`, `logging-events`, `typed-settings`,
  `storage-subscriptions-and-erasure`, `configuration`) neither provide nor expect anything from this unit. A later unit
  that adds to `bottools-core`'s test fixtures, #71's completed suite among them, is held by the same conventions as #69's,
  with no change to the build.
- **The dump.** This unit changes no ABI dump.

---

## 12. Sequencing and follow-ups

- **Order.** s1, then s2 (the convention needs the registration function), s3 (the factory), s4 (the proofs need all three), s5
  runs the convention's tests; then s6 and s7 together (the file, the copy and the pins change in one commit, and the detekt
  proofs need the factory), then s8; s9 runs last. s6 may be built before s1 to s4 and landed after change 1 in the commit
  order above. All of it lands before any module applies the plugin.
- **Follow-ups, each owned:**
  - applying `java-test-fixtures` to `bottools-core`, with the suite: #69;
  - applying it to `bottools-http`, with `FakeApiClient`: #8;
  - publishing the fixtures, the un-skip and the relaxed check: #17 ([§11](#11-interfaces-with-sibling-units));
  - an exemption for any of the six inactive rules, when it becomes active: the change that activates it.

  What the change leaves behind is recorded in the folder's `consequences.md` when the work lands.

---

## 13. Considerations

None.
