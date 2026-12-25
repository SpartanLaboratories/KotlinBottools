# Configuration reader, Secret and BotConfig: as built

- **Covers:** [SpartanLaboratories/KotlinBottools#72](https://github.com/SpartanLaboratories/KotlinBottools/issues/72).
- **Plan:** [`plan.md`](plan.md).

## Deviations

### The KDoc says more than the plan's text

- **What differs:** beside what [plan §7](plan.md#7-documentation-impact) lists, the KDoc of `ConfigFailure`, `ConfigKey`,
  `ConfigSchema`, `ConfigInputs`, `BotConfig`, `BotConfig.Builder`, `BotConfig.keys` and `ConfigProperties` each holds a
  short example. Some types also state that they are immutable or how far they are thread-safe, and `BotConfig.Builder`
  states that its properties take any value. `ConfigInputs` states that the phrase of a reading function's failure must
  hold neither the path nor the text.
- **Where:** the main files of [plan §6](plan.md#6-file-by-file-changes) for these declarations. No signature, behaviour
  or test differs.
- **Why:** each addition is a fact of the design in [plan §5](plan.md#5-design) or shows how a declaration is called.
