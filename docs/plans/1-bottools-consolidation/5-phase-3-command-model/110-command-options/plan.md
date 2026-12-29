# Command options: typed keys, their factories and the binding of one value

## Association

- **Covers:** [SpartanLaboratories/KotlinBottools#110](https://github.com/SpartanLaboratories/KotlinBottools/issues/110),
  *"Phase 3 · 1 — Command options: typed keys, their factories and the binding of one value"*, a sub-issue of
  [#5](https://github.com/SpartanLaboratories/KotlinBottools/issues/5), *"Phase 3 — Command model: definitions,
  validation, typed invocation, dispatch and help"*, which is a sub-issue of
  [#1](https://github.com/SpartanLaboratories/KotlinBottools/issues/1).
- **Architecture:** [`../architecture.md`](../architecture.md), the phase design, unit `command-options`
  ([§13.1](../architecture.md#131-the-units), row 1), with the system it implements in
  [§7.1](../architecture.md#71-options), the packages in [§5.1](../architecture.md#51-packages), the edges in
  [§5.2](../architecture.md#52-dependency-direction), the adoption verdict for `TextCodecs` in
  [§9.4](../architecture.md#94-adoption-verdicts), the tiers in [§10](../architecture.md#10-extension-and-stability), the
  contracts with the later units in [§13.2](../architecture.md#132-the-contracts-between-the-units) and the route in
  [§13.5](../architecture.md#135-the-route). The parent design draws the command model in
  [its §7.1](../../architecture.md#71-command-model), with the principles of
  [its §9](../../architecture.md#9-cross-cutting-principles).
- **Research:** this unit has no research of its own. It rests on the phase's,
  [`../research/README.md`](../research/README.md), and on the shape of an idiomatic Kotlin API in
  [`../../research/idiomatic-kotlin-api-shape.md`](../../research/idiomatic-kotlin-api-shape.md).
- **Branch:** `feat/issue-110-command-options`, cut from `main`; this plan is committed on it with the work it describes
  ([§10](#10-version-control)).
- **What this plans:** in `bottools-core`, a new package `com.spartanlabs.bottools.command.option` with the two kinds of
  option key, their ten named factories, `Choice`, `MentionableId`, `OptionKind`, the sealed `ArgumentError` and the
  internal binding of one raw value to one option; the tests; and the README, CHANGELOG and CONTRIBUTING lines that
  describe it.
- **Status:** planning only.
- **Version:** unchanged, `1.0.0-SNAPSHOT`; nothing is published.

---

## 1. Requirements

**Goals.**

1. **Two kinds of key.** For an `Option<T>` the value is always there; for an `OptionalOption<T>` it may be absent. Their
   common base is `OptionKey<T>`. The type of the key says which, so a reader of a leaf's options cannot treat an absent
   value as present.
2. **Ten named factories,** eleven functions: `stringOption`, `textOption`, `integerOption` (two overloads),
   `numberOption`, `booleanOption`, `userOption`, `roleOption`, `channelOption`, `mentionableOption` and
   `attachmentOption`. They are top-level, and neither `reified` nor `inline`.
3. **Bounds, choices, kinds of channel and greedy are parameters of the factory** that has them, so a bound can only be
   given where it means something. **Presence is a call** on the key: `optional()`, `default(value)`, and `orInvoker()`
   for an option that takes a person. The last such call decides.
4. **`integerOption` yields `Long`** when no range is given. With a range, the range's type decides: `1..10` gives `Int`,
   `1L..10L` gives `Long`.
5. **`Choice(name, value)`** is the name a person sees and may type, and the value the command gets. One type serves
   every factory that takes choices, `textOption` included, so an option of an application's own type has choices of that
   type.
6. **Ids are the values** of a person (`UserId`), a role (`RoleId`) and a channel (`ChannelId`). A mentionable option
   yields the sealed `MentionableId`: `User(user)` or `Role(role)`. An attachment option yields JDA's
   `Message.Attachment`.
7. **`channelOption` takes JDA's `ChannelType`** for the kinds of channel.
8. **Binding is pure and internal:** one raw value, from the slash form or as typed text, becomes the option's value or
   an `ArgumentError`, through core's codecs. Nothing suspends, nothing calls Discord and nothing is logged.
9. **`ArgumentError` has all of its kinds at once:** `Missing`, `Unparseable`, `OutOfRange`, `NotAChoice`, `TooMany`,
   `UnclosedQuote` and `UnknownSubcommand`. Each gives what code needs to word it in another language: the key, with its
   `OptionKind`, the bounds as numbers, the names of the choices, and an English phrase of what was expected. None holds
   what was typed. Each is stackless, is a new instance and has no cause.
10. **`OptionKind`,** the library's own enumeration, says on the key what its values are, so that a translation needs no
    JDA import.
11. **A factory throws for no fault of a definition.** An empty range, a NaN bound, a blank name, doubled choices or 26
    choices make a key, and reading with it never throws either. The faults are reported when a command tree is built,
    which is [#111](https://github.com/SpartanLaboratories/KotlinBottools/issues/111)'s.
12. `README.md`, `CHANGELOG.md` (`[Unreleased]`, `### Added`), `CONTRIBUTING.md` and
    `bottools-core/api/bottools-core.api` carry the change. The version stays `1.0.0-SNAPSHOT`. No build file changes, no
    dependency is added, and `text/TextCodecs.kt` does not change.

**What a caller gets.**

- **A key declared once,** as a `val`, that says in its type what the command will read and whether it is always there.
- **One reading of both forms:** what Discord sends for an option and what a person types for it end in the same value or
  the same kind of failure.
- **Failures as data:** a caller words them from properties, or logs the English message.

**Acceptance criteria.**

- The types and the functions behave as [§5](#5-design) states, and each behaviour has a test in
  [§8](#8-the-tests); what is not automated is named in [§8.8](#88-what-to-run-r-1025).
- `./gradlew :bottools-core:check` passes with the dump of [§6.12](#612-the-abi-dump-and-the-version).
- The documents carry the text of [§6.11](#611-readme-changelog-and-contributing).

---

## 2. Current state

### 2.1 Baseline

The baseline is `main` at `f60d01d`. No other unit of the phase
([#111](https://github.com/SpartanLaboratories/KotlinBottools/issues/111) to
[#130](https://github.com/SpartanLaboratories/KotlinBottools/issues/130)) has landed.

Paths without a module are under `bottools-core/src/main/kotlin/com/spartanlabs/bottools/`.

- There is no `command` package. The module's packages are `annotation`, `config`, `failure`, `id`, `logging`, `result`,
  `setting`, `storage` and `text`, and nothing names an option of a command.
- `TextParser` is a `fun interface` whose `parse` returns a `Result` and never throws, and whose failure is a
  `ValueFormatException` that never holds the input (`text/TextParser.kt:31`). Every `TextCodec` is one
  (`text/TextCodec.kt:49`).
- The grammars the typed form needs are supplied codecs of `TextCodecs`: `boolean` (`text/TextCodecs.kt:43`), `userId`
  (`:57`), `channelId` (`:65`), `roleId` (`:72`) and `long` (`:116`). The last reads the canonical decimal of a trimmed
  text, with one leading `+` allowed before a digit (`text/WholeNumberCodec.kt:55`). No codec reads a number with
  decimals.
- `CodecSupport.asciiLowercase` folds ASCII capitals alone (`text/CodecSupport.kt:40`); it is internal to the module.
- `BotToolsException` is the stackless base of every expected failure (`failure/BotToolsException.kt:23`), and
  `ValueFormatException(expected)` its kind for text that does not parse (`failure/ValueFormatException.kt:17`).
- The forms this unit follows: a sealed interface of plain classes with `equals`, `hashCode` and `toString`
  (`storage/KvOwner.kt:18`); typed keys that compare by identity (`setting/Setting.kt:38`, `config/ConfigKey.kt:31`); an
  `else` asked of a `when` over kinds that can grow (`storage/StorageException.kt:17-18`); a regular expression with a
  line comment above it and an injection hint (`config/ConfigNames.kt:82-92`).
- Under `legacy/`, which is not built, the old command model has an `Option` whose type is a text, and a type it does not
  know becomes a text option (`legacy/src/main/kotlin/bottools/commands/Option.kt:10-18`). The typed factories take its
  place ([phase design §9.3](../architecture.md#93-the-old-command-kinds)); no file there changes.
- `bottools-core` has JDA as an `api` dependency (`bottools-core/build.gradle.kts:8`), and **no main source of it imports
  a JDA type.** `bottools-core/api/bottools-core.api` has 766 lines and names no JDA type.
- `:bottools-core:check` passes, with 776 tests in 108 classes, none skipped: gating 70, component 559, deterministic 98,
  integration 22, nonfunctional 27.

### 2.2 Outside-world facts this unit rests on

JDA is at 6.7.0. The paths below are under
`https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/`.

| Fact | Source |
|---|---|
| The highest number an option takes is 2^53 − 1 (`MAX_POSITIVE_NUMBER`) and the lowest −(2^53 − 1) (`MIN_NEGATIVE_NUMBER`), both constants of `OptionData` of type `double` | [`OptionData.java` L50](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/interactions/commands/build/OptionData.java#L50), [L55](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/interactions/commands/build/OptionData.java#L55) |
| The longest text an option takes is 6000 characters (`MAX_STRING_OPTION_LENGTH`) | [`OptionData.java` L85](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/interactions/commands/build/OptionData.java#L85) |
| `setChannelTypes` refuses a kind of channel that is not a server's | [`OptionData.java` L588-L603](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/interactions/commands/build/OptionData.java#L588-L603) |
| `setRequiredLength` sets the minimum through `setMinLength`, which refuses a minimum that is not positive | [`OptionData.java` L833](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/interactions/commands/build/OptionData.java#L833), [L782](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/interactions/commands/build/OptionData.java#L782) |
| `setRequiredRange` refuses a range outside the two constants | [`OptionData.java` L722](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/interactions/commands/build/OptionData.java#L722) |
| `OptionType` has twelve constants: `UNKNOWN`, `SUB_COMMAND`, `SUB_COMMAND_GROUP` and the nine types of a value | [`OptionType.java` L31-L92](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/interactions/commands/OptionType.java#L31-L92) |
| `ChannelType` has 14 constants, ten of them of a server; `PRIVATE`, `GROUP`, `GUILD_DIRECTORY` and `UNKNOWN` are not | [`ChannelType.java` L32-L82](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/entities/channel/ChannelType.java#L32-L82) |

---

## 3. Assumptions

| Assumption | If it turns out false |
|---|---|
| Discord counts a text's length in code points, as JDA does | A text near a bound is taken by one side and refused by the other. The count in `OptionValues.Text.holds` changes; no signature does |
| Discord's bounds are the ones JDA 6.7.0 has as constants | A default bound is narrower or wider than Discord's until the pinned JDA says otherwise. No number is written here, so a newer JDA's constants apply when it is built against |
| Discord sends a picked choice's text exactly as it was registered | A picked choice is found by name or by value in any ASCII case, and one that neither finds is `NotAChoice`. The matching in `OptionBinding.kt` changes |
| A parser an application writes keeps `TextParser`'s contract: it is pure, never throws and never quotes the input | A throw reaches the caller of the binding. A `ValueFormatException` whose `expected` holds the typed text puts it into the message of an `Unparseable`. The parser is corrected; nothing here changes |

---

## 4. Non-goals

### The parts that use the options

Nothing takes an option yet, and this change adds nothing of the following:

- **The values of an invocation and reading them from a context,** and reporting a fault against the model's own rules
  ([#111](https://github.com/SpartanLaboratories/KotlinBottools/issues/111)).
- **Registering options at Discord,** and reporting a fault against Discord's rules
  ([#113](https://github.com/SpartanLaboratories/KotlinBottools/issues/113)).
- **Splitting typed text, looking up a bare id at Discord and the attachments of a message**
  ([#117](https://github.com/SpartanLaboratories/KotlinBottools/issues/117)).
- **Suggestions:** `Suggestion`, `SuggestionSource` and `SuggestionContext`, and the source on a factory
  ([#126](https://github.com/SpartanLaboratories/KotlinBottools/issues/126)).

### No mapping of Discord's events

Making a raw value from what Discord sent belongs to the JDA adapters
([#121](https://github.com/SpartanLaboratories/KotlinBottools/issues/121)).

### No texts for people

The messages here are English and meant for a log. `CommandMessages`, which words a failure for a person, is
[#119](https://github.com/SpartanLaboratories/KotlinBottools/issues/119)'s.

### No length on `textOption`

Its parser bounds its text.

### No public codec for decimal numbers

Nothing else needs one. The grammar of a typed number lives beside the number option, and `TextCodecs` stays as it is.

### No `mapFailure` helper

A parser's failure becomes an `Unparseable` with `fold` ([§6.8](#68-optionvalueskt)). It is the second place in core that
turns the failure of one `Result` into another; the typed settings hold the first (`setting/SettingAccess.kt:140`). The
design of the core foundation has no helper until there are two such places
([its §4](../../4-phase-2-core-foundation/architecture.md#4-non-goals)). It would be a public function of
`com.spartanlabs.bottools.result`, and this phase adds nothing to that package
([phase design §7.18](../architecture.md#718-additions-to-the-rest-of-core)), so it is left for later
([§12](#12-sequencing-and-follow-ups)).

### No filter on a file's type

JDA can restrict the kinds of file an attachment option accepts. An attachment option takes every file.

### No localised names and descriptions

A command's names and descriptions are in one language.

### No option kind of an application's own

A `TextParser` in `textOption` is that.

---

## 5. Design

### 5.1 Shape

A new package, `com.spartanlabs.bottools.command.option`, with ten files and one type per file as the repository does it:

| File | Declares | Tier |
|---|---|---|
| `OptionKind.kt` | `enum class OptionKind`; `internal val OptionKind.discordType` | Stable Core; internal |
| `OptionKey.kt` | `sealed class OptionKey<T>`, `class Option<T>`, `class OptionalOption<T>`, `Option<UserId>.orInvoker()` | Stable Core |
| `Choice.kt` | `class Choice<out T>` | Stable Core |
| `MentionableId.kt` | `sealed interface MentionableId` | Stable Core |
| `ArgumentError.kt` | `sealed class ArgumentError` and its seven kinds | Stable Core |
| `OptionFactories.kt` | the eleven factory functions | Stable Core |
| `OptionSpec.kt` | `OptionSpec<T>`, `Fallback<T>` | internal |
| `OptionValues.kt` | `OptionValues<T>` and its member types | internal |
| `RawValue.kt` | `RawValue` | internal |
| `OptionBinding.kt` | `OptionKey<T>.bind` | internal |

- The JVM facades `OptionFactoriesKt` and `OptionKeyKt` are part of the binary surface from the first release on, so
  `OptionFactories.kt` and `OptionKey.kt` are never renamed.
- The package uses `id`, `text` and `failure`. Nothing else in core uses the package, and no KDoc outside it links to it.

### 5.2 Where JDA is visible

These are the first main sources of `bottools-core` that import JDA: `OptionType`, `OptionData`, `ChannelType` and
`Message.Attachment`.

**The public surface of the package shows two of them:** the kinds of channel an option takes, `ChannelType`, and an
attachment, `Message.Attachment`. Both are type arguments, `Set<ChannelType>` and `Option<Message.Attachment>`, so the
ABI dump names no JDA type.

- **Both are plain data.** A constant names a kind of channel, and an attachment describes a file. Neither needs a
  connection to be made or tested.
- **A copy of `ChannelType` would be a second list to keep equal to JDA's,** with a mapping to it, and a kind that
  Discord adds would have to reach both.
- **No JDA event or request is named here.** `OptionType` and `OptionData` stay internal: the key says its values with
  the library's own `OptionKind`.

### 5.3 The keys

A key is one option of a command: a name, a description, the values it takes, its choices and what holds when nothing is
given. It holds no value of an invocation.

| Type | Value of an invocation | Made by |
|---|---|---|
| `Option<T>` | always there: given, or a default, or the invoker | every factory; `default`, `orInvoker` |
| `OptionalOption<T>` | may be absent | `Option.optional()` |
| `OptionKey<T>` | either; what a leaf declares and the binding takes | — (sealed) |

- **A key is immutable and compares by identity,** as `Setting` and `ConfigKey` do: two options declared alike are two
  keys. The lists and sets given to a factory are copied. A key can be declared once and used by several commands.
- **`T` is invariant,** so `orInvoker()` applies to an `Option<UserId>` alone, and a key cannot be read as a key of a
  wider type.
- **Public members:** `name`, `description`, `kind`. The bounds, the choices and the default are internal, in an
  `OptionSpec<T>`.
- **`spec` is an abstract internal member,** not a constructor parameter of the sealed base: a sealed class's synthetic
  constructor is recorded in the ABI dump with its parameter types, and would put the internal `OptionSpec` in the public
  surface.
- **`toString()`** is `Option(<name>)` or `OptionalOption(<name>)`. It leaves the default out, which can be a text that
  is not for a log.
- **`isRequired`** (internal) is `true` for an `Option` with nothing to stand in: the person has to give a value.

`OptionKind` says what an option's values are. Each constant is one of Discord's own types of option, and the internal
`discordType` maps it:

| `OptionKind` | `OptionType` | Factories |
|---|---|---|
| `TEXT` | `STRING` | `stringOption`, `textOption` |
| `WHOLE_NUMBER` | `INTEGER` | `integerOption` |
| `NUMBER` | `NUMBER` | `numberOption` |
| `YES_NO` | `BOOLEAN` | `booleanOption` |
| `USER` | `USER` | `userOption` |
| `ROLE` | `ROLE` | `roleOption` |
| `CHANNEL` | `CHANNEL` | `channelOption` |
| `MENTIONABLE` | `MENTIONABLE` | `mentionableOption` |
| `ATTACHMENT` | `ATTACHMENT` | `attachmentOption` |

### 5.4 The factories

Every factory takes `name` and `description` first and returns an `Option`. None checks anything in the call.

| Factory | Value | A person types | Bounds when none are declared | Further parameters |
|---|---|---|---|---|
| `stringOption` | `String` | any text | 1 to 6000 characters | `choices`, `length: IntRange?`, `greedy` |
| `textOption` | `T` | what the parser reads | the parser's | `parser`, `choices`, `greedy` |
| `integerOption` | `Long` | a whole number | −(2^53 − 1) to 2^53 − 1 | `range: LongRange?`, `choices` |
| `integerOption` | `Int` | a whole number | — (the range is required) | `range: IntRange`, `choices` |
| `numberOption` | `Double` | a number, decimals after `.` | −(2^53 − 1) to 2^53 − 1 | `range: ClosedRange<Double>?`, `choices` |
| `booleanOption` | `Boolean` | a yes-or-no word of `TextCodecs.boolean` | — | — |
| `userOption` | `UserId` | an id or a mention | — | — |
| `roleOption` | `RoleId` | an id or a mention | — | — |
| `channelOption` | `ChannelId` | an id or a mention | every kind of channel | `kinds: Set<ChannelType>` |
| `mentionableOption` | `MentionableId` | a mention | — | — |
| `attachmentOption` | `Message.Attachment` | nothing: a file of the message | — | — |

- **Every default bound comes from a constant of JDA's `OptionData`:** `MAX_STRING_OPTION_LENGTH`,
  `MIN_NEGATIVE_NUMBER` and `MAX_POSITIVE_NUMBER`. No number is written a second time here.
- **The two `integerOption`s** differ in the range's type. Without a range, only the `Long` one applies.

### 5.5 Text read by a parser

`textOption` joins an option to core's parsing vocabulary: a duration, an enumeration, a setting's key or a setting's own
codec is a `TextParser`, and so is a lambda.

- **The parser gets the text as it was given,** untrimmed.
- **A failure that is a `ValueFormatException`** gives its own `expected` to the `Unparseable`. Any other failure gives
  `a valid value`. The parser's failure is never kept as a cause, since an exception of a parser's own can quote the
  input.
- **A parser that throws** breaks its contract, and the throw passes through.
- **A value that is not a text** is `Unparseable("a text")`.
- **The choices of a `textOption`** are of the parser's type. Discord is given a choice's **name**, since a `TextParser`
  reads a text and cannot write one: the name is what goes to Discord and comes back.

### 5.6 Refinements

**Bounds and choices are parameters of the factory that has them.**

- `length` counts code points, `range` is inclusive at both ends, and `kinds` empty means every kind.
- `greedy` marks a text option that takes the rest of a typed command. It changes no reading here: the value is whatever
  text is handed over.
- `choices` limit a text, a whole number or a number. `OptionValues.textOf(choice)` is the text Discord is given for a
  choice and sends back: the choice's own value for `stringOption`, the choice's name for `textOption`, and `null` for
  numbers, which Discord sends as numbers.

**Presence is a call on the key.** Each call returns a new key and leaves the one it is called on as it is.

| Key | Type | When nothing is given |
|---|---|---|
| as a factory made it | `Option<T>` | `Missing`: the person has to give a value |
| `optional()` | `OptionalOption<T>` | `Missing`, which a reader of an optional option takes for absent |
| `default(value)` | `Option<T>` | `value` |
| `orInvoker()`, on an `Option<UserId>` | `Option<UserId>` | the invoker's id |

- **The last call decides:** `default("m").optional()` is an optional option with no default, `default(x).orInvoker()`
  gives the invoker, and `orInvoker().default(x)` gives `x`.
- `default`, `optional` and `orInvoker` exist on an `Option` alone, so `optional()` ends the chain.
- **The default is not checked** when it is given or used. `holdsDefault` ([§5.10](#510-faulty-definitions)) says whether
  a person could have given it.

### 5.7 Ids as values

A person, a role and a channel are a `UserId`, a `RoleId` and a `ChannelId`:

- one type parameter then ties an option to a `Setting<RoleId>`;
- the typed form reads a mention or an id through `TextCodecs` with no call to Discord;
- an id is made with no connection, so a test supplies one with no mock.

A mention of either a person or a role is a `MentionableId`, sealed with `User(user: UserId)` and `Role(role: RoleId)`,
written as `KvOwner` is. An attachment has no id-only form that would be of use: the option yields JDA's
`Message.Attachment`, the same instance that was given.

### 5.8 Binding one value

`OptionKey<T>.bind(raw, invoker): Result<T>` is the one internal reading. `raw` is a `RawValue`, typed text
(`RawValue.Text`) or what Discord sent (`WholeNumber`, `Decimal`, `YesNo`, `User`, `Role`, `Channel`, `Attachment`), or
`null` when nothing was given. Discord sends a text option's value as a text, so a text is read in one way for both
forms. Nothing suspends, calls Discord or logs.

```mermaid
flowchart TD
    given{was something given} -- no --> stand{what stands in}
    stand -- a default or the invoker --> value[the value]
    stand -- nothing --> missing[Missing]
    given -- yes --> limited{has choices}
    limited -- no --> read{the option's values read it}
    read -- a value inside the bounds --> value
    read -- outside the bounds --> outside[OutOfRange]
    read -- no value of the kind --> bad[Unparseable]
    limited -- yes --> spelled{a text that spells a choice}
    spelled -- yes --> value
    spelled -- no, or not a text --> equal{reads as a choice's value}
    equal -- yes --> value
    equal -- no --> none[NotAChoice]
```

`OptionValues<T>` is a sealed interface with one member type for each way of reading: `Text`, `Parsed`, `WholeNumber`,
`Decimal`, `YesNo`, `User`, `Role`, `Channel`, `Mentionable` and `Attachment`. **Reading is a member of each of them,**
because a `when` over the kind does not refine `T`. Each reader takes the option's key, to name it in the failure.

In the tables below, "typed" is `RawValue.Text` and "sent" any other `RawValue`. The invoker is `UserId(42)`.

**Whole numbers.** A typed number is read by `TextCodecs.long`: trimmed, the canonical decimal, one leading `+` allowed.
A canonical decimal that no `Long` holds is outside the range, not unreadable.

| Given, with the range `1..10` | Result |
|---|---|
| typed `1`, `10`, `+7`, ` 7 ` | `1`, `10`, `7`, `7` |
| typed `0`, `11`, `-3`, `+0`, `9223372036854775807`, `9223372036854775808`, `+9223372036854775808`, `-9223372036854775809`, `-99999999999999999999` | `OutOfRange(1, 10)` |
| typed `007`, `1.0`, `abc`, an empty text, `-0`, `+-5`, `--5`, `+`, `٣` (U+0663), `1 0` | `Unparseable("a whole number from 1 to 10")` |
| sent 5 | `5` |
| sent 50; sent 4294967297, which an `Int` cannot hold | `OutOfRange(1, 10)` |
| a sent value of another kind | `Unparseable("a whole number from 1 to 10")` |

With no range the bounds are −9007199254740991 and 9007199254740991 and the phrase is `a whole number`.

**Numbers.** A typed number is digits with an optional sign and an optional decimal part after `.`, or a decimal part
alone, trimmed.

| Given, with the range `0.5..2.0` | Result |
|---|---|
| typed `0.5`, `2`, `+1.25`, `.75`, ` 1.5 ` | `0.5`, `2.0`, `1.25`, `0.75`, `1.5` |
| typed `-.5`, `2.1`, `-0`, a text of 400 nines; sent NaN | `OutOfRange(0.5, 2.0)` |
| typed `1.`, `1e0`, `1,5`, `NaN`, `Infinity`, `0x1`, `00.5`, `1f`, `1d`, an empty text | `Unparseable("a number from 0.5 to 2.0")` |

With no range the bounds are Discord's and the phrase is `a number`. A range with an infinite end still refuses a number
that is not finite. `-0` in `0.0..1.0` is read as `-0.0`.

**Texts** are taken as they are and never trimmed, so ` a ` keeps its spaces. With no `length`, a text has 1 to 6000
characters, counted as code points, so one emoji is one character: an empty text and 6001 characters are
`OutOfRange(1, 6000)`. A declared `length = 0..3` allows the empty text.

**Choices.** An option with choices fails only as `Missing` or `NotAChoice`. A given value is matched in this order:

1. a typed text that is exactly the text Discord would send for a choice;
2. a choice's name, after trimming and in any ASCII case;
3. that text of a choice in any ASCII case;
4. a value that reads, as the option's own values, to a choice's value: a typed `60m` for a choice of one hour, `+7` for
   7, `0.50` for 0.5, and a sent number.

| Case | Result |
|---|---|
| the exact text of one choice that is also another choice's name | the choice whose text it is: Discord's answer for a text option is the exact text |
| two names equal in any ASCII case | a typed name finds the first. The second is reached by its value, and in a `textOption` also by its name spelled exactly, which is what Discord sends for it |
| a number that is a choice but lies outside the option's own range | matched by its name only, typed and sent alike, since such a number is no value of the option |
| a text's choice outside the option's `length` | matched by its text |

The last two rows are faults of a definition ([§5.10](#510-faulty-definitions)).

**Yes or no** is sent, or typed in the spellings of `TextCodecs.boolean`; the phrase is `true or false`.

**Ids** are sent, or typed as `TextCodecs.userId`, `roleId` and `channelId` read them, a bare id or the matching mention,
trimmed; the phrases are the codecs' own. A person given where a role is wanted is `Unparseable`.

**A mentionable** is typed as a mention only, because a bare id does not say which of the two it is.

| Given | Result |
|---|---|
| typed `<@7>`, `<@!7>` | `MentionableId.User(UserId(7))` |
| typed `<@&7>` | `MentionableId.Role(RoleId(7))` |
| typed `7`, `<@&0>`, `<#7>`, `@everyone` | `Unparseable("a user or role mention")` |
| a sent person or role | the same |

**Channels of a declared kind.** A sent channel of another kind is `Unparseable`, with the phrase
`a channel of one of these kinds: text, news thread`: JDA's constants without `GUILD_`, in lower case, `_` as a space, in
the order of the declared set. A sent channel whose kind is not known (`null`), and a channel typed as an id or a
mention, are accepted: they say nothing of the kind.

**Attachments.** The sent `Message.Attachment` is returned as the same instance; a typed text is
`Unparseable("an attached file")`.

**Nothing given** is the default for `default(value)`, the invoker's id for `orInvoker()`, and `Missing` for a key with
neither.

### 5.9 The failures of an argument

`ArgumentError` extends `BotToolsException` and is sealed. Every instance is stackless, new and without a cause, and none
holds what was typed. The lists cannot be changed and are copies.

| Kind | When | Properties | Message, for an option or command as named |
|---|---|---|---|
| `Missing` | nothing given and nothing stands in | `option` | `The option count is missing` |
| `Unparseable` | what was given is no value of the option | `option`, `expected: String`, `minimum: Number?`, `maximum: Number?` | `The option count is not valid: expected a whole number from 1 to 10` |
| `OutOfRange` | a value outside the bounds | `option`, `minimum: Number`, `maximum: Number` | `The option count is out of range: expected 1 to 10`; for a text `The option note is out of range: expected 1 to 6000 characters` |
| `NotAChoice` | none of the choices | `option`, `choices: List<String>` | `The option size is not valid: expected one of Small size, Large size` |
| `TooMany` | more was given than the command takes | `limit: Int` | `Too many arguments were given: expected at most 3` |
| `UnclosedQuote` | a quote was opened and not closed | — | `A quote is not closed` |
| `UnknownSubcommand` | what was given names no subcommand | `candidates: List<String>` | `The subcommand is not known: expected one of add, remove`; with no candidate `The subcommand is not known` |

- **`minimum` and `maximum` are `Number`:** an `Int` for a text's length, a `Long` for a whole number, also for an option
  that yields `Int`, and a `Double` for a number.
- **An `Unparseable` carries the ends of a number option's declared range,** so that a text in another language can name
  the range that `expected` holds in English. Both are `null` where the option declares no range or takes no numbers.
- **A message leaves `: expected one of …` out** when its list is empty.
- **A number with no range of its own** reads `The option ratio is out of range: expected -9.007199254740991E15 to
  9.007199254740991E15`: the message is for a log, and a text for a person is made from the properties.
- `TooMany`, `UnclosedQuote` and `UnknownSubcommand` are made by nothing here; the typed form makes them.

The phrases of `Unparseable`:

| The option's values | `expected` |
|---|---|
| a text, given something else | `a text` |
| a parser's | the parser's own, or `a valid value` |
| whole numbers | `a whole number`, followed by ` from <first> to <last>` with a declared range |
| numbers | `a number`, followed in the same way |
| yes or no | `true or false` |
| persons, roles, channels | `a user id or mention`, `a role id or mention`, `a channel id or mention` |
| a channel of a declared kind | `a channel of one of these kinds: <kinds>` |
| persons and roles | `a user or role mention` |
| files | `an attached file` |

### 5.10 Faulty definitions

**A factory throws for no fault of a definition,** and reading with such a key never throws. A command tree is checked as
a whole when it is built, and every violation is returned at once
([phase design §7.2](../architecture.md#72-definitions)). A throw at the factory would report one fault at a time and,
in a property initializer, would fail the construction of the class that declares it. This departs from "a programmer
error throws" of the error-handling principles, for that reason.

| Definition | What reading gives |
|---|---|
| the range `5..1` | `OutOfRange(5, 1)`, or `Unparseable` for what is no number |
| the bound NaN | `OutOfRange` |
| the length `3..1` | `OutOfRange(3, 1)` |
| a blank name, 26 choices | the option reads as any other |
| two choices of one name | the first wins |

`OptionSpec.holdsDefault` (internal) says whether a person could give the default:

- `true` with no default, and with the invoker;
- for a default of an option with choices, whether it equals a choice's value;
- else whether it is inside the bounds: a NaN never is, and an empty text is not inside the default length.

A `textOption`'s default is not checked against its parser, which reads text and cannot test a value.

### 5.11 Tiers and linkage

- **Everything public here is Stable Core** and carries no marker. Nothing is a Supported Extension.
- **The keys, `Choice` and the failures are final or sealed:** an application's own type comes in through `TextParser`,
  which is a Supported Extension already.
- **`ArgumentError` is complete and exhaustive.** A `when` over it needs no `else`.
- **`OptionKind` is not promised to stay complete:** a later release can add a constant when Discord adds a type of
  option.
- **A later parameter of a factory is added as a last, defaulted one,** which keeps every call in source compiling. Before
  the first release it needs nothing more, as
  [#126](https://github.com/SpartanLaboratories/KotlinBottools/issues/126)'s source does not. After a release it carries
  `@IntroducedAt` with the version that adds it. The annotation needs no opt-in since Kotlin 2.5.0, and the compiler then
  keeps the earlier JVM signature, with its `$default` method, beside the new one: a caller compiled against the earlier
  release still links, and the dump only gains lines. No overload is written by hand.
- Nothing is `inline`, `reified` or `suspend`, so no function here has the shape that
  [KT-92303](https://youtrack.jetbrains.com/issue/KT-92303) breaks across modules, a `suspend inline` function that
  returns a `Result`, and no cross-module test is added.
- The `internal` constructors are public in the bytecode. The ABI dump, which lists none, is what says they are not
  surface.

### 5.12 Stages

The stages are vertical slices, and each leaves the build green. s1, s2 and s3 add public declarations, so each ends with
`./gradlew :bottools-core:apiDump` and a review of the dump. A KDoc links to no declaration of a later stage, because
Dokka fails on a link that does not resolve: the KDoc names such a declaration in backticks until the stage that adds it,
which also turns the earlier mentions into links.

| id | name | brief | kind | steps |
|---|---|---|---|---|
| s1 | Texts and the keys | A text option is declared, refined and read, and every failure of an argument has its type | work | values: OptionKind, Choice and RawValue; keys: OptionKey, OptionSpec and OptionValues for texts; failures: ArgumentError; reading: the binding, stringOption and textOption; tests: the shared support and the classes for texts, keys and failures |
| s2 | Numbers, and yes or no | Whole numbers, numbers and yes or no are read from both forms, inside their bounds | work | values: whole numbers, numbers and yes or no; factories: integerOption, numberOption and booleanOption; tests: the number tables, yes or no and the grown classes |
| s3 | People, roles, channels and files | An option yields the id of a person, a role or a channel, or an attached file | work | types: MentionableId and orInvoker; values: ids, channels, mentionables and files; factories: userOption, roleOption, channelOption, mentionableOption and attachmentOption; tests: MentionableIdTest, the id tables and the JDA integration |
| s4 | Smoke, surface, texts and privacy | Every factory passes a smoke run, the messages are fixed, and no failure holds what was typed | work | smoke: the gating class; surface: the reflection class; texts: the messages; privacy: the nonfunctional class |
| s5 | Documents | The repository's documents describe the options | work | documents: README.md, CHANGELOG.md and CONTRIBUTING.md; |
| s6 | Proof | The module and the API reference pass with the change | check | core: check bottools-core; sets: run each set's task; reference: check the umbrella's jars and the aggregated reference |

What each file that changes in more than one stage gains in each:

| File | s1 | s2 | s3 |
|---|---|---|---|
| `OptionKey.kt` | `OptionKey`, `Option`, `OptionalOption` | — | `orInvoker`; the import of `UserId`; links to it |
| `OptionValues.kt` | the interface, `Text`, `Parsed`; `DISCORD_LENGTHS`, `A_TEXT`, `unparseable`, `outOfRange` | `WholeNumber`, `Decimal`, `YesNo`; the two number bounds, `ANY_LONG`, `CANONICAL`, `DECIMAL`, `noNumber`, `readTyped`; the imports of `TextCodec` and `TextCodecs` | `User`, `Role`, `Channel`, `Mentionable`, `Attachment`; the imports of the ids, `Message` and `ChannelType` |
| `OptionFactories.kt` | `stringOption`, `textOption` | both `integerOption`, `numberOption`, `booleanOption` | `userOption`, `roleOption`, `channelOption`, `mentionableOption`, `attachmentOption` |
| `bottools-core/api/bottools-core.api` | 766 to 850 lines | to 857 | to 886 |
| `OptionKeyTest`, `OptionBindingTest` | new, with the text cases | the number and yes-or-no cases | the other kinds, `orInvoker` |
| `OptionTextsDeterministicTest` | new | the choices of numbers | — |
| `OptionIdsDeterministicTest` | — | new, with yes or no | the other cases |
| the support file | new | — | `PICTURE` |

`OptionKind.kt`, `Choice.kt`, `ArgumentError.kt`, `OptionSpec.kt`, `RawValue.kt` and `OptionBinding.kt` are written
whole in s1.

### 5.13 Logging

Nothing here logs, and no event name is added. A failure of an argument is an expected value handed back to the caller,
who knows the invocation it belongs to; the binding does not. `RawValue` holds what a person typed and goes into no log.

### 5.14 Error handling, signature by signature

An expected failure of an argument is in the `Result`. A mistake in a definition is neither thrown nor returned here
([§5.10](#510-faulty-definitions)). Nothing suspends, so there is no cancellation to carry. Everything is immutable or
stateless, and every function may be called from any thread, given a parser that keeps its contract.

| Signature | On failure | Expected failures | Programmer errors | Where a `Result` is unwrapped |
|---|---|---|---|---|
| the eleven factories | cannot fail | — | a faulty definition, not checked | — |
| `Option.optional()`, `default(value)`, `Option<UserId>.orInvoker()` | cannot fail | — | a default a person could not give, not checked | — |
| `OptionKey.name`, `description`, `kind`, `isRequired`; `toString` | cannot fail | — | — | — |
| `Choice(name, value)`, `equals`, `hashCode`, `toString` | cannot fail for a value whose own three do not | — | — | — |
| `MentionableId.User(user)`, `Role(role)` | cannot fail | — | — | — |
| the constructors of `ArgumentError`'s kinds | cannot fail | — | — | — |
| `OptionKey<T>.bind(raw, invoker)` (internal) | `Result.failure(ArgumentError)` | `Missing`, `Unparseable`, `OutOfRange`, `NotAChoice` | a parser that throws passes through | by the caller |
| `T?.orFailure(failure)` (private) | returns the `Result` | as `bind` | — | by the caller |
| `OptionKey<T>.chosen(raw)` (private) | `null` | a value that is no choice | — | `read`'s, to a value or `null`; the reader's failure is replaced by `NotAChoice` |
| `OptionSpec<T>.spelled(text)` (private) | `null` | a text that spells no choice | — | — |
| `OptionValues.read(raw, option)` (internal) | `Result.failure` | `Unparseable`, `OutOfRange` | a parser that throws | by `bind`'s caller, or `chosen` |
| `OptionValues.holds(value)`, `textOf(choice)`, `kind`, `isGreedy` (internal) | cannot fail | — | — | — |
| `OptionSpec.holdsDefault`, `Fallback.value(invoker)`, `OptionKind.discordType` (internal) | cannot fail | — | — | — |
| `readTyped` (private) | `Result.failure(Unparseable)` | a value of another kind, or a text the codec refuses | — | `parse`'s, to a value or `null` |
| `unparseable`, `noNumber`, `outOfRange` (private) | make the `Result.failure` | — | — | — |
| `Parsed.expectedBy(failure)` (private) | cannot fail | — | — | — |

The `Result` of a parser is folded in `Parsed.read`, and that of `TextCodecs.long` in `WholeNumber.read` to a number or
`null`. Two places drop a failure on purpose: a codec's own `ValueFormatException`, which `Unparseable` restates with the
codec's `expects`, and the reading inside `chosen`.

---

## 6. File-by-file changes

Main paths are under `bottools-core/src/main/kotlin/com/spartanlabs/bottools/`, and test paths under
`bottools-core/src/test/kotlin/com/spartanlabs/testing/`. The tests are specified in [§8](#8-the-tests).

| File | Change | Stage |
|---|---|---|
| `command/option/OptionKind.kt` | new | s1 |
| `command/option/OptionKey.kt` | new | s1, s3 |
| `command/option/Choice.kt` | new | s1 |
| `command/option/MentionableId.kt` | new | s3 |
| `command/option/ArgumentError.kt` | new | s1 |
| `command/option/OptionFactories.kt` | new | s1, s2, s3 |
| `command/option/OptionSpec.kt` | new | s1 |
| `command/option/OptionValues.kt` | new | s1, s2, s3 |
| `command/option/RawValue.kt` | new | s1 |
| `command/option/OptionBinding.kt` | new | s1 |
| `bottools-core/api/bottools-core.api` | regenerated | s1, s2, s3 |
| `support/bottools/command/option/BoundOptions.kt` | new | s1, s3 |
| `gating/bottools/command/option/OptionsGatingTest.kt` | new | s4 |
| `component/bottools/command/option/OptionKeyTest.kt` | new | s1, s2, s3 |
| `component/bottools/command/option/OptionBindingTest.kt` | new | s1, s2, s3 |
| `component/bottools/command/option/ArgumentErrorTest.kt` | new | s1 |
| `component/bottools/command/option/ChoiceTest.kt` | new | s1 |
| `component/bottools/command/option/MentionableIdTest.kt` | new | s3 |
| `component/bottools/command/option/OptionsSurfaceTest.kt` | new | s4 |
| `deterministic/bottools/command/option/OptionTextsDeterministicTest.kt` | new | s1, s2 |
| `deterministic/bottools/command/option/OptionNumbersDeterministicTest.kt` | new | s2 |
| `deterministic/bottools/command/option/OptionIdsDeterministicTest.kt` | new | s2, s3 |
| `deterministic/bottools/command/option/ArgumentErrorTextsDeterministicTest.kt` | new | s4 |
| `integration/bottools/command/option/OptionsJdaIntegrationTest.kt` | new | s3 |
| `nonfunctional/bottools/command/option/OptionPrivacyNonFunctionalTest.kt` | new | s4 |
| `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md` | as [§6.11](#611-readme-changelog-and-contributing) | s5 |

No landed source file changes. The listings below are the files as they are after s3; [§5.12](#512-stages) says which
part comes in which stage. They leave KDoc out, which [§7](#7-documentation-impact) specifies. Their line comments go
into the files, and main source files carry the repository's `//region` import layout.

### 6.1 `OptionKind.kt`

```kotlin
package com.spartanlabs.bottools.command.option

//region 2. Intended Function
import net.dv8tion.jda.api.interactions.commands.OptionType
//endregion

public enum class OptionKind {
    TEXT,
    WHOLE_NUMBER,
    NUMBER,
    YES_NO,
    USER,
    ROLE,
    CHANNEL,
    MENTIONABLE,
    ATTACHMENT,
}

internal val OptionKind.discordType: OptionType
    get() = when (this) {
        OptionKind.TEXT -> OptionType.STRING
        OptionKind.WHOLE_NUMBER -> OptionType.INTEGER
        OptionKind.NUMBER -> OptionType.NUMBER
        OptionKind.YES_NO -> OptionType.BOOLEAN
        OptionKind.USER -> OptionType.USER
        OptionKind.ROLE -> OptionType.ROLE
        OptionKind.CHANNEL -> OptionType.CHANNEL
        OptionKind.MENTIONABLE -> OptionType.MENTIONABLE
        OptionKind.ATTACHMENT -> OptionType.ATTACHMENT
    }
```

### 6.2 `OptionKey.kt`

```kotlin
package com.spartanlabs.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.UserId
//endregion

public sealed class OptionKey<T : Any> {

    internal abstract val spec: OptionSpec<T>

    public val name: String get() = spec.name

    public val description: String get() = spec.description

    public val kind: OptionKind get() = spec.values.kind

    internal val isRequired: Boolean get() = this is Option && spec.fallback == Fallback.None
}

public class Option<T : Any> internal constructor(internal override val spec: OptionSpec<T>) : OptionKey<T>() {

    public fun optional(): OptionalOption<T> = OptionalOption(spec.copy(fallback = Fallback.None))

    public fun default(value: T): Option<T> = Option(spec.copy(fallback = Fallback.Default(value)))

    override fun toString(): String = "Option($name)"
}

public class OptionalOption<T : Any> internal constructor(
    internal override val spec: OptionSpec<T>,
) : OptionKey<T>() {

    override fun toString(): String = "OptionalOption($name)"
}

public fun Option<UserId>.orInvoker(): Option<UserId> = Option(spec.copy(fallback = Fallback.Invoker))
```

The `internal override val spec` of the two classes keeps `OptionSpec` out of the dump ([§5.3](#53-the-keys)). `default`
is a member of `Option`, and `orInvoker` an extension on `Option<UserId>` alone.

### 6.3 `Choice.kt`

```kotlin
package com.spartanlabs.bottools.command.option

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

public class Choice<out T : Any>(public val name: String, public val value: T) {

    override fun equals(other: Any?): Boolean = other is Choice<*> && name == other.name && value == other.value

    override fun hashCode(): Int = Objects.hash(name, value)

    override fun toString(): String = "Choice(name=$name, value=$value)"
}
```

### 6.4 `MentionableId.kt`

```kotlin
package com.spartanlabs.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.id.UserId
//endregion

public sealed interface MentionableId {

    public class User(public val user: UserId) : MentionableId {

        override fun equals(other: Any?): Boolean = other is User && user == other.user

        override fun hashCode(): Int = user.hashCode()

        override fun toString(): String = "User(user=$user)"
    }

    public class Role(public val role: RoleId) : MentionableId {

        override fun equals(other: Any?): Boolean = other is Role && role == other.role

        override fun hashCode(): Int = role.hashCode()

        override fun toString(): String = "Role(role=$role)"
    }
}
```

### 6.5 `ArgumentError.kt`

```kotlin
package com.spartanlabs.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.BotToolsException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Collections
//endregion

public sealed class ArgumentError(message: String) : BotToolsException(message) {

    public class Missing internal constructor(public val option: OptionKey<*>) :
        ArgumentError("The option ${option.name} is missing")

    public class Unparseable internal constructor(
        public val option: OptionKey<*>,
        public val expected: String,
        public val minimum: Number? = null,
        public val maximum: Number? = null,
    ) : ArgumentError("The option ${option.name} is not valid: expected $expected")

    public class OutOfRange internal constructor(
        public val option: OptionKey<*>,
        public val minimum: Number,
        public val maximum: Number,
    ) : ArgumentError("The option ${option.name} is out of range: expected ${range(option.kind, minimum, maximum)}")

    public class NotAChoice internal constructor(public val option: OptionKey<*>, choices: List<String>) :
        ArgumentError("The option ${option.name} is not valid" + oneOf(choices)) {

        public val choices: List<String> = Collections.unmodifiableList(choices.toList())
    }

    public class TooMany internal constructor(public val limit: Int) :
        ArgumentError("Too many arguments were given: expected at most $limit")

    public class UnclosedQuote internal constructor() : ArgumentError("A quote is not closed")

    public class UnknownSubcommand internal constructor(candidates: List<String>) :
        ArgumentError("The subcommand is not known" + oneOf(candidates)) {

        public val candidates: List<String> = Collections.unmodifiableList(candidates.toList())
    }
}

private fun range(kind: OptionKind, minimum: Number, maximum: Number): String =
    if (kind == OptionKind.TEXT) "$minimum to $maximum characters" else "$minimum to $maximum"

private fun oneOf(names: List<String>): String =
    if (names.isEmpty()) "" else ": expected one of ${names.joinToString()}"
```

### 6.6 `OptionFactories.kt`

```kotlin
package com.spartanlabs.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.bottools.text.TextParser
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.entities.Message
import net.dv8tion.jda.api.entities.channel.ChannelType
//endregion

public fun stringOption(
    name: String,
    description: String,
    choices: List<Choice<String>> = emptyList(),
    length: IntRange? = null,
    greedy: Boolean = false,
): Option<String> = Option(OptionSpec(name, description, OptionValues.Text(length, greedy), choices.toList()))

public fun <T : Any> textOption(
    name: String,
    description: String,
    parser: TextParser<T>,
    choices: List<Choice<T>> = emptyList(),
    greedy: Boolean = false,
): Option<T> = Option(OptionSpec(name, description, OptionValues.Parsed(parser, greedy), choices.toList()))

public fun integerOption(
    name: String,
    description: String,
    range: LongRange? = null,
    choices: List<Choice<Long>> = emptyList(),
): Option<Long> = Option(OptionSpec(name, description, OptionValues.WholeNumber(range) { it }, choices.toList()))

public fun integerOption(
    name: String,
    description: String,
    range: IntRange,
    choices: List<Choice<Int>> = emptyList(),
): Option<Int> {
    val values = OptionValues.WholeNumber(range.first.toLong()..range.last.toLong()) { it.toInt() }
    return Option(OptionSpec(name, description, values, choices.toList()))
}

public fun numberOption(
    name: String,
    description: String,
    range: ClosedRange<Double>? = null,
    choices: List<Choice<Double>> = emptyList(),
): Option<Double> = Option(OptionSpec(name, description, OptionValues.Decimal(range), choices.toList()))

public fun booleanOption(name: String, description: String): Option<Boolean> =
    Option(OptionSpec(name, description, OptionValues.YesNo))

public fun userOption(name: String, description: String): Option<UserId> =
    Option(OptionSpec(name, description, OptionValues.User))

public fun roleOption(name: String, description: String): Option<RoleId> =
    Option(OptionSpec(name, description, OptionValues.Role))

public fun channelOption(name: String, description: String, kinds: Set<ChannelType> = emptySet()): Option<ChannelId> =
    Option(OptionSpec(name, description, OptionValues.Channel(kinds.toSet())))

public fun mentionableOption(name: String, description: String): Option<MentionableId> =
    Option(OptionSpec(name, description, OptionValues.Mentionable))

public fun attachmentOption(name: String, description: String): Option<Message.Attachment> =
    Option(OptionSpec(name, description, OptionValues.Attachment))
```

The file stands at exactly 11 functions, detekt's limit for a file, and `stringOption` and `textOption` at exactly 5
parameters, its limit for a function. A change that adds a parameter to either meets that limit.

### 6.7 `OptionSpec.kt`

```kotlin
package com.spartanlabs.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.UserId
//endregion

internal data class OptionSpec<T : Any>(
    val name: String,
    val description: String,
    val values: OptionValues<T>,
    val choices: List<Choice<T>> = emptyList(),
    val fallback: Fallback<T> = Fallback.None,
) {

    val holdsDefault: Boolean
        get() {
            val default = (fallback as? Fallback.Default<T>)?.value ?: return true
            return if (choices.isEmpty()) values.holds(default) else choices.any { it.value == default }
        }
}

internal sealed interface Fallback<out T : Any> {

    fun value(invoker: UserId): T?

    data object None : Fallback<Nothing> {
        override fun value(invoker: UserId): Nothing? = null
    }

    data object Invoker : Fallback<UserId> {
        override fun value(invoker: UserId): UserId = invoker
    }

    data class Default<out T : Any>(val value: T) : Fallback<T> {
        override fun value(invoker: UserId): T = value
    }
}
```

`OptionSpec` is a `data class` for its `copy`, which the presence calls use. It is internal, so nothing depends on its
equality, and no key uses it.

### 6.8 `OptionValues.kt`

```kotlin
package com.spartanlabs.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.bottools.text.TextCodec
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.bottools.text.TextParser
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.entities.Message
import net.dv8tion.jda.api.entities.channel.ChannelType
import net.dv8tion.jda.api.interactions.commands.build.OptionData
//endregion

internal sealed interface OptionValues<T : Any> {

    val kind: OptionKind

    val isGreedy: Boolean get() = false

    fun read(raw: RawValue, option: OptionKey<*>): Result<T>

    fun holds(value: T): Boolean = true

    fun textOf(choice: Choice<T>): String? = null

    data class Text(val length: IntRange?, override val isGreedy: Boolean) : OptionValues<String> {

        private val limits: IntRange get() = length ?: DISCORD_LENGTHS

        override val kind: OptionKind get() = OptionKind.TEXT

        override fun read(raw: RawValue, option: OptionKey<*>): Result<String> = when {
            raw !is RawValue.Text -> unparseable(option, A_TEXT)
            holds(raw.text) -> Result.success(raw.text)
            else -> outOfRange(option, limits.first, limits.last)
        }

        override fun holds(value: String): Boolean = value.codePointCount(0, value.length) in limits

        override fun textOf(choice: Choice<String>): String = choice.value
    }

    data class Parsed<T : Any>(val parser: TextParser<T>, override val isGreedy: Boolean) : OptionValues<T> {

        override val kind: OptionKind get() = OptionKind.TEXT

        override fun read(raw: RawValue, option: OptionKey<*>): Result<T> =
            if (raw is RawValue.Text) {
                parser.parse(raw.text).fold({ Result.success(it) }, { unparseable(option, expectedBy(it)) })
            } else {
                unparseable(option, A_TEXT)
            }

        override fun textOf(choice: Choice<T>): String = choice.name

        private fun expectedBy(failure: Throwable): String =
            (failure as? ValueFormatException)?.expected ?: "a valid value"
    }

    data class WholeNumber<T : Number>(val range: LongRange?, val narrow: (Long) -> T) : OptionValues<T> {

        private val limits: LongRange get() = range ?: DISCORD_WHOLE_NUMBERS

        override val kind: OptionKind get() = OptionKind.WHOLE_NUMBER

        override fun read(raw: RawValue, option: OptionKey<*>): Result<T> {
            val number = when (raw) {
                is RawValue.WholeNumber -> raw.value
                is RawValue.Text -> ANY_LONG.parse(raw.text).getOrNull()
                else -> null
            }
            return when {
                number != null && number in limits -> Result.success(narrow(number))
                number != null || isTooLong(raw) -> outOfRange(option, limits.first, limits.last)
                else -> noNumber(option, "a whole number", range)
            }
        }

        override fun holds(value: T): Boolean = value.toLong() in limits

        // A canonical decimal that no Long holds. The codec has already read every one that a Long does hold.
        private fun isTooLong(raw: RawValue): Boolean = raw is RawValue.Text && CANONICAL.matches(raw.text.trim())
    }

    data class Decimal(val range: ClosedRange<Double>?) : OptionValues<Double> {

        private val limits: ClosedRange<Double> get() = range ?: DISCORD_NUMBERS

        override val kind: OptionKind get() = OptionKind.NUMBER

        override fun read(raw: RawValue, option: OptionKey<*>): Result<Double> {
            val number = when (raw) {
                is RawValue.Decimal -> raw.value
                is RawValue.Text -> raw.text.trim().takeIf(DECIMAL::matches)?.toDouble()
                else -> null
            }
            return when {
                number == null -> noNumber(option, "a number", range)
                holds(number) -> Result.success(number)
                else -> outOfRange(option, limits.start, limits.endInclusive)
            }
        }

        override fun holds(value: Double): Boolean = value.isFinite() && value in limits
    }

    data object YesNo : OptionValues<Boolean> {

        override val kind: OptionKind get() = OptionKind.YES_NO

        override fun read(raw: RawValue, option: OptionKey<*>): Result<Boolean> =
            if (raw is RawValue.YesNo) Result.success(raw.value) else TextCodecs.boolean.readTyped(raw, option)
    }

    data object User : OptionValues<UserId> {

        override val kind: OptionKind get() = OptionKind.USER

        override fun read(raw: RawValue, option: OptionKey<*>): Result<UserId> =
            if (raw is RawValue.User) Result.success(raw.id) else TextCodecs.userId.readTyped(raw, option)
    }

    data object Role : OptionValues<RoleId> {

        override val kind: OptionKind get() = OptionKind.ROLE

        override fun read(raw: RawValue, option: OptionKey<*>): Result<RoleId> =
            if (raw is RawValue.Role) Result.success(raw.id) else TextCodecs.roleId.readTyped(raw, option)
    }

    data class Channel(val types: Set<ChannelType>) : OptionValues<ChannelId> {

        override val kind: OptionKind get() = OptionKind.CHANNEL

        override fun read(raw: RawValue, option: OptionKey<*>): Result<ChannelId> = when {
            raw !is RawValue.Channel -> TextCodecs.channelId.readTyped(raw, option)
            raw.type == null || types.isEmpty() || raw.type in types -> Result.success(raw.id)
            else -> unparseable(option, "a channel of one of these kinds: " + types.joinToString { it.words() })
        }

        // GUILD_NEWS_THREAD reads as "news thread".
        private fun ChannelType.words(): String = name.removePrefix("GUILD_").lowercase().replace('_', ' ')
    }

    data object Mentionable : OptionValues<MentionableId> {

        override val kind: OptionKind get() = OptionKind.MENTIONABLE

        override fun read(raw: RawValue, option: OptionKey<*>): Result<MentionableId> =
            idOf(raw)?.let { Result.success(it) } ?: unparseable(option, "a user or role mention")

        private fun idOf(raw: RawValue): MentionableId? = when (raw) {
            is RawValue.User -> MentionableId.User(raw.id)
            is RawValue.Role -> MentionableId.Role(raw.id)
            is RawValue.Text -> mentioned(raw.text.trim())
            else -> null
        }

        // A bare id says neither that it is a person's nor that it is a role's, so only a mention is read.
        private fun mentioned(text: String): MentionableId? = when {
            text.startsWith("<@&") -> TextCodecs.roleId.parse(text).getOrNull()?.let { MentionableId.Role(it) }
            text.startsWith("<@") -> TextCodecs.userId.parse(text).getOrNull()?.let { MentionableId.User(it) }
            else -> null
        }
    }

    data object Attachment : OptionValues<Message.Attachment> {

        override val kind: OptionKind get() = OptionKind.ATTACHMENT

        override fun read(raw: RawValue, option: OptionKey<*>): Result<Message.Attachment> =
            if (raw is RawValue.Attachment) {
                Result.success(raw.attachment)
            } else {
                unparseable(option, "an attached file")
            }
    }
}

//region What Discord takes where an option declares no bounds of its own
private val DISCORD_LENGTHS: IntRange = 1..OptionData.MAX_STRING_OPTION_LENGTH
private val DISCORD_NUMBERS: ClosedRange<Double> = OptionData.MIN_NEGATIVE_NUMBER..OptionData.MAX_POSITIVE_NUMBER
private val DISCORD_WHOLE_NUMBERS: LongRange =
    OptionData.MIN_NEGATIVE_NUMBER.toLong()..OptionData.MAX_POSITIVE_NUMBER.toLong()
//endregion

//region Typed numbers
private val ANY_LONG: TextCodec<Long> = TextCodecs.long(Long.MIN_VALUE..Long.MAX_VALUE)

// A whole number with no leading zero, and an optional sign.
//language=RegExp
private val CANONICAL = Regex("[+-]?[1-9][0-9]*")

// Digits with an optional sign and an optional decimal part after ".", or a decimal part alone.
//language=RegExp
private val DECIMAL = Regex("[+-]?(?:(?:0|[1-9][0-9]*)(?:\\.[0-9]+)?|\\.[0-9]+)")
//endregion

//region Failures
private const val A_TEXT = "a text"

private fun unparseable(option: OptionKey<*>, expected: String): Result<Nothing> =
    Result.failure(ArgumentError.Unparseable(option, expected))

private fun outOfRange(option: OptionKey<*>, minimum: Number, maximum: Number): Result<Nothing> =
    Result.failure(ArgumentError.OutOfRange(option, minimum, maximum))

private fun <N> noNumber(option: OptionKey<*>, expected: String, range: ClosedRange<N>?): Result<Nothing>
    where N : Number, N : Comparable<N> {
    val phrase = if (range == null) expected else "$expected from ${range.start} to ${range.endInclusive}"
    return Result.failure(ArgumentError.Unparseable(option, phrase, range?.start, range?.endInclusive))
}

private fun <T : Any> TextCodec<T>.readTyped(raw: RawValue, option: OptionKey<*>): Result<T> =
    (raw as? RawValue.Text)?.let { parse(it.text).getOrNull() }?.let { Result.success(it) }
        ?: unparseable(option, expects)
//endregion
```

detekt's limits shape the code: at most 2 `return`s, 120 characters a line outside comments and no magic number. No
`mapCatching` or `recoverCatching` is used.

### 6.9 `RawValue.kt`

```kotlin
package com.spartanlabs.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.id.UserId
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.entities.Message
import net.dv8tion.jda.api.entities.channel.ChannelType
//endregion

internal sealed interface RawValue {

    data class Text(val text: String) : RawValue

    data class WholeNumber(val value: Long) : RawValue

    data class Decimal(val value: Double) : RawValue

    data class YesNo(val value: Boolean) : RawValue

    data class User(val id: UserId) : RawValue

    data class Role(val id: RoleId) : RawValue

    data class Channel(val id: ChannelId, val type: ChannelType?) : RawValue

    data class Attachment(val attachment: Message.Attachment) : RawValue
}
```

### 6.10 `OptionBinding.kt`

```kotlin
package com.spartanlabs.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.bottools.text.CodecSupport
//endregion

internal fun <T : Any> OptionKey<T>.bind(raw: RawValue?, invoker: UserId): Result<T> = when {
    raw == null -> spec.fallback.value(invoker).orFailure { ArgumentError.Missing(this) }
    spec.choices.isEmpty() -> spec.values.read(raw, this)
    else -> chosen(raw)?.value.orFailure { ArgumentError.NotAChoice(this, spec.choices.map { it.name }) }
}

private inline fun <T : Any> T?.orFailure(failure: () -> ArgumentError): Result<T> =
    if (this != null) Result.success(this) else Result.failure(failure())

private fun <T : Any> OptionKey<T>.chosen(raw: RawValue): Choice<T>? =
    (raw as? RawValue.Text)?.let { spec.spelled(it.text) }
        ?: spec.values.read(raw, this).getOrNull()?.let { value -> spec.choices.firstOrNull { it.value == value } }

private fun <T : Any> OptionSpec<T>.spelled(text: String): Choice<T>? {
    val word = CodecSupport.asciiLowercase(text.trim())
    return choices.firstOrNull { values.textOf(it) == text }
        ?: choices.firstOrNull { CodecSupport.asciiLowercase(it.name) == word }
        ?: choices.firstOrNull { choice -> values.textOf(choice)?.let { CodecSupport.asciiLowercase(it) } == word }
}
```

The lifecycle and failure events of these files: none ([§5.13](#513-logging)).

### 6.11 README, CHANGELOG and CONTRIBUTING

The README needs this update, because what `bottools-core` holds grows. `website/index.html` and
`docs/logging-events.md` need no change.

**`README.md`,** the paragraph "Today `bottools-core` holds …" (lines 20-32). Two sentences on the options follow "has
its keys." of its `BotConfig` sentence and stand before "A seam an application may implement …". Lines 29 to 32 become:

```markdown
settings work over `GuildSettingStore`: a `Setting` holds a key, a `TextCodec` and an optional default, and `read`, `write`,
`readFormatted` and `writeParsed` read and change a guild's value in the setting's type or as a person's text. `BotConfig` holds what a
bot is started with, read from environment variables and from a properties file; [Configuring a bot](#configuring-a-bot) has its keys.
`com.spartanlabs.bottools.command.option` holds the first part of the command model, which nothing takes yet: an option of a command is
declared once as a typed key, by `stringOption`, `textOption`, `integerOption`, `numberOption`, `booleanOption`, `userOption`,
`roleOption`, `channelOption`, `mentionableOption` or `attachmentOption`; its value is always there (`Option`) or may be absent
(`OptionalOption`), and what is wrong with a given argument is an `ArgumentError`. A
seam an application may implement carries the organization's `@SupportedExtension`, from `markers-core`, which `bottools-core` brings.
```

**`CHANGELOG.md`,** `[Unreleased]` → `### Added`. One new bullet follows line 117, the end of the last `bottools-core`
bullet, on the first events:

```markdown
- Command options in `bottools-core`, in `com.spartanlabs.bottools.command.option`, the first part of the command model,
  which nothing takes yet. An `Option` is a typed key whose value is always there, and an `OptionalOption` one whose
  value may be absent; `optional`, `default` and, for a person, `orInvoker` say which, and the last call decides. Ten
  named factories make them: `stringOption`, `textOption`, whose value a `TextParser` reads, `integerOption`, which
  gives a `Long`, or an `Int` for an `Int` range, `numberOption`, `booleanOption`, `userOption`, `roleOption`,
  `channelOption`, `mentionableOption` and `attachmentOption`. A person, a role and a channel are a `UserId`, a `RoleId`
  and a `ChannelId`, a mentionable is a `MentionableId`, and a file is JDA's `Message.Attachment`; `channelOption` takes
  JDA's `ChannelType`. Texts and numbers can be limited to `Choice`s, texts by length and numbers by range. `OptionKind`
  says what an option's values are. `ArgumentError` is the sealed set of what is wrong with a given argument: missing,
  unparseable, out of range, not a choice, too many, an unclosed quote and an unknown subcommand; none holds what was
  typed. A factory throws for no fault of a definition. All of it is Stable Core.
```

**`CONTRIBUTING.md`,** line 50, the module table's `bottools-core` row:

```markdown
| `bottools-core` | `io.github.spartanlaboratories:bottools-core` | `com.spartanlabs.bottools.*` | the experimental markers; the failure base and the `Result` helpers; the snowflake ids and the validated names; the text parsing vocabulary; the named logging events; the keyed stores, their failures, the erasure of a person's or a guild's data, and the in-memory store; the typed settings; the configuration of a bot and its reader; the typed keys of a command's options and the failures of an argument | JDA, kotlinx-coroutines, markers-core (`api`); jda-ktx, kotlin-logging, slf4j-api (`implementation`) |
```

### 6.12 The ABI dump and the version

`bottools-core/api/bottools-core.api` grows from 766 to 886 lines: **one block of 120 lines before
`config/BotConfig`,** as lines 7 to 126, and no line changes. It is 850 lines after s1 (84 added), 857 after s2 (7) and
886 after s3 (29).

| Class in `command/option/` | Lines of the new dump | Lines added in s1, s2, s3 |
|---|---|---|
| `ArgumentError` | 7-10 | 4, 0, 0 |
| `ArgumentError$Missing` | 11-14 | 4, 0, 0 |
| `ArgumentError$NotAChoice` | 15-19 | 5, 0, 0 |
| `ArgumentError$OutOfRange` | 20-25 | 6, 0, 0 |
| `ArgumentError$TooMany` | 26-29 | 4, 0, 0 |
| `ArgumentError$UnclosedQuote` | 30-32 | 3, 0, 0 |
| `ArgumentError$UnknownSubcommand` | 33-36 | 4, 0, 0 |
| `ArgumentError$Unparseable` | 37-43 | 7, 0, 0 |
| `Choice` | 44-52 | 9, 0, 0 |
| `MentionableId` | 53-55 | 0, 0, 3 |
| `MentionableId$Role` | 56-63 | 0, 0, 8 |
| `MentionableId$User` | 64-71 | 0, 0, 8 |
| `Option` | 72-77 | 6, 0, 0 |
| `OptionFactoriesKt` | 78-97 | 7 (its header, both text factories with their `$default`, its end), 7, 6 |
| `OptionKey` | 98-103 | 6, 0, 0 |
| `OptionKeyKt` | 104-107 | 0, 0, 4 |
| `OptionKind` | 108-122 | 15, 0, 0 |
| `OptionalOption` | 123-126 | 4, 0, 0 |

The block, as it stands after s3:

```text
public abstract class com/spartanlabs/bottools/command/option/ArgumentError : com/spartanlabs/bottools/failure/BotToolsException {
	public synthetic fun <init> (Ljava/lang/String;Lkotlin/jvm/internal/DefaultConstructorMarker;)V
}

public final class com/spartanlabs/bottools/command/option/ArgumentError$Missing : com/spartanlabs/bottools/command/option/ArgumentError {
	public final fun getOption ()Lcom/spartanlabs/bottools/command/option/OptionKey;
}

public final class com/spartanlabs/bottools/command/option/ArgumentError$NotAChoice : com/spartanlabs/bottools/command/option/ArgumentError {
	public final fun getChoices ()Ljava/util/List;
	public final fun getOption ()Lcom/spartanlabs/bottools/command/option/OptionKey;
}

public final class com/spartanlabs/bottools/command/option/ArgumentError$OutOfRange : com/spartanlabs/bottools/command/option/ArgumentError {
	public final fun getMaximum ()Ljava/lang/Number;
	public final fun getMinimum ()Ljava/lang/Number;
	public final fun getOption ()Lcom/spartanlabs/bottools/command/option/OptionKey;
}

public final class com/spartanlabs/bottools/command/option/ArgumentError$TooMany : com/spartanlabs/bottools/command/option/ArgumentError {
	public final fun getLimit ()I
}

public final class com/spartanlabs/bottools/command/option/ArgumentError$UnclosedQuote : com/spartanlabs/bottools/command/option/ArgumentError {
}

public final class com/spartanlabs/bottools/command/option/ArgumentError$UnknownSubcommand : com/spartanlabs/bottools/command/option/ArgumentError {
	public final fun getCandidates ()Ljava/util/List;
}

public final class com/spartanlabs/bottools/command/option/ArgumentError$Unparseable : com/spartanlabs/bottools/command/option/ArgumentError {
	public final fun getExpected ()Ljava/lang/String;
	public final fun getMaximum ()Ljava/lang/Number;
	public final fun getMinimum ()Ljava/lang/Number;
	public final fun getOption ()Lcom/spartanlabs/bottools/command/option/OptionKey;
}

public final class com/spartanlabs/bottools/command/option/Choice {
	public fun <init> (Ljava/lang/String;Ljava/lang/Object;)V
	public fun equals (Ljava/lang/Object;)Z
	public final fun getName ()Ljava/lang/String;
	public final fun getValue ()Ljava/lang/Object;
	public fun hashCode ()I
	public fun toString ()Ljava/lang/String;
}

public abstract interface class com/spartanlabs/bottools/command/option/MentionableId {
}

public final class com/spartanlabs/bottools/command/option/MentionableId$Role : com/spartanlabs/bottools/command/option/MentionableId {
	public synthetic fun <init> (JLkotlin/jvm/internal/DefaultConstructorMarker;)V
	public fun equals (Ljava/lang/Object;)Z
	public final fun getRole-MEhtyC0 ()J
	public fun hashCode ()I
	public fun toString ()Ljava/lang/String;
}

public final class com/spartanlabs/bottools/command/option/MentionableId$User : com/spartanlabs/bottools/command/option/MentionableId {
	public synthetic fun <init> (JLkotlin/jvm/internal/DefaultConstructorMarker;)V
	public fun equals (Ljava/lang/Object;)Z
	public final fun getUser-3dRE99s ()J
	public fun hashCode ()I
	public fun toString ()Ljava/lang/String;
}

public final class com/spartanlabs/bottools/command/option/Option : com/spartanlabs/bottools/command/option/OptionKey {
	public final fun default (Ljava/lang/Object;)Lcom/spartanlabs/bottools/command/option/Option;
	public final fun optional ()Lcom/spartanlabs/bottools/command/option/OptionalOption;
	public fun toString ()Ljava/lang/String;
}

public final class com/spartanlabs/bottools/command/option/OptionFactoriesKt {
	public static final fun attachmentOption (Ljava/lang/String;Ljava/lang/String;)Lcom/spartanlabs/bottools/command/option/Option;
	public static final fun booleanOption (Ljava/lang/String;Ljava/lang/String;)Lcom/spartanlabs/bottools/command/option/Option;
	public static final fun channelOption (Ljava/lang/String;Ljava/lang/String;Ljava/util/Set;)Lcom/spartanlabs/bottools/command/option/Option;
	public static synthetic fun channelOption$default (Ljava/lang/String;Ljava/lang/String;Ljava/util/Set;ILjava/lang/Object;)Lcom/spartanlabs/bottools/command/option/Option;
	public static final fun integerOption (Ljava/lang/String;Ljava/lang/String;Lkotlin/ranges/IntRange;Ljava/util/List;)Lcom/spartanlabs/bottools/command/option/Option;
	public static final fun integerOption (Ljava/lang/String;Ljava/lang/String;Lkotlin/ranges/LongRange;Ljava/util/List;)Lcom/spartanlabs/bottools/command/option/Option;
	public static synthetic fun integerOption$default (Ljava/lang/String;Ljava/lang/String;Lkotlin/ranges/IntRange;Ljava/util/List;ILjava/lang/Object;)Lcom/spartanlabs/bottools/command/option/Option;
	public static synthetic fun integerOption$default (Ljava/lang/String;Ljava/lang/String;Lkotlin/ranges/LongRange;Ljava/util/List;ILjava/lang/Object;)Lcom/spartanlabs/bottools/command/option/Option;
	public static final fun mentionableOption (Ljava/lang/String;Ljava/lang/String;)Lcom/spartanlabs/bottools/command/option/Option;
	public static final fun numberOption (Ljava/lang/String;Ljava/lang/String;Lkotlin/ranges/ClosedRange;Ljava/util/List;)Lcom/spartanlabs/bottools/command/option/Option;
	public static synthetic fun numberOption$default (Ljava/lang/String;Ljava/lang/String;Lkotlin/ranges/ClosedRange;Ljava/util/List;ILjava/lang/Object;)Lcom/spartanlabs/bottools/command/option/Option;
	public static final fun roleOption (Ljava/lang/String;Ljava/lang/String;)Lcom/spartanlabs/bottools/command/option/Option;
	public static final fun stringOption (Ljava/lang/String;Ljava/lang/String;Ljava/util/List;Lkotlin/ranges/IntRange;Z)Lcom/spartanlabs/bottools/command/option/Option;
	public static synthetic fun stringOption$default (Ljava/lang/String;Ljava/lang/String;Ljava/util/List;Lkotlin/ranges/IntRange;ZILjava/lang/Object;)Lcom/spartanlabs/bottools/command/option/Option;
	public static final fun textOption (Ljava/lang/String;Ljava/lang/String;Lcom/spartanlabs/bottools/text/TextParser;Ljava/util/List;Z)Lcom/spartanlabs/bottools/command/option/Option;
	public static synthetic fun textOption$default (Ljava/lang/String;Ljava/lang/String;Lcom/spartanlabs/bottools/text/TextParser;Ljava/util/List;ZILjava/lang/Object;)Lcom/spartanlabs/bottools/command/option/Option;
	public static final fun userOption (Ljava/lang/String;Ljava/lang/String;)Lcom/spartanlabs/bottools/command/option/Option;
}

public abstract class com/spartanlabs/bottools/command/option/OptionKey {
	public final fun getDescription ()Ljava/lang/String;
	public final fun getKind ()Lcom/spartanlabs/bottools/command/option/OptionKind;
	public final fun getName ()Ljava/lang/String;
}

public final class com/spartanlabs/bottools/command/option/OptionKeyKt {
	public static final fun orInvoker (Lcom/spartanlabs/bottools/command/option/Option;)Lcom/spartanlabs/bottools/command/option/Option;
}

public final class com/spartanlabs/bottools/command/option/OptionKind : java/lang/Enum {
	public static final field ATTACHMENT Lcom/spartanlabs/bottools/command/option/OptionKind;
	public static final field CHANNEL Lcom/spartanlabs/bottools/command/option/OptionKind;
	public static final field MENTIONABLE Lcom/spartanlabs/bottools/command/option/OptionKind;
	public static final field NUMBER Lcom/spartanlabs/bottools/command/option/OptionKind;
	public static final field ROLE Lcom/spartanlabs/bottools/command/option/OptionKind;
	public static final field TEXT Lcom/spartanlabs/bottools/command/option/OptionKind;
	public static final field USER Lcom/spartanlabs/bottools/command/option/OptionKind;
	public static final field WHOLE_NUMBER Lcom/spartanlabs/bottools/command/option/OptionKind;
	public static final field YES_NO Lcom/spartanlabs/bottools/command/option/OptionKind;
	public static fun getEntries ()Lkotlin/enums/EnumEntries;
	public static fun valueOf (Ljava/lang/String;)Lcom/spartanlabs/bottools/command/option/OptionKind;
	public static fun values ()[Lcom/spartanlabs/bottools/command/option/OptionKind;
}

public final class com/spartanlabs/bottools/command/option/OptionalOption : com/spartanlabs/bottools/command/option/OptionKey {
	public fun toString ()Ljava/lang/String;
}

```

Only `ChannelType` and `Message.Attachment` are JDA types of the surface, and both are type arguments, so no line names
them. `OptionKey` has no `<init>` line, and no internal type appears.

The version stays `1.0.0-SNAPSHOT`.

---

## 7. Documentation impact

**Level 1.** KDoc on every public and internal top-level type, function and property; `//region` import groups; the line
comments and `//language=RegExp` hints of the listings. KDoc says what a declaration guarantees in this release and never
how, and it never names an issue, a unit, a later part or something that does not exist. The private declarations need
none. `reportUndocumented` fails the build on an undocumented public declaration, `equals`, `hashCode` and `toString`
included. Every KDoc carries `@param` for each parameter and `@return` for each result; nothing declared here throws, so
none carries `@throws`.

| Declaration | What its KDoc states |
|---|---|
| `OptionKind` | what the values of an option are; each constant is one of Discord's types of option. A caller branches on them with an `else`, because a later release can add a constant |
| `OptionKind`'s constants | what the values are; `TEXT` is a text **or a value read from one by a parser**; `NUMBER` can have decimals |
| `discordType` (internal) | Discord's type of an option of this kind |
| `OptionKey` | one option of a command; `Option`'s value is always there and `OptionalOption`'s may be absent; immutable; **declare it once and share it,** as a `val`; equality is identity, so two options declared alike are two keys; `@param T` |
| `OptionKey.name`, `description`, `kind` | the declared name; the declared description; what the values are |
| `OptionKey.spec` (internal) and its overrides | what the option was declared with |
| `isRequired` (internal) | whether the person has to give a value |
| `Option` | the value is always there: what was given, else the default or the invoker; with neither, the person has to give it |
| `OptionalOption` | the value may be absent; a default or the invoker never stands in |
| `Option.optional` | a new key whose value may be absent, with no default and no invoker; this one is unchanged; the last such call decides; `@return` |
| `Option.default` | a new key with a value that holds when none is given; this one is unchanged; the last such call decides. `@param value` an immutable value that the option itself would take; nothing is checked in the call, and every invocation gets the same instance; `@return` |
| `orInvoker` | a new key whose value is the invoking person when none is given; this one is unchanged; the last such call decides; `@receiver`, `@return` |
| `toString` of the two | `Option(<name>)`, `OptionalOption(<name>)`; the default is left out |
| `Choice` | the name a person sees and may type, in any ASCII case, and the value the command gets; equality by both; the value is immutable; `@param T`, `@property name`, `@property value`; the sample below |
| `equals`, `hashCode`, `toString` of `Choice` | by name and value; agrees with `equals`; `Choice(name=<name>, value=<value>)` |
| `MentionableId`, `User`, `Role` and their members | written as `KvOwner` is: who a mention names, a person or a role; each class's property, equality, hash and text |
| `ArgumentError` | what is wrong with an argument a person gave; stackless, new for each failure, no cause; **nothing typed is in it;** the message is English and meant for a log, and a text for a person is made from the properties; `@param message` |
| `Missing` | nothing was given for an option that has nothing to stand in; `@property option` |
| `Unparseable` | what was given is no value of the option; `@property option`; `@property expected` an English phrase, the declared range of a number included; `@property minimum` and `maximum` the lowest and the highest number of that range, `Long` or `Double` as in `OutOfRange`, or `null` where the option declares none or takes no numbers |
| `OutOfRange` | a value outside the bounds; `@property minimum` and `maximum`: the fewest and most characters of a text as `Int`, the lowest and highest whole number as `Long`, also where the option yields `Int`, or number as `Double` |
| `NotAChoice` | none of the choices; `@property option`; `@property choices` their names in declared order, a list that cannot be changed |
| `TooMany` | more was given than the command takes; `@property limit` |
| `UnclosedQuote` | a quote was opened and never closed |
| `UnknownSubcommand` | what was given names no subcommand; `@property candidates` the names it could have been, possibly none, a list that cannot be changed |
| `stringOption` | a text; a person types any text, taken as it is; `@param choices` the texts it is limited to, each a name and the text; `@param length` in code points, `null` for 1 to the most Discord takes; `@param greedy` the option takes the rest of a typed command, spaces included, and belongs last; nothing is checked in the call |
| `textOption` | a value read from a text by `parser`; a person types what the parser reads, or a choice's name; `@param T`; `@param parser`, which keeps `TextParser`'s contract, and whose own phrase a failure carries; `@param choices`; `@param greedy` as above; nothing is checked in the call |
| `integerOption` (`LongRange?`) | a whole number as `Long`; a person types digits with an optional sign, no leading zero; `@param range`, `null` for every number Discord takes; `@param choices`; nothing is checked in the call |
| `integerOption` (`IntRange`) | the same, as `Int`, because the range is of `Int`; `@param range` |
| `numberOption` | a number; digits with an optional sign and decimals after `.`, no exponent; `@param range`, `null` for what Discord takes; only a finite number is read; `@param choices` |
| `booleanOption` | yes or no, in the spellings of `TextCodecs.boolean` |
| `userOption`, `roleOption` | a person, a role, as an id; a person types an id or a mention |
| `channelOption` | a channel as an id; an id or a mention; `@param kinds` the kinds of channel, which can be those of a server; an empty set takes every kind; a channel whose kind is not known is accepted |
| `mentionableOption` | a person or a role; a person types a mention, because a bare id does not say which |
| `attachmentOption` | a file; nothing can be typed for it: it is a file sent with the command |
| `OptionSpec` and its properties, `holdsDefault` (internal) | what an option was declared with; whether the default, where there is one, is a value a person could give, a parser's value not tested |
| `Fallback`, `value`, `None`, `Invoker`, `Default` (internal) | what stands in when nothing is given, for which invoker |
| `RawValue` and its classes (internal) | one value as it was given, before it is read as an option's; **it is the one type here that holds what a person typed, its `toString` included, so it goes into no message, no failure and no log** |
| `OptionValues`, `kind`, `isGreedy`, `read`, `holds`, `textOf`, each member type and its properties (internal) | which values an option takes, their bounds and how a raw value is read; `read`'s two failures; `textOf` as in [§5.6](#56-refinements) |
| `bind` (internal) | the option's value for what was given: `@receiver`, `@param raw` or `null`, `@param invoker`, `@return` the value or an `ArgumentError` |
| `chosen`, `spelled` (private) | the order of [§5.8](#58-binding-one-value), in one line each |

The sample in `Choice`'s KDoc:

```kotlin
enum class Units { Metric, Imperial }

val units = textOption(
    "units",
    "The units",
    TextCodecs.enumeration(Units.entries),
    choices = Units.entries.map { Choice(it.name, it) },
)
```

**Level 2.** The API reference gains the page of the package. `failOnWarning` applies, so every link in a KDoc resolves.

**Level 3.** `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` ([§6.11](#611-readme-changelog-and-contributing)); this
plan; and the dated notes that both designs carry about `ChannelType`, at the phase design's
[§5.1](../architecture.md#51-packages) and the parent design's
[§9](../../architecture.md#9-cross-cutting-principles), each with a link to [§5.2](#52-where-jda-is-visible).

**Level 4.** The boards are generated; none is edited by hand.

---

## 8. The tests

- Tests are under `com.spartanlabs.testing.<set>.bottools.command.option`.
- Shared support is under `com.spartanlabs.testing.support.bottools.command.option`.
- JUnit 5 through `kotlin.test`. **No test uses a mock:** everything here is pure, and a parser or a file that a test
  needs is made by hand.
- Each class has a KDoc of the repository's form, "Component tests - …"; inside it, line comments only.
- Imports follow the repository's region layout.
- The `test` compilation sees the `internal` declarations of `main`, so the tests use `bind`, `RawValue` and `spec`.
- An empty range in a test is written `IntRange(3, 1)`, as `TextCodecsListTest` writes one: detekt's `InvalidRange`
  refuses the literal `3..1`.
- A class made in an earlier stage gains later what needs a later factory ([§5.12](#512-stages)): a whole case, marked
  with its stage in the case's cell, or the rows of a case that uses such a factory.

In the tables, `typed("x")` is `bind(RawValue.Text("x"), UserId(42))`, `sent(…)` the same with another `RawValue`, and
`notGiven()` is `bind(null, UserId(42))`. A factory written as `stringOption` alone is called with the name `a` and the
description `d`.

### 8.1 Shared support

**`support/bottools/command/option/BoundOptions.kt`** (s1; `PICTURE` in s3):

```kotlin
package com.spartanlabs.testing.support.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.option.ArgumentError
import com.spartanlabs.bottools.command.option.OptionKey
import com.spartanlabs.bottools.command.option.RawValue
import com.spartanlabs.bottools.command.option.bind
import com.spartanlabs.bottools.id.UserId
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.entities.Message
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertIs
//endregion

/** The person every value is bound for. */
internal val INVOKER: UserId = UserId(42)

/** A file as JDA holds it, with no connection behind it. */
internal val PICTURE: Message.Attachment = Message.Attachment(
    1L, "https://cdn.example/a.png", "https://media.example/a.png", "a.png", "image/png", null, 10, 0, 0, 0, false,
    null, 0.0, null, null,
)

/** The option's value for a typed text. */
internal fun <T : Any> OptionKey<T>.typed(text: String): Result<T> = bind(RawValue.Text(text), INVOKER)

/** The option's value for what Discord sent. */
internal fun <T : Any> OptionKey<T>.sent(raw: RawValue): Result<T> = bind(raw, INVOKER)

/** The option's value when nothing was given. */
internal fun <T : Any> OptionKey<T>.notGiven(): Result<T> = bind(null, INVOKER)

/** The failure the result holds, which has to be an [E]. */
internal inline fun <reified E : ArgumentError> Result<*>.failedWith(): E = assertIs<E>(exceptionOrNull())
```

### 8.2 Gating set

**`gating/bottools/command/option/OptionsGatingTest.kt`** (3 cases, s4). KDoc: "Gating tests - the smoke cases of the
command options: each factory reads what Discord sends and what a person types for it, and a required option with nothing
given fails. The component tests hold the rest of their behaviour."

| Case | Does | Asserts |
|---|---|---|
| `every factory reads what Discord sends` | `stringOption` sent `Text("x")`; `textOption` over `TextCodecs.duration(1.minutes..24.hours)` sent `Text("1h 30m")`; `integerOption` sent `WholeNumber(5)`, without a range and with `1..10`; `numberOption` sent `Decimal(0.5)`; `booleanOption` sent `YesNo(true)`; `userOption` sent `User(UserId(7))`; `roleOption` sent `Role(RoleId(7))`; `channelOption` sent `Channel(ChannelId(7), ChannelType.TEXT)`; `mentionableOption` sent `Role(RoleId(7))`; `attachmentOption` sent `Attachment(PICTURE)` | successes of `x`, 90 minutes, `5L`, `5`, `0.5`, `true`, `UserId(7)`, `RoleId(7)`, `ChannelId(7)`, `MentionableId.Role(RoleId(7))` and `PICTURE` |
| `every factory with a typed form reads a typed value` | types `x`, `1h 30m`, `5` (both whole-number options), `0.5`, `yes`, `<@7>`, `<@&7>`, `<#7>`, `<@&7>` into the same options but the attachment's | successes of `x`, 90 minutes, `5L`, `5`, `0.5`, `true`, `UserId(7)`, `RoleId(7)`, `ChannelId(7)`, `MentionableId.Role(RoleId(7))` |
| `a required option with nothing given fails` | `integerOption("count", "How many").notGiven()` | `Missing` with the message `The option count is missing` |

### 8.3 Component set

Six classes in `component/bottools/command/option/`, 35 cases.

#### `OptionKeyTest` (10 cases, s1; rows join in s2 and s3)

KDoc: "Component tests - [OptionKey]: what a factory declares, what the presence calls return, identity, its text, the
copies of what it was given, and what later parts read of it."

| Case | Does | Asserts |
|---|---|---|
| `each factory keeps the name and the description and says its kind` | makes one option from each of the eleven factories | name `a`, description `d`; the kinds `TEXT`, `TEXT`, `WHOLE_NUMBER`, `WHOLE_NUMBER`, `NUMBER`, `YES_NO`, `USER`, `ROLE`, `CHANNEL`, `MENTIONABLE`, `ATTACHMENT` |
| `optional returns a new key and leaves the option as it was` | `val note = stringOption("note", "A note")`; `note.optional()` | another instance with the name, description and kind of `note`; `note` is still required |
| `default returns a new key, and the last presence call decides` | on `stringOption`: `default("m")`, `default("m").default("n")`, `default("m").optional()` | `notGiven()` is `m`, `n`, `Missing`; `notGiven()` on the first option stays `Missing` |
| `orInvoker and default take one another's place` (s3) | on `userOption`: `default(UserId(7)).orInvoker()`, `orInvoker().default(UserId(7))`, `orInvoker().optional()` | `notGiven()` is `UserId(42)`, `UserId(7)`, `Missing` |
| `two options declared alike are two keys` | makes `stringOption` twice and puts both in a set | they are not equal; the set has two |
| `a key prints what it is and its name, and never its default` | prints `stringOption("note", "A note").default("sentinel")` and its `optional()` | `Option(note)`, `OptionalOption(note)` |
| `the choices and kinds of channel given to a factory are copied` | gives `stringOption` a mutable list of the choice `Choice("Small", "s")` and `channelOption` a mutable set of `TEXT` and `VOICE`, then clears both | `spec.choices` has the choice; the channel values still have both kinds |
| `a key is required only when nothing stands in for a value` | a plain `stringOption`, its `default("m")` and `optional()`; in s3 `userOption.orInvoker()` | `isRequired` is `true`, `false`, `false`; `false` |
| `only a text option that was declared greedy is greedy` | `stringOption` and `textOption` with `greedy = true` and without; one option of each other factory | `spec.values.isGreedy` is `true` for the two greedy ones alone |
| `a default is held when it is a choice, or else inside the bounds` | `spec.holdsDefault` of: `integerOption` over `1..10` with 5 and 11; `numberOption` over `0.5..2.0` and without a range with `Double.NaN`; `stringOption` with `""`; with `length = 0..3` and `""`; with the choice `Choice("Small", "s")` and `s`, and `x`; `userOption.orInvoker()`; a plain `stringOption`; `textOption` over `TextCodecs.boolean` with `true` | `true`, `false`; `false`, `false`; `false`; `true`; `true`, `false`; `true`; `true`; `true` |

#### `OptionBindingTest` (10 cases, s1; rows join in s2 and s3)

KDoc: "Component tests - the binding of one value: what stands in for nothing, a value of another kind, what a parser is
given and what its failure becomes, faulty definitions, and keys whose value type the caller does not know."

| Case | Does | Asserts |
|---|---|---|
| `a required option with nothing given is Missing and names the key` | `notGiven()` on a `stringOption` and on its `optional()` | each is `Missing` whose `option` is the key itself |
| `a default stands in for nothing given, and gives way to a given value` | `stringOption.default("m")`: `notGiven()`, `typed("n")` | `m`, `n` |
| `the invoker stands in for nobody named` (s3) | `userOption.orInvoker()`: `bind(null, UserId(1))`, `bind(null, UserId(2))`, `typed("7")` | `UserId(1)`, `UserId(2)`, `UserId(7)` |
| `a sent value of another kind is Unparseable with the kind's phrase` | each factory's option is sent a value of another kind: the two text options `YesNo(true)` and `WholeNumber(1)`; `integerOption` and `numberOption` `YesNo(true)`; `booleanOption` `WholeNumber(1)`; `userOption` `Role(RoleId(7))`; `roleOption` `User(UserId(7))`; `channelOption` `User(UserId(7))`; `mentionableOption` `Channel(ChannelId(7), null)`; `attachmentOption` `Text("a.png")` | `Unparseable` with `a text`, `a text`, `a whole number`, `a number`, `true or false`, `a user id or mention`, `a role id or mention`, `a channel id or mention`, `a user or role mention`, `an attached file` |
| `an option with choices refuses a sent value of another kind as NotAChoice` | `stringOption` with `Choice("Small", "s")`, sent `YesNo(true)` | `NotAChoice` with `[Small]` |
| `a parser gets the text as it was given` | a lambda parser that keeps what it is given; types ` a b ` | it got ` a b ` |
| `a parser's failure gives its phrase, or a valid value, and is never the cause` | parsers that fail with `ValueFormatException("a colour")` and with `IllegalStateException("no")`; types `x` | `expected` is `a colour` and `a valid value`; each `cause` is `null` |
| `a parser that throws passes its throw through` | a parser whose `parse` is `error("boom")`; types `x` | `assertFailsWith<IllegalStateException>` with the message `boom` |
| `a faulty definition is read and never throws` | `stringOption` with `length = 3..1`, a blank name, two choices `Choice("a", "1")` and `Choice("a", "2")`, and 26 choices `Choice("n<i>", "v<i>")`; `integerOption` over `5..1`; `numberOption` over `0.0..Double.NaN`; types `x`, `x`, `a`, `v25`, `3`, `1` | `OutOfRange(3, 1)`; `x`; `1`; `v25`; `OutOfRange(5L, 1L)`; `OutOfRange` |
| `keys of an unknown value type are bound from a list and read back typed` (s3) | a `List<OptionKey<*>>` of a whole number over `1..10`, an optional text and a person; binds each to a sent value in one loop into a `Map<OptionKey<*>, Any>` | `assertIs<Int>`, `assertIs<String>` and `assertIs<UserId>` of the three entries hold 5, `n` and `UserId(7)` |

#### `ArgumentErrorTest` (5 cases, s1)

KDoc: "Component tests - [ArgumentError]: what each kind holds, that it is stackless, new and without a cause, and that
its lists cannot be changed."

| Case | Does | Asserts |
|---|---|---|
| `each kind gives what it was made with` | binds for `Missing`, `Unparseable` (a `textOption` whose parser fails with `ValueFormatException("a colour")`), `OutOfRange` (a text with `length = 2..3` given `a`) and `NotAChoice` (the choice `Small`); makes `TooMany(3)`, `UnclosedQuote()` and `UnknownSubcommand(listOf("add"))` | the option is the key; `expected` is `a colour`, with `minimum` and `maximum` `null`; the `OutOfRange` has `minimum` 2 and `maximum` 3, both `Int`; `choices` `[Small]`; `limit` 3; `candidates` `[add]` |
| `every kind is stackless and has no cause` | one of each of the seven kinds | each `stackTrace` is empty and each `cause` `null` |
| `every failed binding is a new instance` | binds the same wrong value twice | `assertNotSame` of the two failures |
| `the lists of names cannot be changed` | adds to `choices` and to `candidates` as a `MutableList`, of one name and of two | `UnsupportedOperationException` each time |
| `the lists of names are copies of what was given` | makes `NotAChoice` and `UnknownSubcommand` from mutable lists, then clears them | the failures keep their names |

#### `ChoiceTest` (3 cases, s1)

KDoc: "Component tests - [Choice]: its equality, its hash and its text."

| Case | Does | Asserts |
|---|---|---|
| `choices of one name and value are equal and hash alike` | two `Choice("an hour", 1.hours)` | equal, with one hash |
| `choices that differ in name or value are not equal` | compares with `Choice("An hour", 1.hours)`, `Choice("an hour", 2.hours)` and the text `an hour` | none is equal |
| `a choice prints its name and value` | prints `Choice("an hour", 1.hours)` | `Choice(name=an hour, value=1h)` |

#### `MentionableIdTest` (3 cases, s3)

KDoc: "Component tests - [MentionableId]: equality, hash and text of a person and of a role."

| Case | Does | Asserts |
|---|---|---|
| `two persons or two roles of one id are equal and hash alike` | two `User(UserId(7))`, two `Role(RoleId(7))` | each pair is equal, with one hash |
| `a person and a role of one number are not equal, nor are two ids` | compares `User(UserId(7))` with `Role(RoleId(7))` and `User(UserId(8))` | none is equal |
| `each prints the id it holds` | prints both of 7 | `User(user=7)`, `Role(role=7)` |

#### `OptionsSurfaceTest` (4 cases, s4)

KDoc: "Component tests - the public surface of the option functions: exactly the eleven factories by name and parameter
types, their methods for default arguments, `orInvoker` alone beside the keys, and the nine kinds in order." It reads by
reflection, as `TextCodecsSurfaceTest` does, the classes `…command.option.OptionFactoriesKt` and `OptionKeyKt`.

| Case | Does | Asserts |
|---|---|---|
| `the public methods are exactly the eleven factories` | lists the public methods of `OptionFactoriesKt` whose name does not end in `$default`, with the simple names of their erased parameter types | exactly `stringOption(String, String, List, IntRange, boolean)`, `textOption(String, String, TextParser, List, boolean)`, `integerOption(String, String, LongRange, List)`, `integerOption(String, String, IntRange, List)`, `numberOption(String, String, ClosedRange, List)`, `booleanOption(String, String)`, `userOption(String, String)`, `roleOption(String, String)`, `channelOption(String, String, Set)`, `mentionableOption(String, String)`, `attachmentOption(String, String)` |
| `six factories have a method for default arguments` | lists the names ending in `$default`, sorted | `channelOption`, `integerOption`, `integerOption`, `numberOption`, `stringOption`, `textOption`, each with `$default` |
| `orInvoker is the one function beside the keys` | lists the public methods of `OptionKeyKt` | `orInvoker(Option)` alone |
| `the kinds are the nine constants in their order` | `OptionKind.entries` | `TEXT`, `WHOLE_NUMBER`, `NUMBER`, `YES_NO`, `USER`, `ROLE`, `CHANNEL`, `MENTIONABLE`, `ATTACHMENT` |

That nobody outside the library can make a key or a failure is not a reflection test: an `internal` constructor is public
in the bytecode. The dump, which lists none, is what pins it.

### 8.4 Deterministic set

Four classes in `deterministic/bottools/command/option/`, 42 cases.

#### `OptionNumbersDeterministicTest` (12 cases, s2)

KDoc: "Deterministic tests - typed and sent numbers: which are read, which are outside their bounds and which are no
number." Below, `count` is `integerOption("count", "How many", 1..10)`, `free` is `integerOption` without a range,
`ratio` is `numberOption("ratio", "The ratio", 0.5..2.0)`, `any` is `numberOption` without a range, and `nines` is 400
digits `9`.

| Case | Does | Asserts |
|---|---|---|
| `a typed whole number inside the range is read` | types `1`, `10`, `+7`, ` 7 ` into `count` | 1, 10, 7, 7 |
| `a typed whole number outside the range is OutOfRange` | types `0`, `11`, `-3`, `+0`, `9223372036854775807`, `9223372036854775808`, `+9223372036854775808`, `-9223372036854775809`, `-99999999999999999999` | each `OutOfRange` with `1L` and `10L` |
| `a text that is no whole number is Unparseable` | types `007`, `1.0`, `abc`, an empty text, `-0`, `+-5`, `--5`, `+`, `\u0663`, `1 0` | each `Unparseable("a whole number from 1 to 10")`, with `minimum` `1L` and `maximum` `10L` |
| `a whole number with no range takes Discord's bounds` | types into `free`: `9007199254740991`, `-9007199254740991`, `9007199254740992`, `x` | the two numbers; `OutOfRange(-9007199254740991L, 9007199254740991L)`; `Unparseable("a whole number")`, with `minimum` and `maximum` `null` |
| `a sent whole number is held to the range` | sends 5, 50, 4294967297 to `count` | 5; `OutOfRange(1L, 10L)` twice |
| `the range's type decides the value's type` | sends 5 to `count`, to `integerOption` over `1L..10L` and to `free` | `Result.success(5)`, `Result.success(5L)`, `Result.success(5L)` |
| `a typed number inside the range is read` | types `0.5`, `2`, `+1.25`, `.75`, ` 1.5 ` into `ratio` | 0.5, 2.0, 1.25, 0.75, 1.5 |
| `a number outside the range is OutOfRange` | types `-.5`, `2.1`, `-0`, `nines`; sends `Decimal(Double.NaN)` | each `OutOfRange(0.5, 2.0)` |
| `a text that is no number is Unparseable` | types `1.`, `1e0`, `1,5`, `NaN`, `Infinity`, `0x1`, `00.5`, `1f`, `1d`, an empty text | each `Unparseable("a number from 0.5 to 2.0")`, with `minimum` 0.5 and `maximum` 2.0 |
| `a number with no range takes Discord's bounds` | types `nines` and `x` into `any` | `OutOfRange(-9.007199254740991E15, 9.007199254740991E15)`; `Unparseable("a number")`, with `minimum` and `maximum` `null` |
| `a range with an infinite end refuses a number that is not finite` | over `0.0..Double.POSITIVE_INFINITY`: types `nines`, sends `Decimal(Double.POSITIVE_INFINITY)` | each `OutOfRange(0.0, Double.POSITIVE_INFINITY)` |
| `minus zero is read as minus zero` | types `-0` into `numberOption` over `0.0..1.0` | `Result.success(-0.0)` |

#### `OptionTextsDeterministicTest` (11 cases, s1; two in s2)

KDoc: "Deterministic tests - texts, their lengths and the matching of choices." Below, `size` is `stringOption` with
`Choice("Small size", "s")` and `Choice("Large size", "L")`, and `hours` is `textOption` over
`TextCodecs.duration(1.minutes..24.hours)` with `Choice("an hour", 1.hours)` and `Choice("a day", 24.hours)`.

| Case | Does | Asserts |
|---|---|---|
| `a text is taken as it is` | types ` a ` into `stringOption` | ` a ` |
| `a text with no declared length has 1 to 6000 code points` | types 6000 `x`, one emoji, an empty text, 6001 `x`; types one emoji into `length = 2..3` | the first two are read; `OutOfRange(1, 6000)` twice; `OutOfRange(2, 3)` |
| `a declared length is the only bound` | over `length = 0..3`: types an empty text, `abc`, `abcd` | read, read, `OutOfRange(0, 3)` |
| `a choice of a text is found by its text or its name` | types `s`, `L`, `S`, `l`, `small size`, ` LARGE SIZE ` into `size` | `s`, `L`, `s`, `L`, `s`, `L` |
| `a text that is no choice is NotAChoice` | types `medium` and an empty text into `size` | each `NotAChoice` with `[Small size, Large size]` |
| `the exact text wins over another choice's name` | over `Choice("b", "a")` and `Choice("a", "b")`: types `a`, `b`, `A`, `B` | `a`, `b`, `b`, `a` |
| `a parsed choice is found by its name or by the value its text reads as` | types `an hour`, `AN HOUR`, `1h`, `60m`, `2h`, `x` into `hours` | 1 hour four times; `NotAChoice` with `[an hour, a day]` twice |
| `of two names equal in ASCII case the first wins` | over `Choice("Red", "r")` and `Choice("RED", "x")`: types `red`, `RED`, `x`; over the same names in a `textOption` of `TextCodecs.text(3)` types `red`, `RED` | `r`, `r`, `x`; `r`, `x` |
| `a text's choice is matched whatever the length says` | over `length = 1..2` with `Choice("Long", "abcdef")`: types `abcdef` | `abcdef` |
| `a choice of a number is found by its name or its value` (s2) | over `Choice("One day", 1L)` and `Choice("A week", 7L)`: types `1`, `+7`, `a week`, `2`, `x`, `99999999999999999999`; sends 7 and 2. Over `Choice("Half", 0.5)` of `numberOption`: types `0.50`, sends `Decimal(0.5)` | 1, 7, 7, `NotAChoice` three times; 7, `NotAChoice`; 0.5, 0.5 |
| `a number choice outside the range is found by its name alone` (s2) | `integerOption` over `1..5` with `Choice("Ten", 10)`: types `10`, sends 10, types `Ten` and `ten` | `NotAChoice` twice; 10 twice |

#### `OptionIdsDeterministicTest` (9 cases; one in s2, eight in s3)

KDoc: "Deterministic tests - yes or no, ids and mentions, mentionables, kinds of channel and files."

| Case | Does | Asserts |
|---|---|---|
| `yes or no is sent or typed` (s2) | sends `YesNo(true)`, `YesNo(false)`; types `yes`, `NO`, ` on `, `0`, `maybe` | `true`, `false`; `true`, `false`, `true`, `false`; `Unparseable("true or false")` |
| `a person is an id or a mention of a person` | types `7`, `<@7>`, `<@!7>`, ` <@7> `, `0`, `<@&7>`, `x`; sends `User(UserId(7))` | `UserId(7)` four times; `Unparseable("a user id or mention")` three times; `UserId(7)` |
| `a role is an id or a mention of a role` | types `7`, `<@&7>`, `<@7>`; sends `User(UserId(7))` | `RoleId(7)` twice; `Unparseable("a role id or mention")` twice |
| `a channel is an id or a mention of a channel` | types `7`, `<#7>`, `<@7>` | `ChannelId(7)` twice; `Unparseable("a channel id or mention")` |
| `a mentionable is read from a mention` | types `<@7>`, `<@!7>`, `<@&7>`, ` <@&7> ` | the person twice, the role twice |
| `a text that mentions neither is refused` | types `7`, `<@&0>`, `<#7>`, `@everyone` | each `Unparseable("a user or role mention")` |
| `a sent person or role is a mentionable` | sends `User(UserId(7))`, `Role(RoleId(7))` | `MentionableId.User(UserId(7))`, `MentionableId.Role(RoleId(7))` |
| `a sent channel of another kind is refused` | over `setOf(TEXT, GUILD_NEWS_THREAD)`: sends id 7 as `TEXT`, `GUILD_NEWS_THREAD`, `VOICE`, `null`; types `<#7>`. With no kinds sends it as `VOICE` | read, read, `Unparseable("a channel of one of these kinds: text, news thread")`, read; read; read |
| `a file is the one that was sent` | sends `Attachment(PICTURE)`; types `a.png` | the same instance; `Unparseable("an attached file")` |

#### `ArgumentErrorTextsDeterministicTest` (10 cases, s4)

KDoc: "Deterministic tests - the exact message of every failure of an argument."

| Case | Does | Asserts the message |
|---|---|---|
| `a missing option` | `integerOption("count", "How many", 1..10).notGiven()` | `The option count is missing` |
| `an unparseable one` | the same, typed `abc` | `The option count is not valid: expected a whole number from 1 to 10` |
| `a number out of range` | the same, typed `11` | `The option count is out of range: expected 1 to 10` |
| `a text out of range` | `stringOption("note", "A note")`, typed an empty text | `The option note is out of range: expected 1 to 6000 characters` |
| `a number with no range of its own` | `numberOption("ratio", "The ratio")`, typed 400 nines | `The option ratio is out of range: expected -9.007199254740991E15 to 9.007199254740991E15` |
| `no choice` | `stringOption("size", "The size")` with `Small size` and `Large size`, typed `x` | `The option size is not valid: expected one of Small size, Large size` |
| `too many` | `ArgumentError.TooMany(3)` | `Too many arguments were given: expected at most 3` |
| `an unclosed quote` | `ArgumentError.UnclosedQuote()` | `A quote is not closed` |
| `an unknown subcommand with candidates` | `UnknownSubcommand(listOf("add", "remove"))` | `The subcommand is not known: expected one of add, remove` |
| `an unknown subcommand without any` | `UnknownSubcommand(emptyList())` | `The subcommand is not known` |

### 8.5 Integration set

**`integration/bottools/command/option/OptionsJdaIntegrationTest.kt`** (4 cases, s3). KDoc: "Integration tests - the
command options against the JDA on the classpath: its types of option, its bounds, its kinds of channel and its
attachment."

| Case | Does | Asserts |
|---|---|---|
| `every kind has Discord's own type of option, and every type of a value has a kind` | maps `OptionKind.entries` by `discordType` | nine distinct types; the `OptionType`s without a kind are `UNKNOWN`, `SUB_COMMAND` and `SUB_COMMAND_GROUP` |
| `the bounds where none are declared are OptionData's` | types `MAX_STRING_OPTION_LENGTH` characters and one more; `MAX_POSITIVE_NUMBER.toLong()` and one more into a whole number; `MIN_NEGATIVE_NUMBER.toLong()` into a number | read, `OutOfRange`; read, `OutOfRange`; read |
| `a refusal words every kind of channel a server has` | `channelOption` over the constants of `ChannelType` whose `isGuild` is `true`, in their order; sends a `PRIVATE` channel | `expected` is `a channel of one of these kinds: text, voice, category, news, stage, news thread, public thread, private thread, forum, media` |
| `an attachment is handed on as the instance it was` | binds `Attachment(PICTURE)` | `assertSame(PICTURE, …)`; `PICTURE.fileName` is `a.png` |

### 8.6 Nonfunctional set

**`nonfunctional/bottools/command/option/OptionPrivacyNonFunctionalTest.kt`** (3 cases, s4). KDoc: "Non-functional tests
- the privacy of the command options: no failure holds what a person typed, and no key prints its default."

It holds `private const val SECRET = "sentinel-Zx9"` and a helper that asserts that `SECRET` is in none of a failure's
`message`, `toString`, `expected`, `choices` and `option.toString()`, and that its `cause` is `null`.

| Case | Does | Asserts |
|---|---|---|
| `no failure of a typed argument holds the typed text` | types `SECRET` into: a whole number without a range and over `1..10`, a number, yes or no, a person, a role, a channel, a mentionable, a file, a `textOption` over `TextCodecs.duration`, a text with `length = 1..3`, and a text, a whole number and a `textOption` with choices | each fails, and the helper passes |
| `a parser that quotes the text in its own exception leaks nothing` | a parser that fails with `IllegalArgumentException("not $text")`; types `SECRET` | `expected` is `a valid value`; the helper passes |
| `a key and its failures print nothing of its default` | `stringOption` with `length = 1..3` and `default(SECRET)`: prints the key and its `optional()`; types `abcd`; binds `notGiven()` on the `optional()` | no `SECRET` in either text or either failure |

A parser whose `ValueFormatException` holds the typed text in `expected` breaks `TextParser`'s contract, and that phrase
is passed on. This is an assumption ([§3](#3-assumptions)), not a test.

### 8.7 Sets this change does not use, and the count

- **End-to-end:** no application journey exists or changes; nothing takes an option.
- **User acceptance:** nothing here is seen by a person until a command uses it.

The change adds 87 test cases in 13 new classes: gating 3, component 35, deterministic 42, integration 4 and
nonfunctional 3. The module's `test` task is then expected to run 863 tests in 121 classes: gating 73, component 594,
deterministic 140, integration 26, nonfunctional 30.

### 8.8 What to run (R-1025)

Only what exercises the change.

| Run | Why |
|---|---|
| `./gradlew :bottools-core:check` | the new tests, `apiCheck`, the detekt tasks, Dokka with its warnings as failures and the checks of what is published |
| `./gradlew :bottools-core:gatingTest :bottools-core:componentTest :bottools-core:deterministicTest :bottools-core:integrationTest :bottools-core:nonfunctionalTest` | each new class has a result file under its set's `bottools-core/build/test-results/<task>/`, which catches a class in the wrong package |
| `./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate` | the new sources and declarations fold into the umbrella's jars and the root's API reference |

`./gradlew :bottools-core:apiDump` runs in each of s1, s2 and s3.

**Not run, and why.** R-1025 also runs the tests of a module that depends on the changed code. Here that code is the new
package alone: no existing main source of `bottools-core` changes, and nothing in core or in another module names the
package. So no suite outside `bottools-core` exercises the change.

- **The modules that depend on core.** `bottools-data-sqlite` and `bottools-stats` have linkage tests, of the `Result`
  helpers, the text parsers and serialization, and none of the three changes. `bottools-http`, `bottools-plugins` and the
  umbrella have no tests. What shows all five unaffected is the dump, which only gains lines, and the build files, none
  of which changes.
- **build-logic.** None of its files changes, nor does a file its tests read, and they build samples of their own.

**Not automated.**

- That a wrong call does not compile: choices on `booleanOption`, a default of another type, `orInvoker()` on a role
  option, and reading an optional key as one that is always there. The types forbid each.
- How the API page and the README read.

---

## 9. Risks and edge cases

- **Fixed for good at the first release:** the names, the package, `OptionFactoriesKt` and `OptionKeyKt`, the constants
  of `OptionKind` and the mangled getters of `MentionableId`.
- **A new type of option at Discord** adds a constant and a factory. A `when` over `OptionKind` with no `else` then stops
  compiling, or fails at run time where it is not compiled again.
- **A default or a choice of a mutable type** is shared by every invocation.
- **`-0`** is read as `-0.0` in a range that starts at 0.0. As a choice it is not `0.0`, since the equality of a `Double`
  tells the two apart, so it is `NotAChoice` beside a choice of 0.0.
- **A choice whose value has no useful `equals`** is matched by its text or name only.
- **Two choice names equal in any ASCII case** cannot both be typed by name.
- **English reaches a translation:** the phrase of a parser's own failure and the names of the kinds of channel are not
  translated.
- **A `textOption` whose choices are of another type than its parser's compiles,** with a common supertype as `T`, because
  `TextParser` and `Choice` are covariant. A declared type on the property, or the use of the value, is what rejects it.
- **`default` is a Java keyword,** so Java code cannot call it.
- **A greedy option that is not last** is not noticed here.
- **A parser that quotes its input in `expected`** puts it into a message.
- **Compatibility.** Only additions; nothing is published; no other repository is affected. No wire or stored format is
  touched.
- **Performance.** Reading is linear in the text and in the at most 25 choices of a sound definition.

---

## 10. Version control

- **Branch:** `feat/issue-110-command-options`, cut from `main`. No commit sequence is proposed here.
- **Changes that land together as one coherent unit:**
  `feat(core): add the typed command options`, with stages s1 to s5: the main files, the dump, the tests and the three
  repository documents. This plan and the dated notes of the two designs ride with it.
- **Not carried into this unit of change:** generated board files, which are never edited by hand:
  `docs/plans/board.js`, `docs/plans/board.json`, `docs/plans/index.html`, and every `dashboard.html`, `plan.js` and
  `plan.json`.
- **Trailers:** each commit message ends with the attribution trailer in force when it is made.

---

## 11. Interfaces with sibling units

**Consumed,** all landed, as built. This unit is the first of its phase and takes nothing from a sibling.

- **[#64](https://github.com/SpartanLaboratories/KotlinBottools/issues/64):** `BotToolsException`,
  `ValueFormatException(expected: String)`.
- **[#66](https://github.com/SpartanLaboratories/KotlinBottools/issues/66):** `UserId`, `RoleId`, `ChannelId`.
- **[#67](https://github.com/SpartanLaboratories/KotlinBottools/issues/67):** `TextParser<T>`, `TextCodec<T>`,
  `TextCodecs` (`boolean`, `userId`, `roleId`, `channelId`, `long`) and the internal `CodecSupport.asciiLowercase`.

**Provided,** in `com.spartanlabs.bottools.command.option`, `equals`, `hashCode` and `toString` left out:

```kotlin
public enum class OptionKind { TEXT, WHOLE_NUMBER, NUMBER, YES_NO, USER, ROLE, CHANNEL, MENTIONABLE, ATTACHMENT }

public sealed class OptionKey<T : Any> {
    public val name: String
    public val description: String
    public val kind: OptionKind
}
public class Option<T : Any> : OptionKey<T> {
    public fun optional(): OptionalOption<T>
    public fun default(value: T): Option<T>
}
public class OptionalOption<T : Any> : OptionKey<T>
public fun Option<UserId>.orInvoker(): Option<UserId>

public class Choice<out T : Any>(public val name: String, public val value: T)

public sealed interface MentionableId {
    public class User(public val user: UserId) : MentionableId
    public class Role(public val role: RoleId) : MentionableId
}

public sealed class ArgumentError : BotToolsException {
    public class Missing : ArgumentError { public val option: OptionKey<*> }
    public class Unparseable : ArgumentError {
        public val option: OptionKey<*>
        public val expected: String
        public val minimum: Number?
        public val maximum: Number?
    }
    public class OutOfRange : ArgumentError {
        public val option: OptionKey<*>
        public val minimum: Number
        public val maximum: Number
    }
    public class NotAChoice : ArgumentError { public val option: OptionKey<*>; public val choices: List<String> }
    public class TooMany : ArgumentError { public val limit: Int }
    public class UnclosedQuote : ArgumentError
    public class UnknownSubcommand : ArgumentError { public val candidates: List<String> }
}

public fun stringOption(
    name: String,
    description: String,
    choices: List<Choice<String>> = emptyList(),
    length: IntRange? = null,
    greedy: Boolean = false,
): Option<String>
public fun <T : Any> textOption(
    name: String,
    description: String,
    parser: TextParser<T>,
    choices: List<Choice<T>> = emptyList(),
    greedy: Boolean = false,
): Option<T>
public fun integerOption(
    name: String,
    description: String,
    range: LongRange? = null,
    choices: List<Choice<Long>> = emptyList(),
): Option<Long>
public fun integerOption(
    name: String,
    description: String,
    range: IntRange,
    choices: List<Choice<Int>> = emptyList(),
): Option<Int>
public fun numberOption(
    name: String,
    description: String,
    range: ClosedRange<Double>? = null,
    choices: List<Choice<Double>> = emptyList(),
): Option<Double>
public fun booleanOption(name: String, description: String): Option<Boolean>
public fun userOption(name: String, description: String): Option<UserId>
public fun roleOption(name: String, description: String): Option<RoleId>
public fun channelOption(name: String, description: String, kinds: Set<ChannelType> = emptySet()): Option<ChannelId>
public fun mentionableOption(name: String, description: String): Option<MentionableId>
public fun attachmentOption(name: String, description: String): Option<Message.Attachment>
```

**Provided to the module alone:**

```kotlin
internal abstract val OptionKey<T>.spec: OptionSpec<T>          // a member of OptionKey
internal val OptionKey<T>.isRequired: Boolean                   // a member of OptionKey
internal val OptionKind.discordType: OptionType
internal fun <T : Any> OptionKey<T>.bind(raw: RawValue?, invoker: UserId): Result<T>

// The constructors of the three failures that nothing here makes.
ArgumentError.TooMany internal constructor(limit: Int)
ArgumentError.UnclosedQuote internal constructor()
ArgumentError.UnknownSubcommand internal constructor(candidates: List<String>)

internal data class OptionSpec<T : Any>(
    val name: String,
    val description: String,
    val values: OptionValues<T>,
    val choices: List<Choice<T>> = emptyList(),
    val fallback: Fallback<T> = Fallback.None,
) {
    val holdsDefault: Boolean
}
internal sealed interface Fallback<out T : Any> {      // None, Invoker, Default(value)
    fun value(invoker: UserId): T?
}
internal sealed interface OptionValues<T : Any> {
    val kind: OptionKind
    val isGreedy: Boolean
    fun read(raw: RawValue, option: OptionKey<*>): Result<T>
    fun holds(value: T): Boolean
    fun textOf(choice: Choice<T>): String?
    // Text(length: IntRange?), Parsed(parser), WholeNumber(range: LongRange?), Decimal(range), YesNo, User, Role,
    // Channel(types: Set<ChannelType>), Mentionable, Attachment
}
internal sealed interface RawValue {
    // Text(text), WholeNumber(value: Long), Decimal(value: Double), YesNo(value: Boolean), User(id: UserId),
    // Role(id: RoleId), Channel(id: ChannelId, type: ChannelType?), Attachment(attachment: Message.Attachment)
}
```

`spec.holdsDefault`, `isRequired`, `values.isGreedy` and `discordType` are read by later units; here only the tests read
them.

What each unit takes:

- **[#111](https://github.com/SpartanLaboratories/KotlinBottools/issues/111) `command-definition`:** a leaf's `add` is
  generic over `OptionKey<*>` and returns its argument, so `val place = add(stringOption("place", "…"))` keeps its
  type. Its violations read `name` (unique in a leaf), `spec.values.isGreedy` (only the last option) and
  `spec.holdsDefault`. `context[option]` takes an `Option`, and `context.optional(option)` an `OptionalOption` and returns
  a `Result`: an absent value is `ArgumentError.Missing`. Reading a key the leaf does not declare is a mistake of the code
  and throws; no kind of `ArgumentError` stands for it.
- **[#112](https://github.com/SpartanLaboratories/KotlinBottools/issues/112) `command-classes`:** the `add` of a
  leaf written as a class has the same form, for a `private val` of the class, and a `FunctionCommand` takes its options
  in its constructor, each an `OptionKey<*>`.
- **[#113](https://github.com/SpartanLaboratories/KotlinBottools/issues/113) `command-registration`:** reads
  `kind.discordType`, `isRequired`, `spec.choices` and the bounds (`OptionValues.Text.length`, `WholeNumber.range`,
  `Decimal.range`, `Channel.types`). It registers a text choice under `values.textOf(choice)` and a number's by its value,
  and leaves out a declared minimum length of 0, which JDA does not take. Its rules cover what a factory does not check:
  names and descriptions, more than 25 choices, a choice's name or text beyond 100 characters, two choice names equal in
  any ASCII case (typed names are matched so), a choice outside the option's bounds (`values.holds`), an empty range or
  length, one wider than Discord's, a bound that is not finite, a kind of channel that is not a server's, and a required
  option after one that is not.
- **[#116](https://github.com/SpartanLaboratories/KotlinBottools/issues/116) `typed-paths`:** the nearest names it finds
  for an unknown subcommand are the `candidates` of `UnknownSubcommand`, whose constructor is internal to core.
- **[#117](https://github.com/SpartanLaboratories/KotlinBottools/issues/117) `typed-parser`:** hands each word over as
  `RawValue.Text`, a greedy option the rest of the text, and an attachment of the message as `RawValue.Attachment`.
  Options bind by their declared order and by `name`. A role or a channel given as a bare id is looked up through that
  unit's `EntityResolver` and handed over as `RawValue.Role` or `RawValue.Channel(id, type)`, which is what makes the kind
  of a typed channel checked; an id that is not found is `Unparseable`. A channel given as a mention is held to the
  option's kinds only if it is looked up in the same way. A bare id typed for a mentionable needs that lookup to say
  whether it is a role's, and is then handed over as `RawValue.Role` or `RawValue.User`; as a plain text it is refused. An
  absent value of an `OptionalOption` is no refusal of the command. It makes `TooMany` and `UnclosedQuote`, whose
  constructors are internal to core.
- **[#119](https://github.com/SpartanLaboratories/KotlinBottools/issues/119) `command-context`:** `CommandMessages` words
  an `ArgumentError` from its properties and `option.kind`; the declared bounds of a number are on `Unparseable` as well
  as on `OutOfRange`. What a parser expected and the kinds of channel an option takes are in the English phrase alone.
- **[#120](https://github.com/SpartanLaboratories/KotlinBottools/issues/120) `command-dispatcher`:** binds each option of
  a leaf with the invoker's id, `null` for one that was not given. Keys whose type parameter it does not know bind and are
  kept in a map by key.
- **[#121](https://github.com/SpartanLaboratories/KotlinBottools/issues/121) `jda-adapters`:** makes a `RawValue` from
  what Discord sent, by the option's type: `STRING` a `Text`, `INTEGER` a `WholeNumber`, `NUMBER` a `Decimal`, `BOOLEAN`
  a `YesNo`, a person or a role of `MENTIONABLE` a `User` or a `Role`, and a channel with its kind.
- **[#122](https://github.com/SpartanLaboratories/KotlinBottools/issues/122) `fake-context`:** makes a `RawValue`
  for each option a test gives a slash invocation, as the adapters do.
- **[#123](https://github.com/SpartanLaboratories/KotlinBottools/issues/123) `command-help`:** `name`, `description`,
  `isRequired` and the choices' names, for the usage line.
- **[#124](https://github.com/SpartanLaboratories/KotlinBottools/issues/124) `setting-commands`:**
  `set(setting: Setting<T>, input: Option<T>)`: one type parameter ties the two, so a `Setting<RoleId>` takes
  `roleOption` and a `Setting<Int>` takes `integerOption` with an `Int` range. With no `input`, a `textOption` over the
  setting's own codec, which is a `TextParser`.
- **[#125](https://github.com/SpartanLaboratories/KotlinBottools/issues/125) `personal-setting-commands`:** the optional
  person of its verbs is `userOption(…).optional()`, or `userOption(…).orInvoker()` where the invoker is meant when nobody
  is named.
- **[#126](https://github.com/SpartanLaboratories/KotlinBottools/issues/126) `command-suggestions`:** adds the source as a
  last, defaulted parameter of the factories for texts, whole numbers and numbers. `stringOption` and `textOption` then
  have six parameters, one more than detekt allows, which needs a suppression with its reason. Choices beside a source are
  a violation. The other options that are filled in a request for suggestions are bound in the same way; Discord sends no
  object with such a request, so a channel comes with the kind `null`, which is accepted. `Suggestion`, `SuggestionSource`
  and `SuggestionContext` live in this package.
- **[#127](https://github.com/SpartanLaboratories/KotlinBottools/issues/127) `context-menus`:** a leaf's menu entry names
  the option its target fills, a person as `RawValue.User`; the leaf's other options are then optional or have a default,
  which `isRequired` tells.
- **[#128](https://github.com/SpartanLaboratories/KotlinBottools/issues/128) `component-routes`:** a person or a
  role that is picked through `mentionableSelectRoute` can be a `MentionableId`, so no second type is needed for it.
- **[#130](https://github.com/SpartanLaboratories/KotlinBottools/issues/130) `channel-reservation`:** the channel of
  `reserve [channel]` is `channelOption(…).optional()`.
- **[#114](https://github.com/SpartanLaboratories/KotlinBottools/issues/114),
  [#115](https://github.com/SpartanLaboratories/KotlinBottools/issues/115),
  [#118](https://github.com/SpartanLaboratories/KotlinBottools/issues/118) and
  [#129](https://github.com/SpartanLaboratories/KotlinBottools/issues/129):** nothing but the order of
  `bottools-core/api/bottools-core.api`, `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md`.

---

## 12. Sequencing and follow-ups

The stages run in the order of [§5.12](#512-stages). Units that touch `bottools-core/api/bottools-core.api` land one after
the other, and this one is the first. [`consequences.md`](consequences.md) is written with this plan and brought up to
date once the change is built; the as-built record is written with the work.

Left for later, beside what [§4](#4-non-goals) names with its owner:

- The kinds of channel as a property of an `Unparseable` would let a translation name them. It is an addition to a final
  class, so the unit that words the failures can ask for it
  ([#119](https://github.com/SpartanLaboratories/KotlinBottools/issues/119)).
- `mapFailure`, for which core now has two places ([§4](#no-mapfailure-helper)): a change of its own to
  `com.spartanlabs.bottools.result`, source and binary compatible whenever it comes.

---

## 13. Considerations

None.
