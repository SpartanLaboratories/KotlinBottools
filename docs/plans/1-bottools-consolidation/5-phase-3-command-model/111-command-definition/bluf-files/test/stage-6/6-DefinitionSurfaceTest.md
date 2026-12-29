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

<!-- code -->

- The six scope and settings interfaces carry the gate; `CommandPart` does not.
- `CommandScope`, `NodeSettings`, `CommandTreeBuilder` and `CommandContext` carry `@BotToolsDsl`; `CommandPart` does not.
- `acknowledgement` is a method of `LeafSettings` and `LeafScope`, and of neither `NodeSettings` nor `GroupScope`.
