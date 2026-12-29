package com.spartanlabs.bottools.command.option

//region 2. Intended Function
import net.dv8tion.jda.api.interactions.commands.OptionType
//endregion

/**
 * What the values of an option are.
 *
 * Each constant is one of Discord's own types of option. A caller branches on them with an `else`, because a later
 * release can add a constant.
 */
public enum class OptionKind {

    /** A text, or a value that a parser reads from one. */
    TEXT,

    /** A whole number. */
    WHOLE_NUMBER,

    /** A number, which can have decimals. */
    NUMBER,

    /** Yes or no. */
    YES_NO,

    /** A person. */
    USER,

    /** A role. */
    ROLE,

    /** A channel. */
    CHANNEL,

    /** A person or a role. */
    MENTIONABLE,

    /** A file. */
    ATTACHMENT,
}

/** Discord's type of an option of this kind. */
internal val OptionKind.discordType: OptionType
    get() = when (this) {
        OptionKind.TEXT -> OptionType.STRING
        OptionKind.WHOLE_NUMBER -> OptionType.INTEGER
        OptionKind.NUMBER -> OptionType.NUMBER
        OptionKind.YES_NO -> OptionType.BOOLEAN
        OptionKind.USER -> OptionType.USER
        OptionKind.ROLE -> OptionType.ROLE
        OptionKind.CHANNEL -> OptionType.CHANNEL
        OptionKind.MENTIONABLE -> OptionType.MENTIONABLE
        OptionKind.ATTACHMENT -> OptionType.ATTACHMENT
    }
