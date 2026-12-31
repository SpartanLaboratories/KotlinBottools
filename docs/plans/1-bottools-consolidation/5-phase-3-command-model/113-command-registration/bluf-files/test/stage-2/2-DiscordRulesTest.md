# DiscordRulesTest.kt (stage 2)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [`DiscordRulesTest` (8 cases, s2)](../../../plan.md#discordrulestest-8-cases-s2)
<!-- /bluf:back -->

## What

Component tests of Discord's rules on commands and groups: names, descriptions, counts and the size of a whole command. Nine cases.

## Why

Each limit is held on both sides, and at every level where it applies.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DiscordRulesTest.kt`
<!-- /bluf:files -->
- **Integration:** run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only.

## How

<!-- bluf:links -->
- New file: [`DiscordRulesTest.kt` at `bfa2161`](https://github.com/SpartanLaboratories/KotlinBottools/blob/bfa21610f814c631d406d0cc7016132be003ca29/bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DiscordRulesTest.kt)
- Later diff: [`f89b3b3`](https://github.com/SpartanLaboratories/KotlinBottools/commit/f89b3b37e83dfc9eb81fab0ed0d2a61ad18013a9#diff-d23d50f68dde26413bd10c0a98db343ff4b95633720ca58fdd2307dd203bd2f2), docs(core): state the limits and the registration's settings in full
<!-- /bluf:links -->

- The names that are taken include Cyrillic, Japanese, Devanagari and Thai, and one of 32 characters outside the Basic Multilingual Plane.
- Two cases hold the 8000 characters, each at 8000 and at 8001. The first has choices of texts and of whole numbers.
- The second has choices that a parser reads, with long names and short values, and one of a number. It fails if the value is counted in the place of the name.
