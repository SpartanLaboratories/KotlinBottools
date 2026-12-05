package com.spartanlabs.testing.integration.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.bottools.buildlogic.NestedBuild
import com.spartanlabs.testing.support.bottools.buildlogic.ProjectWorkspace
import com.spartanlabs.testing.support.bottools.buildlogic.SampleProject
import com.spartanlabs.testing.support.bottools.buildlogic.TestReports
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
 * Integration tests - TestKit checks of the seven test-set tasks that `bottools.kotlin-library`
 * registers over the `test` source set, each selecting its tests by the package
 * `com.spartanlabs.testing.<set>.bottools.*`. In a generated module with one test class in each set's
 * package and two outside every set:
 * - each set's task runs exactly the class of its own package;
 * - `test` runs every class;
 * - the two classes outside the sets run in `test` and in no set's task, one of them being in a set's
 *   package but not under its `bottools` segment;
 * - `check` runs no set's task, and the seven tasks and `test` are listed under verification.
 *
 * In a module whose only test class is in the component set, a set's task with no matching test passes
 * and runs nothing.
 *
 * The evidence of selection is the JUnit XML reports each task writes, read with [TestReports], since a
 * task that matched nothing still succeeds. It runs generated modules, never a module of this repository.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class TestSetSelectionIntegrationTest {

    private val workspaces = mutableListOf<ProjectWorkspace>()

    private lateinit var allSets: ProjectWorkspace
    private lateinit var componentOnly: ProjectWorkspace
    private lateinit var setTasksResult: BuildResult
    private lateinit var checkDryRun: BuildResult
    private lateinit var tasksReport: BuildResult
    private lateinit var emptySetResult: BuildResult

    private fun workspace(label: String, sample: SampleProject): ProjectWorkspace =
        ProjectWorkspace.create(label).getOrThrow().also { workspaces += it }.also { it.write(sample).getOrThrow() }

    @BeforeAll
    fun runSetTasks() {
        val sample = SampleProject.kotlinLibrary("sample")
        val withEverySet = (SET_CLASSES.values.filter { it != SampleProject.COMPONENT_TEST_CLASS } + OUTSIDE_CLASSES)
            .fold(sample) { project, className -> project.withFile(pathOf(className), testClass(className)) }

        allSets = workspace("tsa", withEverySet)
        NestedBuild(allSets).also { build ->
            setTasksResult = build.run(*(SET_TASKS + "test").toTypedArray())
            checkDryRun = build.run("check", "--dry-run")
            tasksReport = build.run("tasks", "--group", "verification")
        }

        componentOnly = workspace("tsc", sample)
        emptySetResult = NestedBuild(componentOnly).run("gatingTest")
    }

    @AfterAll
    fun closeWorkspaces() {
        workspaces.forEach { it.close() }
    }

    // The task names listed in the "Verification tasks" section of the tasks report.
    private fun verificationTaskNames(): Set<String> =
        tasksReport.output.lineSequence()
            .dropWhile { it.trim() != "Verification tasks" }
            .drop(2) // the heading and its underline
            .takeWhile { it.isNotBlank() }
            .map { it.substringBefore(" - ").trim() }
            .toSet()

    @Test
    fun `each set's task runs exactly the class of its own package`() {
        SET_TASKS.forEach { task ->
            assertEquals(TaskOutcome.SUCCESS, setTasksResult.task(":$task")?.outcome, setTasksResult.output)
        }
        SET_CLASSES.forEach { (set, className) ->
            assertEquals(setOf(className), TestReports.resultClasses(allSets, "${set}Test"), "${set}Test")
        }
    }

    @Test
    fun `test runs every class`() {
        assertEquals(TaskOutcome.SUCCESS, setTasksResult.task(":test")?.outcome, setTasksResult.output)
        assertEquals(SET_CLASSES.values.toSet() + OUTSIDE_CLASSES, TestReports.resultClasses(allSets, "test"))
    }

    @Test
    fun `the classes outside the sets run in no set's task`() {
        SET_TASKS.forEach { task ->
            val ran = TestReports.resultClasses(allSets, task)
            OUTSIDE_CLASSES.forEach { className -> assertTrue(className !in ran, "$className ran in $task") }
        }
    }

    @Test
    fun `a set's task with no matching test passes and runs nothing`() {
        assertEquals(TaskOutcome.SUCCESS, emptySetResult.task(":gatingTest")?.outcome, emptySetResult.output)
        assertEquals(emptySet(), TestReports.resultClasses(componentOnly, "gatingTest"))
    }

    @Test
    fun `check runs no set's task`() {
        assertTrue("BUILD SUCCESSFUL" in checkDryRun.output, checkDryRun.output)
        val inCheck = SET_TASKS.filter { task -> checkDryRun.output.lineSequence().any { it.startsWith(":$task ") } }

        assertEquals(emptyList(), inCheck, "set tasks in the check dry run")
    }

    @Test
    fun `the seven set tasks and test are listed under verification`() {
        assertEquals(TaskOutcome.SUCCESS, tasksReport.task(":tasks")?.outcome, tasksReport.output)
        val listed = verificationTaskNames()

        (SET_TASKS + "test").forEach { name -> assertTrue(name in listed, "$name is not listed under verification: $listed") }
    }

    private companion object {
        // The seven sets, written out: an independent oracle for BotToolsBuild.TEST_SETS.
        val SETS: List<String> = listOf("gating", "component", "integration", "deterministic", "e2e", "nonfunctional", "uat")

        val SET_TASKS: List<String> = SETS.map { "${it}Test" }

        // One class per set, in its package; the component set's is the sample's own test class.
        val SET_CLASSES: Map<String, String> = SETS.associateWith { set ->
            if (set == "component") {
                SampleProject.COMPONENT_TEST_CLASS
            } else {
                "com.spartanlabs.testing.$set.bottools.sample.${set.replaceFirstChar(Char::uppercaseChar)}SetTest"
            }
        }

        // One class in no set's package, and one in a set's package but not under its bottools segment.
        val OUTSIDE_CLASSES: List<String> = listOf("sample.UnsetTest", "com.spartanlabs.testing.component.other.NearMissTest")

        fun pathOf(className: String): String = "src/test/kotlin/${className.replace('.', '/')}.kt"

        fun testClass(className: String): String =
            //language=kotlin
            """
            package ${className.substringBeforeLast('.')}

            import kotlin.test.Test
            import kotlin.test.assertEquals

            class ${className.substringAfterLast('.')} {
                @Test
                fun runs() {
                    assertEquals(2, 1 + 1)
                }
            }
            """.trimIndent() + "\n"
    }
}
