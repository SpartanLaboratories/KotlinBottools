# OptionBindingTest.kt (stage 1)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6. File-by-file changes](../../../plan.md#6-file-by-file-changes)
<!-- /bluf:back -->

## What

Component tests of how a given value is bound to an option. Eleven cases, one of them new.

## Why

It holds what trimming the name of a choice is for: a person who types the name finds the choice.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/OptionBindingTest.kt`
<!-- /bluf:files -->
- **Integration:** run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only.

## How

<!-- bluf:links -->
- Diff of stage 1: [`378cc05`](https://github.com/SpartanLaboratories/KotlinBottools/commit/378cc055965ee8b4b3b0682450d2bb922d346f93#diff-d998e43f89bbb1fdcff3255432ed2c575081d435758344f37db70eabab220ca6), feat(core): leave out the spaces around descriptions and choice names
<!-- /bluf:links -->

- `a typed name finds its choice, whatever spaces stand around either` types `Red`, `red` and ` RED ` for a choice declared as ` Red `.
- A word that fits no choice gives `NotAChoice`, whose list has the names without the whitespace.
