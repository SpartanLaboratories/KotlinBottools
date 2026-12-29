package com.spartanlabs.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.id.UserId
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.entities.Message
import net.dv8tion.jda.api.entities.channel.ChannelType
//endregion

/**
 * One value as it was given, before it is read as an option's: typed text, or what Discord sent.
 *
 * It is the one type here that holds what a person typed, its `toString` included, so it goes into no message, no
 * failure and no log.
 */
internal sealed interface RawValue {

    /**
     * A text: what a person typed, or what Discord sent for an option that takes a text.
     *
     * @property text the text.
     */
    data class Text(val text: String) : RawValue

    /**
     * A whole number.
     *
     * @property value the number.
     */
    data class WholeNumber(val value: Long) : RawValue

    /**
     * A number.
     *
     * @property value the number.
     */
    data class Decimal(val value: Double) : RawValue

    /**
     * Yes or no.
     *
     * @property value `true` for yes.
     */
    data class YesNo(val value: Boolean) : RawValue

    /**
     * A person.
     *
     * @property id the person.
     */
    data class User(val id: UserId) : RawValue

    /**
     * A role.
     *
     * @property id the role.
     */
    data class Role(val id: RoleId) : RawValue

    /**
     * A channel.
     *
     * @property id the channel.
     * @property type the kind of channel, or `null` when it is not known.
     */
    data class Channel(val id: ChannelId, val type: ChannelType?) : RawValue

    /**
     * A file.
     *
     * @property attachment the file.
     */
    data class Attachment(val attachment: Message.Attachment) : RawValue
}
