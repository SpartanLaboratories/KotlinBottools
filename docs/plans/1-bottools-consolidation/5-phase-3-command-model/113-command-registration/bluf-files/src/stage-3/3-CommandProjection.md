# CommandProjection.kt (stage 3)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6.7 `command/registration/CommandProjection.kt`](../../../plan.md#67-commandregistrationcommandprojectionkt)
<!-- /bluf:back -->

## What

Turns a command tree into JDA's `CommandData`: one slash command for each command or group at the top.

## Why

It is what the bot runtime will send to register the commands. As a function of the tree alone, it can be compared with expected JSON and needs no connection.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/registration/CommandProjection.kt`
<!-- /bluf:files -->
- **Integration:** reads the tree, its options and the access of each command. Its only callers today are the tests; the registrar of [#7](https://github.com/SpartanLaboratories/KotlinBottools/issues/7) will be the first in the library.
- **Impact:** internal, in the new package `command.registration`. The ABI dump and the API reference do not show it.

## How

<!-- bluf:links -->
- New file: [`CommandProjection.kt` at `bfa2161`](https://github.com/SpartanLaboratories/KotlinBottools/blob/bfa21610f814c631d406d0cc7016132be003ca29/bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/registration/CommandProjection.kt)
- Later diff: [`f89b3b3`](https://github.com/SpartanLaboratories/KotlinBottools/commit/f89b3b37e83dfc9eb81fab0ed0d2a61ad18013a9#diff-fc5160466524724e98f823c8bbed601fd97cd2d376fbde30924b583db1ea90de), docs(core): state the limits and the registration's settings in full
<!-- /bluf:links -->

- Discord states the default permission for a whole command at the top. It is that of the least strict command in it, so nobody loses sight of a command they may run.
- A command is offered in direct messages with the bot when at least one command in it runs there and is open to everyone. Otherwise it stands in servers alone.
- The children of a group are added one at a time. Adding all commands and then all groups would lose the order they were declared in.
- Bounds are not stated beside choices, because each choice is inside them. A shortest length of 0 is not stated either, because JDA takes none.
- It checks nothing. The freeze has refused whatever JDA would refuse.
- Each call makes new data, because JDA's data can be changed by whoever holds it.
