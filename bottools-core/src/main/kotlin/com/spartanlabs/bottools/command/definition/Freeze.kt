package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.Acknowledgement
//endregion

/**
 * Lays a definition out, applies the rules and makes its tree. What a part throws passes through.
 *
 * @param contributions what each plugin contributed, in order.
 * @param acknowledgement the mode of every command that states none.
 * @return the tree, or a failure holding a [CommandDefinitionFailure] with every violation found.
 */
internal fun freeze(
    contributions: List<ContributionDeclaration>,
    acknowledgement: Acknowledgement,
): Result<CommandTree> {
    val definition = ExpandedDefinition(contributions.map(Expansion(acknowledgement)::expanded))
    val violations = violationsOf(definition, MODEL_RULES + DISCORD_RULES)
    return if (violations.isEmpty()) {
        Result.success(CommandTree(definition.commands.map { it.frozen() }))
    } else {
        Result.failure(CommandDefinitionFailure(violations))
    }
}

// Only a definition that keeps every rule is frozen, so a leaf has exactly one function here.
private fun ExpandedNode.frozen(): CommandNode = when (this) {
    is ExpandedGroup -> CommandNode.Group(facts, scope.nodes.map { it.frozen() })
    is ExpandedLeaf -> CommandNode.Leaf(facts, options, acknowledgement, functions.single())
}
