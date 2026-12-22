package com.spartanlabs.testing.component.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import FixturesScan
import TestFixturesScan
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * Component tests - [TestFixturesScan] in isolation, on Gradle Module Metadata files that the test writes itself, with the
 * variant names and capabilities a module with `java-test-fixtures` publishes when nothing skips them: clean metadata, the
 * three fixtures variants, a documentation variant, a variant found by its name alone or by its capability alone, names and
 * capabilities that merely resemble the pattern, a variant with no attributes or capabilities, an empty list, unreadable
 * input and the label. It starts no Gradle build.
 */
class TestFixturesScanComponentTest {

    @TempDir
    lateinit var dir: File

    private val group = "io.github.spartanlaboratories"
    private val version = "1.0.0-SNAPSHOT"
    private val fixturesCapability = "bottools-core-test-fixtures"

    private fun capability(name: String): String =
        /*language=JSON*/ """{"group": "$group", "name": "$name", "version": "$version"}"""

    private fun variant(name: String, usage: String, category: String = "library", capabilities: List<String> = emptyList()): String =
        /*language=JSON*/ """{"name": "$name", "attributes": {"org.gradle.usage": "$usage", "org.gradle.category": "$category"}, """ +
            """"capabilities": [${capabilities.joinToString(", ") { capability(it) }}]}"""

    private val apiElements = variant("apiElements", "java-api")
    private val runtimeElements = variant("runtimeElements", "java-runtime")
    private val sourcesElements = variant("sourcesElements", "java-runtime", category = "documentation")

    // The fixtures' sources variant as vanniktech writes it: a documentation variant with the fixtures' capability and jar.
    private val testFixturesSourcesElements =
        /*language=JSON*/ """{"name": "testFixturesSourcesElements", "attributes": {"org.gradle.usage": "java-runtime", """ +
            """"org.gradle.category": "documentation", "org.gradle.docstype": "sources"}, """ +
            """"capabilities": [${capability(fixturesCapability)}], """ +
            """"files": [{"name": "bottools-core-1.0.0-SNAPSHOT-test-fixtures-sources.jar", "url": "bottools-core-1.0.0-SNAPSHOT-test-fixtures-sources.jar"}]}"""

    private fun metadata(vararg variants: String, publication: String = "maven"): File =
        File(dir, "$publication/module.json").also { file ->
            file.parentFile.mkdirs()
            file.writeText(
                /*language=JSON*/ """{"formatVersion": "1.1", "component": {"group": "$group", "module": "bottools-core", "version": "$version"}, """ +
                    """"variants": [${variants.joinToString(", ")}]}""",
            )
        }

    private fun findings(file: File): List<String> = TestFixturesScan.scan(file).getOrThrow().findings

    //region what is found
    @Test
    fun `clean metadata has no finding and counts its three variants`() {
        assertEquals(Result.success(FixturesScan(3, emptyList())), TestFixturesScan.scan(metadata(apiElements, runtimeElements, sourcesElements)))
    }

    @Test
    fun `the three fixtures variants with their capability count six and give three findings by name and three by capability`() {
        val file = metadata(
            apiElements,
            runtimeElements,
            sourcesElements,
            variant("testFixturesApiElements", "java-api", capabilities = listOf(fixturesCapability)),
            variant("testFixturesRuntimeElements", "java-runtime", capabilities = listOf(fixturesCapability)),
            testFixturesSourcesElements,
        )

        val scan = TestFixturesScan.scan(file).getOrThrow()

        assertEquals(6, scan.checkedVariants)
        assertEquals(6, scan.findings.size, "unexpected findings: ${scan.findings}")
        assertEquals(3, scan.findings.count { it.contains("its name starts with testFixtures") }, "unexpected findings: ${scan.findings}")
        assertEquals(3, scan.findings.count { it.contains("its name ends with -test-fixtures") }, "unexpected findings: ${scan.findings}")
    }

    @Test
    fun `a documentation variant is read`() {
        val found = findings(metadata(apiElements, runtimeElements, testFixturesSourcesElements))

        assertEquals(2, found.size, "unexpected findings: $found")
        assertTrue(found.all { it.contains("'testFixturesSourcesElements'") }, "unexpected findings: $found")
    }

