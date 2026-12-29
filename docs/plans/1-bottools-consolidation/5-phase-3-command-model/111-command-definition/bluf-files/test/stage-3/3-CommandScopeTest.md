# CommandScopeTest.kt (stage 3)

## What

Component tests (one group of classes in isolation) for what a declaration records: six cases.

## Why

These calls are what every command author uses. The cases show that names, order, plugin, options and handlers reach the tree as written.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandScopeTest.kt`
- **Integration:** tests `CommandScope` and `LeafScope` through the built tree, with the helpers of `Definitions.kt` and `TypedInvocation.kt`. Run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

<!-- code -->

- Leaves and groups keep names, descriptions, plugin and order; a path is the names from the top down.
- Options keep their order and `add` returns the very option given.
- A block runs once, when it is declared and not again at `build`.
- Both kinds of leaf run their handler, and only `guildLeaf` is server-only.
- A helper written for the plain context also serves a server-only leaf.
