# Freeze.kt (stage 2)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6.6 The landed files of the freeze](../../../plan.md#66-the-landed-files-of-the-freeze)
<!-- /bluf:back -->

## What

The step that turns a definition into a tree. It applies the rules of the model and Discord's rules in one pass.

## Why

Whoever starts a bot gets every problem at once, whichever of the two lists it breaks.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Freeze.kt`
<!-- /bluf:files -->
- **Integration:** called by `CommandTreeBuilder.build`. It hands both lists to `violationsOf`.
- **Impact:** a definition that Discord would refuse gives a `CommandDefinitionFailure` now, and no tree.

## How

<!-- bluf:links -->
- Diff of stage 2: [`9018eae`](https://github.com/SpartanLaboratories/KotlinBottools/commit/9018eae708b0cbaa760ff470ec437f2b7b7bc9a9#diff-cd9edb157709f23c38b37a42da8356b2a122b2c7288d6e7b760188dddd55232d), feat(core): refuse a definition that Discord would refuse
<!-- /bluf:links -->

- One expression changes: the list of rules is `MODEL_RULES + DISCORD_RULES`.
- The order of the two lists is the order of the reports at one place of the definition.
