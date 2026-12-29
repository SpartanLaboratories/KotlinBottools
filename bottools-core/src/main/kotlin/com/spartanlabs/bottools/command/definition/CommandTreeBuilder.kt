package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.BotToolsDsl
import com.spartanlabs.bottools.command.Acknowledgement
import com.spartanlabs.bottools.id.PluginId
//endregion

/**
 * Collects the commands of the plugins and builds one [CommandTree] of them, once.
 *
 * One thread at a time writes a definition. After [build], whatever it returned, the builder and every scope of its
 * blocks refuse each further write.
 *
 * @param acknowledgement the mode of every command that states none.
 */
@BotToolsDsl
public class CommandTreeBuilder(acknowledgement: Acknowledgement = Acknowledgement.Automatic()) {

    private val defaultMode = acknowledgement
    private val seal = Seal()
    private val contributions = mutableListOf<ContributionDeclaration>()

    /**
     * Takes the commands of one plugin. A plugin may contribute more than once, and the commands stand in the order
     * they were contributed in.
     *
     * @param plugin the plugin the commands belong to.
     * @param block declares the commands. It runs at once. If it throws, nothing of it is kept, and what it threw
     *   passes through.
     * @throws IllegalStateException if the definition has been built, or if [block] builds it.
     */
    public fun contribute(plugin: PluginId, block: ContributionScope.() -> Unit) {
        contributions += seal.whileOpen { ContributionDeclaration(plugin, ScopeRecord(seal)).apply(block) }
    }

    /**
     * Checks the definition and builds its tree. A definition with no contribution gives an empty tree.
     *
     * A definition with faults gives every problem found, at once. What a fault of depth cuts off is checked once that
     * fault is gone.
     *
     * The mounted parts declare their commands in this call, and what one of them throws passes through.
     *
     * @return the tree, or a failure holding a [CommandDefinitionFailure] with every problem found.
     * @throws IllegalStateException if it was called before, or if a part writes outside its own scope.
     */
    public fun build(): Result<CommandTree> {
        check(seal.close()) { FROZEN }
        return freeze(contributions, defaultMode)
    }
}

/**
 * Opens a [CommandTreeBuilder], runs [block] on it and builds the tree.
 *
 * ```kotlin
 * val tree = commandTree {
 *     contribute(PluginId("mybot")) {
 *         leaf("ping", "Says that the bot is up") {
 *             handler { println("pong, for $invoker") }
 *         }
 *     }
 * }.getOrThrow()
 * ```
 *
 * @param acknowledgement the mode of every command that states none.
 * @param block contributes the commands. What it or a part throws passes through.
 * @return the tree, or a failure holding a [CommandDefinitionFailure] with every problem found, as
 *   [CommandTreeBuilder.build] gives it.
 * @throws IllegalStateException if [block] builds the definition itself, or if a part writes outside its own scope.
 */
public fun commandTree(
    acknowledgement: Acknowledgement = Acknowledgement.Automatic(),
    block: CommandTreeBuilder.() -> Unit,
): Result<CommandTree> = CommandTreeBuilder(acknowledgement).apply(block).build()
