# AccessRequestTest.kt (stage 1)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [`AccessRequestTest` (4 cases, s1)](../../../plan.md#accessrequesttest-4-cases-s1)
<!-- /bluf:back -->

## What

Component tests of `AccessRequest`: what it holds, its equality, its copies and its text. Four cases.

## Why

An application compares requests in its own tests, so equality has to count every value.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/access/AccessRequestTest.kt`
<!-- /bluf:files -->
- **Integration:** run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only.

## How

<!-- bluf:links -->
- New file: [`AccessRequestTest.kt` at `58dc692`](https://github.com/SpartanLaboratories/KotlinBottools/blob/58dc692a3e2a5336a10d8e92f0c9f29f437fe709/bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/access/AccessRequestTest.kt)
<!-- /bluf:links -->

- The case on equality changes each of the seven values in turn.
- The case on copies changes the sets it gave, and then tries to add through the properties.
