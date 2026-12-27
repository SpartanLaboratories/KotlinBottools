package com.spartanlabs.testing.component.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.bottools.buildlogic.JarClasses
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.nio.file.Path
import java.util.zip.ZipEntry
import java.util.zip.ZipOutputStream
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * Component tests - [JarClasses] in isolation, on jars the test writes itself: the names of a jar's entries, and
 * unreadable input. It starts no nested build.
 */
class JarClassesComponentTest {

    @TempDir
    lateinit var dir: File

    // An entry name ending in "/" is written as a directory entry.
    private fun jar(name: String, vararg entries: Pair<String, ByteArray>): Path =
        File(dir, name).also { file ->
            ZipOutputStream(file.outputStream()).use { zip ->
                entries.forEach { (entryName, bytes) ->
                    zip.putNextEntry(ZipEntry(entryName))
                    if (!entryName.endsWith("/")) zip.write(bytes)
                    zip.closeEntry()
                }
            }
        }.toPath()

    @Test
    fun `the entries of a jar are its file names in the jar's order, without directory entries`() {
        val entries = JarClasses.entries(
            jar("lib.jar", "a/" to byteArrayOf(), "a/A.class" to "a class".toByteArray(), "META-INF/MANIFEST.MF" to "Manifest-Version: 1.0".toByteArray()),
        )

        assertEquals(Result.success(listOf("a/A.class", "META-INF/MANIFEST.MF")), entries)
    }

    @Test
    fun `a file that does not exist and a file that is not a zip are failures`() {
        val missing = File(dir, "missing.jar").toPath()
        val notAZip = File(dir, "plain.jar").apply { writeText("plain text") }.toPath()

        assertTrue(JarClasses.entries(missing).isFailure)
        assertTrue(JarClasses.entries(notAZip).isFailure)
    }
}
