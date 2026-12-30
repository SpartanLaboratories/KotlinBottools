# The open command classes: as built

## Header / Association

- **Covers:**
  [SpartanLaboratories/KotlinBottools#112](https://github.com/SpartanLaboratories/KotlinBottools/issues/112),
  *"Phase 3 · 3 — The open command classes: groups, leaves and the one-function command"*, a sub-issue of
  [#5](https://github.com/SpartanLaboratories/KotlinBottools/issues/5).
- **Plan:** [`plan.md`](plan.md). The version that the work began with is
  [`superseded/plan-2026-12-30.md`](superseded/plan-2026-12-30.md). **Parent design:** unit `command-classes` of
  [`../architecture.md`](../architecture.md) ([§13.1](../architecture.md#131-the-units), row 3), with the system it
  implements in [§7.3](../architecture.md#73-the-open-command-classes).
- **Consequences:** [`consequences.md`](consequences.md) holds what the change leaves behind: the known gaps, the
  outcome of the assumptions, and the follow-ups.
- **Research:** none of its own. The plan rests on the phase's, [`../research/README.md`](../research/README.md), above
  all on [`open-command-classes-in-kotlin.md`](../research/open-command-classes-in-kotlin.md) and
  [`two-definition-styles.md`](../research/two-definition-styles.md).
- **What this document is:** what the change built and what it measured on its branch,
  `feat/issue-112-command-classes`, before the landing. Each part names the plan sections it is built to.

---

## 1. What was built

Everything is at version `1.0.0-SNAPSHOT`. Nothing is published.

- **The root and the three bases,** in `command.definition` ([plan §5.2](plan.md#52-the-root-and-the-three-bases) to
  [§5.4](plan.md#54-the-handler), [§6.1](plan.md#61-commanddefinitioncommandkt) to
  [§6.3](plan.md#63-commanddefinitionleafcommandkt)): `Command`, which only the library's own classes extend directly;
  `GroupCommand`; and `LeafCommand` and `GuildLeafCommand`, each with one handler for a subclass to write.
- **The command made from one function** ([plan §5.5](plan.md#55-the-command-made-from-one-function),
  [§6.4](plan.md#64-commanddefinitionfunctioncommandkt)): `FunctionCommand`.
- **The way of a class into a tree** ([plan §5.6](plan.md#56-a-command-as-a-part-and-the-freeze),
  [§6.5](plan.md#65-the-landed-files-of-commanddefinition)): a class is a `CommandPart` over the same record that a
  builder's block writes to, and hands that record over when the tree is built. `ScopeRecord.record` is the one function
  that landed code gains, and the freeze has no rule for a class.
- **The guard of the members** ([plan §5.7](plan.md#57-the-closed-member-set-and-its-guard),
  [§6.7](plan.md#67-bottools-corebuildgradlekts)): `OpenCommandClassesGatingTest` compares the blocks of the open
  classes in the ABI dump with those written in the test. The dump is an input of the module's `Test` tasks.
- **Both styles in step** ([plan §5.8](plan.md#58-both-styles-in-step)): `DefinitionStylesTest` writes each feature in a
  block and as a class, and compares what the nodes show.
- **The rule on the order of declarations** ([plan §5.9](plan.md#59-the-order-of-declarations),
  [§6.6](plan.md#66-storagestoredtextkt), [§6.8](plan.md#68-the-detekt-configuration-and-its-copy)): detekt's
  `PropertyUsedBeforeDeclaration` is on for every source of every module. The one place that it reported, in
  `StoredText.kt`, is in order.
- **The protected members in the API reference** ([plan §5.10](plan.md#510-the-api-reference),
  [§6.9](plan.md#69-the-convention-of-build-logic)): the convention of `build-logic` has Dokka document them in every
  module.
- **The tests** ([plan §8](plan.md#8-the-tests)), listed in [§3.2](#32-the-test-classes).
- **The ABI dump** ([plan §6.11](plan.md#611-the-abi-dump-and-the-version)), regenerated. Its 30 new lines are the
  plan's, and [`consequences.md` §1](consequences.md#1-published-artifacts) says what they add.
- **The documents** ([plan §6.10](plan.md#610-readme-changelog-and-contributing), [§7](plan.md#7-documentation-impact)):
  the README, the changelog, the contributing guide, and the dated notes on the consequences of #111 and on the phase
  design.
  [`consequences.md` §2](consequences.md#2-blast-radius) says what changes in each. [`bluf-files/`](bluf-files/) has a
  brief of each file of the change.
- **The commits** ([plan §10](plan.md#10-version-control)), of which the plan proposes no sequence: the plan and the
  briefs have commits of their own. `feat(core): add command classes` holds what stages s1 to s3 of
  [plan §5.12](plan.md#512-stages) write, `build: refuse a property read above its declaration` what s4 writes,
  `build: document protected members in the API reference` what s5 writes, and `docs: describe command classes` the
  three documents of s6. The last edits of KDoc and comments, in four main files and four test classes, change no
  signature, no behaviour and no assertion.

The code of the main files is the plan's listings. The KDoc of the classes says more than the plan has it say
([Deviations](#the-kdoc-of-the-classes-says-more)).

---

## 2. Acceptance

| Acceptance criterion ([plan §1](plan.md#1-requirements)) | Result |
|---|---|
| The classes behave as plan §5 states, and each behaviour has a test in plan §8; what is not automated is named in plan §8.7 | Met: every case that plan §8 lists is written and passes |
| `./gradlew :bottools-core:check` passes with the dump of plan §6.11 | Met: `apiCheck` passes on the regenerated dump |
| The aggregated API reference holds a page for each protected member of the bases | Met: eight pages, for `add` and `settings` of the three bases and for `handle` of the two leaves |
| `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` carry the text of plan §6.10 | Met |

No criterion of the phase is this unit's to meet
([phase design §13.3](../architecture.md#133-which-unit-meets-which-criterion)). The one on overlapping invocations of
one definition, in the nonfunctional set, is `fake-context`'s (#122).

---

## 3. Measurements

### 3.1 The verification runs

The commands of [plan §8.7](plan.md#87-what-to-run-r-1025). Every one passed, and the checks of the two modules and the
API reference passed again once the last KDoc of the classes was written.

| Command | Result |
|---|---|
| `./gradlew :bottools-core:check` | the `test` task ran 1020 tests in 146 classes, with no failure and no skip: gating 82, component 719, deterministic 158, integration 26, nonfunctional 35. Before the change it ran 984 in 140. `apiCheck`, the four detekt tasks, Dokka and the checks of what is published pass |
| `./gradlew :bottools-core:gatingTest :bottools-core:componentTest` | each new class has its result file under its own set |
| `./gradlew :bottools-data-sqlite:check` | 40 tests in 3 classes; before the change, 39 in 2 |
| `./gradlew detektMain detektTest detektTestFixtures` | reports nothing in any module |
| `./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar dokkaGeneratePublicationHtml verifyDocsAggregate` | passes with no warning; the aggregated reference has the pages of the five classes, and 14 pages for protected members, eight of them the three bases' |
| `./gradlew -p build-logic test integrationTest e2eTest nonfunctionalTest` | 177 tests in 26 classes: component 39, deterministic 14, gating 36, integration 55, end-to-end 17, nonfunctional 16. Before the change, 170 in 25. The run took 6 min 53 s |

The one test of `bottools-stats` passes on the same sources, and nothing of this change is in it. The other modules have
no test.

### 3.2 The test classes

Eight new classes hold 38 tests, and five landed ones gain six:

| Module | Set | New classes, with their number of tests | Landed classes that gain tests |
|---|---|---|---|
| `bottools-core` | gating | `OpenCommandClassesGatingTest` (1) | `CommandDefinitionGatingTest`, from 5 to 6 |
| | component | `CommandTest` (8), `LeafCommandTest` (6), `GroupCommandTest` (5), `FunctionCommandTest` (2), `DefinitionStylesTest` (10) | `DefinitionSurfaceTest`, from 3 to 4 |
| | nonfunctional | — | `CommandDefinitionNonFunctionalTest`, from 3 to 5 |
| `bottools-data-sqlite` | integration | `CommandClassesLinkageTest` (1) | — |
| `build-logic` | gating | — | `RootScriptsAgreementGatingTest`, from 19 to 20 |
| | integration | `DetektPropertyUsedBeforeDeclarationIntegrationTest` (5) | — |
| | end-to-end | — | `DokkaAggregationEndToEndTest`, from 3 to 4 |

The six new classes of `bottools-core` took between 0.2 s and 0.3 s of the `test` task in two runs.
`CommandDefinitionNonFunctionalTest` took between 3.6 s and 8.8 s, most of it in the case where eight threads, in each
of 100 rounds, build a tree of each of 1000 commands that they share.
`DetektPropertyUsedBeforeDeclarationIntegrationTest` runs its nested builds in 33 s. No support file is new.

---

## Deviations

The code, the ABI dump, the build, the README, the changelog and the contributing guide are as [the plan](plan.md)
states them. The KDoc of the classes and the comments of four test classes say more; those are the first two entries.
The other two say where the build left the version of the plan that the work began with,
[`superseded/plan-2026-12-30.md`](superseded/plan-2026-12-30.md): more tests, and what a test of another module shows.
[`plan.md`](plan.md) states both as they are built.

### The KDoc of the classes says more

- **Departs from:** [plan §7](plan.md#7-documentation-impact), what the KDoc of the classes and of their functions
  states.
- **As built:**
  - `Command`: "Once a definition that holds it has been built, it takes nothing more. That is also so when the
    definition was refused, except for a command that a fault of depth cut off, which stays open." The plan has the
    first sentence alone, of a tree.
  - `add` of the three bases throws `IllegalStateException` "if a definition that holds the group has been built, even
    one that was refused", in the leaves "the command", and points to `Command` for the one exception. The plan has it
    throw once a tree that holds the group, or the command, has been built.
  - `GroupCommand`, `LeafCommand`, `GuildLeafCommand` and `FunctionCommand` have a paragraph more: nothing is checked
    before the definition is built, so a fault of the definition throws nothing while the class is constructed, and
    building the tree reports it in a `CommandDefinitionFailure`.
  - `FunctionCommand` has the paragraph on one instance and many invocations too, which the plan gives to the two
    leaves. There it also names a variable that the handler captures.
  - `handle` of the two leaves, and the parameter `handler` of `FunctionCommand`, say that what the handler throws, a
    cancellation included, passes unchanged to what runs the command.
- **Reasoning:** a consumer reads the API reference without the plan. Each addition is a behaviour that
  [plan §5.3](plan.md#53-what-a-subclass-states-and-where) to
  [§5.6](plan.md#56-a-command-as-a-part-and-the-freeze) state, or follows from one, and none contradicts plan §7.
- **What that part of the plan was based on:** the phase design's
  [§7.3](../architecture.md#73-the-open-command-classes), by which `add` and `settings` throw after the freeze and a
  faulty class is a violation at the freeze; and the phase's research on the classes,
  [F8](../research/open-command-classes-in-kotlin.md#f8-keeping-invocation-data-off-the-shared-object), by which the
  KDoc states that nothing of one invocation stays in a property.

### The comments of four test classes say more

- **Departs from:**
  - [plan §8.3](plan.md#83-component-set), the KDoc of `DefinitionStylesTest`, a comment of its listing, and a case of
    `GroupCommandTest`;
  - [plan §8.4](plan.md#84-integration-and-nonfunctional-sets), the KDoc of the two other classes.
- **As built:**
  - `CommandClassesLinkageTest`: the KDoc ends "No handler runs here: the test covers defining the classes and building
    their tree from another module."
  - `DefinitionStylesTest`: the KDoc reads "Each test of a feature writes it with the builder and as a class, and the
    nodes of both show the same. A feature that both styles can state has its test here. One more test, written with the
    builder alone, holds the comparison itself." The comment on how a node is read adds that a getter with a `$` in its
    name is that of an internal member, and that `getClass` is no property.
  - `CommandDefinitionNonFunctionalTest`: the KDoc ends "so no case has several write one builder or one command that is
    still open."
  - `GroupCommandTest`: a comment stands over the class that suppresses `PropertyUsedBeforeDeclaration`. It says that
    the property is read above its declaration on purpose, because the case pins the exception that such a read gives.
- **Reasoning:** each says exactly what its case or its line covers. The control of `DefinitionStylesTest` writes
  nothing as a class. In the nonfunctional class, eight threads do write to one command, once a tree holds it.
- **What that part of the plan was based on:** nothing outside the plan.

### The tests go beyond the list the work began with

- **Departs from,** in [the version of the plan that the work began with](superseded/plan-2026-12-30.md):
  - [§8.2](superseded/plan-2026-12-30.md#82-gating-set), with a gating case that has no server-only command;
  - [§8.3](superseded/plan-2026-12-30.md#83-component-set), with 7, 5 and 1 cases in `CommandTest`, `LeafCommandTest`
    and `FunctionCommandTest`, and the names of nine cases of `DefinitionStylesTest`;
  - [§8.6](superseded/plan-2026-12-30.md#86-sets-this-change-does-not-use-and-the-count), by which the nonfunctional set
    is not used and `bottools-core` gains 31 cases, 19 of them in stage s1
    ([§5.12](superseded/plan-2026-12-30.md#512-stages)).
- **As built:** five further cases, a fuller gating case and nine other names. They stand in
  [plan §8.2](plan.md#82-gating-set) to [§8.4](plan.md#84-integration-and-nonfunctional-sets), and
  [§3](#3-measurements) has the counts.
  - `CommandTest`: `a server-only leaf takes options and settings until a tree holds it, and none after`;
  - `LeafCommandTest`: `a cancellation passes through the handler`;
  - `FunctionCommandTest`: `an option given twice is a violation of the definition`, which its KDoc names too;
  - `CommandDefinitionNonFunctionalTest`, a landed class of the nonfunctional set:
    - `a write to a command that a tree holds is refused from every other thread`;
    - `trees built by many threads can hold one command, and each has all of it`;
  - `CommandDefinitionGatingTest`: the definition of the case
    `a definition written as classes freezes to its paths, and a handler reads its option` has a server-only command
    too, and the case shows that it alone of the three leaves is one;
  - `DefinitionStylesTest`: what each case does is that version's, and nine have other names:

    | Plan | As built |
    |---|---|
    | `a name and a description` | `a name and a description are the same in both styles` |
    | `options, in order` | `options stand in the same order in both styles` |
    | `the settings of a leaf` | `a leaf has the same settings in both styles` |
    | `a server-only command, with an option and settings` | `a server-only command has the same option and settings in both styles` |
    | `a command made from one function` | `a command made from one function is the same as its block` |
    | `a handler, by running it` | `a handler does the same in both styles` |
    | `the handler of a server-only command, by running it` | `the handler of a server-only command does the same in both styles` |
    | `a group with commands, groups and parts, in order` | `a group has the same commands, groups and parts, in the same order, in both styles` |
    | `the settings of a group, with what its commands take of them` | `the settings of a group, and what its commands take of them, are the same in both styles` |

- **Reasoning:** each further case holds a behaviour that [plan §5](plan.md#5-design) states and that no case showed.
  - `GuildLeafCommand` repeats the few lines of `LeafCommand`, so a test of the one does not show a fault in the other.
    With no server-only command in the gating case, such a fault would pass that set.
  - A cancellation passes through the handler ([plan §5.4](plan.md#54-the-handler)), and an option given twice throws
    nothing in the constructor of `FunctionCommand`
    ([plan §5.14](plan.md#514-error-handling-signature-by-signature)).
  - The classes promise two things to threads ([plan §5.14](plan.md#514-error-handling-signature-by-signature)): trees
    built from several threads can hold one instance, and a late write is refused from any thread.
  - A name that states what has to hold says what broke when the case fails.
- **What that part of the plan was based on:** nothing outside the plan. The behaviours are the phase design's
  ([§7.3](../architecture.md#73-the-open-command-classes)) and those of plan §5.

### No handler of another module's class runs yet

- **Departs from,** in [the version of the plan that the work began with](superseded/plan-2026-12-30.md):
  [§5.11](superseded/plan-2026-12-30.md#511-tiers-and-linkage), by which `CommandClassesLinkageTest` shows core calling
  the `handle` of a class that another module compiled.
- **As built:** the test builds a tree of such classes and runs no handler, as
  [plan §5.11](plan.md#511-tiers-and-linkage) and [§8.4](plan.md#84-integration-and-nonfunctional-sets) state. The
  component tests of core run the handlers of classes of their own, which are compiled apart from the bases too.
  [`consequences.md` §4](consequences.md#4-sibling-units-and-neighbouring-issues) says who runs the first handler of
  another module.
- **Reasoning:** a leaf gives its handler to core alone. The function that a node holds is `internal`, and what calls it
  in a test is a helper in core's own test sources.
- **What that part of the plan was based on:** the phase design's
  [§7.3](../architecture.md#73-the-open-command-classes), by which no node exposes the instance, and its
  [§7.17](../architecture.md#717-the-fake-context-and-the-tests), by which another module's tests run their commands
  through the fake context; and the phase's research, by which
  [the tree keeps data and a function](../research/two-definition-styles.md#62-the-tree-keeps-data-and-a-function).
