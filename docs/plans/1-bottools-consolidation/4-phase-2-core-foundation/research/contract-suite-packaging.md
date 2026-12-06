# Packaging one port contract suite so that it runs against the in-memory store now and against SQLite later, without being published

Evidence as of 2026-12-06. Sources are read at the tags named in each finding; the default branches of other repositories
are read on that date. "Observed" means: run in a copy of this repository's build (the convention plugins, the version
catalog, the umbrella and the five feature modules), outside the repository, on Gradle 9.7.1 with the Kotlin Gradle plugin
2.5.0-RC, Dokka 2.3.0, vanniktech maven-publish 0.37.0, binary-compatibility-validator 0.18.2 and detekt 2.0.0-alpha.6, with
the configuration cache on, `--offline`. The copy gained one `java-test-fixtures` module, a sample port with an in-memory
implementation, an abstract contract class, a JUnit 5 test interface, and subclasses in the `component` and `integration`
test sets of two modules. Nothing in this repository was changed.

## 1. Question

How does `bottools-core` hold one port contract suite so that this unit runs it against `InMemoryStorage` in the component
test set and `bottools-data-sqlite` later runs the same suite against `SqliteStorage` in its integration set, with nothing
of it in any published artifact, the module metadata, the umbrella's jars or the API reference; with the build's gates
(explicit API mode, Dokka with `reportUndocumented` and `failOnWarning`, the binary-compatibility validator, detekt's
type-resolving tasks, `verifyReleasableMetadata`, `verifyJavaFloor`, `verifyNoLoggingBackend`, the umbrella's two jar checks)
either applying to the suite as they should or skipping it by design; with `kotlinx-coroutines-test` 1.11.0's `runTest`
driving suspend ports on JUnit 5 and kotlin-test; with `internal` visibility across the `main`, `testFixtures` and `test`
compilations; and with Gradle 9.7.1's configuration cache.

## 2. Bottom line

- **Use `java-test-fixtures` in `bottools-core`, and keep its variants out of the `java` component in
  `bottools.published-library`. Skip three variants, not the two Gradle documents.** vanniktech 0.37.0 adds a third,
  `testFixturesSourcesElements`, whenever `java-test-fixtures` is present and the sources jar is on. Observed: without any
  skip the `.module` file carries `testFixturesApiElements`, `testFixturesRuntimeElements` and `testFixturesSourcesElements`
  (with `-test-fixtures` and `-test-fixtures-sources` jars) and the POM lists `junit-jupiter-api`, `kotlin-test` and
  `kotlinx-coroutines-test` as `optional` compile dependencies; with the two documented skips only the sources variant
  remains; with three skips the `.module` file holds `apiElements`, `runtimeElements` and `sourcesElements`, and the POM
  holds no test dependency. The skip works from the convention plugin whichever order the module applies the plugins.
- **No existing check notices a leak.** With the variants published, `verifyJavaFloor` reported "4 library variants" instead
  of 2 and passed; `verifyReleasableMetadata`, `verifyNoLoggingBackend`, the umbrella's two jar checks and the Dokka aggregate
  passed too. A small new check (no variant or capability named `*-test-fixtures` in any generated module file) is what makes
  "nothing of the fixtures is published" a gate instead of a habit.
- **The Kotlin plugin does the visibility wiring by itself.** On `java-test-fixtures` it associates `testFixtures` with `main`
  and `test` with `testFixtures`, so the suite reads `main`'s `internal` declarations and the module's own tests read the
  suite's `internal` ones (observed, including `internal` members). Explicit API mode does not apply to `testFixtures`
  (source: the plugin applies it to main compilations only; observed). A sibling module that declares
  `testImplementation(testFixtures(project(":bottools-core")))` sees only the suite's public API, and the suite's calls into
  core's `internal` members still run there (observed in `bottools-data-sqlite`'s test run).
- **The gates split cleanly.** Dokka suppresses every compilation that is not `main` (so no `reportUndocumented` failure, no
  page, nothing in the umbrella aggregate or javadoc jar); the validator dumps only `main` (the dump had no suite class);
  detekt registers `detektTestFixtures` by itself and the build's by-name wiring puts it on `check`, but detekt's default
  `excludes` for test code name `**/test/**`, not `**/testFixtures/**`, so backtick test names (`FunctionNaming`),
  `TooManyFunctions` and `MagicNumber` fail in the suite until `config/detekt/detekt.yml` adds the fixtures path (observed).
- **Form: one abstract class per port, in a non-set package.** A subclass in `com.spartanlabs.testing.component.bottools…`
  runs under `componentTest` only, and one in `…integration.bottools…` under `integrationTest` only, with the inherited
  tests reported under the subclass (observed, 15 and 14 tests). The abstract suites sit in
  `com.spartanlabs.testing.support.bottools.storage`, the `support` segment this repository's `build-logic` tests already use
  for shared code; no test-set task selects it. JUnit interfaces with default methods also work on Kotlin 2.5 (observed) and
  are the fallback where one class must run several port suites. `@TestFactory` and parameterized tests over
  implementations are rejected: they need every implementation on one classpath, which the SQLite module breaks.
