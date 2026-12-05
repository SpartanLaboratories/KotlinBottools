//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.io.FileNotFoundException
import java.util.zip.ZipFile
//endregion

/**
 * The pure checks behind the `verifyNoLoggingBackend` task: they read a jar or a class directory
 * and a module's coordinates and report what makes it a logging backend, touching no Gradle API.
 *
 * A backend is recognised in two ways: by content, when the file holds the entry slf4j itself looks
 * for to find a backend, and by name, when the module is one of [DEFAULT_BARRED_MODULES]. The slf4j
 * API, the bridges that route another logging API to slf4j, and kotlin-logging are neither.
 *
 * The functions that read a file return a [Result]: a success carries what was found (possibly
 * nothing), and a failure carries the I/O error of a file that could not be read.
 */
object LoggingBackendScan {

    private const val MULTI_RELEASE_PREFIX: String = "META-INF/versions/"

    // What slf4j 2 loads through ServiceLoader to find its backend.
    private const val SLF4J_2_PROVIDER: String = "META-INF/services/org.slf4j.spi.SLF4JServiceProvider"

    // The class slf4j 1 links against to find its backend.
    private const val SLF4J_1_BINDER: String = "org/slf4j/impl/StaticLoggerBinder.class"

    private val PROVIDER_PATHS: Set<String> = setOf(SLF4J_2_PROVIDER, SLF4J_1_BINDER)

    /**
     * The modules that are a logging backend or bind slf4j to one, each as `group:module`, as a
     * read-only set.
     */
    val DEFAULT_BARRED_MODULES: Set<String> = setOf(
        "ch.qos.logback:logback-classic",
        "ch.qos.logback:logback-core",
        "org.slf4j:slf4j-simple",
        "org.slf4j:slf4j-jdk14",
        "org.slf4j:slf4j-reload4j",
        "org.slf4j:slf4j-log4j12",
        "org.slf4j:slf4j-nop",
        "org.slf4j:slf4j-jcl",
        "org.apache.logging.log4j:log4j-slf4j-impl",
        "org.apache.logging.log4j:log4j-slf4j2-impl",
        "org.apache.logging.log4j:log4j-core",
        "ch.qos.reload4j:reload4j",
        "log4j:log4j",
        "org.tinylog:slf4j-tinylog",
        "org.tinylog:tinylog-impl",
        "org.jboss.slf4j:slf4j-jboss-logmanager",
    )

    /**
     * Finds the entries of a jar or a class directory that make it a backend for slf4j: the slf4j 2
     * provider file `META-INF/services/org.slf4j.spi.SLF4JServiceProvider` and the slf4j 1 binder
     * class `org/slf4j/impl/StaticLoggerBinder.class`, each also under `META-INF/versions/<n>/`.
     * Only entry names are read, never an entry's content.
     *
     * @param root a jar file or a directory of class files.
     * @return the names of the entries found, sorted, each as it stands in [root] (an entry of a
     *   multi-release jar keeps its `META-INF/versions/<n>/` prefix); empty when there is none; or a
     *   failure when [root] does not exist or cannot be read as a zip file.
     */
    fun providerEntries(root: File): Result<List<String>> = runCatching {
        val entryNames = when {
            root.isDirectory -> root.walkTopDown().filter { it.isFile }.map { it.relativeTo(root).invariantSeparatorsPath }.toList()
            root.isFile -> ZipFile(root).use { zip -> zip.entries().asSequence().filterNot { it.isDirectory }.map { it.name }.toList() }
            else -> throw FileNotFoundException("$root does not exist")
        }
        entryNames.filter { unversioned(it) in PROVIDER_PATHS }.sorted()
    }

    /**
     * Tells whether a module is one of [barred], by its group and module name alone.
     *
     * @param coordinates the module as `group:module:version`; the version is not read.
     * @param barred the barred modules, each as `group:module`, for example [DEFAULT_BARRED_MODULES].
     * @return the matching `group:module` of [barred], or `null` when the module is not barred or
     *   [coordinates] has no group and module.
     */
    fun barredBy(coordinates: String, barred: Set<String>): String? =
        coordinates.split(':')
            .takeIf { parts -> parts.size >= 2 }
            ?.let { parts -> "${parts[0]}:${parts[1]}" }
            ?.takeIf { module -> module in barred }

    /**
     * Checks one file of a runtime classpath by content and, when its module is known, by name.
     *
     * Each finding is one line, `<file name> (<coordinates>): <rule>`, where the rule is
     * `holds <entry>` for each entry [providerEntries] finds, then `is the barred module
     * <group:module>` when [barredBy] matches. A file that breaks both rules gives a line for each.
     *
     * @param file a jar file or a directory of class files.
     * @param coordinates the module [file] comes from, as `group:module:version`, or `null` when it
     *   comes from no module; the lines then say `no module coordinates`.
     * @param barred the barred modules, each as `group:module`, for example [DEFAULT_BARRED_MODULES].
     * @return the finding lines, empty when [file] is no backend; or a failure when [file] does not
     *   exist or cannot be read as a zip file.
     */
    fun scan(file: File, coordinates: String?, barred: Set<String>): Result<List<String>> =
        providerEntries(file).map { entries ->
            val label = "${file.name} (${coordinates ?: "no module coordinates"})"
            val barredModule = coordinates?.let { barredBy(it, barred) }
            entries.map { entry -> "$label: holds $entry" } + listOfNotNull(barredModule?.let { "$label: is the barred module $it" })
        }

    // "META-INF/versions/<n>/<path>" is read as "<path>"; any other entry name is read as it stands.
    private fun unversioned(entryName: String): String =
        if (entryName.startsWith(MULTI_RELEASE_PREFIX)) entryName.removePrefix(MULTI_RELEASE_PREFIX).substringAfter('/', "")
        else entryName
}
