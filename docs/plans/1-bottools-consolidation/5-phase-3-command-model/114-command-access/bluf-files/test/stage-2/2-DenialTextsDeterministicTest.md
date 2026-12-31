# DenialTextsDeterministicTest.kt (stage 2)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [`DenialTextsDeterministicTest` (4 cases, s2)](../../../plan.md#denialtextsdeterministictest-4-cases-s2)
<!-- /bluf:back -->

## What

Deterministic tests of the exact text of each refusal. Four cases.

## Why

The person refused reads these texts. JDA gives the names of the permissions in them, so a new version of JDA could change one.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/check/DenialTextsDeterministicTest.kt`
<!-- /bluf:files -->
- **Integration:** run by `:bottools-core:deterministicTest` and by `check`.
- **Impact:** test code only.

## How

<!-- bluf:links -->
- New file: [`DenialTextsDeterministicTest.kt` at `58dc692`](https://github.com/SpartanLaboratories/KotlinBottools/blob/58dc692a3e2a5336a10d8e92f0c9f29f437fe709/bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/check/DenialTextsDeterministicTest.kt)
<!-- /bluf:links -->

- Each text is compared with the reason and with the message.
- A locked level gives the same text as an unlocked one.
