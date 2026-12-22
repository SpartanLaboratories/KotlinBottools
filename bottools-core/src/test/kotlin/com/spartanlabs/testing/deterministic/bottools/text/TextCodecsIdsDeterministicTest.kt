package com.spartanlabs.testing.deterministic.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.MessageId
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.bottools.text.TextCodec
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.testing.support.bottools.text.IdCodecKind
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertIs
//endregion

/**
 * Deterministic tests - the five id codecs of [TextCodecs]: the literal id or failure `decode` gives each text through
 * [IdCodecKind.ALL], the literal text `encode` writes, and the literal id or failure `parse` gives each mention, codec
 * by codec.
 */
class TextCodecsIdsDeterministicTest {

    @Test
    fun `the decode table`() {
        IdCodecKind.ALL.forEach { kind ->
            assertEquals(Result.success(kind.create(1L)), kind.decode("1"), kind.typeName)
            assertEquals(
                Result.success(kind.create(175928847299117063L)),
                kind.decode("175928847299117063"),
                kind.typeName,
            )
            assertEquals(Result.success(kind.create(Long.MAX_VALUE)), kind.decode("9223372036854775807"), kind.typeName)
            // An id above Long.MAX_VALUE is the negative Long of the same bits, so the unsigned maximum is -1L.
            assertEquals(Result.success(kind.create(Long.MIN_VALUE)), kind.decode("9223372036854775808"), kind.typeName)
            assertEquals(Result.success(kind.create(-1L)), kind.decode("18446744073709551615"), kind.typeName)
            // U+0663 is the Arabic-Indic digit three.
            listOf(
                "0", "00", "01", "+1", "-1", "18446744073709551616", "", "<@1>", " 1", "1 ", "\u0663", "0x1",
            ).forEach { text ->
                val failure = kind.decode(text).exceptionOrNull()
                assertIs<ValueFormatException>(failure, "$kind of $text")
                assertEquals(kind.expects, failure.expected, "$kind of $text")
            }
        }
    }

    @Test
    fun `the encode table`() {
        IdCodecKind.ALL.forEach { kind ->
            assertEquals("18446744073709551615", kind.encoded(-1L), kind.typeName)
            assertEquals("9223372036854775808", kind.encoded(Long.MIN_VALUE), kind.typeName)
        }
    }

    @Test
    fun `the user mention table`() {
        val codec = TextCodecs.userId

        listOf("<@123>", "<@!123>", " <@123> ").forEach {
            assertEquals(Result.success(UserId(123L)), codec.parse(it), it)
        }
        listOf(
            "<@&123>", "<#123>", "<@0>", "<@!0>", "<@!!123>", "<@ 123>", "<@123", "@123>", "<@+123>", "<@-123>",
            "<@007>", "<@18446744073709551616>",
        ).forEach { assertFailure(codec, it) }
    }

    @Test
    fun `the role mention table`() {
        val codec = TextCodecs.roleId

        assertEquals(Result.success(RoleId(123L)), codec.parse("<@&123>"))
        assertEquals(Result.success(RoleId(-1L)), codec.parse("<@&18446744073709551615>"))
        listOf("<@123>", "<@!123>", "<#123>").forEach { assertFailure(codec, it) }
    }

    @Test
    fun `the channel mention table`() {
        val codec = TextCodecs.channelId

        assertEquals(Result.success(ChannelId(123L)), codec.parse("<#123>"))
        assertFailure(codec, "<@123>")
    }

    @Test
    fun `the guild and message tables`() {
        assertEquals(Result.success(GuildId(123L)), TextCodecs.guildId.parse("123"))
        assertEquals(Result.success(MessageId(123L)), TextCodecs.messageId.parse("123"))
        listOf("<@123>", "<#123>", "<@&123>").forEach {
            assertFailure(TextCodecs.guildId, it)
            assertFailure(TextCodecs.messageId, it)
        }
    }

    private fun <T : Any> assertFailure(codec: TextCodec<T>, text: String) {
        val failure = codec.parse(text).exceptionOrNull()

        assertIs<ValueFormatException>(failure, text)
        assertEquals(codec.expects, failure.expected, text)
    }
}
