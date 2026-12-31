# Invoker.kt (stage 3)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6.7 `command/check/Invoker.kt`](../../../plan.md#67-commandcheckinvokerkt)
<!-- /bluf:back -->

## What

Who asks, and from where: a person, the place, and their roles and permissions in the server.

## Why

The decision needs these four facts and no Discord connection, so a test can state them.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/check/Invoker.kt`
<!-- /bluf:files -->
- **Integration:** `AccessDecision` takes one. The adapters of [#121](https://github.com/SpartanLaboratories/KotlinBottools/issues/121) will make it from a real member; today only the tests make one.
- **Impact:** internal, in the package `command.check`.

## How

<!-- bluf:links -->
- New file: [`Invoker.kt` at `58dc692`](https://github.com/SpartanLaboratories/KotlinBottools/blob/58dc692a3e2a5336a10d8e92f0c9f29f437fe709/bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/check/Invoker.kt)
<!-- /bluf:links -->

- The permissions are those in the server, not those in the channel.
- Nothing is checked or copied, so whoever makes one gives sets that do not change afterwards.
