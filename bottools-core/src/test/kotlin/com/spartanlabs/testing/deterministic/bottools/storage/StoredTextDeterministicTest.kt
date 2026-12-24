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
//endregion

/**
 * Deterministic tests - [StoredText] at its edges: which texts are storable, which are keys, and the message of each
 * refusal. A key's length is counted in Unicode code points, so a surrogate pair is one character.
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
    fun `a key is storable and has 1 to 256 characters, however many UTF-16 units they take`() {
        listOf("a", " ", "a".repeat(256), pair.repeat(256)).forEach { StoredText.requireKey(it, "It") }
        listOf("", "a".repeat(257), pair.repeat(257), pair.repeat(256) + "a").forEach { text ->
            val thrown = assertFailsWith<IllegalArgumentException> { StoredText.requireKey(text, "It") }

            assertEquals("It must be 1 to 256 characters long", thrown.message)
        }
        broken.forEach { assertFailsWith<IllegalArgumentException> { StoredText.requireKey(it, "It") } }
    }
}
