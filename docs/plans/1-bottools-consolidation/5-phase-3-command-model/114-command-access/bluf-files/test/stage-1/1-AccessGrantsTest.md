# AccessGrantsTest.kt (stage 1)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [`AccessGrantsTest` (3 cases, s1)](../../../plan.md#accessgrantstest-3-cases-s1)
<!-- /bluf:back -->

## What

Component tests of `AccessGrants`: the default, and an implementation written as a lambda. Three cases.

## Why

A bot without a permission system runs with the default, so it must never say yes.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/access/AccessGrantsTest.kt`
<!-- /bluf:files -->
- **Integration:** run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only.

## How

<!-- bluf:links -->
- New file: [`AccessGrantsTest.kt` at `58dc692`](https://github.com/SpartanLaboratories/KotlinBottools/blob/58dc692a3e2a5336a10d8e92f0c9f29f437fe709/bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/access/AccessGrantsTest.kt)
<!-- /bluf:links -->

- The default is asked about a member with every permission, for a command and for another person's value.
- A lambda's failure has to come back as the same instance.
