package com.spartanlabs.testing.integration.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.bottools.buildlogic.JarClasses
import com.spartanlabs.testing.support.bottools.buildlogic.NestedBuild
import com.spartanlabs.testing.support.bottools.buildlogic.ProjectWorkspace
import com.spartanlabs.testing.support.bottools.buildlogic.SampleProject
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.streams.asSequence
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.TestInstance
//endregion

/**
 * Integration tests - TestKit checks of the Dokka convention in `bottools.published-library`. In a
 * generated module:
 * - a documented module compiled against `kotlin-stdlib` 2.5.0-RC passes `dokkaGeneratePublicationHtml`
 *   under `failOnWarning`, and its publication carries the theme, the footer and a source link into the
 *   repository on GitHub;
 * - the module's javadoc jar holds that publication;
 * - every Dokka source set analyses at language and API version 2.5;
 * - an undocumented public class fails the task and `check`, a broken KDoc link fails the task, and a
 *   missing theme file, the stylesheet or the logo, fails it with `NoSuchFileException`.
 *
 * Each case builds in its own workspace; nothing is published or signed. Every build runs with
 * [NestedBuild.run], so that each test fails on its own assertion.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class DokkaConventionIntegrationTest {

    //region setup
    private val workspaces = mutableListOf<ProjectWorkspace>()

    private lateinit var documented: ProjectWorkspace
    private lateinit var documentedRun: BuildResult
    private lateinit var javadocJarRun: BuildResult
    private lateinit var printRun: BuildResult
    private lateinit var undocumentedRun: BuildResult
    private lateinit var undocumentedCheck: BuildResult
    private lateinit var brokenLinkRun: BuildResult
    private lateinit var missingStylesheetRun: BuildResult
    private lateinit var missingLogoRun: BuildResult

    private fun workspace(label: String, sample: SampleProject): ProjectWorkspace =
        ProjectWorkspace.create(label).getOrThrow().also { workspaces += it }.also { it.write(sample).getOrThrow() }

    @BeforeAll
    fun runDokka() {
        val sample = SampleProject.publishedLibrary("sample")

        documented = workspace("dkd", sample.withFile("build.gradle.kts", sample.files.getValue("build.gradle.kts") + PRINT_DOKKA_SOURCE_SETS))
        NestedBuild(documented).also { build ->
            documentedRun = build.run(TASK)
            javadocJarRun = build.run(JAVADOC_JAR_TASK)
            // The printing task reads the Dokka extension at execution, which the configuration cache does not allow.
            printRun = build.run("printDokkaSourceSets", "--no-configuration-cache")
        }

        NestedBuild(workspace("dku", sample.withFile("src/main/kotlin/sample/Undocumented.kt", UNDOCUMENTED))).also { build ->
            undocumentedRun = build.run(TASK)
            // apiCheck is part of check and fails while no dump exists, so the dump is written first.
            build.run("apiDump")
            undocumentedCheck = build.run("check", "--continue")
        }

        brokenLinkRun = NestedBuild(workspace("dkb", sample.withFile("src/main/kotlin/sample/Broken.kt", BROKEN_LINK))).run(TASK)
        missingStylesheetRun = NestedBuild(workspace("dks", sample.withoutFile(STYLESHEET))).run(TASK)
        missingLogoRun = NestedBuild(workspace("dkl", sample.withoutFile(LOGO))).run(TASK)
    }

    @AfterAll
    fun closeWorkspaces() {
        workspaces.forEach { it.close() }
    }
    //endregion

    //region cases
    // The paths of the regular files under root, relative to it, with forward slashes.
    private fun filesUnder(root: Path): List<String> =
        Files.walk(root).use { paths ->
            paths.asSequence().filter { Files.isRegularFile(it) }.map { root.relativize(it).toString().replace('\\', '/') }.toList()
        }

    @Test
    fun `a documented module passes under failOnWarning`() {
        assertEquals(TaskOutcome.SUCCESS, documentedRun.task(":$TASK")?.outcome, documentedRun.output)
    }

    @Test
    fun `the publication carries the theme, the footer and a source link into the repository`() {
        assertEquals(TaskOutcome.SUCCESS, documentedRun.task(":$TASK")?.outcome, documentedRun.output)
        val output = documented.resolve("build/dokka/html")
        listOf("index.html", "styles/dokka-styles.css", "images/spartan-laboratories-logo.png").forEach { name ->
            assertTrue(Files.isRegularFile(output.resolve(name)), "$name is not in the publication")
        }

        val files = filesUnder(output)
        val greeterPage = assertNotNull(files.firstOrNull { it.endsWith("sample/-greeter/index.html") }, "no page of sample.Greeter: $files")
        val page = Files.readString(output.resolve(greeterPage))
        assertTrue(SOURCE_LINK in page, "the Greeter page has no source link starting $SOURCE_LINK:\n$page")
        assertTrue(FOOTER in page, "the Greeter page has no footer $FOOTER:\n$page")
    }

    @Test
    fun `the javadoc jar holds the publication`() {
        assertEquals(TaskOutcome.SUCCESS, javadocJarRun.task(":$JAVADOC_JAR_TASK")?.outcome, javadocJarRun.output)
        val libs = documented.resolve("build/libs")
        val jars = filesUnder(libs).filter { it.endsWith("-javadoc.jar") }
        assertEquals(1, jars.size, "not one javadoc jar in build/libs: $jars")

        val entries = JarClasses.entries(libs.resolve(jars.single())).getOrThrow()
        assertTrue("index.html" in entries, "index.html is not in the javadoc jar: $entries")
        assertTrue(entries.any { it.endsWith("sample/-greeter/index.html") }, "no page of sample.Greeter in the javadoc jar: $entries")
    }

    @Test
    fun `every Dokka source set analyses at language and API version 2_5`() {
        assertEquals(TaskOutcome.SUCCESS, printRun.task(":printDokkaSourceSets")?.outcome, printRun.output)
        val sourceSets = printRun.output.lines().filter { it.startsWith(SOURCE_SET_LINE) }.map { it.removePrefix(SOURCE_SET_LINE).split(' ') }

        assertTrue(sourceSets.any { it.first() == "main" }, printRun.output)
        sourceSets.forEach { (name, languageVersion, apiVersion) ->
            assertEquals("2.5" to "2.5", languageVersion to apiVersion, "source set $name")
        }
    }

    @Test
    fun `an undocumented public class fails the task and check`() {
        assertEquals(TaskOutcome.FAILED, undocumentedRun.task(":$TASK")?.outcome, undocumentedRun.output)
        assertTrue("Undocumented:" in undocumentedRun.output, undocumentedRun.output)
        assertEquals(TaskOutcome.FAILED, undocumentedCheck.task(":$TASK")?.outcome, undocumentedCheck.output)
        assertTrue("BUILD FAILED" in undocumentedCheck.output, undocumentedCheck.output)
    }

    @Test
    fun `a broken KDoc link fails the task`() {
        assertEquals(TaskOutcome.FAILED, brokenLinkRun.task(":$TASK")?.outcome, brokenLinkRun.output)
        assertTrue("Couldn't resolve link" in brokenLinkRun.output, brokenLinkRun.output)
    }

    @Test
    fun `a missing stylesheet fails the task`() {
        assertEquals(TaskOutcome.FAILED, missingStylesheetRun.task(":$TASK")?.outcome, missingStylesheetRun.output)
        assertTrue("NoSuchFileException" in missingStylesheetRun.output, missingStylesheetRun.output)
    }

    @Test
    fun `a missing logo fails the task`() {
        assertEquals(TaskOutcome.FAILED, missingLogoRun.task(":$TASK")?.outcome, missingLogoRun.output)
        assertTrue("NoSuchFileException" in missingLogoRun.output, missingLogoRun.output)
    }
    //endregion

    //region fixtures
    private companion object {
        const val TASK: String = "dokkaGeneratePublicationHtml"

        // The task the Maven publishing plugin registers for a Dokka javadoc jar.
        const val JAVADOC_JAR_TASK: String = "dokkaJavadocJar"

        const val STYLESHEET: String = "docs/dokka/styles/dokka-styles.css"
        const val LOGO: String = "docs/brand/spartan-laboratories-logo.png"

        const val SOURCE_LINK: String =
            "href=\"https://github.com/SpartanLaboratories/KotlinBottools/blob/main/sample/src/main/kotlin/sample/Greeter.kt#L"
        //language=HTML
        const val FOOTER: String = "<div>&copy; 2026 Spartan Laboratories</div>"

        const val SOURCE_SET_LINE: String = "bottools-dokka-source-set="

        // Prints each Dokka source set's name, language version and API version, space-separated.
        //language=kotlin
        val PRINT_DOKKA_SOURCE_SETS: String = "\n" + """
            tasks.register("printDokkaSourceSets") {
                doLast {
                    dokka.dokkaSourceSets.forEach { sourceSet ->
                        println("$SOURCE_SET_LINE" + sourceSet.name + " " + sourceSet.languageVersion.orNull + " " + sourceSet.apiVersion.orNull)
                    }
                }
            }
            """.trimIndent() + "\n"

        //language=kotlin
        val UNDOCUMENTED: String = """
            package sample

            public class Undocumented
            """.trimIndent() + "\n"

        //language=kotlin
        val BROKEN_LINK: String = """
            package sample

            /** Links [missing]. */
            public fun broken() {}
            """.trimIndent() + "\n"
    }
    //endregion
}
