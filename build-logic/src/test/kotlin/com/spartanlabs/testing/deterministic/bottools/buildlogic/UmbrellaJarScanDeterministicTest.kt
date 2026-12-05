package com.spartanlabs.testing.deterministic.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import JarScan
import UmbrellaJarScan
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test
//endregion

/**
 * Deterministic tests - pure input-to-output checks over [UmbrellaJarScan.moduleSources],
 * [UmbrellaJarScan.sources] and [UmbrellaJarScan.javadoc]: sorting source paths into their modules
 * by folder (relative, `/`-separated and sorted, a path outside every module's source folder left
 * out, a module with no file kept with an empty list), and the two checks over entry names and the
 * modules' sources (each documented violation, its text and order, and the entries each check does
 * not read). The paths are never opened: no file is written or read.
 */
class UmbrellaJarScanDeterministicTest {

    private val root = File("umbrella-root")

    private fun source(path: String): File = File(root, path)

    private val twoModules = mapOf(
        "bottools-core" to listOf("com/spartanlabs/bottools/Core.kt"),
        "bottools-http" to listOf("com/spartanlabs/bottools/http/Http.kt"),
    )

    private val rootPages = listOf("index.html", "navigation.html")

    //region moduleSources
    @Test
    fun `each module's paths are relative to its source folder, slash-separated and sorted`() {
        val files = listOf(
            source("bottools-core/src/main/kotlin/com/spartanlabs/bottools/b/B.kt"),
            source("bottools-core/src/main/kotlin/com/spartanlabs/bottools/A.kt"),
            source("bottools-http/src/main/kotlin/com/spartanlabs/bottools/http/Http.kt"),
        )

        assertEquals(
            mapOf(
                "bottools-core" to listOf("com/spartanlabs/bottools/A.kt", "com/spartanlabs/bottools/b/B.kt"),
                "bottools-http" to listOf("com/spartanlabs/bottools/http/Http.kt"),
            ),
            UmbrellaJarScan.moduleSources(root, listOf("bottools-core", "bottools-http"), files),
        )
    }

    @Test
    fun `a path outside every module's main source folder belongs to no module`() {
        val files = listOf(
            source("bottools-core/src/test/kotlin/CoreTest.kt"),
            source("bottools-core-extra/src/main/kotlin/Extra.kt"),
            source("bottools-umbrella/src/main/kotlin/Umbrella.kt"),
            source("bottools-core/src/main/kotlin/Core.kt"),
        )

        assertEquals(
            mapOf("bottools-core" to listOf("Core.kt")),
            UmbrellaJarScan.moduleSources(root, listOf("bottools-core"), files),
        )
    }

    @Test
    fun `every module is in the map, in the given order, and a module with no file has an empty list`() {
        val sources = UmbrellaJarScan.moduleSources(
            root,
            listOf("bottools-stats", "bottools-core"),
            listOf(source("bottools-core/src/main/kotlin/Core.kt")),
        )

        assertEquals(listOf("bottools-stats", "bottools-core"), sources.keys.toList())
        assertEquals(mapOf("bottools-stats" to emptyList<String>(), "bottools-core" to listOf("Core.kt")), sources)
    }

    @Test
    fun `no module gives an empty map`() {
        assertEquals(emptyMap(), UmbrellaJarScan.moduleSources(root, emptyList(), listOf(source("bottools-core/src/main/kotlin/Core.kt"))))
    }
    //endregion

    //region sources
    @Test
    fun `a jar with every module's source and no other Kotlin file has no violations`() {
        val entries = listOf("META-INF/MANIFEST.MF", "com/spartanlabs/bottools/Core.kt", "com/spartanlabs/bottools/http/Http.kt")

        assertEquals(JarScan(emptyList()), UmbrellaJarScan.sources(entries, twoModules))
    }

    @Test
    fun `no module with a source file is nothing to fold`() {
        val expected = JarScan(listOf("nothing to fold: no module has a Kotlin source file"))

        assertEquals(expected, UmbrellaJarScan.sources(emptyList(), emptyMap()))
        assertEquals(expected, UmbrellaJarScan.sources(listOf("META-INF/MANIFEST.MF"), mapOf("bottools-core" to emptyList<String>())))
    }

    @Test
    fun `a source missing from the jar is reported with its module`() {
        val scan = UmbrellaJarScan.sources(listOf("com/spartanlabs/bottools/Core.kt"), twoModules)

        assertEquals(JarScan(listOf("bottools-http: com/spartanlabs/bottools/http/Http.kt is not in the sources jar")), scan)
    }

