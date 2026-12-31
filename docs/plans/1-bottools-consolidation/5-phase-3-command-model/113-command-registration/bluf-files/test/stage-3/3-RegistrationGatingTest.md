# RegistrationGatingTest.kt (stage 3)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6. File-by-file changes](../../../plan.md#6-file-by-file-changes)
<!-- /bluf:back -->

## What

Gating tests, the smoke cases of the registration: a faulty definition is refused with every problem, and a tree becomes slash commands. Two cases.

## Why

They show quickly, before the larger sets run, that both halves of the registration work.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/registration/RegistrationGatingTest.kt`
<!-- /bluf:files -->
- **Integration:** run by `:bottools-core:gatingTest` and by `check`.
- **Impact:** test code only.

## How

<!-- bluf:links -->
- New file: [`RegistrationGatingTest.kt` at `bfa2161`](https://github.com/SpartanLaboratories/KotlinBottools/blob/bfa21610f814c631d406d0cc7016132be003ca29/bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/registration/RegistrationGatingTest.kt)
<!-- /bluf:links -->

- The first case has a faulty name, a blank description and two choices of one name, and expects three violations.
- The second also looks at who sees the command and where. With JDA's defaults in their place, a command for managers would be offered to everyone.
