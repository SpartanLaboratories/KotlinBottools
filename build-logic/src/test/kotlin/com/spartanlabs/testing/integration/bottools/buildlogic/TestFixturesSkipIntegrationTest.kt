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
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.TestInstance
//endregion

/**
 * Integration tests - TestKit checks of the skip `bottools.published-library` applies to the test fixtures, in a generated
 * multi-module build where one published module applies `java-test-fixtures` after the convention plugin and another applies
 * it before; one case checks that the two build scripts hold the plugins in those opposite orders. In each of the two:
 * - the fixtures compile and their jar builds, so an absent variant is not an absent fixture;
 * - the generated Gradle Module Metadata holds `apiElements`, `runtimeElements` and `sourcesElements`, no variant named
 *   `testFixtures…` and no capability named `…-test-fixtures`;
 * - the POM does not list `junit-jupiter-api`, the dependency the fixtures alone bring;
 * - `verifyNoPublishedTestFixtures` passes and writes its report;
 * - `check` passes, `detektTestFixtures` included: explicit API mode, Dokka's undocumented-declaration report and the
 *   binary-compatibility validator do not reach the fixtures' undocumented class.
 *
 * Every build runs with [NestedBuild.run], so that each test fails on its own assertion.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class TestFixturesSkipIntegrationTest {

    //region setup
    private val workspaces = mutableListOf<ProjectWorkspace>()

    private lateinit var project: ProjectWorkspace
    private lateinit var checkRun: BuildResult

    private fun workspace(label: String, sample: SampleProject): ProjectWorkspace =
        ProjectWorkspace.create(label).getOrThrow().also { workspaces += it }.also { it.write(sample).getOrThrow() }

    private fun metadataOf(module: String): ModuleMetadata =
        ModuleMetadata.parse(project.resolve("$module/build/publications/maven/module.json")).getOrThrow()

    @BeforeAll
    fun runBuilds() {
        project = workspace(
            "tfs",
            SampleProject.publishedLibraryModules("sample", AFTER, BEFORE)
                .withTestFixtures(AFTER, SampleProject.FixturesOrder.AFTER_CONVENTION)
                .withTestFixtures(BEFORE, SampleProject.FixturesOrder.BEFORE_CONVENTION),
        )
        NestedBuild(project).also { build ->
            build.run("apiDump")
            checkRun = build.run("check", "generatePomFileForMavenPublication", "testFixturesJar")
        }
    }

    @AfterAll
    fun closeWorkspaces() {
        workspaces.forEach { it.close() }
    }
    //endregion

    //region cases
    @Test
    fun `the two modules apply the two plugins in opposite orders`() {
        fun pluginIds(module: String): List<String> =
            Files.readString(project.resolve("$module/build.gradle.kts")).lines()
                .mapNotNull { line -> Regex(/*language=RegExp*/ """^    id\("([^"]+)"\)$""").find(line)?.groupValues?.get(1) }

        assertEquals(listOf("bottools.published-library", "java-test-fixtures"), pluginIds(AFTER))
        assertEquals(listOf("java-test-fixtures", "bottools.published-library"), pluginIds(BEFORE))
    }

    @Test
    fun `the fixtures exist - their jar builds`() {
        MODULES.forEach { module ->
            assertEquals(TaskOutcome.SUCCESS, checkRun.task(":$module:compileTestFixturesKotlin")?.outcome, "$module: ${checkRun.output}")
            assertEquals(TaskOutcome.SUCCESS, checkRun.task(":$module:testFixturesJar")?.outcome, "$module: ${checkRun.output}")
        }
    }

    @Test
    fun `the generated module metadata holds no test-fixtures variant`() {
        MODULES.forEach { module ->
            val names = metadataOf(module).variants.map { it.name }

            assertTrue(names.none { it.startsWith("testFixtures") }, "$module: $names")
            assertTrue(names.containsAll(listOf("apiElements", "runtimeElements", "sourcesElements")), "$module: $names")
        }
    }

    @Test
    fun `the generated module metadata holds no test-fixtures capability`() {
        MODULES.forEach { module ->
            val capabilities = metadataOf(module).variants.flatMap { it.capabilities }

            assertTrue(capabilities.none { it.split(':')[1].endsWith("-test-fixtures") }, "$module: $capabilities")
        }
    }

    @Test
    fun `the POM lists no dependency that only the fixtures bring`() {
        MODULES.forEach { module ->
            assertEquals(TaskOutcome.SUCCESS, checkRun.task(":$module:generatePomFileForMavenPublication")?.outcome, "$module: ${checkRun.output}")
            val pom = Files.readString(project.resolve("$module/build/publications/maven/pom-default.xml"))

            assertFalse("junit-jupiter-api" in pom, "$module: $pom")
        }
    }

    @Test
    fun `the fixtures check passes`() {
        MODULES.forEach { module ->
            assertEquals(TaskOutcome.SUCCESS, checkRun.task(":$module:verifyNoPublishedTestFixtures")?.outcome, "$module: ${checkRun.output}")
            val report = Files.readString(project.resolve("$module/build/reports/published-test-fixtures/verifyNoPublishedTestFixtures.txt"))

            assertTrue("no test-fixtures variant in" in report, "$module: $report")
        }
    }

    @Test
    fun `check passes with the fixtures, detektTestFixtures included`() {
        MODULES.forEach { module ->
            assertEquals(TaskOutcome.SUCCESS, checkRun.task(":$module:detektTestFixtures")?.outcome, "$module: ${checkRun.output}")
            assertEquals(TaskOutcome.SUCCESS, checkRun.task(":$module:check")?.outcome, "$module: ${checkRun.output}")
        }
    }
    //endregion

    //region fixtures
    private companion object {
        const val AFTER: String = "fixtures-after"
        const val BEFORE: String = "fixtures-before"

        // The two modules with fixtures, one per plugin order.
        val MODULES: List<String> = listOf(AFTER, BEFORE)
    }
    //endregion
}
