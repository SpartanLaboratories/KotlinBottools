package com.spartanlabs.testing.component.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import VerifyUmbrellaJavadocJar
import VerifyUmbrellaSourcesJar
//endregion

//region 2. Intended Function
import org.gradle.api.GradleException
import org.gradle.api.Project
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.util.zip.ZipEntry
import java.util.zip.ZipOutputStream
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
 * Component tests - [VerifyUmbrellaSourcesJar.verify] and [VerifyUmbrellaJavadocJar.verify] in
 * isolation, on a [ProjectBuilder] project whose directory stands for the repository root: the
 * modules' source files and the jars are written by the test. For each task: the report of a
 * passing run, a jar that lacks what a module's real source files call for (which shows the task
 * sorts the files into their modules), no source in any module, the "cannot read" failure and the
 * removal of a stale report, and the capped violation list. It starts no
 * Gradle build; the task action is called directly.
 */
class VerifyUmbrellaJarsComponentTest {

    @TempDir
    lateinit var dir: File

    // Built on first use: the temp dir is injected after construction, and it is the repository root of these tests.
    private val project: Project by lazy { ProjectBuilder.builder().withProjectDir(dir).build() }

    private val modules = listOf("bottools-core", "bottools-http", "bottools-stats")

    // Writes a module's source file under <root>/<module>/src/main/kotlin.
    private fun source(module: String, path: String): File =
        File(dir, "$module/src/main/kotlin/$path").apply { parentFile.mkdirs() }.also { it.writeText("// $path\n") }

    private fun jar(name: String, vararg entryNames: String): File =
        File(dir, name).also { file ->
            ZipOutputStream(file.outputStream()).use { zip ->
                entryNames.forEach { entryName ->
                    zip.putNextEntry(ZipEntry(entryName))
                    zip.write(byteArrayOf(0))
                    zip.closeEntry()
                }
            }
        }

    // Every module's source tree, as the umbrella's build script hands them to the tasks.
    private fun sourceTrees(modules: List<String> = this.modules) = modules.map { module -> project.fileTree("$module/src/main/kotlin") { include("**/*.kt") } } // Action receives the tree as `this` (sam-with-receiver)

    private fun sourcesTask(archive: File): VerifyUmbrellaSourcesJar =
        project.tasks.register("verifyUmbrellaSourcesJar", VerifyUmbrellaSourcesJar::class.java).get().also { task ->
            task.archive.set(archive)
            task.modules.set(modules)
            task.rootDirectory.set(project.layout.projectDirectory)
            task.sourceFiles.from(sourceTrees())
            task.report.set(project.layout.buildDirectory.file("reports/umbrella-jars/verifyUmbrellaSourcesJar.txt"))
        }

    private fun javadocTask(archive: File, modules: List<String> = this.modules): VerifyUmbrellaJavadocJar =
        project.tasks.register("verifyUmbrellaJavadocJar", VerifyUmbrellaJavadocJar::class.java).get().also { task ->
            task.archive.set(archive)
            task.modules.set(modules)
            task.rootDirectory.set(project.layout.projectDirectory)
            task.sourceFiles.from(sourceTrees(modules))
            task.report.set(project.layout.buildDirectory.file("reports/umbrella-jars/verifyUmbrellaJavadocJar.txt"))
        }

    private fun failure(action: () -> Unit): String = assertFailsWith<GradleException> { action() }.message.orEmpty()

    // bottools-core has two source files, bottools-http one, bottools-stats none.
    private fun writeSources() {
        source("bottools-core", "a/A.kt")
        source("bottools-core", "a/b/B.kt")
        source("bottools-http", "h/H.kt")
    }

    //region the sources jar's task
    @Test
    fun `a sources jar with every module's source passes and writes the one-line report`() {
        writeSources()
        val task = sourcesTask(jar("bottools-sources.jar", "META-INF/MANIFEST.MF", "a/A.kt", "a/b/B.kt", "h/H.kt"))

        task.verify()

        assertEquals("sources jar: 3 source file(s) of 2 module(s) present\n", task.report.get().asFile.readText())
    }

    @Test
    fun `a source missing from the jar fails with the task's module and the source's module and path`() {
        writeSources()
        val task = sourcesTask(jar("bottools-sources.jar", "a/A.kt", "h/H.kt"))

        val message = failure { task.verify() }

        assertTrue(message.startsWith(":verifyUmbrellaSourcesJar:"), "unexpected message: $message")
        assertTrue(message.contains("- bottools-core: a/b/B.kt is not in the sources jar"), "unexpected message: $message")
        assertFalse(task.report.get().asFile.exists(), "a failing run wrote a report")
    }

