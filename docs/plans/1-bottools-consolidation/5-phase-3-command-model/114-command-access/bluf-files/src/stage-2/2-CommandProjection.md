# CommandProjection.kt (stage 2)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6.4 `command/registration/CommandProjection.kt`](../../../plan.md#64-commandregistrationcommandprojectionkt)
<!-- /bluf:back -->

## What

Turns a command tree into JDA's `CommandData`. The default permission of a command now comes from the level itself.

## Why

It had a mapping from levels to permissions of its own. The decision needs the same one, and two could drift apart.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/registration/CommandProjection.kt`
<!-- /bluf:files -->
- **Integration:** reads `AccessLevel.permission`, for the least strict command under each name at the top.
- **Impact:** what is registered stays the same. The tests of the registration pass as they were.

## How

<!-- bluf:links -->
- Diff of stage 2: [`550e227`](https://github.com/SpartanLaboratories/KotlinBottools/commit/550e227dde3583c9b50ca8cc06ea55eeaa9b273c#diff-fc5160466524724e98f823c8bbed601fd97cd2d376fbde30924b583db1ea90de), feat(core): say in a refusal what was missing
<!-- /bluf:links -->

- A level without a permission leaves the command open to everyone.
