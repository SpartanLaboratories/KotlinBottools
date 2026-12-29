# CommandTreeTest.kt (stage 3)

## What

Component tests for the finished tree: four cases on its lists, path table, equality and texts.

## Why

Later work shares the tree between threads and looks commands up by path. It must not be changeable through a cast, and the table must hold every node.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandTreeTest.kt`
- **Integration:** tests `CommandTree` and `CommandNode`. Run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

<!-- code -->

- Adding to `commands`, `children` or `options` throws.
- The path table holds every node, each parent before its children.
- Trees and nodes are equal only to themselves.
- The texts are `CommandTree(commands=2)`, `Group(movie)` and `Leaf(movie search)`.
