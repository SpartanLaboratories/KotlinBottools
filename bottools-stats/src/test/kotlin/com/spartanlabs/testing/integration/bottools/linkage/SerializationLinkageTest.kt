package com.spartanlabs.testing.integration.bottools.linkage

import kotlinx.serialization.Serializable
import kotlinx.serialization.json.Json
import kotlin.test.Test
import kotlin.test.assertEquals

/**
 * Integration tests - kotlinx-serialization-json 1.13.0 works with the serialization compiler plugin at the
 * build's Kotlin version: a class the plugin processes encodes to the expected JSON and decodes back equal.
 * There is no production class under test.
 */
class SerializationLinkageTest {

    @Test
    fun `a serializable class encodes to the expected JSON and decodes back equal`() {
        // The type-driven calls find the serializer the compiler plugin generated at run time; detekt, which analyses
        // without that plugin, cannot see a generated member such as Probe.serializer().
        val probe = Probe(id = 7, name = "probe")
        val json = Json.encodeToString(probe)

        assertEquals("""{"id":7,"name":"probe"}""", json)
        assertEquals(probe, Json.decodeFromString<Probe>(json))
    }

    @Serializable
    private data class Probe(val id: Long, val name: String)
}
