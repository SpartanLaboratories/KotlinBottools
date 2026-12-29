# DefinitionTextsDeterministicTest.kt (stage 6)

## What

Deterministic tests (fixed input, exact expected text) for every message of a faulty definition: fourteen cases.

## Why

These messages are what an author reads when a bot will not start. Pinning them means a wording changes only on purpose.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/definition/DefinitionTextsDeterministicTest.kt`
- **Integration:** builds one faulty definition for each message. Run by `:bottools-core:deterministicTest` and by `check`.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

<!-- code -->

- One case for each rule's message.
- Three for the failure's message: one problem, several, and a problem of no command.
- One for the text of a write after the freeze.
