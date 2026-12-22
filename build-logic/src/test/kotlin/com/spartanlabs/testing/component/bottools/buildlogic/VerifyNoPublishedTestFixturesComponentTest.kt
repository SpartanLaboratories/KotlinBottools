package com.spartanlabs.testing.component.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import BotToolsBuild
import TestFixturesScan
import VerifyNoPublishedTestFixtures
//endregion

//region 2. Intended Function
import org.gradle.api.GradleException
import org.gradle.api.InvalidUserDataException
import org.gradle.api.Project
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPublication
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
import kotlin.test.assertNotNull
import kotlin.test.assertSame
import kotlin.test.assertTrue
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * Component tests - [VerifyNoPublishedTestFixtures.verify] in isolation, on a [ProjectBuilder] project with the task's inputs
 * pointed at Gradle Module Metadata files the test writes itself: the report of a passing run (one publication and two),
 * nothing to check, a finding with the fix, the "cannot read" failure with its cause, the capped finding list and the removal
 * of a stale report. It starts no Gradle build; the task action is called directly.
 *
 * Also [BotToolsBuild.registerVerifyNoPublishedTestFixtures] on the same kind of project: the task it registers, its report,
 * that the task picks up the metadata task of a publication created after it, that it registers on a project that never
 * applied `java-test-fixtures`, and the failure of a second registration.
 */
class VerifyNoPublishedTestFixturesComponentTest {

    @TempDir
    lateinit var dir: File

    // Built on first use: the temp dir is injected after construction, and the project dir decides where the report lands.
    private val project: Project by lazy { ProjectBuilder.builder().withProjectDir(dir).build() }

    private val group = "io.github.spartanlaboratories"

    private fun variant(name: String, category: String = "library", capabilities: List<String> = emptyList()): String =
        /*language=JSON*/ """{"name": "$name", "attributes": {"org.gradle.category": "$category"}, "capabilities": [""" +
            capabilities.joinToString(", ") { """{"group": "$group", "name": "$it", "version": "1.0.0-SNAPSHOT"}""" } + "]}"

    // The three variants a published module carries once the fixtures' variants are skipped.
    private val clean: Array<String> = arrayOf(variant("apiElements"), variant("runtimeElements"), variant("sourcesElements", "documentation"))

    private fun metadata(publication: String, vararg variants: String): File =
        File(dir, "$publication/module.json").also { file ->
            file.parentFile.mkdirs()
            file.writeText(/*language=JSON*/ """{"formatVersion": "1.1", "variants": [${variants.joinToString(", ")}]}""")
        }

    private fun task(files: List<File>): VerifyNoPublishedTestFixtures =
        project.tasks.register("verifyNoPublishedTestFixtures", VerifyNoPublishedTestFixtures::class.java).get().also { task ->
            task.moduleMetadata.from(files)
            task.report.set(project.layout.buildDirectory.file("reports/published-test-fixtures/verifyNoPublishedTestFixtures.txt"))
        }

    private fun failure(task: VerifyNoPublishedTestFixtures): GradleException = assertFailsWith<GradleException> { task.verify() }

    //region the task's action
    @Test
    fun `clean metadata passes and writes the one-line report`() {
        val task = task(listOf(metadata("maven", *clean)))

        task.verify()

        assertEquals("no test-fixtures variant in 3 variant(s) of 1 metadata file(s)\n", task.report.get().asFile.readText())
    }

    @Test
    fun `the metadata of two publications is counted together`() {
        val task = task(listOf(metadata("maven", *clean), metadata("other", *clean)))

        task.verify()

        assertEquals("no test-fixtures variant in 6 variant(s) of 2 metadata file(s)\n", task.report.get().asFile.readText())
    }

    @Test
    fun `no metadata file fails with no variant to verify`() {
        val message = failure(task(emptyList())).message.orEmpty()

        assertTrue(message.contains("no variant to verify"), "unexpected message: $message")
    }

    @Test
    fun `a file whose variants list is empty fails with no variant to verify`() {
        val message = failure(task(listOf(metadata("maven")))).message.orEmpty()

        assertTrue(message.contains("no variant to verify"), "unexpected message: $message")
        assertTrue(message.contains("module.json"), "unexpected message: $message")
    }

    @Test
    fun `a finding fails with the task's path, the finding line and the fix, and writes no report`() {
        val task = task(listOf(metadata("maven", *clean, variant("testFixturesApiElements"))))

        val message = failure(task).message.orEmpty()

        assertTrue(message.startsWith(":verifyNoPublishedTestFixtures:"), "unexpected message: $message")
        assertTrue(
            message.contains("  - maven/module.json: variant 'testFixturesApiElements' is a test-fixtures variant: its name starts with testFixtures"),
            "unexpected message: $message",
        )
        assertTrue(message.contains("Test fixtures stay out of every publication."), "unexpected message: $message")
        assertTrue(message.contains("bottools.published-library skips the three variants of java-test-fixtures"), "unexpected message: $message")
        assertTrue(
            message.contains("remove whatever else publishes a variant named testFixtures… or a capability named …-test-fixtures."),
            "unexpected message: $message",
        )
        assertFalse(task.report.get().asFile.exists(), "a failing run wrote a report")
    }

