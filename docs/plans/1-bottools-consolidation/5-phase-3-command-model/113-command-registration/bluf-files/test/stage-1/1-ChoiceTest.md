# ChoiceTest.kt (stage 1)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6. File-by-file changes](../../../plan.md#6-file-by-file-changes)
<!-- /bluf:back -->

## What

Component tests of `Choice`: its name, its equality, its hash and its text. Four cases, one of them new.

## Why

The trimmed name is what every reader relies on, and the value must not be trimmed with it.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/ChoiceTest.kt`
<!-- /bluf:files -->
- **Integration:** run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only.

## How

<!-- bluf:links -->
- Diff of stage 1: [`378cc05`](https://github.com/SpartanLaboratories/KotlinBottools/commit/378cc055965ee8b4b3b0682450d2bb922d346f93#diff-f24acdd995a8d3c6d6b709a7a6b8487d3f594f233818e714560f7f3be5eafc13), feat(core): leave out the spaces around descriptions and choice names
<!-- /bluf:links -->

- `the spaces around a name are left out, and a value stays as it is` uses tabs, a line break and a no-break space, so it holds more than plain spaces.
- It also holds that a choice with a padded name equals one without.
