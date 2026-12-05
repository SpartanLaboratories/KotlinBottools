package com.spartanlabs.testing.e2e.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.bottools.buildlogic.BuildLogicSource
import com.spartanlabs.testing.support.bottools.buildlogic.ModuleSource
import com.spartanlabs.testing.support.bottools.buildlogic.NestedBuild
import com.spartanlabs.testing.support.bottools.buildlogic.ProjectWorkspace
import com.spartanlabs.testing.support.bottools.buildlogic.SampleProject
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.TestInstance
//endregion

/**
 * End-to-end tests - the repository's real root build script, read from the repository root
 * ([ModuleSource]), run in a generated build of the five feature modules. The generated settings hold the
 * real root settings' `pluginManagement` block, so the build includes a copy of build-logic's sources
 * ([BuildLogicSource]) and uses the repository's plugin versions; each module applies
 * `bottools.published-library`, and only `bottools-core` has source. In it:
 * - the Dokka aggregate holds the page of the module with source, and `verifyDocsAggregate` passes;
 * - with the root script's Kotlin plugin request removed, the aggregate still succeeds under
 *   `failOnWarning`, renders no module page, and `verifyDocsAggregate` fails naming the module;
 * - with no module source, `verifyDocsAggregate` fails, as there is nothing to check.
 *
 * Every build runs with [NestedBuild.run] and no injected plugin classpath, so that each test fails on its
 * own assertion and the plugins come from the included sources alone.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class DokkaAggregationEndToEndTest {

    private val workspaces = mutableListOf<ProjectWorkspace>()

    private lateinit var aggregate: ProjectWorkspace
    private lateinit var aggregateRun: BuildResult
    private lateinit var noKotlinRun: BuildResult
    private lateinit var noSourceRun: BuildResult

    private fun workspace(label: String, sample: SampleProject): ProjectWorkspace =
        ProjectWorkspace.create(label).getOrThrow().also { workspaces += it }.also { workspace ->
            workspace.write(sample).getOrThrow()
            BuildLogicSource.copyInto(workspace).getOrThrow()
        }

    private fun run(workspace: ProjectWorkspace, vararg arguments: String): BuildResult =
        NestedBuild(workspace, injectPluginClasspath = false).run(*arguments)

    @BeforeAll
    fun runBuilds() {
        val rootScript = ModuleSource.rootFile("build.gradle.kts").getOrThrow()
        check(KOTLIN_REQUEST in rootScript.lines()) { "the root build script no longer holds the line '$KOTLIN_REQUEST'" }
        val settings = ModuleSource.rootBlock("settings.gradle.kts", "pluginManagement").getOrThrow() + "\n\n" + SETTINGS_REST

        val noSource = SampleProject.publishedLibraryModules(ROOT_PROJECT, *FEATURE_MODULES.toTypedArray())
            .withFile("settings.gradle.kts", settings)
            .withFile("build.gradle.kts", rootScript)
        val withSource = noSource.withFile("bottools-core/src/main/kotlin/sample/core/Greeter.kt", GREETER)
        val withoutKotlin = withSource.withFile(
            "build.gradle.kts",
            rootScript.lines().filterNot { it == KOTLIN_REQUEST }.joinToString("\n"),
        )

        aggregate = workspace("dag", withSource)
        aggregateRun = run(aggregate, AGGREGATE, CHECK)
        noKotlinRun = run(workspace("dak", withoutKotlin), AGGREGATE, CHECK)
        noSourceRun = run(workspace("das", noSource), CHECK)
    }

    @AfterAll
    fun closeWorkspaces() {
        workspaces.forEach { it.close() }
    }

    @Test
    fun `the aggregate holds the page of the module with source, and the aggregate check passes`() {
        assertEquals(TaskOutcome.SUCCESS, aggregateRun.task(":$AGGREGATE")?.outcome, aggregateRun.output)
        assertEquals(TaskOutcome.SUCCESS, aggregateRun.task(":$CHECK")?.outcome, aggregateRun.output)
        assertTrue(Files.isRegularFile(aggregate.resolve("build/dokka/html/bottools-core/index.html")), "no page of bottools-core in the aggregate")
    }

    @Test
    fun `without the Kotlin plugin on the root classpath the aggregate succeeds and the aggregate check fails`() {
        assertEquals(TaskOutcome.SUCCESS, noKotlinRun.task(":$AGGREGATE")?.outcome, noKotlinRun.output)
        assertEquals(TaskOutcome.FAILED, noKotlinRun.task(":$CHECK")?.outcome, noKotlinRun.output)
        assertTrue("the aggregated Dokka output has no page for [bottools-core]" in noKotlinRun.output, noKotlinRun.output)
    }

    @Test
    fun `with no module source the aggregate check fails, as there is nothing to check`() {
        assertEquals(TaskOutcome.FAILED, noSourceRun.task(":$CHECK")?.outcome, noSourceRun.output)
        assertTrue("no feature module has source, nothing to check" in noSourceRun.output, noSourceRun.output)
    }

    private companion object {
        const val AGGREGATE: String = "dokkaGeneratePublicationHtml"
        const val CHECK: String = "verifyDocsAggregate"
        const val ROOT_PROJECT: String = "KotlinBottools"

        // The root script's request of the Kotlin plugin, which puts it on the root classpath beside Dokka.
        const val KOTLIN_REQUEST: String = "    id(\"org.jetbrains.kotlin.jvm\") apply false"

        // The five feature modules, written out: the names the real root script lists.
        val FEATURE_MODULES: List<String> =
            listOf("bottools-core", "bottools-data-sqlite", "bottools-http", "bottools-stats", "bottools-plugins")

        // The rest of the root settings, after the real pluginManagement block.
        //language=kotlin
        val SETTINGS_REST: String = """
            plugins {
                id("org.gradle.toolchains.foojay-resolver-convention") version "1.0.0"
            }

            rootProject.name = "$ROOT_PROJECT"
            """.trimIndent() + "\n" + FEATURE_MODULES.joinToString("") { "include(\":$it\")\n" }

        //language=kotlin
        val GREETER: String = """
            package sample.core

            /** Greets by name. */
            public class Greeter {
                /** Returns the greeting for [name]. */
                public fun greet(name: String): String = "Hello, " + name
            }
            """.trimIndent() + "\n"
    }
}
