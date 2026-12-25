# Configuration reader, Secret and BotConfig: as built

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#72](https://github.com/SpartanLaboratories/KotlinBottools/issues/72),
  *"Phase 2 · 9 — Configuration reader, Secret and BotConfig"*, a sub-issue of
  [#4](https://github.com/SpartanLaboratories/KotlinBottools/issues/4).
- **Plan:** [`plan.md`](plan.md). **Parent design:** unit `configuration` of [`../architecture.md`](../architecture.md)
  ([§13.1](../architecture.md#131-the-units), row 9), with the systems it implements in
  [§7.9](../architecture.md#79-configuration) and [§7.10](../architecture.md#710-logging-events).
- **Consequences:** [`consequences.md`](consequences.md) holds what the change leaves behind: the known gaps, the outcome
  of the assumptions, and the follow-ups.
- **Research:** the phase's findings on the reader,
  [`../research/configuration-reader.md`](../research/configuration-reader.md).
- **What this document is:** what the change built and what it measured on its branch, `feat/issue-72-configuration`,
  before the landing. Each part names the plan sections it is built to.

---

## 1. What was built

Everything is at version `1.0.0-SNAPSHOT`. Nothing is published.

- **`Secret` and the failure** ([plan §5.5](plan.md#55-problems-and-their-messages),
  [§6.1](plan.md#61-secret-configproblem-configfailure)): a text that prints as `Secret(***)`, and a `ConfigFailure` that
  lists every `ConfigProblem` of a configuration.
- **The reader** ([plan §5.2](plan.md#52-a-read-in-order) to [§5.7](plan.md#57-unknown-names),
  [§6.2](plan.md#62-names) to [§6.5](plan.md#65-schema-and-unknown-names)): declared keys, joined in a schema with the
  checks across them, and read in one pass from the environment, secret files, a properties file and the keys' defaults.
  It is Experimental.
- **The bot's configuration** ([plan §5.8](plan.md#58-the-bots-twelve-keys-and-their-rules),
  [§6.7](plan.md#67-the-values-of-the-bot) to [§6.9](plan.md#69-botconfig)): `BotConfig` with its twelve keys. Each rule is
  written once, and `BotConfig.load` and `BotConfig.Builder.build` both hold a configuration to it.
- **Files** ([plan §5.9](plan.md#59-files), [§6.10](plan.md#610-files)): the reading of a secret file, and
  `ConfigProperties`, which reads a properties file or an open reader.
- **The library's first two events** ([plan §5.10](plan.md#510-events-and-the-operators-table),
  [§6.6](plan.md#66-coreevents), [§6.12](plan.md#612-the-events-table)): `config.loaded` and `config.unknown_key`, named in
  `CoreEvents` and listed for an operator in `docs/logging-events.md`.
- **The build file** ([plan §6.11](plan.md#611-the-build-file)): what the module's test tasks are given.
- **The tests** ([plan §8](plan.md#8-the-tests)), listed in [§3.2](#32-the-test-classes).
- **The ABI dump** ([plan §6.15](plan.md#615-the-abi-dump-and-the-version)), regenerated. Its new lines are the plan's, and
  [`consequences.md` §1](consequences.md#1-published-artifacts) says what they add.
- **The documents** ([plan §6.13](plan.md#613-readme-changelog-and-contributing),
  [§6.14](plan.md#614-the-dated-note-in-the-phase-design)): the README, the changelog, the contributing guide and the dated
  note on the phase design. [`consequences.md` §2](consequences.md#2-blast-radius) says what changes in each.
- **The commits** ([plan §10](plan.md#10-version-control)): the plan and the dated note in one, and then
  `feat(core): add the configuration reader, Secret and BotConfig`. The further test cases, and the wording of what a
  problem never holds, follow in commits of their own. The last edits of comments, in nine main files and six test files,
  come after all of these. They change no signature, no behaviour and no assertion. The two departures from the listings,
  each with its test case, come after them too and change no signature.

The code of the main files is the plan's listings, but for how two secrets are compared
([Deviations](#two-secrets-are-compared-by-their-characters)) and how a properties text is read
([Deviations](#a-properties-text-is-read-whole-before-it-is-parsed)). Their KDoc says more, and that of `Secret` less
([Deviations](#the-kdoc-says-more-than-the-plans-text)).

---

## 2. Acceptance

| Acceptance criterion ([plan §1](plan.md#1-requirements)) | Result |
|---|---|
| The classes behave as plan §5 states, and each behaviour has a test in plan §8; what is not automated is named in plan §8.9 | Met: every case plan §8 lists is written and passes, with seventeen more ([Deviations](#more-test-cases-than-the-plan-lists)) |
| `./gradlew :bottools-core:check` passes with the dump of plan §6.15 | Met: `apiCheck` passes on the regenerated dump |
| The phase's criterion 2 is met by the case `a load returns every problem of the configuration in one failure` of `ConfigGatingTest` | Met |
| The documents carry the text of plan §6.12, §6.13 and §6.14 | Met, but for one phrase in the README and in the changelog ([Deviations](#what-the-documentation-says-a-problem-never-holds)) and one more point in the dated note ([Deviations](#the-kdoc-says-more-than-the-plans-text)) |

Of the goals in [plan §1](plan.md#1-requirements), the fifth holds for every secret, and for the text read for any other key
in every problem, message and log record. Two things go beyond its words:

- a problem can state a number that follows from another key's value
  ([Deviations](#what-the-documentation-says-a-problem-never-holds));
- the printed text of a `BotConfig` shows each value but the token, as
  [plan §5.8](plan.md#58-the-bots-twelve-keys-and-their-rules) has it.

---

## 3. Measurements

### 3.1 The verification runs

The commands of [plan §8.8](plan.md#88-what-to-run), run on the final sources. Every one passed.

| Command | Result |
|---|---|
| `./gradlew :bottools-core:check` | the `test` task ran 780 tests in 109 classes, with no failure and no skip; before the change it ran 686 in 94. `apiCheck`, the four detekt tasks, Dokka and the checks of what is published pass |
| `./gradlew :bottools-core:gatingTest :bottools-core:componentTest :bottools-core:deterministicTest :bottools-core:integrationTest :bottools-core:nonfunctionalTest` | gating 69 tests, component 564, deterministic 98, integration 22, nonfunctional 27; each new class has its result file under its own set |
| `./gradlew -p build-logic gatingTest --tests com.spartanlabs.testing.gating.bottools.buildlogic.RootScriptsAgreementGatingTest` | its 17 tests pass on the changed build file |
| `./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate` | passes; the umbrella's sources jar holds the 23 files of `config` and `CoreEvents.kt`, and the root API reference has the package's page, with a page for each of its 14 public types, and one for `CoreEvents` |

### 3.2 The test classes

Fifteen new classes hold 94 tests:

| Set | New classes, with their number of tests |
|---|---|
| gating | `ConfigGatingTest` (12), `LoggingEventsTableGatingTest` (3) |
| component | `SecretTest` (5), `ConfigFailureTest` (4), `ConfigSchemaTest` (10), `ConfigReadTest` (12), `ConfigEventsTest` (8), `BotConfigTest` (7), `BotConfigLoadTest` (8), `PrivilegedIntentsTest` (1), `ConfigPropertiesTest` (4) |
| deterministic | `ConfigNamesDeterministicTest` (7), `BotConfigRulesDeterministicTest` (3) |
| integration | `ConfigFilesIntegrationTest` (7) |
| nonfunctional | `ConfigPrivacyNonFunctionalTest` (3) |

Together they took between 0.5 s and 0.7 s of the `test` task in three runs. They share one new support file,
`ConfigFailures.kt`. No landed class gains a case: `LoggingSurfaceTest` has `CoreEvents` in its list of types.

### 3.3 What was tried by hand

No test keeps this. It was run once:

- **The code examples of the documentation.** Those of the README's section "Configuring a bot" and those of the KDoc
  compile. The two lists of problems shown there are the messages that a load with those mistakes returns.

---

## Deviations

The build file, the ABI dump, the table of events and the contributing guide are as [the plan](plan.md) states them, and so
is the code of the main files but for two of them: `Secret` compares characters, and `ConfigProperties` reads a text whole
before it parses it. The KDoc says more, and that of `Secret` less; what the documentation says a problem never holds is
worded otherwise; the sources hold more line comments and region markers than the listings; and the tests hold seventeen
cases more than [plan §8](plan.md#8-the-tests) lists.

### Two secrets are compared by their characters

- **Departs from:**
  - the listing of `Secret.kt` in [plan §6.1](plan.md#61-secret-configproblem-configfailure), which compares the UTF-8 bytes
    of the two texts;
  - [plan §9](plan.md#9-risks-and-edge-cases), by which two malformed secrets can be equal.
- **As built:** `Secret.equals` still compares with `MessageDigest.isEqual`, but over two bytes for each character, which the
  private function `characters` copies as they are. Two secrets are equal only when their texts are the same, unpaired
  surrogates included. No signature changes.
- **Reasoning:** the KDoc of `equals` promises `true` for the same text only. A charset, UTF-16 too, puts a replacement in the
  place of an unpaired surrogate, so `Secret("\uD800")` equalled `Secret("?")` and `Secret("\uDC00")`. The JDK's comparison
  stays, so how long a mismatch takes still does not reveal how much of the text matched.
- **What that part of the plan was based on:** the phase design's [§7.9](../architecture.md#79-configuration), by which
  equality is by value through `MessageDigest.isEqual`. That holds as built.

### A properties text is read whole before it is parsed

- **Departs from:** the listing of `ConfigProperties.kt` in [plan §6.10](plan.md#610-files), which reads and parses in one
  `try`, and so takes every `IllegalArgumentException` for a broken `\u` escape.
- **As built:** `ConfigProperties.parsed` reads the whole text and hands it to the private function `entries`, which parses
  it. Only `entries` reports a broken escape. An `IllegalArgumentException` that the caller's own `Reader` throws is
  the problem of a text that cannot be read, as every other exception of a reader is, except a `NoSuchFileException`: that one
  is still the problem of a text that does not exist. No message and no signature changes.
- **Reasoning:** a problem that names a broken escape sends the operator to look for one. When the reader failed, there is
  none to find.
- **What that part of the plan was based on:** the findings on `java.util.Properties`
  ([F6](../research/configuration-reader.md#f6-javautilproperties-facts)), by which it throws `IllegalArgumentException` for a
  malformed `\u` escape. That holds; a reader can throw one as well.

### The KDoc says more than the plan's text

- **Departs from:**
  - [plan §7](plan.md#7-documentation-impact), what each KDoc states, and that the KDoc of `Secret` names
    `MessageDigest.isEqual`;
  - [plan §6.14](plan.md#614-the-dated-note-in-the-phase-design), the text of the dated note, which has a tenth point.
- **As built,** small differences of wording aside:
  - `ConfigFailure`, `ConfigKey`, `ConfigSchema`, `ConfigInputs`, `ConfigProperties`, `BotConfig`, `BotConfig.Builder` and
    `BotConfig.keys` each hold a short example.
  - `ConfigProblem`, `ConfigKey`, `ConfigSchema`, `ConfigInputs` and `ConfigValues` say that they are immutable. A key, a
    schema and the inputs also say how far they are thread-safe: as far as the parsers, the rules and the function they
    were given.
  - `ConfigProperties.parse` and `read` say that they block the calling thread, and `ConfigInputs` says on which thread the
    file of a secret is read. The internal `KeyResolver.resolve` and `SecretFiles.read` say it too.
  - The three forms of `ConfigKey.secret` say that a secret with both of its variables set is a problem, and so is a file
    with nothing but blank text. They say that the variable's text is trimmed, and that the file's loses only its trailing
    line ends.
  - `ConfigInputs` says that the phrase of a file reader's failure must hold neither the path nor the text.
  - `BotConfig.token` says that it is never empty, holds no whitespace and is masked when it is printed. Each of the four
    timeouts states its range. `BotConfig.Builder` says that a property takes any value and that `build` checks them.
  - `ConfigSchema.read` states the order of the places, and that nothing is kept between reads. The internal `KeyResolver`
    states the places of each kind of key. `CoreEvents.CONFIG_LOADED` says that the field of a place is left out when no
    value came from it.
  - `Secret` says less. Equality is by the text, and nothing is promised about how long a comparison takes. The JDK's
    method is not named; a line comment in `equals` says what kind of comparison it makes. The dated note in
    [§7.9](../architecture.md#79-configuration) of the phase design says so in its last point.
- **Reasoning:** a consumer reads the API reference without the plan, so what a caller meets stands there: what a value can
  be, what blocks and on which thread, and what can be shared. Each addition is a fact of [plan §5](plan.md#5-design) or
  shows how a declaration is called. Plan §7 also has a KDoc state what a caller meets and never how it is done, so the
  method that compares two secrets is left to the code.
- **What that part of the plan was based on:** the phase design's [§7.9](../architecture.md#79-configuration), by which the
  KDoc of `Secret` names the comparison and promises no timing of its own; and, for that, claim 16 of
  [the findings on the reader](../research/configuration-reader.md#7-load-bearing-claims) with
  [its check](../research/README.md#verification-results): how long the method takes is stated in a note on the JDK's
  implementation and not in the method's specification.

### What the documentation says a problem never holds

- **Departs from:**
  - [plan §7](plan.md#7-documentation-impact), by which the message of a problem "never holds a value that was read";
  - [plan §6.13](plan.md#613-readme-changelog-and-contributing), by which the README says "never with a value that was read"
    and the changelog "never with a value".
- **As built:** the KDoc of `ConfigFailure` and of `ConfigProblem.message` says that neither holds the text that was read for
  a key, and that what was expected can follow from the value of another key. The README and the changelog say "never with
  the text read for a key", and the lines of the changelog's entry break elsewhere. No message differs from the plan's.
- **Reasoning:** one message states a number that follows from a value. For a shard range outside its total it gives the
  highest shard id, which is one below the total that was read
  ([plan §5.8](plan.md#58-the-bots-twelve-keys-and-their-rules)).
- **What that part of the plan was based on:** the phase design's [§7.9](../architecture.md#79-configuration), by which a
  warning, the problem of a secret set twice and `config.loaded` hold no value; and the findings' warning against showing a
  rejected text ([§5](../research/configuration-reader.md#5-pitfalls--regrets), point 2).

### More line comments and region markers than the listings

- **Departs from:** [plan §7](plan.md#7-documentation-impact), by which the sources carry the line comments of the listings
  and group only their imports in regions; and so the listings of [§6.1](plan.md#61-secret-configproblem-configfailure),
  [§6.5](plan.md#65-schema-and-unknown-names), [§6.9](plan.md#69-botconfig), [§6.10](plan.md#610-files),
  [§8.1](plan.md#81-shared-support) and [§8.5](plan.md#85-gating-set).
- **As built:**
  - `Secret.equals`, `Secret.characters`, `ConfigProperties.parsed`, `ConfigProperties.entries` and `UnknownNames.variables`
    each have a line comment that the listings do not.
  - `//region` markers group the declarations of `BotConfig.kt` and of `ConfigSchema.kt`.
  - `LoggingEventsTableGatingTest` has one comment more, and the two functions of `ConfigFailures.kt` have a fuller KDoc.
- **Reasoning:** each further comment says why a line is as it is where the line itself does not show it. The two files with
  region markers are the longest of the package, and each holds several groups of declarations.
- **What that part of the plan was based on:** nothing outside the plan.

### More test cases than the plan lists

- **Departs from:**
  - [plan §8.2](plan.md#82-component-set) to [§8.5](plan.md#85-gating-set), the cases of nine classes, and
    [plan §8.7](plan.md#87-sets-and-counts), their counts;
  - [plan §8](plan.md#8-the-tests), by which only the integration class uses JUnit's `@TempDir`.
- **As built:** the seventeen further cases:
  - in `ConfigGatingTest`, the last two with `@TempDir`:
    - `a reserved namespace is not warned of`;
    - `a schema with two keys of one variable, and a name outside its grammar, are refused`, with a prefix outside its form;
    - `a properties text is read by name, and a broken escape in it is a problem`;
    - `a properties file is read by name, and a missing one is a problem`;
    - `a secret's file is read from the disk unless another reader is given`;
  - in `SecretTest`, `secrets that differ in an unpaired surrogate are not equal`;
  - in `ConfigPropertiesTest`, `an illegal argument of the reader itself is no broken escape`;
  - in `ConfigSchemaTest`, `a schema keeps the checks and the reserved namespaces of what it is made from`;
  - in `ConfigReadTest`, `a secret file whose text the parser refuses is a problem in the words of the parser's phrase`;
  - in `ConfigEventsTest`, `each list of keys is cut at 4096 characters, its mark included`;
  - in `BotConfigLoadTest`, `the library's keys are the same schema at every call`;
  - in `ConfigNamesDeterministicTest`:
    - `a variable is under the prefix in any case`;
    - `a property is under the prefix in lower case only`;
    - `a key is set by one variable, and a secret by two`;
    - `a key's name is accepted or refused by its grammar`;
  - in `ConfigFilesIntegrationTest`:
    - `a properties file with a broken escape is a problem that names it and holds none of its text`;
    - `inputs of a prefix alone hold the environment of the process`.

  Two of the plan's cases check more. `a shard range is read with its total` also reads the range by its name in the
  properties file, and `the inputs are copied` also changes the map of the properties. The KDoc of `ConfigGatingTest` and of
  `ConfigNamesDeterministicTest` covers their further cases.
- **Reasoning:** with the plan's seven gating cases, a change that warns of a reserved namespace, accepts a wrong schema or
  no longer reads a real file would pass the gating set. The four cases on names hold the rules by themselves, which the
  plan's cases meet only through a schema or a read. Each of the others holds a promise of the KDoc or a path of the code
  that no case of the plan meets.
- **What that part of the plan was based on:** nothing outside the plan. The behaviours are those of
  [plan §5](plan.md#5-design).
