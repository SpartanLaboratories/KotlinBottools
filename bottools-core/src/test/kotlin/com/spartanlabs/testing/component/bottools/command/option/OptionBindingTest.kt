package com.spartanlabs.testing.component.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.option.ArgumentError
import com.spartanlabs.bottools.command.option.Choice
import com.spartanlabs.bottools.command.option.OptionKey
import com.spartanlabs.bottools.command.option.RawValue
import com.spartanlabs.bottools.command.option.attachmentOption
import com.spartanlabs.bottools.command.option.bind
import com.spartanlabs.bottools.command.option.booleanOption
import com.spartanlabs.bottools.command.option.channelOption
import com.spartanlabs.bottools.command.option.integerOption
import com.spartanlabs.bottools.command.option.mentionableOption
import com.spartanlabs.bottools.command.option.numberOption
import com.spartanlabs.bottools.command.option.orInvoker
import com.spartanlabs.bottools.command.option.roleOption
import com.spartanlabs.bottools.command.option.stringOption
import com.spartanlabs.bottools.command.option.textOption
import com.spartanlabs.bottools.command.option.userOption
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.bottools.text.TextParser
import com.spartanlabs.testing.support.bottools.command.option.INVOKER
import com.spartanlabs.testing.support.bottools.command.option.failedWith
import com.spartanlabs.testing.support.bottools.command.option.notGiven
import com.spartanlabs.testing.support.bottools.command.option.sent
import com.spartanlabs.testing.support.bottools.command.option.typed
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertIs
import kotlin.test.assertNull
import kotlin.test.assertSame
//endregion

/**
 * Component tests - the binding of one value: what stands in for nothing, a value of another kind, what a parser is
 * given and what its failure becomes, faulty definitions, and keys whose value type the caller does not know.
 */
class OptionBindingTest {

    private val text = stringOption("a", "d")

    @Test
    fun `a required option with nothing given is Missing and names the key`() {
        val optional = text.optional()

        assertSame<OptionKey<*>>(text, text.notGiven().failedWith<ArgumentError.Missing>().option)
        assertSame<OptionKey<*>>(optional, optional.notGiven().failedWith<ArgumentError.Missing>().option)
    }

    @Test
    fun `a default stands in for nothing given, and gives way to a given value`() {
        val option = text.default("m")

        assertEquals("m", option.notGiven().getOrThrow())
        assertEquals("n", option.typed("n").getOrThrow())
    }

    @Test
    fun `the invoker stands in for nobody named`() {
        val person = userOption("a", "d").orInvoker()

        assertEquals(UserId(1), person.bind(null, UserId(1)).getOrThrow())
        assertEquals(UserId(2), person.bind(null, UserId(2)).getOrThrow())
        assertEquals(UserId(7), person.typed("7").getOrThrow())
    }

    @Test
    fun `a sent value of another kind is Unparseable with the kind's phrase`() {
        val cases: List<Triple<OptionKey<*>, RawValue, String>> = listOf(
            Triple(text, RawValue.YesNo(true), "a text"),
            Triple(textOption("a", "d", TextCodecs.boolean), RawValue.WholeNumber(1), "a text"),
            Triple(integerOption("a", "d"), RawValue.YesNo(true), "a whole number"),
            Triple(numberOption("a", "d"), RawValue.YesNo(true), "a number"),
            Triple(booleanOption("a", "d"), RawValue.WholeNumber(1), "true or false"),
            Triple(userOption("a", "d"), RawValue.Role(RoleId(7)), "a user id or mention"),
            Triple(roleOption("a", "d"), RawValue.User(UserId(7)), "a role id or mention"),
            Triple(channelOption("a", "d"), RawValue.User(UserId(7)), "a channel id or mention"),
            Triple(mentionableOption("a", "d"), RawValue.Channel(ChannelId(7), null), "a user or role mention"),
            Triple(attachmentOption("a", "d"), RawValue.Text("a.png"), "an attached file"),
        )

        cases.forEach { (option, raw, phrase) ->
            assertEquals(phrase, option.sent(raw).failedWith<ArgumentError.Unparseable>().expected)
        }
    }

