# CommandTreeBuilderTest.kt (stage 3)

## What

Component tests for contributions and for what a built definition refuses: eight cases.

## Why

The promise is that a tree never changes and never silently lacks a declaration. Each way of writing too late has to throw.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandTreeBuilderTest.kt`
- **Integration:** tests `CommandTreeBuilder`, `commandTree` and, through them, `Seal`. Run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

<!-- code -->

- The builder and `commandTree` give the same result; several plugins keep their order; no contribution gives an empty tree.
- A second `build` throws.
- Every write after the freeze throws, on the builder and on kept scopes, and from a handler with `this@leaf.add(…)`.
- A block that throws leaves nothing behind and its exception passes through.
- A block that calls `build()` itself makes the call that took the block throw.