- **`runTest` works as an expression body.** On the JVM `TestResult` is `Unit`, so `fun x() = runTest { … }` is a void JUnit
  method. Its virtual time covers only the test scheduler; calls that hop to `Dispatchers.IO` run in real time under the
  60-second default timeout.

## 3. Findings

### F1. The Kotlin plugin wires the three compilations (established consensus: source at the tag, plus observed)

`ConfigureJavaTestFixturesSideEffect` runs when `java-test-fixtures` is applied. It takes the `testFixtures` Java source set,
creates a Kotlin compilation of that name on the JVM target and calls `testFixturesCompilation.associateWith(mainCompilation)`
and `testCompilation.associateWith(testFixturesCompilation)`. Association is what gives `internal` access: the
associated compilation compiles with the main's friend paths. The log line it writes says so: "`internal` declarations
access". Applies to Kotlin Gradle plugin 2.5.0-RC.
Source: `ConfigureJavaTestFixturesSideEffect` in
[KotlinJvmTargetTestFixturesSideEffect.kt at v2.5.0-RC](https://github.com/JetBrains/kotlin/blob/v2.5.0-RC/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/jvm/KotlinJvmTargetTestFixturesSideEffect.kt).
Observed: a top-level `internal fun` and an `internal` member of a `main` class were called from the fixtures; an `internal` member
of the abstract suite was called from the module's own subclass; Gradle's own documentation states that fixtures "can see the main
source set classes" and "test sources can see the test fixtures classes" ([Gradle 9.7.1, Testing in Java & JVM projects](https://docs.gradle.org/9.7.1/userguide/java_testing.html)).
The same plugin source shows that a compilation named `testFixtures` is created on the target, so any
`kotlin.target.compilations.configureEach { … }` (the build's detekt wiring) sees it.

A fixtures compilation of another Gradle project does not see `main`'s `internal` declarations to its consumers: the consumer's
`test` is associated with its own `main` only. What the consumer calls is the suite's public API.

### F2. Explicit API mode does not reach `testFixtures` (established consensus: source at the tag, plus observed)

The task configuration returns the project's explicit API mode only for the main compilation (and the metadata and Android
main cases) and `ExplicitApiMode.Disabled` otherwise, under the comment "Plugin explicitly does not configure 'explicitApi' mode
for test sources compilation, as test sources are not published". Observed: an abstract public class with no `public`
modifier and no KDoc compiled in `testFixtures` under `explicitApi()`. Applies to 2.5.0-RC.
Source: `explicitApiMode` in
[AbstractKotlinCompileConfig.kt at v2.5.0-RC](https://github.com/JetBrains/kotlin/blob/v2.5.0-RC/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/tasks/configuration/AbstractKotlinCompileConfig.kt).
If the fixtures were ever published, nothing would enforce explicit API on them; WebTools adds `-Xexplicit-api=strict` to its
published fixtures compilation for that reason (see "How comparable projects do it").

### F3. vanniktech 0.37.0 adds a third fixtures variant; the documented skip covers two (established consensus: source at the tag, plus observed)

`setupTestFixtures` in the plugin's `Platform.kt` runs under `project.plugins.withId("java-test-fixtures")`. When the sources
jar is configured (`SourcesJar.Sources`, as this build does) it calls `addTestFixturesSourcesJar`, which creates the
documentation variant `testFixturesSourcesElements` with the capability `<module>-test-fixtures` and adds it to the `java`
component. It also suppresses the POM-metadata warnings for the three variants and, in `fixTestFixturesMetadata`, sets
`project.group` and `project.version` from the publishing extension in `afterEvaluate` (equal to this build's own values).
Its KDoc: "Gradle currently doesn't publish a sources jar for test fixtures and the APIs to add one are internal."
Applies to 0.37.0.
Source: [Platform.kt](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/Platform.kt)
(`setupTestFixtures`, called from `KotlinJvm.configure`) and
[TestFixtures.kt](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/workaround/TestFixtures.kt)
(`addTestFixturesSourcesJar`, `fixTestFixturesMetadata`), tag 0.37.0.

Gradle's documented skip, which spring-framework and Dokka's own build use, is two lines:
`javaComponent.withVariantsFromConfiguration(configurations["testFixturesApiElements"]) { skip() }` and the same for
`testFixturesRuntimeElements` ([Gradle 9.7.1](https://docs.gradle.org/9.7.1/userguide/java_testing.html)). Observed on this
build: with those two only, `module.json` still lists `testFixturesSourcesElements` with
`bottools-core-1.0.0-SNAPSHOT-test-fixtures-sources.jar`. A third `withVariantsFromConfiguration(…"testFixturesSourcesElements") { skip() }`
removes it. `publishToMavenLocal` into a scratch repository then wrote `.jar`, `-sources.jar`, `-javadoc.jar`, `.module` and
`.pom` only.

**Ordering rule.** `DefaultAdhocSoftwareComponent.computeVariants` throws if a `withVariantsFromConfiguration` action names a
configuration that no earlier `addVariantsFromConfiguration` action added: "For a given configuration,
'addVariantsFromConfiguration' must be called before 'withVariantsFromConfiguration'." The skip must therefore be registered
after the Java plugin's two fixtures variants and vanniktech's sources variant exist. A `plugins.withId("java-test-fixtures")`
callback registered in `bottools.published-library` after `mavenPublishing { configure(KotlinJvm(…)) }` runs after
vanniktech's own callback on the same plugin id, so it is correct whether a module applies `java-test-fixtures` before or
after the convention plugin (observed in both orders). Source:
[DefaultAdhocSoftwareComponent.java at v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/publish/src/main/java/org/gradle/api/publish/internal/component/DefaultAdhocSoftwareComponent.java).
Use `configurations.findByName`, since the sources variant exists only when the sources jar is on.

### F4. Without the skip, the fixtures reach the module file and the POM, and no gate fails (observed)

Control run, same build, no skip: `module.json` variants `testFixturesApiElements` (java-api), `testFixturesRuntimeElements`
(java-runtime) and `testFixturesSourcesElements`, each with capability `bottools-core-test-fixtures`; the POM gains
`junit-jupiter-api`, `kotlin-test` and `kotlinx-coroutines-test` as `<scope>compile</scope><optional>true</optional>`. In that
state `verifyJavaFloor` wrote "4 library variants in 1 metadata file(s)" and passed, and `verifyReleasableMetadata` wrote
"verified 4 library variant(s)" and passed; with the skip both say 2. `verifyNoLoggingBackend` reads `runtimeClasspath`, which
the fixtures' dependencies never join, so it is unaffected either way. The umbrella's `verifyUmbrellaSourcesJar` and
`verifyUmbrellaJavadocJar` read each module's `src/main/kotlin` files and the umbrella's re-exported `sourcesElements`
(`bottools/build.gradle.kts`, the `reexportedModuleSources` configuration); the fixtures' sources are a different variant
(`testFixturesSourcesElements`) and a different directory, so both passed with the fixtures present and the umbrella's sources
jar held only `main` files (observed).

### F5. Dokka suppresses non-main compilations by default (established consensus: source at the tag, plus observed)

Dokka's Kotlin adapter creates a source set per Kotlin compilation and sets `suppress` from whether the compilation is
published; `isPublished()` is `name == MAIN_COMPILATION_NAME` for a JVM compilation. The adapter's KDoc: "Typically, 'main'
compilations are publishable and 'test' compilations should be suppressed." So the `testFixtures` source set exists, the
convention's `dokkaSourceSets.configureEach { reportUndocumented.set(true) … }` reaches it, and it is suppressed, so nothing
is analysed. Observed: `dokkaGeneratePublicationHtml` passed under `failOnWarning` with an undocumented public suite class,
the output held no page for it, the aggregate (`dokkaGeneratePublicationHtml` at the root) and the umbrella's javadoc jar held
nothing of it. WebTools has to un-suppress its fixtures' source set because it publishes them. Applies to Dokka 2.3.0.
Source: [KotlinAdapter.kt at v2.3.0](https://github.com/Kotlin/dokka/blob/v2.3.0/dokka-runners/dokka-gradle-plugin/src/main/kotlin/adapters/KotlinAdapter.kt)
(`isPublished`, the `suppress.convention(…)` line).

### F6. The validator dumps `main` only (established consensus: source at the tag, plus observed)

For the Kotlin JVM plugin the validator builds the dump from `sourceSets.filter { it.name == "main" || it.name in
extension.additionalSourceSets }`; `additionalSourceSets` is empty unless set. Observed: the dump of the module holding the
suite listed the ports and `InMemory…` classes and no suite class. Applies to 0.18.2.
Source: `configureApiTasks` in
[BinaryCompatibilityValidatorPlugin.kt at 0.18.2](https://github.com/Kotlin/binary-compatibility-validator/blob/0.18.2/src/main/kotlin/BinaryCompatibilityValidatorPlugin.kt).
The dump of a port interface shows mangled names for `suspend … : Result<T>` methods (`get-gIAlu-s`, `put-0E7RQCE` for the sample);
that is the sample's `Result` return, not a fixtures effect.

### F7. detekt gets a `detektTestFixtures` task and `check` depends on it; its default config does not treat fixtures as test code (observed, default config read at the tag)

The by-name wiring in `bottools.kotlin-library` (`kotlin.target.compilations.configureEach { … tasks.named("check") {
dependsOn("detekt" + name…) } }`) needs no change: the compilation is created when `java-test-fixtures` is applied and the
task `detektTestFixtures` appeared in the `check` graph and ran type-resolved (the earlier finding
[`detekt-on-the-toolchain.md`](../../3-phase-1-build-skeleton/research/detekt-on-the-toolchain.md) claims 22 and 27 cover why a task exists per Kotlin compilation and how
it takes the compile task's language and API version). A module with no fixtures sources gets the same `NO-SOURCE` skip as an
empty `main`.

detekt 2.0.0-alpha.6's default configuration lists, for 15 rules, `excludes: ['**/test/**', '**/androidTest/**',
'**/commonTest/**', '**/jvmTest/**', …]`. `**/testFixtures/**` is not in it. Observed failures in the suite, all fixed by
adding the path: `FunctionNaming` (backtick test names), `TooManyFunctions` (a suite class with more than 11 test methods; a
per-port contract exceeds that quickly), `MagicNumber`, and `FunctionOnlyReturningConstant` (a sample artefact). A list in
`config/detekt/detekt.yml` replaces the default list, so the full list is restated with `'**/testFixtures/**'` added. The
rules to restate are the ones a contract suite hits: `FunctionNaming`, `TooManyFunctions`, `MagicNumber`,
`StringLiteralDuplication`, `LateinitUsage`, `UnsafeCallOnNullableType`, `ThrowingExceptionsWithoutMessageOrCause` and
`TooGenericExceptionCaught`; the first three were observed.
Source: [default-detekt-config.yml at v2.0.0-alpha.6](https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-core/src/main/resources/default-detekt-config.yml).
`SuspendFunSwallowedCancellation` stays active on the fixtures (the config key is global); a suite that wraps a suspend call in
`runCatching` would be flagged like any other code. This was not seeded in the scratch build.

### F8. How the test-set tasks pick up the suite (observed)

`BotToolsBuild.registerTestSetTasks` hands each task `sourceSets["test"].output.classesDirs` and
`sourceSets["test"].runtimeClasspath` and the filter `com.spartanlabs.testing.<set>.bottools.*`. Gradle's `java-test-fixtures`
adds the fixtures to `testImplementation`, so the runtime classpath carries the suite although the convention plugin captured the
file collection before the module applied the plugin. The suite's classes are not in `classesDirs`, so it is never a test
class of its own. A concrete subclass in `…component.bottools.storage` ran under `componentTest` (15 tests: 14 inherited and 1
of its own); a subclass in `…integration.bottools.storage` ran under `integrationTest` only (14 tests); the aggregate `test`
ran both; a subclass of a test interface in `component` reported its `@Test` and its `@TestFactory`'s dynamic tests under
`componentTest`. In another module (`bottools-data-sqlite`) the subclass ran under that module's `integrationTest` with the
suite from `testFixtures(project(":bottools-core"))` (14 tests, 0 failures). JUnit confirms the mechanism: "a @Test method from
a superclass will always be applied in a subclass unless the subclass explicitly overrides the method" and a `@TempDir` field of a
superclass "will always be applied in a subclass" ([JUnit 5.11.4 user guide](https://junit.org/junit5/docs/5.11.4/user-guide/index.html)).

### F9. The suite's form (common practice plus observed)

| Form | Fits | Does not fit |
|---|---|---|
| Abstract class per port with an abstract `newStore()` and `@BeforeEach`/`@AfterEach`/`@TempDir` in the class | One store per test, fields for the store, temp files owned by the subclass | A concrete class that must also extend something else |
| JUnit test interface with default methods | Observed on Kotlin 2.5: `@Test` and `@TestFactory` on interface default methods ran under the subclass. One class can implement several port suites (one SQLite store behind all six ports) | No fields: per-test state needs an abstract accessor; `@BeforeAll` needs `@TestInstance(PER_CLASS)` (JUnit documents this) |
| `@TestFactory` over a list of implementations | One class, many implementations | Needs every implementation on one classpath; core cannot see SQLite, so the SQLite run would need a second factory and the suite would not be the same code |
| `@ParameterizedTest` over implementations | Same | Same reason; also loses per-implementation lifecycle (temp directories, connection close) |

JUnit documents the interface form: "JUnit Jupiter allows @Test, @RepeatedTest, @ParameterizedTest, @TestFactory, @TestTemplate,
@BeforeEach, and @AfterEach to be declared on interface default methods." Kotlin 2.5's default `-jvm-default=enable` compiles
interface bodies to JVM default methods ([Kotlin docs, Calling Kotlin from Java](https://kotlinlang.org/docs/java-to-kotlin-interop.html)),
which is why the interface form needed no compiler flag.

The cross-store erasure contract (`UserDataEraser` over every store) needs all stores behind one backing storage, so it is one
abstract class over a storage facade (`newStorage()`), not six per-port classes. The per-port classes can take their store
from the same facade.

### F10. `runTest` in JUnit 5 classes (established consensus: source at the tag, plus observed)

`kotlinx-coroutines-test` 1.11.0 declares `public actual typealias TestResult = Unit` on the JVM, so `fun name() = runTest { … }`
returns `Unit`, which satisfies JUnit's rule that test methods "must not be abstract and must not return a value". Observed in
abstract classes, interfaces and `DynamicTest` lambdas (a nested `runTest` per executable, not around the factory). Its
documentation: "There's a built-in timeout of 60 seconds for the test body", and "`Dispatchers.Default` doesn't know about
`TestCoroutineScheduler`" (the example it gives is a `delay` inside `withContext(Dispatchers.Default)` that takes real time).
Consequences for a suite that runs on a store backed by `Dispatchers.IO.limitedParallelism(1)`: the test body is on the test
scheduler, the store's calls complete in real time, `runTest` waits for them, and any `delay` inside the store (a busy-retry
backoff) is real; a contract that depends on time passing must inject the clock the store reads, not rely on `advanceTimeBy`.
Source: [TestBuilders.kt](https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-test/common/src/TestBuilders.kt)
and [TestBuildersJvm.kt](https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-test/jvm/src/TestBuildersJvm.kt) at 1.11.0.

### F11. Dependencies of the fixtures and their versions (observed)

Declared in the scratch module: `testFixturesApi(platform("org.junit:junit-bom:5.11.4"))`,
`testFixturesApi("org.junit.jupiter:junit-jupiter-api")`, `testFixturesApi(kotlin("test"))` and
`testFixturesApi(libs.kotlinx.coroutines.test)` with `kotlinx-coroutines-test = { module = "…:kotlinx-coroutines-test",
version.ref = "kotlinx-coroutines" }` (the same `1.11.0` as `kotlinx-coroutines-core`). Resolved on `testFixturesCompileClasspath`:
`junit-jupiter-api` 5.11.4 (from the BOM; `junit-platform-commons` 1.11.4, `opentest4j` 1.3.0), `kotlin-test` 2.5.0-RC (the
plugin's version), `kotlinx-coroutines-test` 1.11.0 with `kotlinx-coroutines-core` 1.11.0 and `kotlin-stdlib` 2.5.0-RC, and `main`'s own
`api` dependencies (JDA 6.7.0), because Gradle makes the fixtures depend on the project. On the module's `testRuntimeClasspath`
`kotlin-test` is replaced by `kotlin-test-junit5` 2.5.0-RC through the capability the convention plugin's
`testImplementation(kotlin("test-junit5"))` already requests (no conflict). `junit-platform-launcher` and logback stay
`testRuntimeOnly` in the convention plugin: the fixtures need neither. Fixtures annotate with JUnit's `@Test`, not
`kotlin.test.Test`, because the fixtures' compile classpath holds the generic `kotlin-test` jar, not the JUnit 5 adapter that
defines the typealias. MockK is not needed by a suite that calls ports and asserts `Result`s; the first unit that needs it declares it.

### F12. The configuration cache is unaffected (observed)

Every run in the scratch build, including `check` at the root with the fixtures module, the umbrella and the aggregate, stored or
reused its configuration-cache entry with no problem reported. The skip callback reads `components` and `configurations` at
configuration time only.

## 4. How comparable projects do it

- **spring-framework** (default branch, read 2026-12-06): `gradle/spring-module.gradle` applies the two-line skip under the
  comment "Disable publication of test fixture artifacts." and consumes the fixtures between modules with
  `testFixtures(project(…))`
  ([file](https://github.com/spring-projects/spring-framework/blob/main/gradle/spring-module.gradle)).
- **Dokka** (default branch, read 2026-12-06): its build-logic declares `fun Project.skipTestFixturesPublications()` with
  "Disable publishing of test fixtures (which causes warnings when publishing)", the same two lines
  ([gradle.kt](https://github.com/Kotlin/dokka/blob/master/build-logic/src/main/kotlin/dokkabuild/utils/gradle.kt)).
- **WebTools `webtools-http`** (SpartanLaboratories/WebTools, `main`, read 2026-12-06) publishes its fixtures on purpose, as a
  hand-built `testFixtures` compilation of a Kotlin Multiplatform module, associated with `main`, with `test` associated to it,
  two hand-declared variants with the capability `<module>-test-fixtures`, `-Xexplicit-api=strict` added to the fixtures
  compile task ("explicitApi() does not reach this compilation"), and `dokkaSourceSets.named("jvmTestFixtures") {
  suppress.set(false) }`. Its build comment: "Written here, not in the convention plugin: only this module has fixtures in 1.0.0;
  extract it when a second module publishes fixtures." `webtools-feeds` consumes it with
  `"jvmTestImplementation"(testFixtures(project(":webtools-http")))`
  ([webtools-http/build.gradle.kts](https://github.com/SpartanLaboratories/WebTools/blob/main/webtools-http/build.gradle.kts)).
  That is the later switch for this repository's published fixtures; it is the opposite of what this unit needs.
- **MyGameTools** (SpartanLabsGaming, `main`, read 2026-12-06): no `src/testFixtures` in the tree. Its plan for
  `gametools-core` (docs/plans/67-intent-source/plan.md) puts `TestAlive` in `src/testFixtures/kotlin/com/spartanlabs/gaming/testing/support/`,
  applies `id("java-test-fixtures")` in the module and consumes it with `testImplementation(testFixtures(project(":gametools-core")))`,
  and states "Test fixtures are **not** part of any module's published Maven artifact." In this build's control run the fixtures
  were published by default as variants and POM entries; a build that relies on that sentence needs the skip. The `testing.support`
  package matches the `support` segment of this repository's `build-logic` tests.
- **The earlier finding on WebTools consumption**
  ([`webtools-consumption.md`](../../research/webtools-consumption.md) WTC-30) recorded that vanniktech 0.37.0 "configures fixtures
  publication and carries a workaround for the missing fixtures sources jar". Its Gap G12, that no Kotlin page was read on
  `internal` visibility between `main` and fixtures, is closed by F1.

## 5. Pitfalls & regrets

- **Publishing the fixtures by omission.** `java-test-fixtures` publishes by default (F4), and vanniktech adds a third variant that
  Gradle's own documentation does not mention (F3). No gate catches it today.
- **Skip order.** `withVariantsFromConfiguration` before the variant exists fails at metadata generation (F3). Registering the
  skip in a `withId("java-test-fixtures")` callback after vanniktech's `configure(...)` removes the dependence on script order.
- **detekt's test excludes stop at `**/test/**`** (F7). A suite with 12 tests per port trips `TooManyFunctions` the first time.
- **`internal` does not cross Gradle projects.** The suite may call core's `internal` members; the SQLite module's tests may not.
  Anything the SQLite run needs from core (a clock, a test id factory) is public API of the suite or of core.
- **Explicit API does not guard the fixtures** (F2). It is harmless while they are unpublished and has to be re-applied
  (`-Xexplicit-api=strict`) when they are published.
- **`runTest` hides real time.** A contract written against virtual time passes on the in-memory store and can hang or flake on the
  SQLite store, whose single writer runs on a real dispatcher (F10). Inject the clock; keep `delay` out of the contract.
- **A gated port implemented in the fixtures** (a fake store) needs its own `@OptIn` of the inheritance marker: the fixtures
  compilation does not inherit a language-level opt-in that main sets (WebTools' build comment: "The fixtures compilation has NO
  languageSettings.optIn: each fixture that implements a gated port carries its own @OptIn"). A suite that only calls ports needs
  none.
- **Dokka source links.** The convention's `sourceLink` points at `src/$name/kotlin`; for the suppressed `testFixtures` set it is
  never used. Un-suppressing it later also needs KDoc on everything (F5).

## 6. Recommendation for this repository

Use `java-test-fixtures` in `bottools-core`. Reject a separate unpublished module: it loses `internal` access to core, is a
second module in `settings.gradle.kts`, `BotToolsBuild` and the root, and carries the whole `bottools.kotlin-library`
convention (explicit API on a suite, an ABI dump of it, detekt) for no gain.

**Build changes.**

1. `bottools-core/build.gradle.kts`: add `` `java-test-fixtures` `` to `plugins`, and
   `testFixturesApi(platform("org.junit:junit-bom:${BotToolsBuild.JUNIT_BOM_VERSION}"))`,
   `testFixturesApi("org.junit.jupiter:junit-jupiter-api")`, `testFixturesApi(kotlin("test"))`,
   `testFixturesApi(libs.kotlinx.coroutines.test)`. Add `kotlinx-coroutines-test` to `gradle/libs.versions.toml` on
   `version.ref = "kotlinx-coroutines"`. This is the exact form that was run. Moving the first three lines into the convention
   plugin under `plugins.withId("java-test-fixtures")` is mechanical and was not run.
2. `bottools.published-library.gradle.kts`, after the `mavenPublishing { … }` block (the form that was run):

   ```kotlin
   plugins.withId("java-test-fixtures") {
       val javaComponent = components["java"] as AdhocComponentWithVariants
       listOf("testFixturesApiElements", "testFixturesRuntimeElements", "testFixturesSourcesElements").forEach { variant ->
           configurations.findByName(variant)?.let { javaComponent.withVariantsFromConfiguration(it) { skip() } }
       }
   }
   ```

   with `import org.gradle.api.component.AdhocComponentWithVariants`. It lives in the shared convention because every module
   with fixtures (`bottools-core` now, `bottools-http` in a later unit) is unpublished by construction, and publishing them later
   is one edit in one place (or a per-module opt-out).
3. A guard for the skip, in the style of the existing checks: extend the module-metadata scan (`ReleasableMetadataScan`, the one
   `verifyJavaFloor` and `verifyReleasableMetadata` already feed on `GenerateModuleMetadata` outputs) or add a fourth task that
   fails when any generated `.module` file holds a variant whose name starts with `testFixtures` or whose capability ends with
   `-test-fixtures`. Seed it with the control state of F4 in a TestKit test, as the other gates are.
4. `config/detekt/detekt.yml`: restate the default `excludes` of `FunctionNaming`, `TooManyFunctions` and `MagicNumber` (and the
   other rules F7 lists, as the suite needs them) with `'**/testFixtures/**'` added. No change to the by-name `check` wiring,
   Dokka, the validator, `verifyReleasableMetadata`, `verifyJavaFloor`, `verifyNoLoggingBackend`, the umbrella's checks or
   `BotToolsBuild.registerTestSetTasks`.

**The suite.**

- Package: `com.spartanlabs.testing.support.bottools.storage`, mirroring `com.spartanlabs.bottools.storage`, in
  `bottools-core/src/testFixtures/kotlin/…`. Classes: `AccountLinkStoreContract`, `SubscriptionStoreContract`,
  `GuildSettingStoreContract`, `JobStateStoreContract`, `PluginKvStoreContract`, and one `UserDataEraserContract` over a storage
  facade. Each is `abstract`, with a protected abstract factory (`newStorage()`), `@Test` methods that are
  `fun name() = runTest { … }`, and no state shared across tests.
- Run here: `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryStorageContractTest.kt`
  (one subclass per contract, or one per port). Later: `bottools-data-sqlite` adds
  `testImplementation(testFixtures(project(":bottools-core")))` and subclasses in
  `com.spartanlabs.testing.integration.bottools.storage` with `@TempDir`.
- Use interfaces with default methods only if one class must run several port suites over one store; a contract that needs
  per-test state stays an abstract class.
- Keep the clock injected and time-free tests; no `delay` in the contract.

**Gate treatment, as built.** Explicit API: not applied, by design. Dokka and the umbrella's aggregate and javadoc jar: the
set is suppressed, by design. Validator: dumps `main` only. detekt: runs `detektTestFixtures` on `check`, with the exclusions
above. `verifyReleasableMetadata`, `verifyJavaFloor`, `verifyNoLoggingBackend`, `verifyUmbrellaSourcesJar`,
`verifyUmbrellaJavadocJar`: unchanged and passing, with the new guard added so they are not the only line of defence.

## 7. Load-bearing claims

1. **Gradle documents skipping the fixtures' variants and that fixtures see `main` and tests see fixtures.** Quote: "If you
   publish your library and use test fixtures, but do not want to publish the fixtures, you can deactivate publishing of the
   test fixtures variants as shown below." and "they can see the main source set classes" / "test sources can see the test
   fixtures classes". Source: <https://docs.gradle.org/9.7.1/userguide/java_testing.html>. Gradle 9.7.1.
2. **`withVariantsFromConfiguration` needs the variant added first.** Quote: "For a given configuration,
   'addVariantsFromConfiguration' must be called before 'withVariantsFromConfiguration'." Source:
   <https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/publish/src/main/java/org/gradle/api/publish/internal/component/DefaultAdhocSoftwareComponent.java>,
   `computeVariants`. Gradle 9.7.1.
3. **The Kotlin plugin associates `testFixtures` with `main` and `test` with `testFixtures`.** Quote:
   "`testFixturesCompilation.associateWith(mainCompilation)`" and "`testCompilation.associateWith(testFixturesCompilation)`".
   Source: <https://github.com/JetBrains/kotlin/blob/v2.5.0-RC/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/jvm/KotlinJvmTargetTestFixturesSideEffect.kt>.
   Kotlin Gradle plugin 2.5.0-RC.
4. **Explicit API mode is applied to main compilations only.** Quote: "// Plugin explicitly does not configure 'explicitApi'
   mode for test sources" / "// compilation, as test sources are not published" and "if (isMain || isCommonCompilation ||
   compilation.isMainAndroidCompilation()) {". Source:
   <https://github.com/JetBrains/kotlin/blob/v2.5.0-RC/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/tasks/configuration/AbstractKotlinCompileConfig.kt>.
   Kotlin Gradle plugin 2.5.0-RC.
5. **vanniktech 0.37.0 adds a fixtures sources variant to the `java` component whenever `java-test-fixtures` is present.**
   Quote: "`project.plugins.withId(\"java-test-fixtures\") {`" and "`addTestFixturesSourcesJar(project)`" in `setupTestFixtures`;
   "Gradle currently doesn't publish a sources jar for test fixtures and the APIs to add one are internal." Sources:
   <https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/Platform.kt>
   and <https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/workaround/TestFixtures.kt>.
   vanniktech 0.37.0.
6. **Dokka 2.3.0 suppresses source sets of non-main compilations by default.** Quote: "Typically, 'main' compilations are
   publishable and 'test' compilations should be suppressed." and "`providers.provider { name == MAIN_COMPILATION_NAME }`".
   Source: <https://github.com/Kotlin/dokka/blob/v2.3.0/dokka-runners/dokka-gradle-plugin/src/main/kotlin/adapters/KotlinAdapter.kt>.
   Dokka 2.3.0.
7. **The validator dumps `main` and `additionalSourceSets` only.** Quote: "`.filter { it.name == SourceSet.MAIN_SOURCE_SET_NAME ||
   it.name in extension.additionalSourceSets }`". Source:
   <https://github.com/Kotlin/binary-compatibility-validator/blob/0.18.2/src/main/kotlin/BinaryCompatibilityValidatorPlugin.kt>.
   Validator 0.18.2.
8. **detekt's default test-code excludes name `**/test/**`, not `**/testFixtures/**`.** Quote: "FunctionNaming:" with
   "excludes: ['**/test/**', '**/androidTest/**', '**/commonTest/**', '**/jvmTest/**', '**/androidUnitTest/**',
   '**/androidInstrumentedTest/**', '**/jsTest/**', '**/iosTest/**']". Source:
   <https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-core/src/main/resources/default-detekt-config.yml>. detekt 2.0.0-alpha.6.
9. **detekt registers one type-resolving task per Kotlin compilation.** Quote: "`project.extensions.getByType(KotlinJvmExtension::class.java).target.compilations.configureEach { compilation ->`".
   Source: <https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-gradle-plugin/src/main/kotlin/dev/detekt/gradle/plugin/internal/DetektJvmCompilations.kt>
   (quoted in `detekt-on-the-toolchain.md`, claim 22). detekt 2.0.0-alpha.6.
10. **JUnit Jupiter supports interface default methods and inherited test methods.** Quote: "JUnit Jupiter allows @Test,
    @RepeatedTest, @ParameterizedTest, @TestFactory, @TestTemplate, @BeforeEach, and @AfterEach to be declared on interface
    default methods." and "a @Test method from a superclass will always be applied in a subclass unless the subclass explicitly
    overrides the method." and "test methods and lifecycle methods must not be abstract and must not return a value (except
    @TestFactory methods which are required to return a value)". Source:
    <https://junit.org/junit5/docs/5.11.4/user-guide/index.html>. JUnit 5.11.4.
11. **`runTest` returns `Unit` on the JVM and has a 60-second timeout and a test-scheduler-only virtual time.** Quote:
    "`public actual typealias TestResult = Unit`"; "There's a built-in timeout of 60 seconds for the test body."; "`delay(5.seconds) // Dispatchers.Default doesn't know about TestCoroutineScheduler`".
    Sources: <https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-test/jvm/src/TestBuildersJvm.kt> and
    <https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-test/common/src/TestBuilders.kt>. kotlinx-coroutines-test 1.11.0.
12. **Kotlin compiles interface bodies to JVM default methods by default.** Quote: "Default behavior. Generates default
    implementations in interfaces and includes compatibility bridges and DefaultImpls classes." Source:
    <https://kotlinlang.org/docs/java-to-kotlin-interop.html>, "Compatibility modes for default methods", read 2026-12-06.
13. **Other builds skip fixtures' publication the same way.** Quote (spring-framework): "// Disable publication of test fixture
    artifacts." Quote (Dokka): "Disable publishing of test fixtures (which causes warnings when publishing)." Sources:
    <https://github.com/spring-projects/spring-framework/blob/main/gradle/spring-module.gradle> and
    <https://github.com/Kotlin/dokka/blob/master/build-logic/src/main/kotlin/dokkabuild/utils/gradle.kt>, both read 2026-12-06 (default branches).
14. **WebTools publishes its fixtures on purpose and keeps the setup in the module.** Quote: "Written here, not in the convention
    plugin: only this module has fixtures in 1.0.0; extract it when a second module publishes fixtures." and "explicitApi() does
    not reach this compilation". Source:
    <https://github.com/SpartanLaboratories/WebTools/blob/main/webtools-http/build.gradle.kts>, read 2026-12-06.

## 8. Gaps

- **Everything observed ran on a sample port, not on the real ports.** The sample was one `suspend … : Result<T>` interface with an
  in-memory class. The real ports add value-class ids, paged reads and `@SubclassOptInRequired`; nothing there changes the
  packaging, but the real suite was not compiled.
- **The convention-plugin form of the fixtures' dependencies** (F11, recommendation step 1) was not run; the module-script form
  was. The skip callback in `bottools.published-library` was run, in both plugin orders.
- **The new guard (step 3) is a recommendation.** Its exact home (the existing scan or a fourth task) and its TestKit test were
  not written.
- **`SuspendFunSwallowedCancellation` on the fixtures** was not seeded, so "active on `detektTestFixtures`" rests on the config key
  being global and on the task running, not on a flagged violation.
- **The real SQLite store's behaviour under `runTest`** (real-dispatcher completion, busy-retry timing) is from the library's
  documentation, not from a run; the SQLite module does not exist yet.
- **The published form of the fixtures (a later unit's switch) was not exercised**: un-skipping the variants, `-Xexplicit-api=strict`
  on the fixtures compilation and un-suppressing Dokka's source set are taken from WebTools' build, not run here. WebTools is a
  Kotlin Multiplatform build with a hand-built compilation, so only the ideas carry over.
- **MyGameTools has no fixtures in its tree.** Its use of `java-test-fixtures` is from a plan document, so it is evidence of
  intent, not of a working build.
- **Detekt rule list in step 4** beyond the three observed (`FunctionNaming`, `TooManyFunctions`, `MagicNumber`) is read from the
  default config, not observed failing.
