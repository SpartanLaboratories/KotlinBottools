# RegistrationJsonDeterministicTest.kt (stage 3)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [`RegistrationJsonDeterministicTest` (3 cases, s3)](../../../plan.md#registrationjsondeterministictest-3-cases-s3)
<!-- /bluf:back -->

## What

Deterministic tests that compare what Discord is sent for a tree with JSON files written by hand. Three cases, one for each file.

## Why

The files come from Discord's documentation and not from the code, so they can show that the code is wrong.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/registration/RegistrationJsonDeterministicTest.kt`
<!-- /bluf:files -->
- **Integration:** run by `:bottools-core:deterministicTest` and by `check`. It reads `options.json`, `groups.json` and `access.json` from the test resources.
- **Impact:** test code only.

## How

<!-- bluf:links -->
- New file: [`RegistrationJsonDeterministicTest.kt` at `bfa2161`](https://github.com/SpartanLaboratories/KotlinBottools/blob/bfa21610f814c631d406d0cc7016132be003ca29/bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/registration/RegistrationJsonDeterministicTest.kt)
<!-- /bluf:links -->

- Both sides pass through JDA. The order of keys and of commands does not count, and that of options, choices and the commands in a group does.
- JDA fills in keys that a file leaves out. So each command has to state its contexts, its installation types and its default permission.
- JDA drops keys it does not know. So each key of a file has to be one that JDA writes at that place.
- A file with two commands of one type and name fails, because the comparison would hold only one of them.
