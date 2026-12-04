package com.spartanlabs.testing.e2e.bottools.buildlogic

import com.spartanlabs.testing.support.bottools.buildlogic.BuildLogicSource
import com.spartanlabs.testing.support.bottools.buildlogic.NestedBuild
import com.spartanlabs.testing.support.bottools.buildlogic.ProjectWorkspace
import com.spartanlabs.testing.support.bottools.buildlogic.SampleProject
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.TestInstance
import java.nio.file.Files
import kotlin.streams.asSequence

/**
 * End-to-end tests - a generated multi-module library, built like the repository with the convention
 * plugins from an included copy of build-logic's sources, publishes every module to a scratch Maven Local
 * (`-Dmaven.repo.local` inside the workspace) with no signing key:
 * - each of `lib-a` (with source), `lib-b` (without) and the umbrella has its `.jar`, `-sources.jar`,
 *   `-javadoc.jar`, `.pom` and `.module`;
 * - nothing is signed: no `.asc` file is written;
 * - no module has Maven Local among its repositories.
 *
 * The publication runs at the shared snapshot version, and the harness removes every
 * `ORG_GRADLE_PROJECT_*` variable from the nested build's environment, so no key reaches it. Every build
 * runs with [NestedBuild.run], so that each test fails on its own assertion.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class PublishToMavenLocalEndToEndTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var publishRun: BuildResult
    private lateinit var repositoriesRun: BuildResult

    private fun build(vararg arguments: String): BuildResult =
        NestedBuild(workspace, injectPluginClasspath = false, projectDir = workspace.resolve(LIBRARY)).run(*arguments)

    @BeforeAll
    fun runBuilds() {
        workspace = ProjectWorkspace.create("pml").getOrThrow()
        workspace.write(library()).getOrThrow()
        BuildLogicSource.copyInto(workspace).getOrThrow()

        publishRun = build("publishToMavenLocal", "-Dmaven.repo.local=${workspace.resolve(SCRATCH_MAVEN_LOCAL)}")
        // The printing task reads each project's repositories at execution, which the configuration cache does not allow.
        repositoriesRun = build("printRepositories", "--no-configuration-cache")
    }

    @AfterAll
    fun closeWorkspace() {
        workspace.close()
    }

    // The names of the files in the scratch Maven Local's folder of module at the shared version.
    private fun publishedFiles(module: String): List<String> {
        val folder = workspace.resolve("$SCRATCH_MAVEN_LOCAL/io/github/spartanlaboratories/$module/$VERSION")
        if (!Files.isDirectory(folder)) return emptyList()
        return Files.list(folder).use { files -> files.asSequence().map { it.fileName.toString() }.toList() }
    }

    @Test
    fun `every module is published with its jar, sources jar, javadoc jar, POM and module metadata`() {
        assertTrue("BUILD SUCCESSFUL" in publishRun.output, publishRun.output)

        (MODULES + UMBRELLA).forEach { module ->
            val files = publishedFiles(module)
            listOf(".jar", "-sources.jar", "-javadoc.jar", ".pom", ".module").forEach { suffix ->
                assertTrue("$module-$VERSION$suffix" in files, "$module has no $module-$VERSION$suffix: $files")
            }
        }
    }

    @Test
    fun `nothing is signed`() {
        assertTrue("BUILD SUCCESSFUL" in publishRun.output, publishRun.output)
        val signatures = Files.walk(workspace.resolve(SCRATCH_MAVEN_LOCAL)).use { paths ->
            paths.asSequence().map { it.fileName.toString() }.filter { it.endsWith(".asc") }.toList()
        }

        assertEquals(emptyList(), signatures)
    }

    @Test
    fun `no module has Maven Local among its repositories`() {
        assertTrue("BUILD SUCCESSFUL" in repositoriesRun.output, repositoriesRun.output)
        val listed = repositoriesRun.output.lines().filter { it.startsWith(REPOSITORIES_LINE) }

        assertEquals((MODULES + UMBRELLA).size, listed.size, repositoriesRun.output)
        listed.forEach { line -> assertTrue("MavenLocal" !in line, line) }
    }

    private companion object {
        const val LIBRARY: String = "library"
        const val UMBRELLA: String = "umbrella"
        val MODULES: List<String> = listOf("lib-a", "lib-b")

        // The plugin's version, written out: an independent oracle for BotToolsBuild.VERSION.
        const val VERSION: String = "1.0.0-SNAPSHOT"

        // Inside the workspace, beside the library.
        const val SCRATCH_MAVEN_LOCAL: String = "m2"

        const val REPOSITORIES_LINE: String = "bottools-repositories="

        // Prints the project's path and the name of each of its repositories.
        //language=kotlin
        val PRINT_REPOSITORIES: String = "\n" + """
            tasks.register("printRepositories") {
                doLast {
                    println("$REPOSITORIES_LINE" + project.path + " " + project.repositories.map { it.name })
                }
            }
            """.trimIndent() + "\n"

        fun library(): SampleProject {
            val sample = SampleProject.publishedLibraryModules(LIBRARY, *MODULES.toTypedArray(), UMBRELLA)
                .withFile("settings.gradle.kts", LIBRARY_SETTINGS)
                .withFile("lib-a/src/main/kotlin/sample/a/Greeter.kt", GREETER)
                .withFile("$UMBRELLA/build.gradle.kts", UMBRELLA_SCRIPT)
            return (MODULES + UMBRELLA)
                .fold(sample) { project, module ->
                    val script = "$module/build.gradle.kts"
                    project.withFile(script, project.files.getValue(script) + PRINT_REPOSITORIES)
                }
                .under(LIBRARY)
        }

        //language=kotlin
        val LIBRARY_SETTINGS: String = """
            pluginManagement {
                includeBuild("../build-logic")
            }

            plugins {
                id("org.gradle.toolchains.foojay-resolver-convention") version "1.0.0"
            }

            rootProject.name = "$LIBRARY"
            """.trimIndent() + "\n" + (MODULES + UMBRELLA).joinToString("") { "include(\"$it\")\n" }

        // The repository's umbrella cut to its edges and strict pins.
        //language=kotlin
        val UMBRELLA_SCRIPT: String = """
            plugins {
                id("bottools.published-library")
            }

            val pin = version.toString()
            dependencies {
                listOf(${MODULES.joinToString { "\"$it\"" }}).forEach { m ->
                    api(project(":${'$'}m"))
                    constraints { api("${'$'}{BotToolsBuild.GROUP}:${'$'}m") { version { strictly(pin) } } }
                }
            }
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
}
