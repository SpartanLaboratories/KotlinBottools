package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.Acknowledgement
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.option.OptionKey
import com.spartanlabs.bottools.id.PluginId
//endregion

/**
 * A whole definition laid out, with the settings of each node as they hold for it.
 *
 * @property contributions what each plugin contributed, in order.
 */
internal class ExpandedDefinition(val contributions: List<ExpandedContribution>) {

    /** The nodes at the top, of every contribution, in order. */
    val commands: List<ExpandedNode> = contributions.flatMap { it.scope.nodes }

    /** Every place of the definition, in order: each contribution, then its nodes, each node before its children. */
    val places: List<DefinitionPlace> =
        contributions.flatMap { listOf(it) + it.scope.nodes.flatMap(::withDescendants) }

    /** Every group, in the order of [places]. */
    val groups: List<ExpandedGroup> = places.filterIsInstance<ExpandedGroup>()

    /** Every command with a handler, in the order of [places]. */
    val leaves: List<ExpandedLeaf> = places.filterIsInstance<ExpandedLeaf>()

    private fun withDescendants(node: ExpandedNode): List<ExpandedNode> = when (node) {
        is ExpandedGroup -> listOf(node) + node.scope.nodes.flatMap(::withDescendants)
        is ExpandedLeaf -> listOf(node)
    }
}

/** A place in a definition. Equality is identity, so two nodes of one path are two places. */
internal sealed interface DefinitionPlace {

    /** The path of the node, or `null` for a place that is no node. */
    val path: CommandPath?

    /** The plugin the place belongs to. */
    val plugin: PluginId
}

/**
 * What one plugin contributed.
 *
 * @property scope the nodes at its top.
 */
internal class ExpandedContribution(override val plugin: PluginId, val scope: ExpandedScope) : DefinitionPlace {
    override val path: CommandPath? get() = null
}

/** A command or a group. */
internal sealed interface ExpandedNode : DefinitionPlace {

    /** What every node has. */
    val facts: NodeFacts

    override val path: CommandPath get() = facts.path
    override val plugin: PluginId get() = facts.plugin
}

/**
 * A group.
 *
 * @property scope the nodes in it.
 */
internal class ExpandedGroup(override val facts: NodeFacts, val scope: ExpandedScope) : ExpandedNode

/**
 * A command with a handler.
 *
 * @property options its options, in the order they were declared in.
 * @property acknowledgement the mode that holds for it.
 * @property functions every handler declared, in order.
 */
internal class ExpandedLeaf(
    override val facts: NodeFacts,
    val options: List<OptionKey<*>>,
    val acknowledgement: Acknowledgement,
    val functions: List<LeafFunction>,
) : ExpandedNode

/**
 * What stands in a contribution or a group.
 *
 * @property nodes the nodes, in order.
 * @property cut why something of it was left out, or `null` where all of it is here.
 */
internal class ExpandedScope(val nodes: List<ExpandedNode>, val cut: String? = null)
