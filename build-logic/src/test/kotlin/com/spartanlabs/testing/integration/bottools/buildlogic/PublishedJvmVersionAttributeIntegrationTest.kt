package com.spartanlabs.testing.integration.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.bottools.buildlogic.ModuleMetadata
import com.spartanlabs.testing.support.bottools.buildlogic.NestedBuild
import com.spartanlabs.testing.support.bottools.buildlogic.ProjectWorkspace
import com.spartanlabs.testing.support.bottools.buildlogic.SampleProject
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.TestInstance
//endregion

/**
 * Integration tests - TestKit check that `bottools.published-library` publishes the
 * `org.gradle.jvm.version` attribute at the Java floor on the API and runtime variants of a module's
 * Gradle Module Metadata, which is what lets Gradle refuse the module to a consumer on an older Java.
 * Only the metadata file of a generated module is generated; nothing is published or signed.
 *
 * The build runs with [NestedBuild.run], so that each test fails on its own assertion, and not in the
 * set-up, while the plugin is missing.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class PublishedJvmVersionAttributeIntegrationTest {

    // The Java floor, written out: an independent oracle for BotToolsBuild.JAVA_FLOOR. It is not
    // necessarily the feature version of the JVM that runs the tests and the nested build.
    private val expectedJvmVersion: Int = 21

    private lateinit var workspace: ProjectWorkspace
    private lateinit var result: BuildResult

    @BeforeAll
    fun generateMetadata() {
        workspace = ProjectWorkspace.create("pja").getOrThrow()
        workspace.write(SampleProject.publishedLibrary("sample")).getOrThrow()
        result = NestedBuild(workspace).run(GENERATE_METADATA)
    }

    @AfterAll
    fun closeWorkspace() {
        workspace.close()
    }

    private fun publishedJvmVersion(variant: String): Result<Int> {
        assertEquals(TaskOutcome.SUCCESS, result.task(":$GENERATE_METADATA")?.outcome, result.output)
        return ModuleMetadata.parse(workspace.resolve("build/publications/maven/module.json")).mapCatching { it.jvmVersion(variant).getOrThrow() }
    }

    @Test
    fun `the API variant of the module metadata declares Java 21`() {
        assertEquals(Result.success(expectedJvmVersion), publishedJvmVersion("apiElements"))
    }

    @Test
    fun `the runtime variant of the module metadata declares Java 21`() {
        assertEquals(Result.success(expectedJvmVersion), publishedJvmVersion("runtimeElements"))
    }

    private companion object {
        // The task that writes the Gradle Module Metadata of the module's one publication, `maven`.
        const val GENERATE_METADATA: String = "generateMetadataFileForMavenPublication"
    }
}
