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
 * Integration tests - TestKit checks of the umbrella's strict pins and of `verifyReleasableMetadata`,
 * which `bottools.published-library` registers, in a generated umbrella-shaped build: two published
 * modules and an umbrella that depends on each with `api` and pins each with a `strictly` constraint, as
 * the repository's umbrella does. In it:
 * - the umbrella's published Gradle Module Metadata carries each pin as `strictly` in
 *   `dependencyConstraints[]` of both library variants, while its `dependencies[]` keep a plain `requires`;
 * - the umbrella's POM carries no `strictly` and has a `dependencyManagement` block;
 * - every module's metadata carries a plain `requires` edge to `kotlin-stdlib` at the build's Kotlin version;
 * - `verifyReleasableMetadata` passes.
 *
 * It fails when a pin is declared with `require` instead of `strictly`, and then `publishToMavenLocal`
 * publishes no umbrella, because every publish task waits for the check. It also fails at a release version
 * whose metadata asks for a `-SNAPSHOT` version, and when the release tag given with
 * `-Pbottools.releaseTag` is not the published version. The plugin fixes a module's published coordinates
 * to the build's shared version, so the release version is given to the check alone; the module stays at the
 * snapshot version, and the check reports that mismatch beside the snapshot it asks for.
 *
 * Every build runs with [NestedBuild.run], so that each test fails on its own assertion.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ReleasableMetadataIntegrationTest {

    //region setup
    private val workspaces = mutableListOf<ProjectWorkspace>()

    private lateinit var pinned: ProjectWorkspace
    private lateinit var pinnedRun: BuildResult
    private lateinit var tagRun: BuildResult
    private lateinit var plainConstraint: ProjectWorkspace
    private lateinit var plainConstraintPublish: BuildResult
    private lateinit var releaseRun: BuildResult

    private fun workspace(label: String, sample: SampleProject): ProjectWorkspace =
        ProjectWorkspace.create(label).getOrThrow().also { workspaces += it }.also { it.write(sample).getOrThrow() }

    private fun umbrellaBuild(umbrellaScript: String): SampleProject =
        SampleProject.publishedLibraryModules("sample", *MODULES.toTypedArray(), UMBRELLA)
            .withFile("$LIBRARY/src/main/kotlin/sample/library/Greeter.kt", GREETER)
            .withFile("$UMBRELLA/build.gradle.kts", umbrellaScript)

    private fun metadataOf(workspace: ProjectWorkspace, module: String): ModuleMetadata =
        ModuleMetadata.parse(workspace.resolve("$module/build/publications/maven/module.json")).getOrThrow()

    @BeforeAll
    fun runBuilds() {
        pinned = workspace("rmp", umbrellaBuild(umbrellaScript(constraint = "strictly")))
        NestedBuild(pinned).also { build ->
            pinnedRun = build.run(
                "generateMetadataFileForMavenPublication",
                "generatePomFileForMavenPublication",
                ":$UMBRELLA:$TASK",
            )
            tagRun = build.run(":$UMBRELLA:$TASK", "-Pbottools.releaseTag=v9.9.9")
        }

        plainConstraint = workspace("rmr", umbrellaBuild(umbrellaScript(constraint = "require")))
        plainConstraintPublish = NestedBuild(plainConstraint)
            .run("publishToMavenLocal", "--continue", "-Dmaven.repo.local=${plainConstraint.resolve("m2")}")

        releaseRun = NestedBuild(workspace("rms", umbrellaBuild(umbrellaScript(constraint = "strictly", release = RELEASE))))
            .run(":$UMBRELLA:$TASK")
    }

    @AfterAll
    fun closeWorkspaces() {
        workspaces.forEach { it.close() }
    }
    //endregion

    //region cases
    @Test
    fun `the umbrella's metadata carries each pin as strictly in the constraints of both library variants`() {
        assertEquals(TaskOutcome.SUCCESS, pinnedRun.task(":$UMBRELLA:generateMetadataFileForMavenPublication")?.outcome, pinnedRun.output)
        val metadata = metadataOf(pinned, UMBRELLA)

        LIBRARY_VARIANTS.forEach { variantName ->
            val variant = metadata.variant(variantName).getOrThrow()
            MODULES.forEach { module ->
                val constraint = variant.dependencyConstraints.singleOrNull { it.group == GROUP && it.module == module }
                assertEquals(PIN, constraint?.strictly, "$variantName constraint on $module: ${variant.dependencyConstraints}")
                val edge = variant.dependencies.singleOrNull { it.group == GROUP && it.module == module }
                assertEquals(PIN, edge?.requires, "$variantName edge to $module: ${variant.dependencies}")
                assertNull(edge?.strictly, "$variantName edge to $module carries strictly")
            }
        }
    }

    @Test
    fun `the umbrella's POM carries no strictly and has a dependencyManagement block`() {
        assertEquals(TaskOutcome.SUCCESS, pinnedRun.task(":$UMBRELLA:generatePomFileForMavenPublication")?.outcome, pinnedRun.output)
        val pom = Files.readString(pinned.resolve("$UMBRELLA/build/publications/maven/pom-default.xml"))

        assertFalse("strictly" in pom, pom)
        assertTrue("<dependencyManagement>" in pom, pom)
    }

    @Test
    fun `every module's metadata requires the standard library at the build's Kotlin version`() {
        (MODULES + UMBRELLA).forEach { module ->
            val metadata = metadataOf(pinned, module)
            LIBRARY_VARIANTS.forEach { variantName ->
                val variant = metadata.variant(variantName).getOrThrow()
                val stdlib = variant.dependencies.singleOrNull { it.group == "org.jetbrains.kotlin" && it.module == "kotlin-stdlib" }
                assertEquals(KOTLIN_VERSION, stdlib?.requires, "$module $variantName: ${variant.dependencies}")
                assertNull(stdlib?.strictly, "$module $variantName: the standard library edge carries strictly")
            }
        }
    }

    @Test
    fun `the metadata check passes on the pinned umbrella`() {
        assertEquals(TaskOutcome.SUCCESS, pinnedRun.task(":$UMBRELLA:$TASK")?.outcome, pinnedRun.output)
    }

    @Test
    fun `a pin declared with require fails the check, and no umbrella is published`() {
        assertEquals(TaskOutcome.FAILED, plainConstraintPublish.task(":$UMBRELLA:$TASK")?.outcome, plainConstraintPublish.output)
        assertTrue("without strictly $PIN" in plainConstraintPublish.output, plainConstraintPublish.output)
        assertTrue("apiElements" in plainConstraintPublish.output, plainConstraintPublish.output)

        assertNull(plainConstraintPublish.task(":$UMBRELLA:publishMavenPublicationToMavenLocal"), plainConstraintPublish.output)
        assertFalse(
            Files.exists(plainConstraint.resolve("m2/io/github/spartanlaboratories/$UMBRELLA")),
            "the umbrella was published to Maven Local",
        )
    }

    @Test
    fun `a release version whose metadata asks for a snapshot fails the check`() {
        assertEquals(TaskOutcome.FAILED, releaseRun.task(":$UMBRELLA:$TASK")?.outcome, releaseRun.output)
        assertTrue("$GROUP:$LIBRARY at $PIN, a snapshot, for the release $RELEASE" in releaseRun.output, releaseRun.output)
        // The module itself stays at the shared snapshot version, so the check reports that mismatch as well.
        assertTrue("the component's version is $PIN, not the published $RELEASE" in releaseRun.output, releaseRun.output)
    }

    @Test
    fun `a release tag that is not the published version fails the check`() {
        assertEquals(TaskOutcome.FAILED, tagRun.task(":$UMBRELLA:$TASK")?.outcome, tagRun.output)
        assertTrue("the release tag v9.9.9 is not the published version $PIN" in tagRun.output, tagRun.output)
    }
    //endregion

    //region fixtures
    private companion object {
        const val TASK: String = "verifyReleasableMetadata"

        // The plugin's group and version, written out: independent oracles for BotToolsBuild.GROUP and VERSION.
        const val GROUP: String = "io.github.spartanlaboratories"
        const val PIN: String = "1.0.0-SNAPSHOT"
        const val RELEASE: String = "1.0.0"

        // The Kotlin version of the build: the Kotlin Gradle plugin's and the standard library's.
        const val KOTLIN_VERSION: String = "2.5.0-RC"

        const val LIBRARY: String = "library"
        const val UMBRELLA: String = "umbrella"

        // The pinned modules: one with source and one without, as the repository has both.
        val MODULES: List<String> = listOf(LIBRARY, "empty")

        val LIBRARY_VARIANTS: List<String> = listOf("apiElements", "runtimeElements")

        // The repository's umbrella script, cut to what the pins need: an api edge and a constraint per module,
        // and the check given every pin. With a release version, only the check is given it: the plugin fixes
        // every module's published coordinates to the build's shared version, which a script cannot change.
        fun umbrellaScript(constraint: String, release: String? = null): String =
            //language=kotlin
            """
            plugins {
                id("bottools.published-library")
            }

            val pin = version.toString()
            val pinned = listOf(${MODULES.joinToString { "\"$it\"" }})

            dependencies {
                pinned.forEach { m ->
                    api(project(":${'$'}m"))
                    constraints { api("${'$'}{BotToolsBuild.GROUP}:${'$'}m") { version { $constraint(pin) } } }
                }
            }

            tasks.named<VerifyReleasableMetadata>(BotToolsBuild.VERIFY_RELEASABLE_METADATA_TASK) {
                strictEdges.putAll(pinned.associate { "${'$'}{BotToolsBuild.GROUP}:${'$'}it" to pin })
            }
            """.trimIndent() + "\n" + (release?.let { releaseOverride(it) } ?: "")

        fun releaseOverride(release: String): String =
            //language=kotlin
            "\n" + """
            tasks.named<VerifyReleasableMetadata>(BotToolsBuild.VERIFY_RELEASABLE_METADATA_TASK) {
                publishedVersion.set("$release")
            }
            """.trimIndent() + "\n"

        //language=kotlin
        val GREETER: String = """
            package sample.library

            /** Greets by name. */
            public class Greeter {
                /** Returns the greeting for [name]. */
                public fun greet(name: String): String = "Hello, " + name
            }
            """.trimIndent() + "\n"
    }
    //endregion
}
