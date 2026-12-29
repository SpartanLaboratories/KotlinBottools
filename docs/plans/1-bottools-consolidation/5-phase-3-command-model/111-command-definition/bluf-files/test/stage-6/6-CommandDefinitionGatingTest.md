# CommandDefinitionGatingTest.kt (stage 6)

## What

Gating tests (a quick smoke run before committing) for the whole definition: three cases.

## Why

They show in seconds that the pieces work together: a definition becomes a tree, a handler reads its invocation, and a faulty definition is refused. The detailed behaviour is in the component tests.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/definition/CommandDefinitionGatingTest.kt`
- **Integration:** uses the public builder and the shared test helpers. Run by `:bottools-core:gatingTest` and by `check`.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

<!-- code -->

- A definition with a group, an option, a server-only leaf and a part gives the expected paths.
- A handler reads its option and its path.
- Two faults from two plugins are both reported, each with its command and plugin.
