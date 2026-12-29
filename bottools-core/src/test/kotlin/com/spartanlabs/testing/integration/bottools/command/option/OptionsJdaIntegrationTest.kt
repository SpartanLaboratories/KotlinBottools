package com.spartanlabs.testing.integration.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.option.ArgumentError
import com.spartanlabs.bottools.command.option.OptionKind
import com.spartanlabs.bottools.command.option.RawValue
import com.spartanlabs.bottools.command.option.attachmentOption
import com.spartanlabs.bottools.command.option.channelOption
import com.spartanlabs.bottools.command.option.discordType
import com.spartanlabs.bottools.command.option.integerOption
import com.spartanlabs.bottools.command.option.numberOption
import com.spartanlabs.bottools.command.option.stringOption
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.testing.support.bottools.command.option.PICTURE
import com.spartanlabs.testing.support.bottools.command.option.failedWith
import com.spartanlabs.testing.support.bottools.command.option.sent
import com.spartanlabs.testing.support.bottools.command.option.typed
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.entities.channel.ChannelType
import net.dv8tion.jda.api.interactions.commands.OptionType
import net.dv8tion.jda.api.interactions.commands.build.OptionData
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertSame
//endregion

/**
 * Integration tests - the command options against the JDA on the classpath: its types of option, its bounds, its kinds
 * of channel and its attachment.
 */
class OptionsJdaIntegrationTest {

    @Test
    fun `every kind has Discord's own type of option, and every type of a value has a kind`() {
        val types = OptionKind.entries.map { it.discordType }.toSet()

        assertEquals(9, types.size)
        assertEquals(
            setOf(OptionType.UNKNOWN, OptionType.SUB_COMMAND, OptionType.SUB_COMMAND_GROUP),
            OptionType.entries.toSet() - types,
        )
    }

    @Test
    fun `the bounds where none are declared are OptionData's`() {
        val longest = "x".repeat(OptionData.MAX_STRING_OPTION_LENGTH)
        val highest = OptionData.MAX_POSITIVE_NUMBER.toLong()
        val lowest = OptionData.MIN_NEGATIVE_NUMBER.toLong()
        val whole = integerOption("a", "d")

        assertEquals(longest, stringOption("a", "d").typed(longest).getOrThrow())
        stringOption("a", "d").typed(longest + "x").failedWith<ArgumentError.OutOfRange>()
        assertEquals(highest, whole.typed("$highest").getOrThrow())
        whole.typed("${highest + 1}").failedWith<ArgumentError.OutOfRange>()
        assertEquals(OptionData.MIN_NEGATIVE_NUMBER, numberOption("a", "d").typed("$lowest").getOrThrow())
    }

    @Test
    fun `a refusal words every kind of channel a server has`() {
        val place = channelOption("a", "d", ChannelType.entries.filter { it.isGuild }.toSet())

        assertEquals(
            "a channel of one of these kinds: text, voice, category, news, stage, news thread, public thread, " +
                "private thread, forum, media",
            place.sent(RawValue.Channel(ChannelId(7), ChannelType.PRIVATE))
                .failedWith<ArgumentError.Unparseable>().expected,
        )
    }

    @Test
    fun `an attachment is handed on as the instance it was`() {
        assertSame(PICTURE, attachmentOption("a", "d").sent(RawValue.Attachment(PICTURE)).getOrThrow())
        assertEquals("a.png", PICTURE.fileName)
    }
}
