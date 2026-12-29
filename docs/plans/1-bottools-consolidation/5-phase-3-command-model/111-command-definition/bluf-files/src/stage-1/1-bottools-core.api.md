# bottools-core.api (stage 1)

## What

The ABI dump of the module: a generated list of every public declaration as compiled. Stage 1 adds 112 lines.

## Why

The `apiCheck` task compares the compiled library with this file and fails on any difference, so no public declaration changes without showing in review. Without the regenerated file, `check` fails as soon as the stage's classes exist.

## Where

- **Location:** `bottools-core/api/bottools-core.api`
- **Integration:** written by `./gradlew :bottools-core:apiDump` from the stage's classes; read by `apiCheck`, part of `check`.
- **Impact:** lines are only added, none changes: 886 to 998 lines. No internal declaration and no JDA type appears.

## How

```text
annotation/BotToolsDsl                             3
command/Acknowledgement                            3
command/Acknowledgement$Automatic                 10
command/Acknowledgement$Immediate                  7
command/Acknowledgement$Manual                     7
command/CommandPath                                8
command/Invocation                                 3
command/Invocation$MessageMenu                     7
command/Invocation$Slash                           7
command/Invocation$Typed                           7
command/Invocation$UserMenu                        7
command/InvocationLocation                         4
command/InvocationLocation$DirectMessage           8
command/InvocationLocation$Guild                   9
command/Visibility                                 8
command/access/Access                              8
command/access/Access$Companion                    6
total                                            112
```

- The annotation goes above the two existing annotation blocks; everything else goes before the block of `ArgumentError`.
- Review that only these declarations appear. `plus`, `combinedWith` and `AccessLevel` are internal and must not.
