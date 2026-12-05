package com.spartanlabs.testing.component.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import VerifyNoLoggingBackend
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
 * Component tests - [VerifyNoLoggingBackend.verify] in isolation, on a [ProjectBuilder] project with
 * the task's inputs pointed at jars the test writes itself: the report of a passing run (an empty
 * classpath and a clean one), a backend found by content and by module name, a file with no module
 * coordinates, a replaced barred list, the "cannot read" failure, the capped finding list and the
 * removal of a stale report. It starts no Gradle build and resolves no configuration; the task action
 * is called directly. The task's registration, over a resolved runtime classpath, is covered by
 * `VerifyNoLoggingBackendRegistrationIntegrationTest`.
 */
class VerifyNoLoggingBackendComponentTest {

    @TempDir
    lateinit var dir: File

    // Built on first use: the temp dir is injected after construction, and the project dir decides where the report lands.
    private val project: Project by lazy {
        ProjectBuilder.builder().withProjectDir(dir).build()
    }

    private val slf4j2Provider = "META-INF/services/org.slf4j.spi.SLF4JServiceProvider"
    private val slf4j1Binder = "org/slf4j/impl/StaticLoggerBinder.class"

    private fun jar(name: String, vararg entryNames: String): File =
        File(dir, name).also { file ->
            file.parentFile.mkdirs()
            ZipOutputStream(file.outputStream()).use { zip ->
                entryNames.forEach { entryName ->
                    zip.putNextEntry(ZipEntry(entryName))
                    zip.write(byteArrayOf(0))
                    zip.closeEntry()
                }
            }
        }

    private fun task(files: List<File>, coordinates: Map<String, String> = emptyMap()): VerifyNoLoggingBackend =
        project.tasks.register("verifyNoLoggingBackend", VerifyNoLoggingBackend::class.java).get().also { task ->
            task.files.from(files)
            task.coordinates.set(coordinates)
            task.report.set(project.layout.buildDirectory.file("reports/logging-backend/verifyNoLoggingBackend.txt"))
        }

    private fun failure(task: VerifyNoLoggingBackend): String = assertFailsWith<GradleException> { task.verify() }.message.orEmpty()

    //region the task's action
    @Test
    fun `an empty classpath passes and writes the one-line report`() {
        val task = task(emptyList())

        task.verify()

        assertEquals("no logging backend on the runtime classpath: 0 artifact(s) checked\n", task.report.get().asFile.readText())
    }

    @Test
    fun `a classpath of an api and a bridge passes and the report counts its artifacts`() {
        val task = task(
            listOf(jar("slf4j-api-2.0.19.jar", "org/slf4j/Logger.class"), jar("jul-to-slf4j-2.0.19.jar", "org/slf4j/bridge/SLF4JBridgeHandler.class")),
            mapOf("slf4j-api-2.0.19.jar" to "org.slf4j:slf4j-api:2.0.19", "jul-to-slf4j-2.0.19.jar" to "org.slf4j:jul-to-slf4j:2.0.19"),
        )

        task.verify()

        assertEquals("no logging backend on the runtime classpath: 2 artifact(s) checked\n", task.report.get().asFile.readText())
    }

    @Test
    fun `a provider jar fails with the task's module, the jar, its coordinates, the rule and the fix`() {
        val task = task(
            listOf(jar("slf4j-api-2.0.19.jar", "org/slf4j/Logger.class"), jar("logback-classic-1.6.7.jar", slf4j2Provider)),
            mapOf("slf4j-api-2.0.19.jar" to "org.slf4j:slf4j-api:2.0.19", "logback-classic-1.6.7.jar" to "ch.qos.logback:logback-classic:1.6.7"),
        )

        val message = failure(task)

        assertTrue(message.startsWith(":verifyNoLoggingBackend:"), "unexpected message: $message")
        assertTrue(
            message.contains("- logback-classic-1.6.7.jar (ch.qos.logback:logback-classic:1.6.7): holds $slf4j2Provider"),
            "unexpected message: $message",
        )
        assertTrue(message.contains("testRuntimeOnly"), "unexpected message: $message")
        assertFalse(message.contains("slf4j-api"), "a clean artifact is named: $message")
    }

    @Test
    fun `a barred module with a clean jar fails`() {
        val task = task(
            listOf(jar("logback-core-1.6.7.jar", "ch/qos/logback/core/Appender.class")),
            mapOf("logback-core-1.6.7.jar" to "ch.qos.logback:logback-core:1.6.7"),
        )

        val message = failure(task)

        assertTrue(
            message.contains("- logback-core-1.6.7.jar (ch.qos.logback:logback-core:1.6.7): is the barred module ch.qos.logback:logback-core"),
            "unexpected message: $message",
        )
    }

    @Test
    fun `a provider jar with no coordinates fails and says no module coordinates`() {
        val task = task(listOf(jar("binding.jar", slf4j1Binder)))

        val message = failure(task)

        assertTrue(message.contains("- binding.jar (no module coordinates): holds $slf4j1Binder"), "unexpected message: $message")
    }

    @Test
    fun `a barred list set on the task replaces the default one`() {
        val task = task(
            listOf(jar("logback-core-1.6.7.jar", "ch/qos/logback/core/Appender.class"), jar("own-backend-1.0.0.jar", "b/Backend.class")),
            mapOf("logback-core-1.6.7.jar" to "ch.qos.logback:logback-core:1.6.7", "own-backend-1.0.0.jar" to "com.example:own-backend:1.0.0"),
        )
        task.barredModules.set(setOf("com.example:own-backend"))

        val message = failure(task)

        assertTrue(message.contains("is the barred module com.example:own-backend"), "unexpected message: $message")
        assertFalse(message.contains("logback-core"), "a module of the default list is still barred: $message")
    }

    @Test
    fun `an unreadable file fails with cannot read`() {
        val notAZip = File(dir, "plain.jar").apply { writeText("plain text") }
        val task = task(listOf(notAZip))

        val message = failure(task)

        assertTrue(message.contains("cannot read"), "unexpected message: $message")
        assertTrue(message.contains("plain.jar"), "unexpected message: $message")
    }

    @Test
    fun `more findings than the list holds are counted as and N more`() {
        val task = task((1..25).map { jar("backend$it.jar", slf4j1Binder) })

        val message = failure(task)

        assertEquals(20, message.lines().count { it.startsWith("  - ") }, "unexpected message: $message")
        assertTrue(message.contains("\n  ... and 5 more"), "unexpected message: $message")
    }

    @Test
    fun `a failing run writes no report and deletes the report of the last passing run`() {
        val task = task(listOf(jar("binding.jar", slf4j1Binder)))
        val report = task.report.get().asFile.apply { parentFile.mkdirs(); writeText("stale\n") }

        failure(task)

        assertFalse(report.exists(), "the stale report survived the failing run")
    }
    //endregion
}
