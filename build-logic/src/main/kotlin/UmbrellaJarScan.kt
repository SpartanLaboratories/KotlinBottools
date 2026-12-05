//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.io.FileNotFoundException
import java.util.zip.ZipFile
//endregion

/**
 * What a check of one of the umbrella's jars found. Immutable.
 *
 * @property violations one line per thing the jar lacks or wrongly holds; empty when the jar holds
 *   what the modules' sources call for.
 */
data class JarScan(val violations: List<String>)

/**
 * The pure checks behind the `verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar` tasks: they
 * compare the entries of a jar of the umbrella module with the source files of the modules it
 * brings in, touching no Gradle API.
 *
 * What a jar must hold is taken from the modules' real source files, as a map from each module's
 * name to the paths of its Kotlin files relative to its `src/main/kotlin` folder. A module with no
 * source file asks for nothing; when no module has one, there is nothing a jar could hold and both
 * checks report it.
 */
object UmbrellaJarScan {

    private const val KOTLIN_SUFFIX: String = ".kt"
    private const val PAGE_SUFFIX: String = ".html"

    // What Dokka writes at the root of every output, whatever the modules hold.
    private val ROOT_PAGES: Set<String> = setOf("index.html", "navigation.html")

    /**
     * Lists the entries of a jar.
     *
     * @param archive the jar file.
     * @return the names of the file entries, sorted, directory entries left out; or a failure when
     *   [archive] does not exist or cannot be read as a zip file.
     */
    fun entries(archive: File): Result<List<String>> = runCatching {
        if (!archive.isFile) throw FileNotFoundException("$archive does not exist")
        ZipFile(archive).use { zip -> zip.entries().asSequence().filterNot { it.isDirectory }.map { it.name }.toList() }.sorted()
    }

    /**
     * Sorts source files into the modules they belong to, by folder.
     *
     * @param rootDirectory the directory the modules' folders sit in.
     * @param modules the modules' folder names, for example `bottools-core`.
     * @param sourceFiles the source files of the modules; a file outside every module's
     *   `<module>/src/main/kotlin` folder belongs to no module and is left out.
     * @return each module of [modules] with the paths of its files relative to its
     *   `src/main/kotlin` folder, `/`-separated and sorted; a module with no file has an empty list.
     */
    fun moduleSources(rootDirectory: File, modules: List<String>, sourceFiles: Collection<File>): Map<String, List<String>> =
        modules.associateWith { module ->
            val sourceFolder = File(rootDirectory, "$module/src/main/kotlin")
            sourceFiles.filter { it.startsWith(sourceFolder) }.map { it.relativeTo(sourceFolder).invariantSeparatorsPath }.sorted()
        }

    /**
     * Checks that a sources jar holds the modules' Kotlin sources and no others. Only entries ending
     * in `.kt` are read. A violation is reported when:
     * - no module has a source file, so there is nothing to fold;
     * - a module's source file is not in the jar under its relative path;
     * - a `.kt` entry of the jar is no module's source file.
     *
     * @param entries the jar's entry names, as [UmbrellaJarScan.entries] returns them.
     * @param moduleSources each module's source files, as [moduleSources] returns them.
     * @return the scan.
     */
    fun sources(entries: List<String>, moduleSources: Map<String, List<String>>): JarScan {
        val inJar = entries.filter { it.endsWith(KOTLIN_SUFFIX) }.toSet()
        val owned = moduleSources.values.flatten().toSet()
        return JarScan(
            buildList {
                if (owned.isEmpty()) add("nothing to fold: no module has a Kotlin source file")
                moduleSources.forEach { (module, paths) ->
                    paths.filterNot { it in inJar }.forEach { path -> add("$module: $path is not in the sources jar") }
                }
                inJar.filterNot { it in owned }.sorted().forEach { path -> add("$path is in the sources jar and belongs to no module") }
            },
        )
    }

    /**
     * Checks that a javadoc jar holds the documentation of every module that has source. Only
     * entries ending in `.html` are read. A violation is reported when:
     * - no module has a source file, so there is nothing to document;
     * - a module with source has no `<module>/index.html` in the jar;
     * - a module with source has its `<module>/index.html` and no further page under `<module>/`;
     * - the jar holds no page beside the two Dokka writes at its root.
     *
     * @param entries the jar's entry names, as [UmbrellaJarScan.entries] returns them.
     * @param moduleSources each module's source files, as [moduleSources] returns them.
     * @return the scan.
     */
    fun javadoc(entries: List<String>, moduleSources: Map<String, List<String>>): JarScan {
        val pages = entries.filter { it.endsWith(PAGE_SUFFIX) }.toSet()
        val modulesWithSource = moduleSources.filterValues { it.isNotEmpty() }.keys
        if (modulesWithSource.isEmpty()) return JarScan(listOf("nothing to document: no module has a Kotlin source file"))
        return JarScan(
            buildList {
                modulesWithSource.forEach { module ->
                    val index = "$module/index.html"
                    when {
                        index !in pages -> add("$module: $index is not in the javadoc jar")
                        pages.none { it.startsWith("$module/") && it != index } -> add("$module: no page beside $index is in the javadoc jar")
                    }
                }
                if (pages.all { it in ROOT_PAGES }) add("the javadoc jar holds no page beside index.html and navigation.html")
            },
        )
    }
}
