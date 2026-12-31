package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.option.Choice
import com.spartanlabs.bottools.command.option.DISCORD_NUMBERS
import com.spartanlabs.bottools.command.option.DISCORD_WHOLE_NUMBERS
import com.spartanlabs.bottools.command.option.OptionKey
import com.spartanlabs.bottools.command.option.OptionValues
import com.spartanlabs.bottools.text.CodecSupport
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.entities.channel.ChannelType
import net.dv8tion.jda.api.interactions.commands.build.CommandData
import net.dv8tion.jda.api.interactions.commands.build.OptionData
//endregion

/** What Discord asks of the options of a command. At one command, faults are reported in this order. */
internal val DISCORD_OPTION_RULES: List<DefinitionRule> =
    listOf(::crowdedCommands, ::lateRequiredOptions, ::faultyOptions)

private const val MOST_OPTIONS = CommandData.MAX_OPTIONS
private const val MOST_CHOICES = OptionData.MAX_CHOICES
private const val LONGEST_TEXT = OptionData.MAX_STRING_OPTION_LENGTH
private val CHOICE_NAME_LENGTHS: IntRange = 1..OptionData.MAX_CHOICE_NAME_LENGTH
private val CHOICE_TEXT_LENGTHS: IntRange = 1..OptionData.MAX_CHOICE_VALUE_LENGTH

//region The options of a command
private fun crowdedCommands(definition: ExpandedDefinition): List<Fault> = definition.leaves
    .filter { it.options.size > MOST_OPTIONS }
    .map { Fault(it, "The command has ${it.options.size} options: it can have at most $MOST_OPTIONS") }

private fun lateRequiredOptions(definition: ExpandedDefinition): List<Fault> = definition.leaves.flatMap { leaf ->
    leaf.options.dropWhile { it.isRequired }.filter { it.isRequired }.map {
        Fault(leaf, "The option ${it.name} is required, so it has to stand before every option that is not")
    }
}

private fun faultyOptions(definition: ExpandedDefinition): List<Fault> = definition.leaves.flatMap { leaf ->
    leaf.options.flatMap { problemsOf(it) }.map { Fault(leaf, it) }
}
//endregion

//region One option
private fun <T : Any> problemsOf(option: OptionKey<T>): List<String> {
    val label = "the option ${option.name}"
    val choices = option.spec.choices
    return nameProblems("The name of $label", option.name) +
        listOfNotNull(
            descriptionProblem("The description of $label", option.description),
            boundsProblem(label, option.spec.values),
            "The option ${option.name} has ${choices.size} choices: it can have at most $MOST_CHOICES"
                .takeIf { choices.size > MOST_CHOICES },
        ) +
        choiceProblems(label, option.spec.values, choices)
}

private fun <T : Any> choiceProblems(
    label: String,
    values: OptionValues<T>,
    choices: List<Choice<T>>,
): List<String> {
    // A typed name is matched in any ASCII case, so two names that differ in it alone are one.
    val names = choices.map { CodecSupport.asciiLowercase(it.name) }
    return choices.flatMapIndexed { index, choice ->
        val each = "choice ${index + 1} of $label"
        val first = names.indexOf(names[index])
        // Where a parser reads the values, no value is measured here: Discord is given the choice's name as its text,
        // and the check of the name measures that.
        val text = if (values is OptionValues.Text) values.textOf(choice) else null
        listOfNotNull(
            lengthProblem("The name of $each", choice.name, CHOICE_NAME_LENGTHS),
            "The name of $each is that of choice ${first + 1}, ignoring case".takeIf { first < index },
            text?.let { lengthProblem("The value of $each", it, CHOICE_TEXT_LENGTHS) },
            "The value of $each is one that the option would refuse itself".takeUnless { values.holds(choice.value) },
        )
    }
}
//endregion

//region The bounds of an option
private fun boundsProblem(label: String, values: OptionValues<*>): String? = when (values) {
    is OptionValues.Text -> values.length?.let { lengthsProblem(label, it) }
    is OptionValues.WholeNumber<*> -> values.range?.let { rangeProblem(label, it, DISCORD_WHOLE_NUMBERS) }
    is OptionValues.Decimal -> values.range?.let { rangeProblem(label, it, DISCORD_NUMBERS) }
    is OptionValues.Channel -> kindsProblem(label, values.types)
    is OptionValues.Parsed<*>,
    OptionValues.YesNo,
    OptionValues.User,
    OptionValues.Role,
    OptionValues.Mentionable,
    OptionValues.Attachment,
    -> null
}

private fun lengthsProblem(label: String, lengths: IntRange): String? {
    val stated = "The length of $label is ${lengths.first} to ${lengths.last}"
    return when {
        lengths.isEmpty() -> "$stated: it holds nothing"
        lengths.first >= 0 && lengths.last in 1..LONGEST_TEXT -> null
        else -> "$stated: it has to start at 0 or more and end at 1 to $LONGEST_TEXT"
    }
}

private fun <N : Comparable<N>> rangeProblem(label: String, range: ClosedRange<N>, taken: ClosedRange<N>): String? {
    val stated = "The range of $label is ${range.start} to ${range.endInclusive}"
    return when {
        range.isEmpty() -> "$stated: it holds nothing"
        range.start in taken && range.endInclusive in taken -> null
        // The whole numbers have the same ends as the numbers, and are written without an exponent.
        else -> "$stated: it has to be within ${DISCORD_WHOLE_NUMBERS.first} to ${DISCORD_WHOLE_NUMBERS.last}"
    }
}

private fun kindsProblem(label: String, kinds: Set<ChannelType>): String? =
    kinds.filterNot { it.isGuild }.takeIf { it.isNotEmpty() }
        ?.let { "The kinds of channel of $label include ${it.joinToString()}, which no server has" }
//endregion
