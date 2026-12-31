# Registrations.kt (stage 3)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6. File-by-file changes](../../../plan.md#6-file-by-file-changes)
<!-- /bluf:back -->

## What

A shared helper, `sent`: the JSON that Discord is sent for each command, by the command's type and name.

## Why

Two tests compare registrations, and they have to compare them in the same way.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/command/registration/Registrations.kt`
<!-- /bluf:files -->
- **Integration:** used by `RegistrationJsonDeterministicTest` and `DefinitionStylesTest`.
- **Impact:** test code only.

## How

<!-- bluf:links -->
- New file: [`Registrations.kt` at `bfa2161`](https://github.com/SpartanLaboratories/KotlinBottools/blob/bfa21610f814c631d406d0cc7016132be003ca29/bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/command/registration/Registrations.kt)
<!-- /bluf:links -->

- JDA's pretty form writes the keys of an object in one sorted order, so two texts are equal when the commands are.
- The type is part of the key, because Discord lets a slash command and an entry of a menu have one name.
