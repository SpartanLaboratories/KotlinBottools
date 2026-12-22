package com.spartanlabs.testing.component.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.testing.support.bottools.text.IdCodecKind
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertIs
import kotlin.test.assertSame
//endregion

/**
 * Component tests - the five id codecs of [TextCodecs], each through [IdCodecKind.ALL]: `decode` reads the canonical
 * unsigned decimal and nothing else, no input reaches an id's constructor, `encode` is the id's `toString()`, `parse`
 * reads the matching mention and no other, a mention of `0` fails, a mention with an empty or blank body fails,
 * `decode` reads no mention, every failure carries the kind's phrase, and each property is one shared instance.
 */
class TextCodecsIdsTest {

    private val ids = listOf(1L, 175928847299117063L, Long.MAX_VALUE, Long.MIN_VALUE, -1L)

    // Every mention shape of any kind, as a format with %s where the decimal goes.
    private val allMentions = listOf("<@%s>", "<@!%s>", "<#%s>", "<@&%s>")

    @Test
    fun `decode reads the canonical unsigned decimal up to the maximum`() {
        IdCodecKind.ALL.forEach { kind ->
            ids.forEach { value ->
                val text = value.toULong().toString()

                assertEquals(Result.success(kind.create(value)), kind.decode(text), "$kind of $text")
            }
            assertEquals(Result.success(kind.create(-1L)), kind.decode("18446744073709551615"), kind.typeName)
        }
    }

    @Test
    fun `zero, a sign, a non-canonical decimal and an overflow fail and reach no constructor`() {
        IdCodecKind.ALL.forEach { kind ->
            listOf("0", "00", "+1", "-1", "01", "18446744073709551616", "").forEach {
                assertFailure(kind, kind.decode(it), it)
                assertFailure(kind, kind.parse(it), it)
            }
        }
    }

    @Test
    fun `encode is the id's toString`() {
        IdCodecKind.ALL.forEach { kind ->
            ids.forEach { value -> assertEquals(kind.create(value).toString(), kind.encoded(value), "$kind of $value") }
        }
    }

    @Test
    fun `parse reads the matching mention and no other, after trimming`() {
        IdCodecKind.ALL.forEach { kind ->
            allMentions.forEach { shape ->
                val text = " ${shape.replace("%s", "1")} "
                val result = kind.parse(text)

                if (shape in kind.mentions) {
                    assertEquals(Result.success(kind.create(1L)), result, "$kind of $text")
                } else {
                    assertFailure(kind, result, "$kind of $text")
                }
            }
            assertEquals(Result.success(kind.create(1L)), kind.parse(" 1 "), kind.typeName)
        }
    }

    @Test
    fun `a mention of zero fails`() {
        IdCodecKind.ALL.forEach { kind ->
            kind.mentions.forEach { shape ->
                assertFailure(kind, kind.parse(shape.replace("%s", "0")), "$kind of $shape")
            }
        }
    }

    @Test
    fun `a mention with an empty or blank body fails`() {
        IdCodecKind.ALL.forEach { kind ->
            allMentions.forEach { shape ->
                listOf("", " ").forEach { body ->
                    val text = shape.replace("%s", body)

                    assertFailure(kind, kind.parse(text), "$kind of $text")
                    assertFailure(kind, kind.decode(text), "$kind of $text")
                }
            }
        }
    }

    @Test
    fun `decode reads no mention`() {
        IdCodecKind.ALL.forEach { kind ->
            allMentions.forEach { shape ->
                assertFailure(kind, kind.decode(shape.replace("%s", "1")), "$kind of $shape")
            }
        }
    }

    @Test
    fun `each property is one shared instance`() {
        assertSame(TextCodecs.guildId, TextCodecs.guildId)
        assertSame(TextCodecs.userId, TextCodecs.userId)
        assertSame(TextCodecs.channelId, TextCodecs.channelId)
        assertSame(TextCodecs.roleId, TextCodecs.roleId)
        assertSame(TextCodecs.messageId, TextCodecs.messageId)
    }

    private fun assertFailure(kind: IdCodecKind, result: Result<Any>, context: String) {
        val failure = result.exceptionOrNull()

        assertIs<ValueFormatException>(failure, context)
        assertEquals(kind.expects, failure.expected, context)
    }
}
