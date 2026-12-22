package com.spartanlabs.testing.integration.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.MessageId
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.bottools.text.TextCodec
import com.spartanlabs.bottools.text.TextCodecs
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.entities.Message
import net.dv8tion.jda.api.utils.MiscUtil
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.regex.Pattern
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
//endregion

/**
 * Integration tests - the five id codecs of [TextCodecs] against JDA 6.7.0's own mention patterns,
 * `Message.MentionType`, and its snowflake reader, `MiscUtil.parseSnowflake`: the codecs and the patterns agree on
 * which mention belongs to which kind and on the decimal inside it, the stored decimal is what JDA reads, and where
 * the two differ on purpose, each difference is named.
 */
class TextCodecsJdaIntegrationTest {

    private val snowflakes = listOf(1L, 175928847299117063L, Long.MAX_VALUE, Long.MIN_VALUE, -1L)

    // Each mention shape JDA has a pattern for, as a format with %s where the decimal goes, and that pattern.
    private val shapes = listOf(
        Shape("<@%s>", Message.MentionType.USER.pattern),
        Shape("<@!%s>", Message.MentionType.USER.pattern),
        Shape("<@&%s>", Message.MentionType.ROLE.pattern),
        Shape("<#%s>", Message.MentionType.CHANNEL.pattern),
    )

    // Each codec, the pattern of its own kind (none for a guild or a message id), and its id's Long.
    private val codecs = listOf(
        codecUnderTest("GuildId", null, TextCodecs.guildId) { it.value },
        codecUnderTest("UserId", Message.MentionType.USER.pattern, TextCodecs.userId) { it.value },
        codecUnderTest("ChannelId", Message.MentionType.CHANNEL.pattern, TextCodecs.channelId) { it.value },
        codecUnderTest("RoleId", Message.MentionType.ROLE.pattern, TextCodecs.roleId) { it.value },
        codecUnderTest("MessageId", null, TextCodecs.messageId) { it.value },
    )

    @Test
    fun `a codec reads a mention exactly when the pattern of its own kind matches it`() {
        codecs.forEach { codec ->
            shapes.forEach { shape ->
                snowflakes.forEach { idLong ->
                    val decimal = idLong.toULong().toString()
                    val mention = shape.format.replace("%s", decimal)
                    val ownMatcher = codec.ownPattern?.matcher(mention)
                    val ownMatches = ownMatcher?.matches() == true
                    val read = codec.parse(mention)

                    assertEquals(ownMatches, read.isSuccess, "$codec of $mention")
                    if (ownMatches) {
                        // The pattern's first group is the codec's stored form, and the id read prints as that group.
                        val id = read.getOrThrow()
                        assertEquals(idLong, id.value, "$codec of $mention")
                        assertEquals(ownMatcher.group(1), id.stored, "$codec of $mention")
                        assertEquals(ownMatcher.group(1), id.shown, "$codec of $mention")
                    }
                }
            }
        }
    }

    @Test
    fun `a mention of another kind is rejected by the codec and by the pattern of its kind`() {
        codecs.filter { it.ownPattern != null }.forEach { codec ->
            shapes.filter { it.pattern != codec.ownPattern }.forEach { shape ->
                val mention = shape.format.replace("%s", "1")

                assertFalse(codec.ownPattern!!.matcher(mention).matches(), "$codec pattern of $mention")
                assertTrue(codec.parse(mention).isFailure, "$codec of $mention")
            }
        }
    }

    @Test
    fun `the guild and message codecs, for which JDA has no pattern, reject every mention`() {
        codecs.filter { it.ownPattern == null }.forEach { codec ->
            shapes.forEach { shape ->
                assertTrue(codec.parse(shape.format.replace("%s", "1")).isFailure, "$codec of $shape")
            }
        }
    }

    @Test
    fun `the stored decimal is what JDA reads`() {
        snowflakes.forEach { idLong ->
            assertEquals(idLong, MiscUtil.parseSnowflake(TextCodecs.guildId.encode(GuildId(idLong))), "$idLong")
            assertEquals(idLong, MiscUtil.parseSnowflake(TextCodecs.userId.encode(UserId(idLong))), "$idLong")
            assertEquals(idLong, MiscUtil.parseSnowflake(TextCodecs.channelId.encode(ChannelId(idLong))), "$idLong")
            assertEquals(idLong, MiscUtil.parseSnowflake(TextCodecs.roleId.encode(RoleId(idLong))), "$idLong")
            assertEquals(idLong, MiscUtil.parseSnowflake(TextCodecs.messageId.encode(MessageId(idLong))), "$idLong")
        }
    }

    @Test
    fun `JDA's pattern matches a mention of zero, a leading zero and an overflow, and the codec rejects them`() {
        val userPattern = Message.MentionType.USER.pattern

        listOf("<@0>", "<@007>", "<@18446744073709551616>").forEach { mention ->
            assertTrue(userPattern.matcher(mention).matches(), "JDA's pattern of $mention")
            assertTrue(TextCodecs.userId.parse(mention).isFailure, "the codec of $mention")
        }
    }

    @Test
    fun `JDA's parseSnowflake reads a minus-signed decimal, and the codec rejects it`() {
        assertEquals(-1L, MiscUtil.parseSnowflake("-1"))
        listOf<TextCodec<*>>(
            TextCodecs.guildId, TextCodecs.userId, TextCodecs.channelId, TextCodecs.roleId, TextCodecs.messageId,
        ).forEach { codec ->
            assertTrue(codec.decode("-1").isFailure, codec.expects)
            assertTrue(codec.parse("-1").isFailure, codec.expects)
        }
    }

    // A mention shape: its format, with %s where the decimal goes, and JDA's pattern for it.
    private class Shape(val format: String, val pattern: Pattern) {
        override fun toString(): String = format
    }

    // A codec under its kind's name and the pattern of its own kind, its parse giving the id read as a ReadId.
    private fun <I : Any> codecUnderTest(name: String, ownPattern: Pattern?, codec: TextCodec<I>, value: (I) -> Long) =
        CodecUnderTest(name, ownPattern) { text ->
            codec.parse(text).map { id -> ReadId(value(id), codec.encode(id), id.toString()) }
        }

    // A codec held by its kind's name and the pattern of its own kind, reading a text into the id it holds.
    private class CodecUnderTest(val name: String, val ownPattern: Pattern?, val parse: (String) -> Result<ReadId>) {
        override fun toString(): String = name
    }

    // An id a codec read: its Long, the codec's encode of it and its toString().
    private class ReadId(val value: Long, val stored: String, val shown: String)
}
