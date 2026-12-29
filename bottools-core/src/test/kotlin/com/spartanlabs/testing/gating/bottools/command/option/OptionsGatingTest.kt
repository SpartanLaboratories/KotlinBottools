package com.spartanlabs.testing.gating.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.option.ArgumentError
import com.spartanlabs.bottools.command.option.Choice
import com.spartanlabs.bottools.command.option.MentionableId
import com.spartanlabs.bottools.command.option.RawValue
import com.spartanlabs.bottools.command.option.attachmentOption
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
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.testing.support.bottools.command.option.INVOKER
import com.spartanlabs.testing.support.bottools.command.option.PICTURE
import com.spartanlabs.testing.support.bottools.command.option.failedWith
import com.spartanlabs.testing.support.bottools.command.option.notGiven
import com.spartanlabs.testing.support.bottools.command.option.sent
import com.spartanlabs.testing.support.bottools.command.option.typed
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.entities.channel.ChannelType
//endregion

//region 3. Utility / Catch-all
// 3.2.1 Standard library
import kotlin.time.Duration.Companion.hours
import kotlin.time.Duration.Companion.minutes
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertNull
//endregion

/**
 * Gating tests - the smoke cases of the command options: each factory reads what Discord sends and, where it has a
 * typed form, what a person types for it, what holds when nothing is given, and an option with choices takes those
 * alone. The component tests hold the rest of their behaviour.
 */
class OptionsGatingTest {

    private val text = stringOption("a", "d")
    private val period = textOption("a", "d", TextCodecs.duration(1.minutes..24.hours))
    private val whole = integerOption("a", "d")
    private val ranged = integerOption("a", "d", 1..10)
    private val number = numberOption("a", "d")
    private val answer = booleanOption("a", "d")
    private val person = userOption("a", "d")
    private val role = roleOption("a", "d")
    private val channel = channelOption("a", "d")
    private val mentionable = mentionableOption("a", "d")

    @Test
    fun `every factory reads what Discord sends`() {
        assertEquals("x", text.sent(RawValue.Text("x")).getOrThrow())
        assertEquals(90.minutes, period.sent(RawValue.Text("1h 30m")).getOrThrow())
        assertEquals(5L, whole.sent(RawValue.WholeNumber(5)).getOrThrow())
        assertEquals(5, ranged.sent(RawValue.WholeNumber(5)).getOrThrow())
        assertEquals(0.5, number.sent(RawValue.Decimal(0.5)).getOrThrow())
        assertEquals(true, answer.sent(RawValue.YesNo(true)).getOrThrow())
        assertEquals(UserId(7), person.sent(RawValue.User(UserId(7))).getOrThrow())
        assertEquals(RoleId(7), role.sent(RawValue.Role(RoleId(7))).getOrThrow())
        assertEquals(ChannelId(7), channel.sent(RawValue.Channel(ChannelId(7), ChannelType.TEXT)).getOrThrow())
        assertEquals(MentionableId.Role(RoleId(7)), mentionable.sent(RawValue.Role(RoleId(7))).getOrThrow())
        assertEquals(PICTURE, attachmentOption("a", "d").sent(RawValue.Attachment(PICTURE)).getOrThrow())
    }

    @Test
    fun `every factory with a typed form reads a typed value`() {
        assertEquals("x", text.typed("x").getOrThrow())
        assertEquals(90.minutes, period.typed("1h 30m").getOrThrow())
        assertEquals(5L, whole.typed("5").getOrThrow())
        assertEquals(5, ranged.typed("5").getOrThrow())
        assertEquals(0.5, number.typed("0.5").getOrThrow())
        assertEquals(true, answer.typed("yes").getOrThrow())
        assertEquals(UserId(7), person.typed("<@7>").getOrThrow())
        assertEquals(RoleId(7), role.typed("<@&7>").getOrThrow())
        assertEquals(ChannelId(7), channel.typed("<#7>").getOrThrow())
        assertEquals(MentionableId.Role(RoleId(7)), mentionable.typed("<@&7>").getOrThrow())
    }

    @Test
    fun `a required option with nothing given fails`() {
        val missing = integerOption("count", "How many").notGiven().failedWith<ArgumentError.Missing>()

        assertEquals("The option count is missing", missing.message)
    }

    @Test
    fun `with nothing given a default or the invoker stands in, and an optional option has no value`() {
        assertEquals("m", text.default("m").notGiven().getOrThrow())
        assertEquals(INVOKER, person.orInvoker().notGiven().getOrThrow())
        assertNull(text.optional().notGiven().getOrNull())
    }

    @Test
    fun `an option with choices reads a choice by its name and refuses another text`() {
        val size = stringOption("a", "d", listOf(Choice("Small", "s"), Choice("Large", "l")))

        assertEquals("s", size.typed("Small").getOrThrow())
        assertEquals(listOf("Small", "Large"), size.typed("medium").failedWith<ArgumentError.NotAChoice>().choices)
    }
}
