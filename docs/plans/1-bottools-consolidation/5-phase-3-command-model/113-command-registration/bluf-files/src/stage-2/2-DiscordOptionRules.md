# DiscordOptionRules.kt (stage 2)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6.5 `command/definition/DiscordOptionRules.kt`](../../../plan.md#65-commanddefinitiondiscordoptionruleskt)
<!-- /bluf:back -->

## What

Discord's rules on the options of a command: how many, in which order, and the name, the description, the bounds and the choices of each.

## Why

JDA throws at the first fault it meets, and only when a command is registered. These rules find every fault when the bot starts, before anything is sent.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/DiscordOptionRules.kt`
<!-- /bluf:files -->
- **Integration:** `DISCORD_OPTION_RULES` is the end of `DISCORD_RULES`. The names and descriptions are held by the functions of `DiscordTexts.kt`.
- **Impact:** internal. A definition that built before can be refused now. The file is apart from `DiscordRules.kt` because detekt takes at most eleven functions in one file.

## How

<!-- bluf:links -->
- New file: [`DiscordOptionRules.kt` at `bfa2161`](https://github.com/SpartanLaboratories/KotlinBottools/blob/bfa21610f814c631d406d0cc7016132be003ca29/bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/DiscordOptionRules.kt)
- Later diff: [`f89b3b3`](https://github.com/SpartanLaboratories/KotlinBottools/commit/f89b3b37e83dfc9eb81fab0ed0d2a61ad18013a9#diff-6480172d4a8dde2952706b930bdca50610b49c72c575146ac0c3ce41313177e6), docs(core): state the limits and the registration's settings in full
<!-- /bluf:links -->

- Three rules: too many options, a required option after one that is not, and the problems of each option, one option after the other.
- The `when` over the kinds of values is exhaustive. A new kind of option does not compile until it says what bounds it has.
- An empty length or range is reported as such and as nothing else. A range with `NaN` counts as empty.
- The names of choices are compared in any ASCII case, which is how a typed word is matched with them.
- The value of a choice is measured only for a `stringOption`. For an option that a parser reads, Discord is given the name of the choice.
- The limits are JDA's constants, so the rules and JDA cannot differ on them.
