# access.json (stage 3)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6. File-by-file changes](../../../plan.md#6-file-by-file-changes)
<!-- /bluf:back -->

## What

The expected registration of four commands, one for each case of who may run a command and where.

## Why

The default permission and the contexts decide who is shown a command. The file states them outright for each.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/test/resources/registration/access.json`
<!-- /bluf:files -->
- **Integration:** read by `RegistrationJsonDeterministicTest`, in `the contexts and the default permission of each access`.
- **Impact:** test data only.

## How

<!-- bluf:links -->
- New file: [`access.json` at `bfa2161`](https://github.com/SpartanLaboratories/KotlinBottools/blob/bfa21610f814c631d406d0cc7016132be003ca29/bottools-core/src/test/resources/registration/access.json)
<!-- /bluf:links -->

- `"32"` is Manage Server, `"8"` is Administrator, and `null` is everyone.
- Context `0` is a server and `1` the bot's direct messages. Only the command open to everyone anywhere has both.
