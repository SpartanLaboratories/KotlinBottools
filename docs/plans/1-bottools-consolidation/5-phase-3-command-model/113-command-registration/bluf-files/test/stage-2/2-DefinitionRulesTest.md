# DefinitionRulesTest.kt (stage 2)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [`DefinitionRulesTest` (s2)](../../../plan.md#definitionrulestest-s2)
<!-- /bluf:back -->

## What

Component tests of the rules of the command model. 16 cases, one of them changed.

## Why

`a` and `A` are still two names, but Discord takes no upper case. The case that built a tree of both now expects a violation.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionRulesTest.kt`
<!-- /bluf:files -->
- **Integration:** run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only. Two private helpers move to `Definitions.kt`, where the tests of Discord's rules use them too.

## How

<!-- bluf:links -->
- Diff of stage 2: [`9018eae`](https://github.com/SpartanLaboratories/KotlinBottools/commit/9018eae708b0cbaa760ff470ec437f2b7b7bc9a9#diff-3cb5dfd4bf5f4e12361babfc387546cc6ac45bbe7fb796cc8f93db7c938f1d9e), feat(core): refuse a definition that Discord would refuse
<!-- /bluf:links -->

- `names that differ in case are two names, and the one in upper case is refused as such` expects one violation, of `A`, and none of a repeated name.
