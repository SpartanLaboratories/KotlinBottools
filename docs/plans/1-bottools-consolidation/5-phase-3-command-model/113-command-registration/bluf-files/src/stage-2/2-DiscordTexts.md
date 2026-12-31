# DiscordTexts.kt (stage 2)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6.3 `command/definition/DiscordTexts.kt`](../../../plan.md#63-commanddefinitiondiscordtextskt)
<!-- /bluf:back -->

## What

What a name, a description and a length have to be for Discord, each as a function that returns the problem in words.

## Why

Commands, groups and options are held to the same limits. One function for each kind of text keeps their messages alike.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/DiscordTexts.kt`
<!-- /bluf:files -->
- **Integration:** `DiscordRules.kt` and `DiscordOptionRules.kt` call the functions. The subject they pass starts each message.
- **Impact:** internal. Nothing here throws or changes anything.

## How

<!-- bluf:links -->
- New file: [`DiscordTexts.kt` at `bfa2161`](https://github.com/SpartanLaboratories/KotlinBottools/blob/bfa21610f814c631d406d0cc7016132be003ca29/bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/DiscordTexts.kt)
- Later diff: [`f89b3b3`](https://github.com/SpartanLaboratories/KotlinBottools/commit/f89b3b37e83dfc9eb81fab0ed0d2a61ad18013a9#diff-872a13ae370d10eb44fe21f416d3e6f9c4b4b17f83ce0a452d393c757655eec9), docs(core): state the limits and the registration's settings in full
<!-- /bluf:links -->

- A name has to match two patterns: the one in Discord's documentation and JDA's own check. Each takes characters that the other refuses.
- Both patterns match an empty name, so it is reported for its length alone.
- A name has to equal its own lower case, in no particular language. A letter without a lower case passes.
- Lengths are counted in code points, as JDA counts them. An emoji of one code point is one character.
