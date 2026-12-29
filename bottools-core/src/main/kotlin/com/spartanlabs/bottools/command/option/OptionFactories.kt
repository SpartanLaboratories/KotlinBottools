package com.spartanlabs.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.bottools.text.TextParser
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.entities.Message
import net.dv8tion.jda.api.entities.channel.ChannelType
//endregion

/**
 * An option that takes a text. A person types any text, and it is taken as it is.
 *
 * Nothing is checked in the call, so a faulty definition makes a key too.
 *
 * @param name the option's name.
 * @param description what the option is for, as a person reads it.
 * @param choices the texts the option is limited to, each with its name, or an empty list for any text of the
 *   length.
 * @param length how many characters a text has, counted in code points, or `null` for 1 to the most Discord takes.
 * @param greedy `true` for an option that takes the rest of a typed command, spaces included. It belongs last.
 * @return the option, whose value the person has to give.
 */
public fun stringOption(
    name: String,
    description: String,
    choices: List<Choice<String>> = emptyList(),
    length: IntRange? = null,
    greedy: Boolean = false,
): Option<String> = Option(OptionSpec(name, description, OptionValues.Text(length, greedy), choices.toList()))

/**
 * An option whose value [parser] reads from a text. A person types what the parser reads, or the name of a choice.
 *
 * Nothing is checked in the call, so a faulty definition makes a key too.
 *
 * @param T the type of the option's value.
 * @param name the option's name.
 * @param description what the option is for, as a person reads it.
 * @param parser reads the text, which it gets as it was given. It keeps the contract of [TextParser], and what it says
 *   it expected is what a failure of the option carries.
 * @param choices the values the option is limited to, each with its name, or an empty list for any value.
 * @param greedy `true` for an option that takes the rest of a typed command, spaces included. It belongs last.
 * @return the option, whose value the person has to give.
 */
public fun <T : Any> textOption(
    name: String,
    description: String,
    parser: TextParser<T>,
    choices: List<Choice<T>> = emptyList(),
    greedy: Boolean = false,
): Option<T> = Option(OptionSpec(name, description, OptionValues.Parsed(parser, greedy), choices.toList()))

/**
 * An option that takes a whole number, as a `Long`. A person types digits with an optional sign and no leading zero.
 *
 * Nothing is checked in the call, so a faulty definition makes a key too.
 *
 * @param name the option's name.
 * @param description what the option is for, as a person reads it.
 * @param range the numbers the option takes, both ends included, or `null` for every whole number Discord takes.
 * @param choices the numbers the option is limited to, each with its name, or an empty list for every number of the
 *   range.
 * @return the option, whose value the person has to give.
 */
public fun integerOption(
    name: String,
    description: String,
    range: LongRange? = null,
    choices: List<Choice<Long>> = emptyList(),
): Option<Long> = Option(OptionSpec(name, description, OptionValues.WholeNumber(range) { it }, choices.toList()))

/**
 * An option that takes a whole number, as an `Int`, because [range] is of `Int`. A person types digits with an optional
 * sign and no leading zero.
 *
 * Nothing is checked in the call, so a faulty definition makes a key too.
 *
 * @param name the option's name.
 * @param description what the option is for, as a person reads it.
 * @param range the numbers the option takes, both ends included.
 * @param choices the numbers the option is limited to, each with its name, or an empty list for every number of the
 *   range.
 * @return the option, whose value the person has to give.
 */
public fun integerOption(
    name: String,
    description: String,
    range: IntRange,
    choices: List<Choice<Int>> = emptyList(),
): Option<Int> {
    val values = OptionValues.WholeNumber(range.first.toLong()..range.last.toLong()) { it.toInt() }
    return Option(OptionSpec(name, description, values, choices.toList()))
}

/**
 * An option that takes a number, which can have decimals. A person types digits with an optional sign, decimals after a
 * `.` and no exponent. Only a finite number is read.
 *
 * Nothing is checked in the call, so a faulty definition makes a key too.
 *
 * @param name the option's name.
 * @param description what the option is for, as a person reads it.
 * @param range the numbers the option takes, both ends included, or `null` for every number Discord takes.
 * @param choices the numbers the option is limited to, each with its name, or an empty list for every number of the
 *   range.
 * @return the option, whose value the person has to give.
 */
public fun numberOption(
    name: String,
    description: String,
    range: ClosedRange<Double>? = null,
    choices: List<Choice<Double>> = emptyList(),
): Option<Double> = Option(OptionSpec(name, description, OptionValues.Decimal(range), choices.toList()))

/**
 * An option that takes yes or no. A person types one of the spellings of
 * [TextCodecs.boolean][com.spartanlabs.bottools.text.TextCodecs.boolean].
 *
 * @param name the option's name.
 * @param description what the option is for, as a person reads it.
 * @return the option, whose value the person has to give.
 */
public fun booleanOption(name: String, description: String): Option<Boolean> =
    Option(OptionSpec(name, description, OptionValues.YesNo))

/**
 * An option that takes a person, as an id. A person types an id or a mention.
 *
 * @param name the option's name.
 * @param description what the option is for, as a person reads it.
 * @return the option, whose value the person has to give.
 */
public fun userOption(name: String, description: String): Option<UserId> =
    Option(OptionSpec(name, description, OptionValues.User))

/**
 * An option that takes a role, as an id. A person types an id or a mention.
 *
 * @param name the option's name.
 * @param description what the option is for, as a person reads it.
 * @return the option, whose value the person has to give.
 */
public fun roleOption(name: String, description: String): Option<RoleId> =
    Option(OptionSpec(name, description, OptionValues.Role))

/**
 * An option that takes a channel, as an id. A person types an id or a mention.
 *
 * A channel whose kind is not known is accepted, as one typed as an id or a mention is.
 *
 * Nothing is checked in the call, so a faulty definition makes a key too.
 *
 * @param name the option's name.
 * @param description what the option is for, as a person reads it.
 * @param kinds the kinds of channel the option takes, which can be those of a server, or an empty set for every kind.
 * @return the option, whose value the person has to give.
 */
public fun channelOption(name: String, description: String, kinds: Set<ChannelType> = emptySet()): Option<ChannelId> =
    Option(OptionSpec(name, description, OptionValues.Channel(kinds.toSet())))

/**
 * An option that takes a person or a role. A person types a mention, because a bare id does not say which of the two it
 * is.
 *
 * @param name the option's name.
 * @param description what the option is for, as a person reads it.
 * @return the option, whose value the person has to give.
 */
public fun mentionableOption(name: String, description: String): Option<MentionableId> =
    Option(OptionSpec(name, description, OptionValues.Mentionable))

/**
 * An option that takes a file. Nothing can be typed for it: it is a file sent with the command.
 *
 * @param name the option's name.
 * @param description what the option is for, as a person reads it.
 * @return the option, whose value the person has to give.
 */
public fun attachmentOption(name: String, description: String): Option<Message.Attachment> =
    Option(OptionSpec(name, description, OptionValues.Attachment))
