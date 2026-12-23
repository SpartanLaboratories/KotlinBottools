package com.spartanlabs.testing.deterministic.bottools.id

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.bottools.id.NameKind
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Arrays
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
//endregion

/**
 * Deterministic tests - the seven names, each through [NameKind.ALL]: the order of a literal list of texts, which is
 * the unsigned UTF-8 byte order, the literal result of `parse` for each text of a table, and the constructor's literal
 * message.
 */
class NamesDeterministicTest {

    private val phrase =
        "one or more dot-separated segments of lowercase letters and digits, each starting with a letter, " +
            "with single underscores allowed inside a segment, at most 64 characters in all"

    // `.` < digits < `_` < letters.
    private val ordered = listOf("a", "a.b", "a1", "a_b", "ab", "b")

    private val shuffled = listOf("ab", "b", "a_b", "a", "a1", "a.b")

    private val byteOrder = Comparator<String> { first, second ->
        Arrays.compareUnsigned(first.toByteArray(Charsets.UTF_8), second.toByteArray(Charsets.UTF_8))
    }

    @Test
    fun `the order table`() {
        assertEquals(ordered, shuffled.sortedWith(byteOrder))
        NameKind.ALL.forEach { kind -> assertEquals(ordered, shuffled.sortedWith(kind.compare), kind.typeName) }
    }

    @Test
    fun `the parse table`() {
        NameKind.ALL.forEach { kind ->
            assertEquals(Result.success(kind.create("dota2")), kind.parse("dota2"), kind.typeName)
            assertEquals(Result.success(kind.create("dota2.matches")), kind.parse("dota2.matches"), kind.typeName)
            // "\uFF41" is U+FF41, the fullwidth a.
            listOf("Dota2", "", "a__b", "\uFF41").forEach { text ->
                assertEquals(
                    "The text is not valid: expected $phrase",
                    kind.parse(text).exceptionOrNull()?.message,
                    "$kind of $text",
                )
            }
        }
    }

    @Test
    fun `the constructor message`() {
        NameKind.ALL.forEach { kind ->
            val thrown = assertFailsWith<IllegalArgumentException>(kind.typeName) { kind.create("A") }

            assertEquals("The name is not valid: expected $phrase", thrown.message, kind.typeName)
        }
    }
}
