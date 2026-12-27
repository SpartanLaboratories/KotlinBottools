package com.spartanlabs.testing.gating.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.bottools.text.TextParser
import com.spartanlabs.testing.support.bottools.text.CleaningCodec
import com.spartanlabs.testing.support.bottools.text.CodecCase
import com.spartanlabs.testing.support.bottools.text.Shade
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration
import kotlin.time.Duration.Companion.seconds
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
 * Gating tests - the smoke cases of the text parsing vocabulary: every supplied codec, through [CodecCase.ALL], stores
 * its first value, reads it back and shows it so a person can type it again, and rejects its invalid texts with its
 * phrase alone; `parse` reads a mention, a yes-or-no word and a leading `+`; a lambda is a parser and a failure says
 * what was expected and never the input; a list's `parse` refuses an item whose stored form is empty; every supplied
 * codec, through [CodecCase.ALL], refuses the values it cannot hold; and a factory of each family refuses an argument it
 * cannot use. The component tests hold the rest.
 */
class TextCodecsGatingTest {

    @Test
    fun `every supplied codec stores a value, reads it back and shows it so a person can type it again`() {
        CodecCase.ALL.forEach { assertFirstRoundTrips(it) }
    }

    @Test
    fun `every supplied codec rejects its invalid texts with its phrase alone`() {
        CodecCase.ALL.forEach { it.assertRejectsInvalid() }
    }

    @Test
    fun `parse reads a mention, a yes-or-no word and a leading plus`() {
        assertEquals(Result.success(UserId(1L)), TextCodecs.userId.parse("<@1>"))
        assertEquals(Result.success(true), TextCodecs.boolean.parse("yes"))
        assertEquals(Result.success(7), TextCodecs.int(1..10).parse("+7"))
    }

    @Test
    fun `a lambda is a parser and a failure says what was expected, never the input`() {
        assertEquals(Result.success(3), TextParser { Result.success(it.length) }.parse("abc"))
        val failure = TextCodecs.int(1..10).parse(CodecCase.SENTINEL).exceptionOrNull()

        assertIs<ValueFormatException>(failure)
        assertEquals("a whole number from 1 to 10", failure.expected)
        assertFalse(failure.message.orEmpty().contains(CodecCase.SENTINEL))
    }

    @Test
    fun `a list's parse refuses an item whose stored form is empty`() {
        val texts = TextCodecs.list(CleaningCodec, 0..3)
        val failure = texts.parse("\u0000").exceptionOrNull()

        assertIs<ValueFormatException>(failure)
        assertEquals(texts.expects, failure.expected)
    }

    @Test
    fun `a codec refuses a value it cannot hold and a factory refuses an argument it cannot use`() {
        assertFailsWith<IllegalArgumentException> { TextCodecs.int(1..10).encode(11) }
        assertFailsWith<IllegalArgumentException> { TextCodecs.text(3).encode(" ") }
        assertFailsWith<IllegalArgumentException> { TextCodecs.int(IntRange(5, 1)) }
        assertFailsWith<IllegalArgumentException> { TextCodecs.text(0) }
        assertFailsWith<IllegalArgumentException> { TextCodecs.long(LongRange(5L, 1L)) }
        assertFailsWith<IllegalArgumentException> { TextCodecs.duration(Duration.ZERO..1.seconds) }
        assertFailsWith<IllegalArgumentException> { TextCodecs.enumeration(emptyList<Shade>()) }
        assertFailsWith<IllegalArgumentException> { TextCodecs.enumeration(listOf(Shade.Red)) { " " } }
        assertFailsWith<IllegalArgumentException> { TextCodecs.list(TextCodecs.boolean, IntRange(3, 1)) }
    }

    @Test
    fun `every supplied codec refuses the values it cannot hold`() {
        CodecCase.ALL.forEach { it.assertRefusesUnheld() }
    }

    // The first value of the case is read back from its stored form and, through parse, from its shown form.
    private fun <T : Any> assertFirstRoundTrips(case: CodecCase<T>) {
        val value = case.values.first()

        assertEquals(Result.success(value), case.codec.decode(case.codec.encode(value)), case.name)
        assertEquals(Result.success(value), case.codec.parse(case.codec.format(value)), case.name)
    }
}
