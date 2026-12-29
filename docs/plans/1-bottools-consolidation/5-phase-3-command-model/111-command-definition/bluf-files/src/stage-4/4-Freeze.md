# Freeze.kt (stage 4)

## What

`freeze` now applies the rules first, and makes a tree only if nothing is broken.

## Why

Until this stage a faulty definition gives a wrong tree or an exception. From here on, a tree that exists is a sound one, and everything built on it can rely on that.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Freeze.kt`
- **Integration:** uses `violationsOf`, `MODEL_RULES` and `CommandDefinitionFailure` (this stage). `CommandTreeBuilder.build` calls it unchanged.
- **Impact:** internal. No ABI lines. Only this function of the stage 3 file changes; `frozen` gains a comment saying why `single()` is now safe.

## How

```kotlin
internal fun freeze(
    contributions: List<ContributionDeclaration>,
    acknowledgement: Acknowledgement,
): Result<CommandTree> {
    val definition = ExpandedDefinition(contributions.map(Expansion(acknowledgement)::expanded))
    val violations = violationsOf(definition, MODEL_RULES)
    return if (violations.isEmpty()) {
        Result.success(CommandTree(definition.commands.map { it.frozen() }))
    } else {
        Result.failure(CommandDefinitionFailure(violations))
    }
}
```

- The whole definition is expanded before any rule runs, so all faults are found in one pass.
- The result is either the tree or the failure with every violation, never a partial tree.
