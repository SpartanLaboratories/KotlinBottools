package com.spartanlabs.testing.integration.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.bottools.buildlogic.ModuleMetadata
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
import kotlin.test.assertNull
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.TestInstance
//endregion

/**
 * Integration tests - TestKit checks of `verifyNoPublishedTestFixtures`, which `bottools.published-library` registers, in a
 * generated multi-module build with three published modules:
 * - `plain` applies no fixtures plugin and has no seed: the check is registered there and passes, and the module is published;
 * - `named` registers a feature named `testFixturesExtra` on a source set of its own, whose variants
 *   `testFixturesExtraApiElements` and `testFixturesExtraRuntimeElements` the by-name skip does not reach, and whose default
 *   capability does not end in `-test-fixtures`, so only the name is at fault;
 * - `capable` registers a feature named `extras` with the capability `capable-test-fixtures`, so only the capability is at
 *   fault.
 *
 * Both seeds reach the generated metadata, fail the check naming the variant or the capability, fail `check`, and hold back
 * `publishToMavenLocal`: neither module is published while `plain` is, and the metadata check passes in both, so the
 * fixtures check alone holds the two publications back. A failing check writes no report.
 *
 * Every build runs with [NestedBuild.run], so that each test fails on its own assertion.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class VerifyNoPublishedTestFixturesIntegrationTest {

    //region setup
    private val workspaces = mutableListOf<ProjectWorkspace>()

    private lateinit var project: ProjectWorkspace
    private lateinit var checkRun: BuildResult
    private lateinit var publishRun: BuildResult

    private fun workspace(label: String, sample: SampleProject): ProjectWorkspace =
        ProjectWorkspace.create(label).getOrThrow().also { workspaces += it }.also { it.write(sample).getOrThrow() }

    private fun SampleProject.appendedTo(relativePath: String, text: String): SampleProject =
        withFile(relativePath, files.getValue(relativePath) + text)

    private fun metadataOf(module: String): ModuleMetadata =
        ModuleMetadata.parse(project.resolve("$module/build/publications/maven/module.json")).getOrThrow()

    @BeforeAll
    fun runBuilds() {
        project = workspace(
            "tfk",
            SampleProject.publishedLibraryModules("sample", PLAIN, NAMED, CAPABLE)
                .appendedTo("$NAMED/build.gradle.kts", NAME_SEED)
                .appendedTo("$CAPABLE/build.gradle.kts", CAPABILITY_SEED),
        )
        NestedBuild(project).also { build ->
            build.run("apiDump")
            // With --continue: the check fails in two modules, and Gradle would stop at the first.
            checkRun = build.run("check", "--continue")
            // With --continue: the two seeded modules fail here too, and the plain one must still be published.
            publishRun = build.run("publishToMavenLocal", "--continue", "-Dmaven.repo.local=${project.resolve("m2")}")
        }
    }

    @AfterAll
    fun closeWorkspaces() {
        workspaces.forEach { it.close() }
    }
    //endregion

    //region cases
    @Test
    fun `a module that applies no fixtures plugin passes the check`() {
        assertEquals(TaskOutcome.SUCCESS, checkRun.task(":$PLAIN:$TASK")?.outcome, checkRun.output)
        assertTrue(Files.exists(project.resolve("$PLAIN/$REPORT")), "the passing check wrote no report")
        assertTrue(Files.isDirectory(project.resolve("m2/$GROUP_PATH/$PLAIN")), publishRun.output)
    }

    @Test
    fun `the seeded variants reach the module metadata past the skip`() {
        val named = metadataOf(NAMED).variants.map { it.name }
        assertTrue("testFixturesExtraApiElements" in named, "$NAMED: $named")

        val capable = metadataOf(CAPABLE).variants.flatMap { it.capabilities }
        assertTrue(capable.any { it.split(':')[1] == "$CAPABLE-test-fixtures" }, "$CAPABLE: $capable")
    }

    @Test
    fun `a variant named like the fixtures fails check, naming the variant`() {
        assertEquals(TaskOutcome.FAILED, checkRun.task(":$NAMED:$TASK")?.outcome, checkRun.output)
        assertTrue("testFixturesExtraApiElements" in checkRun.output, checkRun.output)
        assertTrue("testFixturesExtraRuntimeElements" in checkRun.output, checkRun.output)
        assertTrue("its name starts with testFixtures" in checkRun.output, checkRun.output)
    }

    @Test
    fun `a capability named like the fixtures' fails check, naming the capability`() {
        assertEquals(TaskOutcome.FAILED, checkRun.task(":$CAPABLE:$TASK")?.outcome, checkRun.output)
        assertTrue("$CAPABLE-test-fixtures" in checkRun.output, checkRun.output)
        assertTrue("its name ends with -test-fixtures" in checkRun.output, checkRun.output)
    }

    @Test
    fun `check fails and no seeded module is published`() {
        assertTrue("BUILD FAILED" in checkRun.output, checkRun.output)
        listOf(NAMED, CAPABLE).forEach { module ->
            assertEquals(TaskOutcome.FAILED, publishRun.task(":$module:$TASK")?.outcome, publishRun.output)
            assertNull(publishRun.task(":$module:publishMavenPublicationToMavenLocal"), publishRun.output)
            assertFalse(Files.exists(project.resolve("m2/$GROUP_PATH/$module")), "$module was published to Maven Local")
            // The check build before it already passed the metadata check, so the publish build may find it up to date.
            val metadataCheck = publishRun.task(":$module:verifyReleasableMetadata")?.outcome
            assertTrue(metadataCheck == TaskOutcome.SUCCESS || metadataCheck == TaskOutcome.UP_TO_DATE, "$metadataCheck: ${publishRun.output}")
        }
        assertTrue(Files.isDirectory(project.resolve("m2/$GROUP_PATH/$PLAIN")), publishRun.output)
    }

    @Test
    fun `the failing check wrote no report`() {
        listOf(NAMED, CAPABLE).forEach { module ->
            assertFalse(Files.exists(project.resolve("$module/$REPORT")), "$module: a failing check wrote a report")
        }
    }
    //endregion

    //region fixtures
    private companion object {
        const val TASK: String = "verifyNoPublishedTestFixtures"
        const val REPORT: String = "build/reports/published-test-fixtures/verifyNoPublishedTestFixtures.txt"

        // The group as a Maven Local path, written out: an independent oracle for the group of gradle.properties.
        const val GROUP_PATH: String = "io/github/spartanlaboratories"

        const val PLAIN: String = "plain"
        const val NAMED: String = "named"
        const val CAPABLE: String = "capable"

        //language=kotlin
        val NAME_SEED: String = "\n" + """
            // A feature named like the fixtures, on a source set of its own, that the java component publishes: the by-name skip does not reach it.
            val featureSources = the<JavaPluginExtension>().sourceSets.create("testFixturesExtra")
            the<JavaPluginExtension>().registerFeature("testFixturesExtra") {
                usingSourceSet(featureSources)
            }
            """.trimIndent() + "\n"

        //language=kotlin
        val CAPABILITY_SEED: String = "\n" + """
            // A feature of another name that carries the fixtures' capability: the by-name skip does not reach it.
            val featureSources = the<JavaPluginExtension>().sourceSets.create("extras")
            the<JavaPluginExtension>().registerFeature("extras") {
                usingSourceSet(featureSources)
                capability(project.group.toString(), "${'$'}{project.name}-test-fixtures", project.version.toString())
            }
            """.trimIndent() + "\n"
    }
    //endregion
}
