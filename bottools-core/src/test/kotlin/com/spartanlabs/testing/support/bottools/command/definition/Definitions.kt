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

/** The tree of the one contribution [block] makes for [APP]. */
internal fun treeOf(block: ContributionScope.() -> Unit): CommandTree =
    commandTree { contribute(APP, block) }.getOrThrow()

/** The violations of the one contribution [block] makes for [APP]. */
internal fun faultsOf(block: ContributionScope.() -> Unit): List<CommandViolation> =
    commandTree { contribute(APP, block) }.violations()

/** The violations a refused definition lists. */
internal fun Result<CommandTree>.violations(): List<CommandViolation> =
    assertIs<CommandDefinitionFailure>(exceptionOrNull()).violations

/** The leaf at the path of these words. */
internal fun CommandTree.leafAt(command: String, vararg below: String): CommandNode.Leaf =
    assertIs<CommandNode.Leaf>(nodes[CommandPath(command, *below)])

/** Declares a leaf that holds a handler and nothing else. */
internal fun CommandScope.plainLeaf(name: String): Unit = leaf(name, "d") { handler { } }
