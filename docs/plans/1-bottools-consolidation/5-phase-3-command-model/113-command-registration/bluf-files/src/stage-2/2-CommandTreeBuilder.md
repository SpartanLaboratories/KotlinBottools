# CommandTreeBuilder.kt (stage 2)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6.6 The landed files of the freeze](../../../plan.md#66-the-landed-files-of-the-freeze)
<!-- /bluf:back -->

## What

The builder of a command tree. The KDoc of `build` lists what Discord takes, with every bound.

## Why

A definition that breaks one of these limits is refused. Whoever wrote it finds the limits in the API reference, without Discord's documentation at hand.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandTreeBuilder.kt`
<!-- /bluf:files -->
- **Integration:** `build` calls `freeze`, which applies the rules. `commandTree` points to `build` for what can go wrong.
- **Impact:** documentation only in this file. The behaviour of `build` changes through `Freeze.kt`: it also reports what Discord would refuse.

## How

<!-- bluf:links -->
- Diff of stage 2: [`9018eae`](https://github.com/SpartanLaboratories/KotlinBottools/commit/9018eae708b0cbaa760ff470ec437f2b7b7bc9a9#diff-f5363de056bf539abee69a0d4fd0572840c30a0d30fa9f7fc27df9e4a1a7f027), feat(core): refuse a definition that Discord would refuse
- Diff of stage 2: [`4acd2b4`](https://github.com/SpartanLaboratories/KotlinBottools/commit/4acd2b4feca67ef6a466e86f34d6c465c57837f8#diff-f5363de056bf539abee69a0d4fd0572840c30a0d30fa9f7fc27df9e4a1a7f027), docs(core): say that a channel option can state no kinds
- Later diff: [`f89b3b3`](https://github.com/SpartanLaboratories/KotlinBottools/commit/f89b3b37e83dfc9eb81fab0ed0d2a61ad18013a9#diff-f5363de056bf539abee69a0d4fd0572840c30a0d30fa9f7fc27df9e4a1a7f027), docs(core): state the limits and the registration's settings in full
<!-- /bluf:links -->

- The list goes from names and descriptions to counts, then to the bounds of an option and its choices.
- It names `stringOption` where a length counts. A `textOption` states no length, and the values of its choices are not measured.
- An option of channels may state no kinds at all, which is every kind.
