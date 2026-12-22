//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.artifacts.Configuration
import org.gradle.api.artifacts.component.ModuleComponentIdentifier
import org.gradle.api.file.FileCollection
import org.gradle.api.publish.tasks.GenerateModuleMetadata
import org.gradle.api.tasks.TaskProvider
import org.gradle.api.tasks.testing.Test
import org.gradle.kotlin.dsl.register
//endregion

/**
 * One of the organisation's seven test sets, as a test task selects it.
 *
 * Tests of a set live under the package `com.spartanlabs.testing.<id>.bottools` in every module, so
 * the set's task selects them by package.
 *
 * @property id the package segment and task-name stem, for example `gating`; never blank.
 * @property description the set's name in full, for example `Deterministic input-to-output tests`.
 * @throws IllegalArgumentException if [id] is blank.
 */
data class TestSet(val id: String, val description: String) {
    init { require(id.isNotBlank()) { "A test set needs a non-blank id" } }

    /** The set's task name: `gatingTest`, … `uatTest`. */
    val taskName: String get() = "${id}Test"

    /** The test filter that selects the set: `com.spartanlabs.testing.<id>.bottools.*`. */
    val packagePattern: String get() = "${BotToolsBuild.TEST_PACKAGE_ROOT}.$id.bottools.*"

    /** The set's [description] followed by a full stop, used as the task description. */
    val taskDescription: String get() = "$description."
}

/**
 * Constants and helpers shared by every BotTools module build, read by the convention plugins in
 * this build and, where a module needs them, by module build scripts.
 */
object BotToolsBuild {
    //region the build constants
    /** The Maven group every published BotTools module shares. */
    const val GROUP: String = "io.github.spartanlaboratories"

    /** The version every published BotTools module shares. */
    const val VERSION: String = "1.0.0-SNAPSHOT"

    /** The JDK release that compiles and tests every module, whatever JDK starts Gradle. */
    const val JDK_TOOLCHAIN: Int = 21

    /**
     * The Java release every published BotTools artifact targets: the oldest Java its class files
     * run on and the Java API it is compiled against. It is a constant of its own, apart from
     * [JDK_TOOLCHAIN], so the toolchain can move without the floor.
     */
    const val JAVA_FLOOR: Int = 21

    /** The package every test-set package sits under: `com.spartanlabs.testing.<set>`. */
    const val TEST_PACKAGE_ROOT: String = "com.spartanlabs.testing"

    /**
     * The fully qualified name of the opt-in annotation that marks experimental API. A declaration
     * that carries it is left out of the public API dumps.
     */
    const val EXPERIMENTAL_MARKER: String = "com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi"

    /** The name of the umbrella module, which brings in every module of [FEATURE_MODULES]. */
    const val UMBRELLA: String = "bottools"

    /** The version of `logback-classic`, the logging backend of the modules' tests only. */
    const val LOGBACK_VERSION: String = "1.6.7"

    /** The version of the JUnit BOM on every module's test classpath. */
    const val JUNIT_BOM_VERSION: String = "5.11.4"

    /**
     * The task name `dokkaGeneratePublicationHtml`: the Dokka task whose output is each published
     * module's javadoc jar and the API reference of the project site.
     */
    const val DOKKA_PUBLICATION_TASK: String = "dokkaGeneratePublicationHtml"

    /**
     * The task name `verifyJavaFloor`: the check that a module's jars, module metadata and runtime
     * classpath hold to [JAVA_FLOOR].
     */
    const val VERIFY_JAVA_FLOOR_TASK: String = "verifyJavaFloor"

    /**
     * The task name `verifyNoLoggingBackend`: the check that no logging backend is on a published
     * module's runtime classpath.
     */
    const val VERIFY_NO_LOGGING_BACKEND_TASK: String = "verifyNoLoggingBackend"

    /**
     * The task name `verifyReleasableMetadata`: the check that the published metadata of a release
     * version requires no `-SNAPSHOT` version.
     */
    const val VERIFY_RELEASABLE_METADATA_TASK: String = "verifyReleasableMetadata"

    /**
     * The task name `verifyNoPublishedTestFixtures`: the check that no generated Gradle Module Metadata file carries a
     * test-fixtures variant or capability.
     */
    const val VERIFY_NO_PUBLISHED_TEST_FIXTURES_TASK: String = "verifyNoPublishedTestFixtures"

