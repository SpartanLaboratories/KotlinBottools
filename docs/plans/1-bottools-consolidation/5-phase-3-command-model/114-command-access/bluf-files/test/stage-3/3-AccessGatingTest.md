# AccessGatingTest.kt (stage 3)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6.17 `gating/bottools/command/check/AccessGatingTest.kt`](../../../plan.md#617-gatingbottoolscommandcheckaccessgatingtestkt)
<!-- /bluf:back -->

## What

Gating tests, the smoke cases of the decision: a manager's command, a grant, and a person's value. Three cases.

## Why

They show quickly, before the larger sets run, that the decision works.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/check/AccessGatingTest.kt`
<!-- /bluf:files -->
- **Integration:** run by `:bottools-core:gatingTest` and by `check`.
- **Impact:** test code only.

## How

<!-- bluf:links -->
- New file: [`AccessGatingTest.kt` at `58dc692`](https://github.com/SpartanLaboratories/KotlinBottools/blob/58dc692a3e2a5336a10d8e92f0c9f29f437fe709/bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/check/AccessGatingTest.kt)
<!-- /bluf:links -->

- The second case gives a member a grant, and holds that it does not open a locked command.
