package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.command.context.CommandContext
import com.spartanlabs.bottools.command.context.GuildCommandContext
import com.spartanlabs.bottools.command.option.OptionKey
import com.spartanlabs.bottools.id.PluginId
//endregion

/** What a scope records: a command or a group, or a part that was mounted. */
internal sealed interface Declaration

/**
 * A ready-made part as it was mounted. It has not declared anything yet.
 *
 * @property part the part.
 */
internal class MountedPart(val part: CommandPart) : Declaration

/** A command or a group as it was declared. */
internal sealed interface NodeDeclaration : Declaration {

    /** The last word of its path. */
    val name: String

    /** What it is for, in short. */
    val description: String

    /** What it stated about itself. */
    val settings: NodeSettingsRecord
}

/**
 * What was declared in one scope, in order. A node is recorded once its block has returned.
 *
 * @param seal refuses each write once it is closed.
 */
@OptIn(ExperimentalForInheritanceBotToolsApi::class)
internal class ScopeRecord(private val seal: Seal) : CommandScope {

    private val declared = mutableListOf<Declaration>()

    /** What was declared so far. */
    val declarations: List<Declaration> get() = declared

    override fun leaf(name: String, description: String, block: LeafScope<CommandContext>.() -> Unit) =
        declare(LeafDeclaration(name, description, seal, LeafFunction::AnyPlace), block)

    override fun guildLeaf(name: String, description: String, block: LeafScope<GuildCommandContext>.() -> Unit) =
        declare(LeafDeclaration(name, description, seal, LeafFunction::ServerOnly), block)

    override fun group(name: String, description: String, block: GroupScope.() -> Unit) =
        declare(GroupDeclaration(name, description, seal), block)

    override fun add(vararg parts: CommandPart) {
        seal.checkOpen()
        parts.mapTo(declared, ::MountedPart)
    }

    /**
     * Records a command that holds its own declaration: one written as a class.
     *
     * @param node what the command declared.
     * @throws IllegalStateException if the seal is closed.
     */
    fun record(node: NodeDeclaration) {
        seal.checkOpen()
        declared += node
    }

    // Recorded once its block has returned: a block that throws leaves nothing behind.
    private fun <N : NodeDeclaration> declare(node: N, block: N.() -> Unit) {
        declared += seal.whileOpen { node.apply(block) }
    }
}

/**
 * A group as it was declared. It is the scope its block writes to, and it holds what a [GroupCommand] states.
 *
 * @property children what was declared in it.
 */
@OptIn(ExperimentalForInheritanceBotToolsApi::class)
internal class GroupDeclaration private constructor(
    override val name: String,
    override val description: String,
    override val settings: NodeSettingsRecord,
    val children: ScopeRecord,
) : NodeDeclaration, GroupScope, CommandScope by children, NodeSettings by settings {

    /**
     * Makes a group that holds nothing yet.
     *
     * @param name the last word of its path.
     * @param description what it is for, in short.
     * @param seal refuses each write once it is closed.
     */
    constructor(name: String, description: String, seal: Seal) :
        this(name, description, NodeSettingsRecord(seal), ScopeRecord(seal))
}

/**
 * A command with a handler as it was declared. It is the scope its block writes to, and it holds what a command written
 * as a class states.
 *
 * @param C the context its handler gets.
 */
@OptIn(ExperimentalForInheritanceBotToolsApi::class)
internal class LeafDeclaration<C : CommandContext> private constructor(
    override val name: String,
    override val description: String,
    override val settings: LeafSettingsRecord,
    private val seal: Seal,
    private val asFunction: (suspend C.() -> Unit) -> LeafFunction,
) : NodeDeclaration, LeafScope<C>, LeafSettings by settings {

    /**
     * Makes a command that holds nothing yet.
     *
     * @param name the last word of its path.
     * @param description what it is for, in short.
     * @param seal refuses each write once it is closed.
     * @param asFunction keeps a handler with the type of the context it gets.
     */
    constructor(name: String, description: String, seal: Seal, asFunction: (suspend C.() -> Unit) -> LeafFunction) :
        this(name, description, LeafSettingsRecord(seal), seal, asFunction)

    private val keys = mutableListOf<OptionKey<*>>()
    private val handlers = mutableListOf<LeafFunction>()

    /** Its options, in the order they were declared in. */
    val options: List<OptionKey<*>> get() = keys

    /** Every handler declared, in order. */
    val functions: List<LeafFunction> get() = handlers

    override fun <O : OptionKey<*>> add(option: O): O {
        seal.checkOpen()
        keys += option
        return option
    }

    override fun handler(block: suspend C.() -> Unit) {
        seal.checkOpen()
        handlers += asFunction(block)
    }
}

/**
 * The commands one plugin contributed. It is the scope its block writes to.
 *
 * @property plugin the plugin.
 * @property commands what was declared in it.
 */
@OptIn(ExperimentalForInheritanceBotToolsApi::class)
internal class ContributionDeclaration(
    val plugin: PluginId,
    val commands: ScopeRecord,
) : ContributionScope, CommandScope by commands
