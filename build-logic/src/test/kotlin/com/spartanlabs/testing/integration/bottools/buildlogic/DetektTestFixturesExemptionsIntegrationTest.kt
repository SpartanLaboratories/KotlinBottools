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
 * Integration tests - TestKit checks that the nine default rules `config/detekt/detekt.yml` gives a restated `excludes`
 * leave test fixtures alone and still read main sources. One seed is written for each rule's trigger:
 * - `FunctionNaming`: a backticked function name with spaces;
 * - `TooManyFunctions`: twelve top-level functions in one file, one more than the eleven allowed;
 * - `MagicNumber`: `value * 37` in an expression body;
 * - `UnsafeCallOnNullableType`: `!!` on a nullable `String`;
 * - `ThrowingExceptionsWithoutMessageOrCause`: `IllegalStateException()` with no argument;
 * - `TooGenericExceptionCaught`: a catch of `Exception`, rethrown as the cause of another;
 * - `InstanceOfCheckForException`: an `is` check of a caught `IOException` against `FileNotFoundException`;
 * - `ForEachOnRange`: `forEach` on a range;
 * - `SpreadOperator`: `*array` into a vararg, the array not being a vararg parameter.
 *
 * Each seed is written twice with the same body, once in `src/main` and once in `src/testFixtures` of a sample that
 * applies `java-test-fixtures`. Each copy in main sources fails `detektMain`, naming its rule; no copy in test fixtures
 * is reported by `detektTestFixtures`. The fixtures pass because the exemptions say so, never because the seeds are
 * clean: the main copies prove each seed trips its rule.
 *
 * The project is built with the repository's configuration, which the sample projects write unchanged. Every seed is
 * `internal` and is named after its file, so no other rule reports it and the two copies never redeclare each other.
 * The project turns detekt's debug output on, and no detekt output holds the line detekt prints when its analysis met
 * compiler errors: three of the rules need type resolution, and an unresolved call would report nothing.
 *
 * `apiDump` runs in a build of its own before `check`, which also runs `apiCheck`, and `check` runs with `--continue`,
 * since `detektMain` fails and `detektTestFixtures` must still run. Every build runs with [NestedBuild.run], so that
 * each test fails on its own assertion.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class DetektTestFixturesExemptionsIntegrationTest {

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
        val sample = SampleProject.publishedLibrary("sample").withTestFixtures().appendedTo("build.gradle.kts", DEBUG)
            .withFile("$MAIN/SeedFailure.kt", SEED_FAILURE)
        val seeded = SEEDS.fold(sample) { project, seed ->
            project.withFile("$MAIN/${seed.stem}$IN_MAIN.kt", seed.source(IN_MAIN))
                .withFile("$FIXTURES/${seed.stem}$IN_FIXTURES.kt", seed.source(IN_FIXTURES))
        }

        NestedBuild(workspace("dte", seeded)).also { build ->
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
        assertEquals(TaskOutcome.SUCCESS, check.task(":compileTestFixturesKotlin")?.outcome, check.output)
    }

    @Test
    fun `each seed in main sources is reported by its rule`() {
        assertEquals(TaskOutcome.FAILED, check.task(":detektMain")?.outcome, check.output)
        SEEDS.forEach { seed ->
            assertTrue(check.findings().any { seed.rule in it && "${seed.stem}$IN_MAIN.kt" in it }, "${seed.rule}: ${check.output}")
        }
    }

    @Test
    fun `no seed in test fixtures is reported`() {
        assertEquals(TaskOutcome.SUCCESS, check.task(":detektTestFixtures")?.outcome, check.output)
        assertFalse(check.findings().any { "$IN_FIXTURES.kt" in it }, check.output)
    }

    @Test
    fun `the seeds are as long as the twelve-function and the one-number rows say`() {
        val manyFunctions = SEEDS.single { it.rule == "TooManyFunctions" }.source(IN_FIXTURES)
        assertTrue(Regex(/*language=RegExp*/ """(?m)^internal fun """).findAll(manyFunctions).count() > ALLOWED_FUNCTIONS, manyFunctions)

        val magic = SEEDS.single { it.rule == "MagicNumber" }.source(IN_FIXTURES)
        // The number the MagicNumber seed multiplies by.
        val number = Regex(/*language=RegExp*/ """value \* (\d+)""").find(magic)?.groupValues?.get(1)?.toInt()
        // -1, 0, 1 and 2 are the numbers MagicNumber ignores by default.
        assertTrue(number != null && number !in -1..2, magic)
    }

    @Test
    fun `no detekt analysis meets compiler errors`() {
        listOf(dump, check).forEach { result ->
            assertFalse(COMPILER_ERRORS_LINE in result.output, result.output)
        }
    }
    //endregion

    //region fixtures
    // One rule's seed: the stem of its two file names, and its source for one of them.
    private class Seed(val rule: String, val stem: String, private val body: (name: String) -> String) {
        // The seed's file, `<stem><suffix>.kt`, whose declarations are named after it.
        fun source(suffix: String): String = body("${stem.replaceFirstChar { it.lowercase() }}$suffix")
    }

    private companion object {
        // How detekt starts the line of a finding.
        const val FINDING: String = "e: "

        // The line detekt prints when its analysis met compiler errors; the count before it varies.
        const val COMPILER_ERRORS_LINE: String = "compiler errors found during analysis"

        // TooManyFunctions' default threshold for a file: it reports more than this many functions.
        const val ALLOWED_FUNCTIONS: Int = 11

        const val MAIN: String = "src/main/kotlin/sample"
        const val FIXTURES: String = "src/testFixtures/kotlin/sample"

        // The two suffixes of a seed's file names; no file name is part of another.
        const val IN_MAIN: String = "InMain"
        const val IN_FIXTURES: String = "InFixtures"

        const val HEADER: String = "package sample\n\n"

        // detekt's debug output.
        //language=kotlin
        val DEBUG: String = "\n" + """
            detekt {
                debug = true
            }
            """.trimIndent() + "\n"

        // The exception the TooGenericExceptionCaught seed rethrows, with the caught one as its cause.
        //language=kotlin
        val SEED_FAILURE: String = """
            package sample

            internal class SeedFailure(cause: Throwable) : Exception(cause)
            """.trimIndent() + "\n"

        val SEEDS: List<Seed> = listOf(
            Seed("FunctionNaming", "BadName") { name ->
                val words = name.removePrefix("badName").replace(Regex("([A-Z])")) { " " + it.value.lowercase() }
                HEADER + "internal fun `bad name$words`(value: Int): Int = value\n"
            },
            Seed("TooManyFunctions", "ManyFunctions") { name ->
                HEADER + (1..ALLOWED_FUNCTIONS + 1).joinToString("\n") { "internal fun $name$it(value: Int): Int = value\n" }
            },
            Seed("MagicNumber", "Magic") { name -> HEADER + "internal fun $name(value: Int): Int = value * 37\n" },
            Seed("UnsafeCallOnNullableType", "Bang") { name -> HEADER + "internal fun $name(text: String?): Int = text!!.length\n" },
            Seed("ThrowingExceptionsWithoutMessageOrCause", "Bare") { name ->
                HEADER + "internal fun $name(): IllegalStateException = IllegalStateException()\n"
            },
            Seed("TooGenericExceptionCaught", "Catch") { name ->
                HEADER + "internal fun $name(text: String): Int = try { text.length } catch (e: Exception) { throw SeedFailure(e) }\n"
            },
            Seed("InstanceOfCheckForException", "Typed") { name ->
                HEADER + "import java.io.FileNotFoundException\nimport java.io.IOException\n\n" +
                    "internal fun $name(text: String): Int =\n" +
                    "    try { text.length } catch (expected: IOException) { if (expected is FileNotFoundException) 1 else 0 }\n"
            },
            Seed("ForEachOnRange", "Range") { name ->
                HEADER + "internal fun $name(limit: Int, action: (Int) -> Unit) { (1..limit).forEach(action) }\n"
            },
            Seed("SpreadOperator", "Spread") { name ->
                val joined = "joined${name.replaceFirstChar { it.uppercase() }}"
                HEADER + "internal fun $name(parts: Array<String>): String = $joined(*parts)\n\n" +
                    "internal fun $joined(vararg parts: String): String = parts.joinToString()\n"
            },
        )
    }
    //endregion
}
