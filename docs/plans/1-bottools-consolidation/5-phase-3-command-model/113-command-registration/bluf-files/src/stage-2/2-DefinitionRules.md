# DefinitionRules.kt (stage 2)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6.6 The landed files of the freeze](../../../plan.md#66-the-landed-files-of-the-freeze)
<!-- /bluf:back -->

## What

The rules of the command model, and the pass that applies a list of rules to a definition. The KDoc says how they stand to Discord's rules.

## Why

Two lists of rules go through one pass, and the order of the reports depends on which comes first.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/DefinitionRules.kt`
<!-- /bluf:files -->
- **Integration:** `freeze` gives `violationsOf` the rules of this file followed by `DISCORD_RULES`.
- **Impact:** documentation only. No rule of the model changes.

## How

<!-- bluf:links -->
- Diff of stage 2: [`9018eae`](https://github.com/SpartanLaboratories/KotlinBottools/commit/9018eae708b0cbaa760ff470ec437f2b7b7bc9a9#diff-5b63a656f18b577545eee39c7519beb1d1ad3f33e7330a5d3ef6345df214a8fe), feat(core): refuse a definition that Discord would refuse
<!-- /bluf:links -->

- At one place of a definition, the faults of the model stand before those of Discord.
- `Fault.message` makes the same promise as `CommandViolation.message`: no default and no value of a choice.
