//region 2. Intended Function
import org.gradle.api.DefaultTask
import org.gradle.api.GradleException
import org.gradle.api.file.ConfigurableFileCollection
import org.gradle.api.file.RegularFileProperty
import org.gradle.api.tasks.InputFiles
import org.gradle.api.tasks.OutputFile
import org.gradle.api.tasks.PathSensitive
import org.gradle.api.tasks.PathSensitivity
import org.gradle.api.tasks.TaskAction
//endregion

/**
 * Fails the build when a module's Gradle Module Metadata publishes test fixtures.
 *
 * It reads every variant of the metadata files a consumer would receive, and fails when:
 * - a variant's name starts with `testFixtures`;
 * - a variant carries a capability whose name ends with `-test-fixtures`;
 * - there is nothing to check: no variant in [moduleMetadata].
 *
 * `bottools.published-library` skips the variants `java-test-fixtures` and vanniktech add, so a failure means that skip was
 * removed, that a later release added another variant, or that a module registered a feature under the fixtures' name or
 * capability. The task is registered by `BotToolsBuild.registerVerifyNoPublishedTestFixtures`, wired into `check` and run
 * before every publication. It writes a one-line summary to [report] when it passes, so unchanged metadata is not read again.
 */
abstract class VerifyNoPublishedTestFixtures : DefaultTask() {

    /** The Gradle Module Metadata files the module generates, one per publication. */
    @get:InputFiles
    // Content plus file name is enough: the directory only serves the failure label.
    @get:PathSensitive(PathSensitivity.NAME_ONLY)
    abstract val moduleMetadata: ConfigurableFileCollection

    /** The summary written when no variant publishes test fixtures. */
    @get:OutputFile
    abstract val report: RegularFileProperty

    /**
     * Runs the check and writes [report]. It first removes the report of an earlier run, so a failing run leaves none. It
     * reads each metadata file in full, one after another, on the thread that runs the task.
     *
     * @throws GradleException listing the findings (at most 20) and the fix when a variant publishes test fixtures, when an
     *   input file cannot be read, or when there is nothing to check.
     */
    @TaskAction
    fun verify() {
        // Remove the last run's success record first: a failing run must leave no stale report behind.
        report.get().asFile.delete()
        val files = moduleMetadata.files.sortedBy { it.path }

        // An unreadable file fails the task here: the scan's Result is unwrapped per file.
        val scan = files.map { file ->
            TestFixturesScan.scan(file).getOrElse { throw GradleException("$path: cannot read $file: ${it.message}", it) }
        }.fold(FixturesScan.EMPTY, FixturesScan::plus)

        if (scan.checkedVariants == 0) {
            throw GradleException("$path: no variant to verify in the Gradle Module Metadata: ${files.map { it.name }}")
        }
        if (scan.findings.isNotEmpty()) throw GradleException(failureMessage(scan.findings))

        report.get().asFile.apply { parentFile.mkdirs() }
            .writeText("no test-fixtures variant in ${scan.checkedVariants} variant(s) of ${files.size} metadata file(s)\n")
    }

    private fun failureMessage(findings: List<String>): String =
        buildString {
            append("$path: the module metadata publishes test fixtures:")
            findings.take(MAX_LISTED).forEach { append("\n  - ").append(it) }
            if (findings.size > MAX_LISTED) append("\n  ... and ${findings.size - MAX_LISTED} more")
            append(
                "\nTest fixtures stay out of every publication. bottools.published-library skips the three variants of " +
                    "java-test-fixtures; remove whatever else publishes a variant named testFixtures… or a capability named " +
                    "…-test-fixtures.",
            )
        }

    private companion object {
        /** How many findings the failure message lists before it counts the rest. */
        const val MAX_LISTED: Int = 20
    }
}