    @Test
    fun `an option with choices refuses a sent value of another kind as NotAChoice`() {
        val size = stringOption("a", "d", listOf(Choice("Small", "s")))

        assertEquals(listOf("Small"), size.sent(RawValue.YesNo(true)).failedWith<ArgumentError.NotAChoice>().choices)
    }

    @Test
    fun `a typed name finds its choice, whatever spaces stand around either`() {
        val colour = stringOption("a", "d", listOf(Choice(" Red ", "r"), Choice("Blue", "b")))

        listOf("Red", "red", " RED ").forEach { assertEquals("r", colour.typed(it).getOrThrow()) }
        assertEquals(listOf("Red", "Blue"), colour.typed("green").failedWith<ArgumentError.NotAChoice>().choices)
    }

    @Test
    fun `a parser gets the text as it was given`() {
        val given = mutableListOf<String>()
        val option = textOption("a", "d", TextParser { given += it; Result.success(it) })

        assertEquals(" a b ", option.typed(" a b ").getOrThrow())

        assertEquals(listOf(" a b "), given)
    }

    @Test
    fun `a parser's failure gives its phrase, or a valid value, and is never the cause`() {
        val cases = mapOf(
            ValueFormatException("a colour") to "a colour",
            IllegalStateException("no") to "a valid value",
        )

        cases.forEach { (failure, phrase) ->
            val error = textOption("a", "d", TextParser<String> { Result.failure(failure) }).typed("x")
                .failedWith<ArgumentError.Unparseable>()

            assertEquals(phrase, error.expected)
            assertNull(error.cause)
        }
    }

    @Test
    fun `a parser that throws passes its throw through`() {
        val option = textOption("a", "d", TextParser<String> { error("boom") })

        assertEquals("boom", assertFailsWith<IllegalStateException> { option.typed("x") }.message)
    }

    @Test
    fun `a faulty definition is read and never throws`() {
        val doubled = listOf(Choice("a", "1"), Choice("a", "2"))
        val many = List(26) { Choice("n$it", "v$it") }

        val length = stringOption("a", "d", length = IntRange(3, 1)).typed("x").failedWith<ArgumentError.OutOfRange>()
        assertEquals<Pair<Number, Number>>(3 to 1, length.minimum to length.maximum)
        assertEquals("x", stringOption(" ", "d").typed("x").getOrThrow())
        assertEquals("1", stringOption("a", "d", doubled).typed("a").getOrThrow())
        assertEquals("v25", stringOption("a", "d", many).typed("v25").getOrThrow())
        val range = integerOption("a", "d", IntRange(5, 1)).typed("3").failedWith<ArgumentError.OutOfRange>()
        assertEquals<Pair<Number, Number>>(5L to 1L, range.minimum to range.maximum)
        numberOption("a", "d", 0.0..Double.NaN).typed("1").failedWith<ArgumentError.OutOfRange>()
    }

    @Test
    fun `keys of an unknown value type are bound from a list and read back typed`() {
        val count = integerOption("count", "d", 1..10)
        val note = stringOption("note", "d").optional()
        val who = userOption("who", "d")
        val raws = listOf(RawValue.WholeNumber(5), RawValue.Text("n"), RawValue.User(UserId(7)))
        val keys: List<OptionKey<*>> = listOf(count, note, who)

        val values: Map<OptionKey<*>, Any> = keys.zip(raws).associate { (key, raw) ->
            key to key.bind(raw, INVOKER).getOrThrow()
        }

        assertEquals(5, assertIs<Int>(values[count]))
        assertEquals("n", assertIs<String>(values[note]))
        assertEquals(UserId(7), assertIs<UserId>(values[who]))
    }
}
