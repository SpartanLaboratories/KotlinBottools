# Registration: as built

## Header / Association

- **Covers:**
  [SpartanLaboratories/KotlinBottools#113](https://github.com/SpartanLaboratories/KotlinBottools/issues/113),
  *"Phase 3 · 4 — Registration: Discord's rules as violations, and the projection to JDA's command data"*, a sub-issue
  of [#5](https://github.com/SpartanLaboratories/KotlinBottools/issues/5).
- **Plan:** [`plan.md`](plan.md). **Parent design:** unit `command-registration` of
  [`../architecture.md`](../architecture.md) ([§13.1](../architecture.md#131-the-units), row 4), with the system it
  implements in [§7.4](../architecture.md#74-registration).
- **Consequences:** [`consequences.md`](consequences.md) holds what the change leaves behind: the known gaps, the
  outcome of the assumptions, and the follow-ups.
- **Research:** none of its own. The plan rests on the phase's, [`../research/README.md`](../research/README.md), above
  all on [`testing-without-discord.md`](../research/testing-without-discord.md), and on
  [Discord's rules for application commands](../../research/discord-platform-rules.md#31-application-commands).
- **What this document is:** what the change built and what it measured on its branch,
  `feat/issue-113-command-registration`, before the landing. Each part names the plan sections it is built to.

---

## 1. What was built

Everything is at version `1.0.0-SNAPSHOT`. Nothing is published.

- **Texts without the whitespace around them** ([plan §5.2](plan.md#52-texts-without-the-spaces-around-them),
  [§6.1](plan.md#61-commandoptionchoicekt-optionspeckt-and-optionkeykt),
  [§6.2](plan.md#62-commanddefinitioncommandnodekt)): `Choice`, `OptionSpec` and `NodeFacts` each keep their text
  trimmed, so the tree, the rules, the registration and the binding of a typed word read the same one. The binding is
  unchanged, and finds a choice that was declared with whitespace around its name.
- **Discord's rules** ([plan §5.3](plan.md#53-where-the-rules-stand) to [§5.7](plan.md#57-the-options-of-a-command),
  [§6.3](plan.md#63-commanddefinitiondiscordtextskt) to [§6.6](plan.md#66-the-landed-files-of-the-freeze)): eight. They
  stand in `command.definition`, beside the model's own, because the freeze applies both lists in its one pass, the
  model's first. The phase design has them in `command.registration`, and its [§5.1](../architecture.md#51-packages)
  carries a dated note.
- **The projection** ([plan §5.8](plan.md#58-the-projection) to [§5.10](plan.md#510-an-options-data),
  [§6.7](plan.md#67-commandregistrationcommandprojectionkt)): the internal `CommandTree.toCommandData()`, in the new
  package `command.registration`, which holds the projection alone.
- **The expected files and the comparison** ([plan §5.11](plan.md#511-the-expected-files-and-the-comparison)): three
  JSON files written by hand. Each is held to the plan's three guards, and then compared with the registration after a
  round trip through JDA. The round trip holds as long as a bound or a choice of a number option is written with a
  decimal point. So the two sides are compared as the text that JDA writes, and no comparison of structures with
  numbers made alike is needed.
- **Both styles registered alike** ([plan §5.12](plan.md#512-both-styles-registered-alike)): `DefinitionStylesTest`
  also compares what each style registers, for every feature it holds.
- **The tests** ([plan §8](plan.md#8-the-tests)), listed in [§3.2](#32-the-test-classes).
- **The ABI dump** ([plan §6.9](plan.md#69-the-abi-dump-and-the-version)) is unchanged, at 1129 lines.
- **The documents** ([plan §6.8](plan.md#68-readme-changelog-and-contributing), [§7](plan.md#7-documentation-impact)):
  the README, the changelog, the contributing guide, and five dated notes in four landed documents.
  [`consequences.md` §2](consequences.md#2-blast-radius) says what changes in each.
- **The commits** ([plan §10](plan.md#10-version-control)), of which the plan proposes no sequence: the plan has one of
  its own, and so has each of the stages s1 to s4 of [plan §5.14](plan.md#514-stages). They are
  `feat(core): leave out the spaces around descriptions and choice names`,
  `feat(core): refuse a definition that Discord would refuse`,
  `feat(core): turn a command tree into the data that registers it` and
  `test(core): register both styles of a command alike`. Three more hold the last KDoc, comments and test cases, and
  change no signature and no behaviour.

---

## 2. Acceptance

| Acceptance criterion ([plan §1](plan.md#1-requirements)) | Result |
|---|---|
| The behaviour is that of plan §5, and each part of it has a test in plan §8 | Met: every case that plan §8 lists is written and passes, and three classes hold more ([Deviations](#the-tests-hold-more-than-the-plan-lists)) |
| `./gradlew :bottools-core:check` passes with the ABI dump unchanged | Met |
| Every expected file states the contexts, the installation types and the default permission of each command outright | Met: the comparison fails for a command that leaves one out |
| `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` carry the text of plan §6.8 | Met: `CONTRIBUTING.md` has it word for word, and the other two take theirs with this record, the changelog with two changes of wording ([Deviations](#the-kdoc-says-more)) |

Two criteria of the phase are met here ([phase design §13.3](../architecture.md#133-which-unit-meets-which-criterion)):
the validator as a pure function, for Discord's rules, in the component set (`DiscordRulesTest`,
`DiscordOptionRulesTest`); and the registration compared with JDA's JSON, in the deterministic set
(`RegistrationJsonDeterministicTest`).

---

## 3. Measurements

### 3.1 The verification runs

The commands of [plan §8.7](plan.md#87-what-to-run-r-1025). Every one passes.

| Command | Result |
|---|---|
| `./gradlew :bottools-core:check` | the `test` task runs 1077 tests in 153 classes, with no failure and no skip: gating 84, component 755, deterministic 175, integration 28, nonfunctional 35. Before the change it ran 1020 in 146. `apiCheck`, the four detekt tasks, Dokka and the checks of what is published pass |
| `./gradlew :bottools-core:gatingTest :bottools-core:componentTest :bottools-core:deterministicTest :bottools-core:integrationTest` | each new class has its result file under its own set |
| `./gradlew :bottools-data-sqlite:check` | 40 tests in 3 classes, as before the change |
| `./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar dokkaGeneratePublicationHtml verifyDocsAggregate` | passes with no warning; the aggregated reference has no page for `command.registration`, whose one function is internal |

### 3.2 The test classes

Seven new classes hold 52 tests, and five landed ones gain one each:

| Set | New classes, with their number of tests | Landed classes that gain a test |
|---|---|---|
| gating | `RegistrationGatingTest` (2) | — |
| component | `DiscordRulesTest` (9), `DiscordOptionRulesTest` (15), `CommandProjectionTest` (7) | `ChoiceTest`, from 3 to 4; `OptionKeyTest` and `OptionBindingTest`, from 10 to 11 each; `CommandTreeTest`, from 4 to 5; `DefinitionStylesTest`, from 10 to 11 |
| deterministic | `DiscordTextsDeterministicTest` (14), `RegistrationJsonDeterministicTest` (3) | — |
| integration | `DiscordRulesJdaIntegrationTest` (2) | — |

One case of `DefinitionRulesTest` changes, and two of its helpers stand in `Definitions.kt` now. One support file is
new, `Registrations.kt`. The new classes take about 1.5 s of the `test` task, 1.1 s of it the case that gives JDA every
character that the rules take in a name.

---

## Deviations

The code of the main files, its signatures, the rules with their order and their messages, the expected files, the ABI
dump and the contributing guide are as [the plan](plan.md) states them. The tests hold more than it lists, and the KDoc
and the comments say more.

### The tests hold more than the plan lists

- **Departs from:** a case of [plan §8.2](plan.md#82-gating-set) and one of [§8.5](plan.md#85-integration-set); and, by
  one test, the list of [§8.3](plan.md#83-component-set) and the counts of
  [§8.6](plan.md#86-sets-this-change-does-not-use-and-the-count) and of stage s2 in [§5.14](plan.md#514-stages).
- **As built:**
  - `RegistrationGatingTest`: the case `a tree becomes one slash command for each command at the top` also asserts who
    sees `movie` and where: its default permission is Manage Server, and it stands in servers alone.
  - `DiscordRulesTest` has nine cases and not eight. The ninth is
    `a choice that a parser reads counts with its name as its text, and one of a number with its digits`. A command
    with two `textOption`s and a `numberOption`, whose choices have names of 100 characters and values of one to three,
    is taken at 8,000 characters and refused at 8,001.
  - `DiscordRulesJdaIntegrationTest`, the case `JDA takes a definition that stands at every limit`: a name of 32
    characters, a description of 100 and one of the 25 text choices are of characters outside the Basic Multilingual
    Plane. Another choice has a single space as its value, where the plan gives all 25 a name and a value of 100
    characters.
- **Reasoning:** each holds something that plan §5 states and that no case showed.
  - With JDA's defaults in the place of its permission and its contexts, `movie` would be offered to everyone, in
    direct messages too ([plan §2.2](plan.md#22-outside-world-facts-this-unit-rests-on)). The gating set shows now that
    they are set.
  - A choice that a parser reads counts its name twice, and one of a number counts the number's own text
    ([plan §5.6](plan.md#56-lengths-and-the-size-of-a-command)). The plan's own case has a text and a whole number.
  - A length is a number of code points ([plan §5.6](plan.md#56-lengths-and-the-size-of-a-command)). In ASCII that is
    also the number of UTF-16 units, so only other characters show that the rules and JDA count alike.
  - The text of a choice is measured as written ([plan §5.7](plan.md#57-the-options-of-a-command)), so a single space
    is a text of one character, which JDA has to take.
- **What that part of the plan was based on:**
  [Discord's rules for application commands](../../research/discord-platform-rules.md#31-application-commands) for the
  limits and for what counts toward them, and the phase design's [§7.4](../architecture.md#74-registration) for the
  permission and the contexts.

### The KDoc says more

- **Departs from:** [plan §7](plan.md#7-documentation-impact), which has the text of the KDoc and of the dated notes;
  and the changelog's text in [§6.8](plan.md#68-readme-changelog-and-contributing), in two places. The KDoc in the code
  is the one that holds.
- **As built:**
  - What is left out around a text is "whitespace", where the plan says "spaces": at `Choice`, `OptionSpec`,
    `OptionKey.description`, `CommandNode.description` and `NodeFacts`, and in the list of `CommandTreeBuilder.build`.
    The changelog, and the dated note in the phase design's [§7.4](../architecture.md#74-registration), say it the same
    way.
  - The changelog says that a length or a range can hold nothing, and that a kind of channel is one that no server has.
    The plan's text says of all three that they can hold nothing, but a channel option that states no kind is taken.
  - The list of `CommandTreeBuilder.build` states each bound:
    - a name can also hold the marks that Thai and Devanagari write their letters with;
    - the length that a `stringOption` states starts at 0 or more and ends at 1 to 6000 characters;
    - the range that an option of numbers states lies within -9007199254740991 to 9007199254740991;
    - an option of channels states only kinds that a server has, or none;
    - of the values of choices, only those of a `stringOption` have a length to keep.
  - `CommandTree.toCommandData` has a paragraph more: a slash command can be installed in servers alone, its default
    permission is that of the least strict command in it, and it is offered in direct messages only if a command in it
    runs there and is open to everyone.
  - In `DiscordTexts.kt`, `nameProblems` gives the order of the problems, and says that a name which Discord takes has
    none; `descriptionProblem` says that the text is measured as it is given, so the whitespace around it has to be
    gone; `lengthProblem` says that the lengths are counted in `characters`; and `characters` says that an emoji put
    together from several code points is as many characters.
- **Reasoning:** a consumer reads the API reference without the plan, and finds in it every bound that a refused
  definition can have broken. `trim()` leaves out tabs, line breaks and no-break spaces too
  ([plan §5.2](plan.md#52-texts-without-the-spaces-around-them)). The internal functions are read by the units that
  build on them ([plan §11](plan.md#11-interfaces-with-sibling-units)). Everything that is added is a behaviour of
  [plan §5](plan.md#5-design).
- **What that part of the plan was based on:**
  [Discord's rules for application commands](../../research/discord-platform-rules.md#31-application-commands), and the
  phase design's [§7.4](../architecture.md#74-registration).

### The comments say more

- **Departs from:** plan [§6.3](plan.md#63-commanddefinitiondiscordtextskt),
  [§6.4](plan.md#64-commanddefinitiondiscordruleskt), [§6.5](plan.md#65-commanddefinitiondiscordoptionruleskt) and
  [§6.7](plan.md#67-commandregistrationcommandprojectionkt), which name comments of the new files, and
  [§8.3](plan.md#83-component-set), which lists what changes in `DefinitionStylesTest`.
- **As built:**
  - `DiscordTexts.kt`: with `(?U)`, JDA's pattern takes the letters, the digits and the marks of every script.
  - `DiscordRules.kt`: to Discord and JDA, the commands and groups in a group are its options, so the limit on options
    is theirs too.
  - `DiscordOptionRules.kt`: where a parser reads the values, no value is measured, because the check of the name
    measures what Discord is given; and the ends of the whole numbers stand in the message of both kinds of range,
    because they are the same and are written without an exponent.
  - `CommandProjection.kt`: the children of a group are added one at a time, so that they keep their order; the bounds
    are not stated beside choices, because a person picks one of them and each is inside the bounds; and a choice has
    no other type of value than a text or a number.
  - `DefinitionStylesTest`: the comment on its class `Leaf` reads "The class form of the command that `plainLeaf`
    declares in a block."
- **Reasoning:** each says why its line is as it is, which [plan §7](plan.md#7-documentation-impact) asks of private
  code.
- **What that part of the plan was based on:** nothing outside the plan.
