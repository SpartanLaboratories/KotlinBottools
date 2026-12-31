# DiscordRules.kt (stage 2)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6.4 `command/definition/DiscordRules.kt`](../../../plan.md#64-commanddefinitiondiscordruleskt)
<!-- /bluf:back -->

## What

The list of everything Discord asks of a registration, and the five rules on commands and groups.

## Why

A tree that keeps these rules and those of the model can be registered as it is.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/DiscordRules.kt`
<!-- /bluf:files -->
- **Integration:** `freeze` applies `DISCORD_RULES` after `MODEL_RULES`. The rules on options come from `DiscordOptionRules.kt`.
- **Impact:** internal. A definition that built before can be refused now.

## How

<!-- bluf:links -->
- New file: [`DiscordRules.kt` at `bfa2161`](https://github.com/SpartanLaboratories/KotlinBottools/blob/bfa21610f814c631d406d0cc7016132be003ca29/bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/DiscordRules.kt)
- Later diff: [`f89b3b3`](https://github.com/SpartanLaboratories/KotlinBottools/commit/f89b3b37e83dfc9eb81fab0ed0d2a61ad18013a9#diff-d89dc34bac64298bf6fe9672d5fe74c1582da2480cbc1ddf3a056cab6aad0351), docs(core): state the limits and the registration's settings in full
<!-- /bluf:links -->

- The five hold the name, the description, at most 100 commands and groups at the top, at most 25 in a group, and at most 8000 characters in a whole command.
- JDA has no constant for the 8000 characters and does not check them, so the number stands here.
- The size counts names, descriptions and the values of choices, down through every group. A choice counts the text Discord is given for it, and a number its own text.
- The rules stand beside the model's, in `command.definition`, because the freeze applies both. In `command.registration` the two packages would depend on each other.
