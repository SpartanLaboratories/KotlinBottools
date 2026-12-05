package com.spartanlabs.testing.component.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import BotToolsBuild
import VerifyJavaFloor
//endregion

//region 2. Intended Function
import org.gradle.api.GradleException
import org.gradle.api.InvalidUserDataException
import org.gradle.api.Project
import org.gradle.api.file.FileCollection
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPublication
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
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * Component tests - [VerifyJavaFloor.verify] in isolation, on a [ProjectBuilder] project with the
 * task's inputs pointed at jars, metadata files and a source tree the test writes itself: the report
 * of a passing run, a module with no class (with and without sources), metadata with no library
 * variant, a class above the floor in the module and in a dependency, the "cannot read" failure,
 * the capped violation list and the removal of a stale report. It starts no Gradle build; the task
 * action is called directly.
 *
 * Also [BotToolsBuild.registerVerifyJavaFloor] on the same kind of project: the task it registers,
 * what it carries, that the task picks up the metadata task of a publication created after it, and
 * the failure of a second registration.
 */
class VerifyJavaFloorComponentTest {

    @TempDir
    lateinit var dir: File

    // Built on first use: the temp dir is injected after construction, and the project dir decides where the report lands.
    private val project: Project by lazy { ProjectBuilder.builder().withProjectDir(dir).build() }

    private fun classHeader(major: Int): ByteArray =
        byteArrayOf(0xCA.toByte(), 0xFE.toByte(), 0xBA.toByte(), 0xBE.toByte(), 0, 0, (major shr 8).toByte(), major.toByte())

    private fun jar(name: String, vararg entries: Pair<String, ByteArray>): File =
        File(dir, name).also { file ->
            ZipOutputStream(file.outputStream()).use { zip ->
                entries.forEach { (entryName, bytes) ->
                    zip.putNextEntry(ZipEntry(entryName))
                    zip.write(bytes)
                    zip.closeEntry()
                }
            }
        }

    private fun metadata(publication: String, variants: String): File =
        File(dir, "$publication/module.json").also { file ->
            file.parentFile.mkdirs()
            file.writeText(/*language=JSON*/ """{"formatVersion": "1.1", "variants": [$variants]}""")
        }

    private fun variant(name: String, usage: String, category: String, jvmVersion: Int?): String =
        /*language=JSON*/ """{"name": "$name", "attributes": {"org.gradle.usage": "$usage", "org.gradle.category": "$category"""" +
            (jvmVersion?.let { """, "org.gradle.jvm.version": $it""" } ?: "") + "}}"

    private fun libraryMetadata(): File =
        metadata(
            "maven",
            listOf(variant("apiElements", "java-api", "library", 21), variant("runtimeElements", "java-runtime", "library", 21)).joinToString(", "),
        )

    private fun sourcesOnlyMetadata(): File =
        metadata("maven", variant("sourcesElements", "java-runtime", "documentation", null))

    // The module's source tree: one Kotlin file when the module has sources, no file when it has none.
    private fun sourceTree(hasSources: Boolean) =
        project.fileTree("src/main/kotlin").also { tree ->
            if (hasSources) File(tree.dir, "a/A.kt").apply { parentFile.mkdirs() }.writeText("package a\n")
        }

    private fun task(jars: File, metadata: File, classpath: File, hasSources: Boolean = true): VerifyJavaFloor =
        project.tasks.register("verifyJavaFloor", VerifyJavaFloor::class.java).get().also { task ->
            task.javaFloor.set(21)
            task.jars.from(jars)
            task.moduleMetadata.from(metadata)
            task.runtimeClasspath.from(classpath)
            task.sources.from(sourceTree(hasSources))
            task.report.set(project.layout.buildDirectory.file("reports/java-floor/verifyJavaFloor.txt"))
        }

    private fun failure(task: VerifyJavaFloor): String = assertFailsWith<GradleException> { task.verify() }.message.orEmpty()

    //region the task's action
    @Test
    fun `a module at the floor passes and writes the one-line report`() {
        val task = task(jar("own.jar", "a/A.class" to classHeader(65)), libraryMetadata(), jar("dep.jar", "d/D.class" to classHeader(52)))

        task.verify()

        assertEquals(
            "java floor 21 (class-file major <= 65): 1 classes in 1 jar(s), 2 library variants in 1 metadata file(s), 1 classes on the runtime classpath\n",
            task.report.get().asFile.readText(),
        )
    }

    @Test
    fun `a class of the module above the floor fails and writes no report`() {
        val task = task(jar("own.jar", "a/New.class" to classHeader(69)), libraryMetadata(), jar("dep.jar"))

        val message = failure(task)

        assertTrue(message.contains("breaks the Java 21 floor"), "unexpected message: $message")
        assertTrue(message.contains("- own.jar!a/New.class: class-file major 69 (Java 25), above 65 (Java 21)"), "unexpected message: $message")
        assertFalse(task.report.get().asFile.exists(), "a failing run wrote a report")
    }

