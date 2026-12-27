package com.spartanlabs.testing.deterministic.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.text.TextCodec
import com.spartanlabs.bottools.text.TextCodecs
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertIs
//endregion

/**
 * Deterministic tests - [TextCodecs.list] over whole numbers, texts, role ids and lists: the literal list or failure
 * `decode` and `parse` give each text, the literal phrase every failure carries, and the literal text `encode` and
 * `format` write, escapes included.
 */
class TextCodecsListDeterministicTest {

    private val ints = TextCodecs.list(TextCodecs.int(1..9), 0..3)
    private val nonEmpty = TextCodecs.list(TextCodecs.int(1..9), 1..3)
    private val texts = TextCodecs.list(TextCodecs.text(10), 0..5)
    private val roles = TextCodecs.list(TextCodecs.roleId, 1..3)
    private val nested = TextCodecs.list(TextCodecs.list(TextCodecs.int(1..9), 1..3), 1..2)

    @Test
    fun `the whole-number decode table`() {
        assertEquals(Result.success(emptyList()), ints.decode(""))
        assertEquals(Result.success(listOf(1)), ints.decode("1"))
        assertEquals(Result.success(listOf(1, 2, 3)), ints.decode("1,2,3"))
        listOf("1,2,3,4", "1,,2", ",1", "1,", ",", " 1,2", "1, 2", "0", "a", "1\\2", "1\\", "\\").forEach {
            assertFailure(ints, ints.decode(it), it)
        }
        assertFailure(nonEmpty, nonEmpty.decode(""), "empty")
    }

    @Test
    fun `the whole-number parse table`() {
        assertEquals(Result.success(listOf(1, 2, 3)), ints.parse("1, 2 ,3"))
        assertEquals(Result.success(listOf(1, 2)), ints.parse(" 1,2 "))
        assertEquals(Result.success(listOf(1, 2)), ints.parse("+1,+2"))
        assertEquals(Result.success(emptyList()), ints.parse(""))
        assertEquals(Result.success(emptyList()), ints.parse("   "))
        listOf("1,,2", "1, ,2", " , ", "1,2,3,4", "1,x").forEach { assertFailure(ints, ints.parse(it), it) }
    }

    @Test
    fun `the failure phrase table`() {
        listOf("1,x", "1,,2", "1,2,3,4").forEach {
            val failure = ints.parse(it).exceptionOrNull()

            assertIs<ValueFormatException>(failure, it)
            assertEquals(
                "a list of 0 to 3 items separated by commas, each a whole number from 1 to 9",
                failure.expected,
                it,
            )
        }
    }

    @Test
    fun `the text table`() {
        assertEquals("""a\,b,c\\d""", texts.encode(listOf("a,b", """c\d""")))
        assertEquals("a", texts.encode(listOf("a")))
        assertEquals("", texts.encode(emptyList()))
        assertEquals(Result.success(listOf("a,b", """c\d""")), texts.decode("""a\,b,c\\d"""))
        listOf("a\\", "a\\x", "a\\ b", "\\", "a,\\").forEach { assertFailure(texts, texts.decode(it), it) }
        assertEquals("""a\,b, c\\d""", texts.format(listOf("a,b", """c\d""")))
        assertEquals(Result.success(listOf("a,b", """c\d""")), texts.parse("""a\,b, c\\d"""))
    }

    @Test
    fun `the role table`() {
        assertEquals(Result.success(listOf(RoleId(1L), RoleId(2L))), roles.parse("<@&1>, <@&2>"))
        listOf("<@&1>,", "<@1>").forEach { assertFailure(roles, roles.parse(it), it) }
        assertEquals(Result.success(listOf(RoleId(1L), RoleId(2L))), roles.decode("1,2"))
        assertFailure(roles, roles.decode("<@&1>"), "<@&1>")
    }

    @Test
    fun `the nested table`() {
        val value = listOf(listOf(1, 2), listOf(3))

        assertEquals("1\\,2,3", nested.encode(value))
        assertEquals("1\\, 2, 3", nested.format(value))
        assertEquals(Result.success(value), nested.decode("1\\,2,3"))
    }

    private fun <T : Any> assertFailure(codec: TextCodec<T>, result: Result<T>, context: String) {
        val failure = result.exceptionOrNull()

        assertIs<ValueFormatException>(failure, context)
        assertEquals(codec.expects, failure.expected, context)
    }
}
