package com.spartanlabs.testing.component.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import BotToolsBuild
import VerifyReleasableMetadata
//endregion

//region 2. Intended Function
import org.gradle.api.GradleException
import org.gradle.api.InvalidUserDataException
import org.gradle.api.Project
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPublication
import org.gradle.api.tasks.TaskProvider
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * Component tests - [VerifyReleasableMetadata.verify] in isolation, on a [ProjectBuilder] project
 * with the task's inputs pointed at Gradle Module Metadata files the test writes itself: the report
 * of a passing run (one publication and two), nothing to check, a violation, the pins, the release
 * tag, the "cannot read" failure, the capped violation list and the removal of a stale report. It
 * starts no Gradle build; the task action is called directly.
 *
 * Also [BotToolsBuild.registerVerifyReleasableMetadata] on the same kind of project: the task it
 * registers, the version it takes from the project, the tag it takes from the Gradle property
 * `bottools.releaseTag`, that the task picks up the metadata task of a publication created after
 * it, and the failure of a second registration.
 */
class VerifyReleasableMetadataComponentTest {

    @TempDir
    lateinit var dir: File

    // Built on first use: the temp dir is injected after construction, and the project dir decides where the report lands.
    private val project: Project by lazy { ProjectBuilder.builder().withProjectDir(dir).build() }

    private val group = "io.github.spartanlaboratories"
    private val core = "$group:bottools-core"

