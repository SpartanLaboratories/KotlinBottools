# Definitions.kt (stage 2)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6. File-by-file changes](../../../plan.md#6-file-by-file-changes)
<!-- /bluf:back -->

## What

Shared helpers for tests of command definitions. Two are new: `leafWith` declares a command with given options, and `faultsWith` gives its violations.

## Why

Three test classes ask the same question of a list of options, and they should ask it in the same way.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/command/definition/Definitions.kt`
<!-- /bluf:files -->
- **Integration:** used by `DefinitionRulesTest`, `DiscordOptionRulesTest` and `DiscordTextsDeterministicTest`.
- **Impact:** test code only.

## How

<!-- bluf:links -->
- Diff of stage 2: [`9018eae`](https://github.com/SpartanLaboratories/KotlinBottools/commit/9018eae708b0cbaa760ff470ec437f2b7b7bc9a9#diff-59660f76c56783510ca47d3afcc1c4c40cdc766d3dda1439285bfb710e946c05), feat(core): refuse a definition that Discord would refuse
<!-- /bluf:links -->

- `faultsWith` fails the test when the definition is taken, so a test cannot pass on an empty list by mistake.
- The command is always named `leaf` and has a handler, so its options alone can be at fault.
