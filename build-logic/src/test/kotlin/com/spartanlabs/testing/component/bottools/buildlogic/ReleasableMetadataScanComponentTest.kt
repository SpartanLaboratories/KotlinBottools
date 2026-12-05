package com.spartanlabs.testing.component.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import MetadataScan
import ReleasableMetadataScan
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * Component tests - [ReleasableMetadataScan] in isolation, on Gradle Module Metadata files that the
 * test writes itself: the strict pins of the expected dependencies (present, plain, wrong, missing,
 * on the dependency or among the constraints, in one variant only), snapshot requirements at a
 * release and at a snapshot version, the component's version, which variants count, unreadable
 * input, and the release tag. It starts no Gradle build.
 */
class ReleasableMetadataScanComponentTest {

    @TempDir
    lateinit var dir: File

    private val group = "io.github.spartanlaboratories"
    private val core = "$group:bottools-core"
    private val pins = mapOf(core to "1.0.0")

    // One entry of a variant's dependencies or dependencyConstraints list, with the version fields given.
    private fun entry(coordinates: String, requires: String? = null, strictly: String? = null, prefers: String? = null): String {
        val (entryGroup, entryModule) = coordinates.split(':')
        val version = listOfNotNull(
            requires?.let { """"requires": "$it"""" },
            strictly?.let { """"strictly": "$it"""" },
            prefers?.let { """"prefers": "$it"""" },
        ).joinToString(", ")
        return /*language=JSON*/ """{"group": "$entryGroup", "module": "$entryModule", "version": {$version}}"""
    }

    private fun variant(
        name: String,
        usage: String,
        category: String = "library",
        dependencies: List<String> = emptyList(),
        constraints: List<String> = emptyList(),
    ): String =
        /*language=JSON*/ """{"name": "$name", "attributes": {"org.gradle.usage": "$usage", "org.gradle.category": "$category"}, """ +
            """"dependencies": [${dependencies.joinToString(", ")}], "dependencyConstraints": [${constraints.joinToString(", ")}]}"""

    private fun apiElements(dependencies: List<String> = emptyList(), constraints: List<String> = emptyList()): String =
        variant("apiElements", "java-api", dependencies = dependencies, constraints = constraints)

    private fun runtimeElements(dependencies: List<String> = emptyList(), constraints: List<String> = emptyList()): String =
        variant("runtimeElements", "java-runtime", dependencies = dependencies, constraints = constraints)

    private fun metadata(componentVersion: String, vararg variants: String): File =
        File(dir, "maven/module.json").also { file ->
            file.parentFile.mkdirs()
            file.writeText(
                /*language=JSON*/ """{"formatVersion": "1.1", "component": {"group": "$group", "module": "bottools", "version": "$componentVersion"}, """ +
                    """"variants": [${variants.joinToString(", ")}]}""",
            )
        }

    // The shape Gradle writes for a pinned dependency: a plain dependency beside a strict constraint.
    private val plainCore = entry(core, requires = "1.0.0")
    private val strictCore = entry(core, requires = "1.0.0", strictly = "1.0.0")

    //region the pins
    @Test
    fun `strict pins in both library variants have no violations`() {
        val file = metadata(
            "1.0.0",
            apiElements(listOf(plainCore), listOf(strictCore)),
            runtimeElements(listOf(plainCore), listOf(strictCore)),
        )

        assertEquals(Result.success(MetadataScan(2, emptyList())), ReleasableMetadataScan.scan(file, "1.0.0", pins))
    }

    @Test
    fun `a plain requirement with no strictly is reported with its variant and dependency`() {
        val file = metadata(
            "1.0.0",
            apiElements(listOf(plainCore)),
            runtimeElements(listOf(plainCore), listOf(strictCore)),
        )

        assertEquals(
            listOf("maven/module.json: variant 'apiElements' asks for $core without strictly 1.0.0"),
            ReleasableMetadataScan.scan(file, "1.0.0", pins).getOrThrow().violations,
        )
    }

    @Test
    fun `a strictly at another version is reported`() {
        val file = metadata(
            "1.0.0",
            apiElements(listOf(plainCore), listOf(entry(core, requires = "0.9.0", strictly = "0.9.0"))),
            runtimeElements(listOf(plainCore), listOf(strictCore)),
        )

        assertEquals(
            listOf("maven/module.json: variant 'apiElements' asks for $core strictly 0.9.0, not 1.0.0"),
            ReleasableMetadataScan.scan(file, "1.0.0", pins).getOrThrow().violations,
        )
    }

    @Test
    fun `an expected dependency that no library variant depends on is reported`() {
        val absent = metadata("1.0.0", apiElements(), runtimeElements())
        assertEquals(
            listOf("maven/module.json: no library variant depends on $core"),
            ReleasableMetadataScan.scan(absent, "1.0.0", pins).getOrThrow().violations,
        )

        // A constraint alone is no dependency: the module is constrained but never asked for.
        val constrainedOnly = metadata("1.0.0", apiElements(constraints = listOf(strictCore)), runtimeElements(constraints = listOf(strictCore)))
        assertEquals(
            listOf("maven/module.json: no library variant depends on $core"),
            ReleasableMetadataScan.scan(constrainedOnly, "1.0.0", pins).getOrThrow().violations,
        )
    }

    @Test
    fun `a pin on the dependency itself counts like a pin among the constraints`() {
        val file = metadata("1.0.0", apiElements(listOf(strictCore)), runtimeElements(listOf(strictCore)))

        assertEquals(Result.success(MetadataScan(2, emptyList())), ReleasableMetadataScan.scan(file, "1.0.0", pins))
    }

    @Test
    fun `a dependency in only one variant passes when its pin is right`() {
        val file = metadata("1.0.0", apiElements(), runtimeElements(listOf(plainCore), listOf(strictCore)))

        assertEquals(Result.success(MetadataScan(2, emptyList())), ReleasableMetadataScan.scan(file, "1.0.0", pins))
    }
    //endregion

    //region snapshots and versions
    @Test
    fun `a snapshot requirement at a release version is reported, in either list`() {
        val file = metadata(
            "1.0.0",
            apiElements(listOf(entry("com.example:lib", prefers = "1.1.0-SNAPSHOT"))),
            runtimeElements(constraints = listOf(entry("com.example:other", requires = "2.0.0-SNAPSHOT", strictly = "2.0.0-SNAPSHOT"))),
        )

        assertEquals(
            listOf(
                "maven/module.json: variant 'apiElements' asks for com.example:lib at 1.1.0-SNAPSHOT, a snapshot, for the release 1.0.0",
                "maven/module.json: variant 'runtimeElements' asks for com.example:other at 2.0.0-SNAPSHOT, a snapshot, for the release 1.0.0",
            ),
            ReleasableMetadataScan.scan(file, "1.0.0", emptyMap()).getOrThrow().violations,
        )
    }

    @Test
    fun `a snapshot requirement at a snapshot version has no violations`() {
        val file = metadata(
            "1.0.0-SNAPSHOT",
            apiElements(listOf(entry("com.example:lib", requires = "1.1.0-SNAPSHOT"))),
            runtimeElements(constraints = listOf(entry("com.example:other", strictly = "2.0.0-SNAPSHOT"))),
        )

        assertEquals(Result.success(MetadataScan(2, emptyList())), ReleasableMetadataScan.scan(file, "1.0.0-SNAPSHOT", emptyMap()))
    }

    @Test
    fun `a release candidate requirement at a release version has no violations`() {
        // Only -SNAPSHOT is refused: no other qualifier of a version is read.
        val stdlib = entry("org.jetbrains.kotlin:kotlin-stdlib", requires = "2.5.0-RC")
        val file = metadata("1.0.0", apiElements(listOf(stdlib)), runtimeElements(listOf(stdlib)))

        assertEquals(Result.success(MetadataScan(2, emptyList())), ReleasableMetadataScan.scan(file, "1.0.0", emptyMap()))
    }

    @Test
    fun `a component version other than the published version is reported`() {
        val file = metadata("1.0.1", apiElements(), runtimeElements())

        assertEquals(
            listOf("maven/module.json: the component's version is 1.0.1, not the published 1.0.0"),
            ReleasableMetadataScan.scan(file, "1.0.0", emptyMap()).getOrThrow().violations,
        )
    }

    @Test
    fun `the sources variant is not checked`() {
        val file = metadata(
            "1.0.0",
            apiElements(),
            runtimeElements(),
            variant("sourcesElements", "java-runtime", category = "documentation", dependencies = listOf(entry("com.example:lib", requires = "1.1.0-SNAPSHOT"))),
        )

        assertEquals(Result.success(MetadataScan(2, emptyList())), ReleasableMetadataScan.scan(file, "1.0.0", emptyMap()))
    }
    //endregion

    //region counting and unreadable input
    @Test
    fun `metadata with no library variant counts zero and has no violations`() {
        val file = metadata("1.0.0", variant("sourcesElements", "java-runtime", category = "documentation"))

        assertEquals(Result.success(MetadataScan.EMPTY), ReleasableMetadataScan.scan(file, "1.0.0", emptyMap()))
    }

    @Test
    fun `a file that is missing, is not JSON or has no variants list is a failure`() {
        val notJson = File(dir, "not-json.json").apply { writeText("not json") }
        val noVariants = File(dir, "no-variants.json").apply { writeText(/*language=JSON*/ """{"formatVersion": "1.1", "component": {"version": "1.0.0"}}""") }

        assertTrue(ReleasableMetadataScan.scan(File(dir, "missing.json"), "1.0.0", emptyMap()).isFailure)
        assertTrue(ReleasableMetadataScan.scan(notJson, "1.0.0", emptyMap()).isFailure)
        assertTrue(ReleasableMetadataScan.scan(noVariants, "1.0.0", emptyMap()).isFailure)
    }

    @Test
    fun `scans add up`() {
        assertEquals(MetadataScan(3, listOf("a", "b")), MetadataScan(1, listOf("a")) + MetadataScan(2, listOf("b")))
        assertEquals(MetadataScan(1, listOf("a")), MetadataScan.EMPTY + MetadataScan(1, listOf("a")))
    }
    //endregion

    //region the release tag
    @Test
    fun `a tag equal to the version, with or without a leading v, is accepted`() {
        assertNull(ReleasableMetadataScan.tagViolation("v1.0.0", "1.0.0"))
        assertNull(ReleasableMetadataScan.tagViolation("1.0.0", "1.0.0"))
        assertNull(ReleasableMetadataScan.tagViolation("1.0.0a", "1.0.0a"))
    }

    @Test
    fun `a tag of another version is reported`() {
        assertEquals("the release tag 1.0.0 is not the published version 1.0.1", ReleasableMetadataScan.tagViolation("1.0.0", "1.0.1"))
        assertEquals("the release tag v1.0.0 is not the published version 1.0.1", ReleasableMetadataScan.tagViolation("v1.0.0", "1.0.1"))
    }

    @Test
    fun `no tag is accepted`() {
        assertNull(ReleasableMetadataScan.tagViolation(null, "1.0.0"))
    }
    //endregion
}
