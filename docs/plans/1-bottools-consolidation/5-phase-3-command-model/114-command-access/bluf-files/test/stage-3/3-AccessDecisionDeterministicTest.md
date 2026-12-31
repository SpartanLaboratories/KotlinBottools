# AccessDecisionDeterministicTest.kt (stage 3)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [`AccessDecisionDeterministicTest` (1 case, s3)](../../../plan.md#accessdecisiondeterministictest-1-case-s3)
<!-- /bluf:back -->

## What

A deterministic test of who may run a command with the default grants: a table of six accesses and five invokers. One case.

## Why

The table is written by hand, so it can be read against the design and shows any change of the order.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/check/AccessDecisionDeterministicTest.kt`
<!-- /bluf:files -->
- **Integration:** run by `:bottools-core:deterministicTest` and by `check`.
- **Impact:** test code only.

## How

<!-- bluf:links -->
- New file: [`AccessDecisionDeterministicTest.kt` at `58dc692`](https://github.com/SpartanLaboratories/KotlinBottools/blob/58dc692a3e2a5336a10d8e92f0c9f29f437fe709/bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/check/AccessDecisionDeterministicTest.kt)
<!-- /bluf:links -->

- The six accesses are the three levels, each locked and not.
- All 30 outcomes are compared at once.