    @Test
    fun `a variant named like the fixtures with its own default capability is found by its name alone`() {
        val found = findings(metadata(variant("testFixturesExtraApiElements", "java-api", capabilities = listOf("bottools-core-test-fixtures-extra"))))

        assertEquals(
            listOf("maven/module.json: variant 'testFixturesExtraApiElements' is a test-fixtures variant: its name starts with testFixtures"),
            found,
        )
    }

    @Test
    fun `a variant of another name with the fixtures capability is found by its capability alone`() {
        val found = findings(metadata(variant("extrasApiElements", "java-api", capabilities = listOf(fixturesCapability))))

        assertEquals(
            listOf(
                "maven/module.json: variant 'extrasApiElements' carries the test-fixtures capability " +
                    "$group:$fixturesCapability:$version: its name ends with -test-fixtures",
            ),
            found,
        )
    }

    @Test
    fun `names and capabilities that merely resemble the pattern give no finding`() {
        val file = metadata(
            variant("fixturesApiElements", "java-api"),
            variant("TestFixturesApiElements", "java-api"),
            variant("apiTestFixtures", "java-api"),
            variant("apiElements", "java-api", capabilities = listOf("bottools-core")),
            variant("runtimeElements", "java-runtime", capabilities = listOf("bottools-core-test-fixtures-extra")),
        )

        assertEquals(Result.success(FixturesScan(5, emptyList())), TestFixturesScan.scan(file))
    }

    @Test
    fun `a variant with no attributes and no capabilities is counted and gives no finding`() {
        assertEquals(Result.success(FixturesScan(1, emptyList())), TestFixturesScan.scan(metadata(/*language=JSON*/ """{"name": "bareElements"}""")))
    }

    @Test
    fun `entries of the variants list that are not objects are dropped and not counted`() {
        val file = File(dir, "maven/module.json").apply {
            parentFile.mkdirs()
            writeText(/*language=JSON*/ """{"variants": ["testFixturesApiElements", 7, null, [], {"name": "apiElements"}]}""")
        }

        assertEquals(Result.success(FixturesScan(1, emptyList())), TestFixturesScan.scan(file))
    }

    @Test
    fun `an empty variants list counts zero and gives no finding`() {
        assertEquals(Result.success(FixturesScan(0, emptyList())), TestFixturesScan.scan(metadata()))
    }
    //endregion

    //region unreadable input and the label
    @Test
    fun `a file that is missing, is not JSON, is a JSON array or has no variants list is a failure naming the file or the problem`() {
        val missing = File(dir, "missing.json")
        val notJson = File(dir, "not-json.json").apply { writeText("not json") }
        val array = File(dir, "array.json").apply { writeText(/*language=JSON*/ """[{"name": "apiElements"}]""") }
        val noVariants = File(dir, "no-variants.json").apply { writeText(/*language=JSON*/ """{"formatVersion": "1.1"}""") }

        val missingFailure = TestFixturesScan.scan(missing).exceptionOrNull()
        assertTrue(missingFailure != null && missingFailure.message.orEmpty().contains("missing.json"), "unexpected failure: $missingFailure")
        val notJsonFailure = TestFixturesScan.scan(notJson).exceptionOrNull()
        assertTrue(notJsonFailure != null && NOT_JSON_PROBLEM in notJsonFailure.message.orEmpty(), "unexpected failure: $notJsonFailure")
        assertEquals("$array is not a JSON object", TestFixturesScan.scan(array).exceptionOrNull()?.message)
        assertEquals("No 'variants' list in $noVariants", TestFixturesScan.scan(noVariants).exceptionOrNull()?.message)
    }

    @Test
    fun `the label names the publication folder and the file`() {
        val found = findings(metadata(variant("testFixturesApiElements", "java-api"), publication = "pluginMaven"))

        assertTrue(found.single().startsWith("pluginMaven/module.json: "), "unexpected findings: $found")
    }
    //endregion

    private companion object {
        // What the JSON parser's failure says of a file that is not JSON: the problem, in the parser's own words.
        const val NOT_JSON_PROBLEM: String = "not parse properly"
    }
}
