package com.spartanlabs.testing.deterministic.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.storage.StoredText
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
 * Deterministic tests - [StoredText] at its edges: which texts are storable, which are keys, and the message of each
 * refusal; and the order of texts. A length is counted in Unicode code points, so a surrogate pair is one character.
 */
class StoredTextDeterministicTest {

    // Two UTF-16 units and one character.
    private val pair = "\uD83D\uDE00"

    // U+0000 alone and inside a text; each half of a pair alone, at the end and at the start; the halves in the wrong
    // order; and a half before a whole pair.
    private val broken =
        listOf("\u0000", "a\u0000b", "\uD83D", "\uDE00", "a\uD83D", "\uDE00a", "\uDE00\uD83D", "\uD83D$pair")

    // The empty text, a space and a letter; the characters next to U+0000 and at the end of ASCII; the last one before
    // the surrogates and the first one after them; the last one of a single unit; a pair, and the last pair there is.
    private val storable =
        listOf("", " ", "a", "\u0001", "\u007F", "\uD7FF", "\uE000", "\uFFFF", pair, "\uDBFF\uDFFF")

    @Test
    fun `a text without U+0000 and without an unpaired surrogate is storable`() {
        storable.forEach { StoredText.requireStorable(it, "It") }
        broken.forEach { text ->
            val thrown = assertFailsWith<IllegalArgumentException> { StoredText.requireStorable(text, "It") }

            assertEquals("It must not hold U+0000 or an unpaired surrogate", thrown.message)
        }
    }

    @Test
    fun `isStorable answers true for exactly the storable texts`() {
        storable.forEach { assertTrue(StoredText.isStorable(it)) }
        broken.forEach { assertFalse(StoredText.isStorable(it)) }
    }

    @Test
    fun `a key is storable and has 1 to 256 characters, however many UTF-16 units they take`() {
        listOf("a", " ", "a".repeat(256), pair.repeat(256)).forEach { StoredText.requireKey(it, "It") }
        listOf("", "a".repeat(257), pair.repeat(257), pair.repeat(256) + "a").forEach { text ->
            val thrown = assertFailsWith<IllegalArgumentException> { StoredText.requireKey(text, "It") }

            assertEquals("It must be 1 to 256 characters long", thrown.message)
        }
        broken.forEach { assertFailsWith<IllegalArgumentException> { StoredText.requireKey(it, "It") } }
    }

    @Test
    fun `a target is storable and has 1 to 2048 characters, counted as code points`() {
        assertEquals(2048, StoredText.TARGET_MAX_LENGTH)
        listOf("a", "a".repeat(2048), pair.repeat(2048)).forEach { requireTarget(it) }
        listOf("", "a".repeat(2049), pair.repeat(2049), pair.repeat(2048) + "a").forEach { text ->
            val thrown = assertFailsWith<IllegalArgumentException> { requireTarget(text) }

            assertEquals("It must be 1 to 2048 characters long", thrown.message)
        }
        broken.forEach { assertFailsWith<IllegalArgumentException> { requireTarget(it) } }
    }

    @Test
    fun `texts are ordered by their UTF-8 bytes, each taken as unsigned`() {
        val texts = listOf(pair, "\uFF5E", "\u00E9", "b", "ab", "a1", "a", "A")

        assertEquals(texts.reversed(), texts.sortedWith(StoredText.ORDER))
        assertEquals(0, StoredText.ORDER.compare("a", "a"))
        // UTF-16 units order these two the other way round.
        assertTrue(StoredText.ORDER.compare("\uFF5E", pair) < 0)
        assertTrue("\uFF5E".compareTo(pair) > 0)
    }

    private fun requireTarget(text: String) = StoredText.requireKey(text, "It", StoredText.TARGET_MAX_LENGTH)
}
