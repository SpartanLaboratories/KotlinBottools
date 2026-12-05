package com.spartanlabs.testing.integration.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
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
 * Integration tests - TestKit checks of the binary-compatibility validator that
 * `bottools.kotlin-library` applies. In a generated module:
 * - `apiCheck` fails before a dump exists;
 * - `apiDump` writes `api/<module>.api` with the public class and the experimental marker class, but
 *   not a declaration the marker carries, because the plugin names the marker as non-public;
 * - `apiCheck` then passes, and `check` depends on it;
 * - a public function added afterwards fails `apiCheck`.
 *
 * A module with no main source dumps zero bytes, and `apiCheck` passes on that dump. The classes the
 * validator reads are compiled by the build's Kotlin compiler, 2.5.0-RC, so the dump of the public
 * class is the validator's proof on that compiler.
 *
 * Every build runs with [NestedBuild.run], so that each test fails on its own assertion.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ApiValidationIntegrationTest {

    private val workspaces = mutableListOf<ProjectWorkspace>()

    private lateinit var library: ProjectWorkspace
    private lateinit var noSource: ProjectWorkspace
    private lateinit var checkBeforeDump: BuildResult
    private lateinit var dump: BuildResult
    private lateinit var checkAfterDump: BuildResult
    private lateinit var checkDryRun: BuildResult
    private lateinit var checkAfterApiChange: BuildResult
    private lateinit var noSourceDump: BuildResult
    private lateinit var noSourceCheck: BuildResult

    private fun workspace(label: String, sample: SampleProject): ProjectWorkspace =
        ProjectWorkspace.create(label).getOrThrow().also { workspaces += it }.also { it.write(sample).getOrThrow() }

    @BeforeAll
    fun runApiValidation() {
        val sample = SampleProject.kotlinLibrary(ROOT_PROJECT_NAME)
            .withFile(MARKER_PATH, MARKER)
            .withFile(PREVIEW_PATH, PREVIEW)

        library = workspace("api", sample)
        NestedBuild(library).also { build ->
            checkBeforeDump = build.run("apiCheck")
            dump = build.run("apiDump")
            checkAfterDump = build.run("apiCheck")
            checkDryRun = build.run("check", "--dry-run")
            library.write(sample.withFile(SampleProject.GREETER_PATH, GREETER_WITH_FAREWELL)).getOrThrow()
            checkAfterApiChange = build.run("apiCheck")
        }

        val empty = SampleProject.kotlinLibrary(ROOT_PROJECT_NAME)
            .withoutFile(SampleProject.GREETER_PATH)
            .withoutFile(SampleProject.COMPONENT_TEST_PATH)
        noSource = workspace("apn", empty)
        NestedBuild(noSource).also { build ->
            noSourceDump = build.run("apiDump")
            noSourceCheck = build.run("apiCheck")
        }
    }

    @AfterAll
    fun closeWorkspaces() {
        workspaces.forEach { it.close() }
    }

    // apiCheck never rewrites the dump, so it stays as apiDump wrote it.
    private fun dumpText(workspace: ProjectWorkspace): String = Files.readString(workspace.resolve("api/$ROOT_PROJECT_NAME.api"))

    @Test
    fun `apiCheck fails before any dump exists`() {
        assertEquals(TaskOutcome.FAILED, checkBeforeDump.task(":apiCheck")?.outcome, checkBeforeDump.output)
        assertTrue("Expected file with API declarations" in checkBeforeDump.output, checkBeforeDump.output)
    }

    @Test
    fun `apiDump writes the module's dump with the public class`() {
        assertEquals(TaskOutcome.SUCCESS, dump.task(":apiDump")?.outcome, dump.output)
        val text = dumpText(library)

        assertTrue("sample/Greeter" in text, text)
    }

    @Test
    fun `a declaration the experimental marker carries leaves the dump while the marker class stays`() {
        assertEquals(TaskOutcome.SUCCESS, dump.task(":apiDump")?.outcome, dump.output)
        val text = dumpText(library)

        assertFalse("sample/Preview" in text, text)
        assertTrue("com/spartanlabs/bottools/annotation/ExperimentalBotToolsApi" in text, text)
    }

    @Test
    fun `apiCheck passes once the dump exists`() {
        assertEquals(TaskOutcome.SUCCESS, checkAfterDump.task(":apiCheck")?.outcome, checkAfterDump.output)
    }

    @Test
    fun `check depends on apiCheck`() {
        // A dry run lists the tasks it would run and records no outcome for any of them.
        assertTrue("BUILD SUCCESSFUL" in checkDryRun.output, checkDryRun.output)
        assertTrue(checkDryRun.output.lineSequence().any { it.startsWith(":apiCheck ") }, checkDryRun.output)
    }

    @Test
    fun `a public function added afterwards fails apiCheck`() {
        assertEquals(TaskOutcome.FAILED, checkAfterApiChange.task(":apiCheck")?.outcome, checkAfterApiChange.output)
        assertTrue("farewell" in checkAfterApiChange.output, checkAfterApiChange.output)
    }

    @Test
    fun `a module with no source dumps zero bytes and passes apiCheck`() {
        assertEquals(TaskOutcome.SUCCESS, noSourceDump.task(":apiDump")?.outcome, noSourceDump.output)
        assertEquals(0L, Files.size(noSource.resolve("api/$ROOT_PROJECT_NAME.api")))
        assertEquals(TaskOutcome.SUCCESS, noSourceCheck.task(":apiCheck")?.outcome, noSourceCheck.output)
    }

    private companion object {
        // The root project's name, which names the dump of a single-module build.
        const val ROOT_PROJECT_NAME: String = "sample"

        // The marker at the fully qualified name the plugin hands the validator as non-public.
        const val MARKER_PATH: String = "src/main/kotlin/com/spartanlabs/bottools/annotation/ExperimentalBotToolsApi.kt"
        const val PREVIEW_PATH: String = "src/main/kotlin/sample/Preview.kt"

        //language=kotlin
        val MARKER: String = """
            package com.spartanlabs.bottools.annotation

            /** Marks an API that may change incompatibly; a consumer opts in to use it. */
            @MustBeDocumented
            @Retention(AnnotationRetention.BINARY)
            @RequiresOptIn(level = RequiresOptIn.Level.ERROR, message = "This API is experimental.")
            public annotation class ExperimentalBotToolsApi
            """.trimIndent() + "\n"

        //language=kotlin
        val PREVIEW: String = """
            package sample

            import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi

            /** A preview of a later API. */
            @ExperimentalBotToolsApi
            public class Preview
            """.trimIndent() + "\n"

        //language=kotlin
        val GREETER_WITH_FAREWELL: String = """
            package sample

            /** Greets by name. */
            public class Greeter {
                /** Returns the greeting for [name]. */
                public fun greet(name: String): String = "Hello, " + name

                /** Returns the farewell for [name]. */
                public fun farewell(name: String): String = "Goodbye, " + name
            }
            """.trimIndent() + "\n"
    }
}
