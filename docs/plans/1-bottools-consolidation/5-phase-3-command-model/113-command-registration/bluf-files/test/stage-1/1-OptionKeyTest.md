# OptionKeyTest.kt (stage 1)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6. File-by-file changes](../../../plan.md#6-file-by-file-changes)
<!-- /bluf:back -->

## What

Component tests of the option keys. Eleven cases, one of them new.

## Why

Every presence call makes a new key from a copy of the record. The case holds that no copy brings the whitespace back.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/OptionKeyTest.kt`
<!-- /bluf:files -->
- **Integration:** run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only.

## How

<!-- bluf:links -->
- Diff of stage 1: [`378cc05`](https://github.com/SpartanLaboratories/KotlinBottools/commit/378cc055965ee8b4b3b0682450d2bb922d346f93#diff-267a835b07ab68e4323ed99b1ee5e1db3a76eb0709151343a7c275aaffde353a), feat(core): leave out the spaces around descriptions and choice names
<!-- /bluf:links -->

- `the spaces around a description are left out, and a name stays as it is` checks a key and what `optional`, `default` and `orInvoker` make of it.
- The name in it has a space on each side and keeps both.
