# CommandDefinitionFailureTest.kt (stage 4)

## What

Component tests for the violation and the failure: five cases.

## Why

Both are values that are compared, logged and passed on. A list that could be changed, or a definition that opened again after a refusal, would undermine that.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandDefinitionFailureTest.kt`
- **Integration:** tests `CommandViolation`, `CommandDefinitionFailure` and the seal after a refusal. Run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

<!-- code -->

- Violations are equal by path, plugin and message, and print all three.
- Failures are equal by their violations in order.
- The list is a copy that cannot be changed.
- A failure has no stack trace and no cause.
- After a refused `build`, both `build` and `contribute` throw.
