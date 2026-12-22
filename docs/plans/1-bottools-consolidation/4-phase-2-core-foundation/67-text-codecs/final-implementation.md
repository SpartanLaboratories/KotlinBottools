# The text parsing vocabulary: as built

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#67](https://github.com/SpartanLaboratories/KotlinBottools/issues/67),
  *"Phase 2 · 4 — The text parsing vocabulary: TextParser, TextCodec and the supplied codecs"*, a sub-issue of
  [#4](https://github.com/SpartanLaboratories/KotlinBottools/issues/4).
- **Plan:** [`plan.md`](plan.md). **Parent design:** unit `text-codecs` of [`../architecture.md`](../architecture.md)
  (§13.1, row 4), with the system it implements in [§7.4](../architecture.md#74-text-parsing-and-codecs) and that section's
  dated note of 2026-12-22, on what a supplied codec refuses, the surface of `TextCodecs`, the factory checks and the text
  rule.
- **Consequences:** [`consequences.md`](consequences.md) holds what the change leaves behind: the known gaps, the outcome
  of the assumptions, and the follow-ups.
- **Research:** the phase's [`../research/README.md`](../research/README.md), with its findings on settings and their codecs,
  [`../research/settings-and-names.md`](../research/settings-and-names.md), on the configuration reader,
  [`../research/configuration-reader.md`](../research/configuration-reader.md), and on the toolchain,
  [`../research/result-helpers-on-the-toolchain.md`](../research/result-helpers-on-the-toolchain.md).
- **What this document is:** what the change built and what it measured on its branch, `feat/issue-67-text-codecs`, before
  the landing. Each part names the plan sections it is built to.

---

## 1. What was built

Everything below is at version `1.0.0-SNAPSHOT`, in `bottools-core`, package `com.spartanlabs.bottools.text`, save one test
class in `bottools-data-sqlite`. Nothing is published, tagged or released, and no other module changes.

- **The two interfaces** ([plan §6.1](plan.md#61-the-two-interfaces)), `TextParser.kt` and `TextCodec.kt`:
  - `@SupportedExtension public fun interface TextParser<out T : Any>` with its one member,
    `parse(input: String): Result<T>`. Its KDoc says that a lambda is a parser, with a sample
    ([§4.1](#41-the-textparser-kdoc-sample-returns-a-failure-for-text-that-is-not-a-number)), that every supplied codec is
    one, the contract (pure, thread-safe, `parse` never throws and its failure never holds the input), and that the member
    set is final;
  - `@SupportedExtension public interface TextCodec<T : Any> : TextParser<T>` with `encode`, `decode` and `expects`
    abstract, `parse` defaulting to `decode(input.trim())` and `format` to `encode(value)`. Its KDoc gives the three forms
    and who uses which, the contract (pure and thread-safe; `decode` and `parse` never throw; `decode(encode(v)) == v`;
    `encode` canonical and `decode` strict, so a store may rely on one stored text per value; a failure built from
    `expects` that never holds the input; `encode` and `format` free to refuse an unheld value with
    `IllegalArgumentException`), that new members arrive only with defaults, and the worked example of plan §6.1, a
    `NicknameCodec` that delegates to `TextCodecs.text(32)`. `encode` and `format` carry `@throws IllegalArgumentException`.
- **`TextCodecs`** ([plan §6.2](plan.md#62-textcodecs)), `TextCodecs.kt`: `public object` with the six properties
  `boolean`, `guildId`, `userId`, `channelId`, `roleId` and `messageId`, and the seven functions `text(maxLength: Int)`,
  `int(range: IntRange)`, `long(range: LongRange)`, `duration(range: ClosedRange<Duration>)`, `enumeration(entries)`,
  `enumeration(entries, wireName)` and `list(element, size: IntRange)`, each returning a `TextCodec`, every parameter
  required, none `reified` and none `inline`. The object's KDoc states once the properties every supplied codec keeps, and
  each member's KDoc gives its row of [plan §5.2](plan.md#52-what-each-codec-reads-and-writes) in prose, with `@param`,
  `@return` and `@throws` on each function.
- **The shared helpers** ([plan §6.3](plan.md#63-the-shared-helpers)), `CodecSupport.kt`: `internal object CodecSupport` with
  `failure`, `refusal`, `asciiLowercase`, `isAsciiDigit` and `canonicalUnsigned`, with the plan's signatures. `failure`
  builds every failure the supplied codecs return, and `asciiLowercase` returns its argument as it is, with nothing
  allocated, when no character needs lowering.
- **The seven codecs** ([plan §6.4](plan.md#64-the-seven-codecs)), each `internal`, with `val` fields only:
  `BooleanCodec` (an `object`), `BoundedTextCodec`, `WholeNumberCodec` (one generic class for `Int` and `Long`), `IdCodec`,
  `DurationCodec`, `EnumCodec` and `ListCodec`. Each reads and writes the grammar of plan §5.2's table, with its phrase,
  and each that takes factory arguments checks them in `init`, throwing `IllegalArgumentException` for those
  [plan §5.6](plan.md#56-error-handling-signature-by-signature) lists. `encode` and `format` refuse an unheld value with
  `The value cannot be held by this codec: expected <phrase>`.
  `EnumCodec` computes each spelling once, in its constructor, into three immutable maps and keeps no reference to the
  spelling function. `ListCodec`'s scan is the plan's, with helpers of its own
  ([§4.2](#42-the-list-codecs-scan-has-helpers-of-its-own-and-its-result-is-an-unmodifiable-list)).
- **The dump** ([plan §6.7](plan.md#67-the-abi-dump-and-the-version)), `bottools-core/api/bottools-core.api`, regenerated by
  `apiDump`: 34 lines added and none removed, after the `result` entries. They hold four classes:
  - `TextCodec`, an `abstract interface` extending `TextParser`, with `decode-IoAF18A`, `encode` and `getExpects` abstract
    and `format` and `parse-IoAF18A` with bodies;
  - `TextCodec$DefaultImpls`, with the static `format` and `parse-IoAF18A`;
  - `TextCodecs`, `public final`, with the static `INSTANCE`, the six getters and the seven functions over their erased
    types (`I`, `IntRange`, `LongRange`, `ClosedRange`, `List`, `Function1`, `TextCodec`);
  - `TextParser`, an `abstract interface` with `parse-IoAF18A (Ljava/lang/String;)Ljava/lang/Object;`.

  No line names an internal class, and none is a `$default` method.
- **The tests** ([plan §8](plan.md#8-the-tests)), each in the package of its set; those of `bottools-core` under
  `bottools-core/src/test/kotlin/com/spartanlabs/testing/`, in a folder `bottools/text/`:
  - the shared support in `com.spartanlabs.testing.support.bottools.text`: `CodecCase`, whose `ALL` has 21 rows
    ([§4.6](#46-the-codec-table-has-three-more-rows-and-its-invalid-texts-are-chosen-per-row)), `IdCodecKind`, `Shade`,
    `ClashingSpellings` and `AnyTextCodec`;
  - gating: `TextCodecsGatingTest`;
  - component: `TextParserTest`, `TextCodecTest`, `TextCodecsBooleanTest`, `TextCodecsTextTest`,
    `TextCodecsWholeNumberTest`, `TextCodecsIdsTest`, `TextCodecsDurationTest`, `TextCodecsEnumerationTest`,
    `TextCodecsListTest`, `TextCodecsRoundTripTest`, `TextCodecsFailureTest` and `TextCodecsSurfaceTest`;
  - deterministic: `CodecSupportDeterministicTest`, which calls the internal helpers directly, and
    `TextCodecsBooleanDeterministicTest`, `TextCodecsTextDeterministicTest`, `TextCodecsWholeNumberDeterministicTest`,
    `TextCodecsIdsDeterministicTest`, `TextCodecsDurationDeterministicTest`, `TextCodecsEnumerationDeterministicTest`,
    `TextCodecsListDeterministicTest` and `TextCodecsPhrasesDeterministicTest`;
  - integration: `TextCodecsJdaIntegrationTest`, against JDA 6.7.0's `Message.MentionType` patterns and
    `MiscUtil.parseSnowflake`; and, in `bottools-data-sqlite`, `TextParserLinkageTest`
    ([plan §6.5](plan.md#65-the-cross-module-check)), beside `ResultHelpersLinkageTest`, with its private `Percent`,
    `PercentCodec`, `Tint`, `inBothContexts` and `assertSuccess`;
  - nonfunctional: `TextCodecsNonFunctionalTest`, whose companion holds the plan's six constants (`BATCH` 10,000,
    `WARM_UP_ROUNDS` 20, `MEASURED_ROUNDS` 30, `MAX_RATIO` 20, `BOUNDARY` 201, `HUGE` 1,000,000), four more for the
    plan's other figures (`SMALL_LIST` 5, `MAX_MESSAGE_LENGTH` 400, `THREADS` 8, `CALLS_PER_THREAD` 10,000),
    `CONTEXT_LENGTH` 40, the length of the opening of an input that an assertion message quotes, and `EMPTY_LIST_HOLDERS`,
    the two rows whose list codec parses a blank text as the empty list, each with a one-line comment.
- **The documents** ([plan §6.6](plan.md#66-readme-changelog-and-contributing)): `README.md`'s sentence on what
  `bottools-core` holds today ends with the text parsing vocabulary, `TextParser`, `TextCodec` and the supplied codecs of
  `TextCodecs`; `CHANGELOG.md` has one bullet under `[Unreleased]`, Added, after the ids-and-names bullet; `CONTRIBUTING.md`'s
  `bottools-core` row ends "the snowflake ids and the validated names; the text parsing vocabulary".
- **The API reference** takes the new package with no change to its configuration: the Dokka wiring of the module, of the
  umbrella's javadoc jar and of the root aggregate is as it was, and each picks up `text` as it stands
  ([§3.4](#34-the-api-reference)).
- **The commits:** the plan's four ([plan §10](plan.md#10-version-control)) are made as it sets them out, in its order:
  `feat(core): add the text parsing vocabulary`, with the plan; `test(core): pin the robustness of the supplied codecs`;
  `test(data-sqlite): check a text parser across modules`; and
  `docs: record the text vocabulary in the README, CHANGELOG and CONTRIBUTING`, with this folder's two other documents. The
  documentation comments and line comments of eight main files (`BoundedTextCodec`, `CodecSupport`, `DurationCodec`,
  `EnumCodec`, `IdCodec`, `ListCodec`, `TextCodecs` and `WholeNumberCodec`) and of eight files of the test sources, seven
  in `bottools-core` and `TextParserLinkageTest`, were last edited after the four and are in none of them; they change no
  signature, no behaviour and no assertion.

---

## 2. Acceptance

| Acceptance criterion ([plan §1](plan.md#1-requirements)) | Result |
|---|---|
| `./gradlew :bottools-core:check` passes: detekt (`MagicNumber` in main sources, `MaxLineLength` 120 for code lines, the `java.time` import ban), `apiCheck` against the regenerated dump, and Dokka with `reportUndocumented` and `failOnWarning` | Met on the final tree ([§3.1](#31-the-verification-runs)) |
| `./gradlew :bottools-data-sqlite:check` passes with the new guard | Met on the final tree: `TextParserLinkageTest`'s ten cases pass beside `ResultHelpersLinkageTest`'s, and the module's dump stays empty |
| Every supplied codec is exercised by name in the gating, component and deterministic sets, the id codecs also in the integration set against JDA, and the robustness cases in the nonfunctional set | Met: the gating test, the component tests `TextCodecsRoundTripTest` and `TextCodecsFailureTest`, and the nonfunctional test iterate `CodecCase.ALL`, whose rows name every supplied codec; each codec family has its own component and deterministic class; the integration test iterates `IdCodecKind.ALL`, which names the five id codecs; each set's task wrote a result file for each of its new classes ([§3.2](#32-the-tests-that-ran)) |
| For every supplied codec and every value in its test table: `decode(encode(v)) == Result.success(v)`, `encode(decode(encode(v)).getOrThrow()) == encode(v)`, and, for a value a person can type, `parse(format(v))` and `parse(encode(v))` are `Result.success(v)` | Met: the component test `TextCodecsRoundTripTest`, over every value of every row of `CodecCase.ALL`, with `encode` the same on two calls; the gating test holds the first value of each row |
| For every bad input in the tables, `decode` and `parse` return `Result.failure(ValueFormatException)` whose `expected` is the codec's `expects`, with no part of the input in the message or `expected`, and neither throws | Met: the component test `TextCodecsFailureTest` over every row's invalid texts, the deterministic tables of each codec, and the nonfunctional cases on hostile and sentinel inputs, whose failures hold no part of the sentinel in either case |
| Every factory argument of goal 9 throws `IllegalArgumentException` at the factory, and every unheld value of goal 7 throws it at `encode` and at `format` | Met: the factory cases of the component classes of the text, whole-number, duration, enumeration and list codecs; the unheld values of every row, refused at `encode` and at `format` by `TextCodecsFailureTest` and the gating test, with no part of the value in the message |
| The literal phrases of plan §5.2 are pinned by a deterministic table | Met: the deterministic test `TextCodecsPhrasesDeterministicTest` |

---

## 3. Measurements

### 3.1 The verification runs

The commands of [plan §8.7](plan.md#87-what-to-run-r-1025), run on the branch. Every one passed.

| Command | Result |
|---|---|
| `./gradlew :bottools-core:check` | passes on the final tree: `bottools-core`'s `test` task ran 262 tests in 53 classes, the 123 tests of the 24 new classes among them, with no failure and no skip; `apiCheck`, whose generated dump equals the committed one; `detekt`, `detektMain` and `detektTest`, with no finding; Dokka; and the four checks of what is published |
| `./gradlew :bottools-core:apiDump`, then `git diff bottools-core/api/` | the dump of [§1](#1-what-was-built): 34 lines added, none removed |
| `./gradlew :bottools-core:gatingTest :bottools-core:componentTest :bottools-core:deterministicTest :bottools-core:integrationTest :bottools-core:nonfunctionalTest` | passes; each set's results hold a file for each of its new classes: gating 1, component 12, deterministic 9, integration 1, nonfunctional 1 ([§3.2](#32-the-tests-that-ran)) |
| `./gradlew :bottools-data-sqlite:check` | passes on the final tree: its `test` task ran 39 tests in its two classes, `ResultHelpersLinkageTest` (29) and `TextParserLinkageTest` (10), with no failure and no skip; `detektTest` with no finding; the module's dump unchanged and empty |
| `./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate` | passes: the umbrella's sources jar holds the 29 source files of `bottools-core`, the eleven of `text` among them, and its javadoc jar the `text` package's pages; the root aggregate has the `text` package page |
| `./gradlew :bottools-stats:compileTestKotlin` | passes |

The set tasks ran on a tree in which four classes held fewer cases than they hold now: `TextCodecsGatingTest` 3 of its 6,
`TextCodecsEnumerationTest` 10 of 11, `TextCodecsIdsTest` 7 of 8 and `CodecSupportDeterministicTest` 3 of 5. The set
tasks, the umbrella's jar checks and the compilation of `bottools-stats`' tests ran on documentation comments older than
the final ones ([§1](#1-what-was-built)). The cases they lacked add no class, and the comments change no signature.
`check` in both modules, which runs every set in each module's `test` task, ran on the final tree, and the root
aggregate was generated from it.

Not run, as plan §8.7 sets out: the tests of `bottools-stats`, and `build-logic`'s tests.

### 3.2 The tests that ran

Every test of every class below passed, and none was skipped. The number of tests each class's result file reports in the
final `check` is given, and it equals the number the class declares.

| Set | Classes |
|---|---|
| gating | `TextCodecsGatingTest` (6) |
| component | `TextParserTest` (5), `TextCodecTest` (8), `TextCodecsBooleanTest` (6), `TextCodecsTextTest` (6), `TextCodecsWholeNumberTest` (5), `TextCodecsIdsTest` (8), `TextCodecsDurationTest` (6), `TextCodecsEnumerationTest` (11), `TextCodecsListTest` (10), `TextCodecsRoundTripTest` (1), `TextCodecsFailureTest` (2), `TextCodecsSurfaceTest` (4) |
| deterministic | `CodecSupportDeterministicTest` (5), `TextCodecsBooleanDeterministicTest` (3), `TextCodecsTextDeterministicTest` (3), `TextCodecsWholeNumberDeterministicTest` (4), `TextCodecsIdsDeterministicTest` (6), `TextCodecsDurationDeterministicTest` (4), `TextCodecsEnumerationDeterministicTest` (3), `TextCodecsListDeterministicTest` (6), `TextCodecsPhrasesDeterministicTest` (1) |
| integration | `TextCodecsJdaIntegrationTest` (6); in `bottools-data-sqlite`, `TextParserLinkageTest` (10) |
| nonfunctional | `TextCodecsNonFunctionalTest` (4) |

### 3.3 The cost of an oversized input

The nonfunctional case `an oversized text costs the same as one just past the bound` passed in its set's task and in the
final `check`. For the text codec `text(100)`, the minimum of 30 measured rounds of 10,000 `parse` calls on a text of
1,000,000 `a`s was at most 20 times the minimum on a text of 201; for the list codec `list(int(1..9), 0..3)`, the same held
for `1,` repeated 500,000 times against `1,` repeated five times. The case took 0.168 seconds in its set's task and 0.245 in
the final `check`, and the class 0.703 and 0.803. A passing run prints no figure: the two minima and their ratio are in the
failure message alone. In the component case `a text of a million items fails without building a million elements`,
`decode` of a list of at most three items, given a million, fails with no call of its element codec, and the case took
0.013 seconds.

### 3.4 The API reference

In `bottools-core`'s own reference and in the root aggregate, both generated from the final tree:

- the package `com.spartanlabs.bottools.text` has its page beside `annotation`, `failure`, `id` and `result`, with a page for
  each of `TextParser`, `TextCodec` and `TextCodecs` and one for each of their members, and none for an internal class;
- `TextCodec`'s page holds the worked example, the value class `Nickname` and the object `NicknameCodec`, as a Kotlin code
  block, and `TextParser`'s page holds its sample the same way;
- Dokka reports no undocumented declaration and no broken link: the module's `dokkaGeneratePublicationHtml` is part of
  `check`, and runs with `reportUndocumented` and `failOnWarning`.

---

## 4. Deviations from the plan

### 4.1 The `TextParser` KDoc sample returns a failure for text that is not a number

- **Departs from:** [`plan.md` §6.1](plan.md#61-the-two-interfaces), whose `TextParser` KDoc gives the lambda
  `TextParser { Result.success(it.toInt()) }` as the sample of a parser.
- **As built:** the sample is `val count: TextParser<Int> = TextParser { text -> text.toIntOrNull()?.let {
  Result.success(it) } ?: Result.failure(ValueFormatException("a whole number")) }`.
- **Reasoning:** `toInt()` throws on text that is not a number, and the interface's contract, stated in the same KDoc, is
  that `parse` never throws. A sample a reader copies keeps the contract it documents.
- **What that part of the plan was based on:** the lambda of the toolchain probe that observed the parser seam across
  modules
  ([`result-helpers-on-the-toolchain.md` F7](../research/result-helpers-on-the-toolchain.md#f7-the-parser-seam-returns-its-value-with-no-second-wrapping-observed)),
  which tested what the seam returns, never text a parser cannot read. The cross-module check keeps that lambda, since its
  inputs are numbers.

### 4.2 The list codec's scan has helpers of its own, and its result is an unmodifiable list

- **Departs from:** [`plan.md` §6.4](plan.md#64-the-seven-codecs), `ListCodec`, which splits the scan into `split`, `read`
  and the escape helper, and has `read` return `Result.success(parts.toList())`.
- **As built:**
  - besides `split`, `read`, `escapedAt` and `escape`, the class has three private functions: `readAll`, which reads the
    parts in order, trimming each first for `parse`, and gives `null` at the first part that is empty or that the element
    codec fails on;
    `endItem`, which ends one item of the scan and refuses an empty one or one beyond the largest size; and `join`, which
    `encode` and `format` share for their checks and their join;
  - `readAll` collects the items in a new `ArrayList` and returns it through `Collections.unmodifiableList`.

  The behaviour is the plan's.
- **Reasoning:** detekt's default rules pass on the class with no suppression: each function stays within `ReturnCount`,
  `CyclomaticComplexMethod` and `NestedBlockDepth`, and the class within `TooManyFunctions`. `toList()` of two items or more
  is a `java.util.ArrayList`, which a cast to `MutableList` changes; the component test of the list codec casts the list
  read to `MutableList`, under `@Suppress("UNCHECKED_CAST")` and a one-line reason, adds to it and expects
  `UnsupportedOperationException`. An unmodifiable wrapper over a list nothing else holds is the immutable copy the plan
  asks for ([plan §8.1](plan.md#81-component-set), `TextCodecsListTest`).
- **What that part of the plan was based on:** nothing outside the plan: the split of the scan is its answer to detekt's
  defaults, the sixth assumption of [plan §3](plan.md#3-assumptions).

### 4.3 The cost of an oversized input is bounded by what the codecs read

- **Departs from:** [`plan.md` §5.2](plan.md#52-what-each-codec-reads-and-writes), which says that an oversized text is
  refused on its length and that a list text of a million items costs a bounded amount, and
  [§9](plan.md#9-risks-and-edge-cases), Performance, which says that an oversized text costs a length comparison, or a
  bounded prefix for a list.
- **As built:** the code is plan §6.4's.
  - The text codec checks that a text is not blank before it compares its length (`text.isNotBlank() &&
    withinMaximum(text)`), and the blank check stops at the first character that is not whitespace. A text that opens with
    such a character is refused on its length once that one character is read; one that opens with a run of whitespace is
    read through that run first. `parse` trims before it decodes, which reads the surrounding whitespace.
  - The list codec's scan stops at the end of the first item beyond the largest size, so the number of items read is
    bounded however many the text holds, and each item is read to its end: a single long item, or a long text with no
    comma, is read in full before it is refused.
  - The `ListCodec` KDoc says that a list text with more items than the largest size is refused, that the number of items
    read is bounded however many the text holds, and that the cost of one item grows with its length. The
    `TextCodecsNonFunctionalTest` KDoc says that a list of far more short items than its size costs no more than one just
    past the bound; its cost case reads texts with no whitespace and lists of one-character items
    ([§3.3](#33-the-cost-of-an-oversized-input)).
- **Reasoning:** the code stops where plan §6.4 has it stop. The two sentences of the plan hold for the inputs they were
  written for, a text that does not open with whitespace and a list of short items, and the documentation states the bound
  the code gives.
- **What that part of the plan was based on:** nothing outside the plan: the scan and the order of the text codec's checks
  are its own (§6.4).

### 4.4 The id table suppresses `LongParameterList`

- **Departs from:** [`plan.md` §8](plan.md#8-the-tests), Shared support, `IdCodecKind.kt`, whose constructor has seven
  parameters and no suppression.
- **As built:** the class keeps the plan's seven parameters and carries `@Suppress("LongParameterList")`, under a one-line
  comment that gives the reason: one parameter per view of the codec a test reads, so each test reads its id codec without
  a cast.
- **Reasoning:** detekt's default `LongParameterList` reports a constructor of seven parameters, in test sources too. The
  plan's shape is what keeps the generics out of the tests, each lambda building its codec call inside itself, and a
  suppression with a one-line reason is the remedy [plan §3](plan.md#3-assumptions) gives for a detekt finding on the
  planned shapes.
- **What that part of the plan was based on:** nothing outside the plan.

### 4.5 The shared tables print their row's name, and the codec table shares its sentinel and its check

- **Departs from:** [`plan.md` §8](plan.md#8-the-tests), Shared support, which gives `CodecCase` its constructor
  parameters, its three methods and `ALL`, and `IdCodecKind` its constructor parameters and `ALL`.
- **As built:** `CodecCase.toString()` returns `name`, and `IdCodecKind.toString()` returns `typeName`. `CodecCase`'s
  companion also holds `SENTINEL`, the text `SECRET-token-Zx9`, and `assertHoldsNoSentinel`, which asserts that a text
  holds none of the sentinel's parts (`secret`, `token`, `zx9`) in either case. The gating test reads the sentinel, and the
  nonfunctional test both.
- **Reasoning:** the tests that iterate a table put the row in their failure messages, as `"$case of …"` does, so a failing
  assertion names the codec its row belongs to; and the sentinel and its check are the one definition of "never the input"
  that the rows' invalid texts, the gating case and the nonfunctional cases share.
- **What that part of the plan was based on:** nothing outside the plan: the two tables are its own way of covering every
  codec by name.

### 4.6 The codec table has three more rows, and its invalid texts are chosen per row

- **Departs from:** [`plan.md` §8](plan.md#8-the-tests), Shared support: the rows of `CodecCase.ALL`, and the sentence that
  every row's `invalid` holds the empty text, the sentinel and the row's own near misses from §8.2.
- **As built:** `ALL` has 21 rows.
  - A row holds one codec, so the unheld values the plan's table gives through a second codec have rows of their own:
    `long` over `0..9`, with the unheld `10`, beside the full-range row; and `enumeration by name, two entries` and
    `enumeration by wire name, two entries`, over `Red` and `Green`, with the unheld `DarkBlue`. The full-range `long` row
    and the two three-entry enumeration rows have no unheld value.
  - The empty text is not an invalid text of the `list of ints` and `list of enums` rows: their size ranges include `0`, so
    it is the stored form of the empty list, which both rows hold. Every other row lists it.
  - Each row's `invalid` holds the sentinel and those of plan §8.2's near misses that fail both `decode` and `parse`. A near
    miss that `parse` reads, such as `+7` for a whole number, `<@1>` for a user id or `90s` for a duration, is in the
    deterministic tables alone, which keep every near miss.
- **Reasoning:** `invalid` holds texts that fail both reads, as the plan defines it, and `unheld` values of the row's own
  codec, since a constant of another enum cannot be passed to an enumeration codec at all.
- **What that part of the plan was based on:** nothing outside the plan.

### 4.7 The component set has three more cases

- **Departs from:** [`plan.md` §8.1](plan.md#81-component-set), the rows of `TextCodecTest`, `TextCodecsEnumerationTest` and
  `TextCodecsIdsTest`.
- **As built:**
  - `TextCodecTest`, `a failure of the default parse is the failure decode returns`: the default `parse` of the test codec,
    given ` SECRET `, returns a `ValueFormatException` whose `expected` is the codec's phrase and whose message does not hold
    `SECRET`;
  - `TextCodecsEnumerationTest`, `an exception the wire name throws escapes the factory as it is`: a wire name that throws
    for the first entry, then for the last, and one that throws an `IllegalArgumentException` of its own; each time the
    factory throws that same instance;
  - `TextCodecsIdsTest`, `a mention with an empty or blank body fails`: `<@>`, `<@!>`, `<#>` and `<@&>`, and each with a
    space for its body, read through `parse` and `decode` of every id codec, each a failure of the kind's phrase.
- **Reasoning:** each case pins a guarantee the plan states elsewhere and its table leaves out: that the default `parse`
  passes on the failure `decode` returns, which holds no input ([plan §6.1](plan.md#61-the-two-interfaces)); that an
  exception from `wireName` propagates from the factory ([§5.6](plan.md#56-error-handling-signature-by-signature)), as the
  `enumeration` KDoc says; and that a mention with no id fails as any text that is not a canonical decimal does
  ([§5.2](plan.md#52-what-each-codec-reads-and-writes)).
- **What that part of the plan was based on:** the contract of [plan §1](plan.md#1-requirements), goal 3, and the error
  handling of §5.6.

### 4.8 The deterministic test of the helpers has a row for `failure` and one for `refusal`

- **Departs from:** [`plan.md` §8.2](plan.md#82-deterministic-set), `CodecSupportDeterministicTest`, which tables
  `asciiLowercase`, `canonicalUnsigned` and `isAsciiDigit`.
- **As built:** two more cases: `CodecSupport.failure("a whole number")` is a failure of a `ValueFormatException` whose
  `expected` is `a whole number` and whose message is `The text is not valid: expected a whole number`; and
  `CodecSupport.refusal("a whole number")` is `The value cannot be held by this codec: expected a whole number`.
- **Reasoning:** the two helpers build every failure and every refusal message the supplied codecs give, so their literal
  output is pinned where the other helpers' is.
- **What that part of the plan was based on:** the failure as the failure foundations built it,
  `ValueFormatException(expected)` with its message ([plan §11](plan.md#11-interfaces-with-sibling-units), #64), and the
  refusal message of [plan §5.2](plan.md#52-what-each-codec-reads-and-writes).

### 4.9 The gating set has three more cases, and its refusal case covers every factory family

- **Departs from:** [`plan.md` §8.3](plan.md#83-gating-set), `TextCodecsGatingTest`, with its three cases.
- **As built:** six cases:
  - `every supplied codec rejects its invalid texts with its phrase alone` runs `CodecCase.assertRejectsInvalid` over
    `CodecCase.ALL`;
  - `parse reads a mention, a yes-or-no word and a leading plus` reads `<@1>` as a user id, `yes` as `true` and `+7` as `7`;
  - `every supplied codec refuses the values it cannot hold` runs `CodecCase.assertRefusesUnheld` over `CodecCase.ALL`, so
    the duration, enumeration and list codecs refuse their unheld values at `encode` and at `format`, as the whole-number
    and text codecs do;
  - the plan's refusal case also refuses a reversed `long` range, a duration range whose lower bound is zero, empty
    enumeration entries, a blank wire name and a reversed list size.
- **Reasoning:** the gating set is the smoke run before a commit, and with these cases it covers each codec family's
  rejection of invalid text, refusal of unheld values and of a factory argument, and, for the ids, the booleans and the
  whole numbers, a form only `parse` reads.
- **What that part of the plan was based on:** nothing outside the plan: the cases are its own component and deterministic
  cases, run once per family.

### 4.10 The cross-module check has two more cases

- **Departs from:** [`plan.md` §6.5](plan.md#65-the-cross-module-check), the cases of `TextParserLinkageTest`, and
  [§8.4](plan.md#84-integration-set).
- **As built:**
  - `a codec of this module is an item of a supplied list` builds `TextCodecs.list` over the module's `PercentCodec`, and
    encodes, decodes, parses and formats through it, its failure carrying the list's phrase;
  - `an enum of this module is held by both supplied enumerations` builds both `TextCodecs.enumeration` factories, and a list
    of one, over a private enum `Tint` declared in the file.

  Each reads, writes and fails through the interfaces compiled in the core module, in both contexts `inBothContexts` gives.
- **Reasoning:** the supplied list and enumeration codecs are generic over a type the consumer declares, so their linkage
  with a value class and an enum of another module is checked where a consumer would build them.
- **What that part of the plan was based on:** the observed parser seam
  ([`result-helpers-on-the-toolchain.md` F7](../research/result-helpers-on-the-toolchain.md#f7-the-parser-seam-returns-its-value-with-no-second-wrapping-observed)),
  which covered a lambda, a lambda over a value class, an `object` codec and an anonymous one, all declared in the calling
  module, and no supplied factory over a type of that module.
