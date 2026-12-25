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

### What the documentation says a problem never holds

- **What differs:** the KDoc of `ConfigFailure` and of `ConfigProblem.message` says that neither holds the text that was
  read for a key, and that what was expected can follow from the value of another key. [Plan §7](plan.md#7-documentation-impact)
  has it say that a problem never holds a value that was read. `README.md` and `CHANGELOG.md` say that a problem comes
  "never with the text read for a key", where [plan §6.13](plan.md#613-readme-changelog-and-contributing) has "never with
  a value that was read" and "never with a value".
- **Where:** the KDoc of `ConfigFailure` and `ConfigProblem`, the section "Configuring a bot" of `README.md`, and the
  entry on the configuration of a bot in `CHANGELOG.md`. No message differs.
- **Why:** the message for a shard range outside its total, as [plan §5.8](plan.md#58-the-bots-twelve-keys-and-their-rules)
  words it, states the highest shard id, which is one below the total that was read.

### More test cases than the plan lists

- **What differs:** the tests hold these cases beside those of [plan §8](plan.md#8-the-tests):
  - `ConfigGatingTest`: a reserved namespace; the refusal of two keys with one variable, of a key's name and of a prefix;
    `ConfigProperties.parse` of a good text and of a broken escape; `ConfigProperties.read` of a real file and of a
    missing one; a token read from a real file. The class uses JUnit's `@TempDir`, which the plan has in the integration
    class only.
  - `ConfigReadTest`: a secret file whose text the parser refuses.
  - `ConfigSchemaTest`: a schema keeps the checks and the reserved namespaces of what it is made from, a second check on
    one schema included; the case of the copied inputs also changes the properties map.
  - `ConfigEventsTest`: the cut of each list of keys at 4096 characters.
  - `BotConfigLoadTest`: `BotConfig.keys` is one instance; the case of a shard range also reads it by its property name.
  - `ConfigFilesIntegrationTest`: a properties file with a broken escape; `ConfigInputs` of a prefix alone.
  - `ConfigNamesDeterministicTest`: tables for `isVariable`, `isProperty`, `variables` with `variableForms`, and
    `requireKeyName`.
- **Where:** the test classes named above, so the counts of
  [plan §8.7](plan.md#87-sets-and-counts) are lower than the built ones.
- **Why:** each case holds a promise of the KDoc or a path of the code that no listed case met.
