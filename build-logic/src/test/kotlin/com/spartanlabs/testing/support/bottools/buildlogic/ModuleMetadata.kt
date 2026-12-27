package com.spartanlabs.testing.support.bottools.buildlogic

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import groovy.json.JsonSlurper
//endregion

/**
 * The variants of a Gradle Module Metadata file (`module.json` or a published `.module`): each variant's
 * name and capabilities, as a nested build's `generateMetadataFileFor<Publication>Publication` task wrote
 * them.
 *
 * The file is parsed with `groovy.json.JsonSlurper`, which arrives with `gradleApi()`; no dependency is
 * declared for it.
 *
 * @property variants the variants, in file order; a read-only list.
 */
class ModuleMetadata private constructor(val variants: List<Variant>) {

    /**
     * One variant.
     *
     * @property name the variant name.
     * @property capabilities the capabilities as `group:name:version`; a read-only list in file order, empty when
     *   the variant declares none.
     */
    class Variant(val name: String, val capabilities: List<String>)

    /** Factory for parsed metadata. */
    companion object {
        /**
         * Parses a module metadata file.
         *
         * @param file the `module.json` or `.module` file.
         * @return the parsed metadata, or a failure when the file is missing or is not module
         *   metadata with a `variants` list.
         */
        fun parse(file: Path): Result<ModuleMetadata> = runCatching {
            val root = JsonSlurper().parse(file.toFile()) as? Map<*, *> ?: throw IllegalArgumentException("$file is not a JSON object")
            val variants = root["variants"] as? List<*> ?: throw IllegalArgumentException("No 'variants' list in $file")
            variants.filterIsInstance<Map<*, *>>().map { variant ->
                Variant(
                    name = variant["name"].toString(),
                    capabilities = entries(variant["capabilities"]).map { "${it["group"]}:${it["name"]}:${it["version"]}" },
                )
            }
        }.map { ModuleMetadata(it) }

        // The JSON objects of a list field; no object when the field is absent or is not a list.
        private fun entries(field: Any?): List<Map<*, *>> = (field as? List<*>).orEmpty().filterIsInstance<Map<*, *>>()
    }
}
