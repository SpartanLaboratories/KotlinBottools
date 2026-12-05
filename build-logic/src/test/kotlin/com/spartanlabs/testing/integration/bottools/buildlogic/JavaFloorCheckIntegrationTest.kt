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
import java.util.jar.JarEntry
import java.util.jar.JarOutputStream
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
 * Integration tests - TestKit checks of `verifyJavaFloor`, which `bottools.published-library` joins to
 * `check`: nothing a consumer receives is above the Java 21 floor. In a generated published module:
 * - a module within the floor passes the whole of `check` and writes the task's report;
 * - a runtime dependency jar holding a class above the floor fails `check` at `verifyJavaFloor`, the
 *   message names the jar entry and its version, and no report is written.
 *
 * The module's own classes above the floor, and a library variant that declares another Java version,
 * cannot be produced through the convention, which sets the toolchain, the JVM target and the attribute;
 * the component tests cover those failure paths, and `PublishedJvmVersionAttributeIntegrationTest` the
 * attribute a real build publishes.
 *
 * The jar above the floor is written by the test: one class entry holding only a class-file header of
 * major 66 (Java 22), which is all the check reads. It is a `runtimeOnly` dependency, on the runtime
 * classpath the check reads and off the compile classpath, whose readers would reject a header-only
 * class before the check runs. Each module runs `apiDump` in a build of its own first,
 * because `check` also runs `apiCheck`. The failing module's `check` runs with `--continue`, so the floor
 * check runs whatever else fails. Every build runs with [NestedBuild.run].
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class JavaFloorCheckIntegrationTest {

    private val workspaces = mutableListOf<ProjectWorkspace>()

    private lateinit var within: ProjectWorkspace
    private lateinit var withinCheck: BuildResult
    private lateinit var above: ProjectWorkspace
    private lateinit var aboveCheck: BuildResult

    private fun workspace(label: String, sample: SampleProject): ProjectWorkspace =
        ProjectWorkspace.create(label).getOrThrow().also { workspaces += it }.also { it.write(sample).getOrThrow() }

    // Writes the dump in a build of its own, then runs check with the given extra arguments.
    private fun checkOf(workspace: ProjectWorkspace, vararg arguments: String): BuildResult =
        NestedBuild(workspace).let { build ->
            build.run("apiDump")
            build.run("check", *arguments)
        }

    // A jar with one class entry whose header is the magic number, minor 0 and the given major version.
    private fun writeJarWithClassOfMajor(workspace: ProjectWorkspace, major: Int) {
        val jar = workspace.resolve(DEPENDENCY_JAR)
        Files.createDirectories(jar.parent)
        JarOutputStream(Files.newOutputStream(jar)).use { out ->
            out.putNextEntry(JarEntry(DEPENDENCY_CLASS))
            out.write(byteArrayOf(0xCA.toByte(), 0xFE.toByte(), 0xBA.toByte(), 0xBE.toByte(), 0, 0, (major shr 8).toByte(), major.toByte()))
            out.closeEntry()
        }
    }

    @BeforeAll
    fun runChecks() {
        val sample = SampleProject.publishedLibrary("sample")

        within = workspace("jfw", sample)
        withinCheck = checkOf(within)

        above = workspace(
            "jfa",
            sample.withFile("build.gradle.kts", sample.files.getValue("build.gradle.kts") + "\ndependencies {\n    runtimeOnly(files(\"$DEPENDENCY_JAR\"))\n}\n"),
        )
        writeJarWithClassOfMajor(above, major = 66)
        aboveCheck = checkOf(above, "--continue")
    }

    @AfterAll
    fun closeWorkspaces() {
        workspaces.forEach { it.close() }
    }

    @Test
    fun `a module within the floor passes the whole of check`() {
        assertEquals(TaskOutcome.SUCCESS, withinCheck.task(":$TASK")?.outcome, withinCheck.output)
        assertEquals(TaskOutcome.SUCCESS, withinCheck.task(":check")?.outcome, withinCheck.output)
    }

    @Test
    fun `a passing check writes its report`() {
        assertEquals(TaskOutcome.SUCCESS, withinCheck.task(":$TASK")?.outcome, withinCheck.output)
        val report = within.resolve(REPORT)

        assertTrue(Files.isRegularFile(report), "no report")
        assertTrue(Files.readString(report).startsWith("java floor 21 (class-file major <= 65): "), Files.readString(report))
    }

    @Test
    fun `a dependency class above the floor fails check at the floor check`() {
        assertEquals(TaskOutcome.FAILED, aboveCheck.task(":$TASK")?.outcome, aboveCheck.output)
        assertTrue("BUILD FAILED" in aboveCheck.output, aboveCheck.output)
    }

    @Test
    fun `the failure names the jar entry and its version`() {
        assertEquals(TaskOutcome.FAILED, aboveCheck.task(":$TASK")?.outcome, aboveCheck.output)

        assertTrue(
            "too-new.jar!$DEPENDENCY_CLASS: class-file major 66 (Java 22), above 65 (Java 21)" in aboveCheck.output,
            aboveCheck.output,
        )
    }

    @Test
    fun `a failing check writes no report`() {
        assertEquals(TaskOutcome.FAILED, aboveCheck.task(":$TASK")?.outcome, aboveCheck.output)

        assertFalse(Files.exists(above.resolve(REPORT)), "a report was written by a failing check")
    }

    private companion object {
        const val TASK: String = "verifyJavaFloor"
        const val REPORT: String = "build/reports/java-floor/$TASK.txt"

        const val DEPENDENCY_JAR: String = "libs/too-new.jar"
        const val DEPENDENCY_CLASS: String = "sample/TooNew.class"
    }
}
