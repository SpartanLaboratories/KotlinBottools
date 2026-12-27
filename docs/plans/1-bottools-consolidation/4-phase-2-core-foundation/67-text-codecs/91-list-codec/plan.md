# The list codec's parse refuses an item that its encode refuses — plan

## Association

- **Covers:** [SpartanLaboratories/KotlinBottools#91](https://github.com/SpartanLaboratories/KotlinBottools/issues/91),
  *"TextCodecs.list: parse accepts an item whose stored form is empty, which encode then refuses"*.
- **Corrects:** the list codec built by [#67](https://github.com/SpartanLaboratories/KotlinBottools/issues/67)
  ([its plan](../plan.md)).
- **Architecture:** none of its own. The fix is unit `list-codec` of the
  [roadmap of #94](../../../../94-bottools-and-magicbot/architecture.md#101-the-units-in-order), and it needs no other unit.
- **Branch:** `fix/issue-91-list-codec`, from `main`; this plan is committed on it with the fix.
- **Status:** planning only.
- **Version:** unchanged, `1.0.0-SNAPSHOT`; nothing is published.

---

## Requirements

- For a typed list holding an item whose value the element codec encodes as the empty text, `parse` returns the list's usual
  failure: a `ValueFormatException` whose `expected` is the list's `expects`.
- It returns the same failure, and does not throw, for an item whose value the element's `encode` refuses with
  `IllegalArgumentException`. So every list that `parse` returns is one that `encode` takes, as `TextCodec` asks of a parsed
  value.
- `encode`, `decode`, `format`, `expects`, the stored form and the public API do not change.
- `decode` needs no check: it hands the element codec no empty item, and an element codec that keeps the contract reads an
  item only when the item is the stored form of the value read.

---

## Root cause

- `readAll` (`bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/ListCodec.kt:97`) refuses an item whose **typed**
  text is empty, and takes whatever value the element codec reads from any other.
- `parse` (`ListCodec.kt:59`) reads each item with the element's `parse`, which may be wider than the stored form
  (`TextCodec.kt:15`), so a non-empty item can be read as a value whose stored form is empty. Nothing on this path asks for
  the stored form.
- The stored form is checked only where a list is written, in `join` (`ListCodec.kt:75-76`), which `encode` and `format`
  share.
- So `writeParsed` (`setting/SettingAccess.kt:156-157`) parses the text and then throws `IllegalArgumentException` on
  encoding what it parsed, where a failure is due. An element codec whose `parse` removes U+0000 does this for a typed
  lone U+0000 ([tried on the sources of #70](../../70-typed-settings/final-implementation.md#33-what-was-tried-by-hand)). No
  element codec of `TextCodecs` reads a non-empty item as a value with an empty stored form.

---

## Fix

### Code

All in `bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/`.

**`ListCodec.kt`.** `parse` keeps an item's value only when the element codec stores it as a text that is not empty.
Otherwise the item fails, and `read` fails the list with the list's phrase, as for any other item:

```kotlin
override fun parse(input: String): Result<List<T>> =
    read(input.trim(), trimItems = true) { part ->
        element.parse(part).flatMap { item ->
            if (element.storesNonEmpty(item)) Result.success(item) else CodecSupport.failure(expects)
        }
    }
```

A private top-level function below the class answers the question:

```kotlin
/** Whether [encode][TextCodec.encode] writes [value] as a text that is not empty; `false` if it refuses [value]. */
private fun <T : Any> TextCodec<T>.storesNonEmpty(value: T): Boolean =
    try {
        encode(value).isNotEmpty()
    } catch (ignored: IllegalArgumentException) {
        false
    }
```

- `parse` must never throw, while `encode` may refuse with `IllegalArgumentException`. A codec that keeps its contract never
  refuses what its own `parse` returned; for one that does, the catch turns the refusal into the list's failure. Only the
  refusal the contract names is caught.
- The function stands outside the class, which already holds the eleven functions that detekt's `TooManyFunctions` allows.
- `flatMap` is imported from `com.spartanlabs.bottools.result`. `read`, `readAll` and `join` stay as they are.
- The KDoc of the class and of `parse` say that such an item fails.

**`TextCodecs.kt`.** The KDoc of `list` says that `TextCodec.parse` also fails for an item whose value `element` stores as
the empty text or refuses to encode.

### Documents

- **`CHANGELOG.md`,** under `## [Unreleased]`, a `### Fixed` section after `### Removed`: "`TextCodecs.list`: `parse` returns
  the list's failure for a typed item whose value the element codec stores as the empty text or refuses to encode, instead of
  a list that `encode` then refused."
- **Unchanged:** `README.md`, which names the list codec and states no grammar, and `bottools-core/api/bottools-core.api`,
  since neither the class nor the new function is public.
- **Where the gap is recorded.** When the build is recorded, each of these mentions is marked closed, with a link to this
  fix, and the note in #67's consequences says what is no longer true:

| Document | What it says today |
|---|---|
| [`../consequences.md`](../consequences.md#4-sibling-units-and-neighbouring-issues) (#67), §4 | the dated note under `typed-settings`: a parsed value is not always held, and #91 is to correct it |
| [`../../70-typed-settings/consequences.md`](../../70-typed-settings/consequences.md#5-known-gaps), §5 | the known gap "Typed text for a list can meet a throw where a failure is promised" |
| [The same, §6](../../70-typed-settings/consequences.md#6-follow-ups) | the follow-up on the list codec's `parse` |
| [`../../72-configuration/consequences.md`](../../72-configuration/consequences.md#4-sibling-units-and-neighbouring-issues), §4 | "The list codec's defect (#91) does no harm to a configuration" |

The roadmap's consequences take the line that
[their section 5](../../../../94-bottools-and-magicbot/consequences.md#5-what-one-unit-leaves-for-another) promises for each
unit that lands. The boards that show the gap are brought up to date with the same landing.

---

## Regression test

Set: component. Package: `com.spartanlabs.testing.component.bottools.text`. File:
`bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsListTest.kt`.

The element codec that removes U+0000 in `parse`, `CleaningCodec`, moves out of `SettingTextAccessTest` into
`bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/text/CleaningCodec.kt`, so that both tests use it.

```kotlin
@Test
fun `parse refuses an item that encode would refuse`() {
    val texts = TextCodecs.list(CleaningCodec, 0..3)
    // Reads any number and holds 1 to 9 only.
    val loose = object : TextCodec<Int> by TextCodecs.int(1..9) {
        override fun parse(input: String): Result<Int> = Result.success(input.toInt())
    }
    val numbers = TextCodecs.list(loose, 0..3)

    assertFailure(texts, texts.parse("\u0000"), "a lone item left empty")
    assertFailure(texts, texts.parse("a,\u0000"), "a later item left empty")
    assertFailure(numbers, numbers.parse("10"), "an item the element refuses to encode")
    assertEquals(Result.success(listOf("ab")), texts.parse("a\u0000b"))
}
```

Today the first three reads succeed, with `listOf("")`, `listOf("a", "")` and `listOf(10)`, so their assertions fail; with
the fix all four pass. The class KDoc's list of behaviours gains the case.

Runs:

- `./gradlew :bottools-core:check`: every test set of core, detekt, the API check and Dokka.
- `./gradlew :bottools-data-sqlite:integrationTest --tests "*TextParserLinkageTest"`: the one test outside core that parses
  a list, over an element codec of its own.

---

## Risks

- **Who sees a change.** Only a list over an element codec of a consumer's own; no list over a codec of `TextCodecs` behaves
  differently, and nothing is released.
- **Configuration keys.** For such a text, a key read with such a list codec now has a problem where the value was taken: the
  reader parses and never encodes.
- **An element codec that breaks its contract.** Where its `parse` returns what its `encode` refuses, `writeParsed` on a list
  of it now returns a failure where it threw. The KDoc of `writeParsed` (`SettingAccess.kt:129-131`) names the throw for such
  a codec only, so it stays true, and no test states the throw for a list.
- **Cost.** One more `encode` for each item parsed, so at most as many as the list's largest size.

---

## Version control

Branch `fix/issue-91-list-codec`. One `fix(core):` change: the code and its KDoc, the tests, the CHANGELOG entry, this plan
and the closed marks above. No version bump: the library stays at `1.0.0-SNAPSHOT`, as
[section 10.5 of the roadmap](../../../../94-bottools-and-magicbot/architecture.md#105-the-releases-and-what-waits-for-each)
says.
