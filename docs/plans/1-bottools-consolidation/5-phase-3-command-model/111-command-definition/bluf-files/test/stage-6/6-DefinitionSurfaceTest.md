# DefinitionSurfaceTest.kt (stage 6)

## What

A component test of the definition types' surface: the opt-in gates, the builder marker, and which types offer `acknowledgement`.

## Why

Each of these can be lost in an edit with no compile error and no change in the ABI dump. A dropped marker would let nested blocks call each other's functions again.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionSurfaceTest.kt`
- **Integration:** reads class files with `classFileText` and lists methods by Java reflection. Run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

```kotlin
package com.spartanlabs.testing.component.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.context.CommandContext
import com.spartanlabs.bottools.command.definition.CommandPart
import com.spartanlabs.bottools.command.definition.CommandScope
import com.spartanlabs.bottools.command.definition.CommandTreeBuilder
import com.spartanlabs.bottools.command.definition.ContributionScope
import com.spartanlabs.bottools.command.definition.GroupScope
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
```

- The six scope and settings interfaces carry the gate; `CommandPart` does not.
- `CommandScope`, `NodeSettings`, `CommandTreeBuilder` and `CommandContext` carry `@BotToolsDsl`; `CommandPart` does not.
- `acknowledgement` is a method of `LeafSettings` and `LeafScope`, and of neither `NodeSettings` nor `GroupScope`.
