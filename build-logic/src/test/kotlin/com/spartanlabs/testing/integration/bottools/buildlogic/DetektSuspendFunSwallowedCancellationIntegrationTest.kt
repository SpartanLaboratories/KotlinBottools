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
import kotlin.test.assertNotEquals
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.TestInstance
//endregion

/**
 * Integration tests - TestKit checks that detekt's `SuspendFunSwallowedCancellation` rule, which
 * `config/detekt/detekt.yml` switches on, runs in `check` through `bottools.kotlin-library`. The rule
 * needs type resolution, which only the per-compilation tasks (`detektMain`, `detektTest` and, in a sample
 * with test fixtures, `detektTestFixtures`) have, so:
 * - a `runCatching` around a suspend call fails `check` at `detektMain`, naming the rule, while the plain
 *   `detekt` task, which has no classpath, passes on the same project;
 * - a `runCatching` around a suspend function declared in another module of the build fails `check` at
 *   that module's `detektMain`, so the analysis reads the other module's classes;
 * - the rule's own compliant shape, which catches `CancellationException` first and rethrows it, passes
 *   `check`;
 * - the body `suspendCatching` ships with, whose `catch` opens with
 *   `if (e is CancellationException) currentCoroutineContext().ensureActive()`, passes `check` too;
 * - the same body with braces around that `ensureActive()` call fails `check` at `detektMain`, naming the
 *   rule: the rule compares the statement's text, so the library ships the form without braces;
 * - the configuration file is required: without it detekt fails, naming the missing file;
 * - with a configuration file that switches the rule off, `check` passes without the finding, so the
 *   file's override is what switches the rule on;
 * - in a sample with test fixtures, a `runCatching` around a suspend call in `src/testFixtures` fails
 *   `check` at `detektTestFixtures`, naming the rule, and the rule's compliant shape there passes: the
 *   fixtures are held to the rule.
 *
 * Every project is built with the repository's configuration, which the sample projects write unchanged,
 * except the two that test the file itself: one has no configuration file, and one has the file with the
 * rule switched off. Every fixture compiles at the plugin's language version, 2.5, and uses no language
 * feature that exists only from Kotlin 2.5. Every fixture project turns detekt's debug output on, and no
 * detekt output holds the line detekt prints when its analysis met compiler errors, which would mean it
 * could not read the standard library or a module's classes.
 *
 * Each project runs `apiDump` in a build of its own before `check`: `check` also runs `apiCheck`, which
 * fails while a module has no dump, and Gradle stops at the first failing task. Two projects run `check` with
 * `--continue`: the one without a configuration file, since every detekt task fails there and any may run
 * first, and the one with test fixtures, so that its other detekt tasks run although `detektTestFixtures`
 * fails. Every build runs with [NestedBuild.run], so that each test fails on its own assertion.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class DetektSuspendFunSwallowedCancellationIntegrationTest {

    //region setup
    private val workspaces = mutableListOf<ProjectWorkspace>()

    private lateinit var seededDump: BuildResult
    private lateinit var seededCheck: BuildResult
    private lateinit var seededPlainDetekt: BuildResult
    private lateinit var crossModuleDump: BuildResult
    private lateinit var crossModuleCheck: BuildResult
    private lateinit var compliantDump: BuildResult
    private lateinit var compliantCheck: BuildResult
    private lateinit var noConfigCheck: BuildResult
    private lateinit var ruleOffCheck: BuildResult
    private lateinit var fixturesCheck: BuildResult

    private fun workspace(label: String, sample: SampleProject): ProjectWorkspace =
        ProjectWorkspace.create(label).getOrThrow().also { workspaces += it }.also { it.write(sample).getOrThrow() }

    private fun SampleProject.appendedTo(relativePath: String, text: String): SampleProject =
        withFile(relativePath, files.getValue(relativePath) + text)

    @BeforeAll
    fun runBuilds() {
        val library = SampleProject.kotlinLibrary("sample").appendedTo("build.gradle.kts", COROUTINES_AND_DEBUG)
        val seeded = library.withFile(FIXTURE_PATH, SEEDED_FIXTURE).withFile(BRACES_PATH, BRACES_FIXTURE)

        NestedBuild(workspace("dts", seeded)).also { build ->
            // In a build of its own before check: check also runs apiCheck, which fails while a module has no dump.
            seededDump = build.run("apiDump")
            // Before check, which runs the plain task too and would leave it up to date.
            seededPlainDetekt = build.run("detekt")
            seededCheck = build.run("check")
        }

        val crossModule = SampleProject.kotlinLibraryModules("sample", "a", "b")
            .appendedTo("a/build.gradle.kts", COROUTINES_AND_DEBUG)
            .appendedTo("b/build.gradle.kts", DEPENDS_ON_A_AND_DEBUG)
            .withFile("a/$REMOTE_PATH", REMOTE_FUNCTION)
            .withFile("b/$CROSS_MODULE_FIXTURE_PATH", CROSS_MODULE_FIXTURE)
        NestedBuild(workspace("dtx", crossModule)).also { build ->
            crossModuleDump = build.run("apiDump")
            crossModuleCheck = build.run("check")
        }

        val compliant = library.withFile(FIXTURE_PATH, COMPLIANT_FIXTURE).withFile(SHIPPED_PATH, SHIPPED_FIXTURE)
        NestedBuild(workspace("dtc", compliant)).also { build ->
            compliantDump = build.run("apiDump")
            compliantCheck = build.run("check")
        }

        NestedBuild(workspace("dtn", seeded.withoutFile(CONFIG_PATH))).also { build ->
            build.run("apiDump")
            // With --continue: without the file every detekt task fails, and any may run first.
            noConfigCheck = build.run("check", "--continue")
        }

        NestedBuild(workspace("dto", seeded.withFile(CONFIG_PATH, RULE_OFF_CONFIG))).also { build ->
            build.run("apiDump")
            ruleOffCheck = build.run("check")
        }

        // A workspace of its own, so the first one's check, which runs without --continue, still reaches its one failure.
        val fixtures = SampleProject.kotlinLibrary("sample").withTestFixtures()
            .appendedTo("build.gradle.kts", COROUTINES_FIXTURES_AND_DEBUG)
            .withFile(FIXTURES_SEED_PATH, FIXTURES_SEED)
            .withFile(FIXTURES_COMPLIANT_PATH, FIXTURES_COMPLIANT)
        NestedBuild(workspace("dtf", fixtures)).also { build ->
            build.run("apiDump")
            fixturesCheck = build.run("check", "--continue")
        }
    }

    @AfterAll
    fun closeWorkspaces() {
        workspaces.forEach { it.close() }
    }
    //endregion

    //region cases
    // A finding of the rule in a file: one output line naming both.
    private fun BuildResult.reportsRuleIn(fileName: String): Boolean =
        output.lineSequence().any { RULE in it && fileName in it }

    // detekt's finding lines, of any rule. Its debug output names files too, on lines that do not start this way.
    private fun BuildResult.findings(): Sequence<String> = output.lineSequence().filter { it.startsWith(FINDING) }

    @Test
    fun `every fixture compiles`() {
        assertEquals(TaskOutcome.SUCCESS, seededDump.task(":compileKotlin")?.outcome, seededDump.output)
        assertEquals(TaskOutcome.SUCCESS, crossModuleDump.task(":a:compileKotlin")?.outcome, crossModuleDump.output)
        assertEquals(TaskOutcome.SUCCESS, crossModuleDump.task(":b:compileKotlin")?.outcome, crossModuleDump.output)
        assertEquals(TaskOutcome.SUCCESS, compliantDump.task(":compileKotlin")?.outcome, compliantDump.output)
    }

    @Test
    fun `runCatching around a suspend call fails check at detektMain, naming the rule`() {
        assertEquals(TaskOutcome.FAILED, seededCheck.task(":detektMain")?.outcome, seededCheck.output)
        assertTrue(seededCheck.reportsRuleIn(FIXTURE_FILE), seededCheck.output)
    }

    @Test
    fun `the plain detekt task, which resolves no types, passes on the same project`() {
        assertEquals(TaskOutcome.SUCCESS, seededPlainDetekt.task(":detekt")?.outcome, seededPlainDetekt.output)
        assertFalse(seededPlainDetekt.reportsRuleIn(FIXTURE_FILE), seededPlainDetekt.output)
    }

    @Test
    fun `runCatching around a suspend function of another module fails check at that module's detektMain`() {
        assertEquals(TaskOutcome.FAILED, crossModuleCheck.task(":b:detektMain")?.outcome, crossModuleCheck.output)
        assertTrue(crossModuleCheck.reportsRuleIn(CROSS_MODULE_FIXTURE_FILE), crossModuleCheck.output)
    }

    @Test
    fun `the rule's compliant shape passes check`() {
        assertEquals(TaskOutcome.SUCCESS, compliantCheck.task(":check")?.outcome, compliantCheck.output)
        assertEquals(TaskOutcome.SUCCESS, compliantCheck.task(":detektMain")?.outcome, compliantCheck.output)
        assertFalse(compliantCheck.reportsRuleIn(FIXTURE_FILE), compliantCheck.output)
    }

    @Test
    fun `the body suspendCatching ships with passes check`() {
        assertEquals(TaskOutcome.SUCCESS, compliantCheck.task(":detektMain")?.outcome, compliantCheck.output)
        assertFalse(compliantCheck.reportsRuleIn(SHIPPED_FILE), compliantCheck.output)
    }

    @Test
    fun `braces around the ensureActive call fail check at detektMain, naming the rule`() {
        assertEquals(TaskOutcome.FAILED, seededCheck.task(":detektMain")?.outcome, seededCheck.output)
        assertTrue(seededCheck.reportsRuleIn(BRACES_FILE), seededCheck.output)
    }

    @Test
    fun `without the configuration file detekt fails, naming the missing file`() {
        assertEquals(TaskOutcome.FAILED, noConfigCheck.task(":detektMain")?.outcome, noConfigCheck.output)
        assertTrue(
            noConfigCheck.output.lineSequence().any { "detekt.yml" in it && MISSING_CONFIG_MESSAGE in it },
            noConfigCheck.output,
        )
        assertFalse(noConfigCheck.reportsRuleIn(FIXTURE_FILE), noConfigCheck.output)
    }

    @Test
    fun `with the rule switched off in the configuration file, check passes without the finding`() {
        // Guards against the replacement matching nothing, which would leave the rule on.
        assertNotEquals(SampleProject.DETEKT_CONFIG, RULE_OFF_CONFIG)
        assertEquals(TaskOutcome.SUCCESS, ruleOffCheck.task(":check")?.outcome, ruleOffCheck.output)
        assertEquals(TaskOutcome.SUCCESS, ruleOffCheck.task(":detektMain")?.outcome, ruleOffCheck.output)
        assertFalse(ruleOffCheck.reportsRuleIn(FIXTURE_FILE), ruleOffCheck.output)
    }

    @Test
    fun `runCatching around a suspend call fails check at detektTestFixtures, naming the rule`() {
        assertEquals(TaskOutcome.SUCCESS, fixturesCheck.task(":compileTestFixturesKotlin")?.outcome, fixturesCheck.output)
        assertEquals(TaskOutcome.FAILED, fixturesCheck.task(":detektTestFixtures")?.outcome, fixturesCheck.output)
        assertTrue(fixturesCheck.findings().any { RULE in it && FIXTURES_SEED_FILE in it }, fixturesCheck.output)
    }

    @Test
    fun `the rule's compliant shape passes in test fixtures`() {
        assertFalse(fixturesCheck.findings().any { FIXTURES_COMPLIANT_FILE in it }, fixturesCheck.output)
    }

    @Test
    fun `no detekt analysis meets compiler errors`() {
        listOf(seededCheck, seededPlainDetekt, crossModuleCheck, compliantCheck, ruleOffCheck, fixturesCheck).forEach { result ->
            assertFalse(COMPILER_ERRORS_LINE in result.output, result.output)
        }
    }
    //endregion

    //region fixtures
    private companion object {
        const val RULE: String = "SuspendFunSwallowedCancellation"

        // How detekt starts the line of a finding.
        const val FINDING: String = "e: "

        // The line detekt prints when its analysis met compiler errors; the count before it varies.
        const val COMPILER_ERRORS_LINE: String = "compiler errors found during analysis"

        // detekt's message when the path the plugin passes to --config does not exist.
        const val MISSING_CONFIG_MESSAGE: String = "passed to --config does not exist"

        const val CONFIG_PATH: String = "config/detekt/detekt.yml"

        // The repository's configuration with the swallowed-cancellation rule turned back to detekt's default.
        val RULE_OFF_CONFIG: String = SampleProject.DETEKT_CONFIG.replace(
            //language=yaml
            "  SuspendFunSwallowedCancellation:\n    active: true\n",
            //language=yaml
            "  SuspendFunSwallowedCancellation:\n    active: false\n",
        )

        const val FIXTURE_FILE: String = "Pause.kt"
        const val FIXTURE_PATH: String = "src/main/kotlin/sample/$FIXTURE_FILE"
        const val REMOTE_PATH: String = "src/main/kotlin/sample/a/Remote.kt"
        const val CROSS_MODULE_FIXTURE_FILE: String = "FetchOrFailure.kt"
        const val CROSS_MODULE_FIXTURE_PATH: String = "src/main/kotlin/sample/b/$CROSS_MODULE_FIXTURE_FILE"
        const val SHIPPED_FILE: String = "Catching.kt"
        const val SHIPPED_PATH: String = "src/main/kotlin/sample/$SHIPPED_FILE"
        const val BRACES_FILE: String = "BracesCatching.kt"
        const val BRACES_PATH: String = "src/main/kotlin/sample/$BRACES_FILE"
        const val FIXTURES_SEED_FILE: String = "PauseInFixtures.kt"
        const val FIXTURES_SEED_PATH: String = "src/testFixtures/kotlin/sample/$FIXTURES_SEED_FILE"
        const val FIXTURES_COMPLIANT_FILE: String = "CompliantInFixtures.kt"
        const val FIXTURES_COMPLIANT_PATH: String = "src/testFixtures/kotlin/sample/$FIXTURES_COMPLIANT_FILE"

        // For main sources: kotlinx-coroutines-core at the version catalog's 1.11.0, the one library they call, and detekt's
        // debug output.
        //language=kotlin
        val COROUTINES_AND_DEBUG: String = "\n" + """
            dependencies {
                implementation("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.11.0")
            }

            detekt {
                debug = true
            }
            """.trimIndent() + "\n"

        // The same library for main sources and for src/testFixtures, whose compile classpath does not hold main's
        // implementation dependencies, and detekt's debug output.
        //language=kotlin
        val COROUTINES_FIXTURES_AND_DEBUG: String = "\n" + """
            dependencies {
                implementation("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.11.0")
                "testFixturesImplementation"("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.11.0")
            }

            detekt {
                debug = true
            }
            """.trimIndent() + "\n"

        // The seeded shape, in test fixtures.
        //language=kotlin
        val FIXTURES_SEED: String = """
            package sample

            import kotlinx.coroutines.delay

            internal suspend fun pauseInFixtures(): Result<Unit> = runCatching { delay(1) }
            """.trimIndent() + "\n"

        // The rule's compliant shape, in test fixtures, under a name of its own.
        //language=kotlin
        val FIXTURES_COMPLIANT: String = """
            package sample

            import kotlinx.coroutines.delay
            import kotlin.coroutines.cancellation.CancellationException

            internal suspend fun compliantInFixtures(): Result<Unit> =
                try {
                    delay(1)
                    Result.success(Unit)
                } catch (e: CancellationException) {
                    throw e
                } catch (e: IllegalStateException) {
                    Result.failure(e)
                }
            """.trimIndent() + "\n"

        //language=kotlin
        val DEPENDS_ON_A_AND_DEBUG: String = "\n" + """
            dependencies {
                implementation(project(":a"))
            }

            detekt {
                debug = true
            }
            """.trimIndent() + "\n"

        //language=kotlin
        val SEEDED_FIXTURE: String = """
            package sample

            import kotlinx.coroutines.delay

            internal suspend fun pause(): Result<Unit> = runCatching { delay(1) }
            """.trimIndent() + "\n"

        // The rule's own compliant shape: CancellationException caught first and rethrown at once.
        //language=kotlin
        val COMPLIANT_FIXTURE: String = """
            package sample

            import kotlinx.coroutines.delay
            import kotlin.coroutines.cancellation.CancellationException

            internal suspend fun pause(): Result<Unit> =
                try {
                    delay(1)
                    Result.success(Unit)
                } catch (e: CancellationException) {
                    throw e
                } catch (e: IllegalStateException) {
                    Result.failure(e)
                }
            """.trimIndent() + "\n"

        // suspendCatching as the library ships it, made internal, with one use.
        //language=kotlin
        val SHIPPED_FIXTURE: String = """
            package sample

            import kotlin.coroutines.cancellation.CancellationException
            import kotlinx.coroutines.currentCoroutineContext
            import kotlinx.coroutines.delay
            import kotlinx.coroutines.ensureActive

            // Catching every Exception is this function's contract. The catch's first statement stays exactly as written:
            // detekt's SuspendFunSwallowedCancellation rule compares its text.
            @Suppress("TooGenericExceptionCaught")
            internal suspend fun <T> suspendCatching(block: suspend () -> T): Result<T> =
                try {
                    Result.success(block())
                } catch (e: Exception) {
                    if (e is CancellationException) currentCoroutineContext().ensureActive()
                    Result.failure(e)
                }

            internal suspend fun pauseAndCatch(): Result<Unit> = suspendCatching { delay(1) }
            """.trimIndent() + "\n"

        // The same body under another name, with braces around the ensureActive call: the form the rule reports.
        //language=kotlin
        val BRACES_FIXTURE: String = """
            package sample

            import kotlin.coroutines.cancellation.CancellationException
            import kotlinx.coroutines.currentCoroutineContext
            import kotlinx.coroutines.delay
            import kotlinx.coroutines.ensureActive

            // Catching every Exception is this function's contract. The catch's first statement stays exactly as written:
            // detekt's SuspendFunSwallowedCancellation rule compares its text.
            @Suppress("TooGenericExceptionCaught")
            internal suspend fun <T> bracesCatching(block: suspend () -> T): Result<T> =
                try {
                    Result.success(block())
                } catch (e: Exception) {
                    if (e is CancellationException) { currentCoroutineContext().ensureActive() }
                    Result.failure(e)
                }

            internal suspend fun pauseBraced(): Result<Unit> = bracesCatching { delay(1) }
            """.trimIndent() + "\n"

        //language=kotlin
        val REMOTE_FUNCTION: String = """
            package sample.a

            import kotlinx.coroutines.delay

            /** Waits for the remote side and returns its answer. */
            public suspend fun fetch(): Int {
                delay(1)
                return 1
            }
            """.trimIndent() + "\n"

        //language=kotlin
        val CROSS_MODULE_FIXTURE: String = """
            package sample.b

            import sample.a.fetch

            internal suspend fun fetchOrFailure(): Result<Int> = runCatching { fetch() }
            """.trimIndent() + "\n"
    }
    //endregion
}
