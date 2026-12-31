# DefinitionStylesTest.kt (stage 4)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [`DefinitionStylesTest` (s4)](../../../plan.md#definitionstylestest-s4)
<!-- /bluf:back -->

## What

Component tests that write each feature in a block and as a class, and compare both. They compare what each style registers too. Eleven cases, one of them new.

## Why

A command must not reach Discord differently because of the style it is written in.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionStylesTest.kt`
<!-- /bluf:files -->
- **Integration:** run by `:bottools-core:componentTest` and by `check`. It uses `toCommandData` and the helper `sent`.
- **Impact:** test code only. A feature added to the table is compared in both ways with nothing more to write.

## How

<!-- bluf:links -->
- Diff of stage 4: [`6ebbbb5`](https://github.com/SpartanLaboratories/KotlinBottools/commit/6ebbbb56ad3cbb1c403680f66cb3e323e11b6fb9#diff-edbd0d25700c9efbff382b0704c0878488da64e11f9e013e8333eb5f263c57a6), test(core): register both styles of a command alike
- Later diff: [`f89b3b3`](https://github.com/SpartanLaboratories/KotlinBottools/commit/f89b3b37e83dfc9eb81fab0ed0d2a61ad18013a9#diff-edbd0d25700c9efbff382b0704c0878488da64e11f9e013e8333eb5f263c57a6), docs(core): state the limits and the registration's settings in full
<!-- /bluf:links -->

- The helper is called `assertSameInBoth`. It compares the nodes first and then the registration, for all seven features that use it.
- `the comparison sees every part of a registration` is the control: it changes one part at a time and expects a difference.
- Long help, visibility and acknowledgement are not registered, so the control leaves them out.
