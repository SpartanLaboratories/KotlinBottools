# NodeSettingsTest.kt (stage 3)

## What

Component tests for what holds at a node, from its own settings and from those above: eight cases.

## Why

A wrong inheritance would show a private reply to everyone, or open a command that its group restricts. Nothing else would notice.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/NodeSettingsTest.kt`
- **Integration:** tests `NodeSettings` and `LeafSettings` through the built tree. Run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

<!-- code -->

- The defaults: public, open to everyone, no help, and the tree's acknowledgement.
- Visibility: the node's own, else the nearest group's.
- Access: combined through two groups and never loosened below; stated twice, the stricter holds in either order.
- Help stays with its node. A leaf's acknowledgement wins over the tree's.
- Of the other settings the last statement holds, and one branch does not affect its sibling.
