package com.spartanlabs.testing.component.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.text.TextCodec
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.testing.support.bottools.text.AnyTextCodec
import com.spartanlabs.testing.support.bottools.text.CleaningCodec
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertIs
import kotlin.test.assertTrue
//endregion

/**
 * Component tests - [TextCodecs.list]: the factory refuses an empty size range and one starting below zero; the empty
 * list is held only when the range includes zero; `encode` refuses a wrong size, a refused item and an item with an
 * empty stored form; `decode` splits without trimming and `parse` trims; a bad escape and an empty item, one empty
 * only after trimming included, fail; `parse` refuses an item that `encode` would refuse; every failure carries the
 * list's phrase alone; a list of role ids reads mentions through `parse` only; the result is an immutable copy; a nested
 * list round-trips; and a text of a million items fails without building them.
 */
class TextCodecsListTest {

    private val ints = TextCodecs.list(TextCodecs.int(1..9), 0..3)

    @Test
    fun `the factory refuses an empty size range and one starting below zero`() {
        assertFailsWith<IllegalArgumentException> { TextCodecs.list(TextCodecs.boolean, IntRange(3, 1)) }
        assertFailsWith<IllegalArgumentException> { TextCodecs.list(TextCodecs.boolean, -1..3) }
        TextCodecs.list(TextCodecs.boolean, 0..0)
        TextCodecs.list(TextCodecs.boolean, 0..Int.MAX_VALUE)
    }

    @Test
    fun `the empty list is the empty text, held only when the size range includes zero`() {
        val nonEmpty = TextCodecs.list(TextCodecs.int(1..9), 1..3)

        assertEquals("", ints.encode(emptyList()))
        assertEquals(Result.success(emptyList()), ints.decode(""))
        assertFailsWith<IllegalArgumentException> { nonEmpty.encode(emptyList()) }
        assertFailure(nonEmpty, nonEmpty.decode(""), "empty")
        assertFailure(nonEmpty, nonEmpty.parse("  "), "blank")
    }

    @Test
    fun `encode refuses a wrong size, a refused item and an item with an empty stored form`() {
        assertFailsWith<IllegalArgumentException> { ints.encode(listOf(1, 2, 3, 4)) }
        assertFailsWith<IllegalArgumentException> { ints.format(listOf(1, 2, 3, 4)) }
        assertFailsWith<IllegalArgumentException> { ints.encode(listOf(10)) }
        assertFailsWith<IllegalArgumentException> { ints.format(listOf(10)) }
        val anyTexts = TextCodecs.list(AnyTextCodec, 0..3)
        assertFailsWith<IllegalArgumentException> { anyTexts.encode(listOf("")) }
        assertFailsWith<IllegalArgumentException> { anyTexts.format(listOf("a", "")) }
    }

    @Test
    fun `decode splits on unescaped commas without trimming and parse trims`() {
        assertEquals(Result.success(listOf(1, 2)), ints.decode("1,2"))
        assertFailure(ints, ints.decode("1, 2"), "1, 2")
        assertEquals(Result.success(listOf(1, 2)), ints.parse(" 1, 2 "))
    }

    @Test
    fun `a bad escape, a trailing lone backslash and an empty item are failures`() {
        val texts = TextCodecs.list(TextCodecs.text(10), 0..5)

        listOf("a\\b", "a\\", "\\", "a,,b", ",a", "a,", ",").forEach {
            assertFailure(texts, texts.decode(it), it)
            assertFailure(texts, texts.parse(it), it)
        }
        val anyTexts = TextCodecs.list(AnyTextCodec, 0..3)
        assertFailure(anyTexts, anyTexts.parse("a, ,b"), "an item empty only after trimming")
    }

    @Test
    fun `parse refuses an item that encode would refuse`() {
        val texts = TextCodecs.list(CleaningCodec, 0..3)
        // Reads any number and holds 1 to 9 only.
        val loose = object : TextCodec<Int> by TextCodecs.int(1..9) {
            override fun parse(input: String): Result<Int> = Result.success(input.toInt())
        }
        val numbers = TextCodecs.list(loose, 0..3)

        assertFailure(texts, texts.parse("\u0000"), "a lone item left empty")
        assertFailure(texts, texts.parse("a,\u0000"), "a later item left empty")
        assertFailure(numbers, numbers.parse("10"), "an item the element refuses to encode")
        assertEquals(Result.success(listOf("ab")), texts.parse("a\u0000b"))
    }

    @Test
    fun `every failure carries the list's phrase alone, whichever item failed`() {
        listOf("1,x", "x,1", "1,2,3,4", "1,,2", "1\\x", "0").forEach {
            val failure = ints.decode(it).exceptionOrNull()

            assertIs<ValueFormatException>(failure, it)
            assertEquals(
                "a list of 0 to 3 items separated by commas, each a whole number from 1 to 9",
                failure.expected,
                it,
            )
        }
    }

    @Test
    fun `a list of role ids reads mentions through parse and not through decode`() {
        val roles = TextCodecs.list(TextCodecs.roleId, 1..3)

        assertEquals(Result.success(listOf(RoleId(1L), RoleId(2L))), roles.parse("<@&1>, <@&2>"))
        assertFailure(roles, roles.decode("<@&1>,<@&2>"), "mentions")
    }

    @Test
    fun `the result is an immutable copy`() {
        listOf("1", "1,2", "1,2,3").forEach { text ->
            listOf(ints.decode(text), ints.parse(text)).forEach { result ->
                // Cast only so that add can be tried.
                @Suppress("UNCHECKED_CAST")
                val list = result.getOrThrow() as MutableList<Int>
                assertFailsWith<UnsupportedOperationException>(text) { list.add(4) }
            }
        }
    }

    @Test
    fun `a nested list round-trips`() {
        val nested = TextCodecs.list(TextCodecs.list(TextCodecs.int(1..9), 1..3), 1..2)
        val value = listOf(listOf(1, 2), listOf(3))

        assertEquals(Result.success(value), nested.decode(nested.encode(value)))
        assertEquals(Result.success(value), nested.parse(nested.format(value)))
    }

    @Test
    fun `a text of a million items fails without building a million elements`() {
        var reads = 0
        val counting = object : TextCodec<Int> by TextCodecs.int(1..9) {
            override fun decode(text: String): Result<Int> {
                reads++
                return TextCodecs.int(1..9).decode(text)
            }
        }
        val list = TextCodecs.list(counting, 0..3)

        assertFailure(list, list.decode("1,".repeat(MILLION).dropLast(1)), "a million items")
        // The size check fails before any item is read.
        assertTrue(reads == 0, "items read: $reads")
    }

    private fun <T : Any> assertFailure(codec: TextCodec<T>, result: Result<T>, context: String) {
        val failure = result.exceptionOrNull()

        assertIs<ValueFormatException>(failure, context)
        assertEquals(codec.expects, failure.expected, context)
    }

    private companion object {
        // The number of items in the oversized text.
        const val MILLION: Int = 1_000_000
    }
}