    @Test
    fun `a module with no class and no sources passes`() {
        val task = task(jar("own.jar", "a/readme.txt" to "text".toByteArray()), libraryMetadata(), jar("dep.jar"), hasSources = false)

        task.verify()

        assertEquals(
            "java floor 21 (class-file major <= 65): 0 classes in 1 jar(s), 2 library variants in 1 metadata file(s), 0 classes on the runtime classpath\n",
            task.report.get().asFile.readText(),
        )
    }

    @Test
    fun `a module with sources and no class fails with no class to verify`() {
        val task = task(jar("own.jar", "a/readme.txt" to "text".toByteArray()), libraryMetadata(), jar("dep.jar"), hasSources = true)

        val message = failure(task)

        assertTrue(message.contains("no class to verify"), "unexpected message: $message")
        assertTrue(message.contains("own.jar"), "unexpected message: $message")
    }

    @Test
    fun `metadata without a library variant fails with no library variant to verify when the module has sources`() {
        val task = task(jar("own.jar", "a/A.class" to classHeader(65)), sourcesOnlyMetadata(), jar("dep.jar"), hasSources = true)

        val message = failure(task)

        assertTrue(message.contains("no library variant to verify"), "unexpected message: $message")
        assertTrue(message.contains("module.json"), "unexpected message: $message")
    }

    @Test
    fun `metadata without a library variant fails with no library variant to verify when the module has no sources`() {
        val task = task(jar("own.jar", "a/readme.txt" to "text".toByteArray()), sourcesOnlyMetadata(), jar("dep.jar"), hasSources = false)

        val message = failure(task)

        assertTrue(message.contains("no library variant to verify"), "unexpected message: $message")
        assertTrue(message.contains("module.json"), "unexpected message: $message")
    }

    @Test
    fun `a dependency class above the floor on the runtime classpath is a violation`() {
        val task = task(jar("own.jar", "a/A.class" to classHeader(65)), libraryMetadata(), jar("dep.jar", "d/New.class" to classHeader(69)))

        val message = failure(task)

        assertTrue(message.contains("breaks the Java 21 floor"), "unexpected message: $message")
        assertTrue(message.contains("- dep.jar!d/New.class: class-file major 69 (Java 25), above 65 (Java 21)"), "unexpected message: $message")
    }

    @Test
    fun `an unreadable input fails with cannot read`() {
        val notAZip = File(dir, "own.jar").apply { writeText("plain text") }
        val task = task(notAZip, libraryMetadata(), jar("dep.jar"))

        val message = failure(task)

        assertTrue(message.contains("cannot read"), "unexpected message: $message")
        assertTrue(message.contains("own.jar"), "unexpected message: $message")
    }

    @Test
    fun `more violations than the list holds are counted as and N more`() {
        val classes = (1..25).map { "a/C$it.class" to classHeader(69) }.toTypedArray()
        val task = task(jar("own.jar", *classes), libraryMetadata(), jar("dep.jar"))

        val message = failure(task)

        assertEquals(20, message.lines().count { it.startsWith("  - ") }, "unexpected message: $message")
        assertTrue(message.endsWith("\n  ... and 5 more"), "unexpected message: $message")
    }

    @Test
    fun `a failing run deletes the report of the last passing run`() {
        val task = task(jar("own.jar", "a/New.class" to classHeader(69)), libraryMetadata(), jar("dep.jar"))
        val report = task.report.get().asFile.apply { parentFile.mkdirs(); writeText("stale\n") }

        failure(task)

        assertFalse(report.exists(), "the stale report survived the failing run")
    }
    //endregion

    //region the registration
    private val registeredJars: FileCollection by lazy { project.files("a.jar") }
    private val registeredClasspath: FileCollection by lazy { project.files("dependency.jar") }
    private val registeredSources: FileCollection by lazy { project.files("src/main/kotlin/a/A.kt") }

    private fun register(): TaskProvider<VerifyJavaFloor> =
        BotToolsBuild.registerVerifyJavaFloor(project, registeredJars, registeredClasspath, registeredSources)

    @Test
    fun `the registered task is named verifyJavaFloor and sits in the verification group`() {
        val task = register().get()

        assertEquals("verifyJavaFloor", task.name)
        assertEquals("verification", task.group)
    }

    @Test
    fun `the registered task carries the floor, the jars, the runtime classpath, the sources and a report under build reports`() {
        val task = register().get()

        assertEquals(21, task.javaFloor.get())
        assertEquals(registeredJars.files, task.jars.files)
        assertEquals(registeredClasspath.files, task.runtimeClasspath.files)
        assertEquals(registeredSources.files, task.sources.files)
        assertEquals(
            project.layout.buildDirectory.file("reports/java-floor/verifyJavaFloor.txt").get().asFile,
            task.report.get().asFile,
        )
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
        assertTrue(failure.message.orEmpty().contains("verifyJavaFloor"), "unexpected message: ${failure.message}")
    }
    //endregion
}
