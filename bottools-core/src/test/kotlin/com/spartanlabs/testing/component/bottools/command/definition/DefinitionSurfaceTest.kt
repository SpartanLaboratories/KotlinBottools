package com.spartanlabs.testing.component.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.context.CommandContext
import com.spartanlabs.bottools.command.definition.Command
import com.spartanlabs.bottools.command.definition.CommandPart
import com.spartanlabs.bottools.command.definition.CommandScope
import com.spartanlabs.bottools.command.definition.CommandTreeBuilder
import com.spartanlabs.bottools.command.definition.ContributionScope
import com.spartanlabs.bottools.command.definition.FunctionCommand
import com.spartanlabs.bottools.command.definition.GroupCommand
import com.spartanlabs.bottools.command.definition.GroupScope
import com.spartanlabs.bottools.command.definition.GuildLeafCommand
import com.spartanlabs.bottools.command.definition.LeafCommand
import com.spartanlabs.bottools.command.definition.LeafScope
import com.spartanlabs.bottools.command.definition.LeafSettings
import com.spartanlabs.bottools.command.definition.NodeSettings
import com.spartanlabs.testing.support.bottools.annotation.classFileText
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertFalse
import kotlin.test.assertTrue
//endregion

/**
 * Component tests - the gates, the marker and the settings of the definition's types, read from the class files and by
 * Java reflection.
 */
class DefinitionSurfaceTest {

    @Test
    fun `implementing a scope or a settings type needs the opt-in, and a part needs none`() {
        listOf(
            CommandScope::class.java,
            GroupScope::class.java,
            ContributionScope::class.java,
            LeafScope::class.java,
            NodeSettings::class.java,
            LeafSettings::class.java,
        ).forEach { type ->
            val text = classFileText(type)

            assertTrue(GATE in text, type.simpleName)
            assertTrue(OPT_IN in text, type.simpleName)
        }

        val part = classFileText(CommandPart::class.java)
        assertFalse(GATE in part)
        assertFalse(OPT_IN in part)
    }

    @Test
    fun `the scopes, the settings, the builder and the context carry the marker, and a part does not`() {
        listOf(
            CommandScope::class.java,
            NodeSettings::class.java,
            CommandTreeBuilder::class.java,
            CommandContext::class.java,
        ).forEach { type -> assertTrue(DSL in classFileText(type), type.simpleName) }

        assertFalse(DSL in classFileText(CommandPart::class.java))
    }

    @Test
    fun `a command class needs no opt-in to extend and carries no marker`() {
        listOf(
            Command::class.java,
            GroupCommand::class.java,
            LeafCommand::class.java,
            GuildLeafCommand::class.java,
            FunctionCommand::class.java,
        ).forEach { type ->
            val text = classFileText(type)

            listOf(GATE, OPT_IN, DSL).forEach { assertFalse(it in text, "${type.simpleName}: $it") }
        }
    }

    @Test
    fun `a leaf can state an acknowledgement and a group cannot`() {
        listOf(LeafSettings::class.java, LeafScope::class.java)
            .forEach { assertTrue(it.statesAcknowledgement(), it.simpleName) }
        listOf(NodeSettings::class.java, GroupScope::class.java)
            .forEach { assertFalse(it.statesAcknowledgement(), it.simpleName) }
    }

    private fun Class<*>.statesAcknowledgement(): Boolean = methods.any { it.name == "acknowledgement" }

    private companion object {
        // All three are names as a JVM class file writes them, with slashes between the packages.
        const val GATE = "kotlin/SubclassOptInRequired"
        const val OPT_IN = "com/spartanlabs/bottools/annotation/ExperimentalForInheritanceBotToolsApi"
        const val DSL = "com/spartanlabs/bottools/annotation/BotToolsDsl"
    }
}
