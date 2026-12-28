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
 * Integration tests - TestKit checks that detekt's `ForbiddenImport` rule, which `config/detekt/detekt.yml` switches
 * on for the sources of `bottools-core` with a ban on `java.time.Instant`, `java.time.Clock` and `java.time.Duration`,
 * runs in `check` through `bottools.published-library`. The rule reads import lines only, so every detekt task runs it:
 * - an import of each banned type in `bottools-core`'s main sources fails `check` at `detektMain` and at the plain
 *   `detekt` task, one in its test sources fails it at `detektTest`, and one in its test fixtures fails it at
 *   `detektTestFixtures`, each finding naming the rule, the file and the banned type;
 * - an import under another name is reported by the type's own name;
 * - another `java.time` type is not reported;
 * - a star import of `java.time` is failed by detekt's `WildcardImport`;
 * - the same three imports in a sibling module are not reported, and that module's detekt tasks pass.
 *
 * The project is built with the repository's configuration, which the sample projects write unchanged, and one of
 * its two modules is named `bottools-core`, the folder the configuration names. Every seed is `internal` and uses
 * what it imports, so no other rule reports it. Both modules turn detekt's debug output on, and no detekt output
 * holds the line detekt prints when its analysis met compiler errors.
 *
 * `apiDump` runs in a build of its own before `check`, which also runs `apiCheck`, and `check` runs with
 * `--continue`, since all four detekt tasks of `bottools-core` fail and any may run first. Every build runs with
 * [NestedBuild.run], so that each test fails on its own assertion.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class DetektForbiddenImportIntegrationTest {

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
        val modules = SampleProject.publishedLibraryModules("sample", CORE, SIBLING)
            .withTestFixtures(CORE)
            .appendedTo("$CORE/build.gradle.kts", DEBUG)
            .appendedTo("$SIBLING/build.gradle.kts", DEBUG)
            .withFile("$CORE_MAIN/$ALLOWED_FILE", coreSource(ALLOWED_FILE, "java.time.OffsetDateTime", "OffsetDateTime"))
            .withFile("$CORE_MAIN/$STAR_FILE", coreSource(STAR_FILE, "java.time.*", "OffsetDateTime"))
            .withFile("$SIBLING/src/main/kotlin/sample/sibling/$SIBLING_FILE", SIBLING_IMPORTS)
        val seeded = SEEDS.fold(modules) { project, seed -> project.withFile(seed.path, seed.source) }

        NestedBuild(workspace("dfi", seeded)).also { build ->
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
        assertEquals(TaskOutcome.SUCCESS, dump.task(":$CORE:compileKotlin")?.outcome, dump.output)
        assertEquals(TaskOutcome.SUCCESS, dump.task(":$SIBLING:compileKotlin")?.outcome, dump.output)
        assertEquals(TaskOutcome.SUCCESS, check.task(":$CORE:compileTestKotlin")?.outcome, check.output)
        assertEquals(TaskOutcome.SUCCESS, check.task(":$CORE:compileTestFixturesKotlin")?.outcome, check.output)
    }

    @Test
    fun `a banned import fails check at every detekt task of the guarded module`() {
        listOf("detektMain", "detektTest", "detektTestFixtures", "detekt").forEach { task ->
            assertEquals(TaskOutcome.FAILED, check.task(":$CORE:$task")?.outcome, "$task: ${check.output}")
        }
    }

    @Test
    fun `each banned import is reported with the rule, its file and the banned type`() {
        SEEDS.forEach { seed ->
            assertTrue(
                check.findings().any { RULE in it && seed.fileName in it && seed.banned in it },
                "${seed.path}: ${check.output}",
            )
        }
    }

    @Test
    fun `another java time type is not reported`() {
        assertFalse(check.findings().any { ALLOWED_FILE in it }, check.output)
    }

    @Test
    fun `a star import is failed by the wildcard rule`() {
        assertTrue(check.findings().any { "WildcardImport" in it && STAR_FILE in it }, check.output)
    }

    @Test
    fun `the same imports in a sibling module are not reported and its detekt tasks pass`() {
        assertFalse(check.findings().any { SIBLING_FILE in it }, check.output)
        assertEquals(TaskOutcome.SUCCESS, check.task(":$SIBLING:detektMain")?.outcome, check.output)
        assertEquals(TaskOutcome.SUCCESS, check.task(":$SIBLING:detekt")?.outcome, check.output)
    }

    @Test
    fun `no detekt analysis meets compiler errors`() {
        assertFalse(COMPILER_ERRORS_LINE in check.output, check.output)
    }
    //endregion

    //region fixtures
    // A seeded file of the guarded module: where it is, what it holds, and the type the rule names in its finding.
    private class Seed(val path: String, val source: String, val banned: String) {
        val fileName: String = path.substringAfterLast('/')
    }

    private companion object {
        const val RULE: String = "ForbiddenImport"

        // How detekt starts the line of a finding.
        const val FINDING: String = "e: "

        // The line detekt prints when its analysis met compiler errors; the count before it varies.
        const val COMPILER_ERRORS_LINE: String = "compiler errors found during analysis"

        // The folder the configuration's import guard names, and a module beside it.
        const val CORE: String = "bottools-core"
        const val SIBLING: String = "sibling"

        const val CORE_MAIN: String = "$CORE/src/main/kotlin/sample/core"
        const val CORE_TEST: String = "$CORE/src/test/kotlin/sample/core"
        const val CORE_FIXTURES: String = "$CORE/src/testFixtures/kotlin/sample/core"

        // No file name is part of another.
        const val ALLOWED_FILE: String = "ImportsOffsetDateTime.kt"
        const val STAR_FILE: String = "ImportsStar.kt"
        const val SIBLING_FILE: String = "SiblingImports.kt"

        // One internal function, named after its file, that takes and returns the imported type.
        fun coreSource(fileName: String, import: String, type: String): String {
            val name = fileName.removeSuffix(".kt").replaceFirstChar { it.lowercase() }

            return "package sample.core\n\nimport $import\n\ninternal fun $name(value: $type): $type = value\n"
        }

        fun seed(folder: String, fileName: String, import: String, type: String, banned: String): Seed =
            Seed("$folder/$fileName", coreSource(fileName, import, type), banned)

        // The alias is left out of the finding: the rule names the type that is imported.
        val SEEDS: List<Seed> = listOf(
            seed(CORE_MAIN, "ImportsInstant.kt", "java.time.Instant", "Instant", "java.time.Instant"),
            seed(CORE_MAIN, "ImportsClock.kt", "java.time.Clock", "Clock", "java.time.Clock"),
            seed(CORE_MAIN, "ImportsDuration.kt", "java.time.Duration", "Duration", "java.time.Duration"),
            seed(CORE_MAIN, "ImportsAliased.kt", "java.time.Instant as JavaInstant", "JavaInstant", "java.time.Instant"),
            seed(CORE_TEST, "ImportsInTest.kt", "java.time.Instant", "Instant", "java.time.Instant"),
            seed(CORE_FIXTURES, "ImportsInFixtures.kt", "java.time.Instant", "Instant", "java.time.Instant"),
        )

        // detekt's debug output.
        //language=kotlin
        val DEBUG: String = "\n" + """
            detekt {
                debug = true
            }
            """.trimIndent() + "\n"

        // The three banned imports, each used, in the module the guard does not read.
        //language=kotlin
        val SIBLING_IMPORTS: String = """
            package sample.sibling

            import java.time.Clock
            import java.time.Duration
            import java.time.Instant

            internal fun later(clock: Clock, wait: Duration): Instant = clock.instant().plus(wait)
            """.trimIndent() + "\n"
    }
    //endregion
}
