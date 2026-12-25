# Typed settings and typed access to guild settings

## Association

- **Covers:** [SpartanLaboratories/KotlinBottools#70](https://github.com/SpartanLaboratories/KotlinBottools/issues/70),
  *"Phase 2 · 7 — Setting<T> and typed access to guild settings"*, a sub-issue of
  [#4](https://github.com/SpartanLaboratories/KotlinBottools/issues/4), *"Phase 2 — Core foundation: ids, failures,
  settings, storage ports and configuration"*.
- **Architecture:** [`../architecture.md`](../architecture.md), the phase design, unit `typed-settings`
  ([§13.1](../architecture.md#131-the-units), row 7), with the system it implements in
  [§7.5](../architecture.md#75-settings), the seams it builds on in
  [§7.4](../architecture.md#74-text-parsing-and-codecs) and [§7.6](../architecture.md#76-storage-ports), the package in
  [§5.1](../architecture.md#51-packages), the edges in [§5.2](../architecture.md#52-dependency-direction), the tiers in
  [§5.3](../architecture.md#53-what-the-unit-exposes-and-at-which-tier) and
  [§10](../architecture.md#10-extension-and-stability), the seams in [§8](../architecture.md#8-interactions), the
  attachment points in [§9.2](../architecture.md#92-adoption-verdicts) and what the later phases take in
  [§13.2](../architecture.md#132-what-the-later-phases-need).
- **Research:** this unit has no research of its own; it rests on the phase's,
  [`../research/README.md`](../research/README.md), and there on
  [`../research/settings-and-names.md`](../research/settings-and-names.md).
- **Branch:** `feat/issue-70-typed-settings`, cut from `main`; this plan is committed on it with the work it describes
  ([§10](#10-version-control)).
- **What this plans:** in `bottools-core`, a new package `com.spartanlabs.bottools.setting` with `Setting<T>` and the
  extension functions `read`, `write`, `readFormatted` and `writeParsed` on `GuildSettingStore`; one internal function
  of `StoredText`; the tests; and the README, CHANGELOG and CONTRIBUTING lines that describe all of it.
- **Status:** planning only.
- **Version:** unchanged, `1.0.0-SNAPSHOT`; nothing is published.

---

## 1. Requirements

**Goals.**

1. `bottools-core` exposes in `com.spartanlabs.bottools.setting`: `Setting<T>`, one setting of a guild with its key, its
   codec and an optional default; and `read`, `write`, `readFormatted` and `writeParsed` on `GuildSettingStore`.
2. A setting is read and written as a value of its own type, or as the text a person types and sees.
3. Nothing is stored through these functions that the setting's codec could not read back, and no setting has such a
   default.
4. Stored text that does not decode is reported as `Corrupt`. It is never replaced by the default.
5. What a person types is data: text that cannot be stored is a failure in the `Result`, never a throw.
6. No message and no `toString` of anything here holds a stored, a typed or a default value.
7. `GuildSettingStore` stays text in and text out. No port changes, no build file changes and no dependency is added.

**What a caller gets.**

- **An unset setting** reads and is shown as its default. A setting without a default reads as `NotFound` of
  `DataSetName.GuildSettings`.
- **A stored value** wins over the default. After the port's `clear` of the setting's key, the default is back.
- **A write** of a value that the codec cannot hold, or could not read back, throws `IllegalArgumentException`: the
  value came from code. Nothing is stored.
- **Typed text** that does not parse, or whose stored text no store takes, is a `ValueFormatException`. Nothing is
  stored. On success the answer is the shown form of what was stored, so a caller can echo it.
- **Every other failure** of the store comes back as the same instance.

**Acceptance criteria.**

- The class and the functions behave as [§5](#5-design) states, and each behaviour has a test in [§8](#8-the-tests);
  what is not automated is named in [§8.7](#87-what-to-run-r-1025).
- `./gradlew :bottools-core:check` passes with the dump of [§6.6](#66-the-abi-dump-and-the-version).
- The documents carry the text of [§6.4](#64-readme-changelog-and-contributing).

---

## 2. Current state

### 2.1 Baseline

The baseline is `main` at `8224a77`, after pull request #90, which landed the subscriptions and the erasure
([their plan](../71-storage-subscriptions-and-erasure/plan.md),
[as built](../71-storage-subscriptions-and-erasure/final-implementation.md)). The units
[#64](https://github.com/SpartanLaboratories/KotlinBottools/issues/64) to
[#69](https://github.com/SpartanLaboratories/KotlinBottools/issues/69) and
[#71](https://github.com/SpartanLaboratories/KotlinBottools/issues/71) have landed;
[#72](https://github.com/SpartanLaboratories/KotlinBottools/issues/72) has not.

Paths without a module are under `bottools-core/src/main/kotlin/com/spartanlabs/bottools/`.

- There is no `setting` package. `GuildSettingStore` (`storage/GuildSettingStore.kt:39`) reads (`:49`), sets (`:60`),
  clears (`:70`) and lists (`:79`) texts, one for each guild and `SettingKey`. Nothing reads or writes a typed value
  through it.
- `SettingKey` is a value class over a text in the names' grammar (`id/SettingKey.kt:28-29`).
- `TextCodec` (`text/TextCodec.kt:49`) has `encode` (`:61`), `decode` (`:70`), `parse` (`:79`), `format` (`:90`) and
  `expects` (`:96`). Its contract asks `decode` to read every stored form and allows `encode` to refuse a value; nothing
  enforces either. `CodecSupport.refusal(expects)` (`text/CodecSupport.kt:31`) is the message of a refusal.
- A store refuses a text that holds U+0000 or an unpaired surrogate. `StoredText.requireStorable`
  (`storage/StoredText.kt:38-43`) is the rule, `GuildSetting` applies it (`storage/GuildSetting.kt:29`), and
  `InMemoryStorage.set` builds a `GuildSetting` before it stores (`storage/InMemoryStorage.kt:84-85`). `StoredText` only
  throws; nothing asks the rule as a question.
- `TextCodecs.text` holds such a text (`text/BoundedTextCodec.kt:41`), so typed text can parse into a value that no
  store takes.
- `InMemoryStorage` returns `NotFound` of `DataSetName.GuildSettings` for an unset setting
  (`storage/InMemoryStorage.kt:80-81`, `:398-399`) and checks cancellation before every call (`:391-392`).
- The failures: `StorageException.NotFound` (`storage/StorageException.kt:46`) and `Corrupt` (`:100`),
  `DataSetName.GuildSettings` (`storage/DataSetName.kt:66`), `ValueFormatException`
  (`failure/ValueFormatException.kt:17`). `GuildSetting.toString` prints the setting's key
  (`storage/GuildSetting.kt:53`).
- `flatMap` is in `result/Results.kt:78`.
- Test support, under `bottools-core/src/`: `UNSTORABLE_TEXTS`, `STORABLE_TEXTS`, `assertNotFound` and `assertCancelled`
  in `testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/ContractSupport.kt:30`, `:34`, `:68`, `:78`;
  `CodecCase`, every supplied codec with its values (`CodecCase.kt:49`), `AnyTextCodec` (`AnyTextCodec.kt:12`) and
  `Shade`, in `test/kotlin/com/spartanlabs/testing/support/bottools/text/`; `SuspendingStorage`, every port on another
  dispatcher, in `test/kotlin/com/spartanlabs/testing/support/bottools/storage/SuspendingStorage.kt:46`.
- `bottools-core` applies `java-test-fixtures` (`bottools-core/build.gradle.kts:3`) and has `kotlinx-coroutines-test` as
  `testImplementation` (`:13`). The version catalog has no MockK.
- Two tests of `bottools-data-sqlite` call core across the module boundary:
  `ResultHelpersLinkageTest` and `TextParserLinkageTest`, in
  `bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/`. The first runs a suspend
  function that returns `Result<T>` and is not `inline` (`ResultHelpersLinkageTest.kt:203-204`, `:337`).
- `bottools-core/api/bottools-core.api` has 614 lines; `ResultsKt` starts at line 222 and `storage/AccountLink` at 228.
- `:bottools-core:check` runs 633 tests in 88 classes: gating 52, component 465, deterministic 82, integration 15,
  nonfunctional 19
  ([measured](../71-storage-subscriptions-and-erasure/final-implementation.md#31-the-verification-runs)).

### 2.2 Outside-world facts this unit rests on

| Fact | Source |
|---|---|
| Typed settings need four operations: encode for storage, decode from storage, parse what a person typed and format what a person sees. The last two change over time, so they are kept apart from the stored form | [`settings-and-names.md`](../research/settings-and-names.md#f1-the-two-consumers-need-four-operations-and-two-of-them-are-not-the-stored-form) F1 |
| One type with an optional default serves a setting with and without one, and a default kept with the key is written once. A mutable default that every read shares is a source of defects | [`settings-and-names.md`](../research/settings-and-names.md#f3-defaults-one-type-optional-default) F3 |
| Falling back to the default for a stored text that does not decode quietly changes what a program does. A typed write that does not check `decode(encode(value))` can store a text it cannot read. Equality of a typed key on its name alone lets two types share one key | [`settings-and-names.md`](../research/settings-and-names.md#5-pitfalls-and-regrets) §5 |
| The compiler defect KT-92303 is met by a `suspend inline` function that returns a `Result` and is called from another module; its trigger is narrow | [`result-helpers-on-the-toolchain.md`](../research/result-helpers-on-the-toolchain.md#f2-kt-92303s-sample-fails-here-the-shape-that-triggers-it-is-narrow-observed-the-issue-is-an-established-source) F2 |
| `codePoints()` joins a surrogate pair into one code point and passes an unpaired surrogate through as its own value | [`CharSequence.codePoints`](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/CharSequence.html#codePoints()) |
| The Kotlin Gradle plugin associates a module's `testFixtures` compilation with `main` and its `test` compilation with `testFixtures`, so a test sees the `internal` declarations of both | [`KotlinJvmTargetTestFixturesSideEffect.kt` at v2.5.0-RC](https://github.com/JetBrains/kotlin/blob/v2.5.0-RC/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/jvm/KotlinJvmTargetTestFixturesSideEffect.kt), [`contract-suite-packaging.md`](../research/contract-suite-packaging.md#f1-the-kotlin-plugin-wires-the-three-compilations-established-consensus-source-at-the-tag-plus-observed) F1 |

---

## 3. Assumptions

| Assumption | If it turns out false |
|---|---|
| A codec that a consumer writes keeps `TextCodec`'s contract: it is pure and thread-safe, `decode` and `parse` never throw, `decode(encode(v)) == v`, and its failures never hold the text | A codec's exception reaches the caller of a typed function; a value that reads back as another passes the check; a failure that holds the text puts it in the cause of a `Corrupt`. The codec is corrected; nothing here changes |
| One `decode` for each write costs little beside the write itself | A write of a large list shows in a measurement. The check is then made cheaper inside `encodeChecked`; no signature changes |
| Each setting key is declared by one `Setting` | Two codecs under one key read each other's text as `Corrupt` or as another value. The registry of settings rejects a key declared twice ([#7](https://github.com/SpartanLaboratories/KotlinBottools/issues/7)) |
| A default that is known when its setting is made is enough | A default that differs by guild is read and applied by the module that needs it ([§4](#no-default-that-differs-by-guild)) |

---

## 4. Non-goals

### No typed `clear`

The port's own `clear(guild, setting.key)` unsets a setting. A typed function would add a name and no behaviour.

### No registry of settings

Descriptions, the list of a bot's settings, who may change one and the rejection of a key declared twice belong to the
bot runtime ([#7](https://github.com/SpartanLaboratories/KotlinBottools/issues/7)).

### No `property<T>` and no per-user values

Both belong to the command model ([#5](https://github.com/SpartanLaboratories/KotlinBottools/issues/5)). A value of a
person is stored through `PluginKvStore` with the same `TextCodec`.

### No administrator's commands

They belong to the admin plugin ([#13](https://github.com/SpartanLaboratories/KotlinBottools/issues/13)).

### No default that differs by guild

A setting has one default for every guild. A module that needs a different one for each guild declares the setting
without a default, and applies its own where a read is `NotFound`.

### No validation hook

A value's rule lives in its codec. A setting with a rule of its own has a `TextCodec` of its own.

### No formatting by locale

A `format` that takes a locale is an additive change to `TextCodec`, made by the unit that needs it.

### No `mapFailure` helper

The typed `read` is the first place in core that passes one `Result`'s failure on as another that keeps it as its cause.
The phase design asks for a second such place before there is a helper ([its §4](../architecture.md#4-non-goals)).

### No published test fixtures

Publishing core's test fixtures is Phase 18 ([#17](https://github.com/SpartanLaboratories/KotlinBottools/issues/17)).
This change adds nothing to them.

### No third cross-module test and no tests in another module

The four functions are not `inline` ([§5.8](#58-tiers-and-linkage)). The support that the two tests of
`bottools-data-sqlite` share stays where it is, and every test of this change is in `bottools-core`.

---

## 5. Design

### 5.1 Shape

A new package, `com.spartanlabs.bottools.setting`, with two files:

| File | Declares | Tier |
|---|---|---|
| `Setting.kt` | `class Setting<T : Any>`; `internal fun <T : Any> TextCodec<T>.encodeChecked(value: T): String` | Stable Core; internal |
| `SettingAccess.kt` | the extension functions `read`, `write`, `readFormatted` and `writeParsed` on `GuildSettingStore`, and three private helpers | Stable Core |

One landed main file changes: `storage/StoredText.kt` gains `isStorable(text): Boolean`, which `requireStorable` now
calls. Its messages and its behaviour do not change.

- The JVM facade of the four functions is `SettingAccessKt`, a fixed name from the first release on, so the file is
  never renamed.
- The package uses `id`, `text`, `storage`, `failure` and `result`. The last two edges are not drawn in the phase
  design's [diagram](../architecture.md#52-dependency-direction); neither closes a cycle. Nothing depends on the
  package, and no KDoc in `storage` or `text` links to it.
- The port does not learn a setting's type: what crosses it is the encoded text.

### 5.2 `Setting<T>`

A setting is one final class with a `key`, a `codec` and an optional default.

- **Two public constructors,** `(key, codec)` and `(key, codec, default)`, and no primary one, so that "no default" is
  said by the constructor and never by a `null`.
- `key` and `codec` are public. The default is private and shown through `hasDefault` and `defaultValue(): Result<T>`.
- `defaultValue()` of a setting without a default is `StorageException.NotFound(DataSetName.GuildSettings)`, the kind a
  read of such a setting fails with. It reads no store.
- **Equality is identity.** Equality on the key would hide two codecs stored under one key. A bot's registry rejects a
  key declared twice; this class does not know of another setting.
- `toString()` is `Setting(<key>)`. It leaves the default out, which can be a text that is not for a log.
- **A setting is declared once and shared,** as a `val` with an initializer in the module that owns it. A `SettingKey`
  constant is an extension property with a getter; a `Setting` is not written that way, because each read of a getter
  would make another setting, unequal to the last, and check the default again.
- **A default is an immutable value:** every read of an unset setting returns the same instance. It is checked when the
  setting is made, by the check of [§5.3](#53-the-check-of-a-typed-value); one that fails throws
  `IllegalArgumentException`.

### 5.3 The check of a typed value

`encodeChecked` encodes a value and requires that the codec's own `decode` reads the text back.

- It is made in `write`, in `writeParsed` and in the constructor with a default, for every codec.
- The supplied codecs refuse a value they cannot hold in `encode`. A codec that a consumer writes may refuse, and
  nothing requires it to, so without the check such a value would be stored and every later read would be `Corrupt`.
- **The check has no exception.** To leave the supplied codecs out, each would need a mark, and the mark would not hold
  for a supplied list, which can hold a consumer's element codec.
- It asks that `decode` succeeds, not that the value read back is equal: a value's type may have no useful `equals`.
- A miss is a mistake of the calling code: `IllegalArgumentException` with `CodecSupport.refusal(expects)`, `The value
  cannot be held by this codec: expected <phrase>`, which never holds the value. Nothing is stored.
- The cost is one `decode` for each write.

### 5.4 Reading

`read(guild, setting)` makes one read of the port.

```mermaid
flowchart TD
    port{read on the port} -- a text --> decode{codec.decode}
    decode -- a value --> value[the value]
    decode -- a failure --> corrupt[Corrupt, with the codec's failure as its cause]
    port -- NotFound --> default{has a default}
    default -- yes --> fallback[the default]
    default -- no --> miss[NotFound, as it came]
    port -- any other failure --> same[the same failure]
```

| The port's answer | `read` returns |
|---|---|
| a text that decodes | the value |
| a text that does not decode | `StorageException.Corrupt("the value of the setting <key>", cause)`, the cause being the codec's own failure, with a default or without one |
| `NotFound`, a subclass included | the default, or the same `NotFound` when there is none |
| any other failure | that instance |

- **A stored text that does not decode never falls back to the default,** because that would let a damaged value, or one
  that a newer version wrote, quietly change what the bot does.
- **The setting's key may be in the message.** A `SettingKey` is a name declared in code, which `GuildSetting.toString`
  prints too. The keys' texts that no failure carries are those of a plugin's key-value entries.

`readFormatted(guild, setting: Setting<*>)` is `read`, then the codec's `format`. An unset setting shows its default.
Whoever has to tell a default from a stored value asks the port's own `read` with the key.

### 5.5 Writing

`write(guild, setting, value)` makes the check of [§5.3](#53-the-check-of-a-typed-value), then one `set` of the port,
whose result it returns unchanged. A value whose stored text holds U+0000 or an unpaired surrogate makes the port throw
its `IllegalArgumentException`, as a direct `set` does: the value came from code.

### 5.6 A person's text

`writeParsed(guild, setting: Setting<*>, input)` parses, makes the check, formats, and makes one `set`. On success it
returns the shown form of what was stored.

```mermaid
flowchart TD
    input[the typed text] --> parse{codec.parse}
    parse -- a failure --> unparsed[the codec's ValueFormatException, unchanged]
    parse -- a value --> check{encode, then decode}
    check -- refused --> thrown[IllegalArgumentException, thrown]
    check -- a text --> shown[codec.format]
    shown --> storable{StoredText.isStorable}
    storable -- no --> refused[ValueFormatException]
    storable -- yes --> set{set on the port}
    set -- success --> answer[the shown form]
    set -- failure --> failed[the port's failure]
```

Typed text is data, never a mistake of the caller, so:

- text that does not parse is the codec's own `ValueFormatException`, unchanged, and the store is not called;
- text that parses to a value whose **stored text** holds U+0000 or an unpaired surrogate is a `ValueFormatException`
  with the phrase `<expects>, with no U+0000 and no unpaired surrogate`, and the store is not called. It is found by
  asking `StoredText.isStorable`, never by catching the port's exception. The typed text itself is not asked: a codec
  may drop such a character while it parses.

A codec whose `parse` accepts a value that its own `decode` refuses breaks its contract: the check throws
`IllegalArgumentException`, as it does for any such value, and nothing is stored.

### 5.7 Order, calls, cancellation and threads

- **In a write, every call to a codec comes before the call to the store,** so a codec that throws has stored nothing.
- **Each function calls the store once,** and not at all when it refuses a value or a text first.
- **`Setting<*>`** is handled by two private generic helpers that name the type it leaves open, so a value goes back
  into the codec it came from. There is no unchecked cast.
- **A codec that throws** against its contract propagates.
- **No `runCatching`, no `suspendCatching` and no cancellation check** of its own: the port throws
  `CancellationException` for a cancelled caller. A call that refuses before it reaches the store does so whether or not
  its coroutine is cancelled.
- **No lock and no state.** A `Setting` is immutable, and the functions may be called from any thread. Two writes at
  once are the port's to order.

### 5.8 Tiers and linkage

- `Setting` and the four functions are Stable Core and carry no marker. The class is final.
- Settings are extended by writing a `TextCodec`, a Supported Extension that is already there.
- The four functions are not `inline`, so they are not of the shape that KT-92303 breaks. `bottools-data-sqlite` already
  runs a suspend function that returns `Result<T>` across the boundary, and this change adds no test there.

### 5.9 Stages

Each stage leaves the build green. s1, s2 and s3 add public declarations, so each ends by regenerating the ABI dump with
`./gradlew :bottools-core:apiDump` and reviewing it. A KDoc links to no declaration of a later stage, because Dokka
fails on a link that does not resolve: the KDoc names such a declaration in backticks until the stage that adds it,
which also turns the earlier mentions into links.

| id | name | brief | kind | steps |
|---|---|---|---|---|
| s1 | The setting | A setting names its key, its codec and an optional default, and refuses a default it could not read back | work | class: Setting and its check of a typed value; tests: the codec that breaks its contract and SettingTest |
| s2 | Values in the setting's type | A guild's setting is read and written as a value of its own type | work | access: read and write; tests: the watching store and SettingAccessTest |
| s3 | A person's text | A guild's setting is shown as text and changed by what a person typed | work | rule: StoredText.isStorable and its tables; access: readFormatted and writeParsed; tests: SettingTextAccessTest |
| s4 | Smoke, exact texts and privacy | The typed settings pass a smoke run, their messages are fixed and none holds a value | work | smoke: the gating class; texts: the deterministic class; privacy: the nonfunctional class |
| s5 | Documents | The repository's documents describe the typed settings | work | documents: README.md, CHANGELOG.md and CONTRIBUTING.md |
| s6 | Proof | The module and the API reference pass with the change | check | core: check bottools-core; sets: run each set's task; reference: check the umbrella's jars and the aggregated reference |

What each file that changes in more than one stage gains in each:

| File | s1 | s2 | s3 |
|---|---|---|---|
| `setting/Setting.kt` | the class and `encodeChecked`, with the four functions named in backticks | links to `read` and `write` | links to `readFormatted` and `writeParsed` |
| `setting/SettingAccess.kt` | — | `read`, `write`, `decodeStored`; the imports of `GuildId`, `GuildSettingStore` and `StorageException` | `readFormatted`, `writeParsed`, `readAndFormat`, `parseAndWrite`; the imports of `ValueFormatException`, `flatMap` and `StoredText`; links in the KDoc of `read` and `write` |
| `bottools-core/api/bottools-core.api` | the `Setting` block | the `SettingAccessKt` block with `read` and `write` | `readFormatted` and `writeParsed` |

### 5.10 Logging

The typed functions log nothing: the caller holds the failure and knows how grave it is. No event name is added.

### 5.11 Error handling, signature by signature

An expected failure is in the `Result`; a mistake of the calling code throws. Cancellation reaches a caller as a throw
and is never captured. One place drops a failure: `encodeChecked` asks only whether `decode` succeeds, and throws its
own refusal.

"Durable" below means `Busy`, `Corrupt`, `SchemaTooNew` and `Unexpected`, which a durable store can return from any call
and `InMemoryStorage` never does. The four functions also pass on `Conflict` and every subclass unchanged, and throw the
port's `CancellationException` for a cancelled caller.

| Signature | On failure | Expected failures | Programmer errors | Where a `Result` is unwrapped |
|---|---|---|---|---|
| `Setting(key, codec)` | cannot fail | — | — | — |
| `Setting(key, codec, default)` | throws `IllegalArgumentException`, never holding `default` | none | a default that the codec cannot hold or cannot read back | in `encodeChecked` |
| `Setting.key`, `codec`, `hasDefault` | cannot fail | — | — | — |
| `Setting.defaultValue()` | `Result.failure` | `NotFound`, with no default | none | by the caller |
| `Setting.toString()` | cannot fail | — | — | — |
| `TextCodec<T>.encodeChecked(value)` (internal) | throws `IllegalArgumentException`, never holding `value` | none | a value the codec cannot hold or cannot read back | the result of `decode`, to whether it succeeded |
| `read(guild, setting)` | `Result.failure` | `NotFound`, with no default; `Corrupt`; durable | none | the port's result, folded; `decode`'s, folded |
| `write(guild, setting, value)` | `Result.failure`; throws `IllegalArgumentException` | durable | a value the codec cannot hold or cannot read back; one whose stored text no store takes (the port's refusal) | by the caller |
| `readFormatted(guild, setting)` | `Result.failure` | as `read` | none | `read`'s, mapped |
| `writeParsed(guild, setting, input)` | `Result.failure`; throws `IllegalArgumentException` | `ValueFormatException` for text that does not parse or that no store takes; durable | a codec whose `parse` accepts what it cannot hold or cannot read back | `parse`'s, chained; the port's, mapped |
| `decodeStored(text)` (private) | returns a `Result` with `Corrupt` | a text that does not decode | none | `decode`'s, folded |
| `readAndFormat`, `parseAndWrite` (private) | as their public functions | as above | as above | as above |
| `StoredText.requireStorable(text, what)` (internal) | throws `IllegalArgumentException`, never holding `text` | none | a text that is not storable | — |
| `StoredText.isStorable(text)` (internal) | cannot fail | — | — | — |

---

## 6. File-by-file changes

Main paths are under `bottools-core/src/main/kotlin/com/spartanlabs/bottools/`, and test paths under
`bottools-core/src/test/kotlin/com/spartanlabs/testing/`. The tests are specified in [§8](#8-the-tests).

| File | Change | Stage |
|---|---|---|
| `setting/Setting.kt` | new | s1 (KDoc links in s2, s3) |
| `setting/SettingAccess.kt` | new | s2, s3 |
| `storage/StoredText.kt` | `isStorable` | s3 |
| `bottools-core/api/bottools-core.api` | regenerated | s1, s2, s3 |
| `support/bottools/setting/LoosePercentCodec.kt` | new | s1 |
| `support/bottools/setting/WatchingSettingStore.kt` | new | s2 |
| `component/bottools/setting/SettingTest.kt` | new | s1 |
| `component/bottools/setting/SettingAccessTest.kt` | new | s2 |
| `component/bottools/setting/SettingTextAccessTest.kt` | new | s3 |
| `deterministic/bottools/storage/StoredTextDeterministicTest.kt` | one case | s3 |
| `deterministic/bottools/setting/SettingTextsDeterministicTest.kt` | new | s4 |
| `gating/bottools/setting/SettingGatingTest.kt` | new | s4 |
| `nonfunctional/bottools/setting/SettingPrivacyNonFunctionalTest.kt` | new | s4 |
| `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md` | as [§6.4](#64-readme-changelog-and-contributing) | s5 |
| the phase design, [`../architecture.md`](../architecture.md) | the dated note of [§6.5](#65-the-dated-note-in-the-phase-design) | none; it rides with the change |

The listings below leave KDoc out; [§7](#7-documentation-impact) says what it holds. Their line comments go into the
files. Main source files carry the repository's `//region` import layout.

### 6.1 `Setting.kt`

`setting/Setting.kt`, the whole file (s1):

```kotlin
package com.spartanlabs.bottools.setting

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.SettingKey
import com.spartanlabs.bottools.storage.DataSetName
import com.spartanlabs.bottools.storage.StorageException
import com.spartanlabs.bottools.text.CodecSupport
import com.spartanlabs.bottools.text.TextCodec
//endregion

public class Setting<T : Any> {

    public val key: SettingKey

    public val codec: TextCodec<T>

    private val default: T?

    public val hasDefault: Boolean get() = default != null

    public constructor(key: SettingKey, codec: TextCodec<T>) {
        this.key = key
        this.codec = codec
        this.default = null
    }

    public constructor(key: SettingKey, codec: TextCodec<T>, default: T) {
        codec.encodeChecked(default)
        this.key = key
        this.codec = codec
        this.default = default
    }

    public fun defaultValue(): Result<T> =
        if (default == null) {
            Result.failure(StorageException.NotFound(DataSetName.GuildSettings))
        } else {
            Result.success(default)
        }

    override fun toString(): String = "Setting($key)"
}

internal fun <T : Any> TextCodec<T>.encodeChecked(value: T): String {
    val text = encode(value)
    require(decode(text).isSuccess) { CodecSupport.refusal(expects) }
    return text
}
```

### 6.2 `SettingAccess.kt`

`setting/SettingAccess.kt`, the whole file as it is after s3. s2 writes `read`, `write` and `decodeStored` with their
imports; s3 adds the rest ([§5.9](#59-stages)).

```kotlin
package com.spartanlabs.bottools.setting

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.result.flatMap
import com.spartanlabs.bottools.storage.GuildSettingStore
import com.spartanlabs.bottools.storage.StorageException
import com.spartanlabs.bottools.storage.StoredText
//endregion

public suspend fun <T : Any> GuildSettingStore.read(guild: GuildId, setting: Setting<T>): Result<T> =
    read(guild, setting.key).fold(
        { text -> setting.decodeStored(text) },
        { failure ->
            if (failure is StorageException.NotFound && setting.hasDefault) {
                setting.defaultValue()
            } else {
                Result.failure(failure)
            }
        },
    )

public suspend fun <T : Any> GuildSettingStore.write(guild: GuildId, setting: Setting<T>, value: T): Result<Unit> =
    set(guild, setting.key, setting.codec.encodeChecked(value))

public suspend fun GuildSettingStore.readFormatted(guild: GuildId, setting: Setting<*>): Result<String> =
    readAndFormat(guild, setting)

public suspend fun GuildSettingStore.writeParsed(guild: GuildId, setting: Setting<*>, input: String): Result<String> =
    parseAndWrite(guild, setting, input)

private fun <T : Any> Setting<T>.decodeStored(text: String): Result<T> =
    codec.decode(text).fold(
        { Result.success(it) },
        { Result.failure(StorageException.Corrupt("the value of the setting $key", it)) },
    )

// This function and the next name the type that a Setting<*> leaves open, so that a value goes back into the codec it
// came from.
private suspend fun <T : Any> GuildSettingStore.readAndFormat(guild: GuildId, setting: Setting<T>): Result<String> =
    read(guild, setting).map { setting.codec.format(it) }

private suspend fun <T : Any> GuildSettingStore.parseAndWrite(
    guild: GuildId,
    setting: Setting<T>,
    input: String,
): Result<String> =
    setting.codec.parse(input).flatMap { value ->
        val text = setting.codec.encodeChecked(value)
        // Formatted before the write, so that a codec that throws has stored nothing.
        val shown = setting.codec.format(value)
        if (StoredText.isStorable(text)) {
            set(guild, setting.key, text).map { shown }
        } else {
            // A store throws for such a text. A person typed this one, so it is a failure, not a mistake of the caller.
            Result.failure(
                ValueFormatException("${setting.codec.expects}, with no U+0000 and no unpaired surrogate"),
            )
        }
    }
```

### 6.3 `StoredText.kt`

`storage/StoredText.kt` (s3) changes in one place. The rule moves out of the body of `requireStorable` (`:38-43`) into
`isStorable`, a new function right below it, and its line comment moves with it:

```kotlin
    fun requireStorable(text: String, what: String) {
        require(isStorable(text)) { "$what must not hold U+0000 or an unpaired surrogate" }
    }

    fun isStorable(text: String): Boolean =
        // codePoints joins a surrogate pair into one code point, so a surrogate it returns is unpaired.
        text.codePoints().noneMatch { it == 0 || it in SURROGATES }
```

Everything else in the file stays as it is, all of its KDoc included. `isStorable` gets the KDoc of
[§7](#7-documentation-impact).

### 6.4 README, CHANGELOG and CONTRIBUTING

The README needs this update, because what `bottools-core` holds grows.

**`README.md`,** the paragraph that lists what core holds (lines 19-29). Its end is now (lines 28-29):

> or a guild and reports what went (`ErasureReport`), and `InMemoryStorage`, which implements them all in memory.
> Extension functions read the paged lists as a `Flow` and are Experimental.

It becomes:

> or a guild and reports what went (`ErasureReport`), and `InMemoryStorage`, which implements them all in memory.
> Extension functions read the paged lists as a `Flow` and are Experimental. Typed settings work over
> `GuildSettingStore`: a `Setting` holds a key, a `TextCodec` and an optional default, and `read`, `write`,
> `readFormatted` and `writeParsed` read and change a guild's value in the setting's type or as a person's text.

**`CHANGELOG.md`,** `[Unreleased]` → `### Added`. One new bullet follows line 96, the end of the bullet on
subscriptions:

```markdown
- Typed settings in `bottools-core`, in `com.spartanlabs.bottools.setting`: a `Setting` names one guild setting by its
  `SettingKey`, its `TextCodec` and an optional default. Four extension functions on `GuildSettingStore` use it. `read`
  gives the stored value, else the default, else `NotFound`; a stored text that does not decode is `Corrupt` and is
  never replaced by the default. `write` stores a value; one that the codec cannot hold or could not read back, or whose
  stored text holds U+0000 or an unpaired surrogate, throws `IllegalArgumentException` and stores nothing.
  `readFormatted` gives the value as a person sees it, the default of an unset setting included. `writeParsed` stores
  what a person typed and answers with its shown form; text that does not parse, or that no store takes, is a
  `ValueFormatException`. A default is checked when its setting is made. `Setting` and the four functions are Stable
  Core.
```

**`CONTRIBUTING.md`,** line 46, the module table's `bottools-core` row:

```markdown
| `bottools-core` | `io.github.spartanlaboratories:bottools-core` | `com.spartanlabs.bottools.*` | the stability markers; the failure base and the `Result` helpers; the snowflake ids and the validated names; the text parsing vocabulary; the named logging events; the keyed stores, their failures, the erasure of a person's or a guild's data, and the in-memory store; the typed settings | JDA, kotlinx-coroutines (`api`); jda-ktx, kotlin-logging, slf4j-api (`implementation`) |
```

### 6.5 The dated note in the phase design

This change adds a dated note to the phase design's [§7.5](../architecture.md#75-settings), after its paragraph on the
failure model, dated the day it is written. The links are written from `architecture.md`, so the text is given as it
stands there:

```markdown
> **Dated note, 2026-12-24 — what a typed write checks, what a typed read reports, and typed text that no store takes**
> ([`70-typed-settings/plan.md`](70-typed-settings/plan.md#53-the-check-of-a-typed-value) §5.3,
> [§5.4](70-typed-settings/plan.md#54-reading),
> [§5.6](70-typed-settings/plan.md#56-a-persons-text)).
>
> - **Every typed write, and the constructor of a `Setting` with a default, checks that the encoded value decodes
>   again,** for every codec. That goes further than [the note in §7.4](#74-text-parsing-and-codecs), by which a write
>   through a supplied codec needs no check of its own. One rule for every codec needs no mark on the supplied ones, and
>   a supplied list can hold a consumer's element codec.
> - **A `Corrupt` of the typed read** names the setting's key and carries the codec's failure as its cause.
> - **Typed text whose stored text no store takes,** one that holds U+0000 or an unpaired surrogate, is a
>   `ValueFormatException` of `writeParsed`. The same value given to `write` throws `IllegalArgumentException`.
> - **The package `setting` also uses `failure` and `result`,** two edges that the diagram of
>   [§5.2](#52-dependency-direction) does not show. Neither closes a cycle.
```

The note is written with this plan and rides with the change; no stage writes it.

### 6.6 The ABI dump and the version

`bottools-core/api/bottools-core.api` grows from 614 to 631 lines: one block of 17 lines between `ResultsKt` and
`storage/AccountLink`, and no line changes. It is 624 lines after s1 (10 added), 629 after s2 (5) and 631 after s3 (2).
The block, one row for each line; each of the two classes ends with `}` and an empty line:

| Line | Stage | Text |
|---|---|---|
| 228 | s1 | `public final class com/spartanlabs/bottools/setting/Setting {` |
| 229 | s1 | `public synthetic fun <init> (Ljava/lang/String;Lcom/spartanlabs/bottools/text/TextCodec;Ljava/lang/Object;Lkotlin/jvm/internal/DefaultConstructorMarker;)V` |
| 230 | s1 | `public synthetic fun <init> (Ljava/lang/String;Lcom/spartanlabs/bottools/text/TextCodec;Lkotlin/jvm/internal/DefaultConstructorMarker;)V` |
| 231 | s1 | `public final fun defaultValue-d1pmJ48 ()Ljava/lang/Object;` |
| 232 | s1 | `public final fun getCodec ()Lcom/spartanlabs/bottools/text/TextCodec;` |
| 233 | s1 | `public final fun getHasDefault ()Z` |
| 234 | s1 | `public final fun getKey-K3aUTBQ ()Ljava/lang/String;` |
| 235 | s1 | `public fun toString ()Ljava/lang/String;` |
| 236-237 | s1 | `}` and an empty line |
| 238 | s2 | `public final class com/spartanlabs/bottools/setting/SettingAccessKt {` |
| 239 | s2 | `public static final fun read-KOwlKlI (Lcom/spartanlabs/bottools/storage/GuildSettingStore;JLcom/spartanlabs/bottools/setting/Setting;Lkotlin/coroutines/Continuation;)Ljava/lang/Object;` |
| 240 | s3 | `public static final fun readFormatted-KOwlKlI (Lcom/spartanlabs/bottools/storage/GuildSettingStore;JLcom/spartanlabs/bottools/setting/Setting;Lkotlin/coroutines/Continuation;)Ljava/lang/Object;` |
| 241 | s2 | `public static final fun write-WOdX_Go (Lcom/spartanlabs/bottools/storage/GuildSettingStore;JLcom/spartanlabs/bottools/setting/Setting;Ljava/lang/Object;Lkotlin/coroutines/Continuation;)Ljava/lang/Object;` |
| 242 | s3 | `public static final fun writeParsed-WOdX_Go (Lcom/spartanlabs/bottools/storage/GuildSettingStore;JLcom/spartanlabs/bottools/setting/Setting;Ljava/lang/String;Lkotlin/coroutines/Continuation;)Ljava/lang/Object;` |
| 243-244 | s2 | `}` and an empty line |

The constructors are `synthetic`, as those of every class here that takes a value class: Kotlin calls them and Java
cannot.

The version stays `1.0.0-SNAPSHOT`.

---

## 7. Documentation impact

**Level 1.** KDoc on every public and internal declaration; `//region` import groups; the line comments of the listings.
KDoc states what a declaration guarantees in this release and never names an issue, a unit or a later part. The private
helpers need none.

`reportUndocumented` fails the build on an undocumented `toString`, so `Setting.toString` carries KDoc with `@return`.

| Declaration | What its KDoc states |
|---|---|
| `Setting` | one setting of a guild: its key, the codec of its value and an optional default; it holds no value of a guild, no description and no rule about who may change it. **Declare it once and share it,** as a `val` with an initializer in the module that owns it, never as a property with a getter, with the example `public val DefaultRole: Setting<RoleId> = Setting(SettingKey("reactionroles.default_role"), TextCodecs.roleId)`; equality is identity, so two settings of one key and codec are not equal. A default is an immutable value, shared by every read of an unset setting and checked when the setting is made. A codec narrowed in a later release makes a value stored before it `Corrupt` until it is written again or cleared. Immutable, and as thread-safe as its codec. `@param T` the type of the setting's value |
| `Setting(key, codec)` | a setting without a default, so that an unset one is a miss; `@param key`, `@param codec` |
| `Setting(key, codec, default)` | a setting with a default; `@param key`, `@param codec`, `@param default` an immutable value that the codec can hold and read back; `@throws IllegalArgumentException` when it cannot; the message never holds the value |
| `key` | on the property itself, since the class has no primary constructor: which setting of a guild it is, the key its text is stored under |
| `codec` | on the property itself: how a value is stored, typed and shown |
| `hasDefault` | whether the setting was made with a default; `false`, `0` and an empty list are defaults like any other |
| `defaultValue` | the default, the same instance at every call; `@return` its success, or `Result.failure` of `StorageException.NotFound` of `DataSetName.GuildSettings` when there is none; it reads no store |
| `toString` | `@return` `Setting(<key>)`; the default is left out, because it can be a text that does not belong in a log |
| `encodeChecked` (internal) | the stored form of a value, given only when the codec's own `decode` reads it back; `@param T`, `@receiver` the codec, `@param value`, `@return`; `@throws IllegalArgumentException` when `encode` refuses the value or `decode` does not read the text, with a message that never holds the value |
| `read` | the stored value decoded; else, for an unset setting, its default, which the read does not store; else `NotFound` of `DataSetName.GuildSettings`. A stored text that does not decode is `Corrupt` with the codec's failure as its cause, with a default or without one. Every other failure of the store is passed on unchanged. To unset a setting on purpose, call the store's `clear` with `setting.key`: the next read gives the default. `@param T`, `@receiver` the store, `@param guild`, `@param setting`, `@return` |
| `write` | stores the value's stored form, in place of the one the guild has; `@param T`, `@receiver`, `@param guild`, `@param setting`, `@param value`; `@return` a success once it is stored, or the store's failure; `@throws IllegalArgumentException` when the codec cannot hold the value or read it back, or when its stored text holds U+0000 or an unpaired surrogate; nothing is stored and the message never holds the value. A refusal of the codec does not depend on the caller's cancellation |
| `readFormatted` | what `read` gives, in the codec's shown form; **an unset setting shows its default,** and the store's own `read` with the key tells the two apart; the failures of `read`; `@receiver`, `@param guild`, `@param setting`, `@return` |
| `writeParsed` | parses a person's text and stores its stored form; `@receiver`, `@param guild`, `@param setting`, `@param input` as typed; `@return` the **shown form of what was stored,** so that a caller can echo it, or `Result.failure`: the codec's `ValueFormatException` for text that does not parse, one whose phrase adds `with no U+0000 and no unpaired surrogate` for text whose stored form no store takes, or the store's failure. In the first two cases the store is not called, cancelled caller or not. `@throws IllegalArgumentException` only for a codec that breaks its contract, whose `parse` accepts what it cannot hold or read back |
| `StoredText.isStorable` (internal) | whether a store returns the text as it was given; `false` when it holds U+0000 or an unpaired surrogate; `@param text`, of any length; `@return` `true` for a text that `requireStorable` accepts |

The KDoc of `StoredText.requireStorable` is unchanged.

**Landed KDoc that stays true and needs no change.**

- `GuildSettingStore`: the port stays text in and text out, "what a text means is its reader's to say", and only its
  `read` returns `NotFound` among its own operations.
- `StorageException`: no message here holds a stored text. The "key's text" that no failure holds is that of a plugin's
  key-value entry.
- `TextCodec`, `TextParser` and `ValueFormatException`: the typed functions use them as their contracts say.
- `CodecSupport`: it is still what every supplied codec shares; `refusal` gains one more caller.
- `StoredText`, the object: each value type that carries a text still checks it.
- `SettingKey`: core still defines no setting.
- `InMemoryStorage`: `NotFound` is still the only failure it returns; a `Corrupt` of the typed read is made by the typed
  read.

**Level 2.** The API reference gains the page of the package `setting`. `reportUndocumented` and `failOnWarning` apply,
so every link in a KDoc resolves.

**Level 3.** `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` ([§6.4](#64-readme-changelog-and-contributing)); this
plan; and the dated note of [§6.5](#65-the-dated-note-in-the-phase-design).

**Level 4.** The boards are generated; none is edited by hand.

---

## 8. The tests

- Tests are under `com.spartanlabs.testing.<set>.bottools.setting`; one new case joins a class of `bottools.storage`.
- Shared support is under `com.spartanlabs.testing.support.bottools.setting`.
- JUnit 5 through `kotlin.test`. No test uses MockK; the stores and codecs that a test needs are written by hand.
- A case that calls a suspend function has `runTest` as its expression body.
- Imports follow the repository's region layout.
- The `test` compilation sees the `internal` declarations of the test fixtures
  ([§2.2](#22-outside-world-facts-this-unit-rests-on)), so `UNSTORABLE_TEXTS`, `STORABLE_TEXTS`, `assertNotFound` and
  `assertCancelled` of `ContractSupport.kt` are used as they are.
- Where a case walks `CodecCase.ALL`, a private generic helper names the case's type.

### 8.1 Shared support

**`support/bottools/setting/LoosePercentCodec.kt`** (s1):

```kotlin
package com.spartanlabs.testing.support.bottools.setting

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.text.TextCodec
//endregion

/**
 * A codec that breaks its contract: whole numbers whose `encode` and `parse` accept any number and whose `decode`
 * accepts only 0 to 100, so it writes texts that it cannot read back.
 */
internal object LoosePercentCodec : TextCodec<Int> {

    override val expects: String = "a percentage from 0 to 100"

    override fun encode(value: Int): String = value.toString()

    override fun decode(text: String): Result<Int> =
        text.toIntOrNull()?.takeIf { it in 0..100 }?.let { Result.success(it) } ?: failure()

    override fun parse(input: String): Result<Int> =
        input.trim().toIntOrNull()?.let { Result.success(it) } ?: failure()

    private fun failure(): Result<Int> = Result.failure(ValueFormatException(expects))
}
```

**`support/bottools/setting/WatchingSettingStore.kt`** (s2):

```kotlin
package com.spartanlabs.testing.support.bottools.setting

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.SettingKey
import com.spartanlabs.bottools.storage.GuildSetting
import com.spartanlabs.bottools.storage.GuildSettingStore
import com.spartanlabs.bottools.storage.InMemoryStorage
//endregion

/**
 * A settings store that notes each call by the operation's name, and then fails it or passes it on.
 *
 * @param store the store that a call is passed on to.
 * @param failure what every call fails with, or `null` to pass each call on to [store].
 */
@OptIn(ExperimentalForInheritanceBotToolsApi::class)
internal class WatchingSettingStore(
    private val store: GuildSettingStore = InMemoryStorage(),
    private val failure: Throwable? = null,
) : GuildSettingStore {

    /** The name of each call made so far, oldest first. */
    val calls: MutableList<String> = mutableListOf()

    override suspend fun read(guild: GuildId, key: SettingKey): Result<String> =
        noted("read") { store.read(guild, key) }

    override suspend fun set(guild: GuildId, key: SettingKey, value: String): Result<Unit> =
        noted("set") { store.set(guild, key, value) }

    override suspend fun clear(guild: GuildId, key: SettingKey): Result<Boolean> =
        noted("clear") { store.clear(guild, key) }

    override suspend fun settingsOf(guild: GuildId): Result<List<GuildSetting>> =
        noted("settingsOf") { store.settingsOf(guild) }

    private suspend fun <T> noted(name: String, call: suspend () -> Result<T>): Result<T> {
        calls += name
        return if (failure == null) call() else Result.failure(failure)
    }
}
```

### 8.2 Component set

Three classes in `component/bottools/setting/`, 38 cases.

#### `SettingTest` (8 cases, s1)

KDoc: "Component tests - [Setting]: it gives back its key and codec, says whether it has a default and gives it, refuses
a default that its codec cannot hold or cannot read back, and is equal to itself alone."

`KEY` is `SettingKey("sample")`.

| Case | Does | Asserts |
|---|---|---|
| `a setting gives back its key and its codec` | makes `Setting(KEY, TextCodecs.int(0..9))` without and with the default 1, and one each with `TextCodecs.roleId` and `LoosePercentCodec` | the key of the first two is `KEY`; the codec of the last two is the same instance that was given |
| `a setting without a default has none` | makes `Setting(KEY, TextCodecs.roleId)` | `hasDefault` is `false`; `assertNotFound(DataSetName.GuildSettings, defaultValue())` |
| `a setting with a default gives that instance at every read` | makes a setting of `TextCodecs.list(TextCodecs.int(1..9), 0..3)` with the default `listOf(1, 2)` | `hasDefault` is `true`; `defaultValue().getOrThrow()` is that instance, twice |
| `false, zero and an empty list are defaults` | makes settings with the defaults `false`, `0` and `emptyList()` | each `hasDefault`; `defaultValue()` is the success of each |
| `every value of every codec case can be a default` | walks `CodecCase.ALL` with `assertHoldsAsDefault` | each value of each case is the success of `defaultValue()` of a setting made with it |
| `a default that the codec cannot hold is refused` | walks `CodecCase.ALL` with `assertRefusesAsDefault` | each unheld value makes the constructor throw `IllegalArgumentException` |
| `a default that encodes and does not decode is refused` | encodes 101 with `LoosePercentCodec`, then makes settings with the defaults 101 and 100 | `encode(101)` is `101`; the setting of 101 throws `IllegalArgumentException`; that of 100 has the default 100 |
| `two settings of one key and codec are not equal` | makes two `Setting(KEY, TextCodecs.boolean)` | one equals itself and not the other; a set of both has two elements |

```kotlin
    private fun <T : Any> assertHoldsAsDefault(case: CodecCase<T>) {
        case.values.forEach {
            assertEquals(Result.success(it), Setting(KEY, case.codec, it).defaultValue(), "$case of $it")
        }
    }

    private fun <T : Any> assertRefusesAsDefault(case: CodecCase<T>) {
        case.unheld.forEach {
            assertFailsWith<IllegalArgumentException>("$case of $it") { Setting(KEY, case.codec, it) }
        }
    }
```

#### `SettingAccessTest` (15 cases, s2)

KDoc: "Component tests - [read] and [write] on a settings store: a written value is read back, an unset setting reads as
its default or as a miss, a stored text that does not decode is reported and never replaced by the default, a value that
the codec cannot hold reaches no store, and the store's failures pass through."

Its companion object holds `GUILD = GuildId(1)`, `KEY = SettingKey("sample")`,
`PLAIN = Setting(KEY, TextCodecs.int(0..9))` and `DEFAULTED = Setting(KEY, TextCodecs.int(0..9), 5)`. Below, "the five
failures" are `Conflict(GuildSettings, "a reason")`, `Busy(1.seconds)`, `SchemaTooNew(found = 2, supported = 1)`,
`Corrupt("a row")` and `Unexpected(IllegalStateException())`.

| Case | Does | Asserts |
|---|---|---|
| `every value of every codec case is written and read back` | walks `CodecCase.ALL` with `assertWrittenAndRead` | `write` is `Result.success(Unit)`; the port's `read` is the success of `encode(value)`; the typed `read` is that of the value |
| `an unset setting with a default reads as the default, which is not stored` | reads `DEFAULTED` on an empty `InMemoryStorage` | the success of 5; the port's `read` of the key is then `NotFound` |
| `an unset setting without a default reads as the store's own miss` | reads `PLAIN` on an empty `InMemoryStorage`, and on a watching store that fails with one `NotFound` | `assertNotFound(GuildSettings, …)`; the watching store's instance comes back |
| `a stored value wins over the default, which is back once the value is cleared` | writes 7 to `DEFAULTED`, reads, clears the key on the port, reads | 7; `clear` is the success of `true`; then 5 |
| `a refined miss is a miss` | reads `DEFAULTED` and `PLAIN` on a watching store that fails with a `RefinedNotFound` | the success of 5; the same instance |
| `a value belongs to one guild and one setting` | writes 7 to `PLAIN` for `GUILD`; reads it for `GuildId(2)`, and a setting `other` for `GUILD` | both are `NotFound` |
| `a second write replaces the first` | writes 1 and then 2 to `PLAIN` | the read is 2 |
| `a stored text that does not decode is Corrupt, with a default or without one` | walks `CodecCase.ALL` with `assertCorrupt` | `Corrupt` with the detail `the value of the setting sample` and a `ValueFormatException` cause whose `expected` is the codec's phrase |
| `a value that the codec cannot hold is thrown and never reaches the store` | walks `CodecCase.ALL` with `assertRefused` | each unheld value throws `IllegalArgumentException`; the watching store has no call |
| `a value that encodes and does not decode is thrown and never reaches the store` | writes 101 through `LoosePercentCodec` to a watching store | `IllegalArgumentException`; no call |
| `a value whose stored text no store takes is refused by the store` | writes each of `UNSTORABLE_TEXTS` through `AnyTextCodec` to an `InMemoryStorage` | each throws `IllegalArgumentException`; `settingsOf(GUILD)` is the success of an empty list |
| `every other failure of the store comes back as it is` | with each of the five failures in a watching store: reads `PLAIN` and `DEFAULTED`, writes 1 to `PLAIN` | each result holds that instance |
| `a read and a write each make one call to the store` | on a watching store: reads `DEFAULTED`, writes 1, reads | `calls` is `read`, `set`, `read` |
| `a cancelled caller reads and writes nothing` | `assertCancelled` around a `read` of `DEFAULTED` and a `write` of 1 | both throw; the port's `read` of the key is then `NotFound` |
| `a store that answers on another dispatcher gives the same results` | on a `SuspendingStorage`: reads `DEFAULTED` and `PLAIN` unset, writes 7 to `PLAIN`, reads it | 5; `NotFound`; `Result.success(Unit)`; 7 |

```kotlin
    // Writes each value and reads it back, the store holding the codec's stored form.
    private suspend fun <T : Any> assertWrittenAndRead(case: CodecCase<T>) {
        val storage = InMemoryStorage()
        val setting = Setting(KEY, case.codec)
        case.values.forEach {
            assertEquals(Result.success(Unit), storage.write(GUILD, setting, it), "$case of $it")
            assertEquals(Result.success(case.codec.encode(it)), storage.read(GUILD, KEY), "$case of $it")
            assertEquals(Result.success(it), storage.read(GUILD, setting), "$case of $it")
        }
    }

    // Puts each invalid text in the store through the port, and reads it with a default and without one.
    private suspend fun <T : Any> assertCorrupt(case: CodecCase<T>) {
        val storage = InMemoryStorage()
        val settings = listOf(Setting(KEY, case.codec), Setting(KEY, case.codec, case.values.first()))
        case.invalid.forEach { text ->
            storage.set(GUILD, KEY, text).getOrThrow()
            settings.forEach {
                val failure = storage.read(GUILD, it).exceptionOrNull()
                val corrupt = assertIs<StorageException.Corrupt>(failure, "$case of $text")

                assertEquals("the value of the setting sample", corrupt.detail)
                assertEquals(case.codec.expects, assertIs<ValueFormatException>(corrupt.cause).expected)
            }
        }
    }

    private suspend fun <T : Any> assertRefused(case: CodecCase<T>) {
        val store = WatchingSettingStore()
        case.unheld.forEach {
            assertFailsWith<IllegalArgumentException>("$case of $it") {
                store.write(GUILD, Setting(KEY, case.codec), it)
            }
        }
        assertEquals(emptyList(), store.calls, "$case")
    }

    private class RefinedNotFound : StorageException.NotFound(DataSetName.GuildSettings)
```

#### `SettingTextAccessTest` (15 cases, s3)

KDoc: "Component tests - [readFormatted] and [writeParsed] on a settings store: a person's text is stored in the stored
form and shown in the shown form, text that does not parse or that no store takes is a failure that stores nothing, and
a codec that breaks its contract stores nothing."

Its companion object holds `GUILD`, `KEY`, `PLAIN` and `DEFAULTED` as `SettingAccessTest`'s does. "The five failures"
are as above.

| Case | Does | Asserts |
|---|---|---|
| `every value of every codec case is written from its shown form and shown again` | walks `CodecCase.ALL` with `assertTypedAndShown` | `writeParsed(format(value))` is the success of `format(value)`; the port holds `encode(value)`; `readFormatted` is the success of `format(value)` |
| `typed text is stored in the stored form and answered in the shown form` | types ` <@&42> ` for a `roleId` setting `role` and `DARKBLUE` for an enumeration setting `shade` over `Shade.entries` | the answers are `42` and `darkblue`; the port holds `42` and `DarkBlue` |
| `an unset setting shows its default, and is a miss without one` | shows `DEFAULTED` and `PLAIN` on an empty `InMemoryStorage` | the success of `5`; `NotFound` of the guild settings; the port's `read` is still `NotFound` |
| `a stored text that does not decode is not shown` | sets `ten` under `KEY` on the port and shows `PLAIN` and `DEFAULTED` | each is `Corrupt` |
| `text that does not parse is the codec's own failure and never reaches the store` | on one watching store: walks `CodecCase.ALL` with `assertNotParsed`, then types `text` through `refusing(own)` | each failure is a `ValueFormatException` with the codec's phrase; the last is the instance `own`; no call |
| `typed text whose stored text no store takes is a failure and never reaches the store` | types each of `UNSTORABLE_TEXTS` through `AnyTextCodec` into a watching store | each is a `ValueFormatException` whose `expected` is `any text, with no U+0000 and no unpaired surrogate`; no call |
| `the rule for a stored text is asked of the stored text, not of the typed text` | types `a`, U+0000, `b` through `CleaningCodec` | the answer is `ab`; the port holds `ab` |
| `every storable text is stored and shown as it was typed` | types each of `STORABLE_TEXTS` through `AsTypedCodec` | the answer, the port's text and `readFormatted` are each that text |
| `a format that throws has stored nothing` | types `text` through `UnshownCodec` into a watching store | `IllegalStateException`; no call |
| `a parse that accepts what decode refuses has stored nothing` | types `101` through `LoosePercentCodec` into a watching store | `IllegalArgumentException`; no call |
| `settings of different types are changed and shown through one list` | a `List<Setting<*>>` of a `boolean`, a `roleId` and a list-of-`int(1..9)` setting with the keys `enabled`, `role` and `numbers`; types `yes`, `<@&42>` and `1,2` in one loop, shows them in another | both loops give the successes of `true`, `42` and `1, 2` |
| `every other failure of the store comes back as it is` | with each of the five failures in a watching store: shows `PLAIN` and `DEFAULTED`, types `1` for `PLAIN` | each result holds that instance |
| `showing and changing each make one call to the store` | on a watching store: shows `DEFAULTED`, types `1`, shows | `calls` is `read`, `set`, `read` |
| `a cancelled caller is shown nothing and changes nothing` | `assertCancelled` around `readFormatted` of `DEFAULTED` and `writeParsed` of `1` | both throw; the port's `read` of the key is then `NotFound` |
| `a store that answers on another dispatcher gives the same results` | on a `SuspendingStorage`: shows `DEFAULTED` and `PLAIN` unset, types ` +7 ` for `PLAIN`, shows it | `5`; `NotFound`; `7`; `7` |

The private helpers and codecs of the class follow. `AnyTextCodec` inherits the `parse` that trims, so a case that needs
a text taken as it was typed uses a codec with a `parse` of its own.

```kotlin
    // Types the shown form of each value, and reads the stored and the shown form back.
    private suspend fun <T : Any> assertTypedAndShown(case: CodecCase<T>) {
        val storage = InMemoryStorage()
        val setting = Setting(KEY, case.codec)
        case.values.forEach {
            val shown = Result.success(case.codec.format(it))

            assertEquals(shown, storage.writeParsed(GUILD, setting, case.codec.format(it)), "$case of $it")
            assertEquals(Result.success(case.codec.encode(it)), storage.read(GUILD, KEY), "$case of $it")
            assertEquals(shown, storage.readFormatted(GUILD, setting), "$case of $it")
        }
    }

    private suspend fun <T : Any> WatchingSettingStore.assertNotParsed(case: CodecCase<T>) {
        case.invalid.forEach {
            val failure = writeParsed(GUILD, Setting(KEY, case.codec), it).exceptionOrNull()

            assertEquals(case.codec.expects, assertIs<ValueFormatException>(failure, "$case of $it").expected)
        }
    }

    // Takes every text as it is typed, where AnyTextCodec's inherited parse trims it.
    private object AsTypedCodec : TextCodec<String> by AnyTextCodec {
        override fun parse(input: String): Result<String> = Result.success(input)
    }

    // Takes U+0000 out of a typed text, so that the typed text breaks the store's rule and the stored text does not.
    private object CleaningCodec : TextCodec<String> by AnyTextCodec {
        override fun parse(input: String): Result<String> = Result.success(input.replace("\u0000", ""))
    }

    private object UnshownCodec : TextCodec<String> by AnyTextCodec {
        override fun format(value: String): String = error("no shown form")
    }

    // Fails every typed text with [failure] itself.
    private fun refusing(failure: ValueFormatException): TextCodec<String> =
        object : TextCodec<String> by AnyTextCodec {
            override fun parse(input: String): Result<String> = Result.failure(failure)
        }
```

### 8.3 Deterministic set

Six cases: one that joins a landed class, and five in a new one.

**`deterministic/bottools/storage/StoredTextDeterministicTest.kt`** (4 cases become 5, s3). It imports `assertFalse`.
The case stands after the first one, and the class's KDoc stays.

| Case | Does | Asserts |
|---|---|---|
| `isStorable answers true for exactly the storable texts` | asks `StoredText.isStorable` of every text of the class's `storable` and `broken` tables | `true` for each of `storable`, `false` for each of `broken` |

**`deterministic/bottools/setting/SettingTextsDeterministicTest.kt`** (5 cases, s4). KDoc: "Deterministic tests - the
exact texts of the typed settings: how a setting prints, and the message of a miss, of a refused value, of a stored text
that does not decode and of typed text that no store takes."

It holds `guild = GuildId(1)` and `key = SettingKey("reactionroles.default_role")`.

| Case | Does | Asserts |
|---|---|---|
| `a setting prints its key and nothing else` | makes a `text(9)` setting without and with the default `default` | each prints `Setting(reactionroles.default_role)` |
| `a refused value names what the codec holds` | makes a setting of `LoosePercentCodec` with the default 101, and writes 101 to one without | both messages are `The value cannot be held by this codec: expected a percentage from 0 to 100` |
| `a stored text that does not decode names the setting` | sets `text` under the key and reads a `roleId` setting | the message is `The stored data cannot be read: the value of the setting reactionroles.default_role` |
| `typed text that no store takes names both rules` | types U+0000 through `AnyTextCodec` | the message is `The text is not valid: expected any text, with no U+0000 and no unpaired surrogate` |
| `a miss names the guild settings` | asks a `roleId` setting without a default for its default, and reads it unset | both messages are `Nothing is stored under this key in core.guild_settings` |

### 8.4 Gating set

**`gating/bottools/setting/SettingGatingTest.kt`** (1 case, s4). KDoc: "Gating tests - the smoke case of the typed
settings over [InMemoryStorage]: a setting is read, written, shown and changed by typed text. The component tests hold
the rest of their behaviour."

| Case | Does | Asserts |
|---|---|---|
| `a setting is read, written, shown and changed by typed text` | with a `roleId` setting `reactionroles.default_role` of the default `RoleId(1)` on an empty `InMemoryStorage`: reads; writes `RoleId(2)`; reads; shows; types `<@&3>`; reads | `RoleId(1)`; `Result.success(Unit)`; `RoleId(2)`; `2`; `3`; `RoleId(3)`, each a success |

### 8.5 Nonfunctional set

**`nonfunctional/bottools/setting/SettingPrivacyNonFunctionalTest.kt`** (4 cases, s4). KDoc: "Non-functional tests - the
privacy of the typed settings: no failure, refusal or printed setting holds a stored, a typed or a default value."

It holds `guild = GuildId(1)`, `key = SettingKey("sample")`, the file's `private const val SECRET = "sentinel-Zx9"` and
`assertHoldsNoSecret(shown)`, which asserts that `SECRET` is not in `shown`.

| Case | Does | Asserts |
|---|---|---|
| `a Corrupt read holds no stored text` | sets the sentinel on the port; reads and shows a `boolean` setting | each is `Corrupt`; its `toString`, its `detail`, the cause's `toString` and `expected` hold no sentinel |
| `a refused value and a refused default are not in the refusal` | for `TextCodecs.text(5)`, which refuses the sentinel in `encode`, and `UnreadableCodec`, which refuses it in `decode`: makes a setting with it as the default, and writes it | each throws `IllegalArgumentException` whose `toString` holds no sentinel |
| `a failure of typed text holds none of it` | types the sentinel for a `boolean` setting, and the sentinel followed by U+0000 through `AnyTextCodec` | each failure's `toString` and `expected` hold no sentinel |
| `a setting prints none of its default` | prints a `text(40)` setting whose default is the sentinel | no sentinel |

```kotlin
    // Writes what it cannot read back.
    private object UnreadableCodec : TextCodec<String> by AnyTextCodec {
        override fun decode(text: String): Result<String> = Result.failure(ValueFormatException(expects))
    }
```

### 8.6 Sets this change does not use

- **Integration:** no file, process, network or other library is met. The SQLite storage meets the typed settings only
  through the port, whose contract suite it runs.
- **End-to-end:** no application journey exists or changes.
- **User acceptance:** nothing here is seen by a person until a command uses it.

The change adds 49 test cases in six new classes and one landed one: component 38 (8, 15 and 15), deterministic 6 (5 and
1), gating 1 and nonfunctional 4. The module's `test` task is then expected to run 682 tests in 94 classes: gating 53,
component 503, deterministic 88, integration 15, nonfunctional 23.

### 8.7 What to run (R-1025)

Only what exercises the change.

| Run | Why |
|---|---|
| `./gradlew :bottools-core:check` | the new and changed tests, `apiCheck`, the detekt tasks, Dokka and the checks of what is published |
| `./gradlew :bottools-core:gatingTest :bottools-core:componentTest :bottools-core:deterministicTest :bottools-core:nonfunctionalTest` | each new class has a result file under its set's `bottools-core/build/test-results/<task>/`, which catches a class in the wrong package |
| `./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate` | the new sources and declarations fold into the umbrella's jars and the root's API reference |

`./gradlew :bottools-core:apiDump` runs in each of s1, s2 and s3.

**Not run, and why.** The tests of build-logic: no build-logic file changes, and they build samples of their own. The
tests of the other modules: their sources are unchanged, and the dump shows that core only gains declarations.

**Not automated.** How the API page and the README read. That Java cannot call the constructors, which the dump shows.
That a setting is declared once, which is the KDoc's to ask.

---

## 9. Risks and edge cases

- **A codec narrowed in a later release** (a smaller range, a removed constant, a shorter maximum) makes a stored value
  `Corrupt` until it is written again or cleared through the port.
- **Two settings under one key** with different codecs are not noticed here. A text of one reads as `Corrupt`, or as
  another value, through the other.
- **A mutable default** is shared by every read. A change to it changes what later reads give, and it is not checked
  again.
- **A setting written as a property with a getter** is another setting at each read, so a map or a set keyed by settings
  misses it.
- **A refused default throws where the setting is made.** In a `val` of a file or an object, that is while its class is
  initialised, so the first use of anything there fails.
- **The check asks only that `decode` succeeds.** A codec that reads back another value passes it.
- **`write` and `writeParsed` differ** for a value whose stored text no store takes: the first throws, the second
  returns a failure. Code that holds a text from a person uses `writeParsed`.
- **A refusal does not see cancellation,** because it is made before the store is called.
- **`readFormatted` does not say** whether it shows a stored value or the default.
- **A text setting is shown as it is,** a mention or `@everyone` included. Sending it safely is the command layer's.
- **Two writes at once** leave the later one. There is no read-and-change step for a setting.
- **An ignored `Result`** is not flagged by the compiler, so a failed write can pass unnoticed.
- **Names are fixed for good:** the package, `SettingAccessKt` and the mangled JVM names, which embed the id types'.
- **The compiler is a release candidate;** the dump is regenerated if the move to 2.5.0 changes a name.
- **Compatibility.** Only additions; nothing is published; no other repository is affected.

---

## 10. Version control

- **Branch:** `feat/issue-70-typed-settings`, cut from `main`. No commit sequence is proposed here.
- **Changes that land together as one coherent unit:**
  `feat(core): add typed settings over the guild setting store`, with stages s1 to s5: the main files, the dump, the
  tests and the three repository documents. This plan and the dated note of
  [§6.5](#65-the-dated-note-in-the-phase-design) ride with it.
- **Not carried into this unit of change:** the generated board files the working tree holds, which are never edited by
  hand: `docs/plans/board.js`, `docs/plans/board.json` and `docs/plans/index.html`; and the `dashboard.html`, `plan.js`
  and `plan.json` of `docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/`, of its
  `71-storage-subscriptions-and-erasure/` folder and of this unit's folder, `70-typed-settings/`.
- **Trailers:** each commit message ends with the attribution trailer in force when it is made.

---

## 11. Interfaces with sibling units

**Consumed,** all landed, as built.

- **[#64](https://github.com/SpartanLaboratories/KotlinBottools/issues/64) `failure-foundations`:**
  `ValueFormatException(expected: String)`, `flatMap` and, in the tests, `ExperimentalForInheritanceBotToolsApi`.
- **[#65](https://github.com/SpartanLaboratories/KotlinBottools/issues/65) `test-fixtures-packaging`:** the packaging of
  the fixtures. Nothing of it changes.
- **[#66](https://github.com/SpartanLaboratories/KotlinBottools/issues/66) `ids-and-names`:** `GuildId`, `RoleId` and
  `value class SettingKey(val value: String)`.
- **[#67](https://github.com/SpartanLaboratories/KotlinBottools/issues/67) `text-codecs`:** `TextCodec<T>` with
  `encode(value: T): String`, `decode(text: String): Result<T>`, `parse(input: String): Result<T>`,
  `format(value: T): String` and `expects: String`; `TextCodecs`; the internal `CodecSupport.refusal(expects)`. That
  unit leaves the check of `decode(encode(value))` for a codec the library does not supply to this one, which makes it
  for every codec.
- **[#69](https://github.com/SpartanLaboratories/KotlinBottools/issues/69) `storage-keyed-stores`:**
  `GuildSettingStore` with `read(guild, key): Result<String>`, `set(guild, key, value): Result<Unit>` and `clear`;
  `StorageException.NotFound` and `Corrupt(detail, cause)`; `DataSetName.GuildSettings`; the internal `StoredText`;
  `InMemoryStorage`; `ContractSupport` and `SuspendingStorage`. That unit leaves to this one how `writeParsed` reports a
  text that a store refuses.
- **[#68](https://github.com/SpartanLaboratories/KotlinBottools/issues/68) `logging-events`** and
  **[#71](https://github.com/SpartanLaboratories/KotlinBottools/issues/71) `storage-subscriptions-and-erasure`:**
  nothing.

**Provided,** in `com.spartanlabs.bottools.setting`, `toString` left out:

```kotlin
public class Setting<T : Any> {
    public constructor(key: SettingKey, codec: TextCodec<T>)
    public constructor(key: SettingKey, codec: TextCodec<T>, default: T)
    public val key: SettingKey
    public val codec: TextCodec<T>
    public val hasDefault: Boolean
    public fun defaultValue(): Result<T>
}

public suspend fun <T : Any> GuildSettingStore.read(guild: GuildId, setting: Setting<T>): Result<T>
public suspend fun <T : Any> GuildSettingStore.write(guild: GuildId, setting: Setting<T>, value: T): Result<Unit>
public suspend fun GuildSettingStore.readFormatted(guild: GuildId, setting: Setting<*>): Result<String>
public suspend fun GuildSettingStore.writeParsed(guild: GuildId, setting: Setting<*>, input: String): Result<String>

internal fun <T : Any> TextCodec<T>.encodeChecked(value: T): String   // for bottools-core alone
internal fun StoredText.isStorable(text: String): Boolean             // a member of StoredText, in storage
```

What each unit and issue takes:

- **[#72](https://github.com/SpartanLaboratories/KotlinBottools/issues/72) `configuration`:** nothing but the order of
  `bottools-core/api/bottools-core.api`, `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md`, which it changes on top of
  this unit's.
- **[#5](https://github.com/SpartanLaboratories/KotlinBottools/issues/5), the command model:** builds
  `property<T>(setting)` and the prefix on `Setting<T>`, `readFormatted` and `writeParsed`. Its per-user variant stores
  through `PluginKvStore` with the same `TextCodec`; in `bottools-core` it makes the same check by `encodeChecked`.
- **[#6](https://github.com/SpartanLaboratories/KotlinBottools/issues/6), the SQLite storage:** nothing. It implements
  the port.
- **[#7](https://github.com/SpartanLaboratories/KotlinBottools/issues/7), the bot runtime:** its registry holds each
  `Setting<*>` with its description and who may change it, and rejects a `key` declared twice.
- **[#11](https://github.com/SpartanLaboratories/KotlinBottools/issues/11), reaction roles:** declares
  `reactionroles.default_role` as a `Setting<RoleId>` and `reactionroles.welcome_message` as a `Setting<String>`, both
  without a default, so that a `NotFound` means "not configured".
- **[#13](https://github.com/SpartanLaboratories/KotlinBottools/issues/13), the admin plugin:** shows any setting with
  `readFormatted` and changes it with `writeParsed`. For a command's help there is `codec.expects`, and the port's
  `clear` unsets a setting. A value that reads as `Corrupt` is mended by writing it again or clearing it.
- **[MagicBot#4](https://github.com/SpartanLaboratories/MagicBot/issues/4), the legacy import:** writes a legacy text
  through `writeParsed`, which returns a failure for one that cannot be stored, or a value through `write`, which
  throws. A second run stores the same text.

---

## 12. Sequencing and follow-ups

The stages run in the order of [§5.9](#59-stages). [`consequences.md`](consequences.md) is written with this plan and
brought up to date once the change is built. The as-built record is written with the work.

Left for later, beside what [§4](#4-non-goals) names with its owner:

- `encodeChecked` is internal to `bottools-core`. A module outside core that stores typed values through a store of its
  own would need the check to be public, which the unit that needs it adds.
- Marking the operations so that a consumer's compiler warns about an ignored `Result` (`@MustUseReturnValues`) is a
  choice for the whole library.

---

## 13. Considerations

None.
