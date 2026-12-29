package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.Acknowledgement
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.Visibility
import com.spartanlabs.bottools.id.PluginId
//endregion

/**
 * Lays a definition out: runs its parts, and resolves the settings of each node from its own and those above it. What a
 * part throws passes through.
 *
 * @param acknowledgement the mode of every command that states none.
 */
internal class Expansion(private val acknowledgement: Acknowledgement) {

    /**
     * Lays out what one plugin contributed.
     *
     * @param contribution what was declared.
     * @return its nodes, with their settings as they hold.
     */
    fun expanded(contribution: ContributionDeclaration): ExpandedContribution =
        ExpandedContribution(contribution.plugin, expanded(contribution.commands, contribution.plugin, within = null))

    private fun expanded(scope: ScopeRecord, plugin: PluginId, within: NodeFacts?): ExpandedScope {
        val flattened = scope.declarations.map { it.nodes(nesting = 0) }
        val nodes = flattened.filterNotNull().flatten().map { expanded(it, plugin, within) }
        return ExpandedScope(nodes, cut = if (null in flattened) NESTED_TOO_DEEP else null)
    }

    private fun expanded(node: NodeDeclaration, plugin: PluginId, within: NodeFacts?): ExpandedNode {
        val facts = facts(node, plugin, within)
        return when (node) {
            is GroupDeclaration -> ExpandedGroup(facts, children(node, facts))
            is LeafDeclaration<*> -> ExpandedLeaf(
                facts,
                node.options.toList(),
                node.settings.acknowledgement ?: acknowledgement,
                node.functions.toList(),
            )
        }
    }

    private fun children(group: GroupDeclaration, facts: NodeFacts): ExpandedScope =
        if (facts.path.words.size < LEVELS) {
            expanded(group.children, facts.plugin, facts)
        } else {
            ExpandedScope(emptyList(), cut = GROUP_TOO_DEEP)
        }

    private fun facts(node: NodeDeclaration, plugin: PluginId, within: NodeFacts?) = NodeFacts(
        path = within?.path?.plus(node.name) ?: CommandPath(node.name),
        description = node.description,
        plugin = plugin,
        help = node.settings.help,
        visibility = node.settings.visibility ?: within?.visibility ?: Visibility.PUBLIC,
        access = within?.access?.combinedWith(node.settings.access) ?: node.settings.access,
    )

    // null where parts nest too deep. That drops the whole outermost part, so a part without an end stops there.
    private fun Declaration.nodes(nesting: Int): List<NodeDeclaration>? = when (this) {
        is NodeDeclaration -> listOf(this)
        is MountedPart -> if (nesting == NESTED_PARTS) null else part.declared().allNodes(nesting + 1)
    }

    private fun List<Declaration>.allNodes(nesting: Int): List<NodeDeclaration>? =
        flatMap { it.nodes(nesting) ?: return null }

    private fun CommandPart.declared(): List<Declaration> {
        val seal = Seal()
        val scope = ScopeRecord(seal)
        // The scope closes even when declare throws, so one that the part kept takes nothing more.
        try {
            scope.declare()
        } finally {
            seal.close()
        }
        return scope.declarations
    }
}

// Discord nests a command, a group and a subcommand, and nothing deeper.
private const val LEVELS = 3

// The bound stops a part that mounts itself, or a factory without an end. No real definition is taken to nest so deep.
private const val NESTED_PARTS = 16

private const val NESTED_TOO_DEEP = "A part is mounted in itself, or parts are nested more than $NESTED_PARTS deep"
private const val GROUP_TOO_DEEP = "The group is at the third level, where only a leaf can stand"
