package com.spartanlabs.testing.integration.bottools.buildlogic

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
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.TestInstance
//endregion

/**
 * Integration tests - TestKit checks that detekt's `ForbiddenMethodCall` rule, which `config/detekt/detekt.yml`
 * switches on with a ban on `mapCatching` and `recoverCatching`, runs in `check` through `bottools.published-library`.
 * The rule needs type resolution, which only the per-compilation tasks (`detektMain`, `detektTest` and, in a sample
 * with test fixtures, `detektTestFixtures`) have, so:
 * - a call of either function in main sources fails `check` at `detektMain`, one in test sources fails it at
 *   `detektTest`, and one in test fixtures fails it at `detektTestFixtures`, each finding naming the rule, the file and
 *   the banned function;
 * - the finding's reason names `suspendCatching`, the replacement;
 * - `map` and `recover`, which catch nothing, are not reported;
 * - the plain `detekt` task, which has no classpath, passes on the same project.
 *
 * The project is built with the repository's configuration, which the sample projects write unchanged. Every seed
 * is `internal`, so no other rule reports it. The project turns detekt's debug output on, and no detekt output holds
 * the line detekt prints when its analysis met compiler errors: an unresolved call would report nothing.
 *
 * `apiDump` runs in a build of its own before `check`, which also runs `apiCheck`; the plain `detekt` task runs
 * before `check`, which would leave it up to date; and `check` runs with `--continue`, since all three type-resolving
 * tasks fail and any may run first. Every build runs with [NestedBuild.run], so that each test fails on its own
 * assertion.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class DetektForbiddenMethodCallIntegrationTest {

    //region setup
    private val workspaces = mutableListOf<ProjectWorkspace>()

    private lateinit var dump: BuildResult
    private lateinit var plainDetekt: BuildResult
    private lateinit var check: BuildResult

    private fun workspace(label: String, sample: SampleProject): ProjectWorkspace =
        ProjectWorkspace.create(label).getOrThrow().also { workspaces += it }.also { it.write(sample).getOrThrow() }

    private fun SampleProject.appendedTo(relativePath: String, text: String): SampleProject =
        withFile(relativePath, files.getValue(relativePath) + text)

    @BeforeAll
    fun runBuilds() {
        val seeded = SEEDS.entries.fold(
            SampleProject.publishedLibrary("sample")
                .withTestFixtures()
                .appendedTo("build.gradle.kts", DEBUG)
                .withFile("$MAIN/$ALLOWED_FILE", ALLOWED_CALLS),
        ) { project, (path, _) -> project.withFile(path, seedSource(path)) }

        NestedBuild(workspace("dfm", seeded)).also { build ->
            dump = build.run("apiDump")
            // Before check, which runs the plain task too and would leave it up to date.
            plainDetekt = build.run("detekt")
            check = build.run("check", "--continue")
        }
    }

    @AfterAll
    fun closeWorkspaces() {
        workspaces.forEach { it.close() }
    }
    //endregion

    //region cases
    // detekt's finding lines. Its debug output names files and rules too, on lines that do not start this way.
    private fun BuildResult.findings(): Sequence<String> = output.lineSequence().filter { it.startsWith(FINDING) }

    // A finding of the rule in a file: one finding line naming the rule, the file and the banned function.
    private fun BuildResult.reportsBan(fileName: String, banned: String): Boolean =
        findings().any { RULE in it && fileName in it && banned in it }

    @Test
    fun `every fixture compiles`() {
        assertEquals(TaskOutcome.SUCCESS, dump.task(":compileKotlin")?.outcome, dump.output)
        assertEquals(TaskOutcome.SUCCESS, check.task(":compileTestKotlin")?.outcome, check.output)
        assertEquals(TaskOutcome.SUCCESS, check.task(":compileTestFixturesKotlin")?.outcome, check.output)
    }

    @Test
    fun `a banned call fails check at detektMain, at detektTest and at detektTestFixtures`() {
        assertEquals(TaskOutcome.FAILED, check.task(":detektMain")?.outcome, check.output)
        assertEquals(TaskOutcome.FAILED, check.task(":detektTest")?.outcome, check.output)
        assertEquals(TaskOutcome.FAILED, check.task(":detektTestFixtures")?.outcome, check.output)
    }

    @Test
    fun `each banned call is reported with the rule, its file and the banned function`() {
        SEEDS.forEach { (path, banned) ->
            assertTrue(check.reportsBan(path.substringAfterLast('/'), banned), "$path: ${check.output}")
        }
    }

    @Test
    fun `the reason names suspendCatching`() {
        assertTrue(check.findings().any { RULE in it && "suspendCatching" in it }, check.output)
    }

    @Test
    fun `map and recover are not reported`() {
        assertFalse(check.findings().any { ALLOWED_FILE in it }, check.output)
    }

    @Test
    fun `the plain detekt task, which resolves no types, passes on the same project`() {
        assertEquals(TaskOutcome.SUCCESS, plainDetekt.task(":detekt")?.outcome, plainDetekt.output)
        assertFalse(plainDetekt.findings().any { RULE in it }, plainDetekt.output)
    }

    @Test
    fun `no detekt analysis meets compiler errors`() {
        listOf(plainDetekt, check).forEach { result ->
            assertFalse(COMPILER_ERRORS_LINE in result.output, result.output)
        }
    }
    //endregion

    //region fixtures
    private companion object {
        const val RULE: String = "ForbiddenMethodCall"

        // How detekt starts the line of a finding.
        const val FINDING: String = "e: "

        // The line detekt prints when its analysis met compiler errors; the count before it varies.
        const val COMPILER_ERRORS_LINE: String = "compiler errors found during analysis"

        const val MAIN: String = "src/main/kotlin/sample"
        const val TEST: String = "src/test/kotlin/sample"
        const val FIXTURES: String = "src/testFixtures/kotlin/sample"
        const val ALLOWED_FILE: String = "AllowedCalls.kt"

        // Each seeded file with the function it calls, as the rule names it. No file name is part of another.
        val SEEDS: Map<String, String> = mapOf(
            "$MAIN/MapCatchingMain.kt" to "kotlin.mapCatching",
            "$MAIN/RecoverCatchingMain.kt" to "kotlin.recoverCatching",
            "$TEST/MapCatchingInTest.kt" to "kotlin.mapCatching",
            "$TEST/RecoverCatchingInTest.kt" to "kotlin.recoverCatching",
            "$FIXTURES/MapCatchingInFixtures.kt" to "kotlin.mapCatching",
            "$FIXTURES/RecoverCatchingInFixtures.kt" to "kotlin.recoverCatching",
        )

        // One internal function, named after its file, that makes the file's banned call.
        fun seedSource(path: String): String {
            val name = path.substringAfterLast('/').removeSuffix(".kt").replaceFirstChar { it.lowercase() }
            val call = if ("MapCatching" in path) "mapCatching { it + 1 }" else "recoverCatching { 0 }"

            return "package sample\n\ninternal fun $name(): Result<Int> = Result.success(1).$call\n"
        }

        // detekt's debug output.
        //language=kotlin
        val DEBUG: String = "\n" + """
            detekt {
                debug = true
            }
            """.trimIndent() + "\n"

        // The control: `map` and `recover`, the counterparts of the two banned functions that catch nothing.
        //language=kotlin
        val ALLOWED_CALLS: String = """
            package sample

            internal fun mappedPlainly(): Result<Int> = Result.success(1).map { it + 1 }

            internal fun recoveredPlainly(): Result<Int> = Result.success(1).recover { 0 }
            """.trimIndent() + "\n"
    }
    //endregion
}
