package com.spartanlabs.testing.support.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.definition.CommandDefinitionFailure
import com.spartanlabs.bottools.command.definition.CommandNode
import com.spartanlabs.bottools.command.definition.CommandScope
import com.spartanlabs.bottools.command.definition.CommandTree
import com.spartanlabs.bottools.command.definition.CommandViolation
import com.spartanlabs.bottools.command.definition.ContributionScope
import com.spartanlabs.bottools.command.definition.commandTree
import com.spartanlabs.bottools.command.option.OptionKey
import com.spartanlabs.bottools.id.PluginId
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertIs
//endregion

/** The plugin that stands for the application in the tests. */
internal val APP: PluginId = PluginId("mybot")

/** A second plugin. */
internal val MUSIC: PluginId = PluginId("music")

/**
 * The tree of one contribution for [APP]. The test fails if the definition is refused.
 *
 * @param block declares the commands.
 * @return the tree.
 */
internal fun treeOf(block: ContributionScope.() -> Unit): CommandTree =
    commandTree { contribute(APP, block) }.getOrThrow()

/**
 * The violations of one contribution for [APP]. The test fails if the definition is taken.
 *
 * @param block declares the commands.
 * @return the violations, in the order they are reported.
 */
internal fun faultsOf(block: ContributionScope.() -> Unit): List<CommandViolation> =
    commandTree { contribute(APP, block) }.violations()

/**
 * The violations a refused definition lists. The test fails if the definition was taken.
 *
 * @receiver what building the definition gave.
 * @return the violations, in the order they are reported.
 */
internal fun Result<CommandTree>.violations(): List<CommandViolation> =
    assertIs<CommandDefinitionFailure>(exceptionOrNull()).violations

/**
 * The leaf at the path of these words. The test fails if no leaf stands there.
 *
 * @receiver the tree to look in.
 * @param command the name at the top.
 * @param below the names below it, from the top down. None for a leaf at the top.
 * @return the leaf.
 */
internal fun CommandTree.leafAt(command: String, vararg below: String): CommandNode.Leaf =
    assertIs<CommandNode.Leaf>(nodes[CommandPath(command, *below)])

/**
 * Declares a leaf that holds a handler and nothing else.
 *
 * @receiver the scope the leaf is declared in.
 * @param name the leaf's name.
 */
internal fun CommandScope.plainLeaf(name: String): Unit = leaf(name, "d") { handler { } }

/**
 * Declares a leaf named `leaf` that holds these options and a handler.
 *
 * @receiver the scope the leaf is declared in.
 * @param options the leaf's options, in order.
 */
internal fun CommandScope.leafWith(vararg options: OptionKey<*>): Unit = leaf("leaf", "d") {
    options.forEach { add(it) }
    handler { }
}

/**
 * The violations of a leaf that [leafWith] declares. The test fails if the definition is taken.
 *
 * @param options the leaf's options, in order.
 * @return the violations, in the order they are reported.
 */
internal fun faultsWith(vararg options: OptionKey<*>): List<CommandViolation> = faultsOf { leafWith(*options) }
