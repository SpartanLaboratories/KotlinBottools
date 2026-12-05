package com.spartanlabs.testing.integration.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import BotToolsBuild
import LoggingBackendScan
import VerifyNoLoggingBackend
//endregion

//region 2. Intended Function
import org.gradle.api.GradleException
import org.gradle.api.InvalidUserDataException
import org.gradle.api.Project
import org.gradle.api.artifacts.Configuration
import org.gradle.api.tasks.TaskProvider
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
import kotlin.test.assertTrue
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * Integration tests - [BotToolsBuild.registerVerifyNoLoggingBackend] on a [ProjectBuilder] project,
 * given a `runtimeClasspath` configuration that Gradle resolves from a Maven repository the test
 * publishes jars and POMs to in a local folder: the task it registers, the files and module
 * coordinates it takes from the resolved configuration, a file that comes from no module, a backend
 * among the resolved modules, and the failure of a second registration. It starts no Gradle build;
 * the failing case calls the task action directly.
 */
class VerifyNoLoggingBackendRegistrationIntegrationTest {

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

    private fun failure(task: VerifyNoLoggingBackend): String = assertFailsWith<GradleException> { task.verify() }.message.orEmpty()

    // Publishes a module to the Maven repository under <dir>/repo: its jar and a POM with no dependencies.
    private fun published(group: String, module: String, version: String, vararg entryNames: String): File {
        val folder = "repo/${group.replace('.', '/')}/$module/$version"
        File(dir, "$folder/$module-$version.pom").apply { parentFile.mkdirs() }.writeText(
            /*language=XML*/ """<project xmlns="http://maven.apache.org/POM/4.0.0"><modelVersion>4.0.0</modelVersion>""" +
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
}
