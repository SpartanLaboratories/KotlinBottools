# AccessGrants.kt (stage 1)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6.2 `command/access/AccessGrants.kt`](../../../plan.md#62-commandaccessaccessgrantskt)
<!-- /bluf:back -->

## What

The one question about who may run a command that an application can answer in its own way: has this server granted this to a member who does not meet its level?

## Why

Servers want to open single commands to single roles. This lets them, and leaves the rest of the decision out of reach.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/access/AccessGrants.kt`
<!-- /bluf:files -->
- **Integration:** `AccessDecision` takes one and asks it last, when neither the permissions nor a lock has settled the answer. Nothing in the library installs one yet; the permission system of [#131](https://github.com/SpartanLaboratories/KotlinBottools/issues/131) will implement it.
- **Impact:** public and Experimental, so the ABI dump leaves it out. It can only add to who may run a command.

## How

<!-- bluf:links -->
- New file: [`AccessGrants.kt` at `58dc692`](https://github.com/SpartanLaboratories/KotlinBottools/blob/58dc692a3e2a5336a10d8e92f0c9f29f437fe709/bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/access/AccessGrants.kt)
- Later diff: [`f0d66d1`](https://github.com/SpartanLaboratories/KotlinBottools/commit/f0d66d1570f8b28d798b971f52f1db01788d382f#diff-e21e8b11167043dc9215b2356b2fda13e2d408c3a31b2cd77740fd5f81c21b61), docs(core): say what an access decision does with an error
<!-- /bluf:links -->

- It is an interface with one suspending function, so a lambda is an implementation.
- `None` is the default and grants nothing.
- The marker for Experimental stands on the companion too, because the ABI dump reads the annotations of each class by itself.
- No time limit is set and nothing is retried. An implementation does both itself where it wants them.
