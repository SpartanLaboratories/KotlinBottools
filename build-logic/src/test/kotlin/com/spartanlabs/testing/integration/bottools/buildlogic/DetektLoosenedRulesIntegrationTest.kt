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
 * Integration tests - TestKit checks that two of the default rules `config/detekt/detekt.yml` loosens are loosened no
 * further than it says: `InjectDispatcher` reports a dispatcher named in main sources and leaves one in test sources
 * and one in test fixtures alone, and `MaxLineLength` reports an over-long code line and leaves over-long comment lines
 * alone, a `//` line and a KDoc table row.
 *
 * The project is built with the repository's configuration, which the sample projects write unchanged. Every seed is
 * `internal`, a dispatcher seed is one suspend function and every value a long-line seed holds is a `const val`, so no
 * other rule reports it. The long lines are generated, and one case checks that each is over the limit. The project
 * turns detekt's debug output on, and no detekt output holds the line detekt prints when its analysis met compiler
 * errors: an unresolved dispatcher would report nothing.
 *
 * `apiDump` runs in a build of its own before `check`, which also runs `apiCheck`, and `check` runs with `--continue`,
 * since the plain `detekt` task and `detektMain` both fail and each must run. Every build runs with
 * [NestedBuild.run], so that each test fails on its own assertion.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class DetektLoosenedRulesIntegrationTest {

    //region setup
    private val workspaces = mutableListOf<ProjectWorkspace>()

    private lateinit var dump: BuildResult
    private lateinit var check: BuildResult

    private fun workspace(label: String, sample: SampleProject): ProjectWorkspace =
        ProjectWorkspace.create(label).getOrThrow().also { workspaces += it }.also { it.write(sample).getOrThrow() }

    private fun SampleProject.appendedTo(relativePath: String, text: String): SampleProject =
        withFile(relativePath, files.getValue(relativePath) + text)

    @BeforeAll
    fun runBuilds() {
        val seeded = SEEDS.entries.fold(
            SampleProject.publishedLibrary("sample").withTestFixtures().appendedTo("build.gradle.kts", COROUTINES_AND_DEBUG),
        ) { project, (path, source) -> project.withFile(path, source) }

        NestedBuild(workspace("dlr", seeded)).also { build ->
            dump = build.run("apiDump")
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

    @Test
    fun `every fixture compiles`() {
        assertEquals(TaskOutcome.SUCCESS, dump.task(":compileKotlin")?.outcome, dump.output)
        assertEquals(TaskOutcome.SUCCESS, check.task(":compileTestKotlin")?.outcome, check.output)
        assertEquals(TaskOutcome.SUCCESS, check.task(":compileTestFixturesKotlin")?.outcome, check.output)
    }

    @Test
    fun `a dispatcher named in main sources is reported`() {
        assertEquals(TaskOutcome.FAILED, check.task(":detektMain")?.outcome, check.output)
        assertTrue(check.findings().any { DISPATCHER_RULE in it && DISPATCHER_IN_MAIN_FILE in it }, check.output)
    }

    @Test
    fun `a dispatcher named in test sources is not reported`() {
        assertEquals(TaskOutcome.SUCCESS, check.task(":detektTest")?.outcome, check.output)
        assertFalse(check.findings().any { DISPATCHER_IN_TEST_FILE in it }, check.output)
    }

    @Test
    fun `a dispatcher named in test fixtures is not reported`() {
        assertEquals(TaskOutcome.SUCCESS, check.task(":detektTestFixtures")?.outcome, check.output)
        assertFalse(check.findings().any { DISPATCHER_IN_FIXTURES_FILE in it }, check.output)
    }

    @Test
    fun `an over-long code line is reported`() {
        assertTrue(check.findings().any { LINE_RULE in it && LONG_CODE_FILE in it }, check.output)
    }

    @Test
    fun `over-long comment lines are not reported`() {
        assertFalse(check.findings().any { LONG_COMMENTS_FILE in it }, check.output)
    }

    @Test
    fun `the seeded lines are longer than the limit`() {
        val seededLines = listOf(
            LONG_CODE_LINE.lines().single { it.startsWith("internal const val") },
            LONG_COMMENT_LINES.lines().single { it.startsWith("// ") },
            LONG_COMMENT_LINES.lines().single { it.startsWith(" * | x") },
        )

        seededLines.forEach { line -> assertTrue(line.length > LIMIT, line) }
    }

    @Test
    fun `no detekt analysis meets compiler errors`() {
        assertFalse(COMPILER_ERRORS_LINE in check.output, check.output)
    }
    //endregion

    //region fixtures
    private companion object {
        const val DISPATCHER_RULE: String = "InjectDispatcher"
        const val LINE_RULE: String = "MaxLineLength"

        // How detekt starts the line of a finding.
        const val FINDING: String = "e: "

        // The line detekt prints when its analysis met compiler errors; the count before it varies.
        const val COMPILER_ERRORS_LINE: String = "compiler errors found during analysis"

        // detekt's default line limit, which the configuration leaves as it is.
        const val LIMIT: Int = 120

        const val MAIN: String = "src/main/kotlin/sample"
        const val TEST: String = "src/test/kotlin/sample"
        const val FIXTURES: String = "src/testFixtures/kotlin/sample"

        // No file name is part of another.
        const val DISPATCHER_IN_MAIN_FILE: String = "DispatcherInMain.kt"
        const val DISPATCHER_IN_TEST_FILE: String = "DispatcherInTest.kt"
        const val DISPATCHER_IN_FIXTURES_FILE: String = "DispatcherInFixtures.kt"
        const val LONG_CODE_FILE: String = "LongCodeLine.kt"
        const val LONG_COMMENTS_FILE: String = "LongCommentLines.kt"

        // Text as long as the limit, so that any line holding it is over the limit. It is generated, so that no line
        // of this file is.
        val LONG_TEXT: String = "x".repeat(LIMIT)

        // One internal suspend function, named after its file, that names a dispatcher.
        fun dispatcherSource(fileName: String): String {
            val name = fileName.removeSuffix(".kt").replaceFirstChar { it.lowercase() }

            return "package sample\n\n" +
                "import kotlinx.coroutines.Dispatchers\nimport kotlinx.coroutines.withContext\n\n" +
                "internal suspend fun $name(): Int = withContext(Dispatchers.Default) { 1 }\n"
        }

        // A code line over the limit: the rule reports it.
        //language=kotlin
        val LONG_CODE_LINE: String = """
            package sample

            internal const val LONG_CODE_LINE: String = "$LONG_TEXT"
            """.trimIndent() + "\n"

        // Two comment lines over the limit, a line comment and a row of a KDoc table: the rule leaves both alone.
        //language=kotlin
        val LONG_COMMENT_LINES: String = """
            package sample

            // $LONG_TEXT
            internal const val COMMENTED: String = "short"

            /**
             * | Row |
             * |---|
             * | $LONG_TEXT |
             */
            internal const val DOCUMENTED: String = "short"
            """.trimIndent() + "\n"

        // Each seeded file with its source.
        val SEEDS: Map<String, String> = mapOf(
            "$MAIN/$DISPATCHER_IN_MAIN_FILE" to dispatcherSource(DISPATCHER_IN_MAIN_FILE),
            "$TEST/$DISPATCHER_IN_TEST_FILE" to dispatcherSource(DISPATCHER_IN_TEST_FILE),
            "$FIXTURES/$DISPATCHER_IN_FIXTURES_FILE" to dispatcherSource(DISPATCHER_IN_FIXTURES_FILE),
            "$MAIN/$LONG_CODE_FILE" to LONG_CODE_LINE,
            "$MAIN/$LONG_COMMENTS_FILE" to LONG_COMMENT_LINES,
        )

        // kotlinx-coroutines-core at the version catalog's 1.11.0, which the dispatcher seeds call, and detekt's debug
        // output. The library is declared for main sources, whose implementation dependencies test sources inherit, and
        // again for src/testFixtures, whose compile classpath does not hold them.
        //language=kotlin
        val COROUTINES_AND_DEBUG: String = "\n" + """
            dependencies {
                implementation("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.11.0")
                "testFixturesImplementation"("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.11.0")
            }

            detekt {
                debug = true
            }
            """.trimIndent() + "\n"
    }
    //endregion
}
