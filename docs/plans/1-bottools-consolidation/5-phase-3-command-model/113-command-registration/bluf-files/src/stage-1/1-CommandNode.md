# CommandNode.kt (stage 1)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6.2 `command/definition/CommandNode.kt`](../../../plan.md#62-commanddefinitioncommandnodekt)
<!-- /bluf:back -->

## What

A command or a group in a built tree, and `NodeFacts`, what each of them has. The description is kept without the whitespace around it.

## Why

The rules, the registration and whoever reads the tree need one and the same description, so it is trimmed where it is held.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandNode.kt`
<!-- /bluf:files -->
- **Integration:** `Expansion` makes the `NodeFacts` of every node, whether it was declared in a block or as a class. `CommandNode.description` reads them.
- **Impact:** `CommandNode.description` is public and has no whitespace around it now. No signature changes.

## How

<!-- bluf:links -->
- Diff of stage 1: [`378cc05`](https://github.com/SpartanLaboratories/KotlinBottools/commit/378cc055965ee8b4b3b0682450d2bb922d346f93#diff-cc4446da3f4bb6f59d05bd51c6751ccd0b5c9fb2e0236770c13b2c11ec59d063), feat(core): leave out the spaces around descriptions and choice names
- Later diff: [`f89b3b3`](https://github.com/SpartanLaboratories/KotlinBottools/commit/f89b3b37e83dfc9eb81fab0ed0d2a61ad18013a9#diff-cc4446da3f4bb6f59d05bd51c6751ccd0b5c9fb2e0236770c13b2c11ec59d063), docs(core): state the limits and the registration's settings in full
<!-- /bluf:links -->

- `NodeFacts` takes the description as a parameter and holds it trimmed in a property of the same name.
- Both styles of definition go through this one place, so neither can differ from the other.
- The long help is not trimmed. It stays as its author wrote it.
