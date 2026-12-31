# Who may run a command: as built

## Header / Association

- **Covers:**
  [SpartanLaboratories/KotlinBottools#114](https://github.com/SpartanLaboratories/KotlinBottools/issues/114),
  *"Phase 3 · 5 — Who may run a command: the decision, the lock and the grants seam"*, a sub-issue of
  [#5](https://github.com/SpartanLaboratories/KotlinBottools/issues/5).
- **Plan:** [`plan.md`](plan.md). **Parent design:** unit `command-access` of
  [`../architecture.md`](../architecture.md) ([§13.1](../architecture.md#131-the-units), row 5), with the system it
  implements in [§7.5](../architecture.md#75-access).
- **Consequences:** [`consequences.md`](consequences.md) holds what the change leaves behind: the known gaps, the
  outcome of the assumption, and the follow-ups.
- **Research:** none of its own. The plan rests on the phase's, [`../research/README.md`](../research/README.md), above
  all on [`command-access.md`](../research/command-access.md).
- **What this document is:** what the change built and what it measured on its branch,
  `feat/issue-114-command-access`, before the landing. Each part names the plan sections it is built to.

---

## 1. What was built

Everything is at version `1.0.0-SNAPSHOT`. Nothing is published.

- **The question to a server's grants** ([plan §5.6](plan.md#56-the-question-to-a-servers-grants),
  [§6.1](plan.md#61-commandaccessaccessrequestkt), [§6.2](plan.md#62-commandaccessaccessgrantskt)): `AccessGrants`, with
  a default that grants nothing, and the `AccessRequest` it answers. Both stand in `command.access` and are
  Experimental.
- **The refusal** ([plan §5.4](plan.md#54-what-a-refusal-says), [§5.5](plan.md#55-the-kinds-of-refusal),
  [§6.5](plan.md#65-commandcheckdenialkt)): `Denial`, in the new package `command.check`, an open failure with one
  English text for the person refused, and its four kinds, `LevelNotMet`, `GrantUnknown`, `GuildOnly` and
  `OwnValueOnly`. `GrantUnknown` and `OwnValueOnly` are not among the kinds that the phase design's
  [§7.6](../architecture.md#76-checks-and-messages) lists, and a dated note there says so.
- **The permission of a level** ([plan §5.9](plan.md#59-the-permission-of-a-level),
  [§6.3](plan.md#63-commandaccessaccesskt), [§6.4](plan.md#64-commandregistrationcommandprojectionkt)): one mapping, on
  `AccessLevel`, which the decision, the texts of a refusal and the registration read. What is registered is the same.
- **The decision** ([plan §5.2](plan.md#52-the-order-of-the-decision),
  [§5.3](plan.md#53-where-the-decision-stands), [§5.7](plan.md#57-when-the-grants-cannot-answer),
  [§5.8](plan.md#58-another-persons-value), [§6.7](plan.md#67-commandcheckinvokerkt),
  [§6.8](plan.md#68-commandcheckaccessdecisionkt)): the internal `AccessDecision`, which says who may run a command, and
  who may read or change another person's value. It is given an `Invoker` and, for a value, a `PersonalValue`. The three
  stand in `command.check`, beside the `Denial` that the decision returns. The phase design's
  [§5.1](../architecture.md#51-packages) has the decision in `command.access`, and a dated note there says where it
  stands now.
- **The tests** ([plan §8](plan.md#8-the-tests)), listed in [§3.2](#32-the-test-classes).
- **The ABI dump** ([plan §6.6](plan.md#66-bottools-coreapibottools-coreapi)), regenerated. It grows from 1129 lines to
  1153, and the 24 new ones are the plan's, word for word.
- **The documents** ([plan §6.18](plan.md#618-contributingmd) to [§6.20](plan.md#620-changelogmd),
  [§7](plan.md#7-documentation-impact)): the README, the changelog and the contributing guide. Two
  documents outside this folder carry dated notes, which
  [the consequences, §2.3](consequences.md#23-documents-and-boards), name.
- **The commits** ([plan §10](plan.md#10-version-control)), of which the plan proposes no sequence: the plan has one of
  its own, and so has each of the stages s1 to s3 of [plan §5.11](plan.md#511-stages). They are
  `feat(core): ask a server's grants one question`, `feat(core): say in a refusal what was missing` and
  `feat(core): decide who may run a command`. Two more hold the last KDoc and comments, and change no signature and no
  behaviour.

---

## 2. Acceptance

| Acceptance criterion ([plan §1](plan.md#1-requirements)) | Result |
|---|---|
| The behaviour is that of plan §5, and each part of it has a test in plan §8 | Met: every case that plan §8 lists is written and passes, and one class holds two more ([Deviations](#the-tests-hold-more-than-the-plan-lists)) |
| Three implementations of `AccessGrants`, one that fails, one that grants everything and one that refuses everything, show that none shuts an administrator out, opens a locked command or opens anything in a direct message | Met: `AccessDecisionTest` compares each with the default, for every access and every invoker of the tests, 30 cases. None differs from it but in the five in which the grants are asked, and none of the five is an administrator, a locked command or a direct message |
| `./gradlew :bottools-core:check :bottools-data-sqlite:check` passes, and the ABI dump gains exactly the lines of plan §6.6 | Met |
| `CommandProjectionTest`, `RegistrationJsonDeterministicTest` and `RegistrationGatingTest` pass unchanged | Met |
| `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` carry the text of plan §6.18 to §6.20 | Met: `CONTRIBUTING.md` has it word for word, and the other two take theirs with this record, the changelog with one change of wording ([Deviations](#the-kdoc-says-more)) |

No criterion of the phase falls to this unit
([phase design §13.3](../architecture.md#133-which-unit-meets-which-criterion)).

---

## 3. Measurements

### 3.1 The verification runs

The commands of [plan §8.6](plan.md#86-what-to-run-r-1025). Every one passes.

| Command | Result |
|---|---|
| `./gradlew :bottools-core:check` | the `test` task runs 1118 tests in 161 classes, with no failure and no skip: gating 87, component 783, deterministic 185, integration 28, nonfunctional 35. Before the change it ran 1077 in 153. `apiCheck`, the four detekt tasks, Dokka and the checks of what is published pass |
| `./gradlew :bottools-core:gatingTest :bottools-core:componentTest :bottools-core:deterministicTest` | each new class has its result file under its own set |
| `./gradlew :bottools-data-sqlite:check` | 40 tests in 3 classes, as before the change |
| `./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar dokkaGeneratePublicationHtml verifyDocsAggregate` | passes with no warning; the aggregated reference has a page for `Denial` and for each of its kinds, and for `AccessGrants` and `AccessRequest`, and none for the internal types |

### 3.2 The test classes

Eight new classes hold 41 tests:

| Set | New classes, with their number of tests |
|---|---|
| gating | `AccessGatingTest` (3) |
| component | `AccessRequestTest` (4), `AccessGrantsTest` (3), `DenialTest` (7), `AccessDecisionTest` (14) |
| deterministic | `DenialTextsDeterministicTest` (4), `AccessDecisionDeterministicTest` (1), `PersonalValueDeterministicTest` (5) |

No landed test class changes. One support file is new, `Invokers.kt`. The new classes take about 0.7 s of the `test`
task.

---

## Deviations

The code of the main files, its signatures, the order of the decision, the texts of the refusals, the ABI dump and the
contributing guide are as [the plan](plan.md) states them. The tests hold more than it lists, and the KDoc says more.

### The tests hold more than the plan lists

- **Departs from:** the list of `AccessDecisionTest` in [plan §8.3](plan.md#83-component-set), by two cases; and with it
  the counts of [§8.5](plan.md#85-sets-this-change-does-not-use-and-the-count) and of stage s3 in
  [§5.11](plan.md#511-stages).
- **As built:** `AccessDecisionTest` has 14 cases and not 12. The two more are
  `an Error that the implementation throws passes through` and
  `an Error that the implementation returns as a failure passes through`. Each asks `mayRun` and asserts that the very
  instance the grants threw, or returned in a failure, comes out of the call.

  | Count | Plan | As built |
  |---|---|---|
  | Cases that stage s3 adds | 21 | 23 |
  | Cases that `bottools-core` gains, in eight classes | 39 | 41 |
  | Component tests of `bottools-core` | 781 | 783 |
  | Tests of its `test` task, in 161 classes | 1116 | 1118 |

- **Reasoning:** [plan §1](plan.md#1-requirements) asks for a test of each part of the design, and no case showed the
  last row of [§5.7](plan.md#57-when-the-grants-cannot-answer): an `Error` passes through and does not become a refusal.
  `SuspendCatchingTest` holds it for the helper that the decision calls, for an `Error` that is thrown, and not for the
  decision itself or for an `Error` in a failure that the grants return.
- **What that part of the plan was based on:** the phase design's [§13.1](../architecture.md#131-the-units), row 5, for
  the three implementations that the tests run, and the contract of `suspendCatching`, which never catches an `Error`.

### The KDoc says more

- **Departs from:** [plan §7](plan.md#7-documentation-impact), which has the text of the KDoc; and the changelog's
  text in [§6.20](plan.md#620-changelogmd), in one place. The KDoc in the code is the one that holds.
- **As built:**
  - `AccessGrants`:
    - An exception refuses, returned as a failure or thrown. An `Error`, thrown or held in a returned failure, is no
      refusal and passes through. The plan's text says of every failure that it refuses.
    - Each question is asked once, and a failure is not retried. The plan's text does not say so.
    - It is a caller that lists commands that asks once for each one a person does not meet, where the plan's text
      names a help page.
  - `AccessRequest.roles`: whoever makes the request leaves out `@everyone`, and it is not removed here. The plan's text
    says that it is not among the roles.
  - `AccessRequest.toString`: a sentence more, that the text holds ids that identify people.
  - `Invoker`: a sentence more, that nothing is checked or copied, so whoever makes one gives sets that do not change
    afterwards.
  - `AccessDecision`: a `@param grants`, and a diagram of the call to the grants and what comes of it. `mayRun` says of
    an exception and of an `Error` what `AccessGrants` says. The order for another person's value stands in full at
    `mayChange`, and `mayRead` refers to it, where the plan has the order at `mayRead`.
  - The changelog says of a value that holds in every server that changing it, and reading it where it is hidden, are
    its person's alone. The plan's text says that the value itself is.
- **Reasoning:** the KDoc states what the code does, and no more.
  - An `Error` passes through ([plan §5.7](plan.md#57-when-the-grants-cannot-answer)), so not every failure refuses.
  - No help page is there yet, and what is said of one holds for any caller that lists commands.
  - The constructors of `AccessRequest` ([plan §6.1](plan.md#61-commandaccessaccessrequestkt)) and of `Invoker`
    ([plan §6.7](plan.md#67-commandcheckinvokerkt)) check nothing, so neither can promise which roles it is given.
    `Invoker` copies nothing either, so a set that changes afterwards would change what the decision reads.
  - An implementation that logs a request logs data about people ([plan §9](plan.md#9-risks-and-edge-cases)), and one
    that is not asked again has to retry by itself where it wants to.
  - The call to the grants suspends and can end in five ways, which a picture shows at a glance.
  - Everything but a shown value is decided by `mayChange`, so the order stands where the code has it.
  - Anyone may read a value that is not hidden, one that holds in every server too
    ([plan §5.8](plan.md#58-another-persons-value)), so such a value is not its person's alone in everything.
- **What that part of the plan was based on:** the phase design's [§7.5](../architecture.md#75-access), for the order
  and for what a failure of the grants comes to.
