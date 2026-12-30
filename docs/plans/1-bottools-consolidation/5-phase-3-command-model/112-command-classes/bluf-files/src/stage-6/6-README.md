# README.md (stage 6)

## What

The README says that commands can also be written as classes.

## Why

It is where a reader learns what the library holds, and the class style is half of how commands are written.

## Where

- **Location:** `README.md`
- **Integration:** the sentence on `com.spartanlabs.bottools.command.definition`.
- **Impact:** documentation only.

## How

```text
declared as groups and leaves, written as classes over `GroupCommand`, `LeafCommand` and `GuildLeafCommand`, made from one
function with `FunctionCommand`, or mounted as ready-made `CommandPart`s
```

- The new words replace "declared as groups and leaves or mounted as ready-made `CommandPart`s". The rest of the paragraph stays.