    // One entry of a variant's dependencies or dependencyConstraints list, with the version fields given.
    private fun entry(coordinates: String, requires: String? = null, strictly: String? = null): String {
        val (entryGroup, entryModule) = coordinates.split(':')
        val version = listOfNotNull(requires?.let { """"requires": "$it"""" }, strictly?.let { """"strictly": "$it"""" }).joinToString(", ")
        return /*language=JSON*/ """{"group": "$entryGroup", "module": "$entryModule", "version": {$version}}"""
    }

    private fun variant(name: String, usage: String, category: String = "library", dependencies: List<String> = emptyList()): String =
        /*language=JSON*/ """{"name": "$name", "attributes": {"org.gradle.usage": "$usage", "org.gradle.category": "$category"}, """ +
            """"dependencies": [${dependencies.joinToString(", ")}], "dependencyConstraints": []}"""

    // The two library variants of a JVM module, with the same dependencies in both.
    private fun libraryVariants(vararg dependencies: String): Array<String> =
        arrayOf(variant("apiElements", "java-api", dependencies = dependencies.toList()), variant("runtimeElements", "java-runtime", dependencies = dependencies.toList()))

    private fun metadata(publication: String, componentVersion: String, vararg variants: String): File =
        File(dir, "$publication/module.json").also { file ->
            file.parentFile.mkdirs()
            file.writeText(
                /*language=JSON*/ """{"formatVersion": "1.1", "component": {"group": "$group", "module": "bottools", "version": "$componentVersion"}, """ +
                    """"variants": [${variants.joinToString(", ")}]}""",
            )
        }

    private fun task(
        files: List<File>,
        version: String = "1.0.0",
        pins: Map<String, String> = emptyMap(),
        tag: String? = null,
    ): VerifyReleasableMetadata =
        project.tasks.register("verifyReleasableMetadata", VerifyReleasableMetadata::class.java).get().also { task ->
            task.moduleMetadata.from(files)
            task.publishedVersion.set(version)
            task.strictEdges.set(pins)
            tag?.let { task.releaseTag.set(it) }
            task.report.set(project.layout.buildDirectory.file("reports/releasable-metadata/verifyReleasableMetadata.txt"))
        }

    private fun failure(task: VerifyReleasableMetadata): String = assertFailsWith<GradleException> { task.verify() }.message.orEmpty()

    //region the task's action
    @Test
    fun `clean metadata passes and writes the one-line report`() {
        val task = task(listOf(metadata("maven", "1.0.0", *libraryVariants())))

        task.verify()

        assertEquals("verified 2 library variant(s) in 1 metadata file(s) at 1.0.0\n", task.report.get().asFile.readText())
    }

    @Test
    fun `the metadata of two publications is counted together`() {
        val task = task(listOf(metadata("maven", "1.0.0", *libraryVariants()), metadata("other", "1.0.0", *libraryVariants())))

        task.verify()

        assertEquals("verified 4 library variant(s) in 2 metadata file(s) at 1.0.0\n", task.report.get().asFile.readText())
    }

    @Test
    fun `no metadata file fails with no library variant to verify`() {
        val message = failure(task(emptyList()))

        assertTrue(message.contains("no library variant to verify"), "unexpected message: $message")
    }

    @Test
    fun `metadata without a library variant fails with no library variant to verify`() {
        val sourcesOnly = metadata("maven", "1.0.0", variant("sourcesElements", "java-runtime", category = "documentation"))

        val message = failure(task(listOf(sourcesOnly)))

        assertTrue(message.contains("no library variant to verify"), "unexpected message: $message")
        assertTrue(message.contains("module.json"), "unexpected message: $message")
    }

    @Test
    fun `a violation fails with the task's module and the line, and writes no report`() {
        val snapshot = metadata("maven", "1.0.0", *libraryVariants(entry("com.example:lib", requires = "1.1.0-SNAPSHOT")))
        val task = task(listOf(snapshot))

        val message = failure(task)

        assertTrue(message.startsWith(":verifyReleasableMetadata:"), "unexpected message: $message")
        assertTrue(
            message.contains("- maven/module.json: variant 'apiElements' asks for com.example:lib at 1.1.0-SNAPSHOT, a snapshot, for the release 1.0.0"),
            "unexpected message: $message",
        )
        assertFalse(task.report.get().asFile.exists(), "a failing run wrote a report")
    }

    @Test
    fun `the pins set on the task reach the scan`() {
        val plain = metadata("maven", "1.0.0", *libraryVariants(entry(core, requires = "1.0.0")))

        val message = failure(task(listOf(plain), pins = mapOf(core to "1.0.0")))

        assertTrue(message.contains("- maven/module.json: variant 'apiElements' asks for $core without strictly 1.0.0"), "unexpected message: $message")
        assertTrue(message.contains("- maven/module.json: variant 'runtimeElements' asks for $core without strictly 1.0.0"), "unexpected message: $message")
    }

    @Test
    fun `a release tag of another version fails`() {
        val message = failure(task(listOf(metadata("maven", "1.0.0", *libraryVariants())), tag = "v1.0.1"))

        assertTrue(message.contains("- the release tag v1.0.1 is not the published version 1.0.0"), "unexpected message: $message")
    }

    @Test
    fun `a release tag of the published version passes`() {
        val task = task(listOf(metadata("maven", "1.0.0", *libraryVariants())), tag = "v1.0.0")

        task.verify()

        assertTrue(task.report.get().asFile.exists(), "a passing run wrote no report")
    }

    @Test
    fun `an unreadable file fails with cannot read`() {
        val notJson = File(dir, "maven/module.json").apply { parentFile.mkdirs(); writeText("not json") }

        val message = failure(task(listOf(notJson)))

        assertTrue(message.contains("cannot read"), "unexpected message: $message")
        assertTrue(message.contains("module.json"), "unexpected message: $message")
    }

    @Test
    fun `more violations than the list holds are counted as and N more`() {
        val snapshots = (1..25).map { entry("com.example:lib$it", requires = "1.0.0-SNAPSHOT") }
        val file = metadata("maven", "1.0.0", variant("apiElements", "java-api", dependencies = snapshots))

        val message = failure(task(listOf(file)))

        assertEquals(20, message.lines().count { it.startsWith("  - ") }, "unexpected message: $message")
        assertTrue(message.endsWith("\n  ... and 5 more"), "unexpected message: $message")
    }

    @Test
    fun `a failing run deletes the report of the last passing run`() {
        val snapshot = metadata("maven", "1.0.0", *libraryVariants(entry("com.example:lib", requires = "1.1.0-SNAPSHOT")))
        val task = task(listOf(snapshot))
        val report = task.report.get().asFile.apply { parentFile.mkdirs(); writeText("stale\n") }

        failure(task)

        assertFalse(report.exists(), "the stale report survived the failing run")
    }
    //endregion

    //region the registration
    // The version is set first, as the convention plugin sets it before it registers the task.
    private fun register(version: String = "1.0.0"): TaskProvider<VerifyReleasableMetadata> {
        project.version = version
        return BotToolsBuild.registerVerifyReleasableMetadata(project)
    }

    @Test
    fun `the registered task is named verifyReleasableMetadata and sits in the verification group`() {
        val task = register().get()

        assertEquals("verifyReleasableMetadata", task.name)
        assertEquals("verification", task.group)
    }

    @Test
    fun `the registered task carries the project's version, no pins, no tag and a report under build reports`() {
        val task = register("1.2.3").get()

        assertEquals("1.2.3", task.publishedVersion.get())
        assertEquals(emptyMap(), task.strictEdges.get())
        assertFalse(task.releaseTag.isPresent, "a tag is set: ${task.releaseTag.orNull}")
        assertEquals(
            project.layout.buildDirectory.file("reports/releasable-metadata/verifyReleasableMetadata.txt").get().asFile,
            task.report.get().asFile,
        )
    }

    @Test
    fun `the registered task takes its tag from the Gradle property bottools releaseTag`() {
        // Written before the project is built: a project reads its Gradle properties when it is created.
        File(dir, "gradle.properties").writeText("bottools.releaseTag=v1.0.0\n")

        val task = register().get()

        assertEquals("v1.0.0", task.releaseTag.get())
    }

    @Test
    fun `the registered task picks up the metadata task of a publication created after it`() {
        val task = register().get()
        project.plugins.apply("java")
        project.plugins.apply("maven-publish")
        project.extensions.getByType(PublishingExtension::class.java).publications
            .create("mavenJava", MavenPublication::class.java) { from(project.components.getByName("java")) } // Action receives the publication as `this` (sam-with-receiver)

        assertEquals(
            setOf(project.layout.buildDirectory.file("publications/mavenJava/module.json").get().asFile),
            task.moduleMetadata.files,
        )
    }

    @Test
    fun `a second registration on the same project fails with InvalidUserDataException`() {
        register()

        val failure = assertFailsWith<InvalidUserDataException> { register() }
        assertTrue(failure.message.orEmpty().contains("verifyReleasableMetadata"), "unexpected message: ${failure.message}")
    }
    //endregion
}
