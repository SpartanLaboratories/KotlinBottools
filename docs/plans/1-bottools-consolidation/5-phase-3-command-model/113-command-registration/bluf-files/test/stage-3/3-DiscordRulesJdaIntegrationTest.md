# DiscordRulesJdaIntegrationTest.kt (stage 3)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6. File-by-file changes](../../../plan.md#6-file-by-file-changes)
<!-- /bluf:back -->

## What

Integration tests that give JDA itself whatever the rules take. Two cases.

## Why

JDA throws at what it refuses. If the rules took something that JDA does not, a bot would fail when it registers its commands.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/command/definition/DiscordRulesJdaIntegrationTest.kt`
<!-- /bluf:files -->
- **Integration:** run by `:bottools-core:integrationTest` and by `check`. It uses the JDA on the classpath and no connection.
- **Impact:** test code only. A JDA that refuses more than this one shows here when its version moves.

## How

<!-- bluf:links -->
- New file: [`DiscordRulesJdaIntegrationTest.kt` at `bfa2161`](https://github.com/SpartanLaboratories/KotlinBottools/blob/bfa21610f814c631d406d0cc7016132be003ca29/bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/command/definition/DiscordRulesJdaIntegrationTest.kt)
- Later diff: [`f89b3b3`](https://github.com/SpartanLaboratories/KotlinBottools/commit/f89b3b37e83dfc9eb81fab0ed0d2a61ad18013a9#diff-cb5e42711696134d505be00d63ee49c012133a0dd47b332f694f6d2ce6c2c941), docs(core): state the limits and the registration's settings in full
<!-- /bluf:links -->

- The first case tries every code point as a name. It expects more than 100,000 to be taken, so it cannot pass with hardly any tried.
- The second case is a definition of 100 commands that stands at every limit at once.
- Some of its longest texts are of characters that take two UTF-16 units, which shows that the rules and JDA count alike.