    /** The five feature modules, by project directory name, in this order, as a read-only list. */
    val FEATURE_MODULES: List<String> = listOf(
        "bottools-core",
        "bottools-data-sqlite",
        "bottools-http",
        "bottools-stats",
        "bottools-plugins",
    )
    //endregion

    //region the test sets
    /** The seven test sets, in order, as a read-only list. */
    val TEST_SETS: List<TestSet> = listOf(
        TestSet("gating", "Local development gating / pre-commit validation tests"),
        TestSet("component", "Isolated component behaviour / business-logic tests"),
        TestSet("integration", "Integration and external-interface tests"),
        TestSet("deterministic", "Deterministic input-to-output tests"),
        TestSet("e2e", "End-to-end system integration tests"),
        TestSet("nonfunctional", "Non-functional validation tests"),
        TestSet("uat", "User-acceptance and exploratory evaluation (manual; mostly disabled)"),
    )
    //endregion

    //region the Java release mapping
    /**
     * The class-file major version of Java release [javaRelease]: the release number plus 44
     * (Java 8 is 52, Java 21 is 65).
     *
     * @param javaRelease a Java release of 5 or newer, for example [JAVA_FLOOR].
     * @return the class-file major version.
     * @throws IllegalArgumentException if [javaRelease] is below 5.
     */
    fun classFileMajor(javaRelease: Int): Int {
        require(javaRelease >= 5) { "A Java release is 5 or newer, but was $javaRelease" }
        // Java 5's class files are major version 49, and each release since has added one.
        return javaRelease + 44
    }
    //endregion

    //region the task registration
    /**
     * Registers one plain [Test] task per test set on [project]: `gatingTest` … `uatTest`.
     *
     * Each task runs on the JUnit Platform, belongs to the `verification` group, and selects its
     * tests by the set's package pattern. A set with no matching test passes
     * (`isFailOnNoMatchingTests = false`). The tasks are registered lazily and are not added to
     * `check`.
     *
     * @param project the module the tasks are registered on.
     * @param classesDirs the compiled test classes to scan, for example `sourceSets["test"].output.classesDirs`.
     * @param classpath the runtime classpath the tests run on.
     * @return the seven task providers, in test-set order, as a read-only list.
     * @throws org.gradle.api.InvalidUserDataException if a task with one of the test-set names already exists on [project].
     */
    fun registerTestSetTasks(
        project: Project,
        classesDirs: FileCollection,
        classpath: FileCollection,
    ): List<TaskProvider<Test>> = TEST_SETS.map { testSet ->
        project.tasks.register<Test>(testSet.taskName) {
            group = "verification"
            description = testSet.taskDescription
            testClassesDirs = classesDirs
            this.classpath = classpath          // `this.` - the parameter would shadow the task property
            useJUnitPlatform()
            filter {
                includeTestsMatching(testSet.packagePattern)
                isFailOnNoMatchingTests = false
            }
        }
    }.also { project.logger.info("bottools: registered {} test-set tasks in {}", it.size, project.path) }

    /**
     * Registers the [VerifyJavaFloor] task `verifyJavaFloor` on [project], checking the floor
     * [JAVA_FLOOR]. It checks the jars, every Gradle Module Metadata file the project generates and
     * the resolved runtime classpath. The caller wires it into `check`. On success the task writes its
     * one-line summary to `build/reports/java-floor/verifyJavaFloor.txt`; on failure it writes nothing.
     *
     * @param project the module the task is registered on.
     * @param jars the jars the module builds, for example
     *   `project.files(project.tasks.named<Jar>("jar").flatMap { it.archiveFile })`.
     * @param runtimeClasspath the module's resolved runtime classpath, for example the
     *   `runtimeClasspath` configuration.
     * @param sources the module's main source files, for example `project.fileTree("src/main/kotlin")`;
     *   a module with none may build a jar with no class.
     * @return the task provider.
     * @throws org.gradle.api.InvalidUserDataException if a task named `verifyJavaFloor` already exists on [project].
     */
    fun registerVerifyJavaFloor(
        project: Project,
        jars: FileCollection,
        runtimeClasspath: FileCollection,
        sources: FileCollection,
    ): TaskProvider<VerifyJavaFloor> =
        project.tasks.register<VerifyJavaFloor>(VERIFY_JAVA_FLOOR_TASK) {
            group = "verification"
            description = "Verifies that the built jars, the Gradle Module Metadata and the runtime classpath hold to the Java $JAVA_FLOOR floor."
            javaFloor.set(JAVA_FLOOR)
            this.jars.from(jars)
            // Every publication's metadata, whichever task generates it and whenever the publication is
            // created: the collection is read when the task graph is built.
            moduleMetadata.from(project.tasks.withType(GenerateModuleMetadata::class.java))
            this.runtimeClasspath.from(runtimeClasspath)
            this.sources.from(sources)
            report.set(project.layout.buildDirectory.file("reports/java-floor/$VERIFY_JAVA_FLOOR_TASK.txt"))
        }.also { project.logger.info("bottools: registered {} in {}", VERIFY_JAVA_FLOOR_TASK, project.path) }

