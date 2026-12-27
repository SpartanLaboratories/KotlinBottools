# The text parsing vocabulary: consequences

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#67](https://github.com/SpartanLaboratories/KotlinBottools/issues/67),
  *"Phase 2 · 4 — The text parsing vocabulary: TextParser, TextCodec and the supplied codecs"*, a sub-issue of
  [#4](https://github.com/SpartanLaboratories/KotlinBottools/issues/4).
- **What this document is:** what the change does to its surroundings and what it leaves behind:
  - the published artifacts;
  - the blast radius in this repository, on GitHub and in the documents;
  - adoption;
  - the sibling units and the neighbouring issues;
  - the known gaps, and the outcome of the plan's assumptions;
  - the follow-ups.

  It is written with the plan and brought up to date once the change is built.
- **Related:**
  - [`plan.md`](plan.md): the change, file by file;
  - [`final-implementation.md`](final-implementation.md): the change as built, and what it measured;
  - the phase design, [`../architecture.md`](../architecture.md#131-the-units), unit `text-codecs` (§13.1, row 4), with the
    system it implements in [§7.4](../architecture.md#74-text-parsing-and-codecs);
  - the phase's findings on settings and their codecs, [`../research/settings-and-names.md`](../research/settings-and-names.md),
    on the configuration reader, [`../research/configuration-reader.md`](../research/configuration-reader.md), and on the
    toolchain, [`../research/result-helpers-on-the-toolchain.md`](../research/result-helpers-on-the-toolchain.md);
  - the phase's [`../consequences.md`](../consequences.md).

---

## 1. Published artifacts

None. Nothing is published and no version moves: the modules stay at `1.0.0-SNAPSHOT`.

- **`bottools-core`'s public API** gains the package `com.spartanlabs.bottools.text`:
  - `TextParser<out T : Any>`, a parse-only `fun interface`, and `TextCodec<T : Any>`, which adds the stored form (`encode`,
    `decode`), keeps `parse` for what a person types, adds `format` for what a person sees and carries the phrase `expects`.
    Both sit at the Supported Extension tier (`@SupportedExtension`), open for a consumer to implement;
  - `TextCodecs`, at the Stable Core tier: the properties `boolean`, `guildId`, `userId`, `channelId`, `roleId` and
    `messageId`, and the functions `text(maxLength)`, `int(range)`, `long(range)`, `duration(range)`, the two `enumeration`s
    and `list(element, size)`, each returning a `TextCodec`, every parameter required.

  The seven codec classes and their shared helpers are internal. The ABI dump, `bottools-core/api/bottools-core.api`, gains
  the `text` package and nothing else: the two interfaces, with their `Result`-returning members under mangled names, what
  the compiler generates for the interface's bodies, and the object. The reviewed output is the record
  ([plan §6.7](plan.md#67-the-abi-dump-and-the-version)), and
  [`final-implementation.md` §1](final-implementation.md#1-what-was-built) lists it.
- **What the artifact asks of a consumer.** No new dependency. A consumer reads stored text through `decode` and a person's
  text through `parse`, which return a `Result` and never throw, stores through `encode` and shows through `format`. A
  supplied codec's `encode` and `format` throw `IllegalArgumentException` for a value the codec cannot hold, which only a
  value built by hand can be: a value read through `decode` or `parse` is always held
  ([plan §5.3](plan.md#53-how-text-becomes-a-value)). A consumer's own codec keeps the interface's contract: pure and
  thread-safe, `decode(encode(v)) == v`, one stored text per value and a strict `decode`, and failures that say what was
  expected and never hold the input ([plan §1](plan.md#1-requirements), goal 3).
- **Fixed for good** ([plan §9](plan.md#9-risks-and-edge-cases)):
  - the package, the three names and the members' names and signatures, which the dump records;
  - the stored form of every supplied codec once a row holds it: the canonical decimal of a number, the unsigned decimal
    of an id, `true` and `false`, the text of `Duration.toIsoString()`, an enum's `name` or wire name, the list escapes,
    and a text as it is.

---

## 2. Blast radius

### 2.1 This repository

- **`bottools-core`:** eleven new main files in the new package `text`, the two interfaces, `TextCodecs`, `CodecSupport` and
  the seven codec classes ([plan §6](plan.md#6-file-by-file-changes)); tests in the gating, component, deterministic,
  integration and nonfunctional sets, under `com.spartanlabs.testing.<set>.bottools.text`; five shared support files,
  `CodecCase`, `IdCodecKind`, `Shade`, `ClashingSpellings` and `AnyTextCodec`, in
  `com.spartanlabs.testing.support.bottools.text`, a package no test-set task selects ([plan §8](plan.md#8-the-tests)); the
  regenerated dump. The module's `test` task runs every set, so the nonfunctional class, with its million-character inputs,
  its eight threads and its timing comparison, runs on every `check`.
- **`bottools-data-sqlite`:** one new test class in its integration set, `TextParserLinkageTest`, beside
  `ResultHelpersLinkageTest` ([plan §6.5](plan.md#65-the-cross-module-check)). The module still has no main sources, and its
  dump stays as it is.
- **No other module changes.** `bottools-http`, `bottools-stats`, `bottools-plugins` and the umbrella `bottools` use no codec,
  and their dumps stay as they are; `bottools-stats`' tests compile against the larger core
  ([plan §8.7](plan.md#87-what-to-run-r-1025)). The umbrella's sources and javadoc jars, which re-export core, gain the `text`
  package, and the root Dokka aggregate gains its page ([plan §7](plan.md#7-documentation-impact)).
- **The build is unchanged:** no build script, convention, catalog entry, detekt configuration or Dokka configuration moves,
  so `build-logic` and its tests are untouched. The module's own reference, the umbrella's javadoc jar and the root
  aggregate document the `text` package as their configuration stands, which names no package
  ([`final-implementation.md` §3.4](final-implementation.md#34-the-api-reference)).
- **Documentation:** `README.md` (the sentence on what `bottools-core` holds today), `CHANGELOG.md` (`[Unreleased]`, one
  bullet under Added) and `CONTRIBUTING.md` (the `bottools-core` row of the module table), as
  [plan §6.6](plan.md#66-readme-changelog-and-contributing) sets out.

### 2.2 GitHub

- **CI.** The build job's `./gradlew build` runs the new tests of every set, the dump check and Dokka in `bottools-core`, and
  the new guard in `bottools-data-sqlite`. The Dokka job renders the `text` package page. The build-logic job is unchanged.
- **The project site.** Its next deployment, on the merge to `main`, carries the `text` package page in the aggregated
  reference.
- Nothing else on GitHub changes: no workflow, label, setting or release.

### 2.3 Documents and boards

- **The phase design's [§7.4](../architecture.md#74-text-parsing-and-codecs) carries a dated note of 2026-12-22,** at the
  end of the section, recording what the plan adds to it: a supplied codec's `encode` and `format` refuse a value outside
  its domain with `IllegalArgumentException`, so a typed write needs no check of its own for the supplied codecs; the
  exact surface of `TextCodecs`; the checks each factory makes; and the text rule, at least one non-whitespace character
  and a maximum counted in code points ([plan §7](plan.md#7-documentation-impact)).
- **The phase research's pitfall on writing text the codec cannot read**
  ([`settings-and-names.md` §5](../research/settings-and-names.md#5-pitfalls-and-regrets)) has the typed write check that
  `decode(encode(value))` succeeds before it stores. A supplied codec refuses such a value in `encode` itself, so that check
  stays for a codec the library does not supply. The research's sketch of the interface also gives `expects` a default,
  where the phase design, and the plan with it, makes it abstract. The research stays as written, as the record of what was
  found.
- **The state boards** under `docs/dashboards/` are regenerated from the code when the work lands.
- **The work boards** of this issue and of the issues above it (#4, #1) record the change; they are generated.

---

## 3. Adoption

- **In scope, with this change:** nothing. No built module turns text into a typed value other than the names' `parse` in
  `id`, which keeps its shape, `(String) -> Result<X>`: a module that wants a name as a parser wraps it in a lambda
  ([plan §11](plan.md#11-interfaces-with-sibling-units)). The other feature modules have no main code
  ([architecture §9.2](../architecture.md#92-adoption-verdicts)).
- **No change:** the unbuilt `legacy/` folder's string-valued property commands
  (`legacy/src/main/kotlin/bottools/commands/PropertyCommand.kt:6`, `:31`), which are not edited: the command model (#5)
  replaces them with `property<T>(setting)`, and the folder leaves in Phase 17 (#16).
- **Later adopters** are the typed settings and the configuration reader of this phase, the later phases
  ([§4](#4-sibling-units-and-neighbouring-issues)), and MagicBot and the plugins, which write codecs for their own types
  against the interface and use the supplied ones.

---

## 4. Sibling units and neighbouring issues

**The units of this phase** that this change meets ([architecture §13.1](../architecture.md#131-the-units)):

- **#64 `failure-foundations`** (landed). Every codec failure is a `ValueFormatException(expected)` as it was built, with the
  codec's constant phrase and never the input, as
  [its consequences, §4](../64-failure-foundations/consequences.md#4-sibling-units-and-neighbouring-issues) asks; a list's
  failure carries the list's own phrase, whichever item failed. The class is not changed. The only edges out of `text` are
  `text --> failure` and `text --> id`.
- **#65 `test-fixtures-packaging`** (landed) neither provides nor expects anything of this change.
- **#66 `ids-and-names`** (landed). The id codecs build on the five ids as they were built: the constructor, which throws for
  `0`; `value`, the stored `Long`; and `toString()`, the unsigned decimal, which is each codec's stored form. A codec rejects
  `0` before it constructs, so it never meets the constructor's exception, and it uses no `internal` of `id`
  ([plan §11](plan.md#11-interfaces-with-sibling-units)).
- **#68 `logging-events`** and **#69 `storage-keyed-stores`** take nothing from `text`, and `text` takes nothing from them;
  the three units meet only in the dump (below). The ports stay text in and text out.
- **#70 `typed-settings`:**
  - `Setting<T>` holds a `TextCodec<T>`; `read` reports stored text that does not `decode` as `Corrupt`, with the codec's
    `ValueFormatException` as the cause and never the stored text in a message;
  - `write` stores `encode(value)`. A supplied codec's `encode` throws `IllegalArgumentException` for a value it cannot
    hold, so a write of one fails before anything is stored, and a default can be checked by one `encode` when the
    `Setting` is built. A codec the library does not supply may not refuse, and the check of `decode(encode(value))` for it
    is that unit's to make;
  - `readFormatted` and `writeParsed` use `format` and `parse`; `writeParsed` stores `encode(parse(input))`, which is never
    refused, since a parsed value is held; `expects` is the phrase for an administrator's help;
  - the codecs define no `equals`, and a `Setting` compares by identity.

  > **Dated note, 2026-12-24.** Closed by `typed-settings` (#70)
  > ([its as-built record, §1](../70-typed-settings/final-implementation.md#1-what-was-built)). It goes further than this
  > entry in two points, and one statement of the entry is untrue in one case:
  > - the check of `decode(encode(value))` is made for every codec, at every typed write and for a default
  >   ([its plan, §5.3](../70-typed-settings/plan.md#53-the-check-of-a-typed-value));
  > - no store takes the stored text of a parsed value when it holds U+0000 or an unpaired surrogate, and `writeParsed`
  >   returns a failure for it ([its plan, §5.6](../70-typed-settings/plan.md#56-a-persons-text));
  > - a parsed value is not always held, although [§1](#1-published-artifacts) and this entry say so. The list codec's
  >   `parse` accepts an item that its element codec parses to a value with an empty stored form, and its `encode` refuses
  >   that list ([the consequences of #70, §5](../70-typed-settings/consequences.md#5-known-gaps)). #91 is to correct it.

  > **Dated note, 2026-12-27.** Closed by `list-codec` (#91), fixed on the branch `fix/issue-91-list-codec`
  > ([its as-built record](91-list-codec/final-implementation.md#the-code)). The third point of the note above is no
  > longer true: the list codec's `parse` fails such an item, so what [§1](#1-published-artifacts) and this entry say,
  > that a parsed value is held, is true of it again.
- **#71 `storage-subscriptions-and-erasure`** uses nothing of this change.
- **#72 `configuration`:**
  - `ConfigKey<T>` holds a `TextParser<T>`, so a key and a setting of one type read the same spellings;
  - `BotConfig`'s own value types, the shard range and the registration scope, are parsers in `config`, written as lambdas or
    as `TextParser` implementations, and may use the supplied codecs; a guild id read through `guildId` turns a configured
    `0` into a failure, never the constructor's exception;
  - the reader turns a parser that throws into a problem for its key, and a failure's `expected` holds no input, so a
    secret's text never reaches a problem;
  - an unset or empty value is the reader's rule: a list codec reads the empty text as the empty list only when its `size`
    includes `0`.
- **The dump.** Units that touch `bottools-core/api/bottools-core.api` land one after the other: this one follows #66, and of
  this one, #68 and #69, which proceed side by side, each one that lands after another regenerates the dump on top of it.

**Neighbouring issues:**

- **The command model (#5)** builds `property<T>(setting)` on `Setting<T>`, `readFormatted` and `writeParsed`, in place of the
  legacy property commands; its per-user variant stores through `PluginKvStore` with the same `TextCodec`, so it gets the
  same refusal of an unheld value and the same stored form ([architecture §9.2](../architecture.md#92-adoption-verdicts)). A
  text setting formats as its text, a mention or `@everyone` included; sending it to Discord with mentions disabled, escaped
  or embedded is the command layer's ([plan §9](plan.md#9-risks-and-edge-cases)).
- **The admin plugin (#13),** the typed get and set over guild settings, meets the codecs through the typed settings: a
  person sees `format`, types what `parse` reads and is told `expects`, and a failure's `expected` holds no input, so it can
  be shown as it is.
- **The bot runtime (#7)** takes the codecs through `Setting<T>` and `BotConfig`. **The SQLite storage (#6)** needs no codec
  and stores the codecs' text as it is given, so every stored form is contract once a row holds it
  ([architecture §13.2](../architecture.md#132-what-the-later-phases-need)).
- **#58** asks that imports be grouped as the organisation's Commenting page sets out; the new files group theirs that way.
- **WebTools** is unchanged.

---

## 5. Known gaps

- **A list's failure does not say which item failed.** Its phrase is the list's constant `expects`, the same for every
  item, so a person who typed a long list is told what a list looks like and not where it went wrong
  ([plan §5.2](plan.md#52-what-each-codec-reads-and-writes)).
- **A codec the library does not supply may not keep the contract.** The interface's KDoc asks for a strict `decode` and
  allows `encode` to refuse; nothing enforces either. A store that relies on one stored text per value relies on the codec,
  and the typed settings check `decode(encode(value))` for a codec that is not one of `TextCodecs` (#70).

  > **Dated note, 2026-12-24.** The typed settings (#70) check it for every codec, those of `TextCodecs` included
  > ([its plan, §5.3](../70-typed-settings/plan.md#53-the-check-of-a-typed-value)).
- **The stored duration is the standard library's text.** A Kotlin release that changed `Duration.toIsoString()` would make
  stored durations undecodable under the strict `decode`; the deterministic table fails on that move, and the remedy is the
  codec's own formatter ([plan §3](plan.md#3-assumptions)).
- **A text is not "visible".** The blank rule is Kotlin's whitespace, so a text of zero-width or other format characters is
  held ([plan §9](plan.md#9-risks-and-edge-cases)).
- **A list's element with an empty stored form is refused,** so a list of lists whose inner list may be empty cannot be
  stored, and an inner codec's `size` starts at `1` ([plan §9](plan.md#9-risks-and-edge-cases)).
- **A wire name is taken to answer the same for a constant on every call.** The wire-name factory calls `wireName` once per
  entry, so a constant listed twice is spelled twice, and it refuses the two spellings only when they are equal ignoring
  ASCII case. When they differ, the codec builds: `decode` and `parse` read both spellings as that constant, `encode` and
  `expects` give only the later one, and `encode(decode(t)) == t` does not hold for the earlier one
  ([plan §1](plan.md#1-requirements), goal 6). A wire name that is a function of its constant never meets this: the
  constant's `name`, which the other factory reads, is one, and so is every wire name the tests pass. The factory does not
  check that a wire name is one ([plan §5.2](plan.md#52-what-each-codec-reads-and-writes)).
- **An oversized input costs what is read of it.** A text that opens with a long run of whitespace, and a list text with
  one long item, are read through that run or that item before they are refused, so their cost grows with its length;
  the number of items read stays bounded by the list's largest size, however many the text holds
  ([`final-implementation.md` §4.3](final-implementation.md#43-the-cost-of-an-oversized-input-is-bounded-by-what-the-codecs-read)).
- **The codecs are stricter than JDA's patterns.** JDA's mention patterns accept `<@0>`, leading zeros and any length, and
  `MiscUtil.parseSnowflake` a `-` sign; the codecs reject them on purpose, and the integration test names each difference
  ([plan §8.4](plan.md#84-integration-set)).
- **The round trips are example-based.** They run on chosen values: the bounds, text beyond the Basic Multilingual Plane,
  the escapes, the mentions and ids above `Long.MAX_VALUE`. A value no table lists is not exercised, and no property-testing
  library is added ([plan §4](plan.md#no-property-testing-library)).
- **Two things are read, not tested:** the Dokka rendering of the worked example in `TextCodec`'s KDoc, which the pages
  generated from the final tree hold as a Kotlin code block
  ([`final-implementation.md` §3.4](final-implementation.md#34-the-api-reference)), so a later Dokka that renders it
  otherwise fails no build; and the dump's mangled names and generated classes, in its review
  ([plan §8.7](plan.md#87-what-to-run-r-1025)).

**The plan's assumptions** ([plan §3](plan.md#3-assumptions)), as the build left them
([`final-implementation.md` §3](final-implementation.md#3-measurements)):

| Assumption | Outcome |
|---|---|
| `Duration.toIsoString()` writes the same text for the same value on every Kotlin version the library builds on | Held on 2.5.0-RC, the build's Kotlin: the deterministic test `TextCodecsDurationDeterministicTest` passes its literals, such as `PT1M30S` for 90 seconds, `PT1.500S` for 1.5 seconds and `PT168H` for 7 days. The build has not moved to 2.5.0; the move runs the table again ([§6](#6-follow-ups)) |
| `Duration.parseOrNull` returns `null` and never throws for any `String` | Held for every input tested: the nonfunctional hostile inputs, `PT` followed by a million `1`s among them, and the component set's finite-looking overflows `99999999999999999999d` and `PT99999999999999999999H` are failures, and no call throws, so the duration codec calls it unwrapped |
| A non-suspend interface method returning `Result<T>`, with `T` a value class of another module, returns its value with no second wrapping through the interface, on 2.5.0-RC and 2.5.0 | Held on 2.5.0-RC: the integration test `TextParserLinkageTest` passes its ten cases in both contexts, a lambda over that module's value class and that module's own codec among them. The move to 2.5.0 runs it again ([§6](#6-follow-ups)) |
| The build's Kotlin generates `TextCodec$DefaultImpls` and JVM default methods for the interface bodies | Held: the dump has `TextCodec$DefaultImpls` with the static `format` and `parse-IoAF18A`, and `TextCodec`'s own `format` and `parse-IoAF18A` are not abstract ([`final-implementation.md` §1](final-implementation.md#1-what-was-built)) |
| The test source set sees the `internal` declarations of the main source set of the same module | Held: the deterministic test `CodecSupportDeterministicTest` calls the internal helpers directly |
| detekt 2.0.0-alpha.6's default rules accept the shapes of plan §6 once the functions are as small as shown | Held for the main sources, with the list codec's scan in more functions than the plan's three: no main file holds a `@Suppress`, and `detektMain` and `detektTest` pass ([`final-implementation.md` §4.2](final-implementation.md#42-the-list-codecs-scan-has-helpers-of-its-own-and-its-result-is-an-unmodifiable-list)). In test sources, `LongParameterList` reports the seven-parameter id table, which carries a suppression with a one-line reason, the remedy the assumption names ([§4.4](final-implementation.md#44-the-id-table-suppresses-longparameterlist)) |
| `Char.isWhitespace` is the whitespace of both `trim()` and `isBlank()` in every Kotlin version the library builds on | Held for every character tested: the component test `TextCodecsTextTest` finds `\u00A0` and `\u2003` whitespace for both the blank rule and `parse`, and `\u200B` whitespace for neither, and the deterministic test `TextCodecsTextDeterministicTest` reads `\u00A0a\u00A0` as `a` |

**The phase design's assumptions** ([architecture §3](../architecture.md#3-assumptions)): one bears on this unit, that
KT-92303's trigger is limited to `suspend inline` functions that return `Result` and that the library publishes none. The
change publishes none: its `Result`-returning members, `parse` and `decode`, are neither `suspend` nor `inline`, and no
factory is `inline`. The cross-module check calls them through the interface from another module, directly, after a
suspension and inside the lambda of `flatMap`, in both contexts, and passes
([`final-implementation.md` §3.1](final-implementation.md#31-the-verification-runs)).

---

## 6. Follow-ups

Each with its owner:

- **The typed settings,** which hold a `TextCodec<T>`, rely on a supplied codec's `encode` refusing an unheld value, and check
  `decode(encode(value))` for a codec the library does not supply: #70.

  > **Dated note, 2026-12-24.** Closed by `typed-settings` (#70)
  > ([its as-built record, §1](../70-typed-settings/final-implementation.md#1-what-was-built)).
- **The configuration reader** and `BotConfig`'s value types, which hold a `TextParser<T>`: #72.

  > **Dated note, 2026-12-25.** Closed by `configuration` (#72)
  > ([its as-built record, §1](../72-configuration/final-implementation.md#1-what-was-built)).
- **The legacy property commands,** replaced by `property<T>(setting)`: the command model (#5); the files leave with
  `legacy/` in Phase 17 (#16).
- **One shared `inBothContexts` and `assertSuccess`** for the cross-module guards of `bottools-data-sqlite`, extracted into a
  support file of its tests: the unit that adds a third guard there.
- **A `format(value, locale)` overload, a JSON codec in another artifact, a `map` combinator:** each an additive change, by
  the unit that needs it.
- **The Kotlin pin to 2.5.0** runs again the deterministic duration table and the cross-module guard, which hold the plan's
  first and third assumptions on the release candidate only ([§5](#5-known-gaps)): the build skeleton's follow-up that
  moves the pin ([its consequences, §6](../../3-phase-1-build-skeleton/consequences.md#6-follow-ups)).
