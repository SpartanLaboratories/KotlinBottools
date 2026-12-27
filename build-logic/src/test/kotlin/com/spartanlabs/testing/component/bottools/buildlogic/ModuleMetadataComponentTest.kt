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
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * Component tests - [ModuleMetadata] in isolation, on module metadata files the test writes itself:
 * the variants with their names and capabilities, and unreadable input. It starts no nested build.
 */
class ModuleMetadataComponentTest {

    @TempDir
    lateinit var dir: File

    private fun file(name: String, content: String): Path = File(dir, name).apply { writeText(content) }.toPath()

    // An umbrella-shaped library: two library variants and its sources, with the fields Gradle writes beside the capabilities.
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
    fun `the variants come back in file order with their capabilities`() {
        val metadata = umbrella()

        assertEquals(listOf("apiElements", "runtimeElements", "sourcesElements"), metadata.variants.map { it.name })
        val api = metadata.variants.first()
        assertEquals(listOf("com.example:umbrella:1.0.0", "com.example:umbrella-extra:1.0.0"), api.capabilities)
    }

    @Test
    fun `a variant that declares no capability has none`() {
        val runtime = umbrella().variants.single { it.name == "runtimeElements" }

        assertTrue(runtime.capabilities.isEmpty())
    }

    @Test
    fun `a file with an empty variants list has no variant`() {
        val metadata = ModuleMetadata.parse(file("empty.json", /*language=JSON*/ """{ "variants": [] }""")).getOrThrow()

        assertTrue(metadata.variants.isEmpty())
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
