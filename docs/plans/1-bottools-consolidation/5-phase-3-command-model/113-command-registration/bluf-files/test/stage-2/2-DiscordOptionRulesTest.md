# DiscordOptionRulesTest.kt (stage 2)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [`DiscordOptionRulesTest` (15 cases, s2)](../../../plan.md#discordoptionrulestest-15-cases-s2)
<!-- /bluf:back -->

## What

Component tests of Discord's rules on options and choices. 15 cases.

## Why

Each limit is held at the last value that is taken and at the first that is refused, so a limit moved by one fails.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DiscordOptionRulesTest.kt`
<!-- /bluf:files -->
- **Integration:** run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only.

## How

<!-- bluf:links -->
- New file: [`DiscordOptionRulesTest.kt` at `bfa2161`](https://github.com/SpartanLaboratories/KotlinBottools/blob/bfa21610f814c631d406d0cc7016132be003ca29/bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DiscordOptionRulesTest.kt)
<!-- /bluf:links -->

- The cases count problems. The exact messages are held by `DiscordTextsDeterministicTest`.
- The kinds of channel are read from JDA's own list, so a kind that a later JDA adds joins the case by itself.
- An option that a parser reads has a case of its own: a choice with an empty text as its value is taken, because Discord is given the name.
