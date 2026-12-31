# DiscordTextsDeterministicTest.kt (stage 2)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [`DiscordTextsDeterministicTest` (14 cases, s2)](../../../plan.md#discordtextsdeterministictest-14-cases-s2)
<!-- /bluf:back -->

## What

Deterministic tests of the exact message of everything Discord would refuse, and of the order of the messages. 14 cases.

## Why

The messages are all that the author of a definition has to find the mistake with.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/definition/DiscordTextsDeterministicTest.kt`
<!-- /bluf:files -->
- **Integration:** run by `:bottools-core:deterministicTest` and by `check`.
- **Impact:** test code only.

## How

<!-- bluf:links -->
- New file: [`DiscordTextsDeterministicTest.kt` at `bfa2161`](https://github.com/SpartanLaboratories/KotlinBottools/blob/bfa21610f814c631d406d0cc7016132be003ca29/bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/definition/DiscordTextsDeterministicTest.kt)
- Later diff: [`f89b3b3`](https://github.com/SpartanLaboratories/KotlinBottools/commit/f89b3b37e83dfc9eb81fab0ed0d2a61ad18013a9#diff-464d1b79527cfa2144f6e9caa97c57660a477dfe1d731a3df0f68865e57bea19), docs(core): state the limits and the registration's settings in full
<!-- /bluf:links -->

- Each case compares the whole list of messages, so one too many fails as well as a wrong one.
- The first case has a fault of the model and two of Discord's in one command, and holds that the model's comes first.
- The case on choices holds that a message gives the number of the choice and never its value.
