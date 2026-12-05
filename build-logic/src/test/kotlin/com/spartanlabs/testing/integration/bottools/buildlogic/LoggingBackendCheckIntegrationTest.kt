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
 * Integration tests - TestKit checks of `verifyNoLoggingBackend`, which `bottools.published-library`
 * joins to `check`: a library ships no logging backend, because the application chooses one. In a
 * generated published module:
 * - logback as an `implementation` dependency fails `check` at `verifyNoLoggingBackend`, and the message
 *   names the jar, its coordinates and the fix;
 * - logback as `testRuntimeOnly`, a logging API alone (slf4j-api and kotlin-logging) and no declared
 *   dependency each pass the whole of `check`.
 *
 * The task writes its report only when it passes. Each module runs `apiDump` in a build of its own first,
 * because `check` also runs `apiCheck`, which fails while no dump exists. The failing module's `check` runs
 * with `--continue`, so the logging check runs whatever else fails. Every build runs with
 * [NestedBuild.run], so that each test fails on its own assertion.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class LoggingBackendCheckIntegrationTest {

    private val workspaces = mutableListOf<ProjectWorkspace>()

    private lateinit var backend: ProjectWorkspace
    private lateinit var backendCheck: BuildResult
    private val passingChecks = mutableMapOf<String, Pair<ProjectWorkspace, BuildResult>>()

    private fun workspace(label: String, sample: SampleProject): ProjectWorkspace =
        ProjectWorkspace.create(label).getOrThrow().also { workspaces += it }.also { it.write(sample).getOrThrow() }

    private fun SampleProject.withDependencies(block: String): SampleProject =
        withFile("build.gradle.kts", files.getValue("build.gradle.kts") + "\ndependencies {\n$block}\n")

    // Writes the dump in a build of its own, then runs check with the given extra arguments.
    private fun checkOf(workspace: ProjectWorkspace, vararg arguments: String): BuildResult =
        NestedBuild(workspace).let { build ->
            build.run("apiDump")
            build.run("check", *arguments)
        }

    @BeforeAll
    fun runChecks() {
        val sample = SampleProject.publishedLibrary("sample")

        backend = workspace("lbi", sample.withDependencies("    implementation(\"$LOGBACK\")\n"))
        backendCheck = checkOf(backend, "--continue")

        mapOf(
            "logback for the tests only" to sample.withDependencies("    testRuntimeOnly(\"$LOGBACK\")\n"),
            "a logging API alone" to sample.withDependencies("    implementation(\"$SLF4J_API\")\n    implementation(\"$KOTLIN_LOGGING\")\n"),
            "no declared dependency" to sample,
        ).entries.forEachIndexed { index, (case, project) ->
            val workspace = workspace("lbp$index", project)
            passingChecks[case] = workspace to checkOf(workspace)
        }
    }

    @AfterAll
    fun closeWorkspaces() {
        workspaces.forEach { it.close() }
    }

    @Test
    fun `logback as an implementation dependency fails check at the logging check`() {
        assertEquals(TaskOutcome.FAILED, backendCheck.task(":$TASK")?.outcome, backendCheck.output)
        assertTrue("BUILD FAILED" in backendCheck.output, backendCheck.output)
    }

    @Test
    fun `the failure names the jar, its coordinates and the fix`() {
        assertEquals(TaskOutcome.FAILED, backendCheck.task(":$TASK")?.outcome, backendCheck.output)

        assertTrue("logback-classic-1.6.7.jar" in backendCheck.output, backendCheck.output)
        assertTrue(LOGBACK in backendCheck.output, backendCheck.output)
        assertTrue("Move it to testRuntimeOnly." in backendCheck.output, backendCheck.output)
    }

    @Test
    fun `a failing check writes no report`() {
        assertEquals(TaskOutcome.FAILED, backendCheck.task(":$TASK")?.outcome, backendCheck.output)

        assertFalse(Files.exists(backend.resolve(REPORT)), "a report was written by a failing check")
    }

    @Test
    fun `logback for the tests only, a logging API alone and no declared dependency each pass the whole of check`() {
        passingChecks.forEach { (case, run) ->
            val (_, result) = run
            assertEquals(TaskOutcome.SUCCESS, result.task(":$TASK")?.outcome, "$case:\n${result.output}")
            assertEquals(TaskOutcome.SUCCESS, result.task(":check")?.outcome, "$case:\n${result.output}")
        }
    }

    @Test
    fun `a passing check writes its report`() {
        passingChecks.forEach { (case, run) ->
            val (workspace, result) = run
            assertEquals(TaskOutcome.SUCCESS, result.task(":$TASK")?.outcome, "$case:\n${result.output}")
            val report = workspace.resolve(REPORT)
            assertTrue(Files.isRegularFile(report), "$case: no report")
            assertTrue(Files.readString(report).startsWith("no logging backend on the runtime classpath: "), "$case: ${Files.readString(report)}")
        }
    }

    private companion object {
        const val TASK: String = "verifyNoLoggingBackend"
        const val REPORT: String = "build/reports/logging-backend/$TASK.txt"

        // logback-classic at the version of the plugin's test backend, and the logging APIs a module declares.
        const val LOGBACK: String = "ch.qos.logback:logback-classic:1.6.7"
        const val SLF4J_API: String = "org.slf4j:slf4j-api:2.0.19"
        const val KOTLIN_LOGGING: String = "io.github.oshai:kotlin-logging-jvm:8.0.7"
    }
}
