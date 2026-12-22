# Ids and validated names: the five snowflake ids, the six names and their one grammar

## Association

- **Covers:** [SpartanLaboratories/KotlinBottools#66](https://github.com/SpartanLaboratories/KotlinBottools/issues/66),
  *"Phase 2 · 3 — Ids and validated names"*, a sub-issue of
  [#4](https://github.com/SpartanLaboratories/KotlinBottools/issues/4), *"Phase 2 — Core foundation: ids, failures, settings,
  storage ports and configuration"*.
- **Architecture:** [`../architecture.md`](../architecture.md), unit `ids-and-names` (§13.1, row 3), with the systems it
  implements in [§7.3](../architecture.md#73-ids-and-names), the package in [§5.1](../architecture.md#51-packages), the tiers
  in [§5.3](../architecture.md#53-what-the-unit-exposes-and-at-which-tier) and [§10](../architecture.md#10-extension-and-stability),
  and the contracts it must meet in [§7.6](../architecture.md#76-storage-ports) (paging order, `DataSetName`, the subject),
  [§7.7](../architecture.md#77-inmemorystorage) and [§7.10](../architecture.md#710-logging-events) (`EventName`).
- **Branch:** `feat/issue-66-ids-and-validated-names`, cut from `main`; this plan is committed on it with the work it
  describes ([§10](#10-version-control)).
- **What this plans:** in `bottools-core`, package `com.spartanlabs.bottools.id`: the five ids `GuildId`, `UserId`,
  `ChannelId`, `RoleId` and `MessageId`; the six names `SubscriptionKind`, `GameId`, `AccountKind`, `PluginId`, `JobId` and
  `SettingKey`, each with a constructor for literals and a `parse` for data; the one internal grammar every name, and later
  `EventName` and `DataSetName`, is checked by; their tests in every set that applies; the regenerated ABI dump; and the
  README, CHANGELOG and CONTRIBUTING lines that say what `bottools-core` now holds.
- **Status:** planning only.
- **Version:** unchanged, `1.0.0-SNAPSHOT`; nothing is published.

---

## 1. Requirements

**Goals.**

1. `bottools-core` exposes, at the Stable Core tier, `GuildId`, `UserId`, `ChannelId`, `RoleId`, `MessageId`,
   `SubscriptionKind`, `GameId`, `AccountKind`, `PluginId`, `JobId` and `SettingKey`, all in `com.spartanlabs.bottools.id`.
   Their package and class names are fixed for good: the JVM name of every method that takes a value-class id embeds a hash
   of the id class's qualified name ([`implementation-opt-in-and-binary-surface.md`](../research/implementation-opt-in-and-binary-surface.md)
   F5).
2. **The ids.** Each of the five is `@JvmInline public value class X(public val value: Long)`.
   - An id is never `0`. The constructor throws `IllegalArgumentException` for `0` with a constant message and accepts every
     other `Long`, a negative one (the sign bit set) included. `0` is how JDA and the stored data mark an absent id, and the
     design models an absent id as a sealed absence, never as an id. A rule that rejects `0` can loosen in a later release;
     accepting `0` now would be fixed for good.
   - `toString()` is the unsigned decimal form of `value`, as JDA's `getId()` prints it: `-1L` prints `18446744073709551615`.
   - An id has no companion and no `parse`: turning text into an id is the id codecs' work.
   - Converting from and to JDA is one call each way, `GuildId(guild.idLong)` and `id.value`. Core adds no conversion
     function and names no JDA type.
3. **The names.** Each of the six is `@JvmInline public value class X(public val value: String) : Comparable<X>`.
   - The constructor serves literals in code. It checks the grammar and throws `IllegalArgumentException` whose message
     carries the grammar's constant phrase, never the offending text.
   - `public companion object { public fun parse(text: String): Result<X> }` is the only path for stored or typed data. It
     never trims, never folds case, never throws, whatever the input, and fails with
     `com.spartanlabs.bottools.failure.ValueFormatException(<the grammar's constant phrase>)`, the same phrase the
     constructor's message carries.
   - `compareTo` is `value.compareTo(other.value)`; for the grammar's ASCII-only text that equals the UTF-8 byte order the
     storage ports pin. `toString()` is the text alone. `X.parse(x.toString())` is `Result.success(x)`.
   - A constant for a name another module owns is an extension property on the name's companion, defined in the owning
     module and tested there. Core defines no constant.
4. **The grammar.** One `internal` validator in `com.spartanlabs.bottools.id` serves all six names, `EventName` (the same 64
   bound) and `DataSetName` (its own longer bound). The grammar is one or more segments joined by `.`, each
   `[a-z][a-z0-9]*(_[a-z0-9]+)*`, the whole text at most 64 characters with the dots counted; one segment is enough. It may
   loosen in a later release and never tighten, because a stored name that no longer parses is unreadable. The length is
   checked before anything else is scanned.
5. `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` say what `bottools-core` now holds.
6. `bottools-core/api/bottools-core.api` is regenerated by `./gradlew :bottools-core:apiDump`, reviewed and never edited by
   hand.

**Acceptance criteria.**

- `./gradlew :bottools-core:check` passes: detekt (`MagicNumber` in main sources and `MaxLineLength` 120 for code lines
  included), `apiCheck` against the regenerated dump, and Dokka with `reportUndocumented` and `failOnWarning`.
- Each of the eleven types is exercised by name in the gating, component and deterministic sets (the ids in the integration
  set too, the names in the nonfunctional set), and each set's own task runs its new classes
  ([§8.7](#87-what-to-run-r-1025)).
- Every id rejects `0` and accepts `Long.MIN_VALUE`, `-1`, `1` and `Long.MAX_VALUE`; an id's `toString()` equals the `getId()`
  of a JDA `ISnowflake` holding the same `Long`.
- Every name accepts the grammar's text and fails `parse` with `ValueFormatException` for everything else, with one `expected`
  phrase across the six, and no message, `expected` or `toString()` of any failure holds the input.
- The grammar's table of boundaries (64 and 65 characters with the dots counted, empty text, empty segments, a leading digit,
  underscores, upper case, non-ASCII look-alikes, whitespace) is pinned through the internal validator.

---

## 2. Current state

### 2.1 Baseline

`main` at `d2ad610`, which holds the two landed siblings of this unit's phase: the failure foundations (#64) and the
unpublished test fixtures (#65).

- **`bottools-core` main sources** are `annotation/` (the three markers), `failure/BotToolsException.kt`,
  `failure/ValueFormatException.kt` and `result/Results.kt`. There is no `id` package. `bottools-core/build.gradle.kts`
  declares `api(libs.jda)`, `api(libs.kotlinx.coroutines.core)`, `implementation(libs.jda.ktx)` and
  `testImplementation(libs.kotlinx.coroutines.test)`; this unit adds no dependency.
- **The failure type this unit uses.** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/failure/ValueFormatException.kt:17`:
  `public open class ValueFormatException(public val expected: String) : BotToolsException("The text is not valid: expected
  $expected")`. It is stackless through `BotToolsException`, has no cause and no input parameter, and a blank `expected`
  throws `IllegalArgumentException`. Its landed record asks this unit to pass a constant phrase and never the input
  ([`../64-failure-foundations/consequences.md`](../64-failure-foundations/consequences.md) §4).
- **The dump** `bottools-core/api/bottools-core.api` holds the three markers, `BotToolsException`, `ValueFormatException` and
  `ResultsKt`, ordered by class name; the new classes fall between `failure` and `result`.
- **Callers.** No built module holds code that could adopt the ids or the names: `bottools-data-sqlite`, `bottools-http`,
  `bottools-stats`, `bottools-plugins` and the `bottools` umbrella have no main sources, no Kotlin file of the build names an
  id or a name, and the unbuilt `legacy/` folder is not edited
  ([architecture §9.2](../architecture.md#92-adoption-verdicts)).
- **Tests** of `bottools-core` sit in `com.spartanlabs.testing.<set>.bottools.<package>` under
  `bottools-core/src/test/kotlin/com/spartanlabs/testing/<set>/bottools/<package>/`, one class per file, imports grouped under
  `//region` comments. The failure foundations hold the models: `component/bottools/failure/ValueFormatExceptionTest.kt`,
  `gating/bottools/failure/ValueFormatExceptionGatingTest.kt`,
  `deterministic/bottools/failure/ValueFormatExceptionDeterministicTest.kt`,
  `nonfunctional/bottools/failure/BotToolsExceptionNonFunctionalTest.kt` and
  `integration/bottools/linkage/JdaKtxLinkageTest.kt`. Each set has a Gradle task selecting
  `com.spartanlabs.testing.<set>.bottools.*` and passing when nothing matches
  (`build-logic/src/main/kotlin/BotToolsBuild.kt`, `registerTestSetTasks`); a class in the wrong package therefore runs in no
  set's task and fails nothing.
- **detekt** (2.0.0-alpha.6, `buildUponDefaultConfig`, `config/detekt/detekt.yml`): `MagicNumber` is active in main sources and
  excluded in test sources; `MaxLineLength` is 120 with comment lines excluded; `ForbiddenImport` bans `java.time.Instant`,
  `Clock` and `Duration` in every source set of `bottools-core`. This unit changes no configuration.
- **Conventions in force:** explicit API mode; Dokka with `reportUndocumented` and `failOnWarning`; the ABI dump check on
  `check`; imports grouped under `//region` comments as R-137 sets out.
- **Documentation that becomes stale:** `README.md` lines 19–22 (the sentence "Today `bottools-core` holds the three stability
  markers … and the failure model: …"); `CHANGELOG.md` `## [Unreleased]` / `### Added`, whose last bullet, the test-fixtures
  conventions, ends at line 51; `CONTRIBUTING.md` line 44, the `bottools-core` row of the module table ("Contents today").

### 2.2 Outside-world facts this unit rests on

| Fact | Source |
|---|---|
| JDA 6.7.0's `ISnowflake.getId()` is `Long.toUnsignedString(getIdLong())`, and `getIdLong()` is its one abstract method (`getId()` and `getTimeCreated()` are default methods), so a test implements it in a few lines | `discord-jda/JDA` at `v6.7.0`, [`ISnowflake.java`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/entities/ISnowflake.java) line 36; `javap` on the `JDA-6.7.0.jar` the build resolves |
| JDA marks an absent id as `0`: `ICategorizableChannel.getParentCategoryIdLong()` "will return 0 if this channel doesn't have a parent category" | [`ICategorizableChannel.java`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/entities/channel/attribute/ICategorizableChannel.java) at `v6.7.0` |
| Snowflakes fit a signed `Long` and are stored as `INTEGER`; the stored owner columns use `0` for "absent" | [`../../research/sqlite-persistence-stack.md`](../../research/sqlite-persistence-stack.md) F5 |
| A snowflake holds its timestamp in bits 63 to 22, in milliseconds since the first second of 2015, so bit 63, the sign bit of a `Long`, is first set around 2084 | [Discord developer documentation, Reference, Snowflakes](https://docs.discord.com/developers/reference#snowflakes) |
| An id's `toString()` is `Long.toUnsignedString(value)` and `value` is the stored form | [`../../research/idiomatic-kotlin-api-shape.md`](../../research/idiomatic-kotlin-api-shape.md) F4 |
| The JVM name of a method that takes a value-class id embeds a hash of the id class's qualified name, so package and class names are part of the binary contract; a non-suspend function that returns `Result` is mangled, and the dump records the mangled names | [`../research/implementation-opt-in-and-binary-surface.md`](../research/implementation-opt-in-and-binary-surface.md) F5 (measured with the dump validator on Kotlin 2.5.0-RC) |
| KT-92303 affects only `suspend inline` functions that return `Result`; ports with `Result<GuildId?>` were measured correct across modules. `parse` is neither `suspend` nor `inline` | the same, F6 |
| A value class's `init` check runs only through its constructor; reflection, a mock, a serialization plugin or generated code can build an instance without it, so stored and typed data always enters through `parse` | [`../research/settings-and-names.md`](../research/settings-and-names.md) F4 (Spring Framework issue #32324) |
| "Initializers are not allowed for extension properties": an extension property is declared with a getter, so an owner constant is `public val GameId.Companion.Dota2: GameId get() = GameId("dota2")` (or a getter returning a private top-level `val`), and a companion extension is called with the class name as qualifier, `GameId.Dota2` | [Kotlin documentation, Extensions](https://kotlinlang.org/docs/extensions.html) |
| A derived name (`<game>.matches`) can exceed 64 characters although both parts are valid, so it is built through `parse` | [`../research/settings-and-names.md`](../research/settings-and-names.md) F5 |
| The length bound, the one-segment minimum and "a grammar can only ever loosen" | [`../research/settings-and-names.md`](../research/settings-and-names.md) F4 |

---

## 3. Assumptions

| Assumption | If it turns out false |
|---|---|
| A non-suspend, non-inline function that returns `Result<X>`, with `X` a value class declared beside it, compiles and runs correctly on the build's Kotlin (2.5 release candidate, then 2.5.0), as the measured ports with `Result<GuildId?>` did | The component tests of s3 fail first, before anything depends on `parse`. `parse` then returns what it can safely, and the signature is revised before the dump is committed; no sibling has built on it |
| The hand-written scanner of [§6.3](#63-the-grammar) accepts and rejects exactly the language `[a-z][a-z0-9]*(_[a-z0-9]+)*` joined by `.` | The deterministic table of [§8.2](#82-deterministic-set) fails, naming the row |
| `Long.toULong().toString()` prints what `Long.toUnsignedString` prints for every `Long` | The integration test against JDA's `getId()` and the print table fail; the expression becomes `java.lang.Long.toUnsignedString(value)`, which core may use because it is a JVM module |
| The test source set sees `internal` declarations of the main source set of the same module | The deterministic tests of the grammar go through the six names instead of through the validator |
| detekt 2.0.0-alpha.6's default rules accept the shapes of [§6](#6-file-by-file-changes) without a suppression | The finding is read, and the code changes to satisfy the rule; a `@Suppress` is added only with a one-line reason, as `suspendCatching` does |

---

## 4. Non-goals

### No constants for names other modules own

Core defines no `GameId`, `AccountKind`, `PluginId`, `JobId`, `SubscriptionKind` or `SettingKey` constant. The module that
gives a value its meaning defines it as an extension property on the name's companion and tests it
([architecture §7.3](../architecture.md#73-ids-and-names)); core cannot name another module's games, kinds or settings. Core's
own tests use literals through the constructor.

### No id codecs

Text to id and id to stored text, the mention form, the rejection of `0` in text and the range of an accepted decimal are the
text codecs' work (`text-codecs`, #67). The ids carry no companion, no `parse` and no `fromString`.

### No `EventName`

`EventName` is `logging-events`' (#68). This unit provides the validator it calls and the phrase it carries, and defines no
`EventName`, no `EventCatalogue` and no event.

### No natural order of ids

The ids are not `Comparable`. A natural order can be added later as an additive change; until then the ports order ids by
`value` through comparators of their own ([architecture §7.6](../architecture.md#76-storage-ports): "ids by their stored
`Long`", which is the signed order). Adding `Comparable` now would fix a choice between the signed and the unsigned order
before any port has needed one.

### No `DataSetName`

`DataSetName` and its length bound are `storage-keyed-stores`' (#69). This unit makes the validator take the bound as a
parameter and give a phrase that is constant for that bound.

### No JDA conversion functions

No `Guild.toGuildId()`, `Long?.toChannelIdOrNull()` or similar, and no JDA type in any signature. One call each way is the
whole conversion, and an application that meets JDA's `0` tests for it where it knows what the absence means.

### No serialization of ids or names

No `@Serializable`, no serializer, no `kotlinx-serialization` dependency in core. The stored form of an id is `value` or its
`toString()`, and of a name its text; the storage adapters and the codecs write them.

### No Java-friendly factories

No `@JvmStatic`, `@JvmName` or overload for Java callers. A function that takes or returns a value class, or returns a
`Result`, has a mangled JVM name, and BotTools is a Kotlin library; JDA is the only Java it meets.

### No trimming, case folding or normalisation

`parse` and the constructor take the text as it is: folding in `parse` would map two inputs to one value and make a typo
write a different row from the one read ([`settings-and-names.md`](../research/settings-and-names.md) F4). How text a person
typed (an administrator naming a setting key, say) is tidied before it reaches `parse` is the choice of the module that
reads it, not of the names.

---

## 5. Design

### 5.1 Shape

Everything is in `bottools-core`, package `com.spartanlabs.bottools.id`.

```
com.spartanlabs.bottools.id
  GuildId.kt  UserId.kt  ChannelId.kt  RoleId.kt  MessageId.kt              five ids         Stable Core
  SubscriptionKind.kt  GameId.kt  AccountKind.kt  PluginId.kt  JobId.kt     six names        Stable Core
  SettingKey.kt
  NameSyntax.kt                                                             the grammar      Internal
```

`id` depends on `failure` and on nothing else ([architecture §5.2](../architecture.md#52-dependency-direction): `id --> failure`).
`text`, `storage`, `setting`, `logging` and `config` depend on `id`. No declaration of this unit names a JDA type or a
kotlinx-coroutines type. There is no top-level function, so there is no JVM facade class.

### 5.2 How text becomes a name

```mermaid
flowchart TD
    lit["a literal in code<br/>GameId(&quot;dota2&quot;)"] --> ctor["constructor"]
    data["stored or typed text<br/>a row, a request, an import"] --> parse["X.parse(text)"]
    ctor --> req["NameSyntax.requireValid(text, 64)"]
    parse --> valid{"NameSyntax.isValid(text, 64)"}
    valid -->|yes| make["X(text): the constructor, which checks once more"]
    make --> ok["Result.success(X)"]
    valid -->|no| fail["Result.failure(ValueFormatException(expected(64)))"]
    req -->|valid| inst["X"]
    req -->|not valid| iae["throws IllegalArgumentException<br/>message: the phrase for 64"]
    iae -. "a literal that breaks the grammar is a defect of the code" .-> ctor
    fail -. "a store reports Corrupt; a person is told what was expected" .-> parse
```

`isValid` checks the length first, then runs a single pass over at most 64 characters. A text of a million characters costs
one comparison and one failure value.

### 5.3 Stages

Each stage leaves the build green. The stage ids are used in the file-by-file sections ([§6](#6-file-by-file-changes)) and in
the version-control breakdown ([§10](#10-version-control)).

| id | name | brief | kind | steps |
|---|---|---|---|---|
| s1 | The grammar | Adds the one validator every name is checked by, with its input-to-output tables. | work | a: NameSyntax; b: Its deterministic tests |
| s2 | The five ids | Adds the five snowflake ids that refuse zero and print unsigned, with their tests and their entries in the ABI dump. | work | a: The five value classes; b: The shared test table; c: Component and deterministic tests; d: The gating smoke case; e: The JDA integration test; f: The ABI dump |
| s3 | The six names | Adds the six validated names with a constructor for literals and a parse for data, with their tests and their entries in the ABI dump. | work | a: The six value classes; b: The shared test tables; c: Component tests; d: Deterministic tests; e: The gating smoke case; f: The ABI dump |
| s4 | Robustness of the names | Pins that an oversized or hostile text fails cleanly and that no failure carries the input. | work | a: The nonfunctional tests |
| s5 | Documents | Brings the README, the CHANGELOG and CONTRIBUTING up to date. | work | a: README; b: CHANGELOG; c: CONTRIBUTING |
| s6 | Verification | Runs every check and test the change exercises. | check | a: Run the commands of section 8.7 |

`apiCheck` is part of `check`, so s2 and s3 each regenerate the dump before they end ([§6.6](#66-the-abi-dump-and-the-version)).
s1 adds nothing public (the validator is `internal`), so the dump is unchanged after it. s3 needs s1 (the names call the
validator) and s2's test tables are independent of it; s4 needs s3.

### 5.4 Logging

This unit logs nothing and adds no logging dependency (kotlin-logging reaches core with `logging-events`). The functions are
pure: a construction, a comparison, a scan. `parse` returns a failure as a value that the caller handles and logs once; the
failure's message is the grammar's constant phrase and holds no input, so a caller may log it whole without leaking a secret.
The one event this unit's neighbours will want, a stored name that does not parse, is the store's: it returns `Corrupt` and
logs it in the storage unit's catalogue ([§11](#11-interfaces-with-sibling-units)). This unit names no event and no level.

### 5.5 Error handling, signature by signature

Principles (R-29, Error handling, as the landed failure foundations apply them): an expected failure is a
`Result.failure` holding a `BotToolsException`; a precondition violation by the calling code throws
`IllegalArgumentException`; an `Error` is never caught. A literal in code that breaks a rule is a precondition violation of
the code that wrote it; text that arrives as data is an expected failure.

| Signature | On failure it returns | Expected failures (a `Result`) | Programmer errors (thrown) | Where a `Result` is unwrapped |
|---|---|---|---|---|
| `GuildId(value: Long)`, and the same for `UserId`, `ChannelId`, `RoleId`, `MessageId` | cannot return: it throws | none | `value == 0L`: `IllegalArgumentException("A GuildId is never 0")`, the type named in each message; no other `Long` fails | not a `Result` |
| `X.value`, `X.toString()`, `X.equals`, `X.hashCode` of an id | cannot fail | none | none | not a `Result` |
| `SubscriptionKind(value: String)`, and the same for the five other names | cannot return: it throws | none | text outside the grammar, empty and oversized text included: `IllegalArgumentException("The name is not valid: expected <phrase>")`; the message never holds `value` | not a `Result` |
| `X.compareTo(other)`, `X.toString()`, `X.value`, `equals`, `hashCode` of a name | cannot fail | none | none | not a `Result` |
| `X.parse(text: String): Result<X>` | `Result.failure(ValueFormatException(<the phrase>))`, a new stackless instance each call | every text outside the grammar: empty, over 64 characters, an empty segment, an upper-case or non-ASCII character, whitespace | none, for any `String`: it never throws. An `Error` (an out-of-memory error) is not caught | by the caller: a store maps the failure to `Corrupt`, a command to a message for the person; this unit's tests read it with `getOrNull`, `exceptionOrNull` and equality |
| `NameSyntax.isValid(text, maxLength): Boolean` (internal) | `false` | an invalid text is the `false` | none | not a `Result` |
| `NameSyntax.expected(maxLength): String` (internal) | cannot fail | none | none | not a `Result` |
| `NameSyntax.requireValid(text, maxLength)` (internal) | throws | none | text outside the grammar: `IllegalArgumentException` with the constant message | not a `Result` |
| `NameSyntax.parse(text, maxLength, make): Result<T>` (internal, `inline`) | as `X.parse` | as `X.parse` | an exception from `make` propagates; `make` is a constructor of a name checked by the same bound, so it does not throw for a text the grammar accepted | by the caller |

A Java caller that passes `null` for a Kotlin `String` meets the `NullPointerException` the compiler's parameter check throws;
that is the platform's contract, not a parse failure.

---

## 6. File-by-file changes

Every file the change touches:

| File | Change | Stage |
|---|---|---|
| `bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/NameSyntax.kt` | new | s1 |
| `.../id/GuildId.kt`, `UserId.kt`, `ChannelId.kt`, `RoleId.kt`, `MessageId.kt` | new | s2 |
| `.../id/SubscriptionKind.kt`, `GameId.kt`, `AccountKind.kt`, `PluginId.kt`, `JobId.kt`, `SettingKey.kt` | new | s3 |
| `bottools-core/api/bottools-core.api` | regenerated | s2, s3 |
| `bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/NameSyntaxDeterministicTest.kt` | new | s1 |
| `.../testing/support/bottools/id/IdKind.kt` | new | s2 |
| `.../component/bottools/id/IdsTest.kt` | new | s2 |
| `.../deterministic/bottools/id/IdsDeterministicTest.kt` | new | s2 |
| `.../gating/bottools/id/IdsGatingTest.kt` | new | s2 |
| `.../integration/bottools/id/IdsJdaIntegrationTest.kt` | new | s2 |
| `.../testing/support/bottools/id/NameKind.kt` | new | s3 |
| `.../component/bottools/id/NameConstructorTest.kt`, `NameParseTest.kt`, `NameComparisonTest.kt`, `NameConstantTest.kt` | new | s3 |
| `.../deterministic/bottools/id/NamesDeterministicTest.kt` | new | s3 |
| `.../gating/bottools/id/NamesGatingTest.kt` | new | s3 |
| `.../nonfunctional/bottools/id/NamesNonFunctionalTest.kt` | new | s4 |
| `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md` | updated | s5 |

Imports in every new file are grouped under `//region` comments as R-137 sets out. All paths of tests are under
`bottools-core/src/test/kotlin/com/spartanlabs/testing/`; the tests are in [§8](#8-the-tests).

### 6.1 The five ids

Stage s2. Each of the five is its own file, in the pattern below, `GuildId.kt` shown. They differ only in their name, the
type named in the constructor's message and the example in the KDoc.

```kotlin
package com.spartanlabs.bottools.id

/**
 * A Discord guild's id: the snowflake JDA returns from `Guild.getIdLong()`, as a typed `Long`.
 *
 * An id is never `0`. JDA and the stored data use `0` for "no such id" (a channel with no parent category reports a parent
 * id of `0`), and BotTools models that absence in the type that needs it, never as an id. The constructor rejects `0` and
 * accepts every other `Long`, a negative one included: a snowflake with the sign bit set is a negative `Long`, and
 * [toString] prints it as the unsigned number Discord shows.
 *
 * Converting from and to JDA is one call each way: `GuildId(guild.idLong)` and `guildId.value`. JDA reports an absent id
 * as `0`, so a caller that may meet one tests for it first and decides what the absence means.
 *
 * This class reads no text and has no `parse`: code that turns text into an id checks for `0` before it constructs one.
 * A value class's check runs only through its constructor, so an id read from stored data is built after the stored `0`
 * has been mapped to the absence it stands for.
 *
 * @property value the snowflake, as a signed `Long`; never `0`.
 * @throws IllegalArgumentException if [value] is `0`.
 */
@JvmInline
public value class GuildId(public val value: Long) {

    init {
        require(value != 0L) { "A GuildId is never 0" }
    }

    /** The unsigned decimal form of [value], as JDA's `getId()` prints it: `-1` prints `18446744073709551615`. */
    override fun toString(): String = value.toULong().toString()
}
```

- **Shape.** `@JvmInline public value class` over `Long`; `value` is `public val` and is the stored form. No companion, no
  `parse`, no `Comparable`, no member beyond `toString`. `equals` and `hashCode` are the value class's own: two ids are equal
  when their `Long`s are, and an id never equals an id of another type.
- **Constant message.** One literal per class, naming the type, `"A GuildId is never 0"`, with no value in it (the value
  is `0`, so nothing could leak, and a constant message is the rule the failure foundations set).
- **`toString`.** `value.toULong().toString()`; `ULong` is stable Kotlin. The integration test against JDA's `getId()` and the
  print table pin it. Equality in the stored form is `value`, so `toString()` is a display and log form, never an order.
- **KDoc** carries, per class: what the type is, never `0` and why, the sign bit, the one-call JDA conversion, that `0` is
  JDA's absence, `@property value`, `@throws IllegalArgumentException`, and a one-line KDoc on `toString`. The five
  class KDocs name their own JDA call (`Guild.getIdLong()`, `User.getIdLong()`, `Channel.getIdLong()`, `Role.getIdLong()`,
  `Message.getIdLong()`).
- **Consumer surface (R-132).** Closed: a value class is final and the stored form is the contract. Additive later: a
  `Comparable` implementation, a companion with a function, further members. Never: a second constructor that accepts `0`, a
  change of the `value` type, a move to another package.

### 6.2 The six names

Stage s3. Each of the six is its own file, in the pattern below, `GameId.kt` shown. They differ in their name and in the
example the KDoc gives. Every name documents what its owner module is expected to define (the stats framework gives
`GameId` and `AccountKind` their values; the plugin host gives `PluginId` its values; the job runner gives `JobId` its;
the module that polls a kind defines its `SubscriptionKind`; the module that owns a setting defines its `SettingKey`).

```kotlin
package com.spartanlabs.bottools.id

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
//endregion

/**
 * A game's id, such as `dota2`: a name in the grammar every BotTools name shares.
 *
 * The grammar: one or more segments joined by `.`, each a lowercase letter followed by lowercase letters and digits, with
 * single underscores allowed inside a segment, and the whole text at most 64 characters, dots included. `dota2`,
 * `dota2.matches` and `default_role` are names; `Dota2`, `2fast`, `a..b`, `a_` and `a__b` are not. The grammar may loosen in a
 * later release and never tighten, because a stored name that no longer parses is unreadable.
 *
 * The constructor serves literals in code and throws [IllegalArgumentException] for a text outside the grammar. Data, such
 * as a stored row, a typed command or an import, enters through [parse], never through the constructor: a value class's
 * check runs only through its constructor, and reflection, a mock or generated code can skip it.
 *
 * Core defines no game. The module that owns a game defines its constant, see [Companion].
 *
 * @property value the text, in the grammar.
 * @throws IllegalArgumentException if [value] is outside the grammar; the message holds the grammar's phrase, never [value].
 */
@JvmInline
public value class GameId(public val value: String) : Comparable<GameId> {

    init {
        NameSyntax.requireValid(value, NameSyntax.NAME_MAX_LENGTH)
    }

    /** Orders by [value]; for the grammar's ASCII-only text that is the UTF-8 byte order the storage ports pin. */
    override fun compareTo(other: GameId): Int = value.compareTo(other.value)

    /** The text alone. */
    override fun toString(): String = value

    /**
     * The owner of a game defines its constants here, and [parse] is the way in for data.
     *
     * A constant is an extension property on this companion in the module that owns the game. Kotlin allows no initializer
     * on an extension property, so it is written with a getter, and it is called with the class name as qualifier:
     *
     * ```kotlin
     * public val GameId.Companion.Dota2: GameId get() = GameId("dota2")
     *
     * val game = GameId.Dota2
     * ```
     *
     * The owning module tests every constant it defines, because a literal outside the grammar throws when it is read.
     * A name derived from another, such as `"${game.value}.matches"`, goes through [parse], because the combined length can
     * pass 64 although both parts are valid.
     */
    public companion object {

        /**
         * Returns a [Result] holding the [GameId] for [text], or a failure; it never throws, for any [text].
         *
         * This is the only way in for stored or typed data. It does not trim and does not fold case: `" dota2"` and
         * `"Dota2"` fail. A text outside the grammar is a [Result.failure] holding a [ValueFormatException] whose
         * `expected` is the grammar's phrase, the same one the constructor's message carries and never the text.
         *
         * Unlike the `parse` of the standard library, which throws, this returns a [Result].
         *
         * @param text the text to read, as stored or typed.
         * @return `Result.success` of the name, or `Result.failure` of a [ValueFormatException].
         */
        public fun parse(text: String): Result<GameId> =
            NameSyntax.parse(text, NameSyntax.NAME_MAX_LENGTH) { GameId(it) }
    }
}
```

- **Shape.** `@JvmInline public value class` over `String`, `Comparable<X>`; `value` is `public val` and is the stored form;
  `init` calls the validator; `compareTo` is `value.compareTo(other.value)`; `toString()` is `value`; `equals` and `hashCode`
  are the value class's own (the text's). The companion is `public companion object` holding `parse` only.
- **Why `compareTo` is `String.compareTo`.** The grammar admits `a`–`z`, `0`–`9`, `_` and `.` only, all ASCII, where UTF-16
  code-unit order equals UTF-8 byte order; the storage ports pin the latter. The order of the characters is `.` (`0x2E`) <
  digits (`0x30`–`0x39`) < `_` (`0x5F`) < letters (`0x61`–`0x7A`), so `a.b` < `a1` < `a_b` < `ab`. A deterministic test pins the
  equality with the byte order ([§8.2](#82-deterministic-set)). If the grammar ever admits a character beyond ASCII,
  `compareTo` must change to compare by code point or by bytes in the same release ([§9](#9-risks-and-edge-cases)).
- **KDoc** on each name carries the grammar's sentence, the examples, the two ways in, who defines constants, `@property
  value`, `@throws`. The `@property value` of `SubscriptionKind`, `JobId` and `SettingKey` adds that the first segment is,
  by convention, the owner's (`dota2.matches`, `reactionroles.default_role`), a convention the runtime's registry can check
  and the grammar does not; `GameId`, `AccountKind` and `PluginId` take no owner prefix (`dota2`, `steam`, `reactionroles`)
  and carry no such sentence. On `compareTo` and `toString` one line each; on the companion the constant form and the derived-name
  rule; on `parse` the first line "Returns a [Result] … never throws", the no-trim and no-fold statement, the failure kind,
  `@param text` and `@return`. The grammar's sentence appears in six KDocs; [§9](#9-risks-and-edge-cases) names it as a
  place to touch when the grammar loosens.
- **Consumer surface (R-132).** Closed: the value class and its stored form. Open, by extension: the companion, which any
  module extends with owner constants, so a consumer reaches `GameId.Dota2` the way it reaches a member; core's seam for a
  new game, kind or plugin is that extension property, not a change to core. Additive later: the grammar loosening, a
  second `parse` overload with a default, a new name type. Never: a tightening of the grammar, a change of the package, a
  `parse` that trims or folds.

### 6.3 The grammar

Stage s1. **`bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/NameSyntax.kt`** (new). The object is `internal`: it is
Internal tier, absent from the dump, and its members need no explicit visibility.

```kotlin
package com.spartanlabs.bottools.id

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
//endregion

internal object NameSyntax {

    /** The longest name, in characters and dots included, of the six names and of `EventName`. */
    const val NAME_MAX_LENGTH: Int = 64

    /** Whether [text] is one or more `.`-joined segments in the grammar and at most [maxLength] characters long. */
    fun isValid(text: String, maxLength: Int): Boolean =
        text.length <= maxLength && text.fold(State.SegmentStart, ::step) == State.InSegment

    /** The phrase for what a name looks like when its bound is [maxLength]; constant for each bound, never the text. */
    fun expected(maxLength: Int): String =
        "one or more dot-separated segments of lowercase letters and digits, each starting with a letter, " +
            "with single underscores allowed inside a segment, at most $maxLength characters in all"

    /** Throws [IllegalArgumentException] with the constant message when [text] is not valid for [maxLength]. */
    fun requireValid(text: String, maxLength: Int) {
        require(isValid(text, maxLength)) { "The name is not valid: expected ${expected(maxLength)}" }
    }

    /** `Result.success(make(text))` for a valid text, else the failure of a [ValueFormatException] holding the phrase. */
    inline fun <T> parse(text: String, maxLength: Int, make: (String) -> T): Result<T> =
        if (isValid(text, maxLength)) {
            Result.success(make(text))
        } else {
            Result.failure(ValueFormatException(expected(maxLength)))
        }

    private enum class State { SegmentStart, InSegment, AfterUnderscore, Rejected }

    private fun step(state: State, char: Char): State = when (state) {
        State.SegmentStart -> if (char.isLowerAscii()) State.InSegment else State.Rejected
        State.InSegment -> when {
            char.isLowerAscii() || char.isDigitAscii() -> State.InSegment
            char == '_' -> State.AfterUnderscore
            char == '.' -> State.SegmentStart
            else -> State.Rejected
        }
        State.AfterUnderscore ->
            if (char.isLowerAscii() || char.isDigitAscii()) State.InSegment else State.Rejected
        State.Rejected -> State.Rejected
    }

    private fun Char.isLowerAscii(): Boolean = this in 'a'..'z'

    private fun Char.isDigitAscii(): Boolean = this in '0'..'9'
}
```

The signatures are the contract; the body above is the intended shape, and the implementer may adjust it so long as the
deterministic table of [§8.2](#82-deterministic-set) passes and the points below hold.

- **A hand-written scanner, not a regular expression.** The grammar is a four-state machine; a scanner is one pass over
  at most 64 characters with no allocation, no engine, no backtracking and no recursion, so no input can overflow a stack or
  take super-linear time. A regular expression would need the same length check first to be safe, would hide the
  ASCII-only intent behind a character class (`\d`, `\w` and `(?i)` are Unicode-sensitive in some modes), and would put the
  grammar in a string a reader must interpret. The scanner's states are named, and the test table is the specification.
  `Char.isLetter()` and `Char.isDigit()` are not used: they admit non-ASCII letters and digits.
- **The length is checked first.** `text.length <= maxLength` is evaluated before the scan (the `&&` short-circuits), so an
  input of a million characters costs one comparison. An empty text ends in the start state, which is not the accepting
  state, so it needs no branch of its own. `String.length` is O(1).
- **The length counts the whole text, dots included**, in UTF-16 code units. Any non-ASCII text is rejected by the scan, so
  no bound on code points is needed.
- **`maxLength` is a parameter** because `DataSetName` needs a longer bound (it begins `kv.` before a `PluginId` of up to 64
  characters, so at least 67), and `EventName` needs 64. The phrase is built from the bound, so it is constant for each bound
  and the six names and `EventName` carry the same text. A `maxLength` below 1 admits nothing; the callers pass constants.
- **64 is a named constant**, `NAME_MAX_LENGTH`, because `MagicNumber` is active in main sources; it is a `const val`, which
  the rule leaves alone.
- **The two literals** (`'_'`, `'.'`) are single characters; `MagicNumber` does not apply.
- **`parse` is `inline`** so each name's `parse` is one line and the validator stays the only place that builds the failure;
  it is internal, so it is no part of the binary contract and needs no `@PublishedApi`. `make` is the name's own constructor,
  which checks the same bound once more; the second scan of at most 64 characters is the price of keeping the value class's
  check on the only path that builds an instance.
- **Documented for the siblings.** `EventName` calls `NameSyntax.requireValid(text, NAME_MAX_LENGTH)` and
  `NameSyntax.parse(text, NAME_MAX_LENGTH, ...)`; `DataSetName` calls them with its own bound, and its constructor and
  `parse` must pass the same bound to both.
- **The failure value.** `ValueFormatException(expected(maxLength))`: the phrase is non-blank, so the constructor never
  throws, and the message is `The text is not valid: expected <phrase>`.
- **Level 1 documentation.** KDoc on the object, stating the grammar once in regular-expression form, and on every member,
  although Dokka does not publish an internal declaration.

### 6.4 The constructor and `parse`

Stages s2 and s3. The two ways in differ in who calls them and what a failure means:

| | Constructor | `parse` |
|---|---|---|
| Who calls it | code with a literal, a constant, a test | a storage adapter, the importer, a command that holds typed text, a derived name |
| A bad input | a defect of the calling code: throws `IllegalArgumentException` | an expected failure: `Result.failure(ValueFormatException)` |
| The text in the message | never | never |
| The phrase | `The name is not valid: expected <phrase>` | `The text is not valid: expected <phrase>`, the same `<phrase>` |
| Trims, folds case | no | no |
| Throws for any input | for a bad one | never |

- The two messages differ in their opening because the first is the constructor's and the second is
  `ValueFormatException`'s fixed message; the phrase, and so `ValueFormatException.expected`, is one string for all six
  names, which a component test asserts and a deterministic test pins.
- **A literal is never routed through `parse`.** A private constructor with a throwing `of` would add no safety, since both
  throw, and it would differ from the ids' `GuildId(123)` shape.
- **Data never uses the constructor.** The KDoc says so on every name and on the companion; storage adapters and the importer
  are bound by the contract suite of the storage unit and by this wording.
- **The ids have one way in.** `GuildId(value)` is also the path for data once the caller has mapped `0` to the absence it
  means; no `parse` exists, because the text forms of an id (the unsigned decimal, the mention) are the codecs'.
- **Round trip.** For every name `x`, `X.parse(x.toString()) == Result.success(x)`; for every id, `X(x.value) == x`.

### 6.5 README, CHANGELOG and CONTRIBUTING

Stage s5; R-135 requires the README and CHANGELOG to move with the change.

- **`README.md`** (needs the update). Lines 19–22, the sentence beginning "Today `bottools-core` holds the three stability
  markers", gain after "`recoverFailure` and `suspendCatching`" the ids and the names: the five snowflake ids `GuildId`,
  `UserId`, `ChannelId`, `RoleId` and `MessageId`, and the six validated names `SubscriptionKind`, `GameId`, `AccountKind`,
  `PluginId`, `JobId` and `SettingKey`. The artifact table row for `bottools-core` stays: it describes the planned shape.
- **`CHANGELOG.md`**, `## [Unreleased]` / `### Added`, one bullet in the file's style (wrapped near 120 characters), placed
  after the test-fixtures bullet that ends at line 51: the five ids, value classes over a Discord snowflake that refuse `0`
  (JDA's and the stored data's mark of an absent id) and print the unsigned decimal JDA's `getId()` prints; the six names,
  value classes over text in one grammar (dot-separated lowercase segments, at most 64 characters), built from a literal by
  the constructor, which throws, and from stored or typed text by `parse`, which returns a `Result` holding a
  `ValueFormatException` and never throws; and that the grammar can loosen and never tighten.
- **`CONTRIBUTING.md`**, line 44, the `bottools-core` row of the module table, "Contents today": "the stability markers; the
  failure base and the `Result` helpers" becomes "the stability markers; the failure base and the `Result` helpers; the
  snowflake ids and the validated names". No coding rule is added: the build enforces nothing new, and the rule that data
  enters through `parse` is in the names' KDoc.

### 6.6 The ABI dump and the version

Stages s2 and s3, each before it ends. `./gradlew :bottools-core:apiDump` regenerates `bottools-core/api/bottools-core.api`;
the diff is reviewed and never edited by hand. The reviewed output, not this prediction, is the record.

What the dump is expected to gain:

- **Five final classes for the ids**, `com/spartanlabs/bottools/id/GuildId` and its four siblings, each with the value class's
  members: the static `box-impl` (`(J)L…GuildId;`) and `unbox-impl`, the static `constructor-impl` (`(J)J`), `equals`,
  `equals-impl` and `equals-impl0`, `hashCode` and `hashCode-impl`, `toString` and `toString-impl`, and `getValue ()J`. No
  `Companion` field and no `parse`.
- **Six final classes for the names**, each implementing `java/lang/Comparable`, with the same value-class members over
  `Ljava/lang/String;` (`getValue ()Ljava/lang/String;`), a `Companion` field, a `compareTo` bridge `(Ljava/lang/Object;)I`
  and the mangled `compareTo-<hash>` (instance and static), and one nested class `X$Companion` per name holding the
  mangled `parse-<hash> (Ljava/lang/String;)Ljava/lang/Object;`, because a function that returns `Result` is mangled.
- **Nothing for `NameSyntax`**: it is `internal`, and the dump leaves it out. Nothing changes for the existing entries.

The review checks that the eleven classes and the six companions are the only additions, that no `NameSyntax` line and no
class of another package appears, and that every id and name is `final`. The mangled suffixes depend on the qualified class
names, which are fixed for good here; a later change of one changes the JVM name of every method that takes it. Units that
touch the dump land one after the other: this unit follows the landed failure foundations, and the text codecs, the logging
events and the keyed stores depend on this unit and regenerate the dump after it. The module version stays `1.0.0-SNAPSHOT`,
and `bottools-data-sqlite`'s dump is unaffected.

---

## 7. Documentation impact

- **Level 1** (R-11). KDoc on every new public declaration: the eleven classes, every `value`, the five `toString` overrides and
  six `toString`/`compareTo` pairs, the six companions and the six `parse` functions, with `@property`, `@param`, `@return`
  and `@throws` as [§6](#6-file-by-file-changes) states; KDoc on every `NameSyntax` member although it is internal; the
  `//region` import groups; the class KDoc of every new test. Dokka runs with `reportUndocumented` and `failOnWarning`, so every
  link in a KDoc must resolve: `[ValueFormatException]` needs its import in each name's file, `[Companion]` and `[parse]` are
  members of the same class.
- **Level 2.** Dokka renders the new package page `id`, with the eleven classes and the six companions, in the module and in
  the aggregated reference; checked by `dokkaGeneratePublicationHtml`, the umbrella's javadoc jar and the root aggregate
  ([§8.7](#87-what-to-run-r-1025)).
- **Level 3.** `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` ([§6.5](#65-readme-changelog-and-contributing)); this plan.
- **Level 4.** The state and work boards are generated when the work lands; nothing in this plan edits one
  ([§10](#10-version-control)).

---

## 8. The tests

Every new test sits in a named set, package and path; one class per file; class names follow the existing ones
(`<Type>Test`, `<Type>GatingTest`, `<Type>DeterministicTest`, `<Type>NonFunctionalTest`), with a family name where one class
covers a family of types. The five ids are one family and the six names another, so the classes are `Ids…` and `Names…` or
`Name<Aspect>…`: eleven per-type classes would repeat the same assertions eleven times and let one drift from another.
Coverage by name is kept by the two shared tables below, which list every type once and which every test iterates.

**Shared support** (under `bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/id/`, package
`com.spartanlabs.testing.support.bottools.id`; it is no set, so no set's task selects it, as the package of build-logic's
`SampleProject` is no set's; it holds no test):

- `IdKind.kt`: `internal class IdKind(val typeName: String, val create: (Long) -> Any, val valueOf: (Long) -> Long, val printed:
  (Long) -> String, val type: Class<*>)` with `companion object { val ALL: List<IdKind> }` listing `GuildId`, `UserId`,
  `ChannelId`, `RoleId` and `MessageId` by name. Each lambda builds its id inside the lambda (`{ GuildId(it) }`,
  `{ GuildId(it).value }`, `{ GuildId(it).toString() }`), so no cast is needed.
- `NameKind.kt`: `internal class NameKind(val typeName: String, val create: (String) -> Any, val parse: (String) ->
  Result<Any>, val compare: (String, String) -> Int, val printed: (String) -> String, val type: Class<*>)` with
  `companion object { val ALL: List<NameKind> }` listing the six names by name. `Result<out T>` is covariant, so a
  `Result<GameId>` is a `Result<Any>`. A private generic helper builds each row from the two functions it is given.

### 8.1 Component set

Package root `com.spartanlabs.testing.component.bottools.id`, under `component/bottools/id/`.

| Class | Behaviours locked down |
|---|---|
| `IdsTest` | for each of the five: `0` throws `IllegalArgumentException` with the constant message naming the type (`A GuildId is never 0`, and so on); `1`, `Long.MAX_VALUE`, `-1` and `Long.MIN_VALUE` are accepted and `value` returns them unchanged; `toString()` of `-1` is `18446744073709551615`; two ids of one type with one `Long` are equal and have one `hashCode`, two of different `Long`s are not; an id never equals an id of another type with the same `Long`; the class is `final`, is a value class (it has a static `box-impl`), has no `Companion` member and no method named `parse`, and is not `Comparable` |
| `NameConstructorTest` | for each of the six: a valid literal is kept (`value` and `toString()` return it); text outside the grammar throws `IllegalArgumentException` whose message is `The name is not valid: expected ` followed by the grammar's phrase for 64; the message holds none of a distinctive input; the constructor does not trim (`" a"` throws) and does not fold case (`"A"` throws); empty text throws; the class is `final`, `Comparable`, a value class, and has a `Companion` |
| `NameParseTest` | for each of the six: `parse` of valid text is `Result.success` of the value the constructor builds; the round trip `X.parse(x.toString()) == Result.success(x)`; every invalid text of a short list fails with a `ValueFormatException` whose `expected` is the one phrase, the same in all six types and the same as the constructor's phrase; `parse` does not trim (`" a"`, `"a "`, `"a\n"`) and does not fold case (`"Dota2"` fails where `"dota2"` succeeds); it never throws for hostile input (the empty text, a lone surrogate, `"\u0000"`, a 70-character text, a text of a million characters); the failure is a stackless `BotToolsException`; a failure's `message` is `The text is not valid: expected <phrase>` and holds no input |
| `NameComparisonTest` | for each of the six: `compareTo` equals `value.compareTo(other.value)` for a set of pairs (smaller, equal, greater, a prefix); equality and `hashCode` follow the text; a name never equals a name of another type with the same text; a list of names sorts as its texts sort; `toString()` is the text alone |
| `NameConstantTest` | the documented form compiles and works from another package: the test declares, as private extension properties on the six companions, a constant with a getter (`private val GameId.Companion.Example: GameId get() = GameId("example")`), reads it as `GameId.Example`, and asserts it equals `GameId.parse("example").getOrThrow()`; this proves each `Companion` is public and extensible from outside its package |

### 8.2 Deterministic set

Package root `com.spartanlabs.testing.deterministic.bottools.id`. Each case is a run of `assertEquals` pairs, a literal input
and its literal output, as the existing deterministic tests are written.

**`NameSyntaxDeterministicTest`** (`deterministic/bottools/id/NameSyntaxDeterministicTest.kt`, through the internal
validator; the test source set sees `internal`). One case per table; in the tables, `"a" * n` stands for `"a".repeat(n)`:

| Table | Rows (text → `isValid(text, 64)`) |
|---|---|
| valid names | `a`, `z`, `a1`, `a_b`, `a_1`, `a1_b2`, `a1_b2_c3`, `dota2`, `dota2.matches`, `reactionroles.default_role`, `a.b.c`, `a_b.c_d`, `kv.core`: `true` |
| the bound, dots counted | `"a" * 64`: `true`; `"a" * 65`: `false`; `"a" * 31 + "." + "a" * 32` (64 in all): `true`; `"a" * 32 + "." + "a" * 32` (65 in all): `false`; `"a" * 63 + "."` (64, trailing dot): `false`; `("a" * 9 + ".") * 6 + "a" * 4` (64 in all, seven segments): `true` |
| the bound as a parameter | with `maxLength = 67`: `"a" * 67` `true`, `"a" * 68` `false`; with `maxLength = 1`: `a` `true`, `ab` `false`; `isValid("", n)` is `false` for every `n` |
| empty text and empty segments | `""`, `"."`, `".a"`, `"a."`, `"a..b"`, `".."`, `"a.b."`, `".a.b"`: `false` |
| a leading digit or underscore | `"1"`, `"1a"`, `"a.1"`, `"a.1b"`, `"_a"`, `"a._b"`: `false` |
| underscores | `"a_"`, `"a__b"`, `"a_.b"`, `"a._b"`, `"_"`, `"a___b"`: `false`; `"a_b"`, `"a_1"`, `"a1_2"`: `true` |
| upper case | `"A"`, `"aB"`, `"Dota2.matches"`, `"dota2.Matches"`: `false` |
| other ASCII | `"a-b"`, `"a b"`, `" a"`, `"a "`, `"a\n"`, `"a\t"`, `"a\u0000"`, `"a/b"`, `"a:b"`, `"a+b"`: `false` |
| non-ASCII look-alikes | `"ａ"` (U+FF41 fullwidth), `"ı"` (U+0131 dotless i), `"é"`, `"aé"`, `"ß"`, `"a\u212A"` (Kelvin sign, which lower-cases to `k`), `"a٣"` (an Arabic-Indic digit, `isDigit` is true), `"\uD835\uDC1A"` (a supplementary letter), `"a\uD835"` (a lone surrogate): `false` |

Further cases: **`expected` is constant per bound**: `expected(64)` equals the literal
`one or more dot-separated segments of lowercase letters and digits, each starting with a letter, with single underscores
allowed inside a segment, at most 64 characters in all` (written over two source lines), `expected(67)` equals the same with `67`,
and `expected(64)` is the same string on every call; **`requireValid`** throws `IllegalArgumentException` with the message
`The name is not valid: expected ` followed by that phrase for a row of invalid texts, none of which appears in the message,
and returns for a valid one; **`parse`** with `make = { it }` gives `Result.success` of the text for valid text and a failure
whose `expected` is `expected(maxLength)` for invalid text, at 64 and at 67.

**`NamesDeterministicTest`** (`deterministic/bottools/id/NamesDeterministicTest.kt`, through `NameKind.ALL`, so every name is
named). Cases: **the order table**, for each name the list `a`, `a.b`, `a1`, `a_b`, `ab`, `b` shuffled and sorted by
`compareTo` equals the list as written, and equals the same texts sorted by unsigned UTF-8 byte order
(`java.util.Arrays.compareUnsigned` on `toByteArray(Charsets.UTF_8)`), which pins `.` < digits < `_` < letters and that the
natural order is the byte order; **the parse table**, for each name the rows `dota2` → `Result.success(dota2)`,
`dota2.matches` → success, `Dota2` → failure, `""` → failure, `a__b` → failure, `ａ` → failure, with the failure compared by
its `message`, the literal `The text is not valid: expected <phrase for 64>`; **the constructor message**, for each name
the literal `The name is not valid: expected <phrase for 64>` for the input `A`.

**`IdsDeterministicTest`** (`deterministic/bottools/id/IdsDeterministicTest.kt`, through `IdKind.ALL`). **The print table**
for each id: `1` → `1`; `42` → `42`; `175928847299117063` → `175928847299117063` (a real snowflake); `Long.MAX_VALUE` →
`9223372036854775807`; `Long.MIN_VALUE` → `9223372036854775808`; `-1` → `18446744073709551615`; `-2` →
`18446744073709551614`. **The acceptance table**: the `value` read back equals the `Long` given for `1`, `-1`,
`Long.MAX_VALUE`, `Long.MIN_VALUE`. **The rejection table**: `0` and `0L` throw `IllegalArgumentException` with the literal
message `A <type> is never 0`.

### 8.3 Gating set

Package root `com.spartanlabs.testing.gating.bottools.id`, under `gating/bottools/id/`. One smoke case per family, which a
contributor runs before a commit; the component set holds the rest.

| Class | Case | Asserts |
|---|---|---|
| `IdsGatingTest` | `a snowflake is accepted, printed unsigned and never zero` | through `IdKind.ALL`, for each of the five: `-1` is kept and prints `18446744073709551615`, and `0` throws `IllegalArgumentException` |
| `NamesGatingTest` | `a name is built, parsed back, ordered and refused outside the grammar` | through `NameKind.ALL`, for each of the six: `dota2.matches` builds and is its own `toString()`, `parse` of it is the same value, `a` orders before `b`, and `Dota2` fails `parse` with a `ValueFormatException` and throws `IllegalArgumentException` from the constructor |

### 8.4 Integration set

Package `com.spartanlabs.testing.integration.bottools.id`, under `integration/bottools/id/`.

**`IdsJdaIntegrationTest`** (`IdsJdaIntegrationTest.kt`): the ids against JDA 6.7.0's real `net.dv8tion.jda.api.entities.ISnowflake`,
which the test implements with one method, `override fun getIdLong(): Long`, leaving `getId()` and `getTimeCreated()` as
JDA's own defaults. The test imports no `java.time` type, which `bottools-core`'s import guard bans for three names.

- For each of the five ids and each of `1`, a real snowflake (`175928847299117063`), `Long.MAX_VALUE`, `Long.MIN_VALUE`, `-1`
  and `-2`: `snowflake.id == id.toString()`, `id.value == snowflake.idLong`, and `X(snowflake.idLong).value == snowflake.idLong`:
  the one call each way is lossless.
- The test is in the integration set because it checks data exchange with a third-party interface (R-12); it sits in a package
  named for the production package it covers, `id`, beside the `linkage` package that holds the link guards of whole
  libraries.
- JDA's `0` as absent id is documented, not tested: it needs a real `ICategorizableChannel`, which is a large interface, and
  the behaviour that matters, that an id refuses `0`, is in the component set.

No cross-module test is added for `parse`: the measured hazard (KT-92303) concerns `suspend inline` functions that return
`Result`, and `parse` is neither `suspend` nor `inline`; the failure foundations' cross-module guard stays the one that runs
on every Kotlin move.

### 8.5 Nonfunctional set

Package `com.spartanlabs.testing.nonfunctional.bottools.id`, under `nonfunctional/bottools/id/`.

**`NamesNonFunctionalTest`** (`NamesNonFunctionalTest.kt`, through `NameKind.ALL`; robustness, security and performance of the
way in for data). Its KDoc opens "Non-functional tests - …" as the existing one does.

| Case | Asserts |
|---|---|
| `an input far past the bound fails cleanly` | for each name, `parse` of `"a" * 1_000_000`, of `"a." * 500_000`, of `"a_" * 500_000` and of 1,000,000 non-ASCII characters returns a failure with a `ValueFormatException` and does not throw; the constructor throws `IllegalArgumentException`; no `StackOverflowError` or `OutOfMemoryError` is raised; the failure's `message` is under 300 characters |
| `no failure carries the input` | each name is given inputs that embed a sentinel (`"SECRET-token-Zx9"`, `"secret_token_zx9" * 10` which is over the bound, and `"dota2." + "SECRET"`): the `message` and `expected` of the `parse` failure, the message of the constructor's exception, and the `toString()` of each hold no part of the sentinel, in either case; a successful name's `toString()` holds only its own text |
| `parse is safe from many threads` | eight threads each call `parse` 10,000 times over a mixed list of valid and invalid texts, and every result equals the single-thread result |
| `an oversized input costs the same as one just past the bound` | the cost of `parse("a" * 1_000_000)` is within a small factor of `parse("a" * 65)`: both fail on the length alone, whereas a scan of the large text would cost about 15,000 times more |

The last case follows the design of the failure foundations' nonfunctional test: it compares two figures measured in the same
rounds, never a time against a fixed limit. One measurement is a batch of 10,000 `parse` calls, each result's `isFailure`
added to a counter so the work cannot be removed; 20 warm-up rounds are discarded and 30 are measured, the order of the two
inputs alternating; the statistic is each input's minimum over the measured rounds; the assertion is that the large input's
minimum is at most 20 times the small input's, and the failure message gives both minima and their ratio. The constants
(`BATCH`, `WARM_UP_ROUNDS`, `MEASURED_ROUNDS`, `MAX_RATIO`, `BOUNDARY`, `HUGE`) sit in the class's companion with a one-line
comment each. The bound sits about three orders of magnitude below the ratio a scan would give, so it does not flake on a
loaded machine; a ratio near it means the length check moved after the scan, and the bound is not moved to make a run pass.

### 8.6 Sets this change does not use

- **e2e.** There is no application flow: this unit has no entry point, I/O or composition.
- **uat.** Nothing here is a product-fit judgement; a person reads the Dokka page, which is not a test.
- **A mock or fake of any collaborator.** None: the units are pure, and the one third-party type, JDA's `ISnowflake`, is
  implemented by hand in the integration test.

### 8.7 What to run (R-1025)

Only what exercises the change; nothing that belongs only to an untouched module.

| Run | Why |
|---|---|
| `./gradlew :bottools-core:check` | the new tests of every set (core's `test` runs every set), `apiCheck` against the regenerated dump, `detekt`, `detektMain` and `detektTest` (`MagicNumber`, `MaxLineLength`, `ForbiddenImport`), Dokka (`reportUndocumented`, `failOnWarning`), and the four checks of what is published, `verifyJavaFloor`, `verifyNoLoggingBackend`, `verifyReleasableMetadata` and `verifyNoPublishedTestFixtures`, which `check` depends on (`build-logic/src/main/kotlin/bottools.published-library.gradle.kts:126`) |
| `./gradlew :bottools-core:apiDump`, then `git diff bottools-core/api/` | regenerates and shows the dump for review ([§6.6](#66-the-abi-dump-and-the-version)); run before the first `check` of s2 and s3, and after the last change a final time to show it unchanged |
| `./gradlew :bottools-core:gatingTest :bottools-core:componentTest :bottools-core:deterministicTest :bottools-core:integrationTest :bottools-core:nonfunctionalTest` | each set's task runs its own classes; `bottools-core/build/test-results/<task>/` holds a result file for each new class of the set (gating 2, component 5, deterministic 3, integration 1, nonfunctional 1), so a class in the wrong package is caught |
| `./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate` | the new sources and the `id` package page fold into the umbrella's jars and the root aggregate |
| `./gradlew :bottools-data-sqlite:compileTestKotlin :bottools-stats:compileTestKotlin` | proves the two modules that depend on core and have test sources still compile against the larger core; nothing in them uses an id or a name |

**Not run, and why.** The tests of `bottools-data-sqlite` and `bottools-stats` (`bottools-http` and `bottools-plugins` have
none): their sources and the configuration they read are unchanged, none of them reaches the `id` package, and the addition
of classes to core cannot change what they call; the compile above is the proof for the two. `build-logic`'s tests
(gating, integration, component, deterministic, nonfunctional and end-to-end): no build script, convention, version catalog
entry, `config/detekt/detekt.yml` or `SampleProject` changes, so nothing they read has moved. The first nested-build run
needs the network and is not part of this change.

**Not automated.** The Dokka rendering of the companions' code samples, read on the generated page. The mangled suffixes of the
dump, which are the build's output and are reviewed, not predicted. That a bypassed value-class check (reflection, a mock,
generated code) yields an invalid name: it is documented in the KDoc and covered by the rule that data enters through `parse`,
and no test asserts the bypass. That no recursion occurs on any path: it is by construction (a `fold` over a string), and the
oversize cases show it cannot overflow.

---

## 9. Risks and edge cases

- **Names fixed for good.** The package `com.spartanlabs.bottools.id` and the eleven class names are part of the binary
  contract from the first release: the JVM name of every method of the storage ports that takes an id embeds a hash of the
  id's qualified name, and the dump records it. A move or a rename changes every such method. The stored forms (`value` of an
  id, the text of a name) and the grammar are read by later versions and by operators.
- **The grammar can only loosen.** A loosening reaches every name, `EventName` and `DataSetName` together, since all call one
  validator; it needs the validator, the deterministic table, the phrase and the six KDocs (the grammar's sentence appears in
  each) to change in one release, and the stored data of older releases must still parse. A loosening beyond ASCII must also
  change `compareTo`, which equals the UTF-8 byte order only while every character is ASCII, and the storage unit's text order
  with it. A tightening is never made.
- **The phrase is part of every message.** Its wording is pinned by a deterministic test; changing it is a visible change of
  every failure and constructor message, made deliberately with that test.
- **A caller that meets JDA's `0`.** `GuildId(0)` throws at runtime. The class KDoc of each id says JDA reports an absent id as
  `0` and shows the test; a caller that passes `channel.parentCategoryIdLong` straight into `ChannelId(...)` meets the
  exception for a channel with no parent. That is the rule working: the absence is the caller's to model.
- **The print and the order disagree for ids with the sign bit set.** `toString()` is unsigned, the ports order ids by the
  signed `value`. They agree for every id below `2^63`, which every Discord snowflake is until its timestamp, counted in
  milliseconds from 2015, reaches the sign bit around 2084; an id with the sign bit set prints large and sorts first. The
  tests of the ports' order are the storage unit's.
- **A value-class check is bypassed** by reflection, a mock, a serialization plugin or generated code, since the boxing
  entry point is public in the bytecode. Data always enters through `parse`; the KDoc of every name says so, and the storage
  units' contract suite binds the adapters.
- **Companion constants cost a check per read.** A constant with a getter validates its literal on each read (at most 64
  characters, the scan the constructor always runs); a getter returning a private top-level `val` validates once, at the file's
  class initialisation. Either is the owner's choice and the owner's test touches each constant. An invalid literal fails with
  `IllegalArgumentException` at the read in the first form and with `ExceptionInInitializerError` in the second.
- **A derived name** (`"${game.value}.matches"`) can pass 64 characters although both parts are valid: it is built through
  `parse` and its `Result` is handled.
- **Boxing.** A `Result<GameId>`, a `List<GuildId>` or a nullable id boxes one small object; irrelevant at handler rates.
- **A Java caller** sees mangled names for `parse` and for every function taking or returning an id, and the `NullPointerException`
  of the compiler's parameter check for `null`. Java is not a target ([§4](#no-java-friendly-factories)).
- **Concurrency.** Everything here is immutable and stateless: the validator holds no state, a name and an id are immutable, and
  `parse` is safe from any thread (a nonfunctional case runs it from eight). **Performance:** a valid or invalid name of at
  most 64 characters costs one pass; an oversized one costs one comparison; `parse` of a valid text scans it twice (once in
  `isValid`, once in the constructor).
- **Dokka and links.** A broken `[ValueFormatException]` link or an undocumented override fails the build under
  `failOnWarning`; the KDoc of every name imports `ValueFormatException`.
- **Cross-repository impact.** None for this unit. MagicBot, `bottools-stats` and `bottools-plugins` will define owner
  constants and call `parse`; WebTools is not touched.

---

## 10. Version control

- **Branch:** `feat/issue-66-ids-and-validated-names`, cut from `main`. No commit sequence is proposed here.
- **Changes that land together as one coherent unit:**
  - **`feat(core): add the snowflake ids and the validated names`.** Stages s1 to s3: the twelve main files (`NameSyntax`, the
    five ids, the six names), their tests in the gating, component, deterministic and integration sets, the two support
    tables, and the regenerated dump. The dump must land with the code, since `apiCheck` fails without it, and a test must
    land with the type it covers so each commit leaves the build green. This plan document rides with it, so that the plan
    that describes the work is bound to the work.
  - **`test(core): pin the robustness of the names' parse`.** Stage s4, the nonfunctional class, on its own: it adds a test
    and changes no code, and it needs the names of s3.
  - **`docs: record the ids and names in the README, CHANGELOG and CONTRIBUTING`.** Stage s5.
- **Not carried into these commits.** The board files the working tree holds, which are generated and never edited by hand:
  `docs/plans/board.js`, `docs/plans/board.json` and `docs/plans/index.html`; the `dashboard.html`, `plan.js` and `plan.json`
  of `docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/`, of its `65-test-fixtures-packaging/` folder and of this
  folder. They are flagged for a separate commit and go into none of the above.
- **Trailers.** Commit messages end with the attribution lines the repository's convention requires; the version does not
  change.

---

## 11. Interfaces with sibling units

- **#64 `failure-foundations`** (landed). This unit consumes `ValueFormatException(expected: String)` as it is built:
  `bottools-core/src/main/kotlin/com/spartanlabs/bottools/failure/ValueFormatException.kt:17`, open, `expected` public, no
  cause, a blank `expected` refused, stackless. It passes the grammar's constant phrase and never the input. The only edge out
  of `id` is `id --> failure`. This unit uses no `Result` helper and no `suspendCatching`. It provides nothing back.
- **#65 `test-fixtures-packaging`** (landed). Provides nothing to this unit and expects nothing of it. This unit changes no
  build file and no `config/detekt/detekt.yml`.
- **#67 `text-codecs` (unit 4).** This unit provides, for the five id codecs: the constructor `X(value: Long)`, which throws
  `IllegalArgumentException` for `0` and accepts every other `Long`, so a codec checks `value != 0L` before it constructs and
  never throws; `value`, the stored `Long`; and `toString()`, the unsigned decimal, which is the codec's stored form
  (`decode(encode(v)) == v`, the decimal read back through an unsigned parse and reinterpreted as a signed `Long`). The ids
  have no companion and no `parse`, so nothing here competes with a codec. A codec fails with
  `ValueFormatException(<its constant phrase>)`. The names are not codecs' business; `X.parse` has the shape
  `(String) -> Result<X>` and a unit that wants a name as a parser can wrap it in a lambda.
- **#68 `logging-events` (unit 5).** `EventName` calls the internal validator with the same 64 bound and the same phrase:
  `NameSyntax.requireValid(text, NameSyntax.NAME_MAX_LENGTH)` in its constructor, and
  `NameSyntax.parse(text, NameSyntax.NAME_MAX_LENGTH) { EventName(it) }` in its `parse`, so its constructor message and its
  failure carry the six names' phrase. It follows the names' shape (`@JvmInline` value class over `String`, `Comparable`,
  `toString()` the text, `parse` in a public companion, the failure a `ValueFormatException`). A name outside the grammar in a
  catalogue fails the catalogue's class initialisation: the `IllegalArgumentException` of `requireValid`, which the JVM
  wraps in an `ExceptionInInitializerError`. `EventFields` take ids as typed
  fields and read them through `value` or `toString()`, the unsigned decimal JDA prints; which of the two an event carries is
  that unit's to fix. `logging` depends on `id`, and `id` on nothing of `logging`. The shared test tables `IdKind` and
  `NameKind` may be reused for `EventName`.
- **#69 `storage-keyed-stores` (unit 6).** The ports take the ids and the names; their JVM names are fixed by this unit's
  package and class names. `DataSetName` uses the validator with its own bound, which must admit `kv.` before a 64-character
  `PluginId` (so at least 67): `NameSyntax.requireValid(text, bound)` and `NameSyntax.parse(text, bound, make)` with one
  bound in both, and the phrase `NameSyntax.expected(bound)` is constant for that bound. `InMemoryStorage` orders ids by
  `value` (signed, as SQLite orders `INTEGER`) with comparators of its own, since the ids are not `Comparable`, and names by
  their natural order, which is the UTF-8 byte order for the grammar's text. A store builds a stored name through
  `X.parse(row)` and reports a failure as `Corrupt`, never by constructing the name. A stored absent id (the owner columns hold
  `0`) is a sealed absence in the port's types, mapped before any id is constructed; the id constructor would throw for `0`.
  The grammar's `parse` never throws, so a corrupt row costs no exception handling.
- **#70 `typed-settings` (unit 7).** `Setting<T>` holds a `SettingKey`; its `toString()` can print the key's text. Setting
  constants are extension properties on `SettingKey.Companion` in the owning module, and the registry that rejects a duplicate
  key reads `SettingKey.value`. A key read from text goes through `SettingKey.parse`, which neither trims nor folds case.
- **#71 `storage-subscriptions-and-erasure` (unit 8).** `SubscriptionKind` is the subscription key's kind; `UserId` is in the
  subject `User(id)`, and `Nobody` is the sealed absence, never `UserId(0)`; ids in keys and positions are ordered by `value`;
  the dataset name `kv.<pluginId>` is `kv.` followed by `PluginId.value`, checked by the validator at `DataSetName`'s bound
  above.
- **#72 `configuration` (unit 9).** `CommandRegistration.Guild(GuildId)` holds a `GuildId`; a configured guild id is read from
  text through unit 4's codec, so `0` arrives as a codec failure and never as an exception from the constructor. A
  configuration key is dotted kebab case and is not a name of this grammar; `NameSyntax` is not used for it.
- **The dump.** Units that touch `bottools-core/api/bottools-core.api` land one after the other: this unit follows the landed
  failure foundations, and units 4, 5 and 6, which depend on it, regenerate the dump after it.

---

## 12. Sequencing and follow-ups

- **Order.** s1 first (the validator, tested alone), then s2 (the ids need nothing from s1), s3 (needs s1), s4 (needs s3), s5,
  and s6 last. s2 and s3 each regenerate and review the dump before they end.
- **Follow-ups, each owned:**
  - the id codecs, the mention form and the rejection of `0` in text: `text-codecs` (#67);
  - `EventName`: `logging-events` (#68), which calls the validator;
  - `DataSetName` with its bound, the ports that take ids and names, the sealed absences and the comparators: `storage-keyed-stores`
    (#69), `storage-subscriptions-and-erasure` (#71);
  - owner constants (`GameId.Dota2`, `AccountKind.Steam`, the subscription kinds, the setting keys, the plugin ids): the modules
    that own them, each with the test that touches every constant;
  - a natural order of ids, if a second use for one appears: an additive change.

  What the change does to its surroundings and leaves behind is in [`consequences.md`](consequences.md).

---

## 13. Considerations

None.
