package com.spartanlabs.testing.integration.bottools.linkage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.bottools.result.flatMap
import com.spartanlabs.bottools.text.TextCodec
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.bottools.text.TextParser
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.2 Kotlinx extensions
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.delay
import kotlinx.coroutines.runBlocking
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertIs
import kotlin.test.assertSame
import kotlinx.coroutines.test.runTest
//endregion

/**
 * Integration tests - the text parser seam links across modules: a lambda `TextParser`, a `TextCodec` over a value
 * class of this module and the supplied id codecs are called through the interfaces compiled in the core module, the
 * interface's default methods run for a codec compiled here, a codec of this module is an item of a supplied list, an
 * enum of this module is held by both supplied enumerations, and a `Result` produced through the seam meets the core
 * module's result helpers, each on a real dispatcher and on the test scheduler. There is no production class of this
 * module under test.
 */
class TextParserLinkageTest {

    @Test
    fun `a lambda parser returns its value through the interface`() = inBothContexts {
        val parser: TextParser<Int> = TextParser { Result.success(it.toInt()) }

        assertSuccess(5, parser.parse("5"))
        assertEquals(6, parser.parse("5").map { it + 1 }.getOrThrow())
    }

    @Test
    fun `a lambda parser over a value class of this module returns it`() = inBothContexts {
        val parser: TextParser<Percent> = TextParser { Result.success(Percent(it.toLong())) }

        assertSuccess(Percent(40L), parser.parse("40"))
        assertEquals(40L, parser.parse("40").getOrThrow().raw)
        assertEquals(41L, parser.parse("40").map { it.raw + 1 }.getOrThrow())
    }

    @Test
    fun `a lambda parser's failure is the instance it returned`() = inBothContexts {
        val failure = ValueFormatException("a whole number")
        val parser = TextParser<Int> { Result.failure(failure) }

        assertSame(failure, parser.parse("x").exceptionOrNull())
    }

    @Test
    fun `a codec of this module is a parser`() = inBothContexts {
        val codec: TextCodec<Percent> = PercentCodec
        val parser: TextParser<Percent> = PercentCodec

        assertSuccess(Percent(12L), codec.decode("12"))
        assertEquals("12", codec.encode(Percent(12L)))
        // The interface's default parse trims, and its default format is encode: both run for an object compiled here.
        assertSuccess(Percent(12L), parser.parse(" 12 "))
        assertSuccess(Percent(12L), codec.parse(" 12 "))
        assertEquals("12", codec.format(Percent(12L)))
        assertIs<ValueFormatException>(codec.parse(" x ").exceptionOrNull())
    }

    @Test
    fun `a supplied id codec is called through the interface`() = inBothContexts {
        val guilds: TextCodec<GuildId> = TextCodecs.guildId
        val roles: TextParser<RoleId> = TextCodecs.roleId

        assertSuccess(GuildId(-1L), guilds.decode("18446744073709551615"))
        assertSuccess(RoleId(123L), roles.parse("<@&123>"))
        val zero = guilds.decode("0").exceptionOrNull()
        assertIs<ValueFormatException>(zero)
        assertEquals(TextCodecs.guildId.expects, zero.expected)
        val zeroMention = roles.parse("<@&0>").exceptionOrNull()
        assertIs<ValueFormatException>(zeroMention)
        assertEquals(TextCodecs.roleId.expects, zeroMention.expected)
    }

    @Test
    fun `a codec of this module is an item of a supplied list`() = inBothContexts {
        val codec: TextCodec<List<Percent>> = TextCodecs.list(PercentCodec, 1..3)

        assertEquals("1,20", codec.encode(listOf(Percent(1L), Percent(20L))))
        assertSuccess(listOf(Percent(1L), Percent(20L)), codec.decode("1,20"))
        assertSuccess(listOf(Percent(1L), Percent(20L)), codec.parse(" 1 , 20 "))
        assertEquals("1, 20", codec.format(listOf(Percent(1L), Percent(20L))))
        val failure = codec.decode("1,x").exceptionOrNull()
        assertIs<ValueFormatException>(failure)
        assertEquals(codec.expects, failure.expected)
    }

