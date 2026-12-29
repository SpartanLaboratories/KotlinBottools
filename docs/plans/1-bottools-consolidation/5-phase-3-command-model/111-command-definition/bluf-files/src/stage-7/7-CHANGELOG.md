# CHANGELOG.md (stage 7)

## What

A new entry under `[Unreleased]` → `Added` for command definitions.

## Why

Users of the library read the changelog to see what a release brings and which parts need an opt-in. Without the entry this surface would arrive unannounced.

## Where

- **Location:** `CHANGELOG.md`
- **Integration:** the bullet goes after the one on command options.
- **Impact:** documentation only. No ABI lines. In the existing bullet on the options, the words ", which nothing takes yet" are removed.

## How

```text
- Command definitions in `bottools-core`, the second part of the command model, which nothing runs yet. In
  `com.spartanlabs.bottools.command.definition`, `commandTree` opens a `CommandTreeBuilder`, and `contribute` takes the
  commands of one plugin. A `CommandScope` declares them with `leaf`, `guildLeaf`, whose handler gets a
  `GuildCommandContext`, `group`, and `add`, which mounts ready-made `CommandPart`s. Every command can state its long
  help, its `Visibility` and its `Access`; a leaf also has its options, its `Acknowledgement` and its handler. A
  visibility holds for the commands below that state none, and an access combines with every access above it, so nothing
  opens what encloses it. `build` returns the immutable `CommandTree`, or one `CommandDefinitionFailure` that lists
  every `CommandViolation` with its command and its plugin: a name declared twice, a group that is empty or at the third
  level, parts nested without end, an option declared twice, a greedy option that is not the last, a default its option
  would refuse, a missing or a second handler, and an acknowledgement's deadline that is not above zero and at most 2.5
  seconds. A definition takes nothing more once it is built. `com.spartanlabs.bottools.command` holds the words of an
  invocation, `CommandPath`, `Invocation` and `InvocationLocation`, with `Visibility` and `Acknowledgement`; `Access` is
  in its `access` package, and the two contexts are in `context`. All of it is Stable Core to use. Implementing a scope,
  a node's settings or a context needs the opt-in of `ExperimentalForInheritanceBotToolsApi`.
```

- It names the public types, the faults that are refused and the tier.
- It says that nothing runs a command yet.
