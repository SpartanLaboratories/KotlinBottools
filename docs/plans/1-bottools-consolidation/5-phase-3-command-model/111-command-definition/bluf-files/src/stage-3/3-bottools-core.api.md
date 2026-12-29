# bottools-core.api (stage 3)

## What

The ABI dump, the generated list of the public declarations. Stage 3 adds 65 lines: the scopes, the settings, the builder and the tree.

## Why

This is the first stage with something a consumer writes commands with. The dump is what `apiCheck` compares the compiled classes with, and reading it shows that no record or other internal type became public.

## Where

- **Location:** `bottools-core/api/bottools-core.api`
- **Integration:** regenerated with `./gradlew :bottools-core:apiDump`.
- **Impact:** lines are only added: 1014 to 1079. `CommandScope` appears without `add`.

## How

```text
command/definition/CommandNode                     9
command/definition/CommandNode$Group               5
command/definition/CommandNode$Leaf                6
command/definition/CommandScope                    6
command/definition/CommandTree                     5
command/definition/CommandTreeBuilder              8
command/definition/CommandTreeBuilderKt            5
command/definition/ContributionScope               3
command/definition/GroupScope                      3
command/definition/LeafScope                       5
command/definition/LeafSettings                    4
command/definition/NodeSettings                    6
total                                             65
```

- Nothing internal may appear: no declaration record, no `Seal`, no `NodeFacts`.
- Internal constructors are not listed.
