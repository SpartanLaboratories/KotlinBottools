# DenialTest.kt (stage 2)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [`DenialTest` (7 cases, s2)](../../../plan.md#denialtest-7-cases-s2)
<!-- /bluf:back -->

## What

Component tests of `Denial`: what a refusal carries, and what it refuses to be made of. Seven cases.

## Why

Plugins extend the class and applications branch on its kinds, so both uses have to hold.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/check/DenialTest.kt`
<!-- /bluf:files -->
- **Integration:** run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only.

## How

<!-- bluf:links -->
- New file: [`DenialTest.kt` at `58dc692`](https://github.com/SpartanLaboratories/KotlinBottools/blob/58dc692a3e2a5336a10d8e92f0c9f29f437fe709/bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/check/DenialTest.kt)
<!-- /bluf:links -->

- One case adds a kind of its own, as a plugin would.
- One reads the class file, to see that it is marked as a Supported Extension.
