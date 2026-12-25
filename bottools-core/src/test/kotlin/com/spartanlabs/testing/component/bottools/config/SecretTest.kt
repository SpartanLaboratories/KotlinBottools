package com.spartanlabs.testing.component.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.config.Secret
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.Serializable
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNotEquals
//endregion

/**
 * Component tests - [Secret]: it gives its text back, is equal by the text, has one hash and one printed text, and is
 * neither a text nor serializable.
 */
class SecretTest {

    @Test
    fun `expose gives the text back as it was given`() {
        listOf("", " a b\n", "sentinel-Zx9").forEach { text -> assertEquals(text, Secret(text).expose()) }
    }

    @Test
    fun `secrets are equal by their text`() {
        assertEquals(Secret("a"), Secret("a"))
        assertNotEquals(Secret("a"), Secret("b"))
        assertNotEquals(Secret("a"), Secret("aa"))
        assertFalse(Secret("a").equals("a"))
    }

    @Test
    fun `secrets that differ in an unpaired surrogate are not equal`() {
        assertEquals(Secret("\uD800"), Secret("\uD800"))
        assertNotEquals(Secret("\uD800"), Secret("?"))
        assertNotEquals(Secret("\uD800"), Secret("\uDC00"))
    }

    @Test
    fun `every secret has one hash and one printed text`() {
        assertEquals(Secret("a").hashCode(), Secret("b").hashCode())
        listOf("a", "").forEach { text -> assertEquals("Secret(***)", Secret(text).toString()) }
    }

    @Test
    fun `a secret is no text and cannot be serialized`() {
        listOf(CharSequence::class.java, Serializable::class.java).forEach { type ->
            assertFalse(type.isAssignableFrom(Secret::class.java), type.name)
        }
    }
}
