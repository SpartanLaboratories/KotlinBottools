# Denial.kt (stage 2)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6.5 `command/check/Denial.kt`](../../../plan.md#65-commandcheckdenialkt)
<!-- /bluf:back -->

## What

Why someone may not do something: an open failure with one English text for the person refused, and four kinds of it.

## Why

A refusal has to be shown to a person and told apart by code. The text serves the first, and the type and properties of the kind the second.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/check/Denial.kt`
<!-- /bluf:files -->
- **Integration:** `AccessDecision` returns the four kinds. A plugin can extend the class, or use it as it is. The checks of [#115](https://github.com/SpartanLaboratories/KotlinBottools/issues/115) will add kinds.
- **Impact:** public, in the new package `command.check`. The class is a Supported Extension, and its four kinds are Stable Core.

## How

<!-- bluf:links -->
- New file: [`Denial.kt` at `58dc692`](https://github.com/SpartanLaboratories/KotlinBottools/blob/58dc692a3e2a5336a10d8e92f0c9f29f437fe709/bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/check/Denial.kt)
<!-- /bluf:links -->

- The kinds are `LevelNotMet`, `GrantUnknown`, `GuildOnly` and `OwnValueOnly`. The first two carry the level needed, without its lock.
- The reason is also the exception's message, and it must not be blank.
- A text names a permission as Discord's client shows it, which is what JDA's `getName()` gives.
- The two kinds with a level refuse Everyone, because everyone meets it. The function that looks up the permission's name does the check, since it runs before the constructor's body.
