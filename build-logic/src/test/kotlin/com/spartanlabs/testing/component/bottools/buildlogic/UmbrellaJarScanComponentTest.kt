package com.spartanlabs.testing.component.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import JarScan
import UmbrellaJarScan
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
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * Component tests - [UmbrellaJarScan] in isolation: reading a jar's entry names from a jar the test
 * writes itself, sorting source files into their modules by folder, and the two pure checks over
 * entry names and the modules' source files, the
 * sources jar (every module's source present, a missing one, one no module owns, nothing to fold, a
 * module with no source) and the javadoc jar (each module's pages, a missing module, a module with
 * its index alone, Dokka's two root pages alone, a module with no source, nothing to document). It
 * starts no Gradle build.
 */
class UmbrellaJarScanComponentTest {

    @TempDir
    lateinit var dir: File

    // An entry name ending in "/" is written as a directory entry.
    private fun jar(name: String, vararg entryNames: String): File =
        File(dir, name).also { file ->
            ZipOutputStream(file.outputStream()).use { zip ->
                entryNames.forEach { entryName ->
                    zip.putNextEntry(ZipEntry(entryName))
                    if (!entryName.endsWith("/")) zip.write(byteArrayOf(0))
                    zip.closeEntry()
                }
            }
        }

    private val twoModules = mapOf(
        "bottools-core" to listOf("a/A.kt", "a/b/B.kt"),
        "bottools-http" to listOf("h/H.kt"),
    )

    // What Dokka writes at the root of every aggregated output, whatever the modules hold.
    private val rootPages = listOf("index.html", "navigation.html", "styles/main.css")

    private val corePages = listOf("bottools-core/index.html", "bottools-core/a/index.html", "bottools-core/a/-a/index.html")
    private val httpPages = listOf("bottools-http/index.html", "bottools-http/h/index.html")

    //region the jar's entries
    @Test
    fun `the entries of a jar are its file names, sorted, without directory entries`() {
        val entries = UmbrellaJarScan.entries(jar("sources.jar", "a/", "a/A.kt", "META-INF/MANIFEST.MF"))

        assertEquals(Result.success(listOf("META-INF/MANIFEST.MF", "a/A.kt")), entries)
    }

    @Test
    fun `a file that does not exist and a file that is not a zip are failures`() {
        val notAZip = File(dir, "plain.jar").apply { writeText("plain text") }

        assertTrue(UmbrellaJarScan.entries(File(dir, "missing.jar")).isFailure)
        assertTrue(UmbrellaJarScan.entries(notAZip).isFailure)
    }
    //endregion

    //region the modules' sources
    @Test
    fun `each module's sources are its files relative to its source folder, sorted`() {
        val coreSources = File(dir, "bottools-core/src/main/kotlin")
        val httpSources = File(dir, "bottools-http/src/main/kotlin")

        val moduleSources = UmbrellaJarScan.moduleSources(
            dir,
            listOf("bottools-core", "bottools-http", "bottools-stats"),
            listOf(File(coreSources, "a/b/B.kt"), File(coreSources, "a/A.kt"), File(httpSources, "h/H.kt")),
        )

        assertEquals(
            mapOf("bottools-core" to listOf("a/A.kt", "a/b/B.kt"), "bottools-http" to listOf("h/H.kt"), "bottools-stats" to emptyList()),
            moduleSources,
        )
    }

    @Test
    fun `a file outside every module's source folder belongs to no module`() {
        val moduleSources = UmbrellaJarScan.moduleSources(
            dir,
            listOf("bottools-core"),
            listOf(File(dir, "bottools-core/src/test/kotlin/t/T.kt"), File(dir, "bottools/src/main/kotlin/u/U.kt")),
        )

        assertEquals(mapOf("bottools-core" to emptyList()), moduleSources)
    }
    //endregion

    //region the sources jar
    @Test
    fun `a sources jar with every module's source has no violations`() {
        val scan = UmbrellaJarScan.sources(listOf("META-INF/MANIFEST.MF", "a/A.kt", "a/b/B.kt", "h/H.kt"), twoModules)

        assertEquals(JarScan(emptyList()), scan)
    }

    @Test
    fun `a source missing from the jar is reported with its module`() {
        val scan = UmbrellaJarScan.sources(listOf("a/A.kt", "h/H.kt"), twoModules)

        assertEquals(listOf("bottools-core: a/b/B.kt is not in the sources jar"), scan.violations)
    }

    @Test
    fun `a source in the jar that no module owns is reported`() {
        val scan = UmbrellaJarScan.sources(listOf("a/A.kt", "a/b/B.kt", "h/H.kt", "x/Stray.kt"), twoModules)

        assertEquals(listOf("x/Stray.kt is in the sources jar and belongs to no module"), scan.violations)
    }

    @Test
    fun `no source in any module is nothing to fold`() {
        val scan = UmbrellaJarScan.sources(listOf("META-INF/MANIFEST.MF"), mapOf("bottools-core" to emptyList(), "bottools-http" to emptyList()))

        assertEquals(listOf("nothing to fold: no module has a Kotlin source file"), scan.violations)
    }

    @Test
    fun `a module with no source asks for nothing and other files are not read`() {
        val scan = UmbrellaJarScan.sources(
            listOf("META-INF/MANIFEST.MF", "a/A.kt", "a/notes.txt"),
            mapOf("bottools-core" to listOf("a/A.kt"), "bottools-stats" to emptyList()),
        )

        assertEquals(JarScan(emptyList()), scan)
    }
    //endregion

    //region the javadoc jar
    @Test
    fun `a javadoc jar with an index and a further page for each module with source has no violations`() {
        val scan = UmbrellaJarScan.javadoc(rootPages + corePages + httpPages, twoModules)

        assertEquals(JarScan(emptyList()), scan)
    }

    @Test
    fun `a module with source and no pages in the jar is reported`() {
        val scan = UmbrellaJarScan.javadoc(rootPages + corePages, twoModules)

        assertEquals(listOf("bottools-http: bottools-http/index.html is not in the javadoc jar"), scan.violations)
    }

    @Test
    fun `a module with its index alone is reported`() {
        val scan = UmbrellaJarScan.javadoc(rootPages + corePages + "bottools-http/index.html", twoModules)

        assertEquals(listOf("bottools-http: no page beside bottools-http/index.html is in the javadoc jar"), scan.violations)
    }

    @Test
    fun `a javadoc jar with the two root pages alone is reported`() {
        val scan = UmbrellaJarScan.javadoc(rootPages, mapOf("bottools-core" to listOf("a/A.kt")))

        assertEquals(
            listOf(
                "bottools-core: bottools-core/index.html is not in the javadoc jar",
                "the javadoc jar holds no page beside index.html and navigation.html",
            ),
            scan.violations,
        )
    }

    @Test
    fun `a module with no source asks for no pages`() {
        val scan = UmbrellaJarScan.javadoc(rootPages + corePages, mapOf("bottools-core" to listOf("a/A.kt"), "bottools-stats" to emptyList()))

        assertEquals(JarScan(emptyList()), scan)
    }

    @Test
    fun `no source in any module is nothing to document`() {
        val scan = UmbrellaJarScan.javadoc(rootPages, mapOf("bottools-core" to emptyList(), "bottools-http" to emptyList()))

        assertEquals(listOf("nothing to document: no module has a Kotlin source file"), scan.violations)
    }
    //endregion
}