    @Test
    fun `a failing run deletes the report of the last passing run`() {
        val task = task(listOf(metadata("maven", *clean, variant("extrasApiElements", capabilities = listOf("sample-test-fixtures")))))
        val report = task.report.get().asFile.apply { parentFile.mkdirs(); writeText("stale\n") }

        failure(task)

        assertFalse(report.exists(), "the stale report survived the failing run")
    }

    @Test
    fun `an unreadable file fails with cannot read and the file, with the scan's failure as the cause`() {
        val notJson = File(dir, "maven/module.json").apply { parentFile.mkdirs(); writeText("not json") }

        val failure = failure(task(listOf(notJson)))

        val message = failure.message.orEmpty()
        assertTrue(message.contains("cannot read"), "unexpected message: $message")
        assertTrue(message.contains(notJson.toString()), "unexpected message: $message")
        val scanFailure = assertNotNull(TestFixturesScan.scan(notJson).exceptionOrNull(), "the scan read a file that is not JSON")
        val cause = assertNotNull(failure.cause, "the scan's failure is not the cause")
        assertEquals(scanFailure::class, cause::class)
        assertEquals(scanFailure.message, cause.message)
    }

    @Test
    fun `exactly as many findings as the list holds are all listed, with no and N more line`() {
        val file = metadata("maven", *(1..20).map { variant("testFixtures${it}ApiElements") }.toTypedArray())

        val message = failure(task(listOf(file))).message.orEmpty()

        assertEquals(20, message.lines().count { it.startsWith("  - ") }, "unexpected message: $message")
        assertFalse(message.lines().any { it.startsWith("  ... and") }, "unexpected message: $message")
    }

    @Test
    fun `the findings of several files are listed in the order of their paths`() {
        val later = metadata("b", variant("testFixturesLaterApiElements"))
        val earlier = metadata("a", variant("testFixturesEarlierApiElements"))

        val message = failure(task(listOf(later, earlier))).message.orEmpty()

        val listed = message.lines().filter { it.startsWith("  - ") }
        assertEquals(2, listed.size, "unexpected message: $message")
        assertTrue(listed[0].startsWith("  - a/module.json: "), "unexpected message: $message")
        assertTrue(listed[1].startsWith("  - b/module.json: "), "unexpected message: $message")
    }

    @Test
    fun `more findings than the list holds are counted as and N more`() {
        val file = metadata("maven", *(1..21).map { variant("testFixtures${it}ApiElements") }.toTypedArray())

        val message = failure(task(listOf(file))).message.orEmpty()

        assertEquals(20, message.lines().count { it.startsWith("  - ") }, "unexpected message: $message")
        assertTrue(message.contains("\n  ... and 1 more\n"), "unexpected message: $message")
    }
    //endregion

    //region the registration
    @Test
    fun `the registered task is named verifyNoPublishedTestFixtures and sits in the verification group with a description`() {
        val task = BotToolsBuild.registerVerifyNoPublishedTestFixtures(project).get()

        assertEquals("verifyNoPublishedTestFixtures", task.name)
        assertEquals("verification", task.group)
        assertTrue(!task.description.isNullOrBlank(), "the task has no description")
    }

    @Test
    fun `the registered task carries a report under build reports published-test-fixtures`() {
        val task = BotToolsBuild.registerVerifyNoPublishedTestFixtures(project).get()

        assertEquals(
            project.layout.buildDirectory.file("reports/published-test-fixtures/verifyNoPublishedTestFixtures.txt").get().asFile,
            task.report.get().asFile,
        )
    }

    @Test
    fun `the registered task picks up the metadata task of a publication created after it`() {
        val task = BotToolsBuild.registerVerifyNoPublishedTestFixtures(project).get()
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
    fun `the task registers on a project that never applied java-test-fixtures`() {
        project.plugins.apply("java")

        val task = BotToolsBuild.registerVerifyNoPublishedTestFixtures(project).get()

        assertFalse(project.plugins.hasPlugin("java-test-fixtures"), "the project applied java-test-fixtures")
        assertSame(task, project.tasks.getByName("verifyNoPublishedTestFixtures"))
    }

    @Test
    fun `a second registration on the same project fails with InvalidUserDataException`() {
        BotToolsBuild.registerVerifyNoPublishedTestFixtures(project)

        val failure = assertFailsWith<InvalidUserDataException> { BotToolsBuild.registerVerifyNoPublishedTestFixtures(project) }
        assertTrue(failure.message.orEmpty().contains("verifyNoPublishedTestFixtures"), "unexpected message: ${failure.message}")
    }
    //endregion
}
