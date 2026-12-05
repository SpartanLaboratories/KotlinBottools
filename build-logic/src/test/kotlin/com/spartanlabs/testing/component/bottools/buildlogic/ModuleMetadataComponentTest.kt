package com.spartanlabs.testing.component.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.bottools.buildlogic.ModuleMetadata
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertIs
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * Component tests - [ModuleMetadata] in isolation, on module metadata files the test writes itself:
 * the variants with their attributes, capabilities, dependencies, dependency constraints and files,
 * the lookups by variant name, the JVM version attribute, and unreadable input. It starts no nested
 * build.
 */
class ModuleMetadataComponentTest {

    @TempDir
    lateinit var dir: File

    private fun file(name: String, content: String): Path = File(dir, name).apply { writeText(content) }.toPath()

    // An umbrella-shaped library: two library variants, each with an edge and a strict constraint on it.
    private fun umbrella(): ModuleMetadata = ModuleMetadata.parse(
        file(
            "module.json",
            /*language=JSON*/ """
            {
              "formatVersion": "1.1",
              "component": { "group": "com.example", "module": "umbrella", "version": "1.0.0" },
              "variants": [
                {
                  "name": "apiElements",
                  "attributes": { "org.gradle.category": "library", "org.gradle.jvm.version": 21, "org.gradle.usage": "java-api" },
                  "dependencies": [
                    { "group": "com.example", "module": "core", "version": { "requires": "1.0.0" } },
                    { "group": "org.jetbrains.kotlin", "module": "kotlin-stdlib" }
                  ],
                  "dependencyConstraints": [
                    { "group": "com.example", "module": "core", "version": { "strictly": "1.0.0", "requires": "1.0.0" } },
                    { "group": "com.example", "module": "extras", "version": { "requires": "2.0.0" } }
                  ],
                  "files": [
                    { "name": "umbrella-1.0.0.jar", "url": "umbrella-1.0.0.jar", "size": 261 }
                  ],
                  "capabilities": [
                    { "group": "com.example", "name": "umbrella", "version": "1.0.0" },
                    { "group": "com.example", "name": "umbrella-extra", "version": "1.0.0" }
                  ]
                },
                {
                  "name": "runtimeElements",
                  "attributes": { "org.gradle.category": "library", "org.gradle.jvm.version": 21, "org.gradle.usage": "java-runtime" }
                },
                {
                  "name": "sourcesElements",
                  "attributes": { "org.gradle.category": "documentation", "org.gradle.docstype": "sources" },
                  "files": [
                    { "name": "umbrella-1.0.0-sources.jar", "url": "umbrella-1.0.0-sources.jar", "size": 261 }
                  ]
                }
              ]
            }
            """.trimIndent(),
        ),
    ).getOrThrow()

    @Test
    fun `the variants come back in file order with their attributes, capabilities and files`() {
        val metadata = umbrella()

        assertEquals(listOf("apiElements", "runtimeElements", "sourcesElements"), metadata.variants.map { it.name })
        val api = metadata.variants.first()
        assertEquals(mapOf("org.gradle.category" to "library", "org.gradle.jvm.version" to 21, "org.gradle.usage" to "java-api"), api.attributes)
        assertEquals(listOf("com.example:umbrella:1.0.0", "com.example:umbrella-extra:1.0.0"), api.capabilities)
        assertEquals(listOf("umbrella-1.0.0.jar"), api.files)
    }

    @Test
    fun `a dependency has its requires version, and none when no version is declared`() {
        val dependencies = umbrella().variant("apiElements").getOrThrow().dependencies

        assertEquals(listOf("com.example:core:1.0.0", "org.jetbrains.kotlin:kotlin-stdlib:*"), dependencies.map { it.toString() })
        assertEquals(listOf<String?>("1.0.0", null), dependencies.map { it.requires })
        assertEquals(listOf<String?>(null, null), dependencies.map { it.strictly })
    }

