//region 2. Intended Function
import org.gradle.api.DefaultTask
import org.gradle.api.GradleException
import org.gradle.api.file.ConfigurableFileCollection
import org.gradle.api.file.RegularFileProperty
import org.gradle.api.provider.MapProperty
import org.gradle.api.provider.SetProperty
import org.gradle.api.tasks.Classpath
import org.gradle.api.tasks.Input
import org.gradle.api.tasks.OutputFile
import org.gradle.api.tasks.TaskAction
//endregion

/**
 * Fails the build when a published module's runtime dependencies bring in a logging backend.
 *
 * A library logs through an API and leaves the choice of backend to the application. The task reads
 * the module's resolved runtime classpath, and fails when one of [files]:
 * - holds the entry slf4j looks for to find its backend: the slf4j 2 provider file or the slf4j 1
 *   binder class, also under `META-INF/versions/<n>/`;
 * - comes from a module of [barredModules], whatever it holds.
 *
 * The slf4j API, the bridges that route another logging API to slf4j, and kotlin-logging are no
 * backend and pass. An empty classpath passes. The module's own jar is not one of [files], so
 * nothing in it is checked.
 *
 * The task is registered by `BotToolsBuild.registerVerifyNoLoggingBackend` and wired into `check`.
 * It writes a one-line summary to [report] when it passes, so an unchanged module is not scanned
 * again.
 */
abstract class VerifyNoLoggingBackend : DefaultTask() {

    /** The files of the module's resolved runtime classpath: the jars and class directories checked. */
    @get:Classpath
    abstract val files: ConfigurableFileCollection

    /**
     * The module each of [files] comes from: file name to `group:module:version`. A file with no
     * entry, such as another module of this build, is checked by content only.
     */
    @get:Input
    abstract val coordinates: MapProperty<String, String>

    /**
     * The modules that are refused by name, each as `group:module`. Defaults to
     * [LoggingBackendScan.DEFAULT_BARRED_MODULES]; a value set here replaces that list.
     */
    @get:Input
    abstract val barredModules: SetProperty<String>

    /** The summary written when the runtime classpath holds no logging backend. */
    @get:OutputFile
    abstract val report: RegularFileProperty

    init {
        barredModules.convention(LoggingBackendScan.DEFAULT_BARRED_MODULES)
    }

    /**
     * Runs the check and writes [report].
     *
     * @throws GradleException listing the findings (at most 20) and the fix when a file is
     *   a logging backend, or when a file cannot be read.
     */
    @TaskAction
    fun verify() {
        // Remove the last run's success record first: a failing run must leave no stale report behind.
        report.get().asFile.delete()
        val barred = barredModules.get()
        val moduleOf = coordinates.get()
        val checked = files.files.sortedBy { it.path }

        // An unreadable file fails the task here: the scan's Result is unwrapped per file.
        val findings = checked.flatMap { file ->
            LoggingBackendScan.scan(file, moduleOf[file.name], barred)
                .getOrElse { throw GradleException("$path: cannot read $file: ${it.message}", it) }
        }
        if (findings.isNotEmpty()) throw GradleException(failureMessage(findings))

        report.get().asFile.apply { parentFile.mkdirs() }
            .writeText("no logging backend on the runtime classpath: ${checked.size} artifact(s) checked\n")
    }

    private fun failureMessage(findings: List<String>): String =
        buildString {
            append("$path: the runtime classpath of a published module holds a logging backend:")
            findings.take(MAX_LISTED).forEach { append("\n  - ").append(it) }
            if (findings.size > MAX_LISTED) append("\n  ... and ${findings.size - MAX_LISTED} more")
            append("\nA library ships no logging backend; the application chooses one. Move it to testRuntimeOnly.")
        }

    private companion object {
        /** How many findings the failure message lists before it counts the rest. */
        const val MAX_LISTED: Int = 20
    }
}
