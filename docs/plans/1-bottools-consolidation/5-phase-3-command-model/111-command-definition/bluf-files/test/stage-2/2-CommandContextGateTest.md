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

<!-- code -->

- One case reads the class files of `CommandContext` and `GuildCommandContext`.
- Each must name `kotlin/SubclassOptInRequired` and the marker `ExperimentalForInheritanceBotToolsApi`.
- The class bytes are read as text because the annotation is not visible by reflection.
