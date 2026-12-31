# Choice.kt (stage 1)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6.1 `command/option/Choice.kt`, `OptionSpec.kt` and `OptionKey.kt`](../../../plan.md#61-commandoptionchoicekt-optionspeckt-and-optionkeykt)
<!-- /bluf:back -->

## What

One of the values an option is limited to: a name a person sees and may type, and the value the command gets. The name is kept without the whitespace around it.

## Why

A typed word is trimmed before it is compared with the name of a choice. A name declared with whitespace around it could never be found by its name.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/Choice.kt`
<!-- /bluf:files -->
- **Integration:** the option factories take choices. The binding of an argument, the rules, the registration and `ArgumentError.NotAChoice` all read `name`.
- **Impact:** public, Stable Core. The constructor and `name` keep their JVM signatures, so the ABI dump is unchanged. Two choices are equal when their trimmed names and their values are.

## How

<!-- bluf:links -->
- Diff of stage 1: [`378cc05`](https://github.com/SpartanLaboratories/KotlinBottools/commit/378cc055965ee8b4b3b0682450d2bb922d346f93#diff-9b8844695ce689ec24fa724d13170f7d1213fb6503959d6e5e518bd9a07975b9), feat(core): leave out the spaces around descriptions and choice names
- Later diff: [`f89b3b3`](https://github.com/SpartanLaboratories/KotlinBottools/commit/f89b3b37e83dfc9eb81fab0ed0d2a61ad18013a9#diff-9b8844695ce689ec24fa724d13170f7d1213fb6503959d6e5e518bd9a07975b9), docs(core): state the limits and the registration's settings in full
<!-- /bluf:links -->

- `name` is a constructor parameter, and a property of the same name holds it trimmed. `equals`, `hashCode` and `toString` read the property.
- `trim()` takes whitespace of every kind at both ends, tabs, line breaks and no-break spaces included. What stands inside the name stays.
- The value is kept as it is given, a text with whitespace around it included.
- A blank name has nothing left. It is no error here: the tree reports it for its length when it is built.
