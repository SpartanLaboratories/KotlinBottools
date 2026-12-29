# CommandContextGateTest.kt (stage 2)

## What

A component test that the two context interfaces still require the opt-in to be implemented.

## Why

If someone removes `@SubclassOptInRequired`, nothing fails to compile and the ABI dump does not change. Consumers could then implement the interfaces unknowingly, and the next added member would break them.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/context/CommandContextGateTest.kt`
- **Integration:** reads the class files with the existing `classFileText` helper, as `StoragePortsGateTest` does. Run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

```kotlin
package com.spartanlabs.testing.component.bottools.command.context

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.context.CommandContext
import com.spartanlabs.bottools.command.context.GuildCommandContext
import com.spartanlabs.testing.support.bottools.annotation.classFileText
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertTrue
//endregion

/**
 * Component tests - the gate on implementing a context, read from the class files, because neither the compiler nor the
 * API dump notices when the annotation goes.
 */
class CommandContextGateTest {

    @Test
    fun `implementing a context needs the opt-in of the inheritance marker`() {
        listOf(CommandContext::class.java, GuildCommandContext::class.java).forEach { context ->
            val text = classFileText(context)

            assertTrue(GATE in text, context.simpleName)
            assertTrue(MARKER in text, context.simpleName)
        }
    }

    private companion object {
        // Both are names as a JVM class file writes them, with slashes between the packages.
        const val GATE = "kotlin/SubclassOptInRequired"
        const val MARKER = "com/spartanlabs/bottools/annotation/ExperimentalForInheritanceBotToolsApi"
    }
}
```

- One case reads the class files of `CommandContext` and `GuildCommandContext`.
- Each must name `kotlin/SubclassOptInRequired` and the marker `ExperimentalForInheritanceBotToolsApi`.
- The class bytes are read as text because the annotation is not visible by reflection.
