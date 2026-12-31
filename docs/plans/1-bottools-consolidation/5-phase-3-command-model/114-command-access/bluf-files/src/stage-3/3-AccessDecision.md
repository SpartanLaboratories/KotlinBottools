# AccessDecision.kt (stage 3)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6.8 `command/check/AccessDecision.kt`](../../../plan.md#68-commandcheckaccessdecisionkt)
<!-- /bluf:back -->

## What

The one place that decides who may run a command, and who may read or change another person's value.

## Why

Every form of a command has to give the same answer. The order also keeps administrators, locks and direct messages out of reach of whatever answers for the grants.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/check/AccessDecision.kt`
<!-- /bluf:files -->
- **Integration:** reads the access of a command and an `Invoker`, asks `AccessGrants`, and returns a success or a `Denial`. Only the tests ask it today; the dispatcher of [#120](https://github.com/SpartanLaboratories/KotlinBottools/issues/120) and the context of [#119](https://github.com/SpartanLaboratories/KotlinBottools/issues/119) will.
- **Impact:** internal. The file also holds `PersonalValue`, which says whose value it is, where it holds and whether it is hidden.

## How

<!-- bluf:links -->
- New file: [`AccessDecision.kt` at `58dc692`](https://github.com/SpartanLaboratories/KotlinBottools/blob/58dc692a3e2a5336a10d8e92f0c9f29f437fe709/bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/check/AccessDecision.kt)
- Later diff: [`f0d66d1`](https://github.com/SpartanLaboratories/KotlinBottools/commit/f0d66d1570f8b28d798b971f52f1db01788d382f#diff-9718345273c6fe03b2eb1d623986bbdacc571f864b602b187b148a850732a818), docs(core): say what an access decision does with an error
- Later diff: [`5b77c21`](https://github.com/SpartanLaboratories/KotlinBottools/commit/5b77c217f25f3cb4c599d96e225bac6577b707af#diff-9718345273c6fe03b2eb1d623986bbdacc571f864b602b187b148a850732a818), docs(core): show what comes of asking the grants
<!-- /bluf:links -->

- A command open to everyone passes first. Then come the place, the permissions and the lock, and the grants last.
- An exception from the grants, returned or thrown, is a `GrantUnknown` with it as the cause. The caller's own cancellation and an `Error` pass through.
- Another member's value of a server takes Administrator to change, or to read where it is hidden. The command's lock carries over.
- A value that holds in every server is changed by its person alone, and the grants are not asked. Anyone may read it where it is not hidden.
