package com.spartanlabs.testing.component.bottools.id

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.bottools.id.NameKind
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.lang.reflect.Modifier
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertTrue
//endregion

/**
 * Component tests - the constructor of the seven names, each through [NameKind.ALL]: it keeps a text in the grammar,
 * and for any other text, empty, padded or upper case included, it throws [IllegalArgumentException] with the grammar's
 * constant message, never the text; each name is a final, comparable value class with a companion.
 */
class NameConstructorTest {

    private val message =
        "The name is not valid: expected one or more dot-separated segments of lowercase letters and digits, " +
            "each starting with a letter, with single underscores allowed inside a segment, at most 64 characters in all"

    // "\uFF41" is U+FF41, the fullwidth a.
    private val invalid = listOf("Zq9xW", "", " a", "A", "a..b", "a__b", "2fast", "a-b", "\uFF41", "a".repeat(65))

    @Test
    fun `a valid literal is kept`() {
        NameKind.ALL.forEach { kind ->
            listOf("a", "dota2", "dota2.matches", "reactionroles.default_role", "a".repeat(64)).forEach { text ->
                val name = kind.create(text)

                assertEquals(text, kind.type.getMethod("getValue").invoke(name), "$kind of $text")
                assertEquals(text, name.toString(), "$kind of $text")
            }
        }
    }

    @Test
    fun `a text outside the grammar throws IllegalArgumentException with the constant message`() {
        NameKind.ALL.forEach { kind ->
            invalid.forEach { text ->
                val thrown = assertFailsWith<IllegalArgumentException>("$kind of $text") { kind.create(text) }

                assertEquals(message, thrown.message, "$kind of $text")
            }
        }
    }

    @Test
    fun `the message holds none of a distinctive input`() {
        NameKind.ALL.forEach { kind ->
            listOf("Zq9xW", "Secret.Token", "x__y-z").forEach { text ->
                val thrown = assertFailsWith<IllegalArgumentException>("$kind of $text") { kind.create(text) }

                assertFalse(text in thrown.message.orEmpty(), "$kind of $text")
            }
        }
    }

    @Test
    fun `the constructor does not trim, does not fold case and refuses empty text`() {
        NameKind.ALL.forEach { kind ->
            assertFailsWith<IllegalArgumentException>(kind.typeName) { kind.create(" a") }
            assertFailsWith<IllegalArgumentException>(kind.typeName) { kind.create("A") }
            assertFailsWith<IllegalArgumentException>(kind.typeName) { kind.create("") }
        }
    }

    @Test
    fun `each name is a final, comparable value class with a companion`() {
        NameKind.ALL.forEach { kind ->
            val type = kind.type

            assertTrue(Modifier.isFinal(type.modifiers), "$kind is final")
            assertTrue(Comparable::class.java.isAssignableFrom(type), "$kind is Comparable")
            // box-impl is the static boxing method the compiler generates for a value class.
            assertTrue(
                type.declaredMethods.any { it.name == "box-impl" && Modifier.isStatic(it.modifiers) },
                "$kind is a value class",
            )
            // Companion is the static field a companion object compiles to.
            assertTrue(
                type.declaredFields.any { it.name == "Companion" && Modifier.isStatic(it.modifiers) },
                "$kind has a Companion",
            )
        }
    }
}
