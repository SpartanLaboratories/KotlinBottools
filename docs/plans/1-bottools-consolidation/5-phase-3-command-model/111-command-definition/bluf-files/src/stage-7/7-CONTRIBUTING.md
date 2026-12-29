# CONTRIBUTING.md (stage 7)

## What

The module table gains command definitions in what `bottools-core` contains today.

## Why

Contributors use the table to find which module holds what. It would otherwise still list options alone.

## Where

- **Location:** `CONTRIBUTING.md`
- **Integration:** the `bottools-core` row of the module table, column "Contents today".
- **Impact:** documentation only. No ABI lines.

## How

```text
; the definition of commands: the scopes, the ready-made parts, the freeze and the tree
```

- The text is appended to the end of the cell, before the next column.
