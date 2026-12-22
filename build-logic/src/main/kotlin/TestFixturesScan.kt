//region 2. Intended Function
import groovy.json.JsonSlurper
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

/**
 * What one scan of a Gradle Module Metadata file looked at and what it found. Immutable: a scan is a value, and [plus]
 * returns a new one.
 *
 * @property checkedVariants how many variants the scan examined, of any category.
 * @property findings one line per variant and reason that makes the metadata publish test fixtures; empty when none does.
 */
data class FixturesScan(val checkedVariants: Int, val findings: List<String>) {

    /**
     * The combination of this scan and [other]: the counts added, this scan's findings followed by [other]'s.
     *
     * @param other the scan to combine with this one.
     * @return a new scan with the counts added and this scan's findings followed by [other]'s.
     */
    operator fun plus(other: FixturesScan): FixturesScan =
        FixturesScan(checkedVariants + other.checkedVariants, findings + other.findings)

    /** The neutral scan. */
    companion object {
        /** A scan that examined nothing and found nothing. */
        val EMPTY: FixturesScan = FixturesScan(0, emptyList())
    }
}

/**
 * The pure checks behind the `verifyNoPublishedTestFixtures` task: they read a Gradle Module Metadata file as a consumer
 * receives it and report every variant that publishes test fixtures, touching no Gradle API.
 *
 * Every variant is read, whatever its category: the fixtures' sources variant is a documentation variant. A variant publishes
 * test fixtures when its name starts with [VARIANT_PREFIX], or when it carries a capability whose name ends with
 * [CAPABILITY_SUFFIX]. Both comparisons are exact and case-sensitive.
 */
object TestFixturesScan {

    /** The start of the name of every variant `java-test-fixtures` and vanniktech add: `testFixtures`. */
    const val VARIANT_PREFIX: String = "testFixtures"

    /** The end of the name of the capability they carry: `-test-fixtures`. */
    const val CAPABILITY_SUFFIX: String = "-test-fixtures"

    /**
     * The findings of one variant: one for its name when the name starts with [VARIANT_PREFIX], then one for each capability
     * whose name ends with [CAPABILITY_SUFFIX], in file order.
     *
     * @param label the file as the findings name it, `<publication folder>/<file name>`.
     * @param variant one entry of the file's `variants` list; a field of another type than the file format gives is read as absent.
     * @return the finding lines, empty when the variant publishes no test fixtures.
     */
    fun findingsOf(label: String, variant: Map<*, *>): List<String> {
        val name = variant["name"] as? String
        val capabilities = (variant["capabilities"] as? List<*>)?.filterIsInstance<Map<*, *>>().orEmpty()
        return buildList {
            if (name != null && name.startsWith(VARIANT_PREFIX)) {
                add("$label: variant '$name' is a test-fixtures variant: its name starts with $VARIANT_PREFIX")
            }
            capabilities
                .filter { capability -> (capability["name"] as? String)?.endsWith(CAPABILITY_SUFFIX) == true }
                .forEach { capability ->
                    val coordinates = "${capability["group"]}:${capability["name"]}:${capability["version"]}"
                    add(
                        "$label: variant '$name' carries the test-fixtures capability $coordinates: " +
                            "its name ends with $CAPABILITY_SUFFIX",
                    )
                }
        }
    }

    /**
     * Reads one Gradle Module Metadata file and finds the variants that publish test fixtures.
     *
     * The file is a JSON object whose `variants` list holds one object per variant; of each, [findingsOf] reads the `name` and
     * the `capabilities` list, whose entries are objects with a `group`, a `name` and a `version`. An entry of `variants` that
     * is not an object is dropped and not counted. The whole file is read on the calling thread.
     *
     * @param file the `module.json` or `.module` file.
     * @return a [Result] holding the scan, whose `checkedVariants` counts the object entries of `variants` and whose findings
     *   are in variant order; or a failure when [file] is missing or unreadable, is not JSON, is not a JSON object or has no
     *   `variants` list.
     */
    fun scan(file: File): Result<FixturesScan> = runCatching {
        val root = JsonSlurper().parse(file) as? Map<*, *> ?: throw IllegalArgumentException("$file is not a JSON object")
        val variants = (root["variants"] as? List<*>)?.filterIsInstance<Map<*, *>>()
            ?: throw IllegalArgumentException("No 'variants' list in $file")
        val label = label(file)
        FixturesScan(variants.size, variants.flatMap { variant -> findingsOf(label, variant) })
    }

    // Gradle writes build/publications/<publication>/module.json, so the parent names the publication.
    private fun label(file: File): String = file.parentFile?.let { "${it.name}/${file.name}" } ?: file.name
}
