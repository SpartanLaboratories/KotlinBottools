# CommandPartTest.kt (stage 5)

## What

Component tests for parts: fourteen cases on where their commands stand, when they run and what stops an endless one.

## Why

Parts run at build time and can mount each other, which is where a definition can loop, leak a scope or lose a command. These cases hold each of those shut.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandPartTest.kt`
- **Integration:** tests `CommandPart`, `add` and the expansion. Run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

<!-- code -->

- One part under two parents gives two separate commands; order is kept, and a part may declare several or none.
- A part written as a class reaches its own members; its commands belong to the plugin that mounts it.
- `declare` runs at `build`, once for each place.
- 16 nested parts pass and 17 fail; a part that adds itself, directly or through a group, is stopped with one violation.
- Writing outside the part's own scope, to a kept scope, or with `add` after the freeze throws.
- What `declare` throws passes through.
