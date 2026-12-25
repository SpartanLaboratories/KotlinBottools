# Typed settings and typed access to guild settings: as built

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#70](https://github.com/SpartanLaboratories/KotlinBottools/issues/70),
  *"Phase 2 · 7 — Setting\<T> and typed access to guild settings"*, a sub-issue of
  [#4](https://github.com/SpartanLaboratories/KotlinBottools/issues/4).
- **Plan:** [`plan.md`](plan.md). **Parent design:** unit `typed-settings` of [`../architecture.md`](../architecture.md)
  ([§13.1](../architecture.md#131-the-units), row 7), with the system it implements in
  [§7.5](../architecture.md#75-settings).
- **Consequences:** [`consequences.md`](consequences.md) holds what the change leaves behind: the known gaps, the outcome
  of the assumptions, and the follow-ups.
- **Research:** the phase's findings on settings, [`../research/settings-and-names.md`](../research/settings-and-names.md).
- **What this document is:** what the change built and what it measured on its branch, `feat/issue-70-typed-settings`,
  before the landing. Each part names the plan sections it is built to.

---

## 1. What was built

Everything is at version `1.0.0-SNAPSHOT`. Nothing is published.

- **`Setting`** ([plan §5.2](plan.md#52-settingt), [§6.1](plan.md#61-settingkt)): one setting of a guild, with its key, its
  codec and an optional default. A default is checked when the setting is made, and a setting is equal to itself alone.
- **Typed access** ([plan §5.4](plan.md#54-reading) to [§5.7](plan.md#57-order-calls-cancellation-and-threads),
  [§6.2](plan.md#62-settingaccesskt)): `read`, `write`, `readFormatted` and `writeParsed`, extension functions on
  `GuildSettingStore`. The port stays text in and text out.
- **The check of a typed value** ([plan §5.3](plan.md#53-the-check-of-a-typed-value)): the internal `encodeChecked`, which
  every typed write and every default goes through, whatever the codec.
- **The rule for a stored text, asked as a question** ([plan §6.3](plan.md#63-storedtextkt)): the internal
  `StoredText.isStorable`. `requireStorable` calls it, and refuses the same texts with the same message as before.
- **The tests** ([plan §8](plan.md#8-the-tests)), listed in [§3.2](#32-the-test-classes).
- **The ABI dump** ([plan §6.6](plan.md#66-the-abi-dump-and-the-version)), regenerated. Its new lines are the plan's, and
  [`consequences.md` §1](consequences.md#1-published-artifacts) says what they add.
- **The documents** ([plan §6.4](plan.md#64-readme-changelog-and-contributing),
  [§6.5](plan.md#65-the-dated-note-in-the-phase-design)): the README, the changelog, the contributing guide and the dated
  note on the phase design. [`consequences.md` §2](consequences.md#2-blast-radius) says what changes in each.
- **The commit** ([plan §10](plan.md#10-version-control)): `feat(core): add typed access to guild settings`, with the
  documents of this folder and the dated note. The comments of the three main files and of one test class were last edited
  after it and are not in it. Those edits change no signature, no behaviour and no assertion.

The code of the main files is the plan's listings. Their KDoc says more
([Deviations](#the-kdoc-says-more-than-the-plans-text-and-that-of-storedtext-changes-too)).

---

## 2. Acceptance

| Acceptance criterion ([plan §1](plan.md#1-requirements)) | Result |
|---|---|
| The class and the functions behave as plan §5 states, and each behaviour has a test in plan §8; what is not automated is named in plan §8.7 | Met: every case plan §8 lists is written and passes, with four more ([Deviations](#the-tests-hold-four-more-cases-and-one-more-support-file)) |
| `./gradlew :bottools-core:check` passes with the dump of plan §6.6 | Met: `apiCheck` passes on the regenerated dump |
| The documents carry the text of plan §6.4 | Met |

Of the requirements in [plan §1](plan.md#1-requirements), the fifth, that typed text which cannot be stored is a failure and
never a throw, has an exception in one case of the landed list codec
([`consequences.md` §5](consequences.md#5-known-gaps)).

---

## 3. Measurements

### 3.1 The verification runs

The commands of [plan §8.7](plan.md#87-what-to-run-r-1025), run on the final sources. Every one passed.

| Command | Result |
|---|---|
| `./gradlew :bottools-core:check` | the `test` task ran 686 tests in 94 classes, with no failure and no skip; before the change it ran 633 in 88. `apiCheck`, the four detekt tasks, Dokka and the checks of what is published pass |
| `./gradlew :bottools-core:gatingTest :bottools-core:componentTest :bottools-core:deterministicTest :bottools-core:nonfunctionalTest` | gating 54 tests, component 505, deterministic 88, nonfunctional 24; each new class has its result file under its own set |
| `./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate` | passes; the umbrella's sources jar holds the two files of `setting`, and the root API reference has the package's page, with a page for `Setting` and for each of the four functions |

The tests of every module together are 726, and pass: 686 in `bottools-core`, 39 in `bottools-data-sqlite` and 1 in
`bottools-stats`.

### 3.2 The test classes

Six new classes hold 52 tests, and one landed class gains one:

| Set | New classes, with their number of tests | Landed classes that change |
|---|---|---|
| gating | `SettingGatingTest` (2) | none |
| component | `SettingTest` (8), `SettingAccessTest` (16), `SettingTextAccessTest` (16) | none |
| deterministic | `SettingTextsDeterministicTest` (5) | `StoredTextDeterministicTest` (4 to 5) |
| nonfunctional | `SettingPrivacyNonFunctionalTest` (5) | none |

Together they took 0.4 s and 1.2 s of the `test` task in two runs. They share three new support files,
`LoosePercentCodec.kt`, `WatchingSettingStore.kt` and `CancelledCaller.kt`.

### 3.3 What was tried by hand

No test keeps these. Each was run once on the final sources, for a known gap
([`consequences.md` §5](consequences.md#5-known-gaps)):

- **A typed list with an item that its element codec empties.** The setting holds a `TextCodecs.list` over a codec whose
  `parse` removes U+0000. For a lone U+0000, and for `a,` followed by one, `writeParsed` throws `IllegalArgumentException`
  and does not call the store. The list codec's `parse` gives a list with an empty text in it, which its own `encode`
  refuses.
- **A text that no store takes, written by a cancelled caller.** Over `InMemoryStorage`, `write` throws the caller's
  `CancellationException`, as the store's own `set` does. The same write from a caller that is not cancelled throws
  `IllegalArgumentException`.
- **A codec that throws against its contract.** What its `decode` throws reaches the caller of all four functions and of the
  constructor with a default. What its `encode` throws reaches the caller of `write`, of `writeParsed` and of that
  constructor. No write reaches the store.

---

## Deviations

The code of the main files, the ABI dump, the changelog and the contributing guide are as [the plan](plan.md) states them.
The KDoc says more, the tests hold four cases more than [plan §8](plan.md#8-the-tests) lists, the README's lines break
elsewhere, and the commit has another subject.

### The KDoc says more than the plan's text, and that of `StoredText` changes too

- **Departs from:**
  - [plan §7](plan.md#7-documentation-impact), what each KDoc states, and that the KDoc of the object `StoredText` needs no
    change;
  - [plan §6.3](plan.md#63-storedtextkt), which leaves the rest of `StoredText.kt` as it is;
  - [plan §6.2](plan.md#62-settingaccesskt), the wording of three line comments.
- **As built:** the texts that differ:
  - The four functions say what a cancelled caller meets when the call is not refused first: its `CancellationException`,
    thrown, with nothing read or stored. `write` and `writeParsed` add that a call cancelled while it runs may or may not
    have stored the value.
  - All four say that where the store's work runs is the store's choice, that the caller resumes in its own coroutine
    context, and that calls may be made at the same time from any thread, as the store allows.
  - `read` and `writeParsed` say that no message of a failure holds the stored or the typed text, and that a failure of the
    store can have a cause, whose message is that of the layer below the store.
  - `readFormatted` and `writeParsed` say that what a codec throws against its contract reaches the caller unchanged.
  - `write` says that a refusal and a cancellation are thrown and never returned.
  - `Setting.toString` says that the default is left out, and not why.
  - The object `StoredText` says what a store refuses and in what order it lists texts, a byte taken as unsigned, and not
    why.
  - Three line comments of `SettingAccess.kt` are worded otherwise than in the plan's listing, and one of them leaves out
    its reason.
- **Reasoning:** a consumer reads the API reference without the plan, so what a caller of a typed function meets stands
  there: a cancellation, calls at the same time and a codec that throws, as
  [plan §5.7](plan.md#57-order-calls-cancellation-and-threads) has them, and what a failure can hold. A comment states what
  holds, and the plans hold the reasons: [plan §5.2](plan.md#52-settingt) for the default, [§5.6](plan.md#56-a-persons-text)
  for typed text that no store takes, and
  [the plan of the stores, §2.2](../69-storage-keyed-stores/plan.md#22-outside-world-facts-this-unit-rests-on) for the texts
  a store refuses and for their order.
- **What that part of the plan was based on:** the phase design's failure model of the settings
  ([§7.5](../architecture.md#75-settings)) and its storage ports ([§7.6](../architecture.md#76-storage-ports)); for a
  cancelled call, the findings on the stores ([`storage-port-shapes.md`](../research/storage-port-shapes.md), F7).

### The tests hold four more cases and one more support file

- **Departs from:**
  - [plan §8.2](plan.md#82-component-set), which gives `SettingAccessTest` and `SettingTextAccessTest` 15 cases each;
  - [plan §8.4](plan.md#84-gating-set), with one case, and [plan §8.5](plan.md#85-nonfunctional-set), with four;
  - [plan §8.1](plan.md#81-shared-support), with two support files.
- **As built:** the four more cases:
  - `a cancelled caller is still told that the codec cannot hold a value`, in `SettingAccessTest`: a value that the codec
    refuses to encode, and one that it cannot read back;
  - `a cancelled caller is still told that typed text cannot be stored`, in `SettingTextAccessTest`: text that does not
    parse, and text that no store takes;
  - `what cannot be stored or read is refused or reported`, in `SettingGatingTest`: a miss, a value that the codec cannot
    read back, typed text that no store takes, and a stored text that does not decode under a setting with a default;
  - `a value that the store refuses is not in the refusal`, in `SettingPrivacyNonFunctionalTest`.

  The third support file, `CancelledCaller.kt`, makes the calls of the first two cases from a coroutine that is already
  cancelled, and fails the test when the cancellation cuts them short. The two access classes keep their cases in regions,
  and the KDoc of `SettingGatingTest` names both of its cases.
- **Reasoning:** by [plan §5.7](plan.md#57-order-calls-cancellation-and-threads) a refusal made before the store is called
  does not depend on the caller's cancellation, and none of the plan's cases shows it. With the plan's one gating case, a
  change that stores what cannot be read back, puts the default in place of a damaged text or throws for a person's text
  would pass the gating set. The plan's privacy cases show that no message of a codec's refusal holds the value, and none
  shows it of the store's. A region holds the cases of one behaviour, as in the landed classes, and a class's KDoc covers
  every case it holds.
- **What that part of the plan was based on:** nothing outside the plan. The behaviours the cases show are the phase
  design's ([§7.5](../architecture.md#75-settings)) and those of plan §5.7.

### The README's lines break elsewhere

- **Departs from:** [plan §6.4](plan.md#64-readme-changelog-and-contributing), the line breaks of the README's text.
- **As built:** the text is the plan's, word for word. Its lines run to the margin of the paragraph they end.
- **Reasoning:** that margin is wider than the listing's, and with it no other line of the paragraph changes.
- **What that part of the plan was based on:** nothing outside the plan: the form of the README.

### The commit has another subject

- **Departs from:** [plan §10](plan.md#10-version-control), whose subject is
  `feat(core): add typed settings over the guild setting store`.
- **As built:** `feat(core): add typed access to guild settings`.
- **Reasoning:** the difference is one of wording. The commit holds all that the plan puts into it.
- **What that part of the plan was based on:** nothing outside the plan.
