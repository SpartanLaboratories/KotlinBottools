# The text parsing vocabulary: TextParser, TextCodec and the supplied codecs

## Association

- **Covers:** [SpartanLaboratories/KotlinBottools#67](https://github.com/SpartanLaboratories/KotlinBottools/issues/67),
  *"Phase 2 · 4 — The text parsing vocabulary: TextParser, TextCodec and the supplied codecs"*, a sub-issue of
  [#4](https://github.com/SpartanLaboratories/KotlinBottools/issues/4), *"Phase 2 — Core foundation: ids, failures, settings,
  storage ports and configuration"*.
- **Architecture:** [`../architecture.md`](../architecture.md), unit `text-codecs` (§13.1, row 4), with the system it implements
  in [§7.4](../architecture.md#74-text-parsing-and-codecs), the package in [§5.1](../architecture.md#51-packages), the edges in
  [§5.2](../architecture.md#52-dependency-direction), the tiers in
  [§5.3](../architecture.md#53-what-the-unit-exposes-and-at-which-tier) and [§10](../architecture.md#10-extension-and-stability),
  the id codecs' rule for `0` in [§7.3](../architecture.md#73-ids-and-names) (its dated note), its two consumers in
  [§7.5](../architecture.md#75-settings) (`Setting<T>`) and [§7.9](../architecture.md#79-configuration) (the reader), the seams
  in [§8](../architecture.md#8-interactions), and the attachment points in
  [§9.1](../architecture.md#91-what-the-new-systems-attach-to) and [§9.2](../architecture.md#92-adoption-verdicts).
- **Consequences:** [`consequences.md`](consequences.md), what the change does to its surroundings and what it leaves behind.
- **Branch:** `feat/issue-67-text-codecs`, cut from `main`; this plan is committed on it with the work it describes
  ([§10](#10-version-control)).
- **What this plans:** in `bottools-core`, package `com.spartanlabs.bottools.text`: the two interfaces `TextParser` and
  `TextCodec`, and the object `TextCodecs` with every supplied codec (booleans, bounded text, whole numbers, the five id
  types, durations, enums by name or by wire name, and lists of any of them), with their internal implementations; the
  example-based round-trip tests in every set that applies; the cross-module check of a lambda parser and of a codec over a
  value class, in `bottools-data-sqlite`'s integration set; the regenerated ABI dump; and the README, CHANGELOG and
  CONTRIBUTING lines that say what `bottools-core` now holds.
- **Status:** planning only.
- **Version:** unchanged, `1.0.0-SNAPSHOT`; nothing is published.

---

## 1. Requirements

**Goals.**

1. `bottools-core` exposes, in `com.spartanlabs.bottools.text`, `TextParser` and `TextCodec` at the Supported Extension tier
   (`@SupportedExtension`) and `TextCodecs` at the Stable Core tier. The package and the three names are fixed for good: the
   interfaces' `Result`-returning members are mangled on the JVM and the dump records them.
2. **The interfaces**, with these members and no others:
   - `TextParser<out T : Any>` is a `fun interface` whose one abstract member is `parse(input: String): Result<T>`. Its member
     set is final, so a lambda is a parser.
   - `TextCodec<T : Any> : TextParser<T>` has `encode(value: T): String`, `decode(text: String): Result<T>`,
     `parse(input: String): Result<T>` defaulting to `decode(input.trim())`, `format(value: T): String` defaulting to
     `encode(value)`, and the abstract `val expects: String`. New members arrive only with defaults.
3. **The contract of a codec.**
   - It is pure and thread-safe.
   - `decode` and `parse` return a failure for every bad input and never throw, whatever the input.
   - `decode(encode(v)) == v` for every `v` the codec holds.
   - `encode` is canonical, one text for one value, and `decode` is strict: it reads the stored form only, so a text `encode`
     could not have written is a failure.
   - A failure is `Result.failure(ValueFormatException(expected))` whose `expected` states what was expected and never holds,
     quotes or reproduces the text read.
   - `encode` and `format` may throw `IllegalArgumentException` for a value outside the codec's domain, as an id's constructor
     throws for `0`. That is a programming error of the code that built the value.
4. **`TextCodecs`** is exactly the following, each member returning `TextCodec<T>`, every parameter required, no default
   argument, no `reified` and no `inline` factory:
   - properties for the codecs that take no argument: `boolean: TextCodec<Boolean>`, `guildId: TextCodec<GuildId>`,
     `userId: TextCodec<UserId>`, `channelId: TextCodec<ChannelId>`, `roleId: TextCodec<RoleId>` and
     `messageId: TextCodec<MessageId>`;
   - functions:
     - `text(maxLength: Int): TextCodec<String>`
     - `int(range: IntRange): TextCodec<Int>`
     - `long(range: LongRange): TextCodec<Long>`
     - `duration(range: ClosedRange<Duration>): TextCodec<Duration>` (`kotlin.time.Duration`)
     - `fun <E : Enum<E>> enumeration(entries: List<E>): TextCodec<E>`
     - `fun <E : Enum<E>> enumeration(entries: List<E>, wireName: (E) -> String): TextCodec<E>`
     - `fun <T : Any> list(element: TextCodec<T>, size: IntRange): TextCodec<List<T>>`

   The implementations are `internal`. There is no public codec class and no combinator such as `map`.
5. **Each codec's grammar** is the one table of [§5.2](#52-what-each-codec-reads-and-writes), defined once: the stored form
   `encode` writes and `decode` reads, the wider spellings `parse` reads, what `format` shows a person, the phrase `expects`,
   and the checks made when the codec is built.
6. **Every supplied codec's `decode` reads only its canonical stored form**, as goal 3 asks of every codec, so
   `encode(decode(t)) == t` whenever `decode` succeeds, and the tests hold it.
7. **`encode` refuses a value the codec cannot hold** by throwing `IllegalArgumentException`: a text that is blank or over its
   maximum; a number or duration outside its range; an enum constant outside the entries the codec was built over; a list whose
   size is outside its range, or one holding an element the element codec refuses or whose stored form is empty. `format`
   refuses the same values. A typed write that passes such a value fails before anything is stored.
8. **Every supplied codec meets `parse(format(v)) == v`** for every value a person can type. A text with surrounding
   whitespace cannot be typed, since `parse` trims. This is a property of the supplied codecs, not a requirement of the
   interface, and the tests hold it.
9. **Factory arguments are checked when the codec is built**: an invalid argument throws `IllegalArgumentException`, never
   later at a call of `encode`, `decode` or `parse`.
10. **The round-trip tests** are example-based, on chosen values: bounds, Unicode beyond the Basic Multilingual Plane, escapes,
    mentions, and ids above `Long.MAX_VALUE`. They use the test libraries the build already has; no property-testing library is
    added.
11. **The cross-module check** sits beside `ResultHelpersLinkageTest` in `bottools-data-sqlite`'s integration set: a lambda
    `TextParser`, a `TextCodec` over a value class declared in that module, and a call of a supplied id codec through the
    interface, each in both contexts that guard uses.
12. `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` say what `bottools-core` now holds, and
    `bottools-core/api/bottools-core.api` is regenerated by `./gradlew :bottools-core:apiDump`, reviewed and never edited by
    hand.

**Acceptance criteria.**

- `./gradlew :bottools-core:check` passes: detekt (`MagicNumber` in main sources, `MaxLineLength` 120 for code lines, the
  `java.time` import ban), `apiCheck` against the regenerated dump, and Dokka with `reportUndocumented` and `failOnWarning`.
- `./gradlew :bottools-data-sqlite:check` passes with the new guard.
- Every supplied codec is exercised by name in the gating, component and deterministic sets, the id codecs also in the
  integration set against JDA, and the robustness cases in the nonfunctional set ([§8.7](#87-what-to-run-r-1025)).
- For every supplied codec and every value in its test table: `decode(encode(v)) == Result.success(v)`,
  `encode(decode(encode(v)).getOrThrow()) == encode(v)`, and, for a value a person can type, `parse(format(v))` and
  `parse(encode(v))` are `Result.success(v)`.
- For every bad input in the tables, `decode` and `parse` return `Result.failure(ValueFormatException)` whose `expected` is
  the codec's `expects`, with no part of the input in the message or `expected`, and neither throws.
- Every factory argument of [§1](#1-requirements) goal 9 throws `IllegalArgumentException` at the factory, and every
  unheld value of goal 7 throws it at `encode` and at `format`.
- The literal phrases of [§5.2](#52-what-each-codec-reads-and-writes) are pinned by a deterministic table.

---

## 2. Current state

### 2.1 Baseline

`main` at `3a97b4a`, which holds the three landed siblings of this unit's phase: the failure foundations (#64), the
unpublished test fixtures (#65) and the ids and names (#66).

- **`bottools-core` main sources** are `annotation/` (the three markers), `failure/BotToolsException.kt` and
  `failure/ValueFormatException.kt`, `id/` (the five ids, the six names and the internal `NameSyntax`) and
  `result/Results.kt`. There is no `text` package. `bottools-core/build.gradle.kts` declares `api(libs.jda)`,
  `api(libs.kotlinx.coroutines.core)`, `implementation(libs.jda.ktx)` and `testImplementation(libs.kotlinx.coroutines.test)`;
  this unit adds no dependency.
- **The failure type this unit uses.** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/failure/ValueFormatException.kt:17`:
  `public open class ValueFormatException(public val expected: String) : BotToolsException("The text is not valid: expected
  $expected")`. A blank `expected` throws `IllegalArgumentException`, there is no cause and no input parameter, and the
  instance is stackless through `BotToolsException`. Its KDoc says `expected` "never holds, quotes or derives from the input";
  every phrase this unit passes is a constant of its codec, so that sentence holds as it stands.
- **The five ids** (`bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/GuildId.kt` and its four siblings) are each
  `@JvmInline public value class X(public val value: Long)`: `init` throws `IllegalArgumentException("A GuildId is never 0")`
  (the type named in each message) and accepts every other `Long`; `toString()` is `value.toULong().toString()`, so a
  negative `Long` is a valid id printed above `Long.MAX_VALUE`; there is no companion, no `parse` and no ordering. The landed
  record of that unit names what this unit takes from it
  ([`../66-ids-and-names/consequences.md`](../66-ids-and-names/consequences.md) §4 and §6): the id codecs, the mention
  form and the rejection of `0` in text. The six names have `X.parse(text): Result<X>` and are not this unit's business.
- **The dump** `bottools-core/api/bottools-core.api` holds the markers, the two failure classes, the eleven ids and names with
  their companions, and `ResultsKt`, ordered by class name; there is no `text` entry, and `text` sorts after `result`. A
  function that returns `Result` appears with a mangled JVM name (`parse-IoAF18A`, on each name's companion today). The
  build sets no `-jvm-default` option (`build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts` holds none), so the
  compiler's default, `enable`, applies: an interface member with a body is a JVM default method and a `DefaultImpls`
  class is generated beside the interface ([§2.2](#22-outside-world-facts-this-unit-rests-on)).
- **The cross-module guard.** `bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/ResultHelpersLinkageTest.kt`
  calls the `Result` helpers from the module, each case in `inBothContexts`: a body on `Dispatchers.Default` through
  `runBlocking`, and the same body on `runTest`'s scheduler. The module depends on core through `api`
  (`bottools-data-sqlite/build.gradle.kts`), has `testImplementation(libs.kotlinx.coroutines.test)`, and holds no main sources.
  `inBothContexts` and `assertSuccess` are `private` to that file.
- **No code parses text into a typed value today**, other than the names' `parse` in `id` and the unbuilt `legacy/` folder's
  string-valued property commands (`legacy/src/main/kotlin/bottools/commands/PropertyCommand.kt:6`, `:31`). No built module
  holds a call site that could adopt the codecs; the adoption verdict for those commands is a named follow-up
  ([§12](#12-sequencing-and-follow-ups), [architecture §9.2](../architecture.md#92-adoption-verdicts)).
- **Tests** of `bottools-core` sit in `com.spartanlabs.testing.<set>.bottools.<package>` under
  `bottools-core/src/test/kotlin/com/spartanlabs/testing/<set>/bottools/<package>/`, one class per file, imports grouped under
  `//region` comments. The ids and names hold the models: `component/bottools/id/IdsTest.kt`,
  `deterministic/bottools/id/IdsDeterministicTest.kt`, `gating/bottools/id/IdsGatingTest.kt`,
  `integration/bottools/id/IdsJdaIntegrationTest.kt`, `nonfunctional/bottools/id/NamesNonFunctionalTest.kt`, and the shared
  tables `testing/support/bottools/id/IdKind.kt` and `NameKind.kt`. Each set has a Gradle task selecting
  `com.spartanlabs.testing.<set>.bottools.*` and passing when nothing matches
  (`build-logic/src/main/kotlin/BotToolsBuild.kt`, `registerTestSetTasks`); a class in the wrong package therefore runs in no
  set's task and fails nothing. The component tests of a marker read a class file's constant pool for what reflection does
  not show (`component/bottools/annotation/ExperimentalForInheritanceBotToolsApiTest.kt:93`).
- **detekt** (2.0.0-alpha.6, `buildUponDefaultConfig`, `config/detekt/detekt.yml`): `MagicNumber` is active in main sources and
  excluded in test sources; `MaxLineLength` is 120 with comment lines excluded; `ForbiddenImport` bans `java.time.Instant`,
  `Clock` and `Duration` in every source set of `bottools-core` (use `kotlin.time.Duration`); `ForbiddenMethodCall` bans
  `kotlin.mapCatching` and `kotlin.recoverCatching`. This unit changes no configuration.
- **Conventions in force:** explicit API mode; Dokka with `reportUndocumented` and `failOnWarning`; the ABI dump check on
  `check`; imports grouped under `//region` comments as R-137 sets out.
- **Documentation that becomes stale:** `README.md` lines 19–22 (the sentence "Today `bottools-core` holds the three stability
  markers … and the six validated names …"); `CHANGELOG.md` `## [Unreleased]` / `### Added`, whose last bullet, the ids and
  the names, starts at line 52; `CONTRIBUTING.md` line 44, the `bottools-core` row of the module table ("Contents today").

### 2.2 Outside-world facts this unit rests on

| Fact | Source |
|---|---|
| `String.toIntOrNull` accepts a leading `+` or `-`, and its digit test is `Character.digit(char.code, radix)` on the JVM, which accepts non-ASCII decimal digits (Arabic-Indic, fullwidth). `String.toULongOrNull` accepts a leading `+` and the same digits, and reads up to `ULong.MAX_VALUE`. A plain call is therefore too lenient for `decode` | Kotlin 2.5.0, `libraries/stdlib/src/kotlin/text/StringNumberConversions.kt` lines 91–119; `libraries/stdlib/jvm/src/kotlin/text/CharJVM.kt` line 303 (`digitOf`); `libraries/stdlib/unsigned/src/kotlin/UStrings.kt` lines 237–252 |
| A lenient read followed by `read(text)?.takeIf { it.toString() == text }` accepts exactly the canonical decimal: `Int.toString()` and `ULong.toString()` write ASCII digits and `-` only, so `+`, leading zeros, `-0` and non-ASCII digits all fail the comparison | the two rows above, and the canonical-decimal test table of [§8.2](#82-deterministic-set) |
| `Duration.toString()` and `toIsoString()` are exact: nothing is rounded, a fractional part of fewer than three significant digits is written as it is by `toString()` and every other one padded to a whole group of three digits (always in groups of three in `toIsoString()`, so 1.5 seconds is `PT1.500S`), `toIsoString()` writes hours as the largest unit (`PT24H` for a day, `-PT5M30S` for a negative) and the infinite duration as `PT9999999999999H` | `libraries/stdlib/src/kotlin/time/Duration.kt` lines 839–898 and 935–957 at Kotlin 2.5.0 |
| `Duration.parse` and `parseOrNull` read both the ISO form and the `toString()` form, a leading `+` or `-`, fractional digits converted to nanoseconds, and `Infinity` (case-insensitively); a bare number, a string with surrounding spaces and the empty string are `null`; `parseOrNull` returns `null` for every invalid string, because its error path returns `Duration.INVALID` instead of throwing | `Duration.kt` lines 336, 1052–1070 and 1454–1457; [`../research/result-helpers-on-the-toolchain.md`](../research/result-helpers-on-the-toolchain.md) F8 (the observed table) |
| `String.trim()` trims `Char.isWhitespace` characters and `CharSequence.isBlank()` is "every char is whitespace", so a trimmed text and a blank text agree on what whitespace is; on the JVM `Char.isWhitespace` is `Character.isWhitespace(this) \|\| Character.isSpaceChar(this)` | `libraries/stdlib/src/kotlin/text/Strings.kt` lines 175–181 and 310; `CharJVM.kt` line 103 |
| `String.lowercase()` lowers by `Locale.ROOT` and by Unicode rules, so it is not an ASCII fold; `String.codePointCount(0, length)` is the JVM's code-point count | `libraries/stdlib/jvm/src/kotlin/text/StringsJVM.kt` lines 166 and 619 |
| JDA 6.7.0 counts Discord's length limits in code points: `Checks.notLonger` compares `Helpers.codePointLength(input)`, which is `string.codePoints().count()` | `discord-jda/JDA` at `v6.7.0`, `net/dv8tion/jda/internal/utils/Checks.java` lines 177–185 and `Helpers.java` lines 199–201 (read from the `JDA-6.7.0-sources.jar` the build resolves) |
| JDA 6.7.0 publishes the mention patterns as `Message.MentionType`: `USER` is `<@!?(\d+)>`, `ROLE` is `<@&(\d+)>`, `CHANNEL` is `<#(\d+)>`, each with `getPattern()`; and `MiscUtil.parseSnowflake(String)` reads an unsigned decimal (or a `-`-signed one) into a `Long` | `Message.java` lines 2527–2542 and 2572; `net/dv8tion/jda/api/utils/MiscUtil.java` lines 108–124, the same sources jar |
| Kotlin coding conventions, "Functions vs properties": prefer a property when the algorithm does not throw, is cheap to calculate or cached, and returns the same result over invocations; the six no-argument codecs are such values | [kotlinlang.org/docs/coding-conventions.html](https://kotlinlang.org/docs/coding-conventions.html) |
| A function with default arguments compiles to its full method plus a synthetic `$default` method (`launch` and `launch$default` in kotlinx-coroutines-core 1.10.2's dump), and adding a parameter, even with a default, breaks binary compatibility; the factories therefore take no default | [kotlinlang.org/docs/api-guidelines-backward-compatibility.html](https://kotlinlang.org/docs/api-guidelines-backward-compatibility.html), "Avoid adding arguments to existing API functions" |
| `-jvm-default=enable`, the default, "generates default implementations in interfaces and includes compatibility bridges and `DefaultImpls` classes"; a member added later to an interface with a body reaches an implementation compiled earlier through the JVM default method | [kotlinlang.org/docs/java-to-kotlin-interop.html](https://kotlinlang.org/docs/java-to-kotlin-interop.html) |
| A `fun interface` `TextParser<out T : Any>` and a `TextCodec<T : Any>` with a default `parse`, compiled in one module and used from another with a lambda, a `@JvmInline` value class and an `object` codec, return their value with no second wrapping, in a direct call and in a suspend caller, on 2.5.0 and 2.5.0-RC | [`../research/result-helpers-on-the-toolchain.md`](../research/result-helpers-on-the-toolchain.md) F7 (observed) |
| The research settles the interface shape, the one-vocabulary rule, the list escape (`\,` and `\\`, comma-separated, as MicroProfile Config does) and the enum factories without `reified` | [`../research/settings-and-names.md`](../research/settings-and-names.md) F2, F7, §5 and §6; [`../research/configuration-reader.md`](../research/configuration-reader.md) §6.5 and F9 |

---

## 3. Assumptions

| Assumption | If it turns out false |
|---|---|
| `kotlin.time.Duration.toIsoString()` writes the same text for the same value on every Kotlin version the library builds on, so a stored duration written today decodes later. The literal rows of [§8.2](#82-deterministic-set) pin today's text | A Kotlin move changes the text, the deterministic table fails on that move, and the duration codec writes its own ISO form (a small formatter, with the same literals as its test) before the move lands; stored text is never rewritten |
| `Duration.parseOrNull` returns `null` and never throws for any `String` | The hostile-input table of the nonfunctional set fails; the call is wrapped in `runCatching` (`mapCatching` and `recoverCatching` stay banned) and the thrown cause is dropped, since the failure carries none |
| A non-suspend interface method returning `Result<T>`, with `T` a value class declared in another module, returns its value with no second wrapping when called through the interface from that module, on 2.5.0-RC and 2.5.0, as the observed probes did | The cross-module check fails first; `TextParser`'s and `TextCodec`'s signatures cannot change without a dump the sibling units build on, so the shape is revised before the dump is committed |
| The build's Kotlin generates a `TextCodec$DefaultImpls` class and JVM default methods for the interface bodies (`-jvm-default=enable`) | The dump shows a different set of members for `TextCodec`; the reviewed dump is the record, and no test depends on it |
| The test source set sees the `internal` declarations of the main source set of the same module (as `NameSyntax` was seen) | The deterministic test of the helpers goes through the public codecs instead |
| detekt 2.0.0-alpha.6's default rules (`ReturnCount`, `CyclomaticComplexMethod`, `NestedBlockDepth`, `TooManyFunctions`, `MagicNumber`) accept the shapes of [§6](#6-file-by-file-changes) once the functions are as small as shown | The finding is read and the code changes to satisfy the rule; a `@Suppress` is added only with a one-line reason, as `suspendCatching` does |
| `Char.isWhitespace` is the whitespace of both `trim()` and `isBlank()` in every Kotlin version the library builds on | The text codec's "not blank" rule and `parse`'s trimming disagree for some character; the deterministic table of whitespace characters fails |

---

## 4. Non-goals

### No combinators and no public codec classes

`TextCodecs` is the whole supplied surface. There is no `map`, `nullable`, `default`, `oneOf` or `pair`, and no public class
for a supplied codec: the implementations are `internal`, so a consumer cannot subclass one, and a consumer's codec for its own
type implements `TextCodec` and delegates to a supplied one (the KDoc of `TextCodec` shows this). A combinator is an additive
change when a second use for it appears.

### No unbounded text and no locale

`text` takes a maximum because settings reach storage. `format` takes no `Locale`; a later `format(value, locale)` overload
with a default delegating to `format(value)` is source- and binary-compatible, so leaving it out costs nothing.

### No JDA type and no existence check

No declaration of this unit names a JDA type. An id codec checks syntax, not that the guild, role or channel exists; a stale id
read back is the caller's to handle. Only the integration test of the id codecs imports JDA.

### No serialization

No `@Serializable`, no `KSerializer`, no kotlinx-serialization dependency in core. A structured setting is a separate codec in
a separate artifact, written against `TextCodec`.

### No Java-friendly factories

No `@JvmStatic`, `@JvmName` or overload for Java callers. `Result`-returning members are mangled, and BotTools is a Kotlin
library.

### No registry and no settings

`Setting<T>` and typed access are `typed-settings` (#70); `ConfigKey` and the reader are `configuration` (#72). This unit
provides the interfaces and the codecs they hold and writes no storage call and no configuration read.

### No logging

Codecs are pure functions of their input; they log nothing and add no logging dependency
([§5.5](#55-logging)).

### No property-testing library

The round-trip tests are example-based. The version catalog has no property-testing library and none is added.

---

## 5. Design

### 5.1 Shape

Everything is in `bottools-core`, package `com.spartanlabs.bottools.text`.

```
com.spartanlabs.bottools.text
  TextParser.kt      the parse-only fun interface                       Supported Extension
  TextCodec.kt       the stored/typed/shown seam                        Supported Extension
  TextCodecs.kt      the object that supplies every codec               Stable Core
  CodecSupport.kt    the failure, the refusal message, the ASCII fold,
                     the canonical unsigned read                        Internal
  BooleanCodec.kt  BoundedTextCodec.kt  WholeNumberCodec.kt  IdCodec.kt
  DurationCodec.kt  EnumCodec.kt  ListCodec.kt                          Internal
```

`text` depends on `failure` (the failure type) and on `id` (the five ids) and on nothing else
([architecture §5.2](../architecture.md#52-dependency-direction): `text --> failure`, `text --> id`). `setting` and `config`
depend on `text`; `text` depends on neither. No declaration names a JDA, kotlinx-coroutines or kotlin-logging type, and no
Kotlin context parameter appears in a signature. The only top-level function is internal (`CodecSupport` is an `internal
object`), so no JVM facade class reaches the dump.

**The tiers, and what a consumer reaches (R-131, R-132).**

| Surface | Open or closed | Mechanism | Tier |
|---|---|---|---|
| `TextParser` | open: an application writes parsers for its own types; the member set is final | `fun interface` | `@SupportedExtension` |
| `TextCodec` | open: a plugin writes codecs for its own types; new members arrive only with defaults | interface, `encode`, `decode` and `expects` abstract, `parse` and `format` with bodies | `@SupportedExtension` |
| `TextCodecs` | closed: supplied implementations and the worked examples of the seam | `object`; each codec a property or a function | Stable Core |
| the seven codec classes, `CodecSupport` | not reachable | `internal` | Internal |

### 5.2 What each codec reads and writes

One table, every grammar defined once. "Stored" is what `encode` writes and the only text `decode` reads; "`parse` also"
is what a person may type; "`format`" is what a person sees. `expects` is the phrase every failure of the codec carries, with
the bound written as the factory's argument gives it. A value is *held* when the codec can store it.

| Codec | Held values | Stored (`encode`, `decode`) | `parse` also reads | `format` | `expects` |
|---|---|---|---|---|---|
| `boolean` | `true`, `false` | `true` or `false`, exactly | both stored spellings and `yes`, `on`, `1`, `enable`, `enabled`, `no`, `off`, `0`, `disable`, `disabled`, in any ASCII case, after trimming | as stored | `true or false` |
| `text(maxLength)` | a text with at least one non-whitespace character and at most `maxLength` Unicode code points | the text as is, whitespace kept | the same after trimming surrounding whitespace | as stored | `a text that is not blank, at most $maxLength characters long` |
| `int(range)`, `long(range)` | a number in `range` | the canonical decimal: ASCII digits, `-` for a negative, no `+`, no leading zero, no `-0` | a leading `+` directly before a digit, then the canonical decimal; surrounding whitespace is trimmed | as stored | `a whole number from ${range.first} to ${range.last}` |
| `guildId`, `userId`, `channelId`, `roleId`, `messageId` | an id; never `0` | the unsigned 64-bit decimal, canonical, up to `18446744073709551615` | the matching mention, after trimming: `<@&id>` for a role, `<#id>` for a channel, `<@id>` and `<@!id>` for a user; a guild or message id has no mention form; `0`, a sign, a non-canonical decimal and any other text fail | as stored | `a guild id`, `a user id or mention`, `a channel id or mention`, `a role id or mention`, `a message id` |
| `duration(range)` | a duration in `range` | exactly `Duration.toIsoString()` output (`PT1H30M`, `PT24H`) | every form `Duration.parseOrNull` reads (`10s`, `1h 30m`, `PT1H30M`, `P1D`), after trimming; then `range` rejects zero, negatives and infinity | `Duration.toString()` (`1h 30m`) | `a duration from ${range.start} to ${range.endInclusive}`, the bounds in `toString()` form |
| `enumeration(entries)` | a constant of `entries` | the constant's `name`, exactly | that spelling in any ASCII case, after trimming, and nothing else | the name with ASCII letters lowered | `one of ` and the formatted spellings joined by `, ` |
| `enumeration(entries, wireName)` | a constant of `entries` | `wireName(constant)`, exactly | that wire name in any ASCII case, after trimming; the constant's name is not read | `wireName(constant)` exactly as given | `one of ` and the wire names joined by `, ` |
| `list(element, size)` | a `List<T>` of `size` items, each held by `element` and each with a non-empty stored form | the elements' stored forms joined by `,`, with `\` written `\\` and `,` written `\,` inside an element; the empty list is the empty text, held only when `size` includes `0` | the same split on unescaped `,`, each element trimmed and read by `element.parse`; surrounding whitespace is trimmed | each element's `format` joined by `, ` with `,` and `\` still escaped | `a list of ${size.first} to ${size.last} items separated by commas, each ` and `element.expects` |

**How the rest follows.**

- **The stored form is canonical and `decode` is strict.** `decode` reads the stored form only; `encode(decode(t)) == t`
  whenever `decode` succeeds, so there is one stored text for a value and a value read back is written back unchanged. This
  is the contract of `TextCodec` itself, as the interface states it on `encode` and `decode`, not a property of the supplied
  codecs alone, so a store may rely on one stored text per value (an index or a comparison of stored text). The stored form
  of an existing value never changes: the stored decimal, the ISO duration, the escape, the enum spelling and the boolean
  words are all contract once a row holds them.
- **Whole numbers and ids read through a lenient call and a canonical check**: `text.toIntOrNull()?.takeIf { it.toString() ==
  text }` (and `toLongOrNull`, `toULongOrNull` the same way). The comparison rejects `+`, leading zeros, `-0` and non-ASCII
  digits in one place, whatever the standard library's reader tolerates, and the test tables pin it. An id then maps
  `0` to a failure before it constructs anything, so a codec never reaches an id's constructor with `0`.
- **Durations read through the same shape**: `Duration.parseOrNull(text)` then, for `decode`, a comparison with
  `toIsoString()`, and for both, `range` membership. `range` has a finite upper bound, so `Infinity` and an overflowed text
  never pass, and its lower bound is above zero, so zero and negatives never pass.
- **Text counts code points, not UTF-16 units**, as JDA does for Discord's limits. A text whose length in units is at most
  `maxLength` is within it without counting; one whose length exceeds twice `maxLength` is over it without counting (a code
  point is at most two units); only the texts between are counted. An oversized text is therefore refused on its length.
- **Enum spellings are checked once, when the codec is built.** The entries are snapshotted, each spelling (`name` or
  `wireName`) must be non-blank and free of surrounding whitespace, and no two spellings may be equal ignoring ASCII case, a
  constant listed twice included. `wireName` is called once per entry, at that point, and never again. ASCII case is folded
  by a hand-written function that lowers `A`–`Z` only (`String.lowercase()` folds Unicode, so the Kelvin sign would read as
  `k`), and the formatted name is that same fold, so `parse` reads back what `format` shows for every name.
- **A list reads left to right in one pass.** The scan builds the current element, treats `\` followed by `,` or `\` as the
  escaped character, and fails on `\` before anything else, on a trailing lone `\`, and on an empty element (`a,,b`, `,a`,
  `a,`); the empty text is zero elements, not one empty element. It stops as soon as an item beyond `size.last` ends, so a
  text of a million items costs a bounded amount. `decode` hands each element to `element.decode` with no trimming; `parse`
  trims it first and hands it to `element.parse`, so a list of role ids reads mentions.
- **A failure never carries the input.** Each failure is `Result.failure(ValueFormatException(expects))`, built fresh each time
  (an exception holds a mutable suppressed list, so one instance is not shared). The phrase is the codec's constant
  `expects`, for a list as for every other codec: a list's phrase names its size and its element's phrase, and a failure of
  the size, of an escape, of an empty element or of one element's read carries it alone, so no part of the text, and nothing
  derived from it, reaches a message.
- **Refusal messages hold no value.** `encode` and `format` throw `IllegalArgumentException("The value cannot be held by this
  codec: expected <expects>")`, never the value, because the value may be a secret.

### 5.3 How text becomes a value

```mermaid
flowchart TD
    typed["a person's text<br/>parse(input)"] --> trim["trim surrounding whitespace"]
    trim --> widen{"the codec's wider forms"}
    widen -->|"a mention, a leading +, a case-folded word,<br/>a duration form, a split on unescaped commas"| core["the canonical read"]
    stored["stored text<br/>decode(text)"] --> core
    core --> check{"canonical,<br/>in range or entries,<br/>within size, not 0"}
    check -->|yes| ok["Result.success(value)"]
    check -->|no| fail["Result.failure(ValueFormatException(expects))"]
    value["a value<br/>encode / format"] --> held{"held by the codec?"}
    held -->|yes| out["the stored text / the shown text"]
    held -->|no| iae["throws IllegalArgumentException<br/>a defect of the code that built the value"]
    fail -. "a store reports Corrupt; a person is told what was expected" .-> stored
```

A value that came out of `parse` or `decode` is always held, so only code that builds a value by hand can reach the refusal.
That is why a typed write of an administrator's text needs no check of its own, and a write of a hand-built value fails
before anything is stored.

### 5.4 Stages

Each stage leaves the build green. The stage ids are used in the file-by-file sections ([§6](#6-file-by-file-changes)) and in
the version-control breakdown ([§10](#10-version-control)).

| id | name | brief | kind | steps |
|---|---|---|---|---|
| s1 | The two interfaces | Adds the parse-only interface and the codec interface with their defaults and contract, and their entries in the ABI dump. | work | a: TextParser; b: TextCodec; c: Their component tests; d: The ABI dump |
| s2 | The scalar codecs | Adds the shared helpers and the boolean, bounded text and whole-number codecs behind `TextCodecs`, with their tests. | work | a: CodecSupport; b: BooleanCodec; c: BoundedTextCodec; d: WholeNumberCodec; e: The first members of TextCodecs; f: Component tests; g: Deterministic tables; h: The ABI dump |
| s3 | The id codecs | Adds the five id codecs that read the unsigned decimal and the mention and refuse zero, with their tests and the JDA check. | work | a: IdCodec and the five properties; b: The shared table; c: Component tests; d: Deterministic tables; e: The JDA integration test; f: The ABI dump |
| s4 | The duration codec | Adds the duration codec over a finite positive range, reading the ISO form strictly and every parseable form leniently. | work | a: DurationCodec; b: Component tests; c: Deterministic tables; d: The ABI dump |
| s5 | The enumeration codecs | Adds the two enum codecs, by name and by wire name, checked when built. | work | a: EnumCodec and its two factories; b: The sample enums; c: Component tests; d: Deterministic tables; e: The ABI dump |
| s6 | The list codec | Adds the list codec with its escapes and its size range. | work | a: ListCodec; b: The permissive element codec; c: Component tests; d: Deterministic tables; e: The ABI dump |
| s7 | The round trip | Pins stored, typed and shown forms of every supplied codec on one table, and the surface of the object. | work | a: The codec table; b: The round-trip test; c: The failure test; d: The surface test; e: The phrase table; f: The gating smoke cases |
| s8 | Robustness | Pins that a hostile or oversized text fails cleanly and cheaply and that no failure carries the input. | work | a: The nonfunctional tests |
| s9 | The cross-module check | Adds the check that a lambda parser, a codec over a value class and a supplied id codec work across the module boundary. | work | a: The linkage test |
| s10 | Documents | Brings the README, the CHANGELOG and CONTRIBUTING up to date. | work | a: README; b: CHANGELOG; c: CONTRIBUTING |
| s11 | Verification | Runs every check and test the change exercises. | check | a: Run the commands of section 8.7 |

`apiCheck` is part of `check`, so each of s1 to s6 regenerates the dump before it ends
([§6.7](#67-the-abi-dump-and-the-version)). s2 needs s1 (the codecs implement the interface); s3 to s6 each need s2 (the shared
helpers) and are independent of one another, except that s6's tests also use s2's `int`; s7 needs s2 to s6; s8 needs s7's
table; s9 needs s1 and s3 only; s10 follows them all.

### 5.5 Logging

This unit logs nothing and adds no logging dependency (kotlin-logging reaches core with `logging-events`). The codecs are
pure: a read, a comparison, a join. Failure is returned as a value that the caller handles and logs once, and the failure's
phrase is a constant of the codec and holds no input, so a caller may log it whole without leaking a secret. The events this
unit's neighbours will want belong to them: a stored text that does not decode is the store's `Corrupt`, logged in the
storage unit's catalogue, and a configuration value that does not parse is a problem of the reader, logged by
`config.loaded` and its siblings. This unit names no event and no level. A codec's `IllegalArgumentException` is a defect of
the calling code and is logged, if at all, where it is caught.

### 5.6 Error handling, signature by signature

Principles (R-29, Error handling, as the landed failure foundations apply them): an expected failure is a `Result.failure`
holding a `BotToolsException`; a precondition violation by the calling code throws `IllegalArgumentException`; an `Error` is
never caught. Text that arrives as data is an expected failure. A value or an argument that the calling code built wrongly
is a precondition violation. One departure: `encode` and `format` are not `Result`-returning although a value can be
outside a codec's domain, because the value is not data. It comes from the code that wrote it, or from a `parse` or `decode`
that already proved it held, as an id's constructor throws for `0` instead of returning a `Result`. The departure is stated in
the KDoc of both members.

| Signature | On failure it returns | Expected failures (a `Result`) | Programmer errors (thrown) | Where a `Result` is unwrapped |
|---|---|---|---|---|
| `TextParser<T>.parse(input: String): Result<T>` | `Result.failure(ValueFormatException)` | text the parser cannot read | an implementation that throws for any input breaks the contract; a lambda's own exception propagates, and `config` turns it into a problem for the key | by the caller: the reader, a command, a test (`getOrNull`, `exceptionOrNull`, equality) |
| `TextCodec<T>.encode(value: T): String` | cannot return a failure: it throws | none | a value outside the codec's domain: `IllegalArgumentException`, a constant message with no value in it; an implementation may refuse | not a `Result` |
| `TextCodec<T>.decode(text: String): Result<T>` | `Result.failure(ValueFormatException(expects-phrase))`, a new stackless instance | every text that is not the canonical stored form of a held value | none, for any `String`: it never throws; an `Error` is not caught | `typed-settings` maps the failure to `Corrupt`; this unit's tests read it with `getOrNull`, `exceptionOrNull` and equality |
| `TextCodec<T>.parse(input: String): Result<T>` (default) | as `decode` of the trimmed input | as `decode` | none | the administrator's command shows `expected`; the reader makes it a problem |
| `TextCodec<T>.format(value: T): String` (default) | as `encode` | none | as `encode` (a supplied override refuses what `encode` refuses) | not a `Result` |
| `TextCodec<T>.expects: String` | cannot fail | none | none | not a `Result` |
| `TextCodecs.boolean`, `guildId`, `userId`, `channelId`, `roleId`, `messageId` | cannot fail | none | none | not a `Result` |
| `TextCodecs.text(maxLength: Int)` | throws | none | `maxLength < 1`: `IllegalArgumentException` | not a `Result` |
| `TextCodecs.int(range: IntRange)`, `long(range: LongRange)` | throws | none | an empty (reversed) range | not a `Result` |
| `TextCodecs.duration(range: ClosedRange<Duration>)` | throws | none | an empty range; a lower bound not above zero; an infinite upper bound | not a `Result` |
| `TextCodecs.enumeration(entries)`, `enumeration(entries, wireName)` | throws | none | empty `entries`; a spelling that is blank or has surrounding whitespace; two spellings equal ignoring ASCII case, a duplicate included; an exception from `wireName` propagates | not a `Result` |
| `TextCodecs.list(element, size: IntRange)` | throws | none | an empty `size`; a `size` starting below `0` | not a `Result` |
| the seven internal codec classes' members | as the interface rows above | as above | as above | as above |
| `CodecSupport.failure(expects): Result<T>` (internal) | the failure it builds | none | none: `expects` is never blank for a supplied codec, so the exception's own check never fires | by the codec's caller |
| `CodecSupport.asciiLowercase`, `canonicalUnsigned`, `isAsciiDigit` (internal) | `null` from `canonicalUnsigned` for a text that is not canonical | none | none | not a `Result` |

A Java caller that passes `null` for a Kotlin `String` meets the `NullPointerException` the compiler's parameter check throws;
that is the platform's contract, not a parse failure.

---

## 6. File-by-file changes

Every file the change touches:

| File | Change | Stage |
|---|---|---|
| `bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/TextParser.kt` | new | s1 |
| `.../text/TextCodec.kt` | new | s1 |
| `.../text/CodecSupport.kt`, `BooleanCodec.kt`, `BoundedTextCodec.kt`, `WholeNumberCodec.kt` | new | s2 |
| `.../text/TextCodecs.kt` | new in s2; a member added in each of s3 to s6 | s2–s6 |
| `.../text/IdCodec.kt` | new | s3 |
| `.../text/DurationCodec.kt` | new | s4 |
| `.../text/EnumCodec.kt` | new | s5 |
| `.../text/ListCodec.kt` | new | s6 |
| `bottools-core/api/bottools-core.api` | regenerated | s1–s6 |
| `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextParserTest.kt`, `TextCodecTest.kt` | new | s1 |
| `.../component/bottools/text/TextCodecsBooleanTest.kt`, `TextCodecsTextTest.kt`, `TextCodecsWholeNumberTest.kt` | new | s2 |
| `.../deterministic/bottools/text/TextCodecsBooleanDeterministicTest.kt`, `TextCodecsTextDeterministicTest.kt`, `TextCodecsWholeNumberDeterministicTest.kt`, `CodecSupportDeterministicTest.kt` | new | s2 |
| `.../testing/support/bottools/text/IdCodecKind.kt` | new | s3 |
| `.../component/bottools/text/TextCodecsIdsTest.kt` | new | s3 |
| `.../deterministic/bottools/text/TextCodecsIdsDeterministicTest.kt` | new | s3 |
| `.../integration/bottools/text/TextCodecsJdaIntegrationTest.kt` | new | s3 |
| `.../component/bottools/text/TextCodecsDurationTest.kt`, `.../deterministic/bottools/text/TextCodecsDurationDeterministicTest.kt` | new | s4 |
| `.../testing/support/bottools/text/Shade.kt`, `ClashingSpellings.kt` | new | s5 |
| `.../component/bottools/text/TextCodecsEnumerationTest.kt`, `.../deterministic/bottools/text/TextCodecsEnumerationDeterministicTest.kt` | new | s5 |
| `.../testing/support/bottools/text/AnyTextCodec.kt` | new | s6 |
| `.../component/bottools/text/TextCodecsListTest.kt`, `.../deterministic/bottools/text/TextCodecsListDeterministicTest.kt` | new | s6 |
| `.../testing/support/bottools/text/CodecCase.kt` | new | s7 |
| `.../component/bottools/text/TextCodecsRoundTripTest.kt`, `TextCodecsFailureTest.kt`, `TextCodecsSurfaceTest.kt` | new | s7 |
| `.../deterministic/bottools/text/TextCodecsPhrasesDeterministicTest.kt` | new | s7 |
| `.../gating/bottools/text/TextCodecsGatingTest.kt` | new | s7 |
| `.../nonfunctional/bottools/text/TextCodecsNonFunctionalTest.kt` | new | s8 |
| `bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/TextParserLinkageTest.kt` | new | s9 |
| `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md` | updated | s10 |

Imports in every new file are grouped under `//region` comments as R-137 sets out. All paths of core's tests are under
`bottools-core/src/test/kotlin/com/spartanlabs/testing/`; the tests are in [§8](#8-the-tests). Every new file in `text` is
immutable by construction: `val` fields only, no mutable collection outside a function body, and no shared mutable state.

### 6.1 The two interfaces

Stage s1. Both files are in the pattern below. Members are as the architecture gives them, with `expects` abstract.

```kotlin
package com.spartanlabs.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.SupportedExtension
//endregion

/** KDoc: what a parser is; the lambda form; the contract (pure, thread-safe, never throws, never holds the input). */
@SupportedExtension
public fun interface TextParser<out T : Any> {

    /**
     * Reads [input] into a [T], or says what was expected.
     *
     * @param input the text to read, as a person typed it or a source supplied it; never `null`.
     * @return `Result.success` of the value, or `Result.failure` of a `ValueFormatException` whose `expected` says what was
     *   expected and never holds the input. It never throws, for any [input].
     */
    public fun parse(input: String): Result<T>
}

/** KDoc: the three forms; the contract; the permission to refuse a value; the delegation example. */
@SupportedExtension
public interface TextCodec<T : Any> : TextParser<T> {

    /** The stored form of [value]: canonical, one text for one value, never changed for an existing value. */
    public fun encode(value: T): String

    /** Reads the stored form only, strictly: a failure for any text [encode] could not have written. */
    public fun decode(text: String): Result<T>

    /** What a person types; defaults to [decode] of the trimmed [input]. */
    override fun parse(input: String): Result<T> = decode(input.trim())

    /** What a person sees; defaults to [encode]. */
    public fun format(value: T): String = encode(value)

    /** A phrase for help and errors: what a value looks like, never an input. */
    public val expects: String
}
```

- **Error handling.** `parse` and `decode` return a failure for every bad input and never throw. `encode` and `format` throw
  `IllegalArgumentException` for a value the codec cannot hold; the KDoc of both says an implementation *may* refuse so, that
  it is a programming error, and that a value that came from `decode` or `parse` is always held. `@throws
  IllegalArgumentException` is on both.
- **Mutability and concurrency.** The contract in the KDoc: an implementation is pure and thread-safe. `expects` is read once
  by the supplied codecs that embed it (a list's `expects` holds its element's), so a custom codec returns the same text each
  time.
- **KDoc of `TextCodec`** carries, besides the contract: the three forms and who uses which (a store decodes, an
  administrator's command parses and formats); `decode(encode(v)) == v` for every `v` the codec holds, and that the stored
  form of an existing value never changes; that `decode` is strict, so a text `encode` could not have produced is a
  failure; that a failure is a `ValueFormatException` of `expects` and never the input; that new members arrive only with
  defaults; and a worked example, a codec for a value class that delegates to a supplied one:

  ```kotlin
  @JvmInline value class Nickname(val value: String)

  object NicknameCodec : TextCodec<Nickname> {
      private val inner = TextCodecs.text(32)
      override val expects: String get() = inner.expects
      override fun encode(value: Nickname): String = inner.encode(value.value)
      override fun decode(text: String): Result<Nickname> = inner.decode(text).map { Nickname(it) }
  }
  ```

  The sample uses `map`, which does not catch, and not `mapCatching`, which the build bans.
- **`TextParser` KDoc** says a lambda is a parser (`TextParser { Result.success(it.toInt()) }`), that every supplied codec is
  one, and that a configuration key and a setting of one type therefore read the same spellings.
- **Consumer surface (R-132).** `TextParser`: open to implement or to write as a lambda; the member set is final. `TextCodec`:
  open to implement; additive later: members with a body (a `format(value, locale)` overload delegating to `format(value)`,
  say); never: a new abstract member, a changed signature, a move to another package. `@SupportedExtension` needs no opt-in.

### 6.2 `TextCodecs`

Stage s2 creates the object with the scalar members; s3 to s6 add the rest.

```kotlin
public object TextCodecs {
    public val boolean: TextCodec<Boolean> = BooleanCodec
    public val guildId: TextCodec<GuildId> = IdCodec("a guild id", emptyList(), { GuildId(it) }, { it.value })
    public val userId: TextCodec<UserId> = IdCodec("a user id or mention", listOf("<@!", "<@"), { UserId(it) }, { it.value })
    public val channelId: TextCodec<ChannelId> = IdCodec("a channel id or mention", listOf("<#"), { ChannelId(it) }, { it.value })
    public val roleId: TextCodec<RoleId> = IdCodec("a role id or mention", listOf("<@&"), { RoleId(it) }, { it.value })
    public val messageId: TextCodec<MessageId> = IdCodec("a message id", emptyList(), { MessageId(it) }, { it.value })

    public fun text(maxLength: Int): TextCodec<String> = BoundedTextCodec(maxLength)
    public fun int(range: IntRange): TextCodec<Int> = WholeNumberCodec(range) { it.toIntOrNull() }
    public fun long(range: LongRange): TextCodec<Long> = WholeNumberCodec(range) { it.toLongOrNull() }
    public fun duration(range: ClosedRange<Duration>): TextCodec<Duration> = DurationCodec(range)
    public fun <E : Enum<E>> enumeration(entries: List<E>): TextCodec<E> =
        EnumCodec(entries, { it.name }, CodecSupport::asciiLowercase)
    public fun <E : Enum<E>> enumeration(entries: List<E>, wireName: (E) -> String): TextCodec<E> =
        EnumCodec(entries, wireName) { it }
    public fun <T : Any> list(element: TextCodec<T>, size: IntRange): TextCodec<List<T>> = ListCodec(element, size)
}
```

The long constructor lines above are shown on one line for the signature's sake; the file wraps them at 120.

- **Properties, not functions, for the no-argument codecs**: they never throw, are cheap and return the same codec each time,
  which the Kotlin conventions' "functions vs properties" asks for. Each is initialised once at the object's
  initialisation; the codecs are immutable and shared by every thread.
- **Functions take every parameter and no default.** A default argument compiles to a `$default` method beside the method, and
  adding a parameter later breaks binary compatibility whether or not it has a default; a new capability is a new overload or
  a new member. No factory is `reified` and none is `inline`.
- **Two `enumeration` overloads, not one with a default**, for the same reason; the first takes `Enum.name` as the spelling
  and shows its ASCII-lowered form, the second takes the wire name and shows it exactly.
- **The codecs define no `equals`.** Two `TextCodecs.int(1..5)` are two instances with one behaviour. A consumer compares
  behaviour, never instances; a `Setting` compares by identity anyway.
- **KDoc** on the object states the properties of the supplied codecs once: `decode(encode(v)) == v`;
  `encode(decode(t)) == t` whenever `decode` succeeds; `parse(format(v)) == v` for every value a person can type; every
  failure is a `ValueFormatException` of the codec's `expects`; a factory throws `IllegalArgumentException` for an invalid
  argument, when it is called; `encode` and `format` throw it for an unheld value. Each member has its own KDoc with the row
  of [§5.2](#52-what-each-codec-reads-and-writes) in prose, `@param` for each parameter, `@return` and `@throws`.
- **Consumer surface (R-132).** Closed: an object of supplied implementations, whose classes are internal. Additive later: a
  new codec as a new member (`uuid`, `url`, a JSON codec in another artifact), a new overload with a different arity. Never: a
  default argument on an existing factory, a change of any stored form, a move of the package or the object.

### 6.3 The shared helpers

Stage s2. **`CodecSupport.kt`**, an `internal object`; its KDoc states each helper's contract although Dokka does not publish an
internal declaration.

```kotlin
internal object CodecSupport {
    /** A failure whose `expected` is [expects]: a new stackless instance per call. */
    fun <T> failure(expects: String): Result<T> = Result.failure(ValueFormatException(expects))

    /** The message of the `IllegalArgumentException` an unheld value earns: constant per codec, never the value. */
    fun refusal(expects: String): String = "The value cannot be held by this codec: expected $expects"

    /** [text] with `A`-`Z` lowered and every other character unchanged: an ASCII fold, not a Unicode one. */
    fun asciiLowercase(text: String): String

    /** Whether [char] is `0`-`9`; `Char.isDigit` also accepts non-ASCII digits. */
    fun isAsciiDigit(char: Char): Boolean = char in '0'..'9'

    /** The unsigned decimal [text] reads as, or `null` unless [text] is exactly its canonical decimal. */
    fun canonicalUnsigned(text: String): ULong? = text.toULongOrNull()?.takeIf { it.toString() == text }
}
```

- `asciiLowercase` is a single pass over the characters that allocates only when a character needs lowering, and is the one
  fold for the boolean words, the enum spellings and the enum `format`.
- Nothing in `CodecSupport` catches an exception, and `failure` is the only place a `ValueFormatException` is built, so the
  rule "never the input" has one place to hold.

### 6.4 The seven codecs

Each is `internal`, immutable (`val` fields, no `var`), and implements `TextCodec` with expression bodies. Stage in brackets.

**`BooleanCodec`** (s2), `internal object BooleanCodec : TextCodec<Boolean>`.
`encode(value) = value.toString()`; `decode` matches `"true"` and `"false"` and fails otherwise; `parse` trims, folds with
`asciiLowercase` and looks the word up in two private immutable sets (`setOf("true", "yes", "on", "1", "enable", "enabled")`
and the false words); `expects = "true or false"`. `format` is the default.

**`BoundedTextCodec`** (s2), `internal class BoundedTextCodec(private val maxLength: Int)`.
`init { require(maxLength >= 1) { ... } }`; a private `holds(text)` is `text.isNotBlank() && withinMaximum(text)`, where
`withinMaximum` is `text.length <= maxLength || (text.length.toLong() <= maxLength.toLong() * 2 && text.codePointCount(0,
text.length) <= maxLength)`. `encode(value)` is `require(holds(value)) { CodecSupport.refusal(expects) }` then `value`;
`decode(text)` is `text` when `holds(text)` else `CodecSupport.failure(expects)`; `parse` is the interface default
(`decode(input.trim())`); `expects = "a text that is not blank, at most $maxLength characters long"`. A text of exactly
`maxLength` units, of units between `maxLength` and twice it with at most `maxLength` code points (supplementary characters),
and a lone surrogate (one code point) are within; a text of more than twice `maxLength` units never reaches the count.

**`WholeNumberCodec`** (s2), `internal class WholeNumberCodec<T>(private val range: ClosedRange<T>, private val read: (String)
-> T?) : TextCodec<T> where T : Any, T : Comparable<T>`.
`init { require(!range.isEmpty()) { ... } }`; `decode(text)` is `read(text)?.takeIf { it.toString() == text && it in range }`
turned into a success, else `failure(expects)`; `encode(value)` is `require(value in range) { refusal }` then `value.toString()`;
`parse(input)` trims, drops one leading `+` only when a digit follows it (`withoutLeadingPlus`), and decodes;
`expects = "a whole number from ${range.start} to ${range.endInclusive}"`. One generic class serves `Int` and `Long`, since
only the lenient reader differs.

**`IdCodec`** (s3), `internal class IdCodec<T : Any>(override val expects: String, private val mentionOpeners: List<String>,
private val wrap: (Long) -> T, private val unwrap: (T) -> Long) : TextCodec<T>`.
`encode(value)` is `unwrap(value).toULong().toString()` (it cannot refuse: an id is never `0`); `decode(text)` is
`CodecSupport.canonicalUnsigned(text)?.toLong()?.takeIf { it != 0L }` wrapped by `wrap`, else `failure(expects)`, so `0` is
checked before any id is constructed and the constructor's `IllegalArgumentException` is never reachable; `parse(input)`
trims, strips a mention when the text starts with one of `mentionOpeners` and ends with `>` (the user-id codec lists `<@!`
before `<@`; the remainder is read strictly, so `<@&5>` fails for a user: its remainder `&5` is not a decimal), and decodes the
remainder. `format` is the default.

**`DurationCodec`** (s4), `internal class DurationCodec(private val range: ClosedRange<Duration>) : TextCodec<Duration>`.
`init` requires a non-empty range, `range.start > Duration.ZERO` and `range.endInclusive.isFinite()`;
`encode(value)` is `require(value in range) { refusal }` then `value.toIsoString()`; `decode(text)` is
`Duration.parseOrNull(text)?.takeIf { it in range && it.toIsoString() == text }`; `parse(input)` is
`Duration.parseOrNull(input.trim())?.takeIf { it in range }`; `format(value)` is the same `require` then `value.toString()`;
`expects = "a duration from ${range.start} to ${range.endInclusive}"`. The import is `kotlin.time.Duration`; the build bans
`java.time.Duration` in core.

**`EnumCodec`** (s5), `internal class EnumCodec<E : Enum<E>>(entries: List<E>, spelling: (E) -> String, show: (String) -> String)
: TextCodec<E>`.
At construction: `require(entries.isNotEmpty())`; one pass over `entries` computes each spelling, requires it to be
non-blank and free of surrounding whitespace, and builds three immutable maps, `spellingOf: Map<E, String>`,
`byStored: Map<String, E>` and `byFolded: Map<String, E>` (key `asciiLowercase(spelling)`), requiring that no key of
`byFolded` is added twice. `encode(value)` is `spellingOf[value]` or a `require` failure; `format(value)` is `show` of it,
refusing what `encode` refuses; `decode(text)` is `byStored[text]`; `parse(input)` is `byFolded[asciiLowercase(input.trim())]`;
`expects = "one of " + shown spellings joined by ", "`. `wireName` is not retained after the constructor returns.

**`ListCodec`** (s6), `internal class ListCodec<T : Any>(private val element: TextCodec<T>, private val size: IntRange) :
TextCodec<List<T>>`.
`init` requires a non-empty `size` starting at `0` or above; `expects` is built once from `size` and `element.expects`.
A private `split(text, maxItems)` is one pass with a local `StringBuilder` and `ArrayList` that unescapes as it goes and
returns the parts (none for the empty text), or `null` at the first empty element, bad escape or item beyond `maxItems`, so
it stops there without reading the rest. `read(text, trimItems, readItem)` calls `split`, turns `null` and a count below `size.first` into
`failure(expects)`, and otherwise reads the parts in order: when `trimItems` is set it trims each part first and treats one
that is empty after trimming as a failure, since the empty element is a failure however the element codec reads `""`; it
fails with `failure(expects)` at the first part `readItem` fails on, and returns `Result.success(parts.toList())`. Every
failure carries the list's `expects` alone, whichever item failed. `decode(text)` is `read(text, false,
element::decode)`; `parse(input)` is `read(input.trim(), true) { element.parse(it) }`. `encode(value)` requires
`value.size in size`, requires each element's `element.encode` to be non-empty (and so to be held), and joins the escaped
stored forms with `,`; `format(value)` does the same checks and joins each element's escaped `format` with `, `. The
empty list is `""`. The result of `decode` and `parse` is an immutable copy of what was read.

**Detekt.** Each function above is small enough for `ReturnCount`, `CyclomaticComplexMethod` and `NestedBlockDepth` at their
defaults; the list scan is split into `split`, `read` and the escape helper so that none exceeds them. A numeral is a named
constant or one of `-1`, `0`, `1`, `2`, which `MagicNumber` ignores. No `@Suppress` is planned.

### 6.5 The cross-module check

Stage s9. **`bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/TextParserLinkageTest.kt`**
(new), package `com.spartanlabs.testing.integration.bottools.linkage`, beside `ResultHelpersLinkageTest`. It declares, private to
the file, `@JvmInline value class Percent(val raw: Long)`, a `PercentCodec : TextCodec<Percent>` object (its three abstract
members written, `parse` and `format` left to the interface defaults), and its own private `inBothContexts` with the same body as
`ResultHelpersLinkageTest`'s (a body on `Dispatchers.Default` through `runBlocking`, then on `runTest`). The helper is copied
rather than shared because the landed file's is `private`; extracting one support file when a third guard appears is a
follow-up ([§12](#12-sequencing-and-follow-ups)). Each case runs `inBothContexts`:

- `a lambda parser returns its value through the interface`: `TextParser<Int> { Result.success(it.toInt()) }` called as a
  `TextParser<Int>`; the success equals `Result.success(5)`, `getOrThrow()` is `5`, `map { it + 1 }` is `6`.
- `a lambda parser over a value class of this module returns it`: `TextParser<Percent> { Result.success(Percent(it.toLong())) }`;
  equality, `getOrThrow().raw`, `map { it.raw + 1 }`.
- `a lambda parser's failure is the instance it returned`: `Result.failure(ValueFormatException("a whole number"))`;
  `exceptionOrNull()` is the same instance.
- `a codec of this module is a parser`: `PercentCodec` held as a `TextParser<Percent>` and as a `TextCodec<Percent>`;
  `decode`, `encode`, the interface's default `parse` (which trims `" 12 "` to `12`) and default `format` all work, so the
  default methods of an interface compiled in core run for an object compiled here.
- `a supplied id codec is called through the interface`: `TextCodecs.guildId` and `TextCodecs.roleId` held as
  `TextCodec<GuildId>` and `TextParser<RoleId>`; `decode("18446744073709551615")` is `Result.success(GuildId(-1L))`,
  `parse("<@&123>")` is `Result.success(RoleId(123L))`, `decode("0")` and `parse("<@&0>")` are failures whose `expected` is
  the codec's `expects`.
- `a parser is called after a suspension`: a private `suspend fun` that `delay(1)`s, then calls `parser.parse`, for the
  lambda, the module's codec and a supplied codec; the success is read three ways, as `ResultHelpersLinkageTest.assertSuccess`
  does (equality, `getOrThrow`, `map`), via a private `assertSuccess` copy.
- `a parser is passed to a generic function of this module`: a private `fun <T : Any> readAll(parser: TextParser<T>,
  inputs: List<String>): List<Result<T>>` and a `Map<String, TextParser<*>>` of a lambda, the module's codec and a supplied
  codec, which is how `ConfigKey<T>` will hold one.
- `a parser composes with the result helpers across the boundary`: `parser.parse("7").flatMap { delay(1);
  Result.success(it + 1) }`, so a `Result` produced through the interface meets an inlined suspending lambda from core.

No new dependency: the module already has core through `api` and `kotlinx-coroutines-test`.

### 6.6 README, CHANGELOG and CONTRIBUTING

Stage s10; R-135 requires the README and CHANGELOG to move with the change.

- **`README.md`** (needs the update). Lines 19–22, the sentence beginning "Today `bottools-core` holds the three stability
  markers", gain after "the six validated names `SubscriptionKind`, `GameId`, `AccountKind`, `PluginId`, `JobId` and
  `SettingKey`" the text parsing vocabulary: `TextParser`, `TextCodec` and the supplied codecs of `TextCodecs` (booleans, bounded
  text, whole numbers, the five ids, durations, enums and lists). The artifact table row for `bottools-core` stays: it describes
  the planned shape.
- **`CHANGELOG.md`**, `## [Unreleased]` / `### Added`, one bullet in the file's style (wrapped near 120 characters), placed
  after the ids-and-names bullet that starts at line 52: the text vocabulary of `bottools-core`, in `com.spartanlabs.bottools.text`;
  `TextParser`, a parse-only `fun interface` (a lambda is a parser), and `TextCodec`, which adds the stored form (`encode`,
  `decode`), the typed form (`parse`) and the shown form (`format`), both Supported Extensions; `TextCodecs`, whose codecs
  (booleans, bounded text, whole numbers, the five ids with their mentions, durations, enums by name or wire name, and lists with
  `\,` and `\\` escapes) read only their canonical stored form in `decode`, read wider spellings in `parse`, never throw
  on a bad input and report what was expected without the input; and `encode` refusing a value the codec cannot hold with
  `IllegalArgumentException`.
- **`CONTRIBUTING.md`**, line 44, the `bottools-core` row of the module table, "Contents today": "the stability markers; the
  failure base and the `Result` helpers; the snowflake ids and the validated names" becomes "…; the snowflake ids and the
  validated names; the text parsing vocabulary". No coding rule is added: the build enforces nothing new, and the rule that
  a codec never throws from `decode` or `parse` is in the interface's KDoc.

### 6.7 The ABI dump and the version

Stages s1 to s6, each before it ends. `./gradlew :bottools-core:apiDump` regenerates `bottools-core/api/bottools-core.api`; the
diff is reviewed and never edited by hand. The reviewed output, not this prediction, is the record.

What the dump is expected to gain, after `result`:

- **`com/spartanlabs/bottools/text/TextParser`**: an `abstract interface` with `parse-IoAF18A (Ljava/lang/String;)Ljava/lang/Object;`
  (the mangled name of a function returning `Result`).
- **`com/spartanlabs/bottools/text/TextCodec`**: an `abstract interface` extending `TextParser`, with `decode-<hash>`,
  `encode`, `format`, `getExpects` and `parse-<hash>`; the members with a body appear as non-abstract methods, and, with the
  build's default `-jvm-default=enable`, a `TextCodec$DefaultImpls` class beside it.
- **`com/spartanlabs/bottools/text/TextCodecs`**: a `final class` with the static `INSTANCE`, the six getters
  (`getBoolean`, `getGuildId`, `getUserId`, `getChannelId`, `getRoleId`, `getMessageId`) and the seven functions (`text`, `int`,
  `long`, `duration`, the two `enumeration`s and `list`), each with an erased signature (`ClosedRange`, `List`, `Function1`).
- **Nothing for the internal classes** and nothing for `CodecSupport`; nothing changes for the existing entries.

The review checks that the `text` package is the only addition, that no `internal` class and no synthetic `$default` method
appears, that `TextCodecs` has exactly the members of [§1](#1-requirements) goal 4, and that the annotation
`@SupportedExtension` (binary retention) adds no line. Units that touch the dump land one after the other: this unit follows
the landed ids and names, and of this unit, the logging events and the keyed stores, which proceed side by side, each one
that lands after another regenerates the dump on top of it. The module version stays `1.0.0-SNAPSHOT`, and
`bottools-data-sqlite`'s dump is unaffected.

---

## 7. Documentation impact

- **Level 1** (R-11). KDoc on every new public declaration: the two interfaces and every member, `TextCodecs` and every
  property and function, with `@param`, `@return` and `@throws` as [§6](#6-file-by-file-changes) states, and the worked
  example on `TextCodec`; KDoc on every internal class and on `CodecSupport` although Dokka does not publish them; the
  `//region` import groups; the class KDoc of every new test, in the "Component tests - …" form. Dokka runs with
  `reportUndocumented` and `failOnWarning`, so every link in a KDoc must resolve: `[ValueFormatException]` needs its import
  in the file that links it, and `[TextCodecs]`, `[decode]` and `[expects]` are members of the same package or class. No
  existing KDoc changes: `ValueFormatException`'s statement that `expected` never holds, quotes or derives from the input
  holds for every phrase this unit passes.
- **Level 2.** Dokka renders the new package page `text`, with the interfaces and the object, in the module and in the
  aggregated reference; checked by `dokkaGeneratePublicationHtml`, the umbrella's javadoc jar and the root aggregate
  ([§8.7](#87-what-to-run-r-1025)).
- **Level 3.** `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` ([§6.6](#66-readme-changelog-and-contributing)); this plan.
  When the work lands, the architecture's [§7.4](../architecture.md#74-text-parsing-and-codecs) gets a dated note, as §7.3 got
  one for the ids, recording what this plan adds to it: `encode` and `format` refuse a value outside the codec's domain with
  `IllegalArgumentException`, so a typed write needs no check of its own for the supplied codecs; the exact surface of
  `TextCodecs`; the factory checks; and the text rule (non-blank, code points). The unit's
  [`consequences.md`](consequences.md), written beside this plan, is brought up to date at the same time. This plan does not
  edit the architecture.
- **Level 4.** The state and work boards are generated when the work lands; nothing in this plan edits one
  ([§10](#10-version-control)).

---

## 8. The tests

Every new test sits in a named set, package and path; one class per file; class names follow the existing ones
(`<Type>Test`, `<Type>GatingTest`, `<Type>DeterministicTest`, `<Type>NonFunctionalTest`). The public surface is one object, so
the classes are named `TextCodecs<Codec>…`, one per codec per set, and the cross-codec classes `TextCodecsRoundTripTest`,
`TextCodecsFailureTest` and `TextCodecsSurfaceTest`. Coverage by name is kept by one shared table, `CodecCase.ALL`, which lists
every supplied codec and which the cross-codec tests iterate. The component classes lock down behaviour and contract
(types of failure, factory checks, refusals, identities); the deterministic classes hold the literal input-to-output tables.

**Shared support** (under `bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/text/`, package
`com.spartanlabs.testing.support.bottools.text`; it is no set, so no set's task selects it, as the package of
`support.bottools.id` is none; it holds no test):

- `CodecCase.kt` (s7): `internal class CodecCase<T : Any>(val name: String, val codec: TextCodec<T>, val values: List<T>,
  val invalid: List<String>, val unheld: List<T>)` with three methods that keep the generics inside the class
  (`assertRoundTrips()`, `assertRejectsInvalid()`, `assertRefusesUnheld()`) and `companion object { val ALL: List<CodecCase<*>> }`.
  `values` are values a person can type; `invalid` are texts that fail both `decode` and `parse`; `unheld` are values
  `encode` and `format` must refuse. The rows of `ALL`:

  | Name | Codec | `values` (chosen) | `unheld` |
  |---|---|---|---|
  | `boolean` | `boolean` | `true`, `false` | none |
  | `text` | `text(5)` | `a`, `abcde`, five emoji (`\uD83D\uDE00` x5, 10 units), `a` and four emoji, `a,b`, `a\b`, `x\ny` | `""`, `"   "`, `abcdef`, six emoji |
  | `int`, two rows | `int(-10..10)`; `int(Int.MIN_VALUE..Int.MAX_VALUE)` | `-10`, `-1`, `0`, `1`, `10`; `Int.MIN_VALUE`, `Int.MAX_VALUE` | `11`, `-11`; none |
  | `long` | `long(Long.MIN_VALUE..Long.MAX_VALUE)` | `Long.MIN_VALUE`, `-1`, `0`, `Long.MAX_VALUE` | none (`long(0..9)`: `10`) |
  | the five ids | `guildId`, `userId`, `channelId`, `roleId`, `messageId` | `X(1)`, `X(175928847299117063)`, `X(Long.MAX_VALUE)`, `X(Long.MIN_VALUE)`, `X(-1)` (the last three print above `Long.MAX_VALUE`) | none |
  | `duration` | `duration(1.nanoseconds..365.days)` | `1ns`, `1500us`, `140.884ms`, `1s`, `1.5s`, `90s`, `36h`, `7d`, `1d + 1ns`, `365d` | `Duration.ZERO`, `-1s`, `Duration.INFINITE`, `366d` |
  | `enumeration` by name | `enumeration(Shade.entries)` | `Red`, `Green`, `DarkBlue` | a constant of another enum is impossible by type, so `enumeration(listOf(Red, Green))` with `DarkBlue` |
  | `enumeration` by wire name | `enumeration(Shade.entries) { wire }` with wire names `r`, `Green-Light`, `dk_blue` | the three | `DarkBlue` against a two-entry codec |
  | `list` of ints | `list(int(1..9), 0..3)` | `[]`, `[1]`, `[1, 2, 3]` | `[1, 2, 3, 4]`, `[10]` |
  | `list` of text | `list(text(10), 1..4)` | `["a,b"]`, `["a", "c\\d"]`, `["e, f", "g\\,h", ","]` | `[]`, `["", "a"]`, `["a","b","c","d","e"]` |
  | `list` of role ids | `list(roleId, 1..3)` | `[RoleId(1)]`, `[RoleId(1), RoleId(-1)]` | `[]` |
  | `list` of enums | `list(enumeration(Shade.entries), 0..3)` | `[]`, `[Red]`, `[DarkBlue, Green]` | none |
  | nested | `list(list(int(1..9), 1..3), 1..2)` | `[[1, 2], [3]]`, `[[9]]` | `[[]]` (the inner codec refuses it: size below 1) |

  `invalid` holds, for every row, the empty text and one sentinel text that no row accepts (`"SECRET-token-Zx9"`) plus the
  row's own near misses from [§8.2](#82-deterministic-set).
- `IdCodecKind.kt` (s3): `internal class IdCodecKind(val typeName: String, val decode: (String) -> Result<Any>, val parse:
  (String) -> Result<Any>, val create: (Long) -> Any, val encoded: (Long) -> String, val expects: String, val mentions:
  List<String>)` with `companion object { val ALL: List<IdCodecKind> }` listing the five by name; `mentions` holds the mention
  shapes that kind reads, as `"<@&%s>"`-style formats. Each lambda builds its codec call inside itself, so no test needs a cast.
- `Shade.kt` (s5): `enum class Shade { Red, Green, DarkBlue }`. `ClashingSpellings.kt` (s5): `enum class ClashingSpellings {
  Apple, APPLE }`.
- `AnyTextCodec.kt` (s6): `internal object AnyTextCodec : TextCodec<String>`, which holds every text, the empty one
  included (`encode` is the identity, `decode` always succeeds, `expects` is `any text`), so the list tests have an element
  codec whose stored form can be empty.

### 8.1 Component set

Package root `com.spartanlabs.testing.component.bottools.text`, under `component/bottools/text/`.

| Class | Behaviours locked down |
|---|---|
| `TextParserTest` | a lambda is a `TextParser` through SAM conversion and its `Result` is returned as the lambda made it (the same failure instance); `TextParser<Int>` is assignable to `TextParser<Any>` (the `out` projection); the interface has exactly one abstract method, `parse`; its class file carries `@SupportedExtension` (the constant pool holds `Lcom/spartanlabs/bottools/annotation/SupportedExtension;`, read as `ExperimentalForInheritanceBotToolsApiTest` reads a class file) |
| `TextCodecTest` | a test codec that writes only `encode`, `decode` and `expects` gets `parse` as `decode(input.trim())` (the text it receives, recorded, has no surrounding whitespace) and `format` as `encode`; a codec's own `parse` and `format` replace the defaults; a `TextCodec` is a `TextParser`; `encode`, `decode` and `expects` are abstract and `parse` and `format` are not; its class file carries `@SupportedExtension`; a codec may refuse a value by throwing `IllegalArgumentException` from `encode` and the default `format` then throws it too |
| `TextCodecsBooleanTest` | `decode(encode(b)) == b`; `decode` reads `true` and `false` only; `parse` trims and reads the twelve spellings in any ASCII case and not a Unicode case-fold (the Kelvin sign and the dotless `ı` in `on`-like words fail); every failure is a `ValueFormatException` whose `expected` is `expects`; the property is one shared instance |
| `TextCodecsTextTest` | `text(0)` and `text(-1)` throw `IllegalArgumentException`, `text(1)` and `text(Int.MAX_VALUE)` build; `encode` of a blank, whitespace-only, over-maximum text throws `IllegalArgumentException` whose message is `The value cannot be held by this codec: expected …` and holds none of the value; the maximum counts code points (a supplementary character is one, a lone surrogate is one, a text of twice the maximum plus one units is over without counting); the text is stored as is, whitespace kept; `parse` trims and `decode` does not; whitespace characters beyond ASCII (`\u00A0`, `\u2003`) count as whitespace for the blank rule and for `parse`, and `\u200B` does not |
| `TextCodecsWholeNumberTest` | `int` and `long` throw `IllegalArgumentException` for an empty (reversed) range and build for a single-value range; `encode` outside the range throws `IllegalArgumentException`, at both ends and at the type's bounds; `decode` reads the canonical decimal only (a `+`, a leading zero, `-0`, an Arabic-Indic digit, a fullwidth digit and an overflowing text all fail); `parse` adds only a `+` directly before a digit (`+7`, `+0` read; `++7`, `+-7`, `+ 7`, `+` and `+٣` fail); `encode(decode(t)) == t` for every text that decodes |
| `TextCodecsIdsTest` | through `IdCodecKind.ALL`: `decode` reads the canonical unsigned decimal up to `18446744073709551615` and the value read is the id with that `Long`; `0`, a sign, a non-canonical decimal and a decimal above the maximum are failures, and no input reaches an id's constructor (no exception, for `0` and for `00`); `encode` is the id's `toString()`; `parse` reads the matching mention and no other (a user reads `<@1>` and `<@!1>`, a role `<@&1>`, a channel `<#1>`; a guild and a message read none), after trimming; a mention of `0` fails; a mention is not read by `decode`; the failure's `expected` is the kind's phrase; each property is one shared instance |
| `TextCodecsDurationTest` | the factory throws `IllegalArgumentException` for an empty range, a lower bound of zero or below, an infinite lower bound and an infinite upper bound, and builds for a single-value range; `encode` and `format` throw `IllegalArgumentException` for zero, a negative, infinity and a value above the range; `decode` reads exactly `toIsoString()` output (`P1D`, `PT90S` and `PT1.5S` parse but do not decode); `parse` reads every form `Duration.parseOrNull` reads and the range then rejects zero, negatives and `Infinity`; a finite-looking overflow (`99999999999999999999d`) is a failure, not an exception; the import is `kotlin.time.Duration` |
| `TextCodecsEnumerationTest` | both factories throw `IllegalArgumentException` for empty `entries`, for two spellings equal ignoring ASCII case (`ClashingSpellings`, wire names `a` and `A`) and for a constant listed twice, and for a wire name that is empty, blank or has surrounding whitespace; `wireName` is called exactly once per entry, at build; a later change to the list passed in does not change the codec; `encode` and `format` throw `IllegalArgumentException` for a constant outside the entries; `decode` reads the stored spelling exactly; `parse` reads it in any ASCII case and not a Unicode fold (a wire name `k` does not read the Kelvin sign); with a wire name the constant's name is not read by `decode` or `parse`; `format` is the lowered name, or the wire name exactly |
| `TextCodecsListTest` | the factory throws `IllegalArgumentException` for an empty `size` and a `size` starting below `0`, and builds for `0..0` and `0..Int.MAX_VALUE`; the empty list is held only when `size` includes `0` and its stored form is `""`; with `0` outside `size` the empty text is a failure; `encode` throws `IllegalArgumentException` for a size outside the range, for an element the element codec refuses and for an element whose stored form is empty (`AnyTextCodec`); `decode` splits on unescaped `,` without trimming, so `1, 2` fails and `parse` reads it; a `\` before anything but `,` or `\`, a trailing lone `\` and an empty element (`a,,b`, `,a`, `a,`, `,`) are failures; every failure, of the size, an escape, an empty element or one element's read, carries the list's `expects` alone, the same phrase whichever item failed; a list of role ids reads mentions through `parse` and not through `decode`; the result is an immutable copy; a nested list round-trips; the text of a million items fails without building a million elements |
| `TextCodecsRoundTripTest` | over `CodecCase.ALL` and every value of each: `decode(encode(v)) == Result.success(v)`; `encode(decode(encode(v)).getOrThrow()) == encode(v)`; `parse(format(v)) == Result.success(v)`; `parse(encode(v)) == Result.success(v)`; `encode(v)` is the same on two calls |
| `TextCodecsFailureTest` | over `CodecCase.ALL` and its `invalid` texts: `decode` and `parse` return a failure and never throw; the failure is a `ValueFormatException` whose `expected` equals `expects` and whose `message` is `The text is not valid: expected <expected>`; it has no cause, an empty stack trace, and is a new instance on each call; neither `message` nor `expected` holds the sentinel; `encode` and `format` of each `unheld` value throw `IllegalArgumentException` whose message holds no part of the value |
| `TextCodecsSurfaceTest` | the declared public members of `TextCodecs` are exactly the six getters and the seven functions of [§1](#1-requirements) goal 4 (name and parameter types), with no `$default` method, no public field other than `INSTANCE`, and the class is `final`; every getter returns `TextCodec`; each of the six properties returns the same instance on two reads |

### 8.2 Deterministic set

Package root `com.spartanlabs.testing.deterministic.bottools.text`. Each case is a run of `assertEquals` pairs, a literal input
and its literal output, as the existing deterministic tests are written. Rows of the form `x → y` read "`decode` or `parse` of
`x` is `Result.success(y)`", and `x → ✗` is `Result.failure(ValueFormatException(<expects>))`, compared by `expected`.

**`CodecSupportDeterministicTest`** (`deterministic/bottools/text/CodecSupportDeterministicTest.kt`, through the internal
helpers; the test source set sees `internal`). `asciiLowercase`: `ABC` → `abc`; `aBc1_-` → `abc1_-`; `` → ``; `ÀÉ` → `ÀÉ`;
`İ` (U+0130) unchanged; the Kelvin sign `\u212A` unchanged; `ǅ` unchanged. `canonicalUnsigned`: `0` → `0`; `7` → `7`;
`18446744073709551615` → that value; `18446744073709551616`, `+7`, `007`, `-0`, `-1`, ``, `٣` (U+0663), `１` (U+FF11), `1 `,
` 1`, `0x1` → `null`. `isAsciiDigit`: `0`, `9` true; `٣`, `１`, `a`, `/`, `:` false.

**`TextCodecsBooleanDeterministicTest`** (`boolean`). `decode`: `true` → `true`; `false` → `false`; ✗ for ``, `TRUE`, `True`,
`yes`, `1`, ` true`, `true `, `on`, `t`, `truee`. `parse`: `true`, `TRUE`, `True`, `tRuE`, `yes`, `YES`, `on`, `On`, `1`,
`enable`, `ENABLED`, `enabled`, ` yes\n` → `true`; `false`, `FALSE`, `no`, `No`, `off`, `OFF`, `0`, `disable`, `disabled`,
`Disabled` → `false`; ✗ for ``, ` `, `y`, `n`, `2`, `-1`, `+1`, `01`, `enable d`, `yess`, `ｙｅｓ`. `encode`: `true` → `true`, `false`
→ `false`; `format` the same.

**`TextCodecsTextDeterministicTest`** (`text(5)`). `decode`: `a` → `a`; `abcde` → `abcde`; ` a ` → ` a `; five emoji (10 units) →
the same; `a` and four emoji (9 units) → the same; ✗ for ``, ` `, `\t\n`, `abcdef`, six emoji (12 units, over twice the
maximum), five emoji and `a` (11 units, over twice the maximum). `parse`: ` a ` → `a`; `  abcde  ` → `abcde`; `\u00A0a\u00A0` → `a`;
✗ for ` `, `  abcdef `. `encode`: `a` → `a`; ` a ` → ` a `; `""`, `   `, `abcdef` and six emoji throw `IllegalArgumentException`.

**`TextCodecsWholeNumberDeterministicTest`** (`int(-10..10)`, `int(Int.MIN_VALUE..Int.MAX_VALUE)`, `long(Long.MIN_VALUE..Long.MAX_VALUE)`,
`long(0..9)`). `decode` of `int(-10..10)`: `0`, `7`, `-7`, `10`, `-10` → themselves; ✗ for `11`, `-11`, `+7`, `007`, `-0`, `00`,
``, `-`, `+`, `1.0`, `1e1`, `1 `, `\n1`, ` 1`, `٣`, `１`, `2147483648`, `0x10`. `parse`: `+7` → `7`; `+0` → `0`; `7`; ` 7 `
→ `7`; `+10` → `10`; ✗ for `+11`, `++7`, `+-7`, `+ 7`, `+`, `+007`, `-+7`, `+٣`, `+0x1`. The full-range `int` reads
`2147483647` and `-2147483648`; the full-range `long` reads `9223372036854775807` and `-9223372036854775808` and fails
`9223372036854775808`. `encode`: `-10` → `-10`, `0` → `0`, `Long.MIN_VALUE` → `-9223372036854775808`; `11` throws for
`int(-10..10)`.

**`TextCodecsIdsDeterministicTest`** (through `IdCodecKind.ALL`). `decode`: `1` → id(1); `175928847299117063` → itself;
`9223372036854775807` → id(`Long.MAX_VALUE`); `9223372036854775808` → id(`Long.MIN_VALUE`); `18446744073709551615` → id(`-1`);
✗ for `0`, `00`, `01`, `+1`, `-1`, `18446744073709551616`, ``, `<@1>`, ` 1`, `1 `, `٣`, `0x1`. `encode`: id(`-1`) →
`18446744073709551615`; id(`Long.MIN_VALUE`) → `9223372036854775808`. `parse`, for the user-id codec: `<@123>`, `<@!123>`, ` <@123> ` →
user 123; ✗ for `<@&123>`, `<#123>`, `<@0>`, `<@!0>`, `<@!!123>`, `<@ 123>`, `<@123`, `@123>`, `<@+123>`, `<@-123>`, `<@007>`,
`<@18446744073709551616>`; for the role codec: `<@&123>` → role 123, `<@&18446744073709551615>` → role(`-1`), ✗ for `<@123>`,
`<@!123>`, `<#123>`; for the channel codec: `<#123>` → channel 123, ✗ for `<@123>`; for the guild and message codecs: `123` →
the id and ✗ for `<@123>`, `<#123>`, `<@&123>`.

**`TextCodecsDurationDeterministicTest`** (`duration(1.seconds..7.days)`, and `duration(1.nanoseconds..365.days)` for the small
values). `decode`: `PT1S` → `1s`; `PT1M30S` → `90s`; `PT1H30M` → `1h 30m`; `PT24H` → `1d`; `PT168H` → `7d`; `PT1.500S` →
`1.5s`; ✗ for `PT0S`, `PT0.999S`, `PT169H`, `PT-1S`, `-PT1S`, `Infinity`, `PT9999999999999H`, `1h 30m`, `P1D`, `PT1.5S`, `PT90S`,
` PT1S`, `PT1S `, ``, `10`, `10s`. `parse`: `10s`, `1h 30m`, `1h30m`, `PT1H30M`, `90s`, `1.5h`, `P1D`, `+30s`, ` 30s `, `7d` →
the durations they spell; ✗ for `0s`, `-5s`, `Infinity`, `+Infinity`, `10`, `10 s`, ``, `PT0S`, `8d`, `99999999999999999999d`.
`encode`: `90s` → `PT1M30S`; `1.5s` → `PT1.500S`; `7d` → `PT168H`; `1ms` (second codec) → `PT0.001S`. `format`:
`90.minutes` → `1h 30m`, `1.seconds` → `1s`, `1.5.seconds` → `1.5s`, `7.days` → `7d`,
`36.hours` → `1d 12h`, `140.884.milliseconds` (second codec) → `140.884ms`. Every literal is the Kotlin 2.5.0 output at the
lines cited in [§2.2](#22-outside-world-facts-this-unit-rests-on); the table is also the pin that a Kotlin move does not
change the stored form ([§3](#3-assumptions)).

**`TextCodecsEnumerationDeterministicTest`** (`enumeration(Shade.entries)`, and with wire names `r`, `g`, `Dk-Blue`).
By name: `decode` `Red`, `Green`, `DarkBlue` → themselves; ✗ for `red`, `RED`, `darkblue`, ``, `Red `, `Blue`, `Purple`;
`parse` `red`, `RED`, `Red`, ` green `, `darkblue`, `DARKBLUE`, `dArKbLuE` → the constants; ✗ for `dark blue`, `dark_blue`, `Re`, ``;
`encode` `Red` → `Red`, `DarkBlue` → `DarkBlue`; `format` `Red` → `red`, `DarkBlue` → `darkblue`; `expects` `one of red, green,
darkblue`. By wire name: `decode` `r` → `Red`, `Dk-Blue` → `DarkBlue`; ✗ for `R`, `Red`, `dk-blue`; `parse` `R`, ` r `, `DK-BLUE`,
`dk-blue` → the constants; ✗ for `red`, `DarkBlue`; `encode` `DarkBlue` → `Dk-Blue`; `format` `DarkBlue` → `Dk-Blue` and
`Red` → `r`; `expects` `one of r, g, Dk-Blue`. A two-entry codec `enumeration(listOf(Red, Green))`: `parse` `darkblue` → ✗.

**`TextCodecsListDeterministicTest`** (`list(int(1..9), 0..3)` as `ints`; `list(int(1..9), 1..3)` as `nonEmpty`;
`list(text(10), 0..5)` as `texts`; `list(roleId, 1..3)` as `roles`). `ints.decode`: `` → `[]`; `1` → `[1]`; `1,2,3` →
`[1, 2, 3]`; ✗ for `1,2,3,4`, `1,,2`, `,1`, `1,`, `,`, ` 1,2`, `1, 2`, `0`, `a`, `1\2`, `1\`, `\`. `nonEmpty.decode`: `` → ✗.
`ints.parse`: `1, 2 ,3` → `[1, 2, 3]`; ` 1,2 ` → `[1, 2]`; `+1,+2` → `[1, 2]`; `` → `[]`; `   ` → `[]`; ✗ for `1,,2`, `1, ,2`,
` , `, `1,2,3,4`, `1,x`. The failures: `1,x`, `1,,2` and `1,2,3,4` each fail with `expected` `a list of 0 to 3 items
separated by commas, each a whole number from 1 to 9`.
`texts.encode`: `["a,b", "c\\d"]` → `a\,b,c\\d`; `["a"]` → `a`; `[]` → ``; `texts.decode`: `a\,b,c\\d` → `["a,b", "c\\d"]`; ✗
for `a\`, `a\x`, `a\ b`, `\`, `a,\`; `texts.format`: `["a,b", "c\\d"]` → `a\,b, c\\d`; `texts.parse`: `a\,b, c\\d` →
`["a,b", "c\\d"]`. `roles.parse`: `<@&1>, <@&2>` → `[RoleId(1), RoleId(2)]`; ✗ for `<@&1>,` and `<@1>`; `roles.decode`: `1,2` →
`[RoleId(1), RoleId(2)]` and ✗ for `<@&1>`. `nested` (`list(list(int(1..9), 1..3), 1..2)`): `encode` `[[1, 2], [3]]` → `1\,2,3`; `format` →
`1\, 2, 3`; `decode` `1\,2,3` → `[[1, 2], [3]]`.

**`TextCodecsPhrasesDeterministicTest`** (`deterministic/bottools/text/TextCodecsPhrasesDeterministicTest.kt`, s7): the literal
`expects` of every supplied codec: `boolean` `true or false`; `text(100)` `a text that is not blank, at most 100 characters
long`; `int(1..10)` `a whole number from 1 to 10`; `long(-5..5)` `a whole number from -5 to 5`; the five ids `a guild id`, `a
user id or mention`, `a channel id or mention`, `a role id or mention`, `a message id`; `duration(1.minutes..7.days)` `a duration
from 1m to 7d`; the two enums above; `list(int(1..9), 0..3)` `a list of 0 to 3 items separated by commas, each a whole number
from 1 to 9`; the nested list `a list of 1 to 2 items separated by commas, each a list of 1 to 3 items separated by commas,
each a whole number from 1 to 9`.

### 8.3 Gating set

Package root `com.spartanlabs.testing.gating.bottools.text`, under `gating/bottools/text/`. One smoke case per family, which a
contributor runs before a commit; the component set holds the rest.

| Class | Case | Asserts |
|---|---|---|
| `TextCodecsGatingTest` | `every supplied codec stores a value, reads it back and shows it so a person can type it again` | over `CodecCase.ALL`, for the first value of each: `decode(encode(v)) == Result.success(v)` and `parse(format(v)) == Result.success(v)` |
| | `a lambda is a parser and a failure says what was expected, never the input` | `TextParser { Result.success(it.length) }` parses; `TextCodecs.int(1..10).parse("SECRET-token-Zx9")` is a failure whose `expected` is `a whole number from 1 to 10` and whose `message` does not hold the sentinel |
| | `a codec refuses a value it cannot hold and a factory refuses an argument it cannot use` | `TextCodecs.int(1..10).encode(11)` and `TextCodecs.text(3).encode(" ")` throw `IllegalArgumentException`; `TextCodecs.int(5..1)` and `TextCodecs.text(0)` throw it too |

### 8.4 Integration set

**In `bottools-core`:** package `com.spartanlabs.testing.integration.bottools.text`, under `integration/bottools/text/`.

**`TextCodecsJdaIntegrationTest`** (`TextCodecsJdaIntegrationTest.kt`, s3): the id codecs against JDA 6.7.0's real
`Message.MentionType` patterns and `MiscUtil.parseSnowflake`, which the test calls without implementing any JDA interface. It
imports no `java.time` type.

- For each of the five codecs and each mention shape JDA has a pattern for (`USER` with and without `!`, `ROLE`, `CHANNEL`), over
  the ids `1`, `175928847299117063`, `Long.MAX_VALUE`, `Long.MIN_VALUE` and `-1` printed as JDA prints them: the codec's
  `parse` accepts the mention exactly when the matching pattern `matches` it, the pattern's first group is the codec's
  stored form, and the id the codec reads has that group as its `toString()`. A mention of another kind is rejected both by
  the codec and by the pattern of the codec's own kind, and the guild and message codecs, for which JDA has no pattern,
  reject every mention, so the codecs and JDA's patterns agree on which mention belongs to which kind.
- The stored decimal is what JDA reads: for the same ids, `MiscUtil.parseSnowflake(codec.encode(id))` equals `id.value`, the
  unsigned values above `Long.MAX_VALUE` included.
- **Where the two differ, on purpose, and the test says so by name:** JDA's pattern matches `<@0>`, `<@007>` and a decimal
  above `18446744073709551615`, and the codec rejects them (an id is never `0`, the text is canonical, the value must fit);
  JDA's `parseSnowflake` accepts a `-`-signed decimal and the codec rejects it.
- The test is in the integration set because it checks data exchange with a third-party interface (R-12); it sits in a
  package named for the production package it covers, `text`, beside `id`.

**In `bottools-data-sqlite`:** package `com.spartanlabs.testing.integration.bottools.linkage`, under
`bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/`.

**`TextParserLinkageTest`** (`TextParserLinkageTest.kt`, s9; specified in [§6.5](#65-the-cross-module-check)): the cases that
declare a lambda `TextParser`, a `TextCodec` over a value class of that module and a call of a supplied id codec through
the interface, each in `inBothContexts`. It is the guard that runs on every Kotlin version change, as
`ResultHelpersLinkageTest` is, and it fails first if the observed behaviour of the parser seam stops holding.

### 8.5 Nonfunctional set

Package `com.spartanlabs.testing.nonfunctional.bottools.text`, under `nonfunctional/bottools/text/`.

**`TextCodecsNonFunctionalTest`** (`TextCodecsNonFunctionalTest.kt`, s8, through `CodecCase.ALL`; robustness, security and
performance of the way in for text). Its KDoc opens "Non-functional tests - …" as the existing ones do.

| Case | Asserts |
|---|---|
| `an input far past any bound fails cleanly` | for every codec, `decode` and `parse` of each of: 1,000,000 of `a`; of `1`; of `,`; of `\`; of ` ` (spaces); of `<`; of `\uD83D\uDE00`; `"1,"` repeated 500,000 times; `PT` followed by 1,000,000 of `1`; return a failure with a `ValueFormatException` (or, where the text is genuinely valid for a codec, a success) and do not throw; no `StackOverflowError` or `OutOfMemoryError` is raised; each failure's `message` is under 400 characters |
| `no failure carries the input` | each codec is given inputs that embed a sentinel (`"SECRET-token-Zx9"`, `"secret_token_zx9"` repeated, `"1,SECRET,3"` for a list, `"<@&SECRET>"`); the `message` and `expected` of each failure and the message of each refusal hold no part of the sentinel, in either case |
| `the supplied codecs are safe from many threads` | eight threads, started together, each make 10,000 calls in all, cycling through `decode`, `parse`, `encode` and `format` over the values and invalid texts of `CodecCase.ALL`, and every result equals the single-thread result; a list codec and an enum codec built once are used by all |
| `an oversized text costs the same as one just past the bound` | the cost of `text(100).parse("a" * 1_000_000)` is within a small factor of `text(100).parse("a" * 201)`: both fail on the length alone; and the cost of `list(int(1..9), 0..3).parse("1," * 500_000)` is within a small factor of `parse("1," * 5)`: both stop at the first item beyond the maximum |

The last case follows the design of the names' nonfunctional test: it compares two figures measured in the same rounds, never a
time against a fixed limit. One measurement is a batch of 10,000 calls, each result's `isFailure` added to a counter so the
work cannot be removed; 20 warm-up rounds are discarded and 30 are measured, the order of the two inputs alternating; the
statistic is each input's minimum over the measured rounds; the assertion is that the large input's minimum is at most 20
times the small input's, and the failure message gives both minima and their ratio. The constants (`BATCH`, `WARM_UP_ROUNDS`,
`MEASURED_ROUNDS`, `MAX_RATIO`, `BOUNDARY`, `HUGE`) sit in the class's companion with a one-line comment each. A scan of the
large input would cost about three orders of magnitude more than the bound allows, so the case does not flake on a loaded
machine; a ratio near the bound means the length check or the early exit moved, and the bound is not moved to make a pass.

### 8.6 Sets this change does not use

- **e2e.** There is no application flow: this unit has no entry point, I/O or composition.
- **uat.** Nothing here is a product-fit judgement; a person reads the Dokka page, which is not a test.
- **A mock or fake of any collaborator.** None: the codecs are pure; the one third-party type met is JDA's `Message.MentionType`
  and `MiscUtil`, called as they are; the module-local `TextCodec` and `TextParser` in the tests are real implementations.

### 8.7 What to run (R-1025)

Only what exercises the change; nothing that belongs only to an untouched module.

| Run | Why |
|---|---|
| `./gradlew :bottools-core:apiDump`, then `git diff bottools-core/api/` | regenerates and shows the dump for review ([§6.7](#67-the-abi-dump-and-the-version)); run before the first `check` of each of s1 to s6, and after the last change a final time to show it unchanged |
| `./gradlew :bottools-core:check` | the new tests of every set (core's `test` runs every set), `apiCheck` against the regenerated dump, `detekt`, `detektMain` and `detektTest` (`MagicNumber`, `MaxLineLength`, `ForbiddenImport`), Dokka (`reportUndocumented`, `failOnWarning`), and the four checks of what is published, `verifyJavaFloor`, `verifyNoLoggingBackend`, `verifyReleasableMetadata` and `verifyNoPublishedTestFixtures`, which `check` depends on (`build-logic/src/main/kotlin/bottools.published-library.gradle.kts:126`) |
| `./gradlew :bottools-core:gatingTest :bottools-core:componentTest :bottools-core:deterministicTest :bottools-core:integrationTest :bottools-core:nonfunctionalTest` | each set's task runs its own classes; `bottools-core/build/test-results/<task>/` holds a result file for each new class of the set (gating 1, component 12, deterministic 9, integration 1, nonfunctional 1), so a class in the wrong package is caught |
| `./gradlew :bottools-data-sqlite:check` | the module whose integration set gains the guard: its `test` task runs both linkage classes, `detektTest` reads the new file, and `apiCheck` confirms the module's dump is unchanged; its tests depend on the changed core and exercise it |
| `./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate` | the new sources and the `text` package page fold into the umbrella's jars and the root aggregate |
| `./gradlew :bottools-stats:compileTestKotlin` | proves the other module that depends on core and has test sources still compiles against the larger core; nothing in it uses a codec |

**Not run, and why.** The tests of `bottools-stats` (`bottools-http` and `bottools-plugins` have none): their sources and the
configuration they read are unchanged, none of them reaches the `text` package, and the addition of classes to core cannot
change what they call; the compile above is the proof. `build-logic`'s tests (gating, integration, component, deterministic,
nonfunctional and end-to-end): no build script, convention, version catalog entry, `config/detekt/detekt.yml` or `SampleProject`
changes, so nothing they read has moved.

**Not automated.** The Dokka rendering of the worked example in `TextCodec`'s KDoc, read on the generated page. The mangled
suffixes and the `DefaultImpls` entry of the dump, which are the build's output and are reviewed, not predicted. That
`Duration.parseOrNull` never throws for a string no table lists: the table is hostile and varied, and the contract is the
standard library's. That a Kotlin move leaves `Duration.toIsoString()` as it is: the deterministic literals fail on the move
that changes it, which is when it is learned.

---

## 9. Risks and edge cases

- **Names fixed for good.** The package `com.spartanlabs.bottools.text`, `TextParser`, `TextCodec` and `TextCodecs`, and
  the members' names and signatures, are part of the binary contract from the first release: the `Result`-returning members
  are mangled and the dump records the names. A move or a rename changes every implementation a consumer compiled.
- **Stored forms are contract.** Once a row holds text a codec wrote, that text must decode for good: the unsigned decimal of an
  id, the canonical decimal of a number, `true` and `false`, the ISO duration, an enum's `name` or wire name, the list escape
  and the text as is. `encode`'s output for an existing value never changes; a prettier text is a change of `format`, which is
  separate for that reason. Renaming an enum constant is a stored-form break, which the wire-name overload exists to avoid; a
  removed constant makes its stored text undecodable and the recovery is the administrator's clear.
- **The stored duration is the standard library's text.** It is `Duration.toIsoString()`, so a change of that text in a Kotlin
  release would make stored durations undecodable under the canonical check, or `encode` write a second form for one value.
  The deterministic literals fail on that move; the remedy is in [§3](#3-assumptions). Reading is symmetrical: `parse` accepts
  what `parseOrNull` accepts, so a Kotlin release that widens the accepted forms widens `parse` with it.
- **A list's element with an empty stored form is refused.** `[""]` and `[]` would otherwise share the text `""`, and the
  empty element is a failure on the way in. A list of lists whose inner list may be empty is therefore refused at `encode`; the
  inner codec's `size` should start at `1`. A list whose element codec can store `""` must exclude it.
- **A text is not "visible".** The blank rule is Kotlin's whitespace, so `\u200B` (zero width space) and other format
  characters are non-blank, and a text of them is held. The codec does not judge what Discord renders; a consumer that needs
  more writes its own codec over `text`.
- **`format` of a text is the text.** A text setting holding `@everyone` or a mention formats as that text; sending it to Discord
  with allowed-mentions off, escaping or embedding is the command layer's, as the command model (#5) will decide.
- **A caller that builds a value by hand.** `TextCodecs.int(1..10).encode(11)` throws `IllegalArgumentException`. That is the
  rule working: a value from `parse` or `decode` is always held, so only code that constructs a value reaches it, and a typed
  write fails before it stores.
- **A third-party codec may refuse or not.** The interface says an implementation *may* throw for an unheld value; a caller that
  stores a value through an arbitrary codec and needs the guarantee checks `decode(encode(value))` itself. Only the supplied
  codecs promise the refusal.
- **JDA's patterns are wider than the codecs.** JDA's `\d+` accepts `<@0>`, leading zeros and any length, and
  `parseSnowflake` accepts a `-` sign. The codecs are canonical and bounded on purpose; the integration test names each
  difference.
- **Whitespace and ASCII case are decided once.** Trimming is Kotlin's `trim()`, which agrees with the blank rule; the case
  fold is the hand-written ASCII one, so a Turkish default locale, the Kelvin sign and the dotless `ı` change nothing, and
  `String.lowercase()`'s Unicode fold is not used.
- **A `parse` that is wider than `decode`.** A value read through `parse` is then written through `encode`, in its canonical
  form: `+5` is stored as `5`, `Yes` as `true`, `<@&1>` as `1`, `1h 30m` as `PT1H30M`. A store never holds a typed spelling.
- **A mutable list passed to `encode`.** The codec reads it once; a list another thread changes while it is read is the caller's
  to guard. `decode` and `parse` return an immutable copy.
- **Boxing.** A `TextCodec<GuildId>` boxes the value class on every call, as any generic over a value class does; irrelevant
  at handler rates.
- **A Java caller** sees mangled names for the `Result` members and the `NullPointerException` of the compiler's parameter check
  for `null`. Java is not a target ([§4](#no-java-friendly-factories)).
- **Concurrency.** Every supplied codec is immutable and stateless after construction: `val` fields, immutable maps and sets
  built before the constructor returns, no shared buffer (a list's scan builds on locals). A built codec is safe from any
  thread, and the nonfunctional set runs them from eight. **Performance:** a number, a boolean or an id costs one short read; an
  oversized text costs a length comparison (a text) or a bounded prefix (a list); a text between the bounds costs one code-point
  count; an enum costs one hash lookup.
- **detekt and Dokka.** `TextCodecs` has seven functions, under `TooManyFunctions`' default for an object; a broken KDoc link or an
  undocumented public override fails the build under `failOnWarning`. Dokka does not publish the internal classes, but
  each of their overrides is documented in place.
- **Cross-repository impact.** None for this unit. MagicBot and the plugins will write codecs for their own types against the
  interface and call the supplied ones; WebTools is not touched.

---

## 10. Version control

- **Branch:** `feat/issue-67-text-codecs`, cut from `main`. No commit sequence is proposed here.
- **Changes that land together as one coherent unit:**
  - **`feat(core): add the text parsing vocabulary`.** Stages s1 to s7: the two interfaces, `TextCodecs` and the seven internal
    codec classes with `CodecSupport`, their tests in the gating, component, deterministic and integration sets, the shared
    support files, and the regenerated dump. The dump must land with the code, since `apiCheck` fails without it, and a test
    must land with the type it covers so each commit leaves the build green. This plan document rides with it, so that the
    plan that describes the work is bound to the work.
  - **`test(core): pin the robustness of the supplied codecs`.** Stage s8, the nonfunctional class, on its own: it adds a test
    and changes no code, and it needs the table of s7.
  - **`test(data-sqlite): check a text parser across modules`.** Stage s9, the linkage test, on its own: it adds a test in
    another module and changes no code.
  - **`docs: record the text vocabulary in the README, CHANGELOG and CONTRIBUTING`.** Stage s10, with the unit's
    `consequences.md` and the as-built record beside this plan.
- **Not carried into these commits.** The board files the working tree holds, which are generated and never edited by hand:
  `docs/plans/board.js`, `docs/plans/board.json` and `docs/plans/index.html`; the `dashboard.html`, `plan.js` and `plan.json`
  of `docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/`, of its `66-ids-and-names/` folder and of this unit's
  folder, `67-text-codecs/`. They are flagged for a separate commit and go into none of the above.
- **Trailers.** Commit messages end with the attribution lines the repository's convention requires; the version does not
  change.

---

## 11. Interfaces with sibling units

- **#64 `failure-foundations`** (landed). This unit consumes `ValueFormatException(expected: String)` as it is built:
  `bottools-core/src/main/kotlin/com/spartanlabs/bottools/failure/ValueFormatException.kt:17`, open, `expected` public, no
  cause, a blank `expected` refused, stackless, message `The text is not valid: expected <expected>`. Every codec failure is
  one, built by one internal function, with the codec's constant phrase and never the input, as
  [that unit's consequences, §4](../64-failure-foundations/consequences.md#4-sibling-units-and-neighbouring-issues) asks of
  every caller. The only edges out of `text` are `text --> failure` and `text --> id`. This unit changes nothing of the
  class: its KDoc, signature and behaviour stay as they are. It uses no `Result` helper, except that the worked example in
  `TextCodec`'s KDoc and the cross-module check call `Result.map`/`flatMap`; it uses no `suspendCatching`.
- **#65 `test-fixtures-packaging`** (landed). Provides nothing to this unit and expects nothing of it. This unit changes no
  build file and no `config/detekt/detekt.yml`.
- **#66 `ids-and-names`** (landed). This unit uses the five ids as built: `X(value: Long)`, which throws
  `IllegalArgumentException` for `0` and accepts every other `Long`, so a codec checks `value != 0L` before it constructs and
  never throws; `value`, the stored `Long`; and `toString()`, the unsigned decimal, which is each codec's stored form
  (`decode(encode(v)) == v`, the decimal read back through an unsigned read and reinterpreted as a signed `Long`). The ids
  have no companion and no `parse`, so nothing competes with a codec. The names are not codecs' business; `X.parse` has the
  shape `(String) -> Result<X>`, and a module that wants a name as a parser wraps it in a lambda. The codecs read the ids by
  their public constructors and `value` only; no `internal` of `id` is used.
- **#68 `logging-events` (unit 5).** No coupling beyond the dump: both units add classes to `bottools-core/api/bottools-core.api`
  and land one after the other, the later one regenerating it. `logging` does not depend on `text`.
- **#69 `storage-keyed-stores` (unit 6).** No coupling beyond the dump, as above. `storage` depends on neither `text` nor
  `logging`; the ports stay text in and text out.
- **#70 `typed-settings` (unit 7).** `Setting<T : Any>` holds a `TextCodec<T>`.
  - `read` reports stored text that does not `decode` as `Corrupt`, with the codec's `ValueFormatException` as the cause and
    never the stored text in a message.
  - `write` calls `encode` and stores the result. `encode` throws `IllegalArgumentException` for a value the supplied
    codec cannot hold (a number outside its range, a blank or over-long text, a list of the wrong size, an enum constant
    outside its entries), so a write of one throws before anything is stored; `typed-settings` needs no range or round-trip
    check of its own for the supplied codecs. A default given to a `Setting` can be checked the same way, by calling `encode`
    once when the `Setting` is built. A third-party codec may not refuse, so a check of `decode(encode(value))` for a codec this
    unit did not supply is that unit's to make.
  - `readFormatted` and `writeParsed` use `format` and `parse`; `writeParsed` stores `encode(parse(input))`, which can never
    be refused, since a parsed value is held. `expects` is the phrase for the administrator's help.
  - The codecs define no `equals`; a `Setting` compares by identity.
- **#71 `storage-subscriptions-and-erasure` (unit 8).** No use of this unit.
- **#72 `configuration` (unit 9).** `ConfigKey<T>` holds a `TextParser<T>`. A supplied codec is a parser, so a key and a setting
  of one type read the same spellings; a lambda `TextParser` serves an application's own type. `BotConfig`'s own value types
  (the shard range, the registration scope) are parsers in `config`, written as lambdas or as `TextParser` implementations; they
  need nothing from `text` beyond the interface and may use `TextCodecs.int`, `duration`, `list` and the id codecs. The
  reader turns a parser that throws into a problem for that key (a thrown exception is a defect of the parser, never part of
  this unit's contract); a failure's `expected` is the problem's phrase and holds no input, so a secret's text never reaches
  the list. An unset or empty value is the reader's rule, not the parser's: a list parser reads `` as the empty list
  when its `size` allows it.
- **#5, the command model** (a later phase). `property<T>(setting)` builds on `Setting<T>`, `readFormatted` and `writeParsed`;
  the per-user variant stores through `PluginKvStore` with the same `TextCodec`, so it gets the same refusal of an unheld
  value and the same canonical stored form. A `parse` result is always held, so the per-user write of an administrator's text
  cannot be refused.
- **The dump.** Units that touch `bottools-core/api/bottools-core.api` land one after the other: this unit follows the landed
  ids and names, and of this unit, the logging events (#68) and the keyed stores (#69), which proceed side by side, each one
  that lands after another regenerates the dump on top of it.

---

## 12. Sequencing and follow-ups

- **Order.** s1 first (the interfaces, tested alone), then s2 (the helpers and the scalar codecs), then s3 to s6 in any order
  (each needs s2 and only s6 also uses `int`), s7 (needs s2 to s6), s8 (needs s7's table), s9 (needs s1 and s3), s10, and s11
  last. Each of s1 to s6 regenerates and reviews the dump before it ends.
- **Follow-ups, each owned:**
  - typed settings, which holds a `TextCodec<T>` and relies on `encode` refusing an unheld value: `typed-settings` (#70);
  - the configuration reader and `BotConfig`'s value types, which hold a `TextParser<T>`: `configuration` (#72);
  - the legacy string-valued property commands (`legacy/src/main/kotlin/bottools/commands/PropertyCommand.kt:6`, `:31`):
    replaced by `property<T>(setting)` in the command model (#5); the file is unbuilt and leaves with `legacy/` in Phase 17;
  - one shared `inBothContexts` and `assertSuccess` for the cross-module guards, extracted into a support file of
    `bottools-data-sqlite`'s tests when a third guard needs them;
  - a `format(value, locale)` overload, a JSON codec in another artifact, a `map` combinator: each an additive change by the unit
    that needs it;
  - the architecture's [§7.4](../architecture.md#74-text-parsing-and-codecs) dated note, written when the work lands, with the
    unit's [`consequences.md`](consequences.md) brought up to date ([§7](#7-documentation-impact));
  - the Kotlin pin to 2.5.0 runs again the deterministic duration table and the cross-module guard, which hold the first and
    third assumptions of [§3](#3-assumptions) on the release candidate only: the build skeleton's follow-up that moves the pin
    ([its consequences, §6](../../3-phase-1-build-skeleton/consequences.md#6-follow-ups)).

---

## 13. Considerations

None.
