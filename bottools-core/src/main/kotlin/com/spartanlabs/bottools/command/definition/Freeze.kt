package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.Acknowledgement
//endregion

/**
 * Lays a definition out and makes its tree.
 *
 * @param contributions what each plugin contributed, in order.
 * @param acknowledgement the mode of every command that states none.
 * @return the tree.
 */
internal fun freeze(
    contributions: List<ContributionDeclaration>,
    acknowledgement: Acknowledgement,
): Result<CommandTree> {
    val definition = ExpandedDefinition(contributions.map(Expansion(acknowledgement)::expanded))
    return Result.success(CommandTree(definition.commands.map { it.frozen() }))
}

private fun ExpandedNode.frozen(): CommandNode = when (this) {
    is ExpandedGroup -> CommandNode.Group(facts, scope.nodes.map { it.frozen() })
    is ExpandedLeaf -> CommandNode.Leaf(facts, options, acknowledgement, functions.single())
}