    @Test
    fun `no source in any module fails the sources jar with nothing to fold`() {
        val message = failure { sourcesTask(jar("bottools-sources.jar", "META-INF/MANIFEST.MF")).verify() }

        assertTrue(message.contains("- nothing to fold: no module has a Kotlin source file"), "unexpected message: $message")
    }

    @Test
    fun `an unreadable sources jar fails with cannot read`() {
        writeSources()
        val notAZip = File(dir, "bottools-sources.jar").apply { writeText("plain text") }

        val message = failure { sourcesTask(notAZip).verify() }

        assertTrue(message.contains("cannot read"), "unexpected message: $message")
        assertTrue(message.contains("bottools-sources.jar"), "unexpected message: $message")
    }

    @Test
    fun `more violations than the list holds are counted as and N more`() {
        (1..25).forEach { source("bottools-core", "a/C$it.kt") }

        val message = failure { sourcesTask(jar("bottools-sources.jar", "META-INF/MANIFEST.MF")).verify() }

        assertEquals(20, message.lines().count { it.startsWith("  - ") }, "unexpected message: $message")
        assertTrue(message.endsWith("\n  ... and 5 more"), "unexpected message: $message")
    }

    @Test
    fun `a failing run of the sources jar's task deletes the report of the last passing run`() {
        writeSources()
        val task = sourcesTask(jar("bottools-sources.jar", "a/A.kt"))
        val report = task.report.get().asFile.apply { parentFile.mkdirs(); writeText("stale\n") }

        failure { task.verify() }

        assertFalse(report.exists(), "the stale report survived the failing run")
    }
    //endregion

    //region the javadoc jar's task
    private val rootPages = arrayOf("index.html", "navigation.html", "styles/main.css")
    private val corePages = arrayOf("bottools-core/index.html", "bottools-core/a/index.html")
    private val httpPages = arrayOf("bottools-http/index.html", "bottools-http/h/index.html")

    @Test
    fun `a javadoc jar with the pages of every module with source passes and writes the one-line report`() {
        writeSources()
        val task = javadocTask(jar("bottools-javadoc.jar", *rootPages, *corePages, *httpPages))

        task.verify()

        assertEquals("javadoc jar: the pages of 2 module(s) present\n", task.report.get().asFile.readText())
    }

    @Test
    fun `a module with source and no pages fails with the task's module and the missing page`() {
        writeSources()
        val task = javadocTask(jar("bottools-javadoc.jar", *rootPages, *corePages))

        val message = failure { task.verify() }

        assertTrue(message.startsWith(":verifyUmbrellaJavadocJar:"), "unexpected message: $message")
        assertTrue(message.contains("- bottools-http: bottools-http/index.html is not in the javadoc jar"), "unexpected message: $message")
        assertFalse(task.report.get().asFile.exists(), "a failing run wrote a report")
    }

    @Test
    fun `no source in any module fails the javadoc jar with nothing to document`() {
        val message = failure { javadocTask(jar("bottools-javadoc.jar", *rootPages)).verify() }

        assertTrue(message.contains("- nothing to document: no module has a Kotlin source file"), "unexpected message: $message")
    }

    @Test
    fun `an unreadable javadoc jar fails with cannot read`() {
        writeSources()
        val notAZip = File(dir, "bottools-javadoc.jar").apply { writeText("plain text") }

        val message = failure { javadocTask(notAZip).verify() }

        assertTrue(message.contains("cannot read"), "unexpected message: $message")
        assertTrue(message.contains("bottools-javadoc.jar"), "unexpected message: $message")
    }

    @Test
    fun `more violations than the javadoc jar's list holds are counted as and N more`() {
        // 25 modules with source and a jar of the root pages alone: 25 missing index pages and the root-pages line.
        val manyModules = (1..25).map { "m$it" }
        manyModules.forEach { module -> source(module, "p/P.kt") }

        val message = failure { javadocTask(jar("bottools-javadoc.jar", *rootPages), manyModules).verify() }

        assertEquals(20, message.lines().count { it.startsWith("  - ") }, "unexpected message: $message")
        assertTrue(message.endsWith("\n  ... and 6 more"), "unexpected message: $message")
    }

    @Test
    fun `a failing run of the javadoc jar's task deletes the report of the last passing run`() {
        writeSources()
        val task = javadocTask(jar("bottools-javadoc.jar", *rootPages))
        val report = task.report.get().asFile.apply { parentFile.mkdirs(); writeText("stale\n") }

        failure { task.verify() }

        assertFalse(report.exists(), "the stale report survived the failing run")
    }
    //endregion
}
