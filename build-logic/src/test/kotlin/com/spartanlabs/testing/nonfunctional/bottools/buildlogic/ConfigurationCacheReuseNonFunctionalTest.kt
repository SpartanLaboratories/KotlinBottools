package com.spartanlabs.testing.nonfunctional.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.bottools.buildlogic.NestedBuild
import com.spartanlabs.testing.support.bottools.buildlogic.ProjectWorkspace
import com.spartanlabs.testing.support.bottools.buildlogic.SampleProject
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.TestInstance
//endregion

/**
 * Non-functional tests - the convention plugins are configuration-cache safe. In a generated multi-module
 * library with the cache on, as the repository has it, `check` and then `publishToMavenLocal` each store a
 * configuration-cache entry on their first run and reuse it on their second, and no run reports a cache
 * problem.
 *
 * The build holds `lib-a` (with source and test fixtures, so the skip of the fixtures' variants and
 * `detektTestFixtures` are in the graph), `lib-b` (without) and an umbrella shaped like the repository's:
 * `api` edges with `strictly` pins handed to the metadata check, the modules' sources folded into its
 * sources jar, the Dokka aggregate as its javadoc jar, and the two umbrella jar guards in `check`. So the
 * runs cover detekt, Dokka, the API validator, the Maven publishing plugin and every check task the plugins
 * and the umbrella register. `apiDump` runs first, in a build of its own, so that `check` can pass.
 *
 * The publication goes to a scratch Maven Local inside the workspace. Every build runs with
 * [NestedBuild.run], so that each test fails on its own assertion.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ConfigurationCacheReuseNonFunctionalTest {

    //region setup
    private lateinit var workspace: ProjectWorkspace
    private lateinit var firstCheck: BuildResult
    private lateinit var secondCheck: BuildResult
    private lateinit var firstPublish: BuildResult
    private lateinit var secondPublish: BuildResult

    @BeforeAll
    fun runBuilds() {
        workspace = ProjectWorkspace.create("ccr").getOrThrow()
        workspace.write(library()).getOrThrow()
        val publish = arrayOf("publishToMavenLocal", "-Dmaven.repo.local=${workspace.resolve("m2")}")

        NestedBuild(workspace).also { build ->
            build.run("apiDump")
            firstCheck = build.run("check")
            secondCheck = build.run("check")
            firstPublish = build.run(*publish)
            secondPublish = build.run(*publish)
        }
    }

    @AfterAll
    fun closeWorkspace() {
        workspace.close()
    }
    //endregion

    //region cases
    private fun assertCleanRun(result: BuildResult, entry: String) {
        assertTrue("BUILD SUCCESSFUL" in result.output, result.output)
        assertTrue(entry in result.output, result.output)
        assertFalse(PROBLEMS in result.output, result.output)
    }

    @Test
    fun `the first check stores a configuration-cache entry`() {
        assertCleanRun(firstCheck, STORED)
    }

    @Test
    fun `the second check reuses it`() {
        assertCleanRun(secondCheck, REUSED)
    }

    @Test
    fun `the first publication to Maven Local stores a configuration-cache entry`() {
        assertCleanRun(firstPublish, STORED)
    }

    @Test
    fun `the second publication to Maven Local reuses it`() {
        assertCleanRun(secondPublish, REUSED)
    }

    @Test
    fun `the fixtures module's check and detekt task pass in the first check, and the check runs in the first publication`() {
        assertEquals(TaskOutcome.SUCCESS, firstCheck.task(":$FIXTURES_MODULE:verifyNoPublishedTestFixtures")?.outcome, firstCheck.output)
        assertEquals(TaskOutcome.SUCCESS, firstCheck.task(":$FIXTURES_MODULE:detektTestFixtures")?.outcome, firstCheck.output)
        assertNotNull(firstPublish.task(":$FIXTURES_MODULE:verifyNoPublishedTestFixtures")?.outcome, firstPublish.output)
    }

    @Test
    fun `the fixtures check is up to date in the second check and the second publication`() {
        assertEquals(TaskOutcome.UP_TO_DATE, secondCheck.task(":$FIXTURES_MODULE:verifyNoPublishedTestFixtures")?.outcome, secondCheck.output)
        assertEquals(TaskOutcome.UP_TO_DATE, secondPublish.task(":$FIXTURES_MODULE:verifyNoPublishedTestFixtures")?.outcome, secondPublish.output)
    }
    //endregion

    //region fixtures
    private companion object {
        const val STORED: String = "Configuration cache entry stored."
        const val REUSED: String = "Configuration cache entry reused."

        // Gradle's report of configuration-cache problems, which a clean run never mentions.
        const val PROBLEMS: String = "problems were found"

        const val UMBRELLA: String = "umbrella"

        // The module that also applies java-test-fixtures.
        const val FIXTURES_MODULE: String = "lib-a"
        val MODULES: List<String> = listOf("lib-a", "lib-b")

        fun library(): SampleProject =
            SampleProject.publishedLibraryModules("sample", *MODULES.toTypedArray(), UMBRELLA)
                .withFile("lib-a/src/main/kotlin/sample/a/Greeter.kt", GREETER)
                .withFile("$UMBRELLA/build.gradle.kts", UMBRELLA_SCRIPT)
                .withTestFixtures(FIXTURES_MODULE)

        // The repository's umbrella: the pins, handed to the metadata check, and its two jars with their guards.
        //language=kotlin
        val UMBRELLA_SCRIPT: String = """
            plugins {
                id("bottools.published-library")
            }

            val pin = version.toString()
            val pinned = listOf(${MODULES.joinToString { "\"$it\"" }})
            val reexportedModuleSources: Configuration = configurations.create("reexportedModuleSources") {
                isCanBeConsumed = false
                isCanBeResolved = true
                isTransitive = false
            }
            dependencies {
                pinned.forEach { m ->
                    api(project(":${'$'}m"))
                    constraints { api("${'$'}{BotToolsBuild.GROUP}:${'$'}m") { version { strictly(pin) } } }
                    reexportedModuleSources(project(path = ":${'$'}m", configuration = "sourcesElements"))
                    dokka(project(":${'$'}m"))
                }
            }
            dokka { dokkaSourceSets.configureEach { suppress.set(true) } }

            tasks.named<VerifyReleasableMetadata>(BotToolsBuild.VERIFY_RELEASABLE_METADATA_TASK) {
                strictEdges.putAll(pinned.associate { "${'$'}{BotToolsBuild.GROUP}:${'$'}it" to pin })
            }
            tasks.named<Jar>("sourcesJar") {
                dependsOn(reexportedModuleSources)
                from(provider { reexportedModuleSources.files.map(::zipTree) })
                exclude("META-INF/**")
                duplicatesStrategy = DuplicatesStrategy.EXCLUDE
            }

            val root = isolated.rootProject.projectDirectory
            val moduleSourceFiles = files(pinned.map { root.dir("${'$'}it/src/main/kotlin") }).asFileTree.matching { include("**/*.kt") }
            val verifyUmbrellaSourcesJar = tasks.register<VerifyUmbrellaSourcesJar>("verifyUmbrellaSourcesJar") {
                archive.set(tasks.named<Jar>("sourcesJar").flatMap { it.archiveFile })
                modules.set(pinned)
                rootDirectory.set(root)
                sourceFiles.from(moduleSourceFiles)
                report.set(layout.buildDirectory.file("reports/umbrella-jars/verifyUmbrellaSourcesJar.txt"))
            }
            val verifyUmbrellaJavadocJar = tasks.register<VerifyUmbrellaJavadocJar>("verifyUmbrellaJavadocJar") {
                archive.set(tasks.named<org.gradle.jvm.tasks.Jar>("dokkaJavadocJar").flatMap { it.archiveFile })
                modules.set(pinned)
                rootDirectory.set(root)
                sourceFiles.from(moduleSourceFiles)
                report.set(layout.buildDirectory.file("reports/umbrella-jars/verifyUmbrellaJavadocJar.txt"))
            }
            tasks.named("check") { dependsOn(verifyUmbrellaSourcesJar, verifyUmbrellaJavadocJar) }
            """.trimIndent() + "\n"

        //language=kotlin
        val GREETER: String = """
            package sample.a

            /** Greets by name. */
            public class Greeter {
                /** Returns the greeting for [name]. */
                public fun greet(name: String): String = "Hello, " + name
            }
            """.trimIndent() + "\n"
    }
    //endregion
}
