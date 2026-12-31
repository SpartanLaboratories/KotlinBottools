package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.option.OptionKey
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.interactions.commands.build.CommandData
import net.dv8tion.jda.api.interactions.commands.build.Commands
//endregion

/**
 * What Discord asks of a registration. A definition that keeps these rules and [MODEL_RULES] can be registered as it
 * is. At one place, faults are reported in this order.
 */
internal val DISCORD_RULES: List<DefinitionRule> =
    listOf(::faultyNames, ::faultyDescriptions, ::commandsPastTheLimit, ::crowdedGroups, ::longCommands) +
        DISCORD_OPTION_RULES

private const val MOST_COMMANDS = Commands.MAX_SLASH_COMMANDS

// To Discord and JDA, the commands and groups in a group are its options, so the limit on options is theirs too.
private const val MOST_CHILDREN = CommandData.MAX_OPTIONS

// JDA has no constant for this limit of Discord's and does not check it.
private const val LONGEST_COMMAND = 8000

private fun faultyNames(definition: ExpandedDefinition): List<Fault> = definition.nodes.flatMap { node ->
    nameProblems("The name", node.name).map { Fault(node, it) }
}

private fun faultyDescriptions(definition: ExpandedDefinition): List<Fault> = definition.nodes.mapNotNull { node ->
    descriptionProblem("The description", node.facts.description)?.let { Fault(node, it) }
}

private fun commandsPastTheLimit(definition: ExpandedDefinition): List<Fault> =
    definition.commands.withIndex().drop(MOST_COMMANDS).map { (index, node) ->
        Fault(node, "It is number ${index + 1} at the top level, where at most $MOST_COMMANDS can stand")
    }

private fun crowdedGroups(definition: ExpandedDefinition): List<Fault> = definition.groups
    .filter { it.scope.nodes.size > MOST_CHILDREN }
    .map {
        Fault(it, "The group holds ${it.scope.nodes.size} commands and groups: it can hold at most $MOST_CHILDREN")
    }

private fun longCommands(definition: ExpandedDefinition): List<Fault> = definition.commands.mapNotNull { node ->
    val size = node.size
    if (size <= LONGEST_COMMAND) {
        null
    } else {
        Fault(node, "It is $size characters long with everything in it: it can be at most $LONGEST_COMMAND")
    }
}

private val ExpandedDefinition.nodes: List<ExpandedNode> get() = places.filterIsInstance<ExpandedNode>()

private val ExpandedNode.name: String get() = path.words.last()

// Discord counts the names, the descriptions and the values of a command and of everything in it.
private val ExpandedNode.size: Int
    get() = name.characters + facts.description.characters + when (this) {
        is ExpandedGroup -> scope.nodes.sumOf { it.size }
        is ExpandedLeaf -> options.sumOf { sizeOf(it) }
    }

private fun <T : Any> sizeOf(option: OptionKey<T>): Int =
    option.name.characters + option.description.characters + option.spec.choices.sumOf { choice ->
        choice.name.characters + (option.spec.values.textOf(choice) ?: choice.value.toString()).characters
    }
