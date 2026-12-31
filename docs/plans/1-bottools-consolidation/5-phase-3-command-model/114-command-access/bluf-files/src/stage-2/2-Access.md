# Access.kt (stage 2)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6.3 `command/access/Access.kt`](../../../plan.md#63-commandaccessaccesskt)
<!-- /bluf:back -->

## What

Who may run a command: a level, locked or not. Each level now names the Discord permission it stands for, and an access can be had without its lock.

## Why

The decision, the texts of a refusal and the registration all need the permission of a level. With one mapping they cannot differ.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/access/Access.kt`
<!-- /bluf:files -->
- **Integration:** `AccessDecision`, `Denial` and `CommandProjection` read `AccessLevel.permission`. `Denial` calls `unlocked()`.
- **Impact:** internal additions. No public declaration changes.

## How

<!-- bluf:links -->
- Diff of stage 2: [`550e227`](https://github.com/SpartanLaboratories/KotlinBottools/commit/550e227dde3583c9b50ca8cc06ea55eeaa9b273c#diff-bcc054ae1d42a4457495cdfeddbee8fcb1ee627d42a46b13e0c6054ead592009), feat(core): say in a refusal what was missing
- Later diff: [`5b77c21`](https://github.com/SpartanLaboratories/KotlinBottools/commit/5b77c217f25f3cb4c599d96e225bac6577b707af#diff-bcc054ae1d42a4457495cdfeddbee8fcb1ee627d42a46b13e0c6054ead592009), docs(core): show what comes of asking the grants
<!-- /bluf:links -->

- Everyone has no permission, Manager has Manage Server and Administrator has Administrator.
- `unlocked()` gives a new value. The one it is called on stays as it is.
