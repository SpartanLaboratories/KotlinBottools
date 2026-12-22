package com.spartanlabs.testing.deterministic.bottools.id

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.id.NameSyntax
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertIs
//endregion

/**
 * Deterministic tests - the grammar every name is checked by, through its internal validator: each table pairs a
 * literal text with whether it is a name, at the bound of 64 unless a row says otherwise, and the phrase, the
 * constructor's message and the failure are pinned to their literal text.
 */
class NameSyntaxDeterministicTest {

    //region Fixtures
    private val phrase64 =
        "one or more dot-separated segments of lowercase letters and digits, each starting with a letter, " +
            "with single underscores allowed inside a segment, at most 64 characters in all"

    // 67 differs from the names' 64 on purpose, so the rows show that the bound parameter is honored.
    private val phrase67 =
        "one or more dot-separated segments of lowercase letters and digits, each starting with a letter, " +
            "with single underscores allowed inside a segment, at most 67 characters in all"

    private fun valid(text: String, maxLength: Int = 64): Boolean = NameSyntax.isValid(text, maxLength)
    //endregion

    //region Accepted names
    @Test
    fun `valid names`() {
        assertEquals(true, valid("a"))
        assertEquals(true, valid("z"))
        assertEquals(true, valid("a1"))
        assertEquals(true, valid("a_b"))
        assertEquals(true, valid("a_1"))
        assertEquals(true, valid("a1_b2"))
        assertEquals(true, valid("a1_b2_c3"))
        assertEquals(true, valid("dota2"))
        assertEquals(true, valid("dota2.matches"))
        assertEquals(true, valid("reactionroles.default_role"))
        assertEquals(true, valid("a.b.c"))
        assertEquals(true, valid("a_b.c_d"))
        assertEquals(true, valid("kv.core"))
    }
    //endregion

    //region The bound
    @Test
    fun `the bound, dots counted`() {
        assertEquals(true, valid("a".repeat(64)))
        assertEquals(false, valid("a".repeat(65)))
        // A dot counts toward the 64: each row below lands on the bound or one past it.
        assertEquals(true, valid("a".repeat(31) + "." + "a".repeat(32)))
        assertEquals(false, valid("a".repeat(32) + "." + "a".repeat(32)))
        assertEquals(false, valid("a".repeat(63) + "."))
        assertEquals(true, valid(("a".repeat(9) + ".").repeat(6) + "a".repeat(4)))
    }

    @Test
    fun `the bound as a parameter`() {
        assertEquals(true, valid("a".repeat(67), maxLength = 67))
        assertEquals(false, valid("a".repeat(68), maxLength = 67))
        assertEquals(true, valid("a", maxLength = 1))
        assertEquals(false, valid("ab", maxLength = 1))
        listOf(0, 1, 64, 67, Int.MAX_VALUE).forEach { bound -> assertEquals(false, valid("", maxLength = bound)) }
    }
    //endregion

    //region Refused text
    @Test
    fun `empty text and empty segments`() {
        assertEquals(false, valid(""))
        assertEquals(false, valid("."))
        assertEquals(false, valid(".a"))
        assertEquals(false, valid("a."))
        assertEquals(false, valid("a..b"))
        assertEquals(false, valid(".."))
        assertEquals(false, valid("a.b."))
        assertEquals(false, valid(".a.b"))
    }

    @Test
    fun `a leading digit or underscore`() {
        assertEquals(false, valid("1"))
        assertEquals(false, valid("1a"))
        assertEquals(false, valid("a.1"))
        assertEquals(false, valid("a.1b"))
        assertEquals(false, valid("_a"))
        assertEquals(false, valid("a._b"))
    }

    @Test
    fun underscores() {
        assertEquals(false, valid("a_"))
        assertEquals(false, valid("a__b"))
        assertEquals(false, valid("a_.b"))
        assertEquals(false, valid("a._b"))
        assertEquals(false, valid("_"))
        assertEquals(false, valid("a___b"))
        assertEquals(true, valid("a_b"))
        assertEquals(true, valid("a_1"))
        assertEquals(true, valid("a1_2"))
    }

    @Test
    fun `upper case`() {
        assertEquals(false, valid("A"))
        assertEquals(false, valid("aB"))
        assertEquals(false, valid("Dota2.matches"))
        assertEquals(false, valid("dota2.Matches"))
    }

    @Test
    fun `other ASCII`() {
        assertEquals(false, valid("a-b"))
        assertEquals(false, valid("a b"))
        assertEquals(false, valid(" a"))
        assertEquals(false, valid("a "))
        assertEquals(false, valid("a\n"))
        assertEquals(false, valid("a\t"))
        assertEquals(false, valid("a\u0000"))
        assertEquals(false, valid("a/b"))
        assertEquals(false, valid("a:b"))
        assertEquals(false, valid("a+b"))
    }

    @Test
    fun `non-ASCII look-alikes`() {
        // U+FF41, the fullwidth a.
        assertEquals(false, valid("\uFF41"))
        // U+0131, the dotless i.
        assertEquals(false, valid("\u0131"))
        // U+00E9, e with an acute accent, alone and after a letter; U+00DF, the sharp s.
        assertEquals(false, valid("\u00E9"))
        assertEquals(false, valid("a\u00E9"))
        assertEquals(false, valid("\u00DF"))
        // U+212A, the Kelvin sign, which lower-cases to k.
        assertEquals(false, valid("a\u212A"))
        // U+0663, an Arabic-Indic digit, for which isDigit is true.
        assertEquals(false, valid("a\u0663"))
        // A supplementary letter, as a surrogate pair.
        assertEquals(false, valid("\uD835\uDC1A"))
        // A lone surrogate.
        assertEquals(false, valid("a\uD835"))
    }
    //endregion

    //region The phrase, the message and the failure
    @Test
    fun `expected is constant per bound`() {
        assertEquals(phrase64, NameSyntax.expected(64))
        assertEquals(phrase67, NameSyntax.expected(67))
        assertEquals(NameSyntax.expected(64), NameSyntax.expected(64))
        assertEquals(phrase64, NameSyntax.expected(NameSyntax.NAME_MAX_LENGTH))
    }

    @Test
    fun `requireValid throws the constant message for invalid text and returns for valid text`() {
        listOf("", "Zq9", "a..b", "x__y", "w-v", "\uFF41").forEach { text ->
            val thrown = assertFailsWith<IllegalArgumentException> { NameSyntax.requireValid(text, 64) }

            assertEquals("The name is not valid: expected $phrase64", thrown.message)
        }
        listOf("Zq9", "x__y", "w-v").forEach { text ->
            val thrown = assertFailsWith<IllegalArgumentException> { NameSyntax.requireValid(text, 64) }

            assertFalse(text in thrown.message.orEmpty())
        }
        assertEquals(Unit, NameSyntax.requireValid("dota2.matches", 64))
    }

    @Test
    fun `parse gives the text for valid text and the phrase for invalid text`() {
        assertEquals(Result.success("dota2.matches"), NameSyntax.parse("dota2.matches", 64) { it })
        assertEquals(Result.success("a".repeat(67)), NameSyntax.parse("a".repeat(67), 67) { it })

        val at64 = NameSyntax.parse("a".repeat(65), 64) { it }.exceptionOrNull()
        assertIs<ValueFormatException>(at64)
        assertEquals(phrase64, at64.expected)

        val at67 = NameSyntax.parse("a".repeat(68), 67) { it }.exceptionOrNull()
        assertIs<ValueFormatException>(at67)
        assertEquals(phrase67, at67.expected)
        assertEquals("The text is not valid: expected $phrase67", at67.message)
    }
    //endregion
}
