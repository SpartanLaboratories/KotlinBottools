# README.md (stage 7)

## What

The README's description of `bottools-core` now covers command definitions, not only options.

## Why

The README is where a reader learns what the library holds. The current text says of the command model that nothing takes it yet, which stops being true once options are declared in a command.

## Where

- **Location:** `README.md`
- **Integration:** the paragraph that starts "Today `bottools-core` holds".
- **Impact:** documentation only. No ABI lines.

## How

```text
Commands can be declared and checked, and nothing runs them yet. `com.spartanlabs.bottools.command.option` holds their options: an
option of a command is declared once as a typed key, by `stringOption`, `textOption`, `integerOption`, `numberOption`,
`booleanOption`, `userOption`, `roleOption`, `channelOption`, `mentionableOption` or `attachmentOption`; its value is always there
(`Option`) or may be absent (`OptionalOption`), and what is wrong with a given argument is an `ArgumentError`.
`com.spartanlabs.bottools.command.definition` holds their definitions: `commandTree` takes the commands each plugin contributes,
declared as groups and leaves or mounted as ready-made `CommandPart`s, and gives one immutable `CommandTree`, or one
`CommandDefinitionFailure` with every problem of the definition. A command can state its long help, its `Visibility` and its `Access`;
a leaf also has its options, its `Acknowledgement` and its handler, which receives a `CommandContext`, or a `GuildCommandContext` in a
server-only leaf.
```

- The new text replaces the sentences from "`com.spartanlabs.bottools.command.option` holds the first part" to "is an `ArgumentError`."
- The sentence after them, "A seam an application may implement carries …", stays.
- It says plainly that commands are checked and not yet run.