    @Test
    fun `a constraint has its strictly and requires versions, and no strictly when it is a plain one`() {
        val constraints = umbrella().variant("apiElements").getOrThrow().dependencyConstraints

        assertEquals(listOf("com.example:core:1.0.0 strictly 1.0.0", "com.example:extras:2.0.0"), constraints.map { it.toString() })
        assertEquals(listOf("com.example" to "core", "com.example" to "extras"), constraints.map { it.group to it.module })
        assertEquals(listOf<String?>("1.0.0", "2.0.0"), constraints.map { it.requires })
        assertEquals(listOf<String?>("1.0.0", null), constraints.map { it.strictly })
    }

    @Test
    fun `a variant that declares none of the lists has empty ones`() {
        val runtime = umbrella().variant("runtimeElements").getOrThrow()

        assertTrue(runtime.capabilities.isEmpty())
        assertTrue(runtime.dependencies.isEmpty())
        assertTrue(runtime.dependencyConstraints.isEmpty())
        assertTrue(runtime.files.isEmpty())
    }

    @Test
    fun `the attributes of every variant are mapped by the variant's name`() {
        val attributes = umbrella().variantAttributes

        assertEquals(setOf("apiElements", "runtimeElements", "sourcesElements"), attributes.keys)
        assertEquals("java-runtime", attributes.getValue("runtimeElements")["org.gradle.usage"])
        assertEquals(mapOf("org.gradle.category" to "documentation", "org.gradle.docstype" to "sources"), attributes.getValue("sourcesElements"))
    }

    @Test
    fun `an unknown variant is a failure that names the known ones`() {
        val failure = umbrella().variant("testFixturesApiElements").exceptionOrNull()

        assertIs<NoSuchElementException>(failure)
        val message = failure.message.orEmpty()
        assertTrue("testFixturesApiElements" in message, message)
        assertTrue("apiElements, runtimeElements, sourcesElements" in message, message)
    }

    @Test
    fun `the JVM version of a variant is its numeric attribute`() {
        val metadata = umbrella()

        assertEquals(Result.success(21), metadata.jvmVersion("apiElements"))
        assertEquals(Result.success(21), metadata.jvmVersion("runtimeElements"))
    }

    @Test
    fun `the JVM version fails for an unknown variant, a variant without the attribute and a text value`() {
        val text = ModuleMetadata.parse(
            file("text.json", /*language=JSON*/ """{ "variants": [ { "name": "apiElements", "attributes": { "org.gradle.jvm.version": "21" } } ] }"""),
        ).getOrThrow()

        assertIs<NoSuchElementException>(umbrella().jvmVersion("missingElements").exceptionOrNull())
        assertIs<NoSuchElementException>(umbrella().jvmVersion("sourcesElements").exceptionOrNull())
        assertIs<NoSuchElementException>(text.jvmVersion("apiElements").exceptionOrNull())
    }

    @Test
    fun `a file with an empty variants list has no variant`() {
        val metadata = ModuleMetadata.parse(file("empty.json", /*language=JSON*/ """{ "variants": [] }""")).getOrThrow()

        assertTrue(metadata.variants.isEmpty())
        assertTrue(metadata.variantAttributes.isEmpty())
    }

    @Test
    fun `a file that does not exist, is not JSON, is not a JSON object or has no variants list is a failure`() {
        assertTrue(ModuleMetadata.parse(File(dir, "missing.json").toPath()).isFailure)
        assertTrue(ModuleMetadata.parse(file("plain.json", "plain text")).isFailure)
        assertTrue(ModuleMetadata.parse(file("array.json", "[]")).isFailure)
        assertTrue(ModuleMetadata.parse(file("no-variants.json", /*language=JSON*/ """{ "formatVersion": "1.1" }""")).isFailure)
        assertTrue(ModuleMetadata.parse(file("variants-not-a-list.json", /*language=JSON*/ """{ "variants": "none" }""")).isFailure)
    }
}