    /**
     * Registers the [VerifyNoLoggingBackend] task `verifyNoLoggingBackend` on [project], checking
     * the artifacts [runtimeClasspath] resolves to. The task takes each artifact's file and, for an
     * artifact of a module, its coordinates; a file that comes from no module, such as another
     * project of the build, is checked by content only. The caller wires the task into `check`. On
     * success the task writes its one-line summary to
     * `build/reports/logging-backend/verifyNoLoggingBackend.txt`; on failure it writes nothing.
     *
     * [runtimeClasspath] is not resolved here: the task reads it when its inputs are needed.
     *
     * @param project the module the task is registered on.
     * @param runtimeClasspath the module's resolvable runtime classpath, for example the
     *   `runtimeClasspath` configuration.
     * @return the task provider.
     * @throws org.gradle.api.InvalidUserDataException if a task named `verifyNoLoggingBackend` already exists on [project].
     */
    fun registerVerifyNoLoggingBackend(project: Project, runtimeClasspath: Configuration): TaskProvider<VerifyNoLoggingBackend> {
        val artifacts = runtimeClasspath.incoming.artifacts
        return project.tasks.register<VerifyNoLoggingBackend>(VERIFY_NO_LOGGING_BACKEND_TASK) {
            group = "verification"
            description = "Verifies that the runtime classpath holds no logging backend."
            files.from(artifacts.artifactFiles)
            coordinates.set(
                artifacts.resolvedArtifacts.map { resolved ->
                    resolved.mapNotNull { artifact ->
                        (artifact.id.componentIdentifier as? ModuleComponentIdentifier)
                            ?.let { module -> artifact.file.name to "${module.group}:${module.module}:${module.version}" }
                    }.toMap()
                },
            )
            report.set(project.layout.buildDirectory.file("reports/logging-backend/$VERIFY_NO_LOGGING_BACKEND_TASK.txt"))
        }.also { project.logger.info("bottools: registered {} in {}", VERIFY_NO_LOGGING_BACKEND_TASK, project.path) }
    }

    /**
     * Registers the [VerifyReleasableMetadata] task `verifyReleasableMetadata` on [project], checking
     * every Gradle Module Metadata file the project generates against the project's version. The
     * task starts with no pin; a module that pins its dependencies adds them to the task's
     * `strictEdges`. The task's `releaseTag` is the Gradle property `bottools.releaseTag`; when that
     * property is not set, `releaseTag` has no value and the tag is not checked. The caller wires the
     * task into `check` and before every publication. On success the task writes its one-line summary to
     * `build/reports/releasable-metadata/verifyReleasableMetadata.txt`; on failure it writes nothing.
     *
     * [project]'s version is read here, once: it must be set before this function is called.
     *
     * @param project the module the task is registered on.
     * @return the task provider.
     * @throws org.gradle.api.InvalidUserDataException if a task named `verifyReleasableMetadata` already exists on [project].
     */
    fun registerVerifyReleasableMetadata(project: Project): TaskProvider<VerifyReleasableMetadata> {
        val version = project.version.toString()
        val tag = project.providers.gradleProperty("bottools.releaseTag")
        return project.tasks.register<VerifyReleasableMetadata>(VERIFY_RELEASABLE_METADATA_TASK) {
            group = "verification"
            description = "Verifies that the Gradle Module Metadata is fit to publish."
            // Every publication's metadata, whichever task generates it and whenever the publication is
            // created: the collection is read when the task graph is built.
            moduleMetadata.from(project.tasks.withType(GenerateModuleMetadata::class.java))
            publishedVersion.set(version)
            strictEdges.empty()
            releaseTag.set(tag)
            report.set(project.layout.buildDirectory.file("reports/releasable-metadata/$VERIFY_RELEASABLE_METADATA_TASK.txt"))
        }.also { project.logger.info("bottools: registered {} in {}", VERIFY_RELEASABLE_METADATA_TASK, project.path) }
    }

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
    //endregion
}
