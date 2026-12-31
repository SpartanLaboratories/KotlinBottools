# OptionKey.kt (stage 1)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6.1 `command/option/Choice.kt`, `OptionSpec.kt` and `OptionKey.kt`](../../../plan.md#61-commandoptionchoicekt-optionspeckt-and-optionkeykt)
<!-- /bluf:back -->

## What

The typed key of an option. Its KDoc says that `description` has no whitespace around it.

## Why

`description` is public, and what it returns is no longer always the text that was declared.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionKey.kt`
<!-- /bluf:files -->
- **Integration:** `description` reads the `OptionSpec` of the key, which does the trimming.
- **Impact:** documentation only in this file. The value that `description` returns changes through `OptionSpec`.

## How

<!-- bluf:links -->
- Diff of stage 1: [`378cc05`](https://github.com/SpartanLaboratories/KotlinBottools/commit/378cc055965ee8b4b3b0682450d2bb922d346f93#diff-14dacf053aabc29218b0e5c5e43fbd73535704d03fbfaa041698f276e4599ed2), feat(core): leave out the spaces around descriptions and choice names
- Later diff: [`f89b3b3`](https://github.com/SpartanLaboratories/KotlinBottools/commit/f89b3b37e83dfc9eb81fab0ed0d2a61ad18013a9#diff-14dacf053aabc29218b0e5c5e43fbd73535704d03fbfaa041698f276e4599ed2), docs(core): state the limits and the registration's settings in full
<!-- /bluf:links -->

- `optional`, `default` and `orInvoker` each make a new key from a copy of the `OptionSpec`, so the description stays trimmed in each.
- The name of an option is never trimmed. A name with whitespace around it is reported when the tree is built.
