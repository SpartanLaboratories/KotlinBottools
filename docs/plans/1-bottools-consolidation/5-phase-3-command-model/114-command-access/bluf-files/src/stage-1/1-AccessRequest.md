# AccessRequest.kt (stage 1)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6.1 `command/access/AccessRequest.kt`](../../../plan.md#61-commandaccessaccessrequestkt)
<!-- /bluf:back -->

## What

What a server's grants are asked, as one immutable value: may this member have this, although they do not meet its level?

## Why

The question needs seven facts: the command, the access, the place, the member, their roles, their permissions, and the person whose value it is about. One value carries them, so a fact can be added later without a new function.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/access/AccessRequest.kt`
<!-- /bluf:files -->
- **Integration:** `AccessDecision` makes one when it asks, and an implementation of `AccessGrants` answers it.
- **Impact:** public and Experimental, so the ABI dump leaves it out. An application can make one to test its own grants.

## How

<!-- bluf:links -->
- New file: [`AccessRequest.kt` at `58dc692`](https://github.com/SpartanLaboratories/KotlinBottools/blob/58dc692a3e2a5336a10d8e92f0c9f29f437fe709/bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/access/AccessRequest.kt)
- Later diff: [`f0d66d1`](https://github.com/SpartanLaboratories/KotlinBottools/commit/f0d66d1570f8b28d798b971f52f1db01788d382f#diff-4235e856ed1e632eaa9bf2319dcab8eeb3149b533bcef1459a049560a40cc9d0), docs(core): say what an access decision does with an error
<!-- /bluf:links -->

- The roles and the permissions are copied into sets that cannot be changed.
- `valueOwner` is `null` for a question about running the command. Otherwise a yes opens another member's value, so an implementation has to look at it.
- The constructor checks nothing. Whoever makes a request leaves out the role `@everyone`.
- Equality is by all seven values. The text of a request holds ids that identify people.
