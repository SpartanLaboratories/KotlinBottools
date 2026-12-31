# CommandProjectionTest.kt (stage 3)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [`CommandProjectionTest` (7 cases, s3)](../../../plan.md#commandprojectiontest-7-cases-s3)
<!-- /bluf:back -->

## What

Component tests of who sees a registered command and where it can be used. Seven cases.

## Why

Discord states both for the command at the top alone. What they are follows from every command below it, also a group further down.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/registration/CommandProjectionTest.kt`
<!-- /bluf:files -->
- **Integration:** run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only.

## How

<!-- bluf:links -->
- New file: [`CommandProjectionTest.kt` at `bfa2161`](https://github.com/SpartanLaboratories/KotlinBottools/blob/bfa21610f814c631d406d0cc7016132be003ca29/bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/registration/CommandProjectionTest.kt)
<!-- /bluf:links -->

- The cases on permissions go through all three levels, and hold that a lock changes nothing.
- The cases on contexts differ in one command that is open to everyone. With it, the whole command is offered in direct messages too.
- The last case holds the order of the tree, and that each call gives data of its own.
