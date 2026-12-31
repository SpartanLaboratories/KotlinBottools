# CommandTreeTest.kt (stage 1)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6. File-by-file changes](../../../plan.md#6-file-by-file-changes)
<!-- /bluf:back -->

## What

Component tests of a built tree: its lists, its path table, its descriptions, its equality and its texts. Five cases, one of them new.

## Why

It shows the trimmed description where a reader of the tree meets it, and not only in the record that holds it.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandTreeTest.kt`
<!-- /bluf:files -->
- **Integration:** run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only.

## How

<!-- bluf:links -->
- Diff of stage 1: [`378cc05`](https://github.com/SpartanLaboratories/KotlinBottools/commit/378cc055965ee8b4b3b0682450d2bb922d346f93#diff-7cb380313b894201f08102602035c4a4a2336644925b0aa069d598453bac7e0e), feat(core): leave out the spaces around descriptions and choice names
<!-- /bluf:links -->

- `the spaces around a description are left out of the tree` has a group, a command in a block and a `FunctionCommand`, so both styles are held.
