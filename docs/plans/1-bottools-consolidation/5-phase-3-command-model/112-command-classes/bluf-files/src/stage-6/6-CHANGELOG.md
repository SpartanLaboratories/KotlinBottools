# CHANGELOG.md (stage 6)

## What

One bullet under `[Unreleased]`, Added.

## Why

It tells a user of the library what is new and what they can rely on: the tiers and the closed member set.

## Where

- **Location:** `CHANGELOG.md`
- **Integration:** follows the bullet on command definitions.
- **Impact:** documentation only. No version moves.

## How

```markdown
- Commands written as classes in `bottools-core`, the second style of the command definitions. A subclass of
  `GroupCommand`, `LeafCommand` or `GuildLeafCommand`, which runs in servers alone, states its settings and adds its
  commands or its options while it is constructed, and a leaf overrides its one handler. `FunctionCommand` is a command
  made from one function. Each is a `CommandPart`, so a plugin's block or another group takes it with `add`, any number
  of times, and a tree is the same in either style. All of it is Stable Core and extended without an opt-in, and the
  members of the open classes are closed: later releases add none. detekt's `PropertyUsedBeforeDeclaration` is on for
  every module, and the API reference holds the protected members of a class too.
```

- It also names the detekt rule and the protected members in the API reference.