    @Test
    fun `an enum of this module is held by both supplied enumerations`() = inBothContexts {
        val byName: TextCodec<Tint> = TextCodecs.enumeration(Tint.entries)
        val byWire: TextCodec<Tint> = TextCodecs.enumeration(Tint.entries) { it.name.take(1).lowercase() }
        val lists: TextCodec<List<Tint>> = TextCodecs.list(byName, 0..2)

        assertEquals("Amber", byName.encode(Tint.Amber))
        assertSuccess(Tint.Teal, byName.decode("Teal"))
        assertSuccess(Tint.Teal, byName.parse(" teal "))
        assertEquals("amber", byName.format(Tint.Amber))
        assertEquals("t", byWire.encode(Tint.Teal))
        assertSuccess(Tint.Amber, byWire.parse("A"))
        assertSuccess(listOf(Tint.Teal, Tint.Amber), lists.decode("Teal,Amber"))
        val failure = byName.decode("Violet").exceptionOrNull()
        assertIs<ValueFormatException>(failure)
        assertEquals("one of amber, teal", failure.expected)
    }

    @Test
    fun `a parser is called after a suspension`() = inBothContexts {
        assertSuccess(7, parseAfterSuspension(TextParser { Result.success(it.toInt()) }, "7"))
        assertSuccess(Percent(7L), parseAfterSuspension(PercentCodec, "7"))
        assertSuccess(RoleId(7L), parseAfterSuspension(TextCodecs.roleId, "<@&7>"))
    }

    @Test
    fun `a parser is passed to a generic function of this module`() = inBothContexts {
        val parsers: Map<String, TextParser<*>> = mapOf(
            "lambda" to TextParser { Result.success(it.length) },
            "codec" to PercentCodec,
            "supplied" to TextCodecs.userId,
        )

        val lengths = readAll(TextParser { Result.success(it.length) }, listOf("a", "bb"))

        assertEquals(listOf(Result.success(1), Result.success(2)), lengths)
        assertEquals(listOf(Result.success(Percent(3L))), readAll(PercentCodec, listOf("3")))
        assertEquals(listOf(Result.success(GuildId(9L))), readAll(TextCodecs.guildId, listOf("9")))
        assertEquals(Result.success<Any>(3), parsers.getValue("lambda").parse("abc"))
        assertEquals(Result.success<Any>(Percent(5L)), parsers.getValue("codec").parse("5"))
        assertEquals(Result.success<Any>(UserId(5L)), parsers.getValue("supplied").parse("<@5>"))
    }

    @Test
    fun `a parser composes with the result helpers across the boundary`() = inBothContexts {
        val parser: TextParser<Int> = TextCodecs.int(1..10)

        assertSuccess(8, parser.parse("7").flatMap { delay(1); Result.success(it + 1) })
        assertSuccess(Percent(8L), PercentCodec.parse("7").flatMap { delay(1); Result.success(Percent(it.raw + 1)) })
    }
}

/** A value class declared outside the core module, for the codec of this module. */
@JvmInline
private value class Percent(val raw: Long)

/** An enum declared outside the core module, for the supplied enumerations. */
private enum class Tint { Amber, Teal }

/** A codec of this module, which writes the three abstract members and leaves `parse` and `format` to the defaults. */
private object PercentCodec : TextCodec<Percent> {

    override val expects: String = "a whole number"

    override fun encode(value: Percent): String = value.raw.toString()

    override fun decode(text: String): Result<Percent> =
        text.toLongOrNull()?.let { Result.success(Percent(it)) } ?: Result.failure(ValueFormatException(expects))
}

// Parses after a real suspension, so the call through the interface runs in a resumed continuation.
private suspend fun <T : Any> parseAfterSuspension(parser: TextParser<T>, input: String): Result<T> {
    delay(1)
    return parser.parse(input)
}

// A generic function of this module that holds a parser, as a configuration key will.
private fun <T : Any> readAll(parser: TextParser<T>, inputs: List<String>): List<Result<T>> =
    inputs.map { parser.parse(it) }

// Runs the body on a real dispatcher and on the test scheduler: a linkage defect may show on one and not the other.
private fun inBothContexts(body: suspend CoroutineScope.() -> Unit) {
    runBlocking(Dispatchers.Default) { body() }
    runTest { body() }
}

// A linkage defect in a Result shows as a wrong box, so the success is read three ways.
private fun <T> assertSuccess(expected: T, result: Result<T>) {
    assertEquals(Result.success(expected), result)
    assertEquals(expected, result.getOrThrow())
    assertEquals(listOf(expected), result.map { listOf(it) }.getOrThrow())
}
