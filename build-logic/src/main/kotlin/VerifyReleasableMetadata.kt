//region 2. Intended Function
import org.gradle.api.DefaultTask
import org.gradle.api.GradleException
import org.gradle.api.file.ConfigurableFileCollection
import org.gradle.api.file.RegularFileProperty
import org.gradle.api.provider.MapProperty
import org.gradle.api.provider.Property
import org.gradle.api.tasks.Input
import org.gradle.api.tasks.InputFiles
import org.gradle.api.tasks.Optional
import org.gradle.api.tasks.OutputFile
import org.gradle.api.tasks.PathSensitive
import org.gradle.api.tasks.PathSensitivity
import org.gradle.api.tasks.TaskAction
//endregion

/**
 * Fails the build when a module's Gradle Module Metadata is not fit to publish.
 *
 * It reads the metadata files a consumer would receive, and fails when:
 * - a file's `component.version` is not [publishedVersion];
 * - a library variant names a module of [strictEdges] without `strictly` at its pin, or no library
 *   variant depends on it;
 * - [publishedVersion] is not a snapshot and a library variant asks for a version ending in
 *   `-SNAPSHOT`;
 * - [releaseTag] is set and is not [publishedVersion], with or without a leading `v`;
 * - there is nothing to check: no library variant in [moduleMetadata].
 *
 * The task is registered by `BotToolsBuild.registerVerifyReleasableMetadata`, wired into `check`
 * and run before every publication. It writes a one-line summary to [report] when it passes, so
 * unchanged metadata is not read again.
 */
abstract class VerifyReleasableMetadata : DefaultTask() {

    /** The Gradle Module Metadata files the module generates, one per publication. */
    @get:InputFiles
    // Content plus file name is enough: each publication's metadata content is what is checked; the
    // directory only serves the failure label.
    @get:PathSensitive(PathSensitivity.NAME_ONLY)
    abstract val moduleMetadata: ConfigurableFileCollection

    /** The version the module is published at. */
    @get:Input
    abstract val publishedVersion: Property<String>

    /**
     * The pins the metadata must carry: `group:module` to the version each is pinned at with
     * `strictly`. Empty for a module that pins nothing.
     */
    @get:Input
    abstract val strictEdges: MapProperty<String, String>

    /** The tag the release is cut from, with or without a leading `v`; absent when the build is no tagged release. */
    @get:Input
    @get:Optional
    abstract val releaseTag: Property<String>

    /** The summary written when the metadata is fit to publish. */
    @get:OutputFile
    abstract val report: RegularFileProperty

    /**
     * Runs the checks and writes [report].
     *
     * @throws GradleException listing the violations (at most 20) when any check fails, or
     *   when an input file cannot be read, or when there is nothing to check.
     */
    @TaskAction
    fun verify() {
        // Remove the last run's success record first: a failing run must leave no stale report behind.
        report.get().asFile.delete()
        val version = publishedVersion.get()
        val pins = strictEdges.get()
        val files = moduleMetadata.files.sortedBy { it.path }

        // An unreadable file fails the task here: the scan's Result is unwrapped per file.
        val scan = files.map { file ->
            ReleasableMetadataScan.scan(file, version, pins)
                .getOrElse { throw GradleException("$path: cannot read $file: ${it.message}", it) }
        }.fold(MetadataScan.EMPTY, MetadataScan::plus)

        val violations = scan.violations + listOfNotNull(ReleasableMetadataScan.tagViolation(releaseTag.orNull, version))
        if (scan.checkedVariants == 0) {
            throw GradleException("$path: no library variant to verify in the Gradle Module Metadata: ${files.map { it.name }}")
        }
        if (violations.isNotEmpty()) throw GradleException(failureMessage(version, violations))

        report.get().asFile.apply { parentFile.mkdirs() }
            .writeText("verified ${scan.checkedVariants} library variant(s) in ${files.size} metadata file(s) at $version\n")
    }

    private fun failureMessage(version: String, violations: List<String>): String =
        buildString {
            append("$path: the module metadata is not fit to publish at $version:")
            violations.take(MAX_LISTED).forEach { append("\n  - ").append(it) }
            if (violations.size > MAX_LISTED) append("\n  ... and ${violations.size - MAX_LISTED} more")
        }

    private companion object {
        /** How many violations the failure message lists before it counts the rest. */
        const val MAX_LISTED: Int = 20
    }
}
