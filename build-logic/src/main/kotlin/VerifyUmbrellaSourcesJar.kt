//region 2. Intended Function
import org.gradle.api.DefaultTask
import org.gradle.api.GradleException
import org.gradle.api.file.ConfigurableFileCollection
import org.gradle.api.file.DirectoryProperty
import org.gradle.api.file.RegularFileProperty
import org.gradle.api.provider.ListProperty
import org.gradle.api.tasks.Input
import org.gradle.api.tasks.InputFile
import org.gradle.api.tasks.InputFiles
import org.gradle.api.tasks.Internal
import org.gradle.api.tasks.OutputFile
import org.gradle.api.tasks.PathSensitive
import org.gradle.api.tasks.PathSensitivity
import org.gradle.api.tasks.TaskAction
//endregion

/**
 * Fails the build when the umbrella module's sources jar does not hold the sources of the modules
 * it brings in.
 *
 * The umbrella has no source of its own: its sources jar is filled with the modules' sources, and
 * this task checks that the filling happened. What the jar must hold is taken from the modules'
 * real source files. It fails when:
 * - a Kotlin source file of a module is not in [archive] under its path relative to the module's
 *   `src/main/kotlin` folder;
 * - [archive] holds a Kotlin file that no module owns;
 * - no module has a Kotlin source file, so there is nothing to fold.
 *
 * The umbrella's build script registers the task and wires it into `check`. It writes a one-line
 * summary to [report] when it passes, so an unchanged jar is not read again.
 */
abstract class VerifyUmbrellaSourcesJar : DefaultTask() {

    /** The umbrella's sources jar. */
    @get:InputFile
    abstract val archive: RegularFileProperty

    /** The folder names of the modules whose sources the jar must hold, for example `bottools-core`. */
    @get:Input
    abstract val modules: ListProperty<String>

    /**
     * The directory the modules' folders sit in. It only tells which module a file of [sourceFiles]
     * belongs to, so it is no input of its own.
     */
    @get:Internal
    abstract val rootDirectory: DirectoryProperty

    /** The Kotlin source files of every module of [modules]: each module's `src/main/kotlin` tree. */
    @get:InputFiles
    @get:PathSensitive(PathSensitivity.RELATIVE)
    abstract val sourceFiles: ConfigurableFileCollection

    /** The summary written when the jar holds every module's sources. */
    @get:OutputFile
    abstract val report: RegularFileProperty

    /**
     * Runs the check and writes [report].
     *
     * @throws GradleException listing the violations (at most 20) when the jar does not
     *   hold the modules' sources, or when [archive] cannot be read.
     */
    @TaskAction
    fun verify() {
        // Remove the last run's success record first: a failing run must leave no stale report behind.
        report.get().asFile.delete()
        val jar = archive.get().asFile
        val moduleSources = UmbrellaJarScan.moduleSources(rootDirectory.get().asFile, modules.get(), sourceFiles.files)

        val entries = UmbrellaJarScan.entries(jar).getOrElse { throw GradleException("$path: cannot read $jar: ${it.message}", it) }
        val violations = UmbrellaJarScan.sources(entries, moduleSources).violations
        if (violations.isNotEmpty()) throw GradleException(failureMessage(violations))

        val withSource = moduleSources.values.filter { it.isNotEmpty() }
        report.get().asFile.apply { parentFile.mkdirs() }
            .writeText("sources jar: ${withSource.sumOf { it.size }} source file(s) of ${withSource.size} module(s) present\n")
    }

    private fun failureMessage(violations: List<String>): String =
        buildString {
            append("$path: the umbrella's sources jar does not hold the modules' sources:")
            violations.take(MAX_LISTED).forEach { append("\n  - ").append(it) }
            if (violations.size > MAX_LISTED) append("\n  ... and ${violations.size - MAX_LISTED} more")
        }

    private companion object {
        /** How many violations the failure message lists before it counts the rest. */
        const val MAX_LISTED: Int = 20
    }
}
