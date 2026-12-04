package com.spartanlabs.testing.component.bottools.buildlogic

import BotToolsBuild
import LoggingBackendScan
import VerifyNoLoggingBackend
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.gradle.api.GradleException
import org.gradle.api.InvalidUserDataException
import org.gradle.api.Project
import org.gradle.api.artifacts.Configuration
import org.gradle.api.tasks.TaskProvider
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.io.TempDir
import java.io.File
import java.util.zip.ZipEntry
import java.util.zip.ZipOutputStream

/**
 * Component tests - [VerifyNoLoggingBackend.verify] in isolation, on a [ProjectBuilder] project with
 * the task's inputs pointed at jars the test writes itself: the report of a passing run (an empty
 * classpath and a clean one), a backend found by content and by module name, a file with no module
 * coordinates, a replaced barred list, the "cannot read" failure, the capped finding list and the
 * removal of a stale report. It starts no Gradle build; the task action is called directly.
 *
 * Also [BotToolsBuild.registerVerifyNoLoggingBackend] on the same kind of project, given a
 * configuration that resolves from a Maven repository in a local folder: the task it registers, the
 * files and module coordinates it takes from the configuration, a file that comes from no module,
 * a backend among the resolved modules, and the failure of a second registration.
 */
class VerifyNoLoggingBackendComponentTest {

    @TempDir
    lateinit var dir: File

    // Built on first use: the temp dir is injected after construction, and the project dir decides where the report lands.
    // The Gradle user home is kept out of the temp dir: resolving a configuration leaves a file open in it for the life
    // of the test JVM, and Windows then refuses to delete the temp dir.
    private val project: Project by lazy {
        ProjectBuilder.builder().withProjectDir(dir).withGradleUserHomeDir(gradleUserHome()).build()
    }

    // One folder under this build's build/tmp, shared by every test (the test JVM's working directory is the build's
    // directory).
    private fun gradleUserHome(): File = File("build/tmp/project-builder-home").apply { mkdirs() }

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

    //region the registration
    // Publishes a module to the Maven repository under <dir>/repo: its jar and a POM with no dependencies.
    private fun published(group: String, module: String, version: String, vararg entryNames: String): File {
        val folder = "repo/${group.replace('.', '/')}/$module/$version"
        File(dir, "$folder/$module-$version.pom").apply { parentFile.mkdirs() }.writeText(
            """<project xmlns="http://maven.apache.org/POM/4.0.0"><modelVersion>4.0.0</modelVersion>""" +
                "<groupId>$group</groupId><artifactId>$module</artifactId><version>$version</version></project>",
        )
        return jar("$folder/$module-$version.jar", *entryNames)
    }

    // A configuration named like a module's runtime classpath, resolving from the repository under <dir>/repo.
    private fun runtimeClasspath(vararg dependencies: Any): Configuration {
        project.repositories.maven { url = File(dir, "repo").toURI() } // Action receives the repository as `this` (sam-with-receiver)
        return project.configurations.create("runtimeClasspath").also { configuration ->
            dependencies.forEach { dependency -> project.dependencies.add(configuration.name, dependency) }
        }
    }

    private fun register(configuration: Configuration): TaskProvider<VerifyNoLoggingBackend> =
        BotToolsBuild.registerVerifyNoLoggingBackend(project, configuration)

    @Test
    fun `the registered task is named verifyNoLoggingBackend and sits in the verification group`() {
        val task = register(runtimeClasspath()).get()

        assertEquals("verifyNoLoggingBackend", task.name)
        assertEquals("verification", task.group)
    }

    @Test
    fun `the registered task carries the resolved artifacts, their coordinates, the default barred list and a report under build reports`() {
        published("org.slf4j", "slf4j-api", "2.0.19", "org/slf4j/Logger.class")
        published("com.example", "lib", "1.0.0", "l/Lib.class")

        val task = register(runtimeClasspath("org.slf4j:slf4j-api:2.0.19", "com.example:lib:1.0.0")).get()

        assertEquals(setOf("slf4j-api-2.0.19.jar", "lib-1.0.0.jar"), task.files.files.map { it.name }.toSet())
        assertEquals(
            mapOf("slf4j-api-2.0.19.jar" to "org.slf4j:slf4j-api:2.0.19", "lib-1.0.0.jar" to "com.example:lib:1.0.0"),
            task.coordinates.get(),
        )
        assertEquals(LoggingBackendScan.DEFAULT_BARRED_MODULES, task.barredModules.get())
        assertEquals(
            project.layout.buildDirectory.file("reports/logging-backend/verifyNoLoggingBackend.txt").get().asFile,
            task.report.get().asFile,
        )
    }

    @Test
    fun `a file that comes from no module is carried without coordinates`() {
        published("com.example", "lib", "1.0.0", "l/Lib.class")
        val local = jar("local.jar", "o/Other.class")

        val task = register(runtimeClasspath("com.example:lib:1.0.0", project.files(local))).get()

        assertEquals(setOf("lib-1.0.0.jar", "local.jar"), task.files.files.map { it.name }.toSet())
        assertEquals(mapOf("lib-1.0.0.jar" to "com.example:lib:1.0.0"), task.coordinates.get())
    }

    @Test
    fun `the registered task fails on a backend among the resolved modules, naming its coordinates`() {
        published("org.slf4j", "slf4j-api", "2.0.19", "org/slf4j/Logger.class")
        published("ch.qos.logback", "logback-classic", "1.6.7", slf4j2Provider)

        val task = register(runtimeClasspath("org.slf4j:slf4j-api:2.0.19", "ch.qos.logback:logback-classic:1.6.7")).get()
        val message = failure(task)

        assertTrue(
            message.contains("- logback-classic-1.6.7.jar (ch.qos.logback:logback-classic:1.6.7): holds $slf4j2Provider"),
            "unexpected message: $message",
        )
        assertTrue(
            message.contains("- logback-classic-1.6.7.jar (ch.qos.logback:logback-classic:1.6.7): is the barred module ch.qos.logback:logback-classic"),
            "unexpected message: $message",
        )
    }

    @Test
    fun `a second registration on the same project fails with InvalidUserDataException`() {
        val configuration = runtimeClasspath()
        register(configuration)

        val failure = assertFailsWith<InvalidUserDataException> { register(configuration) }
        assertTrue(failure.message.orEmpty().contains("verifyNoLoggingBackend"), "unexpected message: ${failure.message}")
    }
    //endregion
}
