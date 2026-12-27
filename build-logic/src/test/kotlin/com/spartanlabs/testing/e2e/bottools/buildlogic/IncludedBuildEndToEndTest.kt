package com.spartanlabs.testing.e2e.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.bottools.buildlogic.BuildLogicSource
import com.spartanlabs.testing.support.bottools.buildlogic.NestedBuild
import com.spartanlabs.testing.support.bottools.buildlogic.ProjectWorkspace
import com.spartanlabs.testing.support.bottools.buildlogic.SampleProject
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.TestInstance
//endregion

/**
 * End-to-end tests - the convention plugin reached the way the repository reaches it, and a consumer
 * that includes a library built with it. One workspace holds three builds side by side:
 * - `build-logic/`, a copy of this build's settings, build script and main sources ([BuildLogicSource]);
 * - `library/`, a multi-module published library like the repository: its settings include
 *   `../build-logic` through `pluginManagement`, its root requests the plugin with `apply false`, and
 *   its umbrella depends on and strictly pins the other modules;
 * - `consumer/`, a plain `java-library` build that includes `../library` and asks for the umbrella and
 *   every module at a version the library does not have.
 *
 * The library's builds run with no injected plugin classpath, so the plugin comes from the included
 * sources alone: the library compiles them and applies it. The consumer's dependency report shows
 * the umbrella and every module substituted by the library's projects, the requested version ignored and
 * the umbrella's strict pins no obstacle. Every build runs with [NestedBuild.run], so that each test fails
 * on its own assertion. The first run downloads what build-logic's own build needs.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class IncludedBuildEndToEndTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var libraryRun: BuildResult
    private lateinit var consumerReport: BuildResult

    @BeforeAll
    fun runBuilds() {
        val library = SampleProject.publishedLibraryModules(LIBRARY, *MODULES.toTypedArray(), UMBRELLA)
            .withFile("settings.gradle.kts", LIBRARY_SETTINGS)
            .withFile("lib-a/src/main/kotlin/sample/a/Greeter.kt", GREETER)
            .withFile("$UMBRELLA/build.gradle.kts", UMBRELLA_SCRIPT)
            .under(LIBRARY)
        val consumer = SampleProject.EMPTY
            .withFile("settings.gradle.kts", CONSUMER_SETTINGS)
            .withFile("build.gradle.kts", CONSUMER_SCRIPT)
            .under(CONSUMER)

        workspace = ProjectWorkspace.create("ibe").getOrThrow()
        workspace.write(library).getOrThrow()
        workspace.write(consumer).getOrThrow()
        BuildLogicSource.copyInto(workspace).getOrThrow()

        libraryRun = NestedBuild(workspace, injectPluginClasspath = false, projectDir = workspace.resolve(LIBRARY))
            .run(":lib-a:jar", "generateMetadataFileForMavenPublication")
        consumerReport = NestedBuild(workspace, injectPluginClasspath = false, projectDir = workspace.resolve(CONSUMER))
            .run("dependencies", "--configuration", "runtimeClasspath")
    }

    @AfterAll
    fun closeWorkspace() {
        workspace.close()
    }

    @Test
    fun `the library compiles the included build-logic and applies its convention plugin from it`() {
        // pluginDescriptors belongs to the plugin-development plugin that only build-logic applies.
        assertTrue(libraryRun.tasks.any { it.path.endsWith(":pluginDescriptors") }, libraryRun.output)

        // jar of a module with source, through bottools.published-library.
        assertEquals(TaskOutcome.SUCCESS, libraryRun.task(":lib-a:jar")?.outcome, libraryRun.output)
        // the published metadata of every module, through it too.
        (MODULES + UMBRELLA).forEach { module ->
            assertEquals(TaskOutcome.SUCCESS, libraryRun.task(":$module:generateMetadataFileForMavenPublication")?.outcome, "$module:\n${libraryRun.output}")
        }
    }

    @Test
    fun `the consumer resolves the umbrella and every module to the library's projects, whatever version it asks for`() {
        assertEquals(TaskOutcome.SUCCESS, consumerReport.task(":dependencies")?.outcome, consumerReport.output)
        val lines = consumerReport.output.lines()

        // Gradle reports a substitution as "<group>:<module>:<version> -> project ':<build>:<module>'".
        (MODULES + UMBRELLA).forEach { module ->
            val substituted = "$GROUP:$module:$REQUESTED -> project ':$LIBRARY:$module'"
            assertTrue(lines.any { substituted in it }, "$module:\n${consumerReport.output}")
        }
        assertFalse(lines.any { "FAILED" in it }, consumerReport.output)
    }

    private companion object {
        const val LIBRARY: String = "library"
        const val CONSUMER: String = "consumer"
        const val UMBRELLA: String = "umbrella"
        val MODULES: List<String> = listOf("lib-a", "lib-b")

        // The library's group, written out: an independent oracle for the group of gradle.properties.
        const val GROUP: String = "io.github.spartanlaboratories"

        // A version the library does not have; it publishes 1.0.0-SNAPSHOT.
        const val REQUESTED: String = "9.9.9"

        //language=kotlin
        val LIBRARY_SETTINGS: String = """
            pluginManagement {
                includeBuild("../build-logic")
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
            }

            rootProject.name = "$LIBRARY"
            """.trimIndent() + "\n" + (MODULES + UMBRELLA).joinToString("") { "include(\"$it\")\n" }

        // The repository's umbrella cut to its edges and strict pins.
        //language=kotlin
        val UMBRELLA_SCRIPT: String = """
            plugins {
                id("bottools.published-library")
            }

            spartanBuild { pom { description = "The sample umbrella." } }

            val pin = version.toString()
            dependencies {
                listOf(${MODULES.joinToString { "\"$it\"" }}).forEach { m ->
                    api(project(":${'$'}m"))
                    constraints { api("${'$'}group:${'$'}m") { version { strictly(pin) } } }
                }
            }
            """.trimIndent() + "\n"

        //language=kotlin
        val CONSUMER_SETTINGS: String = """
            rootProject.name = "$CONSUMER"

            includeBuild("../$LIBRARY")
            """.trimIndent() + "\n"

        // The library's own external dependencies resolve in the consumer, so it names their repository.
        //language=kotlin
        val CONSUMER_SCRIPT: String = """
            plugins {
                `java-library`
            }

            repositories {
                mavenCentral()
            }

            dependencies {
            """.trimIndent() + "\n" +
            (MODULES + UMBRELLA).joinToString("") { "    implementation(\"$GROUP:$it:$REQUESTED\")\n" } +
            "}\n"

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
}
