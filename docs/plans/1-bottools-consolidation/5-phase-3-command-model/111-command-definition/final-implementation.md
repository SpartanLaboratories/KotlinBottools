# Command definitions: as built

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#111](https://github.com/SpartanLaboratories/KotlinBottools/issues/111),
  *"Phase 3 · 2 — Command definitions: one description, the builder's scope, parts and the freeze"*, a sub-issue of
  [#5](https://github.com/SpartanLaboratories/KotlinBottools/issues/5).
- **Plan:** [`plan.md`](plan.md). **Parent design:** unit `command-definition` of [`../architecture.md`](../architecture.md)
  ([§13.1](../architecture.md#131-the-units), row 2), with the system it implements in
  [§7.2](../architecture.md#72-definitions) and the declared value of [§7.5](../architecture.md#75-access).
- **Consequences:** [`consequences.md`](consequences.md) holds what the change leaves behind: the known gaps, the outcome
  of the assumptions, and the follow-ups.
- **Research:** none of its own. The plan rests on the phase's findings,
  [`../research/README.md`](../research/README.md), and on those on the shape of an idiomatic Kotlin API,
  [`../../research/idiomatic-kotlin-api-shape.md`](../../research/idiomatic-kotlin-api-shape.md), and on Discord's rules,
  [`../../research/discord-platform-rules.md`](../../research/discord-platform-rules.md).
- **What this document is:** what the change built and what it measured on its branch,
  `feat/issue-111-command-definition`, before the landing. Each part names the plan sections it is built to.

---

## 1. What was built

Everything is at version `1.0.0-SNAPSHOT`. Nothing is published.

- **The words of an invocation,** in `command` ([plan §5.2](plan.md#52-the-shared-vocabulary),
  [§6.2](plan.md#62-commandcommandpathkt) to [§6.6](plan.md#66-commandacknowledgementkt)): `CommandPath`, `Invocation`,
  `InvocationLocation`, `Visibility` and `Acknowledgement`.
- **`Access`,** in `command.access` ([plan §5.3](plan.md#53-access-as-a-declared-value),
  [§6.7](plan.md#67-commandaccessaccesskt)): who may run a command, as a value with a level and a lock. Two of them
  combine to the stricter level, locked when either is.
- **What a handler receives,** in `command.context` ([plan §5.4](plan.md#54-what-a-handler-receives),
  [§6.8](plan.md#68-commandcontextcommandcontextkt) to [§6.10](plan.md#610-commandcontextboundargumentskt)):
  `CommandContext` and `GuildCommandContext`, and the internal holder of the values bound for one invocation.
- **The scopes and a node's settings,** in `command.definition`
  ([plan §5.5](plan.md#55-the-scopes-and-a-nodes-settings), [§6.11](plan.md#611-commanddefinitioncommandscopekt) to
  [§6.13](plan.md#613-commanddefinitionleafscopekt)): `CommandScope`, `GroupScope`, `ContributionScope` and `LeafScope`,
  with `NodeSettings` for every node and `LeafSettings` for a leaf. The internal records behind them
  ([§6.20](plan.md#620-commanddefinitionsealkt) to [§6.23](plan.md#623-commanddefinitionleaffunctionkt)) hold what a
  definition states, and a seal closes them.
- **Ready-made parts** ([plan §5.6](plan.md#56-a-ready-made-part), [§6.14](plan.md#614-commanddefinitioncommandpartkt)):
  `CommandPart`, mounted with `add` wherever commands are declared.
- **The builder** ([plan §5.7](plan.md#57-contributions-and-the-builder),
  [§6.15](plan.md#615-commanddefinitioncommandtreebuilderkt)): `CommandTreeBuilder`, which takes each plugin's commands as
  a contribution, and `commandTree`.
- **The freeze** ([plan §5.8](plan.md#58-the-freeze-and-its-rules),
  [§6.18](plan.md#618-commanddefinitioncommandviolationkt), [§6.19](plan.md#619-commanddefinitioncommanddefinitionfailurekt),
  [§6.24](plan.md#624-commanddefinitionexpandeddefinitionkt) to [§6.27](plan.md#627-commanddefinitionfreezekt)): the parts
  run, the settings of each node are resolved, the command model's own rules are applied, and the result is the tree, or a
  `CommandDefinitionFailure` with a `CommandViolation` for each fault found.
- **The tree** ([plan §5.9](plan.md#59-the-tree), [§6.16](plan.md#616-commanddefinitioncommandtreekt),
  [§6.17](plan.md#617-commanddefinitioncommandnodekt)): `CommandTree`, with its groups and leaves as `CommandNode`s, and
  the internal table of its nodes by their path.
- **The marker `BotToolsDsl`,** in `annotation` ([plan §5.5](plan.md#55-the-scopes-and-a-nodes-settings),
  [§6.1](plan.md#61-annotationbottoolsdslkt)), which the scopes, the settings, the builder and the contexts carry.
- **The tests** ([plan §8](plan.md#8-the-tests)), listed in [§3.2](#32-the-test-classes).
- **The ABI dump** ([plan §6.29](plan.md#629-the-abi-dump-and-the-version)), regenerated. Its new lines are the plan's, and
  [`consequences.md` §1](consequences.md#1-published-artifacts) says what they add.
- **The documents** ([plan §6.28](plan.md#628-readme-changelog-and-contributing), [§7](plan.md#7-documentation-impact)):
  the README, the changelog, the contributing guide, and the five dated notes on the two designs and on the consequences
  of #110. [`consequences.md` §2](consequences.md#2-blast-radius) says what changes in each.
  [`bluf-files/`](bluf-files/) has a brief of each file of the change.
- **The commits** ([plan §10](plan.md#10-version-control)), of which the plan proposes no sequence: the plan and the
  briefs come first. `feat(core): add command definitions` holds what stages s1 to s3 of [plan §5.11](plan.md#511-stages)
  write. The rules, the ready-made parts, the tests of stage s6 and the repository's documents follow in a commit each,
  and after them the further test cases. The last edits of comments, KDoc and region markers, in five main files, five
  test classes and the two support files, change no signature, no behaviour and no assertion.

The code of the 27 main files and of the two support files is the plan's listings. Two main files hold more line comments,
and the support files a fuller KDoc ([Deviations](#more-comments-than-the-listings)).

---

## 2. Acceptance

| Acceptance criterion ([plan §1](plan.md#1-requirements)) | Result |
|---|---|
| The types and the functions behave as plan §5 states, and each behaviour has a test in plan §8; what is not automated is named in plan §8.6 | Met: every case plan §8 lists is written and passes, with 17 more ([Deviations](#the-tests-go-beyond-the-plans-list)) |
| `./gradlew :bottools-core:check` passes with the dump of plan §6.29 | Met: `apiCheck` passes on the regenerated dump |
| `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` carry the text of plan §6.28 | Met |

The phase's criterion that the validator is a pure function, in the component set
([phase design §13.3](../architecture.md#133-which-unit-meets-which-criterion)), is met for the command model's own rules.
Each of the eight is a function of the definition alone, and `DefinitionRulesTest` has a case or more for it.

---

## 3. Measurements

### 3.1 The verification runs

The commands of [plan §8.6](plan.md#86-what-to-run-r-1025), with the tasks of the integration and the nonfunctional set
beside the three the plan names, run on the final sources. Every one passed.

| Command | Result |
|---|---|
| `./gradlew :bottools-core:check` | the `test` task ran 984 tests in 140 classes, with no failure and no skip; before the change it ran 867 in 121. `apiCheck`, the four detekt tasks, Dokka and the checks of what is published pass |
| `./gradlew :bottools-core:gatingTest :bottools-core:componentTest :bottools-core:deterministicTest :bottools-core:integrationTest :bottools-core:nonfunctionalTest` | gating 80 tests, component 687, deterministic 158, integration 26, nonfunctional 33; each new class has its result file under its own set |
| `./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate` | passes; the umbrella's sources jar holds the 27 new files, and the root API reference has a page for each of the four packages, for each of their 20 public types, for `commandTree` and for `BotToolsDsl` |

The suites of the two other modules that have tests, `bottools-data-sqlite` (39 tests in 2 classes) and `bottools-stats`
(1 in 1), pass on the same sources. Nothing of this change is in either.

### 3.2 The test classes

Nineteen new classes hold 117 tests:

| Set | New classes, with their number of tests |
|---|---|
| gating | `CommandDefinitionGatingTest` (5) |
| component | `CommandPathTest` (5), `InvocationLocationTest` (3), `AcknowledgementTest` (3), `AccessTest` (3), `BoundArgumentsTest` (6), `CommandContextGateTest` (1), `CommandScopeTest` (6), `NodeSettingsTest` (9), `DefinitionRulesTest` (16), `CommandTreeBuilderTest` (8), `CommandTreeTest` (4), `CommandDefinitionFailureTest` (5), `CommandPartTest` (19), `DefinitionSurfaceTest` (3), `BotToolsDslTest` (2) |
| deterministic | `AccessCombinationDeterministicTest` (2), `DefinitionTextsDeterministicTest` (14) |
| nonfunctional | `CommandDefinitionNonFunctionalTest` (3) |

Together they took between 0.6 s and 0.7 s of the `test` task in two runs, about half of it in the nonfunctional class,
where eight threads close 10,000 seals a hundred times over. Ten of them use the new support file `Definitions.kt`, and
three of those `TypedInvocation.kt` too. No landed class changes.

---

## Deviations

The code of the main files and of the support files, the ABI dump, the README, the changelog and the contributing guide are
as [the plan](plan.md) states them. Two main files hold three line comments each beyond their listings, and the two
support files a fuller KDoc; the tests hold 17 cases more than [plan §8](plan.md#8-the-tests) lists; and 13 of the
plan's cases have other names.

### More comments than the listings

- **Departs from:**
  - [plan §7](plan.md#7-documentation-impact), by which the sources carry the line comments of the listings, and so the
    listings of [§6.25](plan.md#625-commanddefinitionexpansionkt) and
    [§6.26](plan.md#626-commanddefinitiondefinitionruleskt);
  - [plan §8.1](plan.md#81-shared-support), the KDoc of the two support files.
- **As built:**
  - `Expansion.kt` has three comments more: why the scope of a part closes even when `declare` throws, why there are
    three levels, and what the bound on nested parts stops.
  - `DefinitionRules.kt` has three more: the margin the longest deadline leaves under Discord's 3 seconds, that a stable
    sort keeps the faults at one place in the order of the rules, and that `add` gives `false` for an option name already
    seen.
  - In `Definitions.kt` and `TypedInvocation.kt`, the KDoc of the class and of the functions names each parameter,
    receiver and result, and says what makes the test fail.
- **Reasoning:** each further comment gives a reason or a fact that its line does not show. Ten test classes use the
  support files, so their KDoc says what a caller has to know.
- **What that part of the plan was based on:** nothing outside the plan.

### The tests go beyond the plan's list

- **Departs from:**
  - [plan §8.2](plan.md#82-gating-set), with three gating cases and a KDoc for them;
  - [plan §8.3](plan.md#83-component-set), with fourteen component classes and 81 cases;
  - [plan §8.5](plan.md#85-sets-this-change-does-not-use-and-the-count), by which the nonfunctional set is not used and the
    change adds 100 cases in 17 classes.
- **As built:** 17 further cases, five of them in two further classes. [§3](#3-measurements) has the counts.
  - `CommandDefinitionGatingTest`, 5 where the plan has 3:
    - `a command cannot open the locked group it stands in`;
    - `a built definition refuses a further write`;
  - `BoundArgumentsTest`, 6 where the plan has 5:
    - `a required option whose binding failed throws the failure it holds`;
  - `NodeSettingsTest`, 9 where the plan has 8:
    - `a visibility reaches a leaf through a group that states none`;
  - `DefinitionRulesTest`, 16 where the plan has 13:
    - `each later node of a name is reported, and names the plugin of the first`;
    - `names that differ in case are two names`;
    - `a fault of no command stands before the nodes of its contribution, which are still checked`;
  - `CommandPartTest`, 19 where the plan has 14:
    - `a part's commands take the access and the visibility of the group it is mounted in`;
    - `a part mounted twice in one scope declares its names twice`;
    - `a part that runs too deep leaves none of its commands behind`;
    - `a part that mounts itself twice stops at the first run too deep`;
    - `a scope kept by a part that threw takes nothing more`;
  - `BotToolsDslTest`, a further component class in `annotation`, with 2:
    - `is a DSL marker`;
    - `has binary retention`;
  - `CommandDefinitionNonFunctionalTest`, a nonfunctional class in `command.definition`, with 3:
    - `a write after the build is refused from every other thread`;
    - `many threads read one tree and see the same nodes`;
    - `of many threads that close one seal, exactly one finds it open`.

  The KDoc of `CommandDefinitionGatingTest` covers its five cases.
- **Reasoning:** each case but the two gating ones holds behaviour that [plan §5](plan.md#5-design),
  [§9](plan.md#9-risks-and-edge-cases) or a KDoc states and that no case of the plan shows.
  - With the plan's three gating cases, a change that lets a command open a locked group, or a built definition take more,
    would pass the gating set. A mistake in either would cost the most.
  - Without the case on a mounted part's access, a part could stand open in a locked group and every test would pass.
  - A part that mounts itself twice is run 16 times. Were every mount run before the cut, it would be 65535 times, with
    the same violation at the end.
  - Neither the compiler nor the ABI dump notices when `@DslMarker` goes, and the marker's two siblings in `annotation`
    each have a class of their own.
  - Plan §8.5 leaves the nonfunctional set out because nothing runs invocations side by side. The tree and the seal still
    promise something to threads: a tree is shared freely, and a late write is refused from any thread. No case has several
    threads write one builder, which plan §9 does not support.
- **What that part of the plan was based on:** nothing outside the plan. The behaviours are the phase design's
  ([§7.2](../architecture.md#72-definitions)) and those of plan §5. The phase's nonfunctional criterion, on invocations
  that overlap, is still `fake-context`'s to meet
  ([§13.3](../architecture.md#133-which-unit-meets-which-criterion)).

### One case of the rules has another name

- **Departs from:** [plan §8.3](plan.md#83-component-set), the case `a deadline that is not above zero or is above 2.5
  seconds is reported` of `DefinitionRulesTest`.
- **As built:** `a deadline that is not above zero or is above two and a half seconds is reported`. What the case does and
  asserts is the plan's.
- **Reasoning:** the name of a method cannot hold a full stop on the JVM, so the plan's name does not compile.
- **What that part of the plan was based on:** nothing outside the plan.

### The cases of the messages have other names

- **Departs from:** [plan §8.4](plan.md#84-deterministic-set), the names of twelve of the fourteen cases of
  `DefinitionTextsDeterministicTest`.
- **As built:** what each case does and asserts is the plan's. The names are:

  | Plan | As built |
  |---|---|
  | `parts nested too deep` | `parts nested too deep are reported with the depth that is taken` |
  | `a group at the third level` | `a group at the third level is reported with what can stand there` |
  | `an empty group` | `an empty group is reported as holding no command` |
  | `a repeated option` | `a repeated option is named` |
  | `a greedy option that is not last` | `a greedy option that is not the last is named and told where it has to stand` |
  | `a refused default` | `a refused default names the option and leaves the value out` |
  | `no handler` | `a missing handler is reported` |
  | `two handlers` | `a second handler is reported` |
  | `a deadline out of bounds` | `a deadline out of bounds is reported with the bounds` |
  | `a failure of one problem` | `a failure of one problem names its command and plugin` |
  | `a failure of several problems` | `a failure of several problems counts them and gives each a line` |
  | `a failure of a problem of no command` | `a failure of a problem of no command names the plugin alone` |

- **Reasoning:** a name that states what the message does says what broke when the case fails.
- **What that part of the plan was based on:** nothing outside the plan.
