package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.BotToolsDsl
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.command.context.CommandContext
import com.spartanlabs.bottools.command.context.GuildCommandContext
//endregion

/**
 * A place where commands are declared: the block of a plugin's commands or of a group.
 *
 * A call only records what it is given. Nothing is checked before the definition is built, so no call throws for a
 * fault of the definition. The block a call takes runs at once, and once.
 *
 * Calling its members needs no opt-in. Implementing it, or delegating to it with `by`, needs the opt-in of
 * [ExperimentalForInheritanceBotToolsApi], because later releases add members to it.
 */
@BotToolsDsl
@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface CommandScope {

    /**
     * Declares a command with a handler, which runs in servers and in direct messages.
     *
     * @param name the last word of the command's path.
     * @param description what the command is for, in short.
     * @param block declares the command's settings, options and handler. If it throws, nothing is declared.
     * @throws IllegalStateException if the definition has been built, or if [block] builds it.
     */
    public fun leaf(name: String, description: String, block: LeafScope<CommandContext>.() -> Unit)

    /**
     * Declares a command that runs in servers alone. Its handler gets the server.
     *
     * @param name the last word of the command's path.
     * @param description what the command is for, in short.
     * @param block declares the command's settings, options and handler. If it throws, nothing is declared.
     * @throws IllegalStateException if the definition has been built, or if [block] builds it.
     */
    public fun guildLeaf(name: String, description: String, block: LeafScope<GuildCommandContext>.() -> Unit)

    /**
     * Declares a group of commands.
     *
     * @param name the last word of the group's path.
     * @param description what the group is for, in short.
     * @param block declares the group's settings and commands. If it throws, nothing is declared.
     * @throws IllegalStateException if the definition has been built, or if [block] builds it.
     */
    public fun group(name: String, description: String, block: GroupScope.() -> Unit)

    /**
     * Mounts ready-made parts, and commands written as classes, in order. The commands of a part stand where it is
     * mounted. A part can be mounted any number of times, here and elsewhere.
     *
     * A part declares its commands when the tree is built, and not in this call.
     *
     * @param parts the parts.
     * @throws IllegalStateException if the definition has been built.
     */
    public fun add(vararg parts: CommandPart)
}

/**
 * The block of a group: its commands and its settings.
 *
 * Calling its members needs no opt-in. Implementing it, or delegating to it with `by`, needs the opt-in of
 * [ExperimentalForInheritanceBotToolsApi], because later releases add members to it.
 */
@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface GroupScope : CommandScope, NodeSettings

/**
 * The block of one plugin's commands.
 *
 * Calling its members needs no opt-in. Implementing it, or delegating to it with `by`, needs the opt-in of
 * [ExperimentalForInheritanceBotToolsApi], because later releases add members to it.
 */
@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface ContributionScope : CommandScope
