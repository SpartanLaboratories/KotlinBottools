# The list codec's parse refuses an item that its encode refuses: as built

- **Covers:** [SpartanLaboratories/KotlinBottools#91](https://github.com/SpartanLaboratories/KotlinBottools/issues/91),
  *"TextCodecs.list: parse accepts an item whose stored form is empty, which encode then refuses"*.
- **Plan:** [`plan.md`](plan.md).
- **Consequences:** the change leaves no follow-up and no known gap of its own. What it closes is marked where it was
  recorded ([The records of the gap](#the-records-of-the-gap)).
- **What this document is:** what the change built and what was run on it, on its branch, `fix/issue-91-list-codec`.

---

## The code

Built as [the plan states it](plan.md#code), in `bottools-core`, package `com.spartanlabs.bottools.text`.

- **`ListCodec.parse`** keeps an item's value only when the element codec stores it as a text that is not empty. An item
  stored as the empty text, or refused by the element's `encode` with `IllegalArgumentException`, fails, and the list fails
  with its own phrase. The private top-level function `storesNonEmpty` asks the element codec.
- **Unchanged:** `encode`, `decode`, `format`, `expects`, the stored form and the public API. The ABI dump,
  `bottools-core/api/bottools-core.api`, is as it was.
- **KDoc:** that of the `ListCodec` class, of its `parse` and of `TextCodecs.list` says what `parse` fails.

---

## The tests

- **Component set:** `TextCodecsListTest`, the case `parse refuses an item that encode would refuse`: a lone item left empty,
  a later item left empty and an item the element refuses to encode.
- **Gating set:** `TextCodecsGatingTest`, the case `a list's parse refuses an item whose stored form is empty`
  ([a deviation](#the-gating-set-has-a-case-for-the-refusal-too)).
- **Shared support:** `CleaningCodec` moved out of `SettingTextAccessTest` into
  `bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/text/CleaningCodec.kt`. `SettingTextAccessTest` and
  the two cases above use it.

Over the `ListCodec` from before the change, the component case fails at its first assertion, and the gating case fails.

---

## Acceptance and measurements

Every [requirement of the plan](plan.md#requirements) is met.

| Run | Result |
|---|---|
| `./gradlew test` | 822 tests over the modules, no failure and no skip; `TextParserLinkageTest` is among them |
| `detekt`, `detektMain` and `detektTest` of `bottools-core` | no finding |
| `./gradlew :bottools-core:check`, without the gating case | passes |

Comments of `ListCodec.kt` and `CleaningCodec.kt` edited after these runs change no signature, behaviour or assertion.

---

## The records of the gap

Each place [the plan lists](plan.md#documents) has a dated note that closes it:

- [the consequences of #67, §4](../consequences.md#4-sibling-units-and-neighbouring-issues);
- the consequences of #70, [§5](../../70-typed-settings/consequences.md#5-known-gaps) and
  [§6](../../70-typed-settings/consequences.md#6-follow-ups);
- [the consequences of #72, §4](../../72-configuration/consequences.md#4-sibling-units-and-neighbouring-issues).

The roadmap's consequences have the line for this unit in
[§5](../../../../94-bottools-and-magicbot/consequences.md#5-what-one-unit-leaves-for-another).

---

## CHANGELOG and version

- `CHANGELOG.md` has a `### Fixed` section under `## [Unreleased]`, after `### Removed`, with the entry for
  `TextCodecs.list` as [the plan words it](plan.md#documents).
- `README.md` is unchanged.
- The library stays at `1.0.0-SNAPSHOT`, and nothing is published.

---

## Deviations

### The gating set has a case for the refusal too

- **Departs from:** [`plan.md`, Regression test](plan.md#regression-test), which places the test in the component set
  alone.
- **As built:** besides the component case, `TextCodecsGatingTest` has the case
  `a list's parse refuses an item whose stored form is empty`: a list over the shared `CleaningCodec` fails to parse a lone
  U+0000 with a `ValueFormatException` whose `expected` is the list's `expects`. The class KDoc names the case.
- **Why:** no other gating test reaches this refusal, so without this case the gating set, one of the fast sets run before
  every push, would pass with the fix removed.
- **What that part of the plan was based on:** the fix that
  [#91](https://github.com/SpartanLaboratories/KotlinBottools/issues/91) proposes, which asks for a component test.
