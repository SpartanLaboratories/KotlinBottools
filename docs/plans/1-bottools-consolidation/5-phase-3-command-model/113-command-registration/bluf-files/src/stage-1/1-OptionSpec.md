# OptionSpec.kt (stage 1)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6.1 `command/option/Choice.kt`, `OptionSpec.kt` and `OptionKey.kt`](../../../plan.md#61-commandoptionchoicekt-optionspeckt-and-optionkeykt)
<!-- /bluf:back -->

## What

What an option was declared with. It is a plain class now, keeps the description without the whitespace around it, and has a `copy` of its own.

## Why

A handler reads its option by the very key it declared. A later step cannot put a trimmed copy in the place of that key, so the record trims when it is made.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionSpec.kt`
<!-- /bluf:files -->
- **Integration:** every option factory makes one. `OptionKey` and the rules read it.
- **Impact:** internal. Nothing compares two of them, so the equality of a data class is not missed.

## How

<!-- bluf:links -->
- Diff of stage 1: [`378cc05`](https://github.com/SpartanLaboratories/KotlinBottools/commit/378cc055965ee8b4b3b0682450d2bb922d346f93#diff-24adc3e6428e0ead43dc05eebd1af79273c708698ecd814a161353895930fbc6), feat(core): leave out the spaces around descriptions and choice names
- Later diff: [`f89b3b3`](https://github.com/SpartanLaboratories/KotlinBottools/commit/f89b3b37e83dfc9eb81fab0ed0d2a61ad18013a9#diff-24adc3e6428e0ead43dc05eebd1af79273c708698ecd814a161353895930fbc6), docs(core): state the limits and the registration's settings in full
<!-- /bluf:links -->

- A data class shows its parameters as its properties, and this property is not its parameter. Hence the plain class.
- `copy` takes another fallback, the one use the module has for it. It returns a new record, and the old one stays as it is.
