package com.spartanlabs.testing.deterministic.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.option.ArgumentError
import com.spartanlabs.bottools.command.option.MentionableId
import com.spartanlabs.bottools.command.option.RawValue
import com.spartanlabs.bottools.command.option.attachmentOption
import com.spartanlabs.bottools.command.option.booleanOption
import com.spartanlabs.bottools.command.option.channelOption
import com.spartanlabs.bottools.command.option.mentionableOption
import com.spartanlabs.bottools.command.option.roleOption
import com.spartanlabs.bottools.command.option.userOption
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.testing.support.bottools.command.option.PICTURE
import com.spartanlabs.testing.support.bottools.command.option.failedWith
import com.spartanlabs.testing.support.bottools.command.option.sent
import com.spartanlabs.testing.support.bottools.command.option.typed
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.entities.channel.ChannelType
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertSame
//endregion

/** Deterministic tests - yes or no, ids and mentions, mentionables, kinds of channel and files. */
class OptionIdsDeterministicTest {

    private val answer = booleanOption("a", "d")
    private val person = userOption("a", "d")
    private val role = roleOption("a", "d")
    private val channel = channelOption("a", "d")
    private val mentionable = mentionableOption("a", "d")
    private val news = channelOption("a", "d", setOf(ChannelType.TEXT, ChannelType.GUILD_NEWS_THREAD))

    @Test
    fun `yes or no is sent or typed`() {
        assertEquals(listOf(true, false), listOf(true, false).map { answer.sent(RawValue.YesNo(it)).getOrThrow() })
        assertEquals(
            listOf(true, false, true, false),
            listOf("yes", "NO", " on ", "0").map { answer.typed(it).getOrThrow() },
        )
        assertUnparseable("true or false", answer.typed("maybe"))
    }

    @Test
    fun `a person is an id or a mention of a person`() {
        listOf("7", "<@7>", "<@!7>", " <@7> ").forEach { assertEquals(UserId(7), person.typed(it).getOrThrow()) }
        listOf("0", "<@&7>", "x").forEach { assertUnparseable("a user id or mention", person.typed(it)) }
        assertEquals(UserId(7), person.sent(RawValue.User(UserId(7))).getOrThrow())
    }

    @Test
    fun `a role is an id or a mention of a role`() {
        listOf("7", "<@&7>").forEach { assertEquals(RoleId(7), role.typed(it).getOrThrow()) }
        assertUnparseable("a role id or mention", role.typed("<@7>"))
        assertUnparseable("a role id or mention", role.sent(RawValue.User(UserId(7))))
    }

    @Test
    fun `a channel is an id or a mention of a channel`() {
        listOf("7", "<#7>").forEach { assertEquals(ChannelId(7), channel.typed(it).getOrThrow()) }
        assertUnparseable("a channel id or mention", channel.typed("<@7>"))
    }

    @Test
    fun `a mentionable is read from a mention`() {
        listOf("<@7>", "<@!7>")
            .forEach { assertEquals(MentionableId.User(UserId(7)), mentionable.typed(it).getOrThrow()) }
        listOf("<@&7>", " <@&7> ")
            .forEach { assertEquals(MentionableId.Role(RoleId(7)), mentionable.typed(it).getOrThrow()) }
    }

    @Test
    fun `a text that mentions neither is refused`() {
        listOf("7", "<@&0>", "<#7>", "@everyone")
            .forEach { assertUnparseable("a user or role mention", mentionable.typed(it)) }
    }

    @Test
    fun `a sent person or role is a mentionable`() {
        assertEquals(MentionableId.User(UserId(7)), mentionable.sent(RawValue.User(UserId(7))).getOrThrow())
        assertEquals(MentionableId.Role(RoleId(7)), mentionable.sent(RawValue.Role(RoleId(7))).getOrThrow())
    }

    @Test
    fun `a sent channel of another kind is refused`() {
        listOf(ChannelType.TEXT, ChannelType.GUILD_NEWS_THREAD, null)
            .forEach { assertEquals(ChannelId(7), news.sent(RawValue.Channel(ChannelId(7), it)).getOrThrow()) }
        assertUnparseable(
            "a channel of one of these kinds: text, news thread",
            news.sent(RawValue.Channel(ChannelId(7), ChannelType.VOICE)),
        )
        assertEquals(ChannelId(7), news.typed("<#7>").getOrThrow())
        assertEquals(ChannelId(7), channel.sent(RawValue.Channel(ChannelId(7), ChannelType.VOICE)).getOrThrow())
    }

    @Test
    fun `a file is the one that was sent`() {
        val file = attachmentOption("a", "d")

        assertSame(PICTURE, file.sent(RawValue.Attachment(PICTURE)).getOrThrow())
        assertUnparseable("an attached file", file.typed("a.png"))
    }

    private fun assertUnparseable(expected: String, result: Result<*>) {
        assertEquals(expected, result.failedWith<ArgumentError.Unparseable>().expected)
    }
}
