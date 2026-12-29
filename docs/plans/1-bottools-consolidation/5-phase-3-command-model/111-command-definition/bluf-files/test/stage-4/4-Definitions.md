# Definitions.kt (stage 4)

## What

Two more shared helpers: the violations of one contribution, and the violations of a refused result.

## Why

Almost every rule test has to get from a result to its list of violations. In one place, the helper also asserts that the failure is of the right type.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/command/definition/Definitions.kt`
- **Integration:** used by the rule, failure, part and message tests. It needs `CommandViolation` and `CommandDefinitionFailure`, which is why it could not come in stage 3.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

```kotlin
import com.spartanlabs.bottools.command.definition.CommandDefinitionFailure
import com.spartanlabs.bottools.command.definition.CommandViolation

/** The violations of the one contribution [block] makes for [APP]. */
internal fun faultsOf(block: ContributionScope.() -> Unit): List<CommandViolation> =
    commandTree { contribute(APP, block) }.violations()

/** The violations a refused definition lists. */
internal fun Result<CommandTree>.violations(): List<CommandViolation> =
    assertIs<CommandDefinitionFailure>(exceptionOrNull()).violations
```

- The two imports join the others at the top of the file.
- `violations` fails the test if the result is a success or holds another failure.
