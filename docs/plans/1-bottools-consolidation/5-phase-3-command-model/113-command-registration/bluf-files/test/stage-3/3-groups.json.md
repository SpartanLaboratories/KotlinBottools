# groups.json (stage 3)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6. File-by-file changes](../../../plan.md#6-file-by-file-changes)
<!-- /bluf:back -->

## What

The expected registration of one group that holds a command, a group of two commands, and another command.

## Why

A person sees the order of the commands in a group, so the registration has to keep the order they were declared in.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/test/resources/registration/groups.json`
<!-- /bluf:files -->
- **Integration:** read by `RegistrationJsonDeterministicTest`, in `the commands and groups of a group, in the order they were declared in`.
- **Impact:** test data only.

## How

<!-- bluf:links -->
- New file: [`groups.json` at `bfa2161`](https://github.com/SpartanLaboratories/KotlinBottools/blob/bfa21610f814c631d406d0cc7016132be003ca29/bottools-core/src/test/resources/registration/groups.json)
<!-- /bluf:links -->

- The group stands between the two commands. Commands and groups added kind by kind would put it first or last.
- Type `1` is a command and type `2` a group. A command without options states an empty list.
