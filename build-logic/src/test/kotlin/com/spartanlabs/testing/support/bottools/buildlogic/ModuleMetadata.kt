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
 * attributes, capabilities, dependencies, dependency constraints and files, as a nested build's
 * `generateMetadataFileFor<Publication>Publication` task wrote them.
 *
 * The file is parsed with `groovy.json.JsonSlurper`, which arrives with `gradleApi()`; no dependency is
 * declared for it.
 *
 * @property variants the variants, in file order; a read-only list.
 */
class ModuleMetadata private constructor(val variants: List<Variant>) {

    /** Each variant's name mapped to its attributes; a read-only map. */
    val variantAttributes: Map<String, Map<String, Any?>> get() = variants.associate { it.name to it.attributes }

    /**
     * The variant named [name].
     *
     * @param name the variant, for example `apiElements`.
     * @return the variant, or a failure ([NoSuchElementException]) when there is none.
     */
    fun variant(name: String): Result<Variant> =
        variants.firstOrNull { it.name == name }
            ?.let { Result.success(it) }
            ?: Result.failure(NoSuchElementException("No variant '$name' in ${variants.map { it.name }}"))

    /**
     * The `org.gradle.jvm.version` attribute of the variant named [variantName].
     *
     * @param variantName the variant, for example `runtimeElements`.
     * @return the attribute's value converted with `toInt()`, or a failure ([NoSuchElementException])
     *   when the variant or the attribute is missing or the value is not a number.
     */
    fun jvmVersion(variantName: String): Result<Int> =
        variant(variantName).mapCatching { variant ->
            (variant.attributes[JVM_VERSION_ATTRIBUTE] as? Number)?.toInt()
                ?: throw NoSuchElementException("Variant '$variantName' has no numeric $JVM_VERSION_ATTRIBUTE: ${variant.attributes}")
        }

    /**
     * One variant. Every list is read-only, in file order, and empty when the variant declares none.
     *
     * @property name the variant name.
     * @property attributes the attributes, key to value.
     * @property capabilities the capabilities as `group:name:version`.
     * @property dependencies the entries of `dependencies[]`: the edges to other modules.
     * @property dependencyConstraints the entries of `dependencyConstraints[]`: versions set for
     *   modules without an edge of their own, which is where a strict pin beside a project
     *   dependency is published.
     * @property files the `name` of each file entry.
     */
    class Variant(
        val name: String,
        val attributes: Map<String, Any?>,
        val capabilities: List<String>,
        val dependencies: List<Dependency>,
        val dependencyConstraints: List<Dependency>,
        val files: List<String>,
    )

    /**
     * One dependency or dependency constraint of a variant.
     *
     * @property group the group.
     * @property module the module name.
     * @property requires the `version.requires` text, or `null` when none is declared.
     * @property strictly the `version.strictly` text, or `null` when the entry is not strict.
     */
    class Dependency(val group: String, val module: String, val requires: String?, val strictly: String?) {
        /** `group:module:requires`, with `*` for no required version, followed by ` strictly <version>` for a strict entry. */
        override fun toString(): String = "$group:$module:${requires ?: "*"}" + (strictly?.let { " strictly $it" } ?: "")
    }

    /** Factory for parsed metadata. */
    companion object {
        /** The Gradle attribute that carries a variant's target JVM version. */
        const val JVM_VERSION_ATTRIBUTE: String = "org.gradle.jvm.version"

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
                val attributes = (variant["attributes"] as? Map<*, *>).orEmpty()
                Variant(
                    name = variant["name"].toString(),
                    attributes = attributes.entries.associate { (key, value) -> key.toString() to value },
                    capabilities = entries(variant["capabilities"]).map { "${it["group"]}:${it["name"]}:${it["version"]}" },
                    dependencies = dependencies(variant["dependencies"]),
                    dependencyConstraints = dependencies(variant["dependencyConstraints"]),
                    files = entries(variant["files"]).map { it["name"].toString() },
                )
            }
        }.map { ModuleMetadata(it) }

        // The JSON objects of a list field; no object when the field is absent or is not a list.
        private fun entries(field: Any?): List<Map<*, *>> = (field as? List<*>).orEmpty().filterIsInstance<Map<*, *>>()

        // dependencies[] and dependencyConstraints[] share one entry shape: group, module and an optional version object.
        private fun dependencies(field: Any?): List<Dependency> =
            entries(field).map { entry ->
                val version = entry["version"] as? Map<*, *>
                Dependency(
                    group = entry["group"].toString(),
                    module = entry["module"].toString(),
                    requires = version?.get("requires")?.toString(),
                    strictly = version?.get("strictly")?.toString(),
                )
            }
    }
}
