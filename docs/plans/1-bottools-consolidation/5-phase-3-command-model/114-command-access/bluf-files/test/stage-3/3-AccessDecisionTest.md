# AccessDecisionTest.kt (stage 3)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [`AccessDecisionTest` (12 cases, s3)](../../../plan.md#accessdecisiontest-12-cases-s3)
<!-- /bluf:back -->

## What

Component tests of the decision with different grants: what each can change, and what each is asked. 14 cases.

## Why

The grants are the part that others write. The tests show that no answer shuts an administrator out, opens a locked command or opens anything in a direct message.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/check/AccessDecisionTest.kt`
<!-- /bluf:files -->
- **Integration:** run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only.

## How

<!-- bluf:links -->
- New file: [`AccessDecisionTest.kt` at `58dc692`](https://github.com/SpartanLaboratories/KotlinBottools/blob/58dc692a3e2a5336a10d8e92f0c9f29f437fe709/bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/check/AccessDecisionTest.kt)
- Later diff: [`f0d66d1`](https://github.com/SpartanLaboratories/KotlinBottools/commit/f0d66d1570f8b28d798b971f52f1db01788d382f#diff-60cf497299c68f5fcd5273ea09a69a711aa221a1b7587317e7691be62121f7fa), docs(core): say what an access decision does with an error
- Later diff: [`5b77c21`](https://github.com/SpartanLaboratories/KotlinBottools/commit/5b77c217f25f3cb4c599d96e225bac6577b707af#diff-60cf497299c68f5fcd5273ea09a69a711aa221a1b7587317e7691be62121f7fa), docs(core): show what comes of asking the grants
<!-- /bluf:links -->

- Grants that refuse all, grant all and fail are each compared with the default over 30 combinations. They can differ from it in five.
- Other cases hold a thrown exception, a time limit that runs out, the caller's own cancellation, and an `Error`, thrown or returned.
- The requests are recorded and compared whole, so asking too often fails as well.
- The two cases on an `Error` are beyond the twelve that the plan lists.
