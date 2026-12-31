# options.json (stage 3)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6. File-by-file changes](../../../plan.md#6-file-by-file-changes)
<!-- /bluf:back -->

## What

The expected registration of three commands: one with every kind of option, one with bounds and one with choices.

## Why

Each kind of option has a type of its own in Discord, and bounds and choices are written differently for texts and for numbers.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/test/resources/registration/options.json`
<!-- /bluf:files -->
- **Integration:** read by `RegistrationJsonDeterministicTest`, in `options of every kind, with bounds and with choices`.
- **Impact:** test data only.

## How

<!-- bluf:links -->
- New file: [`options.json` at `bfa2161`](https://github.com/SpartanLaboratories/KotlinBottools/blob/bfa21610f814c631d406d0cc7016132be003ca29/bottools-core/src/test/resources/registration/options.json)
<!-- /bluf:links -->

- An option with a default is not required, and the default itself is not part of a registration.
- The bounds and choices of a number option have a decimal point, as in `2.0`, because JDA keeps the kind of number it reads.
- The options with choices state no bounds, and `Two` stands before `One`, so the order of choices is held too.
