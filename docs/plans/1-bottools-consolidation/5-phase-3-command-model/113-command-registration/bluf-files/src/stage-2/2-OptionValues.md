# OptionValues.kt (stage 2)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6.6 The landed files of the freeze](../../../plan.md#66-the-landed-files-of-the-freeze)
<!-- /bluf:back -->

## What

Which values an option takes and how they are read. The numbers that Discord takes are open to the rest of the module now.

## Why

The rules on a range have to use the same limits as an option that states no range.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionValues.kt`
<!-- /bluf:files -->
- **Integration:** `DiscordOptionRules.kt` reads `DISCORD_NUMBERS` and `DISCORD_WHOLE_NUMBERS`.
- **Impact:** two constants go from private to internal, with KDoc. How a value is read does not change.

## How

<!-- bluf:links -->
- Diff of stage 2: [`9018eae`](https://github.com/SpartanLaboratories/KotlinBottools/commit/9018eae708b0cbaa760ff470ec437f2b7b7bc9a9#diff-d23128ed497f11832289bf42db54505e4c92dcb5cbcb13bd296347323f695f4f), feat(core): refuse a definition that Discord would refuse
<!-- /bluf:links -->

- The lengths that Discord takes stay private, because no rule needs them.
- The region that holds the three is called "What Discord takes".
