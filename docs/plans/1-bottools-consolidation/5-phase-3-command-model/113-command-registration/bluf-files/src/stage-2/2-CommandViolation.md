# CommandViolation.kt (stage 2)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6.6 The landed files of the freeze](../../../plan.md#66-the-landed-files-of-the-freeze)
<!-- /bluf:back -->

## What

One thing that is wrong with a definition. Its KDoc says that the message holds neither the default of an option nor the value of a choice.

## Why

The messages can go to a log. The rules on choices speak of values, so the promise has to cover those too.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandViolation.kt`
<!-- /bluf:files -->
- **Integration:** violations come in a `CommandDefinitionFailure`, one for each broken rule.
- **Impact:** documentation only. The class is unchanged.

## How

<!-- bluf:links -->
- Diff of stage 2: [`9018eae`](https://github.com/SpartanLaboratories/KotlinBottools/commit/9018eae708b0cbaa760ff470ec437f2b7b7bc9a9#diff-55483664be371edd3a827bc203ccc7c9baf00320122f146093fa1dc164dfa882), feat(core): refuse a definition that Discord would refuse
<!-- /bluf:links -->

- A message names a choice by its number, because its name can be what is wrong with it.