    @Test
    fun `Kotlin entries that no module owns are reported, sorted, after the missing sources`() {
        val entries = listOf("z/Stray.kt", "com/spartanlabs/bottools/Core.kt", "a/Stray.kt")

        assertEquals(
            JarScan(
                listOf(
                    "bottools-http: com/spartanlabs/bottools/http/Http.kt is not in the sources jar",
                    "a/Stray.kt is in the sources jar and belongs to no module",
                    "z/Stray.kt is in the sources jar and belongs to no module",
                ),
            ),
            UmbrellaJarScan.sources(entries, twoModules),
        )
    }

    @Test
    fun `entries that do not end in kt are not read`() {
        val entries = listOf(
            "com/spartanlabs/bottools/Core.kt",
            "com/spartanlabs/bottools/http/Http.kt",
            "com/spartanlabs/bottools/Core.java",
            "com/spartanlabs/bottools/script.kts",
            "README.md",
        )

        assertEquals(JarScan(emptyList()), UmbrellaJarScan.sources(entries, twoModules))
    }

    @Test
    fun `with no source anywhere, a stray Kotlin entry is reported after nothing to fold`() {
        assertEquals(
            JarScan(
                listOf(
                    "nothing to fold: no module has a Kotlin source file",
                    "Stray.kt is in the sources jar and belongs to no module",
                ),
            ),
            UmbrellaJarScan.sources(listOf("Stray.kt"), mapOf("bottools-core" to emptyList<String>())),
        )
    }
    //endregion

    //region javadoc
    @Test
    fun `an index and a further page for each module with source has no violations`() {
        val entries = rootPages + listOf(
            "bottools-core/index.html",
            "bottools-core/com.spartanlabs.bottools/index.html",
            "bottools-http/index.html",
            "bottools-http/com.spartanlabs.bottools.http/index.html",
        )

        assertEquals(JarScan(emptyList()), UmbrellaJarScan.javadoc(entries, twoModules))
    }

    @Test
    fun `no module with a source file is nothing to document, whatever the jar holds`() {
        val expected = JarScan(listOf("nothing to document: no module has a Kotlin source file"))

        assertEquals(expected, UmbrellaJarScan.javadoc(emptyList(), emptyMap()))
        assertEquals(expected, UmbrellaJarScan.javadoc(rootPages + "bottools-core/index.html", mapOf("bottools-core" to emptyList<String>())))
    }

    @Test
    fun `a module with source and no index is reported`() {
        val entries = rootPages + listOf("bottools-core/index.html", "bottools-core/com.spartanlabs.bottools/index.html")

        assertEquals(
            JarScan(listOf("bottools-http: bottools-http/index.html is not in the javadoc jar")),
            UmbrellaJarScan.javadoc(entries, twoModules),
        )
    }

    @Test
    fun `a module with its index and no further page is reported`() {
        val entries = rootPages + listOf(
            "bottools-core/index.html",
            "bottools-core/com.spartanlabs.bottools/index.html",
            "bottools-http/index.html",
        )

        assertEquals(
            JarScan(listOf("bottools-http: no page beside bottools-http/index.html is in the javadoc jar")),
            UmbrellaJarScan.javadoc(entries, twoModules),
        )
    }

    @Test
    fun `a jar of the two root pages alone reports each module and the root pages`() {
        assertEquals(
            JarScan(
                listOf(
                    "bottools-core: bottools-core/index.html is not in the javadoc jar",
                    "bottools-http: bottools-http/index.html is not in the javadoc jar",
                    "the javadoc jar holds no page beside index.html and navigation.html",
                ),
            ),
            UmbrellaJarScan.javadoc(rootPages, twoModules),
        )
    }

    @Test
    fun `entries that do not end in html are not read`() {
        val entries = rootPages + listOf(
            "bottools-core/index.html",
            "bottools-core/scripts/navigation-loader.js",
            "bottools-core/styles/style.css",
        )

        assertEquals(
            JarScan(listOf("bottools-core: no page beside bottools-core/index.html is in the javadoc jar")),
            UmbrellaJarScan.javadoc(entries, mapOf("bottools-core" to listOf("Core.kt"))),
        )
    }

    @Test
    fun `a module with no source asks for nothing`() {
        val entries = rootPages + listOf("bottools-core/index.html", "bottools-core/com.spartanlabs.bottools/index.html")

        assertEquals(
            JarScan(emptyList()),
            UmbrellaJarScan.javadoc(entries, mapOf("bottools-core" to listOf("Core.kt"), "bottools-stats" to emptyList<String>())),
        )
    }
    //endregion
}
