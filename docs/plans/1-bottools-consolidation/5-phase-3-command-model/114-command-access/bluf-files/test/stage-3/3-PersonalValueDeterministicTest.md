# PersonalValueDeterministicTest.kt (stage 3)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [`PersonalValueDeterministicTest` (5 cases, s3)](../../../plan.md#personalvaluedeterministictest-5-cases-s3)
<!-- /bluf:back -->

## What

Deterministic tests of who may read and change a person's value with the default grants. Five cases.

## Why

The answer depends on whose value it is, where it holds, whether it is hidden and who asks. The cases go through them.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/check/PersonalValueDeterministicTest.kt`
<!-- /bluf:files -->
- **Integration:** run by `:bottools-core:deterministicTest` and by `check`.
- **Impact:** test code only.

## How

<!-- bluf:links -->
- New file: [`PersonalValueDeterministicTest.kt` at `58dc692`](https://github.com/SpartanLaboratories/KotlinBottools/blob/58dc692a3e2a5336a10d8e92f0c9f29f437fe709/bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/check/PersonalValueDeterministicTest.kt)
<!-- /bluf:links -->

- Each check runs for all six accesses, because the command's own access does not change these answers.
- A change is asked for a shown and for a hidden value, and both have to give the same.
