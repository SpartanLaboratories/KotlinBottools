# DefinitionRulesTest.kt (stage 4)

## What

Component tests for the rules: thirteen cases.

## Why

Each rule must refuse what is wrong and accept what is right next to it. A rule that is too strict stops a sound bot from starting.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionRulesTest.kt`
- **Integration:** tests the rules through `commandTree`, and `violationsOf` directly on an `Expansion`. Run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

<!-- code -->

- Each rule has its refused and its accepted side, the limits of the deadline included.
- Repeated option names are reported in declared order; a default's value is in no message.
- The tree's own mode is judged only where a leaf takes it; a repeated node is still checked for its own faults.
- One definition breaks every rule, and the whole list of violations is compared, order included.
- A rule added to the list joins the pass, which is how later work will add rules.
