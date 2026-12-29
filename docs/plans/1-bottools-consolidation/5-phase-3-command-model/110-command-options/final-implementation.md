# Command options: as built

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#110](https://github.com/SpartanLaboratories/KotlinBottools/issues/110),
  *"Phase 3 · 1 — Command options: typed keys, their factories and the binding of one value"*, a sub-issue of
  [#5](https://github.com/SpartanLaboratories/KotlinBottools/issues/5).
- **Plan:** [`plan.md`](plan.md). **Parent design:** unit `command-options` of [`../architecture.md`](../architecture.md)
  ([§13.1](../architecture.md#131-the-units), row 1), with the system it implements in
  [§7.1](../architecture.md#71-options).
- **Consequences:** [`consequences.md`](consequences.md) holds what the change leaves behind: the known gaps, the outcome
  of the assumptions, and the follow-ups.
- **Research:** none of its own. The plan rests on the phase's findings,
  [`../research/README.md`](../research/README.md), and on those on the shape of an idiomatic Kotlin API,
  [`../../research/idiomatic-kotlin-api-shape.md`](../../research/idiomatic-kotlin-api-shape.md).
- **What this document is:** what the change built and what it measured on its branch, `feat/issue-110-command-options`,
  before the landing. Each part names the plan sections it is built to.

---

## 1. What was built

Everything is at version `1.0.0-SNAPSHOT`. Nothing is published.

- **The keys** ([plan §5.3](plan.md#53-the-keys), [§6.2](plan.md#62-optionkeykt)): `Option`, whose value is always there,
  and `OptionalOption`, whose value may be absent, with `optional`, `default` and, for an option that takes a person,
  `orInvoker`.
- **The ten factories,** eleven top-level functions ([plan §5.4](plan.md#54-the-factories),
  [§6.6](plan.md#66-optionfactorieskt)).
- **`OptionKind`, `Choice` and `MentionableId`** ([plan §5.6](plan.md#56-refinements), [§5.7](plan.md#57-ids-as-values),
  [§6.1](plan.md#61-optionkindkt), [§6.3](plan.md#63-choicekt), [§6.4](plan.md#64-mentionableidkt)): what an option's
  values are, one of the values it is limited to, and a person or a role.
- **The failures of an argument** ([plan §5.9](plan.md#59-the-failures-of-an-argument),
  [§6.5](plan.md#65-argumenterrorkt)): the sealed `ArgumentError` with its seven kinds.
- **The binding of one value,** internal ([plan §5.5](plan.md#55-text-read-by-a-parser),
  [§5.8](plan.md#58-binding-one-value), [§6.7](plan.md#67-optionspeckt) to [§6.10](plan.md#610-optionbindingkt)): one raw
  value, typed or sent, becomes the option's value or an `ArgumentError`.
- **The tests** ([plan §8](plan.md#8-the-tests)), listed in [§3.2](#32-the-test-classes).
- **The ABI dump** ([plan §6.12](plan.md#612-the-abi-dump-and-the-version)), regenerated. Its new lines are the plan's, and
  [`consequences.md` §1](consequences.md#1-published-artifacts) says what they add.
- **The documents** ([plan §6.11](plan.md#611-readme-changelog-and-contributing), [§7](plan.md#7-documentation-impact)):
  the README, the changelog, the contributing guide and the dated notes on the two designs.
  [`consequences.md` §2](consequences.md#2-blast-radius) says what changes in each.
- **The commits** ([plan §10](plan.md#10-version-control)): the plan and the two dated notes in one, and then
  `feat(core): add typed command options`. The last edits of comments, KDoc, region markers and import headers, in four
  main files and nine test files, follow in a commit of their own. They change no signature, no behaviour and no
  assertion.

The code of the main files is the plan's listings. Their KDoc says more
([Deviations](#the-kdoc-says-more-than-the-plans-text)).

---

## 2. Acceptance

| Acceptance criterion ([plan §1](plan.md#1-requirements)) | Result |
|---|---|
| The types and the functions behave as plan §5 states, and each behaviour has a test in plan §8; what is not automated is named in plan §8.8 | Met: every case plan §8 lists is written and passes, with four more ([Deviations](#more-test-cases-than-the-plan-lists)) |
| `./gradlew :bottools-core:check` passes with the dump of plan §6.12 | Met: `apiCheck` passes on the regenerated dump |
| The documents carry the text of plan §6.11 | Met |

---

## 3. Measurements

### 3.1 The verification runs

The commands of [plan §8.8](plan.md#88-what-to-run-r-1025), run on the final sources. Every one passed.

| Command | Result |
|---|---|
| `./gradlew :bottools-core:check` | the `test` task ran 867 tests in 121 classes, with no failure and no skip; before the change it ran 776 in 108. `apiCheck`, the four detekt tasks, Dokka and the checks of what is published pass |
| `./gradlew :bottools-core:gatingTest :bottools-core:componentTest :bottools-core:deterministicTest :bottools-core:integrationTest :bottools-core:nonfunctionalTest` | gating 75 tests, component 594, deterministic 142, integration 26, nonfunctional 30; each new class has its result file under its own set |
| `./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate` | passes; the umbrella's sources jar holds the ten files of `command.option`, and the root API reference has the package's page, with a page for each of its seven public types, for each factory and for `orInvoker` |

### 3.2 The test classes

Thirteen new classes hold 91 tests:

| Set | New classes, with their number of tests |
|---|---|
| gating | `OptionsGatingTest` (5) |
| component | `OptionKeyTest` (10), `OptionBindingTest` (10), `ArgumentErrorTest` (5), `ChoiceTest` (3), `MentionableIdTest` (3), `OptionsSurfaceTest` (4) |
| deterministic | `OptionNumbersDeterministicTest` (12), `OptionTextsDeterministicTest` (13), `OptionIdsDeterministicTest` (9), `ArgumentErrorTextsDeterministicTest` (10) |
| integration | `OptionsJdaIntegrationTest` (4) |
| nonfunctional | `OptionPrivacyNonFunctionalTest` (3) |

Together they took between 0.2 s and 0.3 s of the `test` task in two runs. They share one new support file,
`BoundOptions.kt`. No landed class changes.

### 3.3 What was tried by hand

No test keeps this. It was run once on the final sources, for a known gap
([`consequences.md` §5](consequences.md#5-known-gaps)):

- **A choice's text with a letter outside ASCII.** A `stringOption` with the choice `Choice("Upper", "Éa")` reads `Éa` and
  `ÉA` as that choice, and refuses `éa`. With `lowercase()` in place of `CodecSupport.asciiLowercase` where a choice's
  text is compared, `éa` is read too, and the 91 new tests still pass.

---

## Deviations

The code of the main files, the ABI dump, the README, the changelog and the contributing guide are as
[the plan](plan.md) states them. The KDoc says more; two main files and the tests' support file hold more comments than
the listings; the tests hold four cases more than [plan §8](plan.md#8-the-tests) lists; one case leaves out a kind of
failure; ten cases have other names; and the commit has another subject.

### The KDoc says more than the plan's text

- **Departs from:** [plan §7](plan.md#7-documentation-impact), what each KDoc states.
- **As built:**
  - The factories that take choices say what a person types when there are any: only the name of one, in any ASCII case, or
    its value. For `textOption` that is a text the parser reads as its value. For `stringOption` the value is matched in
    any ASCII case too.
  - `stringOption` says that a person types any text the length allows.
  - `textOption` says that the phrase is "a valid value" for a failure of the parser that is no `ValueFormatException`, and
    that an exception the parser throws is not caught.
  - `integerOption` says that `-0` is not read. `numberOption` shows the forms it reads, `5`, `0.5` and `.5`, and names
    those it does not: an exponent, a needless leading zero, and no digit after the `.`.
  - `userOption`, `roleOption` and `channelOption` show the mentions they read, and say that spaces around are ignored.
  - `channelOption` says what the kinds do: a channel Discord sends is refused when its kind is known and is not among
    them, and a typed id or mention is taken whatever the channel's kind.
  - `attachmentOption` says that the value is JDA's own `Message.Attachment`, handed on unchanged.
  - `OptionKey` says that a key holds no value of an invocation, that it is declared as a `val` with an initializer and
    never with a getter, and that one key can serve several commands. `ArgumentError` names its seven kinds. `Choice` says
    that one type serves every option that takes choices.
- **Reasoning:** a consumer reads the API reference without the plan, so what a person can type for an option, and what is
  refused, stands there. Each addition is a fact of [plan §5](plan.md#5-design) or follows from one, and none contradicts
  plan §7.
- **What that part of the plan was based on:** the phase design's [§7.1](../architecture.md#71-options), by which each option
  knows how its typed text is read, its refinements are a fixed list, and an attachment is JDA's own.

### More line comments and region markers than the listings

- **Departs from:**
  - [plan §7](plan.md#7-documentation-impact), by which the sources carry the line comments and the region markers of the
    listings, and so the listings of [§6.8](plan.md#68-optionvalueskt), [§6.10](plan.md#610-optionbindingkt) and
    [§8.1](plan.md#81-shared-support);
  - [plan §8.3](plan.md#83-component-set), the KDoc of `OptionKeyTest`.
- **As built:**
  - In `OptionValues.kt`, region markers put the ten member types in two groups. The reading of a typed number with decimals
    and the codec of whole numbers each have a comment more, and two comments are worded otherwise.
  - In `OptionBinding.kt`, a comment gives the order in which a typed text is held against the choices.
  - In `BoundOptions.kt`, the four functions have a fuller KDoc, and a comment says that the fields of `PICTURE` are
    placeholders.
  - The KDoc of `OptionKeyTest` says "whether it is required, is greedy and holds its default" where the plan has "what later
    parts read of it".
- **Reasoning:** each further comment says why a line is as it is where the line itself does not show it. `OptionValues.kt`
  is the longest file of the package, and its member types form two groups. Ten test classes share `BoundOptions.kt`, so
  the KDoc of its functions names each parameter and result. By plan §7 no KDoc names a later part.
- **What that part of the plan was based on:** nothing outside the plan.

### More test cases than the plan lists

- **Departs from:**
  - [plan §8.2](plan.md#82-gating-set), with three gating cases and a KDoc for them;
  - [plan §8.4](plan.md#84-deterministic-set), which gives `OptionTextsDeterministicTest` eleven cases;
  - [plan §8.3](plan.md#83-component-set), what one case of `MentionableIdTest` and one of `OptionKeyTest` assert;
  - [plan §8.7](plan.md#87-sets-this-change-does-not-use-and-the-count), the counts.
- **As built:** four further cases:
  - in `OptionsGatingTest`:
    - `with nothing given a default or the invoker stands in, and an optional option has no value`;
    - `an option with choices reads a choice by its name and refuses another text`;
  - in `OptionTextsDeterministicTest`:
    - `a choice's name is matched in any case of its ASCII letters alone`;
    - `a choice of zero is found by 0 and not by -0`.

  The first shows that an optional option then has no value, and not which failure says so. One case of `OptionBindingTest`
  and two of `OptionKeyTest` hold that failure to a `Missing`.

  Two of the plan's cases check more. `a person and a role of one number are not equal, nor are two ids` also compares two
  roles, and `the choices and kinds of channel given to a factory are copied` shows the copy of the choices for each of the
  five functions that take them. The KDoc of `OptionsGatingTest` covers its five cases. [§3](#3-measurements) has the counts.
- **Reasoning:** with the plan's three gating cases, a change that ignores a default, the invoker or the choices would pass
  the gating set. The two cases on choices hold stated behaviour that no case of the plan shows: the ASCII case of a name
  ([plan §5.8](plan.md#58-binding-one-value)) and a choice of zero ([plan §9](plan.md#9-risks-and-edge-cases)). The two
  cases that check more do the same for the id of a role and for the copies.
- **What that part of the plan was based on:** nothing outside the plan. The behaviours are the phase design's
  ([§7.1](../architecture.md#71-options)) and those of plan §5.

### One case leaves out a failure that holds nothing

- **Departs from:** [plan §8.3](plan.md#83-component-set), by which the case `each kind gives what it was made with` of
  `ArgumentErrorTest` also makes an `UnclosedQuote`.
- **As built:** the case makes the other six kinds. The case after it, `every kind is stackless and has no cause`, makes all
  seven, and `ArgumentErrorTextsDeterministicTest` holds the message of an `UnclosedQuote`.
- **Reasoning:** an `UnclosedQuote` is made with nothing, so that case has nothing to assert of it.
- **What that part of the plan was based on:** the seven kinds of the phase design's [§7.1](../architecture.md#71-options),
  all of them built.

### The cases of the messages have other names

- **Departs from:** [plan §8.4](plan.md#84-deterministic-set), the names of the ten cases of
  `ArgumentErrorTextsDeterministicTest`.
- **As built:** each name states what holds, such as `a number with no range of its own names the bounds of Discord` for
  `a number with no range of its own`. What each case does and asserts is the plan's.
- **Reasoning:** a name that states what holds says what broke when the case fails.
- **What that part of the plan was based on:** nothing outside the plan.

### The commit has another subject

- **Departs from:** [plan §10](plan.md#10-version-control), whose subject is `feat(core): add the typed command options`.
- **As built:** `feat(core): add typed command options`.
- **Reasoning:** the difference is one of wording. The commit holds the main files, the dump, the tests and the three
  repository documents, which the plan has land together.
- **What that part of the plan was based on:** nothing outside the plan.
