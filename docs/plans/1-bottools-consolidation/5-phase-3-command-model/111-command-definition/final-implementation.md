# Command definitions: as built

- **Covers:** [SpartanLaboratories/KotlinBottools#111](https://github.com/SpartanLaboratories/KotlinBottools/issues/111),
  *"Phase 3 · 2 — Command definitions: one description, the builder's scope, parts and the freeze"*.
- **Plan:** [`plan.md`](plan.md).

---

## Deviations

### One case of the rules has another name

- **Departs from:** [plan §8.3](plan.md#83-component-set), the case `a deadline that is not above zero or is above 2.5
  seconds is reported` of `DefinitionRulesTest`.
- **As built:** `a deadline that is not above zero or is above two and a half seconds is reported`. What the case does and
  asserts is the plan's.
- **Reasoning:** the name of a method cannot hold a full stop on the JVM, so the plan's name does not compile.
- **What that part of the plan was based on:** nothing outside the plan.
