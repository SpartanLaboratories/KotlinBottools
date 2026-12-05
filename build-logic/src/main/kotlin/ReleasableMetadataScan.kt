//region 2. Intended Function
import groovy.json.JsonSlurper
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

/**
 * What one scan of a Gradle Module Metadata file looked at and what it found. Immutable: a scan is
 * a value, and [plus] returns a new one.
 *
 * @property checkedVariants how many library variants the scan examined.
 * @property violations one line per thing that makes the metadata unfit to publish; empty when
 *   everything holds.
 */
data class MetadataScan(val checkedVariants: Int, val violations: List<String>) {

    /**
     * The combination of this scan and [other]: both counts added, both violation lists joined.
     *
     * @param other the scan to combine with this one.
     * @return a new scan with the counts added and this scan's violations followed by [other]'s.
     */
    operator fun plus(other: MetadataScan): MetadataScan =
        MetadataScan(checkedVariants + other.checkedVariants, violations + other.violations)

    /** The neutral scan. */
    companion object {
        /** A scan that examined nothing and found nothing. */
        val EMPTY: MetadataScan = MetadataScan(0, emptyList())
    }
}

/**
 * The pure checks behind the `verifyReleasableMetadata` task: they read a Gradle Module Metadata
 * file as a consumer receives it and report what makes it unfit to publish, touching no Gradle API.
 *
 * Only library variants are read: those whose `org.gradle.category` is `library`. The sources and
 * javadoc variants carry another category and are left out.
 */
object ReleasableMetadataScan {

    private const val CATEGORY: String = "org.gradle.category"
    private const val SNAPSHOT_SUFFIX: String = "-SNAPSHOT"
    private const val DEPENDENCIES: String = "dependencies"
    private const val CONSTRAINTS: String = "dependencyConstraints"
    private val VERSION_FIELDS: List<String> = listOf("requires", "strictly", "prefers")

    /**
     * Checks one Gradle Module Metadata file against the version being published and the strict pins
     * its dependencies must carry. A violation is reported when:
     * - the file's `component.version` is not [publishedVersion];
     * - a library variant names a module of [strictEdges], among its dependencies or its dependency
     *   constraints, with no `strictly` or with a `strictly` other than the pin;
     * - [publishedVersion] is not a snapshot and an entry of a library variant's dependencies or
     *   dependency constraints asks for a version ending in `-SNAPSHOT`, as `requires`, `strictly`
     *   or `prefers`;
     * - no library variant has a module of [strictEdges] among its dependencies.
     *
     * No other qualifier of a version is read: a release candidate or a lettered version is not a
     * snapshot.
     *
     * @param file the `module.json` or `.module` file.
     * @param publishedVersion the version the module is published at.
     * @param strictEdges the pins the metadata must carry: `group:module` to the version each is
     *   pinned at with `strictly`; empty when the module pins nothing.
     * @return the scan, one library variant per count; or a failure when [file] is missing, is not
     *   JSON or has no `variants` list.
     */
    fun scan(file: File, publishedVersion: String, strictEdges: Map<String, String>): Result<MetadataScan> = runCatching {
        val root = JsonSlurper().parse(file) as? Map<*, *> ?: throw IllegalArgumentException("$file is not a JSON object")
        val variants = (root["variants"] as? List<*>)?.filterIsInstance<Map<*, *>>()
            ?: throw IllegalArgumentException("No 'variants' list in $file")
        val library = variants.filter { variant -> (variant["attributes"] as? Map<*, *>)?.get(CATEGORY) == "library" }
        val label = label(file)
        val componentVersion = (root["component"] as? Map<*, *>)?.get("version") as? String
        val release = !publishedVersion.endsWith(SNAPSHOT_SUFFIX)

        MetadataScan(
            checkedVariants = library.size,
            violations = buildList {
                if (componentVersion != publishedVersion) {
                    add("$label: the component's version is ${componentVersion ?: "nothing"}, not the published $publishedVersion")
                }
                library.forEach { variant ->
                    addAll(pinViolations(label, variant, strictEdges))
                    if (release) addAll(snapshotViolations(label, variant, publishedVersion))
                }
                strictEdges.keys
                    .filter { edge -> library.none { variant -> entries(variant, DEPENDENCIES).any { coordinatesOf(it) == edge } } }
                    .forEach { edge -> add("$label: no library variant depends on $edge") }
            },
        )
    }

    /**
     * Checks a release tag against the version being published.
     *
     * @param releaseTag the tag the release is cut from, with or without a leading `v`, or `null`
     *   when the build is not a tagged release.
     * @param publishedVersion the version the module is published at.
     * @return `null` when [releaseTag] is `null` or equals [publishedVersion] once a leading `v` is
     *   dropped; otherwise the violation's text.
     */
    fun tagViolation(releaseTag: String?, publishedVersion: String): String? =
        releaseTag
            ?.takeIf { tag -> tag.removePrefix("v") != publishedVersion }
            ?.let { tag -> "the release tag $tag is not the published version $publishedVersion" }

    // A pinned module may be named by the dependency itself and by a constraint beside it; the pin
    // holds when one of them carries it and none carries another. A variant that does not name the
    // module is not checked for it.
    private fun pinViolations(label: String, variant: Map<*, *>, strictEdges: Map<String, String>): List<String> =
        strictEdges.mapNotNull { (edge, pin) ->
            val named = (entries(variant, DEPENDENCIES) + entries(variant, CONSTRAINTS)).filter { coordinatesOf(it) == edge }
            val strictly = named.mapNotNull { versionField(it, "strictly") }
            val other = strictly.firstOrNull { it != pin }
            when {
                named.isEmpty() -> null
                other != null -> "$label: variant '${variant["name"]}' asks for $edge strictly $other, not $pin"
                strictly.isEmpty() -> "$label: variant '${variant["name"]}' asks for $edge without strictly $pin"
                else -> null
            }
        }

    // One line per entry and snapshot version, however many of the entry's version fields name it.
    private fun snapshotViolations(label: String, variant: Map<*, *>, publishedVersion: String): List<String> =
        (entries(variant, DEPENDENCIES) + entries(variant, CONSTRAINTS)).flatMap { entry ->
            VERSION_FIELDS.mapNotNull { field -> versionField(entry, field) }
                .filter { version -> version.endsWith(SNAPSHOT_SUFFIX) }
                .distinct()
                .map { version ->
                    "$label: variant '${variant["name"]}' asks for ${coordinatesOf(entry)} at $version, a snapshot, for the release $publishedVersion"
                }
        }

    // Gradle writes build/publications/<publication>/module.json, so the parent names the publication.
    private fun label(file: File): String = file.parentFile?.let { "${it.name}/${file.name}" } ?: file.name

    private fun entries(variant: Map<*, *>, list: String): List<Map<*, *>> =
        (variant[list] as? List<*>)?.filterIsInstance<Map<*, *>>().orEmpty()

    private fun coordinatesOf(entry: Map<*, *>): String = "${entry["group"]}:${entry["module"]}"

    private fun versionField(entry: Map<*, *>, field: String): String? = (entry["version"] as? Map<*, *>)?.get(field) as? String
}
