# BoundArgumentsTest.kt (stage 2)

## What

Component tests for `BoundArguments`: five cases on reading given, absent and undeclared options.

## Why

Every handler reads its values through this class. The cases show that an absent value and a wrong option are told apart, one a failure to handle and one a mistake in the code.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/context/BoundArgumentsTest.kt`
- **Integration:** builds the map with the option tests' `typed` and `notGiven` helpers. Run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

<!-- code -->

- A required option reads its value; a given optional one is a success.
- An absent optional one is a failure of `ArgumentError.Missing` that names the option.
- Reading an option that was not declared throws `IllegalArgumentException` with `The option <name> is not declared by this command`, through both reads.
- Two options declared alike are still two options.
