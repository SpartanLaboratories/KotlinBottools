# Invokers.kt (stage 3)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6.13 `support/bottools/command/check/Invokers.kt`](../../../plan.md#613-supportbottoolscommandcheckinvokerskt)
<!-- /bluf:back -->

## What

What the tests of the decision share: the invokers, the accesses, a person's values, grants that record what they are asked, and a word for each outcome.

## Why

Four test classes ask the same questions, and they should name the answers in the same way.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/command/check/Invokers.kt`
<!-- /bluf:files -->
- **Integration:** used by `AccessDecisionTest`, `AccessDecisionDeterministicTest`, `PersonalValueDeterministicTest` and `AccessGatingTest`.
- **Impact:** test code only.

## How

<!-- bluf:links -->
- New file: [`Invokers.kt` at `58dc692`](https://github.com/SpartanLaboratories/KotlinBottools/blob/58dc692a3e2a5336a10d8e92f0c9f29f437fe709/bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/command/check/Invokers.kt)
<!-- /bluf:links -->

- `outcome` fails the test for anything but a success or one of the library's four kinds.
- `runOutcomes` asks for each access and each invoker, which gives a table of 30.
