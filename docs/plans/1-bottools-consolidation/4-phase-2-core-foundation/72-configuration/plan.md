# Configuration reader, Secret and BotConfig

## Association

- **Covers:** [SpartanLaboratories/KotlinBottools#72](https://github.com/SpartanLaboratories/KotlinBottools/issues/72),
  *"Phase 2 · 9 — Configuration reader, Secret and BotConfig"*, a sub-issue of
  [#4](https://github.com/SpartanLaboratories/KotlinBottools/issues/4), *"Phase 2 — Core foundation: ids, failures,
  settings, storage ports and configuration"*.
- **Architecture:** [`../architecture.md`](../architecture.md), the phase design, unit `configuration`
  ([§13.1](../architecture.md#131-the-units), row 9), with the system it implements in
  [§7.9](../architecture.md#79-configuration), its events in [§7.10](../architecture.md#710-logging-events), the parsers
  in [§7.4](../architecture.md#74-text-parsing-and-codecs), the failure model in
  [§7.2](../architecture.md#72-failure-model-and-result-helpers), the package in [§5.1](../architecture.md#51-packages),
  the edges in [§5.2](../architecture.md#52-dependency-direction), the tiers in
  [§5.3](../architecture.md#53-what-the-unit-exposes-and-at-which-tier) and
  [§10](../architecture.md#10-extension-and-stability), the seams in [§8](../architecture.md#8-interactions), the
  attachment points in [§9.1](../architecture.md#91-what-the-new-systems-attach-to) and
  [§9.2](../architecture.md#92-adoption-verdicts) and what the later phases take in
  [§13.2](../architecture.md#132-what-the-later-phases-need).
- **Research:** this unit has no research of its own; it rests on the phase's,
  [`../research/README.md`](../research/README.md), and there on
  [`../research/configuration-reader.md`](../research/configuration-reader.md). Where that file and the phase design
  differ, the phase design holds.
- **Branch:** `feat/issue-72-configuration`, cut from `main`; this plan is committed on it with the work it describes
  ([§10](#10-version-control)).
- **What this plans:** in `bottools-core`, a new package `com.spartanlabs.bottools.config`; `CoreEvents` in
  `com.spartanlabs.bottools.logging`; the operator's table `docs/logging-events.md`; the test tasks' two inputs in
  `bottools-core/build.gradle.kts`; the tests; and the README, CHANGELOG and CONTRIBUTING lines that describe all of it.
- **Status:** planning only.
- **Version:** unchanged, `1.0.0-SNAPSHOT`; nothing is published.

---

## 1. Requirements

**Goals.**

1. `bottools-core` exposes in `com.spartanlabs.bottools.config`: `Secret`; `BotConfig` with its `Builder` and `load`,
   and its values `ShardTotal`, `ShardSelection`, `CommandRegistration` and `PrivilegedIntents`; `ConfigFailure` and
   `ConfigProblem`; and, Experimental, the reader: `ConfigKey`, `ConfigSchema`, `ConfigInputs`, `ConfigValues`,
   `ConfigReport`, `ConfigProperties`, `BotConfig.keys` and `BotConfig.from`.
2. `BotConfig.load` returns every problem of a configuration in one `Result`: the phase's second
   [acceptance criterion](../architecture.md#12-acceptance-criteria).
3. An application reads its own keys and the library's in one pass and gets one list of problems.
4. A configuration made in code is held to the rules that a loaded one is held to.
5. No secret, and no other value that was read, is in a problem, a message, a `toString` or a log record. A problem of
   a `…_FILE` variable does not hold the path in it, which is the variable's value.
6. `bottools-core` logs its first two events, `config.loaded` and `config.unknown_key`. `CoreEvents` names them and an
   operator's table, `docs/logging-events.md`, lists them; a test keeps the table equal to the code.
7. No dependency is added, no port changes and no version moves.

**What a caller gets.**

- **A value** comes from the environment, then from the properties file, then from the key's default. A blank one is not
  set.
- **A secret** comes from the file its `_FILE` variable names, or from its own variable, never from the properties file.
  Both set is a problem.
- **A secret key takes a parser and a default** like any other key, beside the plain `ConfigKey.secret(name)`. An
  application that can run without a secret gives the key a default of a sealed type of its own. The library ships no
  optional type.
- **Problems.** A missing key, a file that cannot be read, a value that does not parse and a check that does not hold
  are each a problem that names what to set. All of them come back together.
- **The four timeouts** are each from 1 ms to 1 day, in the reader and in `BotConfig.Builder.build()`.
- **A name under the prefix that no key accounts for** is one warning, with the nearest declared name, and no problem.
- **A schema that is itself wrong** throws `IllegalArgumentException`: it came from code.
- **The documents.** The README gains a section with the twelve keys, and the phase design's §7.9 gains a dated note.

**Acceptance criteria.**

- The classes behave as [§5](#5-design) states, and each behaviour has a test in [§8](#8-the-tests); what is not
  automated is named in [§8.9](#89-what-is-not-automated).
- `./gradlew :bottools-core:check` passes with the dump of [§6.15](#615-the-abi-dump-and-the-version).
- The phase's criterion 2 is met by the case `a load returns every problem of the configuration in one failure` of
  `ConfigGatingTest`.
- The documents carry the text of [§6.12](#612-the-events-table),
  [§6.13](#613-readme-changelog-and-contributing) and [§6.14](#614-the-dated-note-in-the-phase-design).

---

## 2. Current state

### 2.1 Baseline

The baseline is `main` at `29de98e`, after pull request #92, which landed the typed settings
([their plan](../70-typed-settings/plan.md), [as built](../70-typed-settings/final-implementation.md)). The units
[#64](https://github.com/SpartanLaboratories/KotlinBottools/issues/64) to
[#71](https://github.com/SpartanLaboratories/KotlinBottools/issues/71) have landed. The branch adds this unit's board on
top of that commit and no source.

Main code paths without a module are under `bottools-core/src/main/kotlin/com/spartanlabs/bottools/`.

- There is no `config` package and no `CoreEvents`. The packages are `annotation`, `failure`, `id`, `logging`, `result`,
  `setting`, `storage` and `text`.
- `text/TextParser.kt:31` declares `public fun interface TextParser<out T : Any>`, whose `parse(input: String)` returns
  `Result<T>`. Its contract: it never throws, and its failure is a `ValueFormatException` whose `expected` never holds
  the input.
- `text/TextCodecs.kt` supplies `boolean` (`:43`), `guildId` (`:51`), `text(maxLength)` (`:94`), `int(range)` (`:107`)
  and `duration(range)` (`:133`). The internal `text/CodecSupport.kt:14` has `failure(expects)` (`:23`) and
  `asciiLowercase(text)` (`:40`).
- `failure/ValueFormatException.kt:17` is `open class ValueFormatException(val expected: String)`, which refuses a blank
  phrase. `failure/BotToolsException.kt:23` is the abstract, stackless base.
- `logging/EventLog.kt:58` is `EventLog`, with `info` (`:89`) and `warn` (`:107`). `logging/EventFields.kt` has `count`
  (`:169`, `:179`) and `text(key, value, maxLength = 512)` (`:223`). `logging/EventCatalogue.kt:31` is the catalogue,
  with `events` (`:36`) and the protected `event(name)` (`:49`). `EventName.KEY` is `event.name`
  (`logging/EventName.kt:57`).
- `id/GuildId.kt:21` is a value class that refuses `0`.
- No built code reads a configuration. `legacy/src/main/kotlin/bottools/main/Bot.kt:65`, which is not built, reads its
  keys from `key.txt`.

Tests and build:

- `bottools-core/build.gradle.kts` has 28 lines and configures no test task.
- `build-logic` hands its own tests the repository's folder in the system property `bottools.root.dir`
  (`build-logic/build.gradle.kts:84`, `:136`, `:148`; the constant is `ModuleSource.ROOT_PROPERTY`,
  `build-logic/src/test/kotlin/com/spartanlabs/testing/support/bottools/buildlogic/ModuleSource.kt:26`). Its gating
  tests take every `bottools*/build.gradle.kts` as an input (`build-logic/build.gradle.kts:90`).
- Under `bottools-core/src/test/kotlin/com/spartanlabs/testing/`,
  `component/bottools/logging/LoggingSurfaceTest.kt:88-94` lists the public types of the logging package, and
  `support/bottools/logging/CaptureEvents.kt` has `captureEvents(level = DEBUG) { }` (`:23`) and `ILoggingEvent.fields`
  (`:44`).
- The module's `test` task runs 686 tests in 94 classes
  ([measured](../70-typed-settings/final-implementation.md#31-the-verification-runs)): gating 54, component 505,
  deterministic 88, integration 15, nonfunctional 24.
- `bottools-core/api/bottools-core.api` has 631 lines. The package's block goes in after line 9.

Documents:

- `README.md`: lines 19-31 list what core holds; `## Logging` is line 42; lines 57-58 say that the library logs no event
  of its own yet, which stops being true.
- `CHANGELOG.md`: the last bullet of `[Unreleased]` → `### Added` ends on line 105.
- `CONTRIBUTING.md`: the rule on named events is lines 19-20; the module table's `bottools-core` row is line 46.
- The project site is built from `website/`, `docs/brand/` and the API reference (`.github/workflows/pages.yml:42-51`),
  so a new file in `docs/` is read on GitHub only and no check of the site meets it.

### 2.2 Outside-world facts this unit rests on

| Fact | Source |
|---|---|
| `java.util.Properties.load(Reader)` reads comments, `\uXXXX` and backslash escapes, keeps a trailing space, lets a later duplicate win, throws `IllegalArgumentException` for a malformed `\u` escape, and keeps a leading byte-order mark as part of the first name | [`configuration-reader.md`](../research/configuration-reader.md#f6-javautilproperties-facts) F6 |
| `Files.readString(path)` decodes UTF-8 strictly: a malformed byte is an `IOException`. It keeps a leading byte-order mark | [`Files.readString`](<https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Files.html#readString(java.nio.file.Path)>) |
| `System.getenv()` is a map whose look-up tells upper from lower case, on Windows too | [`configuration-reader.md`](../research/configuration-reader.md#f14-environment-names-on-windows) F14 |
| `MessageDigest.isEqual` compares two byte arrays in a time that depends on the length of the first alone; the JDK says so in an implementation note, not in the contract | [`configuration-reader.md`](../research/configuration-reader.md#f11-secret-prior-art) F11 and [claim 16](../research/configuration-reader.md#7-load-bearing-claims) |
| JDA 6.7.0 takes the token as a `String` | [`configuration-reader.md`](../research/configuration-reader.md#7-load-bearing-claims) claim 17 |
| JDA 6.7.0's `GatewayIntent` has the constants `GUILD_MEMBERS`, `GUILD_PRESENCES` and `MESSAGE_CONTENT` | [`GatewayIntent` at v6.7.0](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/requests/GatewayIntent.java) |
| `kotlin.time.Duration` prints `1ms`, `10s`, `2m` and `1d` | [`configuration-reader.md`](../research/configuration-reader.md#f8-durations-kotlins-own-grammar-is-adequate-and-it-accepts-infinity) F8 |
| Declarations behind `@ExperimentalBotToolsApi` are left out of the ABI dump (`build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts:42`). A public companion of a marked class carries the marker itself, because the validator reads each class's own annotations | [the phase design's note in §13.1](../architecture.md#131-the-units) |

---

## 3. Assumptions

| Assumption | If it turns out false |
|---|---|
| The timeouts' defaults, 10 s, 5 s, 10 s and 2 min, suit a bot until the runtime measures them | The runtime changes a default, which is a change of behaviour and of no signature |
| No bot needs a timeout below 1 ms or above 1 day | The range widens in a later release, which breaks no configuration |
| A secret file is small UTF-8 text that the process can read when it starts | An application gives `ConfigInputs` a reading function of its own; another built-in form is an addition |
| A process reads one prefix once, with one schema | Each of two reads warns of the names of the other; a reserved namespace silences them |
| An application builds against the reader before `1.0.0` | The reader ships Experimental, as every other unproven seam does |

---

## 4. Non-goals

### No use of the configuration

Building the shard manager, registering commands, mapping an intent's name to JDA, warning when the bare prefix lacks
`MESSAGE_CONTENT` and falling back to mention mode belong to the bot runtime
([#7](https://github.com/SpartanLaboratories/KotlinBottools/issues/7)). Printing the problems and choosing the exit code
belong to the application ([MagicBot#2](https://github.com/SpartanLaboratories/MagicBot/issues/2)).

### No optional key

A key whose absence means something gets a default that says so: a sealed type of the application's own, such as
`Keyless` and `Keyed(Secret)`. `ConfigKey.secret(name, parser, default)` is there for it.

### No copy of a `BotConfig`

There is no `toBuilder` and no `copy`.

### No single keys of the library

`BotConfig.keys` is a whole schema, so an application's check cannot name `sharding.total`.

### No second source of values

There is no second read, reload, profile, placeholder, `.env` file, nested object, relaxed binding or reverse mapping of
names. The phase design [rules them out](../architecture.md#4-non-goals).

### No `mapFailure` helper

This unit has no call site: a parser's failure becomes a problem, and the parsers that reuse a codec fall through on
`getOrNull()`.

### No test that event names are unique across catalogues

Core's catalogue is the only one. The test comes with the second, as the
[logging events' follow-ups](../68-logging-events/consequences.md#6-follow-ups) say.

### No limit on a secret file and no wiping

A secret file has no size limit, and a secret is not wiped from memory.

### No third cross-module test

The package has no public inline function, so `bottools-data-sqlite` gains nothing.

### No edit under `legacy/`

The legacy token reading leaves with `legacy/` ([§11](#11-interfaces-with-sibling-units)).

---

## 5. Design

### 5.1 Shape

A new package, `com.spartanlabs.bottools.config`, of 23 files, and `CoreEvents` in the package `logging`.

| Type | Tier | Role |
|---|---|---|
| `Secret` | Stable Core | a text that never prints itself |
| `ConfigProblem`, `ConfigFailure` | Stable Core | one thing that is wrong; everything that is wrong |
| `BotConfig`, `BotConfig.Builder`, `load` | Stable Core | what every bot is started with |
| `ShardTotal`, `ShardSelection`, `CommandRegistration` | Stable Core, sealed | the values with a named absence |
| `PrivilegedIntents` | Stable Core | the three intent names |
| `ConfigKey<T>` | Experimental | one declared key: name, parser, required or defaulted, secret or not |
| `ConfigSchema` | Experimental | the keys, the checks across them, the reserved namespaces, and `read` |
| `ConfigInputs` | Experimental | prefix, environment, properties, the function that reads a secret file |
| `ConfigValues` | Experimental | what a read took, by key |
| `ConfigReport` | Experimental | what a check reports to |
| `ConfigProperties` | Experimental | a properties file as a map |
| `BotConfig.keys`, `BotConfig.from` | Experimental | the library's schema; the configuration out of a read |
| `CoreEvents` (package `logging`) | Experimental | the names of core's events |
| `ConfigNames`, `KeyResolver`, `Resolution`, `ConfigSource`, `ConfigCheck`, `UnknownNames`, `UnknownName`, `NearestName`, `SecretFiles`, `BotConfigRules`, `BotConfigKeys` | internal | the parts of a read, and the library's rules and keys |

The package uses `annotation`, `failure`, `id`, `logging` and `text`, the edges of the phase design's
[diagram](../architecture.md#52-dependency-direction). Nothing uses it.

An arrow reads "uses".

```mermaid
graph TD
    app([application]) --> botConfig[BotConfig]
    app --> builder[BotConfig.Builder]
    app --> schema[ConfigSchema]
    app --> properties[ConfigProperties]
    botConfig -- keys, from --> libraryKeys[BotConfigKeys]
    botConfig -- load --> inputs[ConfigInputs]
    botConfig --> values[ShardTotal, ShardSelection,<br/>CommandRegistration, Secret]
    builder -- build --> rules[BotConfigRules]
    builder --> botConfig
    libraryKeys --> rules
    libraryKeys --> schema
    libraryKeys --> key[ConfigKey]
    key --> parser[text.TextParser]
    schema --> key
    schema --> resolver[KeyResolver]
    schema --> check[ConfigCheck]
    schema --> unknown[UnknownNames]
    schema --> events[logging.CoreEvents]
    schema --> read[ConfigValues]
    schema --> failure[ConfigFailure]
    resolver --> inputs
    resolver -- returns --> resolution[Resolution]
    check --> report[ConfigReport]
    check --> read
    unknown --> nearest[NearestName]
    inputs --> names[ConfigNames]
    inputs --> files[SecretFiles]
    properties --> failure
    failure --> problem[ConfigProblem]
```

### 5.2 A read, in order

`ConfigSchema.read` is one pass on the calling thread:

1. each key is resolved, in schema order;
2. each check whose keys all have a value runs, in the order it was added;
3. each unknown name is one warning, `config.unknown_key`;
4. `config.loaded` is logged, with problems or without;
5. the values, or one `ConfigFailure`, come back.

Nothing is kept between reads. `read` is not a suspend function: a configuration is read once, before anything runs. It
blocks on the secret files alone.

```mermaid
sequenceDiagram
    participant A as Application
    participant S as ConfigSchema
    participant R as KeyResolver
    participant C as ConfigCheck
    participant U as UnknownNames
    participant L as EventLog
    A->>S: read(inputs)
    loop each key, in schema order
        S->>R: resolve(key)
        R-->>S: Taken or Refused
    end
    loop each check, in the order added
        S->>C: problemsIn(taken)
        C-->>S: its problems, none when a key it names has no value
    end
    S->>U: all()
    U-->>S: the unknown names
    S->>L: config.unknown_key, one for each
    S->>L: config.loaded
    alt no problem
        S-->>A: success of ConfigValues
    else one problem or more
        S-->>A: failure of one ConfigFailure
    end
```

### 5.3 Names

- **A key** is segments joined by dots, each `[a-z][a-z0-9]*(-[a-z0-9]+)*`.
- **A prefix** is upper-case words joined by single underscores, each `[A-Z][A-Z0-9]*`: `BOT2` is a prefix, `MY_1` and
  `MY__BOT` are not.
- **Any other form throws** `IllegalArgumentException`.
- **The mapping,** for the prefix `MAGICBOT` and the key `shutdown.cancel-timeout`: the environment variable is
  `MAGICBOT_SHUTDOWN_CANCEL_TIMEOUT` and the name in a properties file is `magicbot.shutdown.cancel-timeout`. The secret
  `token` is read from `MAGICBOT_TOKEN_FILE`, then `MAGICBOT_TOKEN`.
- **Case mapping** does not depend on the default locale.
- **Two keys that one variable would set** throw when the schema is made or joined, a secret's `_FILE` form included.
  The same key twice is such a pair.

### 5.4 Resolving one key

"Holds" means a text that is not blank.

| The environment holds | The properties file holds | The key | Outcome |
|---|---|---|---|
| the variable and the `_FILE` variable | — | secret | problem: both are set |
| the `_FILE` variable | — | secret | the file's text without its trailing line ends, parsed |
| the variable | anything | any | the text, trimmed and parsed |
| neither | the name | not secret | the text, trimmed and parsed |
| neither | nothing, or the key is secret | has a default | the default, the same instance, never parsed |
| neither | nothing, or the key is secret | has none | problem: it is not set |

- A `_FILE` variable of a key that is no secret is an unknown name.
- A file with nothing but blank text is a problem, also for a key with a default: the operator named it.
- A parser's failure that is a `ValueFormatException` gives its phrase. Any other failure, or an `Exception` the parser
  throws, gives a fixed phrase, because its text may hold the input. The same holds for the function that reads a secret
  file.

### 5.5 Problems and their messages

`ConfigFailure.message` is `The configuration has 1 problem:` or `The configuration has <n> problems:`, then
`\n- <message>` for each problem. The messages below are for the prefix `BOT` and the key `x.y`.

| Problem | Message |
|---|---|
| missing, no properties given | `BOT_X_Y is not set` |
| missing, with properties | `BOT_X_Y is not set, and neither is bot.x.y in the properties file` |
| missing secret | `BOT_X_Y is not set, and neither is BOT_X_Y_FILE, the path of a file that holds it: a secret is read from the environment only` |
| both forms of a secret | `BOT_X_Y and BOT_X_Y_FILE are both set: set only one of them` |
| a value that does not parse | `<subject> is not valid: expected <phrase>` |
| a check's report | `<subject> is not valid: <the check's message>` |

The subject says where the value was found: `BOT_X_Y`, `BOT_X_Y_FILE` or `bot.x.y in the properties file`. For a check
on a key that has its default it is `BOT_X_Y is not set, and its default`. In `BotConfig.Builder.build()` it is the key
itself, `x.y`.

The fixed phrases:

| Phrase | When |
|---|---|
| `a value the application can read` | a parser fails in another way than by a `ValueFormatException` |
| `the path of a file that exists` | the secret file is missing |
| `the path of a UTF-8 text file that this process can read` | the secret file cannot be read as text |
| `the path of a file that is not blank` | the secret file holds nothing but blank text |
| `the path of a file that can be read` | a reading function fails in another way than by a `ValueFormatException` |

`ConfigProperties` fails with one problem whose key is `null`:

- `The properties file <path> does not exist`;
- `The properties file <path> cannot be read as UTF-8 text`;
- `The properties file <path> holds a \u escape that is not followed by four hexadecimal digits`;
- for a reader, `The properties text …` with the same endings.

The refusals of a wrong schema or prefix are `IllegalArgumentException`s. Their messages are in the listings of
[§6](#6-file-by-file-changes).

A `ConfigProblem` never holds a value that was read, the path in a `…_FILE` variable included.

### 5.6 Checks across keys

`ConfigSchema.checking(vararg keys, rule)` adds a rule over the keys it names. It runs only when each of them has a
value, a default included, sees those keys alone and reports through `ConfigReport.problem(key, message)`. An exception
that a rule throws leaves `read` as it is: a rule is given values that were already read, so it is a fault in the rule
and not in the input.

### 5.7 Unknown names

- An environment name is under the prefix when it starts with `BOT_` in any case. A file's name is under it when it
  starts with `bot.`.
- A name is known when it is, letter for letter, a declared variable, a declared secret's `_FILE` variable or a declared
  property.
- A name is silenced when it is a reserved namespace or below one. A reserved namespace covers its own name and
  everything below it, and only silences the warning: a declared key in it is still read.
- The rest are warned of, the variables first, then the file's names, each group in sorted order.
- The hint is the declared name within two edits, ignoring case, the first declared of equals. With none that close
  there is no hint.
- A secret's name in the file is warned of in its own words, with the variable to set as the hint, however many edits
  the two are apart.

### 5.8 The bot's twelve keys and their rules

The order of the rows is the schema's order, which is the order of the problems. "Field" is the property of `BotConfig`
and of `BotConfig.Builder`.

| Field | Key | Accepts | Phrase of the problem | Default |
|---|---|---|---|---|
| `token` | `token`, secret | text with no whitespace | `text with no whitespace` | required |
| `shardTotal` | `sharding.total` | `auto` in any ASCII case, or a whole number from 1 | `auto, or a positive whole number` | `ShardTotal.Recommended` |
| `shardSelection` | `sharding.range` | `first-last`, or one id | `two shard ids written first-last, or one shard id` | `ShardSelection.All` |
| `allowedPrivilegedIntents` | `intents.privileged` | a comma-separated list of the three names in any ASCII case; one named twice counts once | `a list of any of GUILD_MEMBERS, GUILD_PRESENCES, MESSAGE_CONTENT` | empty |
| `barePrefixInGuilds` | `typed.guild-prefix` | `TextCodecs.boolean` | `true or false` | `false` |
| `commandRegistration` | `commands.registration` | `global` in any ASCII case, or a guild id | `global, or a guild id` | `CommandRegistration.Global` |
| `shutdownGrace` | `shutdown.grace` | a duration from 1 ms to 1 day | `a duration from 1ms to 1d` | 10 s |
| `cancelTimeout` | `shutdown.cancel-timeout` | a duration from 1 ms to 1 day | `a duration from 1ms to 1d` | 5 s |
| `jdaShutdownTimeout` | `shutdown.jda-timeout` | a duration from 1 ms to 1 day | `a duration from 1ms to 1d` | 10 s |
| `readyTimeout` | `startup.ready-timeout` | a duration from 1 ms to 1 day | `a duration from 1ms to 1d` | 2 min |
| `jobsEnabled` | `jobs.enabled` | `TextCodecs.boolean` | `true or false` | `true` |
| `eraseOnGuildLeave` | `erasure.on-guild-leave` | `TextCodecs.boolean` | `true or false` | `false` |

- **The check across keys:** a shard range needs a fixed total and lies inside it, the lower id first. Its phrases are
  `a fixed shard total beside a shard range, and ids from 0 to one below that total, the lower one first` and
  `shard ids from 0 to <total - 1>, the lower one first`. It is reported on `sharding.range`, and only beside a valid
  total.
- **`BotConfigRules` holds each rule once.** The parsers and the check of `BotConfigKeys` and `Builder.build()` all call
  it, so the two ways to a `BotConfig` cannot differ. `build()` reports in the order of the fields, the range last.
- **`Builder` is the one home of the defaults;** `BotConfigKeys` reads them from it.
- **No constructor of a value refuses anything:** `ShardTotal.Fixed(0)` is made, and `build()` reports it.
- **The parsers of the total, the range and the registration** read their numbers through `TextCodecs.int` and
  `TextCodecs.guildId`, so `+4` and `1 - 2` are read too.
- **An instance of `BotConfig` exists only when every rule holds.** `from` takes values that only a read of
  `BotConfig.keys` can hold, since the single keys are not public.
- **Equal fields make equal configurations,** and `toString` masks the token.

### 5.9 Files

- `SecretFiles.read(path)` reads a UTF-8 file and drops a leading byte-order mark. It is the default of the last
  parameter of `ConfigInputs`.
- A problem never holds the path of a secret file: it is the text of a variable.
- `ConfigProperties.read(path)` names its path, which the application chose. A named file that is missing is a failure.
- `ConfigProperties.parse(reader)` reads to the end and leaves the reader open.
- `parse` and `read` drop a leading byte-order mark, which `Properties` would otherwise keep in the first name.

### 5.10 Events and the operator's table

| Event | Level | Message | Fields |
|---|---|---|---|
| `config.unknown_key` | WARN | `An environment variable is no declared key`, `A name in the properties file is no declared key` or `A secret in the properties file is not read` | `config.unknown_name`; `config.nearest_name`, left out when there is no hint |
| `config.loaded` | INFO | `The configuration was read` | `config.prefix`; `config.from_environment`, `config.from_secret_file`, `config.from_file`, `config.from_default`: each a comma-separated list of keys in schema order, left out when empty; `config.problems`, a count |

- `config.loaded` is logged for a read with problems too. A key without a value is in none of its four lists.
- A list is cut at 4096 code points, not at the usual 512 of a text field.
- The logger is `com.spartanlabs.bottools.config.ConfigSchema`.
- No record holds a value. An unknown name is logged as it was found.
- The operator's table is `docs/logging-events.md` ([§6.12](#612-the-events-table)). A gating test keeps it equal to
  the code.

### 5.11 Threads, state and cost

- Every type is immutable and thread-safe except `BotConfig.Builder` and the `ConfigReport` of a running check.
- `ConfigInputs` copies both maps.
- The nearest-name search compares lengths first, so a name of any length costs little.

### 5.12 Tiers and linkage

- `@ExperimentalBotToolsApi` is on each Experimental class, on its public companion, and on `BotConfig.keys` and
  `BotConfig.from`. The Stable `load` and the internal parts opt in declaration by declaration.
- No Experimental type is in a Stable signature.
- Every class is final. What differs between consumers is the parser, the inputs and the checks, and each is a
  parameter. The one Supported Extension the unit uses is the existing `TextParser`; it adds no new one.
- The package has no public inline function, so it is not of the shape that a cross-module compiler defect breaks.
- `Result`, `Duration` and `GuildId` mangle the JVM names of the members that use them, so those are Kotlin's to call.

### 5.13 Stages

Each stage compiles and its tests pass on the stages before it. s1 and s3 add declarations that the ABI dump records, so
each ends by regenerating it with `./gradlew :bottools-core:apiDump` and reviewing it. KDoc is written once, with its
links. A link to a declaration of a later stage resolves when that stage is done, and Dokka, which fails on a link that
does not resolve, runs in s7.

| id | name | brief | kind | steps |
|---|---|---|---|---|
| s1 | The secret and the failure | A secret never shows its text, and a failed configuration lists every problem | work | values: Secret, ConfigProblem and ConfigFailure; tests: SecretTest and ConfigFailureTest; dump: the ABI dump |
| s2 | The reader | Declared keys are read in one pass from the environment, a properties file and their defaults | work | names: ConfigNames and ConfigKey; inputs: ConfigInputs, SecretFiles and ConfigValues; resolving: KeyResolver, ConfigCheck and ConfigReport; schema: ConfigSchema, the unknown names and CoreEvents; tests: the reader's component and deterministic classes |
| s3 | The bot's configuration | Twelve keys, their defaults and their rules make one configuration, loaded or built in code | work | values: the shard, registration and intent values; rules: BotConfigRules and BotConfigKeys; config: BotConfig with its builder and load; tests: the component and deterministic classes of the bot's configuration; dump: the ABI dump |
| s4 | Files | A properties file and real secret files feed a read | work | properties: ConfigProperties; build: the variable the tests' process holds; tests: ConfigPropertiesTest and the integration class |
| s5 | The events table, smoke and privacy | The operator's table matches the code, each promise has a smoke case and no value is shown | work | table: docs/logging-events.md and the test that holds it to the code; smoke: ConfigGatingTest; privacy: ConfigPrivacyNonFunctionalTest |
| s6 | Documents | The repository's documents describe the configuration and its events | work | documents: README.md, CHANGELOG.md and CONTRIBUTING.md; |
| s7 | Proof | The module, the root scripts' agreement and the API reference pass with the change | check | core: check bottools-core; sets: run each set's task; scripts: the root scripts' agreement test; reference: the umbrella's jars and the aggregated reference |

What each file that changes in more than one stage gains in each:

| File | s1 | s3 | s4 | s5 |
|---|---|---|---|---|
| `bottools-core/api/bottools-core.api` | 22 lines, 631 to 653 | 116 lines, 653 to 769 | — | — |
| `bottools-core/build.gradle.kts` | — | — | the block with `environment(…)` alone and a comment that says so | the root folder, the table as an input, and the final comment |

### 5.14 Error handling, signature by signature

An expected failure, which is anything wrong in the operator's input, is in the `Result`. A mistake of the calling code
throws. Nothing here suspends, so no cancellation is involved.

Three places catch `Exception` around code that is not the library's and keep nothing of what they caught:
`KeyResolver.attempt`, `SecretFiles.read` and `ConfigProperties.parsed`. Each answers in fixed words, without a cause,
because the exception's own text can hold the value or the path. An `Error` is never caught.

| Signature | Success | Failure in the `Result` | Throws | Where a `Result` is unwrapped |
|---|---|---|---|---|
| `Secret(value)`, `expose()` | the secret; its text | — | — | — |
| `BotConfig.load(prefix, environment, properties)` | the configuration | `ConfigFailure` | `IllegalArgumentException` for the prefix | `read`'s, mapped to the configuration |
| `BotConfig.Builder(token)`, its `var`s | — | — | — | — |
| `Builder.build()` | the configuration, which later changes of the builder do not reach | `ConfigFailure`, each problem under its key | — | by the caller |
| `BotConfig.keys` | the schema, the same at every call | — | — | — |
| `BotConfig.from(values)` | the configuration | — | `IllegalArgumentException` when the read did not hold `BotConfig.keys` | — |
| `ConfigKey.required`, `defaulted`, `secret` | the key | — | `IllegalArgumentException` for the name | — |
| `ConfigSchema.of`, `plus` | the schema | — | `IllegalArgumentException` when one variable would set two keys | — |
| `ConfigSchema.checking` | the schema with the check | — | `IllegalArgumentException` for no key, or one the schema lacks | — |
| `ConfigSchema.reserving` | the schema with the namespace | — | `IllegalArgumentException` for the namespace | — |
| `ConfigSchema.read(inputs)` | `ConfigValues` | `ConfigFailure` | what a check throws | each key's, in `KeyResolver` |
| `ConfigInputs(…)` | the inputs, as copies | — | `IllegalArgumentException` for the prefix | — |
| `ConfigValues.get(key)` | the value | — | `IllegalArgumentException` for a key the read did not hold | — |
| `ConfigReport.problem(key, message)` | — | — | `IllegalArgumentException` for a key the check does not name | — |
| `ConfigProperties.parse(reader)`, `read(path)` | the names and texts | `ConfigFailure` of one problem without a key | — | by the caller |
| `ConfigNames(prefix)`, `requireKeyName(name)` (internal) | the names; nothing | — | `IllegalArgumentException` | — |
| `ConfigNames.variable`, `fileVariable`, `variables`, `property`, `isVariable`, `isProperty`, `variableForms` (internal) | a name, a list or an answer | — | — | — |
| `KeyResolver.resolve(key)` (internal) | `Resolution.Taken` or `Refused` | — | — | the parser's and the file's, folded |
| `ConfigCheck.problemsIn(taken)` (internal) | the rule's problems | — | what the rule throws | — |
| `UnknownNames.all()`, `NearestName.of(name, declared)` (internal) | the unknown names; the nearest name or `null` | — | — | — |
| `SecretFiles.read(path)` (internal) | the text | `ValueFormatException` with a fixed phrase | — | in `KeyResolver` |
| `BotConfigRules.token`, `shardTotal`, `allowedPrivilegedIntents`, `timeout`, `shardSelection` (internal) | `null` when the rule holds, else what was expected | — | — | — |
| `BotConfigRules.problemsIn(config)` (internal) | the problems, none for a valid configuration | — | — | — |
| the parsers of `BotConfigKeys` (private) | the value | `ValueFormatException` with the key's phrase | — | a codec's, by `getOrNull()` |

Logging an event never fails a read.

---

## 6. File-by-file changes

Main paths are under `bottools-core/src/main/kotlin/com/spartanlabs/bottools/`, and test paths under
`bottools-core/src/test/kotlin/com/spartanlabs/testing/`. The tests are specified in [§8](#8-the-tests).

| File | Change | Stage |
|---|---|---|
| `config/Secret.kt` | new | s1 |
| `config/ConfigProblem.kt` | new | s1 |
| `config/ConfigFailure.kt` | new | s1 |
| `config/ConfigNames.kt` | new | s2 |
| `config/ConfigKey.kt` | new | s2 |
| `config/ConfigInputs.kt` | new | s2 |
| `config/SecretFiles.kt` | new | s2 |
| `config/ConfigValues.kt` | new | s2 |
| `config/Resolution.kt` | new | s2 |
| `config/KeyResolver.kt` | new | s2 |
| `config/ConfigCheck.kt` | new | s2 |
| `config/ConfigReport.kt` | new | s2 |
| `config/ConfigSchema.kt` | new | s2 |
| `config/UnknownNames.kt` | new | s2 |
| `config/NearestName.kt` | new | s2 |
| `logging/CoreEvents.kt` | new | s2 |
| `config/ShardTotal.kt` | new | s3 |
| `config/ShardSelection.kt` | new | s3 |
| `config/CommandRegistration.kt` | new | s3 |
| `config/PrivilegedIntents.kt` | new | s3 |
| `config/BotConfigRules.kt` | new | s3 |
| `config/BotConfigKeys.kt` | new | s3 |
| `config/BotConfig.kt` | new | s3 |
| `config/ConfigProperties.kt` | new | s4 |
| `bottools-core/build.gradle.kts` | the test tasks' block | s4, s5 |
| `bottools-core/api/bottools-core.api` | regenerated | s1, s3 |
| `docs/logging-events.md` | new | s5 |
| `component/bottools/config/SecretTest.kt` | new | s1 |
| `component/bottools/config/ConfigFailureTest.kt` | new | s1 |
| `component/bottools/config/ConfigSchemaTest.kt` | new | s2 |
| `component/bottools/config/ConfigReadTest.kt` | new | s2 |
| `component/bottools/config/ConfigEventsTest.kt` | new | s2 |
| `component/bottools/config/BotConfigTest.kt` | new | s3 |
| `component/bottools/config/BotConfigLoadTest.kt` | new | s3 |
| `component/bottools/config/PrivilegedIntentsTest.kt` | new | s3 |
| `component/bottools/config/ConfigPropertiesTest.kt` | new | s4 |
| `deterministic/bottools/config/ConfigNamesDeterministicTest.kt` | new | s2 |
| `deterministic/bottools/config/BotConfigRulesDeterministicTest.kt` | new | s3 |
| `integration/bottools/config/ConfigFilesIntegrationTest.kt` | new | s4 |
| `gating/bottools/logging/LoggingEventsTableGatingTest.kt` | new | s5 |
| `gating/bottools/config/ConfigGatingTest.kt` | new | s5 |
| `nonfunctional/bottools/config/ConfigPrivacyNonFunctionalTest.kt` | new | s5 |
| `support/bottools/config/ConfigFailures.kt` | new | s2 |
| `component/bottools/logging/LoggingSurfaceTest.kt` | `CoreEvents` in its list of types | s2 |
| `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md` | as [§6.13](#613-readme-changelog-and-contributing) | s6 |
| the phase design, [`../architecture.md`](../architecture.md) | the dated note of [§6.14](#614-the-dated-note-in-the-phase-design) | none; it rides with the change |

The listings below leave KDoc out; [§7](#7-documentation-impact) says what it holds. Their line comments go into the
files. Main source files carry the repository's `//region` import layout. Each listing is a whole file; those of
[§6.1](#61-secret-configproblem-configfailure) to [§6.10](#610-files) are under `config/` unless a path says otherwise.

### 6.1 `Secret`, `ConfigProblem`, `ConfigFailure`

`Secret.kt` (s1). The constant `hashCode` is deliberate, and `equals` compares bytes, so two texts that UTF-8 encodes
alike are equal.

```kotlin
package com.spartanlabs.bottools.config

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.security.MessageDigest
//endregion

public class Secret(private val value: String) {

    public fun expose(): String = value

    override fun equals(other: Any?): Boolean =
        other is Secret && MessageDigest.isEqual(value.toByteArray(), other.value.toByteArray())

    // One hash for every secret: a hash of the value would say something about it.
    override fun hashCode(): Int = 0

    override fun toString(): String = "Secret(***)"
}
```

`ConfigProblem.kt` (s1). The constructor is internal, so an application adds a problem only through a check's report.

```kotlin
package com.spartanlabs.bottools.config

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

public class ConfigProblem internal constructor(
    public val key: String?,
    public val message: String,
) {

    override fun equals(other: Any?): Boolean =
        other is ConfigProblem && key == other.key && message == other.message

    override fun hashCode(): Int = Objects.hash(key, message)

    override fun toString(): String = "ConfigProblem(key=$key, message=$message)"
}
```

`ConfigFailure.kt` (s1). The message is built before the superclass is constructed, by a private top-level function. The
list is a copy that cannot be changed.

```kotlin
package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.BotToolsException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Collections
//endregion

public class ConfigFailure internal constructor(problems: List<ConfigProblem>) : BotToolsException(listing(problems)) {

    public val problems: List<ConfigProblem> = Collections.unmodifiableList(problems.toList())

    override fun equals(other: Any?): Boolean = other is ConfigFailure && problems == other.problems

    override fun hashCode(): Int = problems.hashCode()
}

private fun listing(problems: List<ConfigProblem>): String {
    val heading = if (problems.size == 1) "1 problem" else "${problems.size} problems"
    return problems.joinToString(separator = "", prefix = "The configuration has $heading:") { "\n- ${it.message}" }
}
```

### 6.2 Names

`ConfigNames.kt` (s2). It is the one place a key becomes a variable or a property. `variableForms` is also what the
schema uses to find two keys that one variable would set.

```kotlin
package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
//endregion

internal class ConfigNames(val prefix: String) {

    private val variableStart = "${prefix}_"
    private val propertyStart = "${prefix.lowercase()}."

    init {
        require(PREFIX.matches(prefix)) {
            "The prefix $prefix is not valid: expected words of capital letters and digits joined by single " +
                "underscores, each starting with a letter"
        }
    }

    fun variable(name: String): String = variableStart + variableForm(name)

    fun fileVariable(name: String): String = variableStart + fileVariableForm(name)

    @OptIn(ExperimentalBotToolsApi::class)
    fun variables(key: ConfigKey<*>): List<String> = variableForms(key).map { variableStart + it }

    fun property(name: String): String = propertyStart + name

    fun isVariable(text: String): Boolean = text.startsWith(variableStart, ignoreCase = true)

    fun isProperty(text: String): Boolean = text.startsWith(propertyStart)

    companion object {

        // One segment of a key's name: a letter, then letters and digits, with single hyphens between runs of them.
        //language=RegExp
        private const val SEGMENT = "[a-z][a-z0-9]*(-[a-z0-9]+)*"

        // A key's name: segments joined by dots.
        //language=RegExp
        private val KEY = Regex("$SEGMENT(\\.$SEGMENT)*")

        // A prefix: words of capital letters and digits joined by single underscores, each starting with a letter.
        //language=RegExp
        private val PREFIX = Regex("[A-Z][A-Z0-9]*(_[A-Z][A-Z0-9]*)*")

        fun requireKeyName(name: String) {
            require(KEY.matches(name)) {
                "The key name $name is not valid: expected dot-separated segments of lowercase letters and digits, " +
                    "each starting with a letter, with single hyphens allowed inside a segment"
            }
        }

        @OptIn(ExperimentalBotToolsApi::class)
        fun variableForms(key: ConfigKey<*>): List<String> =
            listOfNotNull(variableForm(key.name), fileVariableForm(key.name).takeIf { key.isSecret })

        private fun variableForm(name: String): String = name.replace('.', '_').replace('-', '_').uppercase()

        private fun fileVariableForm(name: String): String = variableForm(name) + "_FILE"
    }
}
```

### 6.3 Key, inputs, values and report

`ConfigKey.kt` (s2). Equality is identity, which is what lets `ConfigValues` hand a value back in the key's type.

```kotlin
package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.text.TextParser
//endregion

@ExperimentalBotToolsApi
public class ConfigKey<out T : Any> private constructor(
    public val name: String,
    internal val parser: TextParser<T>,
    internal val default: T?,
    internal val isSecret: Boolean,
) {

    init {
        ConfigNames.requireKeyName(name)
    }

    override fun toString(): String = "ConfigKey($name)"

    @ExperimentalBotToolsApi
    public companion object {

        public fun <T : Any> required(name: String, parser: TextParser<T>): ConfigKey<T> =
            ConfigKey(name, parser, default = null, isSecret = false)

        public fun <T : Any> defaulted(name: String, parser: TextParser<T>, default: T): ConfigKey<T> =
            ConfigKey(name, parser, default, isSecret = false)

        public fun secret(name: String): ConfigKey<Secret> = secret(name) { Result.success(Secret(it)) }

        public fun <T : Any> secret(name: String, parser: TextParser<T>): ConfigKey<T> =
            ConfigKey(name, parser, default = null, isSecret = true)

        public fun <T : Any> secret(name: String, parser: TextParser<T>, default: T): ConfigKey<T> =
            ConfigKey(name, parser, default, isSecret = true)
    }
}
```

`ConfigInputs.kt` (s2). Its default `environment` is the process's own, and its default reading function is
`SecretFiles::read`.

```kotlin
package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
//endregion

@ExperimentalBotToolsApi
public class ConfigInputs(
    prefix: String,
    environment: Map<String, String> = System.getenv(),
    properties: Map<String, String> = emptyMap(),
    internal val secretFiles: (path: String) -> Result<String> = SecretFiles::read,
) {

    internal val names: ConfigNames = ConfigNames(prefix)
    internal val environment: Map<String, String> = environment.toMap()
    internal val properties: Map<String, String> = properties.toMap()
}
```

`ConfigValues.kt` (s2). The one unchecked cast of the unit is here; the key that was read is the only way to the value.

```kotlin
package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
//endregion

@ExperimentalBotToolsApi
public class ConfigValues internal constructor(private val values: Map<ConfigKey<*>, Any>) {

    public operator fun <T : Any> get(key: ConfigKey<T>): T {
        val value = requireNotNull(values[key]) { "The key ${key.name} is not one of the keys these values are of" }
        // The value was made by this very key's parser, or is its default: keys compare by identity.
        @Suppress("UNCHECKED_CAST")
        return value as T
    }
}
```

`ConfigReport.kt` (s2). A check's report carries the subject of the value, so the message names where the value came
from.

```kotlin
package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
//endregion

@ExperimentalBotToolsApi
public class ConfigReport internal constructor(private val subjects: Map<ConfigKey<*>, String>) {

    private val found = mutableListOf<ConfigProblem>()

    internal val problems: List<ConfigProblem>
        get() = found

    public fun problem(key: ConfigKey<*>, message: String) {
        val subject = requireNotNull(subjects[key]) { "The key ${key.name} is not one of the keys the check names" }
        found += ConfigProblem(key.name, "$subject is not valid: $message")
    }
}
```

### 6.4 Resolving

`Resolution.kt` (s2). `ConfigSource.field` is the name of the `config.loaded` field that lists the keys of that source,
and the entries' order is the order of the fields.

```kotlin
package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
//endregion

internal enum class ConfigSource(val field: String) {
    ENVIRONMENT("config.from_environment"),
    SECRET_FILE("config.from_secret_file"),
    FILE("config.from_file"),
    DEFAULT("config.from_default"),
}

@OptIn(ExperimentalBotToolsApi::class)
internal sealed interface Resolution {

    class Taken(val key: ConfigKey<*>, val value: Any, val source: ConfigSource, val subject: String) : Resolution

    class Refused(val problem: ConfigProblem) : Resolution
}
```

`KeyResolver.kt` (s2). The order of the `when` branches is the precedence of [§5.4](#54-resolving-one-key). A secret
file loses its trailing line ends only.

```kotlin
package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.failure.ValueFormatException
//endregion

@OptIn(ExperimentalBotToolsApi::class)
internal class KeyResolver(private val inputs: ConfigInputs) {

    private val names = inputs.names

    fun resolve(key: ConfigKey<*>): Resolution {
        val variable = names.variable(key.name)
        val text = inputs.environment[variable].orNullIfBlank()
        val fileVariable = names.fileVariable(key.name)
        val path = if (key.isSecret) inputs.environment[fileVariable].orNullIfBlank() else null
        val property = if (key.isSecret) null else inputs.properties[names.property(key.name)].orNullIfBlank()
        return when {
            text != null && path != null ->
                refused(key, "$variable and $fileVariable are both set: set only one of them")
            path != null -> readFile(key, path.trim(), fileVariable)
            text != null -> parse(key, text.trim(), ConfigSource.ENVIRONMENT, variable)
            property != null ->
                parse(key, property.trim(), ConfigSource.FILE, "${names.property(key.name)} in the properties file")
            key.default != null ->
                Resolution.Taken(key, key.default, ConfigSource.DEFAULT, "$variable is not set, and its default")
            else -> refused(key, missing(key))
        }
    }

    private fun readFile(key: ConfigKey<*>, path: String, fileVariable: String): Resolution =
        attempt { inputs.secretFiles(path) }.fold(
            onSuccess = { text ->
                if (text.isBlank()) {
                    invalid(key, fileVariable, "the path of a file that is not blank")
                } else {
                    // Only the line ends that an editor or a shell leaves go: a space may belong to the secret.
                    parse(key, text.trimEnd('\n', '\r'), ConfigSource.SECRET_FILE, fileVariable)
                }
            },
            onFailure = { invalid(key, fileVariable, expectedBy(it, "the path of a file that can be read")) },
        )

    private fun parse(key: ConfigKey<*>, text: String, source: ConfigSource, subject: String): Resolution =
        attempt { key.parser.parse(text) }.fold(
            onSuccess = { Resolution.Taken(key, it, source, subject) },
            onFailure = { invalid(key, subject, expectedBy(it, "a value the application can read")) },
        )

    private fun missing(key: ConfigKey<*>): String {
        val variable = names.variable(key.name)
        return when {
            key.isSecret ->
                "$variable is not set, and neither is ${names.fileVariable(key.name)}, the path of a file that holds " +
                    "it: a secret is read from the environment only"
            inputs.properties.isEmpty() -> "$variable is not set"
            else -> "$variable is not set, and neither is ${names.property(key.name)} in the properties file"
        }
    }

    private fun invalid(key: ConfigKey<*>, subject: String, expected: String): Resolution =
        refused(key, "$subject is not valid: expected $expected")

    private fun refused(key: ConfigKey<*>, message: String): Resolution =
        Resolution.Refused(ConfigProblem(key.name, message))

    private fun String?.orNullIfBlank(): String? = this?.takeUnless(String::isBlank)

    // The phrase of a failure that keeps the parsers' contract. Any other failure may hold the input, so its text is
    // never used.
    private fun expectedBy(failure: Throwable, otherwise: String): String =
        (failure as? ValueFormatException)?.expected ?: otherwise

    // An application's parser or file reader may break its contract and throw: that is a problem with its key.
    @Suppress("TooGenericExceptionCaught")
    private inline fun <T : Any> attempt(block: () -> Result<T>): Result<T> =
        try {
            block()
        } catch (failure: Exception) {
            Result.failure(failure)
        }
}
```

`ConfigCheck.kt` (s2). A check is given only the keys it names, so it cannot read or report another.

```kotlin
package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
//endregion

@OptIn(ExperimentalBotToolsApi::class)
internal class ConfigCheck(
    private val keys: Set<ConfigKey<*>>,
    private val rule: ConfigReport.(ConfigValues) -> Unit,
) {

    fun problemsIn(taken: Map<ConfigKey<*>, Resolution.Taken>): List<ConfigProblem> {
        val named = taken.filterKeys(keys::contains)
        if (named.size < keys.size) return emptyList()

        val report = ConfigReport(named.mapValues { (_, resolution) -> resolution.subject })
        report.rule(ConfigValues(named.mapValues { (_, resolution) -> resolution.value }))
        return report.problems
    }
}
```

### 6.5 Schema and unknown names

`ConfigSchema.kt` (s2). The `init` block is where two keys that one variable would set are refused, so `of` and `plus`
both meet it. The `EventLog` is a top-level value, so the logger is named after this file.

```kotlin
package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.logging.CoreEvents
import com.spartanlabs.bottools.logging.EventLog
//endregion

@OptIn(ExperimentalBotToolsApi::class)
private val events = EventLog {}

// Room for the names of some two hundred keys; a longer list is cut, as any text field is.
private const val KEY_LIST_MAX_LENGTH = 4096

@ExperimentalBotToolsApi
public class ConfigSchema private constructor(
    internal val keys: List<ConfigKey<*>>,
    private val checks: List<ConfigCheck>,
    internal val reserved: List<String>,
) {

    init {
        val takenBy = mutableMapOf<String, ConfigKey<*>>()
        keys.forEach { key ->
            ConfigNames.variableForms(key).forEach { form ->
                val other = takenBy.put(form, key)
                require(other == null) { "The keys ${other?.name} and ${key.name} are both set by the variable $form" }
            }
        }
    }

    public operator fun plus(other: ConfigSchema): ConfigSchema =
        ConfigSchema(keys + other.keys, checks + other.checks, reserved + other.reserved)

    public fun checking(vararg keys: ConfigKey<*>, rule: ConfigReport.(ConfigValues) -> Unit): ConfigSchema {
        require(keys.isNotEmpty()) { "A check names at least one key" }
        keys.forEach { require(it in this.keys) { "The schema does not hold the key ${it.name} that a check names" } }
        return ConfigSchema(this.keys, checks + ConfigCheck(keys.toSet(), rule), reserved)
    }

    public fun reserving(namespace: String): ConfigSchema {
        ConfigNames.requireKeyName(namespace)
        return ConfigSchema(keys, checks, reserved + namespace)
    }

    public fun read(inputs: ConfigInputs): Result<ConfigValues> {
        val resolutions = keys.map(KeyResolver(inputs)::resolve)
        val taken = resolutions.filterIsInstance<Resolution.Taken>().associateBy { it.key }
        val problems = resolutions.filterIsInstance<Resolution.Refused>().map { it.problem } +
            checks.flatMap { it.problemsIn(taken) }

        UnknownNames(this, inputs).all().forEach(::warnOf)
        logLoaded(inputs.names.prefix, taken.values, problems.size)

        return if (problems.isEmpty()) {
            Result.success(ConfigValues(taken.mapValues { (_, resolution) -> resolution.value }))
        } else {
            Result.failure(ConfigFailure(problems))
        }
    }

    private fun warnOf(unknown: UnknownName) {
        events.warn(CoreEvents.CONFIG_UNKNOWN_KEY, unknown.message) {
            text("config.unknown_name", unknown.name)
            if (unknown.nearest != null) text("config.nearest_name", unknown.nearest)
        }
    }

    private fun logLoaded(prefix: String, taken: Collection<Resolution.Taken>, problems: Int) {
        events.info(CoreEvents.CONFIG_LOADED, "The configuration was read") {
            text("config.prefix", prefix)
            ConfigSource.entries.forEach { source ->
                val from = taken.filter { it.source == source }
                if (from.isNotEmpty()) text(source.field, from.joinToString { it.key.name }, KEY_LIST_MAX_LENGTH)
            }
            count("config.problems", problems)
        }
    }

    @ExperimentalBotToolsApi
    public companion object {

        public fun of(vararg keys: ConfigKey<*>): ConfigSchema = ConfigSchema(keys.toList(), emptyList(), emptyList())
    }
}
```

`UnknownNames.kt` (s2). Variables are compared with the reserved namespaces in upper case, and properties as they are
written.

```kotlin
package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
//endregion

// The message of config.unknown_key for each kind of name.
private const val UNKNOWN_VARIABLE = "An environment variable is no declared key"
private const val UNKNOWN_PROPERTY = "A name in the properties file is no declared key"
private const val SECRET_PROPERTY = "A secret in the properties file is not read"

internal class UnknownName(val name: String, val nearest: String?, val message: String)

@OptIn(ExperimentalBotToolsApi::class)
internal class UnknownNames(private val schema: ConfigSchema, private val inputs: ConfigInputs) {

    private val names = inputs.names

    fun all(): List<UnknownName> = variables() + properties()

    private fun variables(): List<UnknownName> {
        val declared = schema.keys.flatMap(names::variables)
        val reserved = schema.reserved.map(names::variable)
        return inputs.environment.keys
            .filter { names.isVariable(it) && it !in declared && !isWithin(reserved, it.uppercase(), '_') }
            .sorted()
            .map { UnknownName(it, NearestName.of(it, declared), UNKNOWN_VARIABLE) }
    }

    private fun properties(): List<UnknownName> {
        val (secrets, others) = schema.keys.partition { it.isSecret }
        val declared = others.map { names.property(it.name) }
        // The variable each secret is read from, by the name the secret would have in the properties file.
        val variables = secrets.associate { names.property(it.name) to names.variable(it.name) }
        val reserved = schema.reserved.map(names::property)
        return inputs.properties.keys
            .filter { names.isProperty(it) && it !in declared && !isWithin(reserved, it, '.') }
            .sorted()
            .map { name ->
                variables[name]?.let { variable -> UnknownName(name, variable, SECRET_PROPERTY) }
                    ?: UnknownName(name, NearestName.of(name, declared), UNKNOWN_PROPERTY)
            }
    }

    // Whether [name] is one of the [namespaces], or is below one.
    private fun isWithin(namespaces: List<String>, name: String, separator: Char): Boolean =
        namespaces.any { name == it || name.startsWith(it + separator) }
}
```

`NearestName.kt` (s2). `minByOrNull` returns the first of equals, which is the first declared.

```kotlin
package com.spartanlabs.bottools.config

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.math.abs
//endregion

internal object NearestName {

    // Further apart than this, two names are more likely two names than one that was misspelled.
    private const val MAX_EDITS = 2

    fun of(name: String, declared: List<String>): String? {
        val folded = name.lowercase()
        return declared
            // The lengths alone rule most names out, so a very long name costs nothing.
            .filter { abs(it.length - folded.length) <= MAX_EDITS }
            .map { it to edits(folded, it.lowercase()) }
            .filter { (_, edits) -> edits <= MAX_EDITS }
            .minByOrNull { (_, edits) -> edits }
            ?.first
    }

    // The Levenshtein distance: the fewest insertions, deletions and replacements of one character.
    private fun edits(from: String, to: String): Int {
        var row = IntArray(to.length + 1) { it }
        from.forEachIndexed { index, char ->
            val next = IntArray(to.length + 1)
            next[0] = index + 1
            to.forEachIndexed { column, other ->
                val replaced = row[column] + if (char == other) 0 else 1
                next[column + 1] = minOf(replaced, row[column + 1] + 1, next[column] + 1)
            }
            row = next
        }
        return row.last()
    }
}
```

### 6.6 `CoreEvents`

`logging/CoreEvents.kt` (s2). A name is added here only with the code that logs it.

```kotlin
package com.spartanlabs.bottools.logging

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
//endregion

@ExperimentalBotToolsApi
public object CoreEvents : EventCatalogue() {

    public val CONFIG_LOADED: EventName = event("config.loaded")

    public val CONFIG_UNKNOWN_KEY: EventName = event("config.unknown_key")
}
```

### 6.7 The values of the bot

The four files are written in s3. The classes are not `data class`es, so each writes `equals`, `hashCode` and
`toString`.

`ShardTotal.kt`:

```kotlin
package com.spartanlabs.bottools.config

public sealed interface ShardTotal {

    public data object Recommended : ShardTotal

    public class Fixed(public val count: Int) : ShardTotal {

        override fun equals(other: Any?): Boolean = other is Fixed && count == other.count

        override fun hashCode(): Int = count.hashCode()

        override fun toString(): String = "Fixed(count=$count)"
    }
}
```

`ShardSelection.kt`:

```kotlin
package com.spartanlabs.bottools.config

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

public sealed interface ShardSelection {

    public data object All : ShardSelection

    public class Range(public val first: Int, public val last: Int) : ShardSelection {

        override fun equals(other: Any?): Boolean = other is Range && first == other.first && last == other.last

        override fun hashCode(): Int = Objects.hash(first, last)

        override fun toString(): String = "Range(first=$first, last=$last)"
    }
}
```

`CommandRegistration.kt`:

```kotlin
package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.GuildId
//endregion

public sealed interface CommandRegistration {

    public data object Global : CommandRegistration

    public class Guild(public val guild: GuildId) : CommandRegistration {

        override fun equals(other: Any?): Boolean = other is Guild && guild == other.guild

        override fun hashCode(): Int = guild.hashCode()

        override fun toString(): String = "Guild(guild=$guild)"
    }
}
```

`PrivilegedIntents.kt`:

```kotlin
package com.spartanlabs.bottools.config

public object PrivilegedIntents {

    public const val GUILD_MEMBERS: String = "GUILD_MEMBERS"

    public const val GUILD_PRESENCES: String = "GUILD_PRESENCES"

    public const val MESSAGE_CONTENT: String = "MESSAGE_CONTENT"
}
```

### 6.8 Rules and keys

`BotConfigRules.kt` (s3). Each rule returns what was expected, or `null`. `problemsIn` holds the range only to a total
that is itself valid.

```kotlin
package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration
import kotlin.time.Duration.Companion.days
import kotlin.time.Duration.Companion.milliseconds
//endregion

internal object BotConfigRules {

    val TIMEOUTS: ClosedRange<Duration> = 1.milliseconds..1.days

    val PRIVILEGED_INTENTS: Set<String> = linkedSetOf(
        PrivilegedIntents.GUILD_MEMBERS,
        PrivilegedIntents.GUILD_PRESENCES,
        PrivilegedIntents.MESSAGE_CONTENT,
    )

    const val SHARD_TOTAL: String = "auto, or a positive whole number"

    fun token(token: Secret): String? =
        "text with no whitespace".unless(token.expose().run { isNotEmpty() && none(Char::isWhitespace) })

    fun shardTotal(total: ShardTotal): String? = SHARD_TOTAL.unless(total !is ShardTotal.Fixed || total.count > 0)

    fun allowedPrivilegedIntents(names: Set<String>): String? =
        "a list of any of ${PRIVILEGED_INTENTS.joinToString()}".unless(PRIVILEGED_INTENTS.containsAll(names))

    fun timeout(value: Duration): String? =
        "a duration from ${TIMEOUTS.start} to ${TIMEOUTS.endInclusive}".unless(value in TIMEOUTS)

    fun shardSelection(selection: ShardSelection, total: ShardTotal): String? = when (selection) {
        ShardSelection.All -> null
        is ShardSelection.Range -> when (total) {
            ShardTotal.Recommended ->
                "a fixed shard total beside a shard range, and ids from 0 to one below that total, the lower one first"
            is ShardTotal.Fixed ->
                "shard ids from 0 to ${total.count - 1}, the lower one first"
                    .unless(selection.first in 0..selection.last && selection.last < total.count)
        }
    }

    @OptIn(ExperimentalBotToolsApi::class)
    fun problemsIn(config: BotConfig): List<ConfigProblem> = buildList {
        fun hold(key: ConfigKey<*>, expected: String?) {
            if (expected != null) add(ConfigProblem(key.name, "${key.name} is not valid: expected $expected"))
        }
        hold(BotConfigKeys.token, token(config.token))
        val total = shardTotal(config.shardTotal)
        hold(BotConfigKeys.shardTotal, total)
        hold(BotConfigKeys.allowedPrivilegedIntents, allowedPrivilegedIntents(config.allowedPrivilegedIntents))
        hold(BotConfigKeys.shutdownGrace, timeout(config.shutdownGrace))
        hold(BotConfigKeys.cancelTimeout, timeout(config.cancelTimeout))
        hold(BotConfigKeys.jdaShutdownTimeout, timeout(config.jdaShutdownTimeout))
        hold(BotConfigKeys.readyTimeout, timeout(config.readyTimeout))
        // A range is held to a total that is itself valid, as a check of the reader is.
        if (total == null) hold(BotConfigKeys.shardSelection, shardSelection(config.shardSelection, config.shardTotal))
    }

    private fun String.unless(kept: Boolean): String? = if (kept) null else this
}
```

`BotConfigKeys.kt` (s3). The defaults come from a `Builder` whose token is a stand-in that nothing reads. The order of
`ConfigSchema.of` is the order of the problems.

```kotlin
package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.text.CodecSupport
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.bottools.text.TextParser
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration
//endregion

@OptIn(ExperimentalBotToolsApi::class)
internal object BotConfigKeys {

    // The builder is the one home of the defaults. Its token is a stand-in that nothing reads.
    private val defaults = BotConfig.Builder(Secret(""))

    //region The parsers
    private val shardId = TextCodecs.int(0..Int.MAX_VALUE)

    private val tokenText = TextParser { text -> Secret(text).heldTo(BotConfigRules::token) }

    private val shardTotalText = TextParser<ShardTotal> { text ->
        val count = shardId.parse(text).getOrNull()
        when {
            CodecSupport.asciiLowercase(text) == "auto" -> Result.success(ShardTotal.Recommended)
            count != null -> ShardTotal.Fixed(count).heldTo(BotConfigRules::shardTotal)
            else -> CodecSupport.failure(BotConfigRules.SHARD_TOTAL)
        }
    }

    private val shardSelectionText = TextParser<ShardSelection> { text ->
        val ends = text.split('-').map { shardId.parse(it).getOrNull() }
        val first = ends.first()
        val last = ends.last()
        if (ends.size > 2 || first == null || last == null) {
            CodecSupport.failure("two shard ids written first-last, or one shard id")
        } else {
            Result.success(ShardSelection.Range(first, last))
        }
    }

    private val intentsText = TextParser { text ->
        text.split(',')
            .map { item -> named(item.trim()) }
            .toSet()
            .heldTo(BotConfigRules::allowedPrivilegedIntents)
    }

    private val registrationText = TextParser<CommandRegistration> { text ->
        val guild = TextCodecs.guildId.parse(text).getOrNull()
        when {
            CodecSupport.asciiLowercase(text) == "global" -> Result.success(CommandRegistration.Global)
            guild != null -> Result.success(CommandRegistration.Guild(guild))
            else -> CodecSupport.failure("global, or a guild id")
        }
    }

    private val timeoutText: TextParser<Duration> = TextCodecs.duration(BotConfigRules.TIMEOUTS)
    //endregion

    //region The keys
    val token: ConfigKey<Secret> = ConfigKey.secret("token", tokenText)
    val shardTotal: ConfigKey<ShardTotal> = ConfigKey.defaulted("sharding.total", shardTotalText, defaults.shardTotal)
    val shardSelection: ConfigKey<ShardSelection> =
        ConfigKey.defaulted("sharding.range", shardSelectionText, defaults.shardSelection)
    val allowedPrivilegedIntents: ConfigKey<Set<String>> =
        ConfigKey.defaulted("intents.privileged", intentsText, defaults.allowedPrivilegedIntents)
    val barePrefixInGuilds: ConfigKey<Boolean> =
        ConfigKey.defaulted("typed.guild-prefix", TextCodecs.boolean, defaults.barePrefixInGuilds)
    val commandRegistration: ConfigKey<CommandRegistration> =
        ConfigKey.defaulted("commands.registration", registrationText, defaults.commandRegistration)
    val shutdownGrace: ConfigKey<Duration> =
        ConfigKey.defaulted("shutdown.grace", timeoutText, defaults.shutdownGrace)
    val cancelTimeout: ConfigKey<Duration> =
        ConfigKey.defaulted("shutdown.cancel-timeout", timeoutText, defaults.cancelTimeout)
    val jdaShutdownTimeout: ConfigKey<Duration> =
        ConfigKey.defaulted("shutdown.jda-timeout", timeoutText, defaults.jdaShutdownTimeout)
    val readyTimeout: ConfigKey<Duration> =
        ConfigKey.defaulted("startup.ready-timeout", timeoutText, defaults.readyTimeout)
    val jobsEnabled: ConfigKey<Boolean> =
        ConfigKey.defaulted("jobs.enabled", TextCodecs.boolean, defaults.jobsEnabled)
    val eraseOnGuildLeave: ConfigKey<Boolean> =
        ConfigKey.defaulted("erasure.on-guild-leave", TextCodecs.boolean, defaults.eraseOnGuildLeave)
    //endregion

    val schema: ConfigSchema = ConfigSchema.of(
        token, shardTotal, shardSelection, allowedPrivilegedIntents, barePrefixInGuilds, commandRegistration,
        shutdownGrace, cancelTimeout, jdaShutdownTimeout, readyTimeout, jobsEnabled, eraseOnGuildLeave,
    ).checking(shardTotal, shardSelection) { values ->
        val expected = BotConfigRules.shardSelection(values[shardSelection], values[shardTotal])
        if (expected != null) problem(shardSelection, "expected $expected")
    }

    // The library's own spelling of [name] when it names an intent in any ASCII case, else [name] as it is.
    private fun named(name: String): String =
        BotConfigRules.PRIVILEGED_INTENTS
            .find { CodecSupport.asciiLowercase(it) == CodecSupport.asciiLowercase(name) } ?: name

    // This value, or the failure of what [rule] says was expected.
    private fun <T : Any> T.heldTo(rule: (T) -> String?): Result<T> =
        rule(this)?.let { CodecSupport.failure(it) } ?: Result.success(this)
}
```

### 6.9 `BotConfig`

`BotConfig.kt` (s3). `build()` constructs first and judges the finished copy. `from` uses the constructor without the
rules, which a read of `keys` has already applied.

```kotlin
package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Collections
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration
import kotlin.time.Duration.Companion.minutes
import kotlin.time.Duration.Companion.seconds
//endregion

public class BotConfig private constructor(builder: Builder) {

    public val token: Secret = builder.token
    public val shardTotal: ShardTotal = builder.shardTotal
    public val shardSelection: ShardSelection = builder.shardSelection
    public val allowedPrivilegedIntents: Set<String> =
        Collections.unmodifiableSet(builder.allowedPrivilegedIntents.toSet())
    public val barePrefixInGuilds: Boolean = builder.barePrefixInGuilds
    public val commandRegistration: CommandRegistration = builder.commandRegistration
    public val shutdownGrace: Duration = builder.shutdownGrace
    public val cancelTimeout: Duration = builder.cancelTimeout
    public val jdaShutdownTimeout: Duration = builder.jdaShutdownTimeout
    public val readyTimeout: Duration = builder.readyTimeout
    public val jobsEnabled: Boolean = builder.jobsEnabled
    public val eraseOnGuildLeave: Boolean = builder.eraseOnGuildLeave

    // Every property, in the order they are declared: what equals and hashCode compare.
    private val fields: List<Any> = listOf(
        token, shardTotal, shardSelection, allowedPrivilegedIntents, barePrefixInGuilds, commandRegistration,
        shutdownGrace, cancelTimeout, jdaShutdownTimeout, readyTimeout, jobsEnabled, eraseOnGuildLeave,
    )

    override fun equals(other: Any?): Boolean = other is BotConfig && fields == other.fields

    override fun hashCode(): Int = fields.hashCode()

    override fun toString(): String =
        "BotConfig(token=$token, shardTotal=$shardTotal, shardSelection=$shardSelection, " +
            "allowedPrivilegedIntents=$allowedPrivilegedIntents, barePrefixInGuilds=$barePrefixInGuilds, " +
            "commandRegistration=$commandRegistration, shutdownGrace=$shutdownGrace, cancelTimeout=$cancelTimeout, " +
            "jdaShutdownTimeout=$jdaShutdownTimeout, readyTimeout=$readyTimeout, jobsEnabled=$jobsEnabled, " +
            "eraseOnGuildLeave=$eraseOnGuildLeave)"

    public class Builder(public var token: Secret) {

        public var shardTotal: ShardTotal = ShardTotal.Recommended
        public var shardSelection: ShardSelection = ShardSelection.All
        public var allowedPrivilegedIntents: Set<String> = emptySet()
        public var barePrefixInGuilds: Boolean = false
        public var commandRegistration: CommandRegistration = CommandRegistration.Global
        public var shutdownGrace: Duration = 10.seconds
        public var cancelTimeout: Duration = 5.seconds
        public var jdaShutdownTimeout: Duration = 10.seconds
        public var readyTimeout: Duration = 2.minutes
        public var jobsEnabled: Boolean = true
        public var eraseOnGuildLeave: Boolean = false

        public fun build(): Result<BotConfig> {
            // The rules read the finished copy, so a later change of the builder cannot slip past them.
            val config = BotConfig(this)
            val problems = BotConfigRules.problemsIn(config)
            return if (problems.isEmpty()) Result.success(config) else Result.failure(ConfigFailure(problems))
        }
    }

    public companion object {

        @ExperimentalBotToolsApi
        public val keys: ConfigSchema
            get() = BotConfigKeys.schema

        @ExperimentalBotToolsApi
        public fun from(values: ConfigValues): BotConfig = BotConfig(
            Builder(values[BotConfigKeys.token]).apply {
                shardTotal = values[BotConfigKeys.shardTotal]
                shardSelection = values[BotConfigKeys.shardSelection]
                allowedPrivilegedIntents = values[BotConfigKeys.allowedPrivilegedIntents]
                barePrefixInGuilds = values[BotConfigKeys.barePrefixInGuilds]
                commandRegistration = values[BotConfigKeys.commandRegistration]
                shutdownGrace = values[BotConfigKeys.shutdownGrace]
                cancelTimeout = values[BotConfigKeys.cancelTimeout]
                jdaShutdownTimeout = values[BotConfigKeys.jdaShutdownTimeout]
                readyTimeout = values[BotConfigKeys.readyTimeout]
                jobsEnabled = values[BotConfigKeys.jobsEnabled]
                eraseOnGuildLeave = values[BotConfigKeys.eraseOnGuildLeave]
            },
        )

        @OptIn(ExperimentalBotToolsApi::class)
        public fun load(
            prefix: String,
            environment: Map<String, String> = System.getenv(),
            properties: Map<String, String> = emptyMap(),
        ): Result<BotConfig> = keys.read(ConfigInputs(prefix, environment, properties)).map(::from)
    }
}
```

### 6.10 Files

`SecretFiles.kt` (s2). Neither failure holds the path.

```kotlin
package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.NoSuchFileException
import java.nio.file.Path
//endregion

// Written as UTF-8 by some editors before the first character; a part of the encoding, not of the text.
internal const val BYTE_ORDER_MARK: String = "\uFEFF"

internal object SecretFiles {

    // Any Exception counts: a path is what an operator typed, and a file fails in as many ways as its file system.
    @Suppress("TooGenericExceptionCaught")
    fun read(path: String): Result<String> =
        try {
            Result.success(Files.readString(Path.of(path)).removePrefix(BYTE_ORDER_MARK))
        } catch (ignored: NoSuchFileException) {
            Result.failure(ValueFormatException("the path of a file that exists"))
        } catch (ignored: Exception) {
            Result.failure(ValueFormatException("the path of a UTF-8 text file that this process can read"))
        }
}
```

`ConfigProperties.kt` (s4). `BYTE_ORDER_MARK` is the constant of `SecretFiles.kt`. The reader is never closed here.

```kotlin
package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.Reader
import java.nio.file.Files
import java.nio.file.NoSuchFileException
import java.nio.file.Path
import java.util.Properties
//endregion

@ExperimentalBotToolsApi
public object ConfigProperties {

    public fun parse(reader: Reader): Result<Map<String, String>> = parsed("The properties text") { reader.readText() }

    public fun read(path: Path): Result<Map<String, String>> =
        parsed("The properties file $path") { Files.readString(path) }

    // Any Exception counts: a reader is the application's, and a file fails in as many ways as its file system.
    @Suppress("TooGenericExceptionCaught")
    private inline fun parsed(what: String, text: () -> String): Result<Map<String, String>> =
        try {
            val entries = Properties()
            entries.load(text().removePrefix(BYTE_ORDER_MARK).reader())
            Result.success(entries.stringPropertyNames().associateWith(entries::getProperty))
        } catch (ignored: NoSuchFileException) {
            failure("$what does not exist")
        } catch (ignored: IllegalArgumentException) {
            failure("$what holds a \\u escape that is not followed by four hexadecimal digits")
        } catch (ignored: Exception) {
            failure("$what cannot be read as UTF-8 text")
        }

    private fun failure(message: String): Result<Map<String, String>> =
        Result.failure(ConfigFailure(listOf(ConfigProblem(key = null, message))))
}
```

### 6.11 The build file

`bottools-core/build.gradle.kts` gains one block at its end, after `mavenPublishing`. No dependency changes. The final
block (s5):

```kotlin
// What two tests meet outside the module: the operator's table of logging events, which is in the root project's docs/,
// and a variable of the process's own environment.
tasks.withType<Test>().configureEach {
    val root = isolated.rootProject.projectDirectory
    systemProperty("bottools.root.dir", root.asFile.path)
    inputs.file(root.file("docs/logging-events.md"))
        .withPropertyName("loggingEventsTable")
        .withPathSensitivity(PathSensitivity.RELATIVE)
    environment("BOTTOOLS_TEST_TOKEN", "process.token")
}
```

s4 adds the block in this form:

```kotlin
// A test reads a variable of the process's own environment.
tasks.withType<Test>().configureEach {
    environment("BOTTOOLS_TEST_TOKEN", "process.token")
}
```

s5 adds `root`, the system property and the input, and replaces the comment with that of the final block.

### 6.12 The events table

`docs/logging-events.md` (s5), the whole file. `LoggingEventsTableGatingTest` reads the rows under the headings that
start with `| Event |` and `| Field |`, so both headings and the code marks around the names matter.

```markdown
# Logging events

The named events BotTools logs. A record carries the event's name under the key `event.name`, a constant message and the
event's fields as slf4j key-values; the [README](../README.md#logging) says how to print them. Events and fields are
Experimental: they may change incompatibly in a feature release until they graduate.

## Events

| Event | Level | Logged | Fields |
|---|---|---|---|
| `config.loaded` | INFO | once per read of the configuration, with problems or without | `config.prefix`, `config.from_environment`, `config.from_secret_file`, `config.from_file`, `config.from_default`, `config.problems` |
| `config.unknown_key` | WARN | once per name under the prefix that no declared key accounts for, before `config.loaded` | `config.unknown_name`, `config.nearest_name` |

## Fields

| Field | Holds |
|---|---|
| `config.prefix` | the prefix of the read |
| `config.from_environment` | the keys whose value came from an environment variable; left out when there is none |
| `config.from_secret_file` | the keys whose value came from the file a `_FILE` variable names; left out when there is none |
| `config.from_file` | the keys whose value came from the properties file; left out when there is none |
| `config.from_default` | the keys that have their default; left out when there is none |
| `config.problems` | how many problems the read returned; `0` when it succeeded |
| `config.unknown_name` | the name as it was found: an environment variable, or a name in the properties file |
| `config.nearest_name` | the declared name within two edits of it or, for a secret in the properties file, the variable to set; left out when there is neither |
```

### 6.13 README, CHANGELOG and CONTRIBUTING

The README needs this update, because what `bottools-core` holds grows and a consumer configures a bot with it.

**`README.md`, the intro** (s6). Lines 29-31, now:

```markdown
read the paged lists as a `Flow` and are Experimental. Typed settings work over `GuildSettingStore`: a `Setting` holds a key, a
`TextCodec` and an optional default, and `read`, `write`, `readFormatted` and `writeParsed` read and change a guild's value in the
setting's type or as a person's text.
```

become:

```markdown
read the paged lists as a `Flow` and are Experimental. Typed settings work over `GuildSettingStore`: a `Setting` holds a key, a
`TextCodec` and an optional default, and `read`, `write`, `readFormatted` and `writeParsed` read and change a guild's value in the
setting's type or as a person's text. `BotConfig` holds what a bot is started with, read from environment variables and from a
properties file; [Configuring a bot](#configuring-a-bot) has its keys.
```

**`README.md`, a new section.** It goes before `## Logging` (line 42):

````markdown
## Configuring a bot

`BotConfig.load` reads what every bot needs, under a prefix you choose. The bot runtime, which takes a `BotConfig`, arrives in a later
phase.

```kotlin
import com.spartanlabs.bottools.config.BotConfig
import kotlin.system.exitProcess

fun main() {
    val config = BotConfig.load("MYBOT").getOrElse { failure ->
        System.err.println(failure.message)
        exitProcess(1)
    }
}
```

A load that fails lists every problem at once, each with the name to set and never with a value that was read:

```text
The configuration has 2 problems:
- MYBOT_TOKEN is not set, and neither is MYBOT_TOKEN_FILE, the path of a file that holds it: a secret is read from the environment only
- MYBOT_SHUTDOWN_GRACE is not valid: expected a duration from 1ms to 1d
```

| Key | Environment variable | Accepts | Default |
|---|---|---|---|
| `token` | `MYBOT_TOKEN_FILE`, the path of a file that holds it, or `MYBOT_TOKEN` | the bot's token, with no whitespace | none: it is required |
| `sharding.total` | `MYBOT_SHARDING_TOTAL` | how many shards the bot has: `auto`, the number Discord recommends, or a positive whole number | `auto` |
| `sharding.range` | `MYBOT_SHARDING_RANGE` | the shards this process runs, as `first-last` or one id; needs a fixed `sharding.total` | every shard |
| `intents.privileged` | `MYBOT_INTENTS_PRIVILEGED` | the privileged intents the bot may use: a comma-separated list of `GUILD_MEMBERS`, `GUILD_PRESENCES` and `MESSAGE_CONTENT` | none of them |
| `typed.guild-prefix` | `MYBOT_TYPED_GUILD_PREFIX` | whether a message in a server can start a command with the prefix alone, which needs `MESSAGE_CONTENT`: `true` or `false` | `false` |
| `commands.registration` | `MYBOT_COMMANDS_REGISTRATION` | where the slash commands are registered: `global`, or one server's id | `global` |
| `shutdown.grace` | `MYBOT_SHUTDOWN_GRACE` | how long a stop lets running work finish: a duration from `1ms` to `1d` | `10s` |
| `shutdown.cancel-timeout` | `MYBOT_SHUTDOWN_CANCEL_TIMEOUT` | how long it then waits for the work it cancelled: the same | `5s` |
| `shutdown.jda-timeout` | `MYBOT_SHUTDOWN_JDA_TIMEOUT` | how long it waits for JDA to shut down: the same | `10s` |
| `startup.ready-timeout` | `MYBOT_STARTUP_READY_TIMEOUT` | how long a start waits until every shard is ready: the same | `2m` |
| `jobs.enabled` | `MYBOT_JOBS_ENABLED` | whether this process runs the background jobs: `true` or `false` | `true` |
| `erasure.on-guild-leave` | `MYBOT_ERASURE_ON_GUILD_LEAVE` | whether a server's data is erased when the bot leaves it: `true` or `false` | `false` |

The environment wins over a properties file, and the file over the default. A name in the file is the prefix in lower case, a dot and the
key, such as `mybot.shutdown.grace`. A blank value counts as not set. A secret is never read from the file. A name under the prefix that is
no declared key is logged as a warning, [`config.unknown_key`](docs/logging-events.md), and is no problem.

An application declares its own keys, adds them to the library's and reads all of them in one pass, so one failure lists the problems of
both. Put yours under a namespace of your own, as `tracker` is below: a later release can add keys to the library's, and a schema refuses
two keys of one name. This part is Experimental, behind the opt-in `@ExperimentalBotToolsApi`: it may change incompatibly in a feature
release until it graduates.

```kotlin
@file:OptIn(ExperimentalBotToolsApi::class)

import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.config.BotConfig
import com.spartanlabs.bottools.config.ConfigInputs
import com.spartanlabs.bottools.config.ConfigKey
import com.spartanlabs.bottools.config.ConfigProperties
import com.spartanlabs.bottools.config.ConfigSchema
import com.spartanlabs.bottools.config.Secret
import com.spartanlabs.bottools.text.TextCodecs
import java.nio.file.Path

private val dailyCalls = ConfigKey.defaulted("tracker.daily-calls", TextCodecs.int(1..50_000), 2_000)
private val trackerKey = ConfigKey.secret("tracker.key")

class AppConfig(val bot: BotConfig, val dailyCalls: Int, val trackerKey: Secret)

fun load(file: Path): Result<AppConfig> {
    val properties = ConfigProperties.read(file).getOrElse { return Result.failure(it) }
    val schema = BotConfig.keys + ConfigSchema.of(dailyCalls, trackerKey)
    return schema.read(ConfigInputs("MYBOT", properties = properties))
        .map { AppConfig(BotConfig.from(it), it[dailyCalls], it[trackerKey]) }
}
```
````

**`README.md`, the logging section.** Lines 57-58, now:

```markdown
The library logs no event of its own yet. A module or a bot logs its events with the API below. It is Experimental, behind the
opt-in `@ExperimentalBotToolsApi`: it may change incompatibly in a feature release until it graduates.
```

become:

```markdown
[`docs/logging-events.md`](docs/logging-events.md) lists the events BotTools logs. A module or a bot logs its own with the API below,
which is behind the opt-in `@ExperimentalBotToolsApi`. The events and the API are Experimental: they may change incompatibly in a feature
release until they graduate.
```

**`CHANGELOG.md`,** `[Unreleased]` → `### Added`. Two new bullets follow line 105, the end of the bullet on typed
settings:

```markdown
- The configuration of a bot in `bottools-core`, in `com.spartanlabs.bottools.config`. `BotConfig.load` reads twelve
  keys under a prefix the application chooses, from environment variables and from a properties file, and returns every
  problem of the configuration in one `ConfigFailure`: each missing key, each value that is not valid and each pair of
  values that do not fit together, with the name to set and never with a value. `BotConfig.Builder` makes a
  configuration in code and is held to the same rules. The token is a `Secret`, which prints as `Secret(***)`; it is
  read from the file that `…_TOKEN_FILE` names or from `…_TOKEN`, never from the properties file. These are Stable Core,
  with `ConfigProblem`, `ShardTotal`, `ShardSelection`, `CommandRegistration` and the names in `PrivilegedIntents`. The
  reader below it is Experimental: an application declares its own keys with `ConfigKey`, adds them to `BotConfig.keys`
  in a `ConfigSchema`, with checks across keys, and reads all of them in one pass. `ConfigProperties` reads the file.
- The first events that `bottools-core` logs, both Experimental: `config.loaded`, once per read, with the keys by the
  place each value came from, and `config.unknown_key`, a warning for each name under the prefix that is no declared
  key, with the declared name it was probably meant to be. `CoreEvents` holds the names, and `docs/logging-events.md`
  lists each event with its level and its fields. A gating test keeps the table equal to the code.
```

**`CONTRIBUTING.md`.** The rule at lines 19-20 is replaced by:

```markdown
- A named event goes through `EventLog`, with a name from the module's own `EventCatalogue`. An event of `CoreEvents`
  has a row in `docs/logging-events.md`, with its level and its fields; a gating test keeps the table equal to the code.
  A plain diagnostic line goes through a top-level `private val logger`, in a module that declares kotlin-logging and
  slf4j-api as `implementation`.
```

In line 46's cell, the module table's `bottools-core` row, `; the typed settings` becomes
`; the typed settings; the configuration of a bot and its reader`.

### 6.14 The dated note in the phase design

This change adds a dated note to the phase design's [§7.9](../architecture.md#79-configuration), after its paragraph on
the failure model (`../architecture.md:861-864`) and before the sequence diagram. The links are written from
`architecture.md`, so the text is given as it stands there:

```markdown
> **Dated note, 2026-12-25 — what the configuration settles beyond this section**
> ([`72-configuration/plan.md`](72-configuration/plan.md#5-design) §5).
>
> - **A secret key takes a parser and a default like any other key,** beside the plain `ConfigKey.secret(name)`. An
>   application that can run without a secret gives the key a default of its own sealed type. Core ships no optional type.
> - **Each of the four timeouts is from 1 ms to 1 day,** in the reader and in `Builder.build()`. "Finite and positive"
>   would also take a value that no start or stop can use.
> - **The prefix is words of capital letters and digits joined by single underscores,** each starting with a letter. Any
>   other form throws `IllegalArgumentException`, as a wrong schema does.
> - **A secret file is UTF-8 text,** and a byte-order mark at its start is dropped. A problem never holds the path that a
>   `_FILE` variable gives, because the path is the variable's value.
> - **The nearest declared name is a hint only within two edits,** ignoring case.
> - **`config.loaded` also carries the prefix and the number of problems,** and is logged for a read that fails.
> - **A reserved namespace covers its own name and everything below it.** It silences the warning and nothing else.
> - **`ConfigProperties` reads an open reader or a path.** A file that is missing, that is not UTF-8 or that holds a broken
>   escape is a `ConfigFailure` of one problem without a key.
> - **An exception that a check throws leaves `read`.** A check is given values that were already read, so its exception
>   is a fault of the check. "The reader never throws on input" holds for the keys, their parsers and the files.
```

The note is written with this plan and rides with the change; no stage writes it.

### 6.15 The ABI dump and the version

`bottools-core/api/bottools-core.api` is regenerated, never edited by hand. It grows from 631 to 653 lines in s1 and to
769 lines in s3. No landed line changes. The package's classes go in after line 9, between the annotations and
`failure/BotToolsException`, and the validator sorts them by name, so the classes of s3 stand around those of s1. Each
class ends with `}` and an empty line.

The classes of s1, 22 lines:

```text
public final class com/spartanlabs/bottools/config/ConfigFailure : com/spartanlabs/bottools/failure/BotToolsException {
	public fun equals (Ljava/lang/Object;)Z
	public final fun getProblems ()Ljava/util/List;
	public fun hashCode ()I
}

public final class com/spartanlabs/bottools/config/ConfigProblem {
	public fun equals (Ljava/lang/Object;)Z
	public final fun getKey ()Ljava/lang/String;
	public final fun getMessage ()Ljava/lang/String;
	public fun hashCode ()I
	public fun toString ()Ljava/lang/String;
}

public final class com/spartanlabs/bottools/config/Secret {
	public fun <init> (Ljava/lang/String;)V
	public fun equals (Ljava/lang/Object;)Z
	public final fun expose ()Ljava/lang/String;
	public fun hashCode ()I
	public fun toString ()Ljava/lang/String;
}
```

The classes of s3, 116 lines:

```text
public final class com/spartanlabs/bottools/config/BotConfig {
	public static final field Companion Lcom/spartanlabs/bottools/config/BotConfig$Companion;
	public synthetic fun <init> (Lcom/spartanlabs/bottools/config/BotConfig$Builder;Lkotlin/jvm/internal/DefaultConstructorMarker;)V
	public fun equals (Ljava/lang/Object;)Z
	public final fun getAllowedPrivilegedIntents ()Ljava/util/Set;
	public final fun getBarePrefixInGuilds ()Z
	public final fun getCancelTimeout-UwyO8pc ()J
	public final fun getCommandRegistration ()Lcom/spartanlabs/bottools/config/CommandRegistration;
	public final fun getEraseOnGuildLeave ()Z
	public final fun getJdaShutdownTimeout-UwyO8pc ()J
	public final fun getJobsEnabled ()Z
	public final fun getReadyTimeout-UwyO8pc ()J
	public final fun getShardSelection ()Lcom/spartanlabs/bottools/config/ShardSelection;
	public final fun getShardTotal ()Lcom/spartanlabs/bottools/config/ShardTotal;
	public final fun getShutdownGrace-UwyO8pc ()J
	public final fun getToken ()Lcom/spartanlabs/bottools/config/Secret;
	public fun hashCode ()I
	public fun toString ()Ljava/lang/String;
}

public final class com/spartanlabs/bottools/config/BotConfig$Builder {
	public fun <init> (Lcom/spartanlabs/bottools/config/Secret;)V
	public final fun build-d1pmJ48 ()Ljava/lang/Object;
	public final fun getAllowedPrivilegedIntents ()Ljava/util/Set;
	public final fun getBarePrefixInGuilds ()Z
	public final fun getCancelTimeout-UwyO8pc ()J
	public final fun getCommandRegistration ()Lcom/spartanlabs/bottools/config/CommandRegistration;
	public final fun getEraseOnGuildLeave ()Z
	public final fun getJdaShutdownTimeout-UwyO8pc ()J
	public final fun getJobsEnabled ()Z
	public final fun getReadyTimeout-UwyO8pc ()J
	public final fun getShardSelection ()Lcom/spartanlabs/bottools/config/ShardSelection;
	public final fun getShardTotal ()Lcom/spartanlabs/bottools/config/ShardTotal;
	public final fun getShutdownGrace-UwyO8pc ()J
	public final fun getToken ()Lcom/spartanlabs/bottools/config/Secret;
	public final fun setAllowedPrivilegedIntents (Ljava/util/Set;)V
	public final fun setBarePrefixInGuilds (Z)V
	public final fun setCancelTimeout-LRDsOJo (J)V
	public final fun setCommandRegistration (Lcom/spartanlabs/bottools/config/CommandRegistration;)V
	public final fun setEraseOnGuildLeave (Z)V
	public final fun setJdaShutdownTimeout-LRDsOJo (J)V
	public final fun setJobsEnabled (Z)V
	public final fun setReadyTimeout-LRDsOJo (J)V
	public final fun setShardSelection (Lcom/spartanlabs/bottools/config/ShardSelection;)V
	public final fun setShardTotal (Lcom/spartanlabs/bottools/config/ShardTotal;)V
	public final fun setShutdownGrace-LRDsOJo (J)V
	public final fun setToken (Lcom/spartanlabs/bottools/config/Secret;)V
}

public final class com/spartanlabs/bottools/config/BotConfig$Companion {
	public final fun load-0E7RQCE (Ljava/lang/String;Ljava/util/Map;Ljava/util/Map;)Ljava/lang/Object;
	public static synthetic fun load-0E7RQCE$default (Lcom/spartanlabs/bottools/config/BotConfig$Companion;Ljava/lang/String;Ljava/util/Map;Ljava/util/Map;ILjava/lang/Object;)Ljava/lang/Object;
}

public abstract interface class com/spartanlabs/bottools/config/CommandRegistration {
}

public final class com/spartanlabs/bottools/config/CommandRegistration$Global : com/spartanlabs/bottools/config/CommandRegistration {
	public static final field INSTANCE Lcom/spartanlabs/bottools/config/CommandRegistration$Global;
	public fun equals (Ljava/lang/Object;)Z
	public fun hashCode ()I
	public fun toString ()Ljava/lang/String;
}

public final class com/spartanlabs/bottools/config/CommandRegistration$Guild : com/spartanlabs/bottools/config/CommandRegistration {
	public synthetic fun <init> (JLkotlin/jvm/internal/DefaultConstructorMarker;)V
	public fun equals (Ljava/lang/Object;)Z
	public final fun getGuild-KM3gkBc ()J
	public fun hashCode ()I
	public fun toString ()Ljava/lang/String;
}

public final class com/spartanlabs/bottools/config/PrivilegedIntents {
	public static final field GUILD_MEMBERS Ljava/lang/String;
	public static final field GUILD_PRESENCES Ljava/lang/String;
	public static final field INSTANCE Lcom/spartanlabs/bottools/config/PrivilegedIntents;
	public static final field MESSAGE_CONTENT Ljava/lang/String;
}

public abstract interface class com/spartanlabs/bottools/config/ShardSelection {
}

public final class com/spartanlabs/bottools/config/ShardSelection$All : com/spartanlabs/bottools/config/ShardSelection {
	public static final field INSTANCE Lcom/spartanlabs/bottools/config/ShardSelection$All;
	public fun equals (Ljava/lang/Object;)Z
	public fun hashCode ()I
	public fun toString ()Ljava/lang/String;
}

public final class com/spartanlabs/bottools/config/ShardSelection$Range : com/spartanlabs/bottools/config/ShardSelection {
	public fun <init> (II)V
	public fun equals (Ljava/lang/Object;)Z
	public final fun getFirst ()I
	public final fun getLast ()I
	public fun hashCode ()I
	public fun toString ()Ljava/lang/String;
}

public abstract interface class com/spartanlabs/bottools/config/ShardTotal {
}

public final class com/spartanlabs/bottools/config/ShardTotal$Fixed : com/spartanlabs/bottools/config/ShardTotal {
	public fun <init> (I)V
	public fun equals (Ljava/lang/Object;)Z
	public final fun getCount ()I
	public fun hashCode ()I
	public fun toString ()Ljava/lang/String;
}

public final class com/spartanlabs/bottools/config/ShardTotal$Recommended : com/spartanlabs/bottools/config/ShardTotal {
	public static final field INSTANCE Lcom/spartanlabs/bottools/config/ShardTotal$Recommended;
	public fun equals (Ljava/lang/Object;)Z
	public fun hashCode ()I
	public fun toString ()Ljava/lang/String;
}
```

The reader and `CoreEvents` are Experimental and are not in the dump. The version stays `1.0.0-SNAPSHOT`.

---

## 7. Documentation impact

**Level 1.** KDoc on every public and internal declaration; `//region` import groups; the line comments of the listings.
KDoc states what a caller meets, never how it is done, and never names an issue, a unit or a later part. `@param`,
`@return` and `@throws` are accurate, for the handwritten `equals`, `hashCode` and `toString` too. Each Experimental
class says "It is Experimental: it may change incompatibly in a feature release until it graduates." Private
declarations need none.

`reportUndocumented` fails the build on an undocumented public declaration, so companions, data objects and handwritten
members carry KDoc.

**Secret, the failure and the problem.**

| Declaration | What its KDoc states |
|---|---|
| `Secret` | a text that must not be shown, such as a token or an API key: it prints as `Secret(***)`, so a message, a log line or a data class that holds one shows nothing of it. `expose` is the only way to the text. Equality is by the text, compared with `MessageDigest.isEqual`; that is no promise about how long a comparison takes. Every secret has one hash, so a hash says nothing of the text and a large map is not keyed by secrets. The text stays in memory as long as the secret does. Not serializable. Immutable. `@param value` the text, kept as it is, which may be empty |
| `Secret.expose` | `@return` the text as it was given; hand it straight to what needs it, because a text that was taken out is printed and logged like any other |
| `Secret.equals` | equality by the text; `@param other`, `@return` `true` for a `Secret` of the same text |
| `Secret.hashCode` | `@return` one constant for every secret |
| `Secret.toString` | `@return` `Secret(***)`, whatever the text |
| `ConfigProblem` | one thing that is wrong with a configuration, for the operator to put right. Equality is by the key and the message. An application adds its own through a check's `ConfigReport` |
| `ConfigProblem.key` | `@property`: the key it is about, such as `shutdown.grace`, or `null` for a problem of a properties file as a whole |
| `ConfigProblem.message` | `@property`: what is wrong, with the name to set and what was expected; it never holds a value that was read |
| `ConfigProblem.equals`, `hashCode` | by key and message; `@param other`, `@return` |
| `ConfigProblem.toString` | `@return` `ConfigProblem(key=<key>, message=<message>)` |
| `ConfigFailure` | a configuration that cannot be used, with everything that is wrong with it. Its message lists every problem, one to a line, and can be shown to an operator as it is. Equality is by the problems |
| `ConfigFailure.problems` | `@property`: one or more, the keys' in the order they are declared, then the checks'; the list cannot be changed |
| `ConfigFailure.equals`, `hashCode` | by the problems, in their order; `@param other`, `@return` |

**The values of the bot.**

| Declaration | What its KDoc states |
|---|---|
| `ShardTotal` | how many shards the bot has, over all its processes |
| `ShardTotal.Recommended` | the number Discord recommends when the bot starts |
| `ShardTotal.Fixed` | a number of the operator's |
| `ShardTotal.Fixed.count` | `@property`: one or more, which `BotConfig.Builder.build` checks and the constructor does not |
| `ShardTotal.Fixed.equals`, `hashCode`, `toString` | by `count`; `toString` gives `Fixed(count=<count>)`; `@param other`, `@return` |
| `ShardSelection` | which of the bot's shards this process runs |
| `ShardSelection.All` | every one |
| `ShardSelection.Range` | the shards from `first` to `last`; one shard when they are equal; it needs a fixed `ShardTotal` and lies inside it, which `BotConfig.Builder.build` checks and the constructor does not |
| `ShardSelection.Range.first` | `@property`: the lowest shard id, included; the first shard is 0 |
| `ShardSelection.Range.last` | `@property`: the highest shard id, included |
| `ShardSelection.Range.equals`, `hashCode`, `toString` | by `first` and `last`; `toString` gives `Range(first=<first>, last=<last>)`; `@param other`, `@return` |
| `CommandRegistration` | where the bot's slash commands are registered |
| `CommandRegistration.Global` | in every guild |
| `CommandRegistration.Guild` | in one guild, to try commands out |
| `CommandRegistration.Guild.guild` | `@property`: the one guild that gets them |
| `CommandRegistration.Guild.equals`, `hashCode`, `toString` | by `guild`; `toString` gives `Guild(guild=<id>)`; `@param other`, `@return` |
| `PrivilegedIntents` | the names of Discord's privileged gateway intents, those an application has to switch on in Discord's developer portal, as `BotConfig.allowedPrivilegedIntents` holds them: the names of JDA's `GatewayIntent` constants |
| `PrivilegedIntents.GUILD_MEMBERS` | members joining, leaving and changing |
| `PrivilegedIntents.GUILD_PRESENCES` | members' presence |
| `PrivilegedIntents.MESSAGE_CONTENT` | the text of messages |

**`BotConfig`.**

| Declaration | What its KDoc states |
|---|---|
| `BotConfig` | what every bot is started with. One exists only when every rule holds: `load` and `Builder.build` return a `ConfigFailure` otherwise. Equality is by every property. Immutable. `toString` shows every property and masks the token |
| `BotConfig.equals`, `hashCode` | by every property; `@param other`, `@return` |
| `BotConfig.toString` | `@return` every property by name, the token as `Secret(***)` |
| `BotConfig.Builder` | makes a `BotConfig` in code, such as in a test or for a bot that keeps its settings elsewhere. Each property but the token has the default of its key. Not thread-safe. `@property token` the bot's token, which the constructor takes |
| `Builder.build` | `@return` the configuration, or a `ConfigFailure` with every problem, each under its key. The builder can be changed and built again; a configuration that was built does not change with it |
| `BotConfig.Companion` | holds `load`, and `keys` and `from`, which read a configuration together with an application's own keys |
| `BotConfig.keys` | the library's keys with the check across them, to be joined with an application's by `+` and read in one pass; the same schema at every call. A later release can add keys to it, so an application keeps its own under a namespace of its own: `+` throws when one variable would set two keys. Experimental |
| `BotConfig.from` | the configuration in what a read of `keys` took. `@param values`, `@return`, `@throws IllegalArgumentException` when the schema that was read did not hold `keys`. Experimental |
| `BotConfig.load` | reads a bot's configuration. States the names a key has, the order of the places, that a blank value is not set, the two forms of the token, and that one failure holds every problem. The key names, the mapping, the order of the places and the problems it reports are part of its promise. A name counts letter for letter, on Windows too. It logs `config.loaded` once and `config.unknown_key` for each unknown name. It reads the token's file on the calling thread. An application with keys of its own reads them with `keys` in one pass instead. `@param prefix` such as `MYBOT`: words of capital letters and digits joined by single underscores, each starting with a letter; `@param environment` the process's own unless given; `@param properties` as `ConfigProperties` returns them, empty unless given; `@return`; `@throws IllegalArgumentException` for the prefix |

Each property of `BotConfig` carries KDoc with what it decides, its key and its default. Each `var` of `Builder`,
`token` included, carries one line that links to the property.

| Property of `BotConfig` and `var` of `Builder` | Key | Default | What it decides |
|---|---|---|---|
| `token` | `token` | none | the bot's token |
| `shardTotal` | `sharding.total` | `ShardTotal.Recommended` | how many shards the bot has |
| `shardSelection` | `sharding.range` | `ShardSelection.All` | which shards this process runs |
| `allowedPrivilegedIntents` | `intents.privileged` | empty | names of `PrivilegedIntents` the bot may ask Discord for; the set of a `BotConfig` cannot be changed |
| `barePrefixInGuilds` | `typed.guild-prefix` | `false` | whether a message in a guild can start a command with the prefix alone, which needs the `MESSAGE_CONTENT` intent; a mention, and the prefix in a direct message, always can |
| `commandRegistration` | `commands.registration` | `CommandRegistration.Global` | where the slash commands are registered |
| `shutdownGrace` | `shutdown.grace` | 10 s | how long a stop lets running work finish |
| `cancelTimeout` | `shutdown.cancel-timeout` | 5 s | how long it then waits for the work it cancelled |
| `jdaShutdownTimeout` | `shutdown.jda-timeout` | 10 s | how long it waits for JDA to shut down |
| `readyTimeout` | `startup.ready-timeout` | 2 min | how long a start waits until every shard is ready |
| `jobsEnabled` | `jobs.enabled` | `true` | whether this process runs the background jobs |
| `eraseOnGuildLeave` | `erasure.on-guild-leave` | `false` | whether a guild's stored data is erased when the bot leaves it |

**The reader.**

| Declaration | What its KDoc states |
|---|---|
| `ConfigKey` | one key an application declares: its name, how its text is read, and what holds when it is not set. Declare it once and share it: a value is looked up by the key itself, and another key of the same name is another key. `@param T` |
| `ConfigKey.name` | `@property`: the dotted name the key was declared with |
| `ConfigKey.toString` | `@return` `ConfigKey(<name>)` |
| `ConfigKey.Companion` | makes keys: required, defaulted and secret |
| `ConfigKey.required` | a key that must be set. `@param name` dot-separated segments of lowercase letters and digits, each starting with a letter, with single hyphens inside; `@param parser` reads the trimmed text, and its failure's phrase is shown to the operator; `@return`; `@throws IllegalArgumentException` for the name |
| `ConfigKey.defaulted` | a key that has a value when it is not set; `@param name`, `@param parser` as above; `@param default` an immutable value, given as it is and never parsed; `@return`; `@throws` |
| `ConfigKey.secret(name)` | a key whose value is read from the file its `_FILE` variable names or from its variable, never from a properties file; it keeps the text as a `Secret`; `@param`, `@return`, `@throws` |
| `ConfigKey.secret(name, parser)` | as above, read by a parser: its phrase must never hold the text, and its own type must not print it; `@param`, `@return`, `@throws` |
| `ConfigKey.secret(name, parser, default)` | a secret that may be missing, for which the default stands, such as the case of a sealed type; `@param`, `@return`, `@throws` |
| `ConfigSchema` | the keys of one configuration, the checks across them and the namespaces that are not its own. Each function returns a new schema. **Read a prefix once, with one schema that holds every key:** a read warns of each name under the prefix that its schema does not declare |
| `ConfigSchema.Companion` | makes a schema |
| `ConfigSchema.of` | a schema of the keys, in their order; `@param keys`, `@return`; `@throws IllegalArgumentException` when one variable would set two of them, the same key twice included |
| `ConfigSchema.plus` | the keys, checks and namespaces of both, this schema's first; `@param other`, `@return`; `@throws IllegalArgumentException` as `of` |
| `ConfigSchema.checking` | a schema with a rule over the keys it names. The rule runs only when each of them has a value, sees those keys alone and reports through its receiver. An exception it throws leaves `read`. `@param keys`, `@param rule`, `@return`; `@throws IllegalArgumentException` for no key, or one the schema does not hold |
| `ConfigSchema.reserving` | a schema that does not warn of the namespace or of anything below it; a declared key in it is still read. `@param namespace` in the grammar of a key's name, `@return`; `@throws IllegalArgumentException` |
| `ConfigSchema.read` | reads every key, then runs each check, then logs one `config.unknown_key` for each unknown name and one `config.loaded`, with problems or without. It blocks on secret files. `@param inputs`; `@return` the values, or a `ConfigFailure` with every problem; `@throws` what a check throws |
| `ConfigInputs` | where a read takes its values from, all given as values so that a test needs neither an environment nor a file. The maps are copied. `@param prefix` as for `load`; `@param environment`; `@param properties`; `@param secretFiles` gets the path as the variable holds it, trimmed; the default reads a UTF-8 file and drops a byte-order mark. A `ValueFormatException` it fails with is shown by its phrase; anything else it fails with or throws is shown in fixed words; `@throws IllegalArgumentException` for the prefix |
| `ConfigValues` | what a read took, by key |
| `ConfigValues.get` | `@param key`; `@return` the value or the key's default; `@throws IllegalArgumentException` for a key the read, or the check, does not hold |
| `ConfigReport` | what a check reports to; it serves the one run of its check and is not thread-safe |
| `ConfigReport.problem` | `@param key` one the check names; `@param message` follows `<name> is not valid: `, is shown to the operator and must not hold a value; `@throws IllegalArgumentException` for another key |
| `ConfigProperties` | reads Java's properties format; where the file is kept is the application's to say |
| `ConfigProperties.parse` | reads the reader to its end and leaves it open; a later line of the same name wins. `@param reader`; `@return` the names and texts, or a `ConfigFailure` of one problem without a key, which holds no text of the input |
| `ConfigProperties.read` | a UTF-8 file, read in the same way. `@param path`; `@return` as `parse`; the problem names the path and holds no text of the file |
| `CoreEvents` | the names of the events `bottools-core` logs, listed for an operator in `docs/logging-events.md` |
| `CoreEvents.CONFIG_LOADED` | in the form of the README's example: INFO, once per read of the configuration, with problems or without. Fields: `config.prefix`, `config.from_environment`, `config.from_secret_file`, `config.from_file`, `config.from_default`, `config.problems` |
| `CoreEvents.CONFIG_UNKNOWN_KEY` | WARN, once per name under the prefix that no declared key accounts for, before `config.loaded`. Fields: `config.unknown_name`, `config.nearest_name`, left out when there is no hint |

**Internal declarations,** one or two sentences each, with `@param` and `@return` for a function.

| Declaration | What its KDoc states |
|---|---|
| `ConfigNames`, `prefix` | the names a key has under one prefix; `@throws IllegalArgumentException` for a prefix outside its form |
| `ConfigNames.variable`, `fileVariable`, `property` | the environment variable, the `_FILE` variable and the property of a key's name |
| `ConfigNames.variables` | the variables that set a key: one, or two for a secret |
| `ConfigNames.isVariable`, `isProperty` | whether a text is a name under the prefix: a variable in any case, a property in lower case |
| `ConfigNames.Companion` | the grammar of a key's name and the mapping that does not depend on a prefix |
| `ConfigNames.requireKeyName` | `@throws IllegalArgumentException` for a name outside the grammar |
| `ConfigNames.variableForms` | the variables that set a key, without the prefix |
| `ConfigSource`, its entries, `field` | where a value came from, and the `config.loaded` field that lists the keys of that source |
| `Resolution`, `Taken` and its properties, `Refused` and `problem` | what became of one key: its value with the source and the subject of a message, or its problem |
| `KeyResolver`, `resolve` | resolves one key by the precedence of the places |
| `ConfigCheck`, `problemsIn` | one rule over named keys; `@return` nothing when a named key has no value |
| `UnknownName` and its properties | a name no key accounts for, its hint and the warning's message |
| `UnknownNames`, `all` | the unknown names of a read, variables first, each group sorted |
| `NearestName`, `of` | the declared name within two edits, ignoring case, the first declared of equals, or `null` |
| `BYTE_ORDER_MARK` | the mark some editors write before a UTF-8 text |
| `SecretFiles`, `read` | reads a secret file; a failure is a `ValueFormatException` with a fixed phrase and never holds the path |
| `BotConfigRules`, `TIMEOUTS`, `PRIVILEGED_INTENTS`, `SHARD_TOTAL` | the rules of a `BotConfig`, each held once, and their constants |
| `BotConfigRules.token`, `shardTotal`, `allowedPrivilegedIntents`, `timeout`, `shardSelection` | `@return` what was expected, or `null` when the value holds |
| `BotConfigRules.problemsIn` | every broken rule of a configuration, in the order of its fields, the range last |
| `BotConfigKeys`, its twelve keys, `schema` | the library's keys, the parsers behind them and the check across them |

The internal members that are parameters or constructor properties (`ConfigKey.parser`, `default`, `isSecret`;
`ConfigSchema.keys`, `reserved`; `ConfigInputs.names`, `environment`, `properties`, `secretFiles`;
`ConfigReport.problems`) are documented where they are declared, in a line each.

**Landed KDoc that stays true and needs no change.** No sentence of these is made false.

- `EventCatalogue`: `CoreEvents` is a module's one `object`, and each constant's KDoc states level, moment and fields.
- `EventName`: its two examples, `config.loaded` and `config.unknown_key`, are now logged.
- `EventLog`: the reader uses it as it says, from a top-level value.
- `TextParser`: a key that takes a supplied codec reads the same spellings as a setting of that type. The reader also
  stays safe against a parser that breaks the contract.
- `ValueFormatException`: every phrase of the library is free of the input.
- `BotToolsException`: a `ConfigFailure`'s message holds names, phrases and the path the application chose. The "key's
  text" that no message holds is that of a plugin's key-value entry.

**Level 2.** The API reference gains the page of the package `config` and `CoreEvents` in `logging`.
`reportUndocumented` and `failOnWarning` apply, so every link in a KDoc resolves.

**Level 3.** `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md` ([§6.13](#613-readme-changelog-and-contributing));
`docs/logging-events.md` ([§6.12](#612-the-events-table)); this plan; and the dated note of
[§6.14](#614-the-dated-note-in-the-phase-design).

**Level 4.** The boards are generated; none is edited by hand.

---

## 8. The tests

- Tests are under `com.spartanlabs.testing.<set>.bottools.config`; the test of the table is under
  `com.spartanlabs.testing.gating.bottools.logging`.
- Shared support is under `com.spartanlabs.testing.support.bottools.config`.
- JUnit 5 through `kotlin.test`, and JUnit's `@TempDir` in the integration class. No test uses MockK; the parsers and
  reading functions that a test needs are written by hand. Nothing suspends, so no case uses `runTest`.
- A class that meets an Experimental declaration opts in to `ExperimentalBotToolsApi`.
- Imports follow the repository's region layout, with no wildcard import. Lines have at most 120 characters.
- Each class has a KDoc that opens with its set's name.
- No destructuring has more than three parts and no `it` is shadowed, which detekt reports. A value that is not used is
  asserted with `assertTrue(….isSuccess)`, because the compiler warns of an unused `getOrThrow()`.
- A table's rows are told apart by a `toString` or by the assertion's message.
- No test value looks like a real credential: `a.token`, `t` and `sentinel-Zx9`, none of which the secret scan's rules
  match.
- The case that changes the default locale restores it.
- In the tables, a text in quotes is a Kotlin string literal, escapes included.

### 8.1 Shared support

**`support/bottools/config/ConfigFailures.kt`** (s2):

```kotlin
package com.spartanlabs.testing.support.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.config.ConfigFailure
import com.spartanlabs.bottools.config.ConfigProblem
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertIs
//endregion

/** The prefix the configuration tests read under. */
internal const val PREFIX: String = "BOT"

/** The problems of the [ConfigFailure] this result holds; the test fails when it holds anything else. */
internal fun Result<*>.problems(): List<ConfigProblem> = assertIs<ConfigFailure>(exceptionOrNull()).problems

/** The messages of [problems], in their order. */
internal fun Result<*>.messages(): List<String> = problems().map { it.message }
```

### 8.2 Component set

Nine classes in `component/bottools/config/`, 53 cases.

#### `SecretTest` (4 cases, s1)

KDoc: "Component tests - [Secret]: it gives its text back, is equal by the text, has one hash and one printed text, and
is neither a text nor serializable."

| Case | Does | Asserts |
|---|---|---|
| `expose gives the text back as it was given` | wraps each of `""`, `" a b\n"` and `"sentinel-Zx9"` | `expose()` is the text |
| `secrets are equal by their text` | compares `Secret("a")` with `Secret("a")`, `Secret("b")`, `Secret("aa")` and the string `"a"` | equal to the first; not equal to the second and third; `equals("a")` is `false` |
| `every secret has one hash and one printed text` | hashes `Secret("a")` and `Secret("b")`; prints `Secret("a")` and `Secret("")` | the hashes are equal; both print `Secret(***)` |
| `a secret is no text and cannot be serialized` | asks `CharSequence` and `java.io.Serializable` whether each `isAssignableFrom(Secret::class.java)` | `false` for both |

#### `ConfigFailureTest` (4 cases, s1)

KDoc: "Component tests - [ConfigFailure] and [ConfigProblem]: the message lists every problem, both are equal by their
content, and the list cannot be changed."

The class holds `first = ConfigProblem("a", "BOT_A is not set")` and
`second = ConfigProblem(null, "The properties file x does not exist")`.

| Case | Does | Asserts |
|---|---|---|
| `the message lists every problem on a line of its own` | makes a failure of `first`, and one of `first` and `second` | the messages are `"The configuration has 1 problem:\n- BOT_A is not set"` and `"The configuration has 2 problems:\n- BOT_A is not set\n- The properties file x does not exist"` |
| `failures are equal by their problems, in order` | compares failures of the same and of swapped problems | two of `first, second` are equal; two of `first` have one hash; `first, second` is not equal to `second, first` |
| `problems are equal by key and message` | compares `first` with problems of the same content, of key `"b"` and of message `"BOT_B is not set"`; prints it | equal, with one hash, to the same content; not equal to the other two; prints `ConfigProblem(key=a, message=BOT_A is not set)` |
| `the problems cannot be changed` | makes a failure from a mutable list of `first`, then adds `second` to that list | `problems` is `[first]`; adding to `problems` as a `MutableList` throws `UnsupportedOperationException` |

#### `ConfigSchemaTest` (9 cases, s2)

KDoc: "Component tests - [ConfigSchema]: it refuses keys that one variable would set and names outside the grammar,
orders the problems, runs its checks and hands each value back by its key."

The class holds `asIs = TextParser { Result.success(it) }`; `key(name)`, which is `ConfigKey.required(name, asIs)`; and
`inputs(environment, properties)`, both empty unless given, which is
`ConfigInputs("BOT", environment, properties) { Result.success("s") }`.

| Case | Does | Asserts |
|---|---|---|
| `two keys that one variable would set throw` | for the pairs `key("a.b"), key("a-b")`; `key("a"), key("a")`; `ConfigKey.secret("a"), key("a.file")`; `key("a-file"), ConfigKey.secret("a")`: makes `ConfigSchema.of` both, and `of` the first `+ of` the second. Then `ConfigSchema.of(key("a"), key("a.file"))` | each of the eight throws `IllegalArgumentException`, with `The keys a.b and a-b are both set by the variable A_B`, `The keys a and a are both set by the variable A`, `The keys a and a.file are both set by the variable A_FILE` and `The keys a-file and a are both set by the variable A_FILE`; the last schema is made |
| `a key's name and a reserved namespace are in the grammar` | gives each of `""`, `"A"`, `"a."`, `".a"`, `"a..b"`, `"a_b"`, `"a-"`, `"-a"`, `"a--b"`, `"1a"`, `"a.1b"`, `"a b"`, `"\u00E4"` and `"a\n"` to `required`, `defaulted`, `secret` and `ConfigSchema.of().reserving`; prints `key(name)` for `a`, `a1`, `a.b`, `a-1`, `a-b.c-d` and `shutdown.cancel-timeout` | each refused name throws `IllegalArgumentException` all four times; each accepted key prints `ConfigKey(<name>)` |
| `problems come in the order of the keys, then of the checks` | with required keys `a` to `d`: `of(a, b)` with a check on `b` that reports `first`, plus `of(c, d)` with a check on `d` that reports `second` and `third`; reads `BOT_B=1`, `BOT_D=1` | the messages are `BOT_A is not set`, `BOT_C is not set`, `BOT_B is not valid: first`, `BOT_D is not valid: second`, `BOT_D is not valid: third` |
| `a check runs only when every key it names has a value` | `a` required, `b` defaulted `"x"`; a check on both adds `it[a] + it[b]` to a list; reads nothing, then `BOT_A=1` | the first read's problem keys are `["a"]` and the list is empty; the second succeeds and the list is `["1x"]` |
| `a check's problem names the place of the value` | `a` and `b` required, `c` defaulted `"x"`, `d` and `e` secret; one check on all five reports `it is taken` on each; reads `BOT_A=1`, `BOT_D=1`, `BOT_E_FILE=p` and the property `bot.b=1` | the messages are `BOT_A is not valid: it is taken`, `bot.b in the properties file is not valid: it is taken`, `BOT_C is not set, and its default is not valid: it is taken`, `BOT_D is not valid: it is taken`, `BOT_E_FILE is not valid: it is taken` |
| `a check sees and reports the keys it names only` | `a` and `b` required, both set; a check on `a` that reads `it[b]`, and one that reports on `b`; `of(a).checking(b) { }`; `of(a).checking { }`; a check on `a` that calls `error("x")` | the two reads and the two `checking` calls throw `IllegalArgumentException`; the last read throws `IllegalStateException` |
| `values are taken by the very key that was read` | reads `required("a", TextCodecs.int(1..9))` from `BOT_A=7` | `values[a]` is 7; `values[key("a")]` and `values[key("b")]` throw `IllegalArgumentException` |
| `a schema is not changed by what is made from it` | from `of(a)` makes, and drops, `checking(a) { problem(a, "x") }`, `reserving("x")` and `+ of(key("b"))`; reads `BOT_A=1` | the read of the first schema succeeds |
| `the inputs are copied` | makes inputs from a mutable map of `BOT_A=1`, clears the map, reads | `values[a]` is `1` |

#### `ConfigReadTest` (11 cases, s2)

KDoc: "Component tests - [ConfigSchema.read] of one key: where its value comes from, how the text is taken, and what a
problem says."

The class holds `asIs`; `plain = ConfigKey.required("a.key", asIs)`; `secret = ConfigKey.secret("a.secret")`; and a
helper `read(key, environment, properties, files)`, the maps empty and `files = { error("no file is read") }` unless
given, that returns `ConfigSchema.of(key).read(ConfigInputs("BOT", environment, properties, files)).map { it[key] }`.

| Case | Does | Asserts |
|---|---|---|
| `the environment wins over the properties file, and both over the default` | a key `a.key` defaulted `"default"`; reads `BOT_A_KEY=environment` with `bot.a.key=file`, then the property alone, then nothing | `environment`, `file`, `default` |
| `a blank value is not set` | for each blank `""`, `" "`, `"\t\n"`: `plain` with a blank variable and `bot.a.key=file`; `plain` with both blank; `secret` with `BOT_A_SECRET=s` and a blank `_FILE`; `secret` with a blank variable, `BOT_A_SECRET_FILE=p` and a file of `s` | `file`; the message `BOT_A_KEY is not set, and neither is bot.a.key in the properties file`; `Secret("s")`; `Secret("s")` |
| `values are trimmed` | `plain` from `" a b\t"` in the environment and from `" a b "` in the properties; `secret` from `" a b\n"` | `a b`, `a b`, `Secret("a b")` |
| `a secret from a file loses its trailing line ends only` | reads `secret` from a file of each text: `"s"`, `"s\n"`, `"s\r\n"`, `"s\n\r\n"`, `" s \n"`, `"\ns"`, `"s\nt\n"` | `Secret` of, in order, `"s"`, `"s"`, `"s"`, `"s"`, `" s "`, `"\ns"`, `"s\nt"` |
| `the file a secret's variable names is read once, by its trimmed path` | `BOT_A_SECRET_FILE` is `" /run/secrets/a \n"`; the function records each path | the paths are `["/run/secrets/a"]` |
| `a missing value is a problem that names every place it could be in` | `plain` with nothing; `plain` with the property `other=x`; `secret` with the property `bot.a.secret=s` | `BOT_A_KEY is not set`; `BOT_A_KEY is not set, and neither is bot.a.key in the properties file`; `BOT_A_SECRET is not set, and neither is BOT_A_SECRET_FILE, the path of a file that holds it: a secret is read from the environment only` |
| `a secret set in both forms is a problem that names both` | `BOT_A_SECRET=s` and `BOT_A_SECRET_FILE=p` | `BOT_A_SECRET and BOT_A_SECRET_FILE are both set: set only one of them`, and no file is read |
| `a secret file that cannot be used is a problem` | `BOT_A_SECRET_FILE=p` with a file of `""`, `" "` and `"\r\n"`; a function that fails with `ValueFormatException("a phrase")`, one that fails with `IOException("p")` and one that throws it | each message is `BOT_A_SECRET_FILE is not valid: expected ` and then `the path of a file that is not blank` (three times), `a phrase`, `the path of a file that can be read`, `the path of a file that can be read` |
| `a value that does not parse is a problem in the words of the parser's phrase` | `a.key` as a `TextParser<Int>` over `BOT_A_KEY=x`: one fails with `ValueFormatException("a number")`, one fails with `NumberFormatException(input)`, one throws it; then the first over the property `bot.a.key=x` | `BOT_A_KEY is not valid: expected a number`; twice `BOT_A_KEY is not valid: expected a value the application can read`; `bot.a.key in the properties file is not valid: expected a number` |
| `a secret key takes a parser and a default like any other key` | `none = Any()`; `secret("a.secret", TextParser<Any> { Result.success("read $it") }, none)` unset, then from `BOT_A_SECRET=s`; the form without a default from the same; the first from `BOT_A_SECRET_FILE=p` with a file of `""` | the same instance `none`; `read s`; `read s`; `BOT_A_SECRET_FILE is not valid: expected the path of a file that is not blank` |
| `a file variable of a key that is no secret is not read` | `plain` with `BOT_A_KEY_FILE=p` | `BOT_A_KEY is not set`, and no file is read |

#### `ConfigEventsTest` (7 cases, s2)

KDoc: "Component tests - the events of a read: what `config.loaded` carries, and which names `config.unknown_key` warns
of."

The class holds `asIs`; `records(schema, environment, properties)`, which is `captureEvents` around
`schema.read(ConfigInputs("BOT", environment, properties) { Result.success("s") })`; and
`unknown(schema, environment, properties)`, which drops the last record and maps each other one to a `Triple` of its
message, its `config.unknown_name` and its `config.nearest_name`.

"The two-key schema" is `ConfigSchema.of(ConfigKey.secret("token"), ConfigKey.defaulted("jobs.enabled", asIs, "x"))`.
"Each name set" means a map that gives every listed name the value `x`.

| Case | Does | Asserts |
|---|---|---|
| `a read logs the keys by the place their values came from` | keys `a` and `b` secret, `c` and `d` required, `e` defaulted `"x"`, `f` required; reads `BOT_A=1`, `BOT_B_FILE=p`, `BOT_C=1`, `BOT_F=1` and the property `bot.d=1` | one record: INFO, `The configuration was read`, logger `com.spartanlabs.bottools.config.ConfigSchema`, fields in order `event.name`=`config.loaded`, `config.prefix`=`BOT`, `config.from_environment`=`a, c, f`, `config.from_secret_file`=`b`, `config.from_file`=`d`, `config.from_default`=`e`, `config.problems`=`0L` |
| `a read with problems is logged too, without the keys that have no value` | `a` and `b` required, `c` secret, a check on `a` that reports `x`; reads `BOT_A=1` | one record, fields in order `event.name`=`config.loaded`, `config.prefix`=`BOT`, `config.from_environment`=`a`, `config.problems`=`3L` |
| `a long list of keys is not cut at the length of other texts` | 60 keys `(1..60).map { "a-rather-long-name.of-a-key-$it" }`, each defaulted `"x"` | `config.from_default` is the names' `joinToString()` |
| `an unknown variable is warned of with the nearest declared one` | the two-key schema; each name set of `BOT_TOKN`, `bot_token`, `BOT_TOKEN_FILES`, `BOT_COLOUR`, `Bot_Jobs_Enabled`, `OTHER_TOKEN`, `BOT`, `BOTTOKEN` | the warnings, each `An environment variable is no declared key`, are in order `BOT_COLOUR` with no hint, `BOT_TOKEN_FILES` → `BOT_TOKEN_FILE`, `BOT_TOKN` → `BOT_TOKEN`, `Bot_Jobs_Enabled` → `BOT_JOBS_ENABLED`, `bot_token` → `BOT_TOKEN`; every record but the last is WARN |
| `an unknown name in the properties file is warned of, and a secret's name in its own words` | the two-key schema; each name set, as properties, of `bot.token`, `bot.token.file`, `bot.jobs.enable`, `bot.jobs.Enabled`, `BOT.x`, `other.x`, `bot` | in order: `bot.jobs.Enabled` → `bot.jobs.enabled` and `bot.jobs.enable` → `bot.jobs.enabled`, each `A name in the properties file is no declared key`; `bot.token` → `BOT_TOKEN`, `A secret in the properties file is not read`; `bot.token.file` with no hint, `A name in the properties file is no declared key` |
| `a reserved namespace is not warned of, and a declared key in it is still read` | `key = required("feed.hosts")`; schema `(of(key) + of().reserving("feed")).reserving("web-ui")`; each name set of `BOT_FEED`, `BOT_FEED_X`, `bot_feed_y`, `BOT_FEEDS`, `BOT_FEED_HOSTS`, `BOT_WEB_UI`, `BOT_WEB_UI_PORT`, `BOT_WEB`; then `BOT_FEED_HOSTS=x` with each name set, as properties, of `bot.feed`, `bot.feed.x`, `bot.feeds`, `bot.web-ui.x`, `bot.web` | the unknown names of the first are `BOT_FEEDS`, `BOT_WEB`; of the second `bot.feeds`, `bot.web`; a read of the first environment gives `x` for `key` |
| `the warnings come before the read's own event, variables first` | `required("a")`; reads `BOT_X=x` and the property `bot.y=y` | the events are `config.unknown_key`, `config.unknown_key`, `config.loaded`; the unknown names are `BOT_X`, `bot.y` |

#### `BotConfigTest` (7 cases, s3)

KDoc: "Component tests - [BotConfig] made in code: its defaults, its equality and printed text, the rules of `build` and
the values it holds."

A helper `built(change)` is `BotConfig.Builder(Secret("a.token")).apply(change).build().getOrThrow()`, the change doing
nothing unless given. "The twelve changes" are a list of builder blocks, in this order:
`token = Secret("another.token")`; `shardTotal = Fixed(1)`; `shardTotal = Fixed(2)` with `shardSelection = Range(0, 1)`;
`allowedPrivilegedIntents = setOf(GUILD_MEMBERS)`; `barePrefixInGuilds = true`;
`commandRegistration = Guild(GuildId(7))`; `shutdownGrace = 1.seconds`; `cancelTimeout = 1.seconds`;
`jdaShutdownTimeout = 1.seconds`; `readyTimeout = 1.seconds`; `jobsEnabled = false`; `eraseOnGuildLeave = true`.

| Case | Does | Asserts |
|---|---|---|
| `every field but the token has a default` | `built()` | `token.expose()` is `a.token`; `Recommended`; `All`; an empty set; `false`; `Global`; `10.seconds`; `5.seconds`; `10.seconds`; `2.minutes`; `true`; `false` |
| `configurations are equal when every field is` | builds each of the twelve changes twice, and `built()` | each pair is equal with one hash; a set of the twelve and `built()` has 13 elements; `built { shardTotal = Fixed(2) }` is not equal to the third change's |
| `the printed text shows every field and masks the token` | builds `Fixed(4)`, `Range(0, 1)`, `{GUILD_MEMBERS}`, `Guild(GuildId(7))` | `toString()` is `BotConfig(token=Secret(***), shardTotal=Fixed(count=4), shardSelection=Range(first=0, last=1), allowedPrivilegedIntents=[GUILD_MEMBERS], barePrefixInGuilds=false, commandRegistration=Guild(guild=7), shutdownGrace=10s, cancelTimeout=5s, jdaShutdownTimeout=10s, readyTimeout=2m, jobsEnabled=true, eraseOnGuildLeave=false)` |
| `a build reports every rule that is broken, in the order of the fields` | `Builder(Secret(""))` with `Fixed(0)`, `Range(3, 1)`, `{"guild_members"}`, `shutdownGrace = Duration.ZERO`, `cancelTimeout = (-1).seconds`, `jdaShutdownTimeout = Duration.INFINITE`, `readyTimeout = 2.days` | the messages are `token is not valid: expected text with no whitespace`; `sharding.total is not valid: expected auto, or a positive whole number`; `intents.privileged is not valid: expected a list of any of GUILD_MEMBERS, GUILD_PRESENCES, MESSAGE_CONTENT`; then `shutdown.grace`, `shutdown.cancel-timeout`, `shutdown.jda-timeout` and `startup.ready-timeout`, each followed by ` is not valid: expected a duration from 1ms to 1d` |
| `a range is held to a total that is itself valid` | builds with `Secret("t")`: `Recommended` with `Range(0, 1)`, and `Fixed(4)` with `Range(1, 4)` | `sharding.range is not valid: expected a fixed shard total beside a shard range, and ids from 0 to one below that total, the lower one first`; `sharding.range is not valid: expected shard ids from 0 to 3, the lower one first` |
| `a configuration keeps what the builder held when it was built` | builds with a mutable set of `GUILD_MEMBERS`, `MESSAGE_CONTENT`; then sets `jobsEnabled = false` and clears the set | the configuration still has `jobsEnabled` `true` and both intents; `clear()` on its set, as a `MutableSet`, throws `UnsupportedOperationException`; a second `build()` has `jobsEnabled` `false` |
| `the sealed values are equal by what they hold` | lists `Recommended`, `Fixed(1)`, `Fixed(2)`, `All`, `Range(1, 2)`, `Range(1, 3)`, `Range(2, 2)`, `Global`, `Guild(GuildId(1))`, `Guild(GuildId(2))` | a set of them has ten elements; they print `Recommended`, `Fixed(count=1)`, `Fixed(count=2)`, `All`, `Range(first=1, last=2)`, `Range(first=1, last=3)`, `Range(first=2, last=2)`, `Global`, `Guild(guild=1)`, `Guild(guild=2)`; two of `Fixed(2)`, of `Range(1, 2)` and of `Guild(GuildId(1))` are equal with one hash |

#### `BotConfigLoadTest` (7 cases, s3)

KDoc: "Component tests - [BotConfig.load] and [BotConfig.from]: each key by each of its names, what each key accepts and
refuses, and the prefix."

A private class `Case(variable, property, text, change)` holds one reading of one key:

| Variable | Property | Text | Expected change of the builder |
|---|---|---|---|
| `BOT_SHARDING_TOTAL` | `bot.sharding.total` | `16` | `shardTotal = Fixed(16)` |
| `BOT_SHARDING_TOTAL` | `bot.sharding.total` | `AUTO` | none |
| `BOT_INTENTS_PRIVILEGED` | `bot.intents.privileged` | `Guild_Members, GUILD_PRESENCES,message_content,GUILD_MEMBERS` | `allowedPrivilegedIntents` = the three constants |
| `BOT_TYPED_GUILD_PREFIX` | `bot.typed.guild-prefix` | `yes` | `barePrefixInGuilds = true` |
| `BOT_COMMANDS_REGISTRATION` | `bot.commands.registration` | `42` | `commandRegistration = Guild(GuildId(42))` |
| `BOT_COMMANDS_REGISTRATION` | `bot.commands.registration` | `Global` | none |
| `BOT_SHUTDOWN_GRACE` | `bot.shutdown.grace` | `1m` | `shutdownGrace = 1.minutes` |
| `BOT_SHUTDOWN_CANCEL_TIMEOUT` | `bot.shutdown.cancel-timeout` | `1ms` | `cancelTimeout = 1.milliseconds` |
| `BOT_SHUTDOWN_JDA_TIMEOUT` | `bot.shutdown.jda-timeout` | `PT30S` | `jdaShutdownTimeout = 30.seconds` |
| `BOT_STARTUP_READY_TIMEOUT` | `bot.startup.ready-timeout` | `1d` | `readyTimeout = 1.days` |
| `BOT_JOBS_ENABLED` | `bot.jobs.enabled` | `off` | `jobsEnabled = false` |
| `BOT_ERASURE_ON_GUILD_LEAVE` | `bot.erasure.on-guild-leave` | `true` | `eraseOnGuildLeave = true` |

The refusals, each a variable `BOT_<name>`, the texts and the phrase:

| `<name>` | Texts | Phrase |
|---|---|---|
| `TOKEN` | `"a b"`, `"a\tb"`, `"a\u00A0b"` | `text with no whitespace` |
| `SHARDING_TOTAL` | `"0"`, `"-1"`, `"1.5"`, `"many"`, `"2147483648"`, `"aut\u00F6"` | `auto, or a positive whole number` |
| `SHARDING_RANGE` | `"1-"`, `"-1"`, `"1-2-3"`, `"a"`, `"1..2"`, `"0\u20133"` | `two shard ids written first-last, or one shard id` |
| `INTENTS_PRIVILEGED` | `"GUILD_BANS"`, `"GUILD_MEMBERS,"`, `"GUILD_MEMBERS;MESSAGE_CONTENT"`, `"gu\u0131ld_members"` | `a list of any of GUILD_MEMBERS, GUILD_PRESENCES, MESSAGE_CONTENT` |
| `TYPED_GUILD_PREFIX` | `"maybe"` | `true or false` |
| `COMMANDS_REGISTRATION` | `"0"`, `"everywhere"`, `"-1"` | `global, or a guild id` |
| `SHUTDOWN_GRACE` | `"0s"`, `"-1s"`, `"Infinity"`, `"10"`, `"999us"`, `"1d 1ms"` | `a duration from 1ms to 1d` |
| `SHUTDOWN_CANCEL_TIMEOUT` | `"soon"` | `a duration from 1ms to 1d` |
| `SHUTDOWN_JDA_TIMEOUT` | `"soon"` | `a duration from 1ms to 1d` |
| `STARTUP_READY_TIMEOUT` | `"soon"` | `a duration from 1ms to 1d` |
| `JOBS_ENABLED` | `"2"` | `true or false` |
| `ERASURE_ON_GUILD_LEAVE` | `"2"` | `true or false` |

| Case | Does | Asserts |
|---|---|---|
| `each key is read by its variable and by its property name` | for each `Case`: expects `Builder(Secret("t"))` with its change, built; loads prefix `BOT` with `BOT_TOKEN=t` and the variable, then with `BOT_TOKEN=t` and the property | both loads equal the expected configuration |
| `a shard range is read with its total` | loads `BOT_TOKEN=t`, the property `bot.sharding.total=4` and `BOT_SHARDING_RANGE` of `"0-3"`, `"2"`, `" 1 - 2 "` | `Range(0, 3)`, `Range(2, 2)`, `Range(1, 2)` |
| `a load with a token alone is a build with a token alone` | loads `BOT_TOKEN=" t "` | the `Result` equals `BotConfig.Builder(Secret("t")).build()` |
| `each key says what it expects` | for each text of the refusals, loads `BOT_TOKEN=t` with `BOT_<name>` set to it, which for `TOKEN` replaces the `t` | the one message is `BOT_<name> is not valid: expected <phrase>` |
| `a range is judged only beside a valid total` | with `BOT_TOKEN=t`: `BOT_SHARDING_RANGE=0-1`; `RANGE=1-0` with `BOT_SHARDING_TOTAL=2`; `RANGE=0-1` with `TOTAL=0` | each load has one message: `BOT_SHARDING_RANGE is not valid: expected a fixed shard total beside a shard range, and ids from 0 to one below that total, the lower one first`; `BOT_SHARDING_RANGE is not valid: expected shard ids from 0 to 1, the lower one first`; `BOT_SHARDING_TOTAL is not valid: expected auto, or a positive whole number` |
| `a prefix outside its form throws` | loads with empty maps and each of `""`, `"bot"`, `"BOT_"`, `"_BOT"`, `"MY__BOT"`, `"MY-BOT"`, `"1BOT"`, `"MY_1"`; then `B`, `BOT`, `MY_BOT`, `BOT2` | the first eight throw `IllegalArgumentException`; the last four return a `ConfigFailure` |
| `from takes the library's values only from a read that held its keys` | `own = secret("own")`; reads `of(own)` from `BOT_OWN=x`; then `BotConfig.keys + of(own)` from `BOT_OWN=x`, `BOT_TOKEN=t` | `BotConfig.from` of the first throws `IllegalArgumentException`; of the second it equals `Builder(Secret("t")).build().getOrThrow()`, and `values[own]` is `Secret("x")` |

#### `PrivilegedIntentsTest` (1 case, s3)

KDoc: "Component tests - [PrivilegedIntents] against JDA's `GatewayIntent`."

| Case | Does | Asserts |
|---|---|---|
| `each constant is the name of JDA's constant for the intent` | maps the three constants with `GatewayIntent::valueOf` | the list is `GatewayIntent.GUILD_MEMBERS`, `GUILD_PRESENCES`, `MESSAGE_CONTENT` |

#### `ConfigPropertiesTest` (3 cases, s4)

KDoc: "Component tests - [ConfigProperties.parse]: Java's properties format, its failures and the reader it is given."

| Case | Does | Asserts |
|---|---|---|
| `a text is read as Java's properties format` | parses `"\uFEFF# a comment\nbot.a=1\nbot.b : two words \n! another\nbot.c=x\\u0041\nbot.d=C:\\\\data\nbot.a=2\nbot.e\n"`, then `""` | the first is `bot.a` to `"2"`, `bot.b` to `"two words "`, `bot.c` to `"xA"`, `bot.d` to `"C:\\data"`, `bot.e` to `""`; the second is an empty map |
| `a broken escape and a reader that fails are problems with no key and no text of the file` | parses `"a=\\u00zz"`, and a `Reader` whose `read` throws `IOException("x")` | the problems are `ConfigProblem(null, "The properties text holds a \\u escape that is not followed by four hexadecimal digits")` and `ConfigProblem(null, "The properties text cannot be read as UTF-8 text")` |
| `the reader is left open` | parses a `StringReader("a=1")` whose `close` sets a flag | the flag is not set |

### 8.3 Deterministic set

Two classes in `deterministic/bottools/config/`, 6 cases.

#### `ConfigNamesDeterministicTest` (3 cases, s2)

KDoc: "Deterministic tests - the names a key has, whatever the locale, and the nearest of the declared names."

| Case | Does | Asserts |
|---|---|---|
| `a name maps to one variable, one file variable and one property` | with `ConfigNames("MY_BOT")`, maps `token`, `shutdown.cancel-timeout` and `i.i2-i` | the variables are `MY_BOT_TOKEN`, `MY_BOT_SHUTDOWN_CANCEL_TIMEOUT`, `MY_BOT_I_I2_I`; each file variable is that and `_FILE`; the properties are `my_bot.token`, `my_bot.shutdown.cancel-timeout`, `my_bot.i.i2-i` |
| `the mapping does not depend on the default locale` | sets the default locale to `tr-TR`, maps `id` with `ConfigNames("BIT")`, restores the locale in `finally` | the variable is `BIT_ID` and the property `bit.id` |
| `the nearest name is the closest within two edits, the first of equals` | with `BOT_TOKEN`, `BOT_TOKENS`, `BOT_JOBS_ENABLED` declared, asks `NearestName.of`; then `of("AC", listOf("AB", "AD"))` and `of("A", emptyList())` | `BOT_TOKEN`, `bot_token`, `BOT_TOKN`, `BOT_TOKNE` give `BOT_TOKEN`; `BOT_TOKENSS` gives `BOT_TOKENS`; `BOT_JOBS_ENABL` gives `BOT_JOBS_ENABLED`; `BOT_TOK_X_Y`, `BOT_JOBS_ENAB`, `""` and `"X".repeat(100_000)` give `null`; the last two give `AB` and `null` |

#### `BotConfigRulesDeterministicTest` (3 cases, s3)

KDoc: "Deterministic tests - the edges of each rule of a [BotConfig]."

| Case | Does | Asserts |
|---|---|---|
| `a timeout is from one millisecond to one day` | asks `timeout` of `1.milliseconds`, `1.milliseconds + 1.nanoseconds`, `1.days`; then of `1.milliseconds - 1.nanoseconds`, `Duration.ZERO`, `(-1).milliseconds`, `1.days + 1.milliseconds`, `Duration.INFINITE`, `-Duration.INFINITE` | the first three give `null`; the others `a duration from 1ms to 1d` |
| `a range lies inside its total, the lower id first` | asks `shardSelection(Range(first, last), Fixed(total))` for `(first, last, total)` of `(0,0,1)`, `(0,3,4)`, `(3,3,4)`, `(0, MAX-1, MAX)`; then `(0,1,1)`, `(-1,0,4)`, `(2,1,4)`, `(4,4,4)`, `(-2,-1,4)`, `MAX` being `Int.MAX_VALUE`; then `All` with `Recommended` and `Fixed(1)` | `null` for the first four and for `All`; a phrase for the other five |
| `a total, a token and the intents have their edges` | asks `shardTotal` of `Recommended`, `Fixed(1)`, `Fixed(Int.MAX_VALUE)`, `Fixed(0)`, `Fixed(Int.MIN_VALUE)`; `token` of `Secret` of `"a.b-c_1"`, `""`, `" "`, `"a b"`, `"a\n"`, `"\u2003a"`; `allowedPrivilegedIntents` of the empty set, the three names, `{"GUILD_MEMBERS", "guild_presences"}` and `{""}` | only the first three totals hold; only the first token holds; only the first two sets hold |

### 8.4 Integration set

**`integration/bottools/config/ConfigFilesIntegrationTest.kt`** (5 cases, s4). KDoc: "Integration tests - a
configuration with real files and the process's own environment."

It holds a `@TempDir lateinit var folder: Path`, and `load(path)`, which is
`BotConfig.load("BOT", mapOf("BOT_TOKEN_FILE" to path.toString()), emptyMap())`.

| Case | Does | Asserts |
|---|---|---|
| `a token is read from the file its variable names` | writes `token.txt` with `"a.token"`, `"a.token\n"`, `"a.token\r\n"`, `"\uFEFFa.token\n"`, then `"\u00E9\uD83D\uDE00"`, and loads each | `token.expose()` is `a.token` four times, then `"\u00E9\uD83D\uDE00"` |
| `a file that cannot be read is a problem that names the variable and not the path` | loads a missing `none.txt`; the folder itself; `latin.txt` of the bytes `0x61, 0xE9`; the path `"a\u0000b"`; `blank.txt` of `"\n"` | each message is `BOT_TOKEN_FILE is not valid: expected ` and then `the path of a file that exists`; three times `the path of a UTF-8 text file that this process can read`; `the path of a file that is not blank` |
| `a properties file feeds a load` | writes `bot.properties` with `"\uFEFFbot.sharding.total=4\r\nbot.shutdown.grace = 20s\r\n# \u00E9\r\n"`, reads it with `ConfigProperties.read`, loads `BOT_TOKEN=t` with the map | the map is `bot.sharding.total` to `4` and `bot.shutdown.grace` to `20s`; `shardTotal` is `Fixed(4)` |
| `a properties file that cannot be read is a problem that names it` | reads a missing `none.properties`; the folder; `latin.properties` of the bytes `0x61, 0x3D, 0xE9` | `The properties file <path> does not exist`; twice `The properties file <path> cannot be read as UTF-8 text`, `<path>` being each path |
| `a load of a prefix alone reads the environment of the process` | `BotConfig.load("BOTTOOLS_TEST")` | the token is `process.token`, which the build's block gives the tests' process |

### 8.5 Gating set

Two classes, 10 cases.

#### `gating/bottools/logging/LoggingEventsTableGatingTest.kt` (3 cases, s5)

KDoc: "Gating tests - the operator's table of logging events, `docs/logging-events.md`, says what the code logs: every
event of the catalogue, and the level and the fields each one is logged with."

The class's two properties and its helpers are these, because the parsing of the table has to be exact:

```kotlin
    private val root = Path.of(checkNotNull(System.getProperty(ROOT_PROPERTY)) { "$ROOT_PROPERTY is not set" })
    private val lines: List<String> = Files.readAllLines(root.resolve("docs/logging-events.md"))

    //region Helpers
    // One key from each place a value comes from, and one name that is close to a declared one.
    private fun readThatLogsEveryField() {
        val schema = ConfigSchema.of(
            ConfigKey.secret("token"),
            ConfigKey.required("region", TextCodecs.text(20)),
            ConfigKey.required("colour", TextCodecs.text(20)),
            ConfigKey.defaulted("retries", TextCodecs.int(0..9), 3),
        )
        val environment = mapOf("BOT_TOKEN_FILE" to "token.txt", "BOT_REGION" to "north", "BOT_REGIO" to "north")
        val inputs = ConfigInputs("BOT", environment, mapOf("bot.colour" to "red")) { Result.success("a.token") }
        assertTrue(schema.read(inputs).isSuccess)
    }

    // The cells of the rows of the table whose heading starts with [heading], down to the first line outside it.
    private fun rowsUnder(heading: String): List<List<String>> =
        lines.dropWhile { !it.startsWith(heading) }
            .drop(2)
            .takeWhile { it.startsWith("|") }
            .map { row -> row.trim('|', ' ').split('|').map(String::trim) }

    private fun namesIn(cell: String): List<String> = NAME.findAll(cell).map { it.groupValues[1] }.toList()

    private companion object {
        const val ROOT_PROPERTY = "bottools.root.dir"

        // A name in code marks.
        //language=RegExp
        val NAME = Regex("`([^`]+)`")
    }
    //endregion
```

| Case | Does | Asserts |
|---|---|---|
| `the table lists every event of the catalogue and no other, in its order` | takes the name in the first cell of each row under `\| Event \|` | the list is `CoreEvents.events.map { it.value }` |
| `each row says the level and the fields its event is logged with` | maps each event row's name to its second cell and the set of names in its last; captures `readThatLogsEveryField()`, groups the records by `event.name`, and maps each group to its one level as text and the set of its field keys without `event.name` | `assertEquals<Map<out Any?, Pair<String, Set<String>>>>(declared, logged)` |
| `each field of the events has its own row` | takes the distinct names of the event rows' last cells | they equal the names in the first cell of each row under `\| Field \|`, in order |

#### `gating/bottools/config/ConfigGatingTest.kt` (7 cases, s5)

KDoc: "Gating tests - the promises of a configuration: one read returns every problem, each value comes from its place,
a load and a builder hold the same rules, and nothing a read returns or logs holds a secret."

It reads under `PREFIX` and holds `private const val SECRET = "sentinel-Zx9"`.

| Case | Does | Asserts |
|---|---|---|
| `a load returns every problem of the configuration in one failure` | loads `BOT_TOKEN="two words"`, `BOT_SHARDING_TOTAL=4`, `BOT_SHARDING_RANGE=2-9`, `BOT_INTENTS_PRIVILEGED="GUILD_MEMBERS, GUILD_BANS"`, `BOT_COMMANDS_REGISTRATION=everywhere` and the properties `bot.shutdown.grace=soon`, `bot.jobs.enabled=perhaps` | the messages are, in order: `BOT_TOKEN is not valid: expected text with no whitespace`; `BOT_INTENTS_PRIVILEGED is not valid: expected a list of any of GUILD_MEMBERS, GUILD_PRESENCES, MESSAGE_CONTENT`; `BOT_COMMANDS_REGISTRATION is not valid: expected global, or a guild id`; `bot.shutdown.grace in the properties file is not valid: expected a duration from 1ms to 1d`; `bot.jobs.enabled in the properties file is not valid: expected true or false`; `BOT_SHARDING_RANGE is not valid: expected shard ids from 0 to 3, the lower one first` |
| `the problems of an application's keys and of the library's come back together` | `port = required("status.port", TextCodecs.int(1..65_535))`; reads `BotConfig.keys + ConfigSchema.of(port)` from `BOT_JOBS_ENABLED=perhaps` | the problem keys are `token`, `jobs.enabled`, `status.port` |
| `each value comes from the environment, then the properties file, then its default` | loads `BOT_TOKEN=a.token`, `BOT_SHARDING_TOTAL=4`, `BOT_SHARDING_RANGE=0-1`, `BOT_SHUTDOWN_GRACE=20s` and the properties `bot.shutdown.grace=30s`, `bot.intents.privileged=message_content`, `bot.commands.registration=42` | equals `Builder(Secret("a.token"))` with `Fixed(4)`, `Range(0, 1)`, `20.seconds`, `{MESSAGE_CONTENT}`, `Guild(GuildId(42))`, built |
| `a secret comes from its file or its variable, never from the properties file` | a helper reads `BotConfig.keys` with the given environment, the property `bot.token=in.properties` and a file function that gives `"in.a.file\n"`, mapped to `BotConfig.from(it).token.expose()`; calls it with `BOT_TOKEN_FILE=token.txt`, with `BOT_TOKEN=in.a.variable`, with nothing and with both | `in.a.file`; `in.a.variable`; the problem keys `token`; `BOT_TOKEN and BOT_TOKEN_FILE are both set: set only one of them` |
| `a builder is held to the rules a load is held to` | builds `Secret("two words")` with `Fixed(4)`, `Range(2, 9)`, `{"GUILD_BANS"}`, `shutdownGrace = 0.seconds` | the problem keys are `token`, `intents.privileged`, `shutdown.grace`, `sharding.range` |
| `nothing a read returns or logs holds a secret` | under `captureEvents`: loads `BOT_TOKEN="$SECRET is refused"`, `BOT_TOKN=$SECRET` with the property `bot.token=$SECRET`, then `BOT_TOKEN=$SECRET`; collects the first's messages and `toString` and the second configuration's `toString` | there are records; no collected text, no field pair's `toString` and no message of a record holds `SECRET` |
| `a name under the prefix that no key accounts for is warned of and is no problem` | captures a load of `BOT_TOKEN=a.token`, `BOT_JOBS_ENABLE=false` | the load succeeds; the fields of the `config.unknown_key` records are one list: `event.name`=`config.unknown_key`, `config.unknown_name`=`BOT_JOBS_ENABLE`, `config.nearest_name`=`BOT_JOBS_ENABLED` |

### 8.6 Nonfunctional set

**`nonfunctional/bottools/config/ConfigPrivacyNonFunctionalTest.kt`** (3 cases, s5). KDoc: "Non-functional tests - the
privacy of a configuration."

The file holds `private const val SECRET = "sentinel-Zx9"`. A private class `Read(name, fails, run)`, whose `toString`
is its name, holds one read. `load(environment, properties, files)`, the properties empty and `files` failing with
`error("no file is read")` unless given, is
`BotConfig.keys.read(ConfigInputs("BOT", environment, properties, files)).map { BotConfig.from(it) }`. `own(parser)`
reads `ConfigSchema.of(ConfigKey.secret("a", parser))` from `ConfigInputs("BOT", mapOf("BOT_A" to SECRET), emptyMap())`.

The reads:

| Name | Fails | Run |
|---|---|---|
| `a token that is taken` | no | `load` of `BOT_TOKEN=SECRET` |
| `a token that is refused` | yes | `load` of `BOT_TOKEN="$SECRET x"` |
| `a token in both forms` | yes | `load` of `BOT_TOKEN=SECRET`, `BOT_TOKEN_FILE=SECRET` |
| `a token in the properties file` | yes | `load` of nothing with the property `bot.token=SECRET` |
| `a token under a misspelled name` | yes | `load` of `BOT_TOKN=SECRET` with the property `bot.tokn=SECRET` |
| `a token file that is taken` | no | `load` of `BOT_TOKEN_FILE=p`, a file of `SECRET` |
| `a token file whose text is refused` | yes | `load` of `BOT_TOKEN_FILE=p`, a file of `"$SECRET x"` |
| `a token file that does not exist` | yes | `BotConfig.load("BOT", mapOf("BOT_TOKEN_FILE" to SECRET), emptyMap())` |
| `a reading function that throws the path` | yes | `load` of `BOT_TOKEN_FILE=SECRET`, a function that throws `IOException(path)` |
| `a reading function that fails with the path` | yes | `load` of `BOT_TOKEN_FILE=SECRET`, a function that fails with `IOException(path)` |
| `an application's parser that throws the text` | yes | `own` of a parser that calls `error(text)` |
| `an application's parser that fails with the text` | yes | `own` of a parser that fails with `IllegalStateException(text)` |
| `a plain value that is refused` | yes | `load` of `BOT_TOKEN=t`, `BOT_JOBS_ENABLED=SECRET` with the property `bot.sharding.total=SECRET` |
| `a properties text with a broken escape` | yes | `ConfigProperties.parse("a=$SECRET\\u00zz".reader())` |

| Case | Does | Asserts |
|---|---|---|
| `no record of a read holds a value` | runs each read under `captureEvents` | the result fails as the table says; no field pair's `toString`, no message and no `throwableProxy?.message` of a record holds `SECRET` |
| `no failure of a read holds a value` | runs each failing read and takes its `ConfigFailure` | no problem's `toString`, not the failure's `toString` and not its `stackTraceToString()` holds `SECRET` |
| `nothing that holds a secret prints it` | makes inputs of `BOT_TOKEN=SECRET` and the property `bot.a=SECRET`, their values from `BotConfig.keys`, and `key = secret("a", TextParser { Result.success(Secret(it)) }, Secret(SECRET))` | none of `Secret(SECRET)`, `BotConfig.from(values)`, `BotConfig.Builder(Secret(SECRET))`, `values`, `inputs`, `key` and `ConfigSchema.of(key)` prints `SECRET`; `BotConfig.from(values).token.expose()` holds it |

### 8.7 Sets and counts

**Sets this change does not use.** End-to-end: no application journey exists. User acceptance: nothing here is seen by a
person who uses a bot.

**The one other test change:** `component/bottools/logging/LoggingSurfaceTest.kt` gains `CoreEvents::class.java` in the
list of types at lines 88-94, with its import, and no case.

| Set | New classes | New cases | The `test` task afterwards |
|---|---|---|---|
| gating | 2 | 10 | 64 |
| component | 9 | 53 | 558 |
| deterministic | 2 | 6 | 94 |
| integration | 1 | 5 | 20 |
| nonfunctional | 1 | 3 | 27 |
| total | 15 | 77 | 763 tests in 109 classes |

### 8.8 What to run

Only what exercises the change.

| Run | Why |
|---|---|
| `./gradlew :bottools-core:check` | the new and changed tests, `apiCheck`, the detekt tasks, Dokka and the checks of what is published |
| `./gradlew :bottools-core:gatingTest :bottools-core:componentTest :bottools-core:deterministicTest :bottools-core:integrationTest :bottools-core:nonfunctionalTest` | each new class has a result file under its set's `bottools-core/build/test-results/<task>/`, which catches a class in the wrong package |
| `./gradlew -p build-logic gatingTest --tests com.spartanlabs.testing.gating.bottools.buildlogic.RootScriptsAgreementGatingTest` | `bottools-core/build.gradle.kts` changes, and this test reads every module's build file |
| `./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate` | the new sources and declarations fold into the umbrella's jars and the root's API reference |

`./gradlew :bottools-core:apiDump` runs in s1 and s3.

**Not run, and why.** The other tests of build-logic: none of their inputs changes. The tests of the other modules: core
only gains declarations, which the dump shows.

### 8.9 What is not automated

That the advice of `Secret`'s KDoc is followed. How the README, the table and the API page read. That Java cannot call
`load`, which the dump shows.

---

## 9. Risks and edge cases

- **Names are fixed for good,** from the first release: the twelve keys, the mapping, the package and the Stable class
  names.
- **A later release can add a key.** It needs a default, because a key that must be set would break every configuration
  in use. When an application already declares a key of that name, joining the two schemas throws as the application
  starts, so the README and the KDoc of `BotConfig.keys` advise a namespace of the application's own.
- **A name is logged as it was found.** A value glued to a mistyped name, such as `BOT_TOKEN:abc`, would be logged with
  it.
- **An application's parser of a secret** that puts the text in its phrase shows it to the operator, and a type of its
  own may print it.
- **Two malformed secrets can be equal:** UTF-8 turns an unpaired surrogate into `?`.
- **A secret file is read whole,** with no limit on its size, on the thread that starts the bot.
- **A blank secret file is a problem** although the key has a default.
- **On Windows** a variable set as `mybot_token` is found under that spelling only: `MYBOT_TOKEN` is reported missing,
  and the warning names the spelling that was found with the declared one as its hint.
- **Two reads under one prefix** warn of each other's keys.
- **The codecs read more than one spelling,** so `+4` and `yes` are accepted. What is accepted can grow and never
  shrink.
- **`config.loaded` shows which keys are set and where,** and nothing of their values.
- **A check that throws** ends the start with its exception and hides the other problems.
- **A new name in `CoreEvents`** fails `LoggingEventsTableGatingTest` until the table has its row and the test logs it.
  That is its purpose.
- **Two tests need Gradle's test task:** outside it, the table's folder and the variable `BOTTOOLS_TEST_TOKEN` are
  missing, and each fails with a message that says so.
- **The compiler is a release candidate;** the dump is regenerated if the move to 2.5.0 changes a name.
- **Compatibility.** Only additions; nothing is published; no other repository is affected.

---

## 10. Version control

- **Branch:** `feat/issue-72-configuration`, cut from `main`. No commit sequence is proposed here.
- **Changes that land together as one coherent unit:**
  `feat(core): add the configuration reader, Secret and BotConfig`, with stages s1 to s6: the main files, the dump, the
  build file, the events table, the tests and the three repository documents. This plan and the dated note of
  [§6.14](#614-the-dated-note-in-the-phase-design) ride with it.
- **Not carried into this unit of change:** the generated board files the working tree holds, which are never edited by
  hand: the `dashboard.html`, `plan.js` and `plan.json` of `docs/plans/1-bottools-consolidation/`, of its
  `4-phase-2-core-foundation/` folder and of this unit's folder, `72-configuration/`.
- **Trailers:** each commit message ends with the attribution trailer in force when it is made.

---

## 11. Interfaces with sibling units

**Consumed,** all landed, as built.

- **[#64](https://github.com/SpartanLaboratories/KotlinBottools/issues/64) `failure-foundations`:**
  `abstract class BotToolsException protected constructor(message: String?, cause: Throwable? = null)` and
  `open class ValueFormatException(val expected: String)`.
- **[#66](https://github.com/SpartanLaboratories/KotlinBottools/issues/66) `ids-and-names`:**
  `value class GuildId(val value: Long)`.
- **[#67](https://github.com/SpartanLaboratories/KotlinBottools/issues/67) `text-codecs`:**
  `fun interface TextParser<out T : Any> { fun parse(input: String): Result<T> }`; `TextCodecs.boolean`,
  `TextCodecs.guildId`, `TextCodecs.text(maxLength: Int)`, `TextCodecs.int(range: IntRange)` and
  `TextCodecs.duration(range: ClosedRange<Duration>)`; the internal `CodecSupport.failure(expects): Result<T>` and
  `CodecSupport.asciiLowercase(text): String`.
- **[#68](https://github.com/SpartanLaboratories/KotlinBottools/issues/68) `logging-events`:** `EventLog(source)` with
  `info` and `warn(event, message, cause, fields)`; `EventCatalogue` with `events` and the protected
  `event(name): EventName`; `EventName.KEY`; `EventFields.count(key, value: Int)` and
  `text(key, value, maxLength = 512)`; and in the tests `captureEvents(level, block): List<ILoggingEvent>` and
  `ILoggingEvent.fields`.
- **[#65](https://github.com/SpartanLaboratories/KotlinBottools/issues/65),
  [#69](https://github.com/SpartanLaboratories/KotlinBottools/issues/69),
  [#70](https://github.com/SpartanLaboratories/KotlinBottools/issues/70) and
  [#71](https://github.com/SpartanLaboratories/KotlinBottools/issues/71):** nothing but the order of the shared files.

**Provided,** in `com.spartanlabs.bottools.config` and `logging`, with `equals`, `hashCode` and `toString` left out:

```kotlin
public class Secret(value: String) {
    public fun expose(): String
}

public class ConfigProblem internal constructor {
    public val key: String?
    public val message: String
}

public class ConfigFailure internal constructor : BotToolsException {
    public val problems: List<ConfigProblem>
}

public sealed interface ShardTotal {
    public data object Recommended : ShardTotal
    public class Fixed(public val count: Int) : ShardTotal
}

public sealed interface ShardSelection {
    public data object All : ShardSelection
    public class Range(public val first: Int, public val last: Int) : ShardSelection
}

public sealed interface CommandRegistration {
    public data object Global : CommandRegistration
    public class Guild(public val guild: GuildId) : CommandRegistration
}

public object PrivilegedIntents {
    public const val GUILD_MEMBERS: String
    public const val GUILD_PRESENCES: String
    public const val MESSAGE_CONTENT: String
}

public class BotConfig private constructor {
    public val token: Secret
    public val shardTotal: ShardTotal
    public val shardSelection: ShardSelection
    public val allowedPrivilegedIntents: Set<String>
    public val barePrefixInGuilds: Boolean
    public val commandRegistration: CommandRegistration
    public val shutdownGrace: Duration
    public val cancelTimeout: Duration
    public val jdaShutdownTimeout: Duration
    public val readyTimeout: Duration
    public val jobsEnabled: Boolean
    public val eraseOnGuildLeave: Boolean

    public class Builder(public var token: Secret) {
        public var shardTotal: ShardTotal
        public var shardSelection: ShardSelection
        public var allowedPrivilegedIntents: Set<String>
        public var barePrefixInGuilds: Boolean
        public var commandRegistration: CommandRegistration
        public var shutdownGrace: Duration
        public var cancelTimeout: Duration
        public var jdaShutdownTimeout: Duration
        public var readyTimeout: Duration
        public var jobsEnabled: Boolean
        public var eraseOnGuildLeave: Boolean
        public fun build(): Result<BotConfig>
    }

    public companion object {
        @ExperimentalBotToolsApi
        public val keys: ConfigSchema

        @ExperimentalBotToolsApi
        public fun from(values: ConfigValues): BotConfig

        public fun load(
            prefix: String,
            environment: Map<String, String> = System.getenv(),
            properties: Map<String, String> = emptyMap(),
        ): Result<BotConfig>
    }
}

// Each declaration below is behind @ExperimentalBotToolsApi.

public class ConfigKey<out T : Any> private constructor {
    public val name: String

    public companion object {
        public fun <T : Any> required(name: String, parser: TextParser<T>): ConfigKey<T>
        public fun <T : Any> defaulted(name: String, parser: TextParser<T>, default: T): ConfigKey<T>
        public fun secret(name: String): ConfigKey<Secret>
        public fun <T : Any> secret(name: String, parser: TextParser<T>): ConfigKey<T>
        public fun <T : Any> secret(name: String, parser: TextParser<T>, default: T): ConfigKey<T>
    }
}

public class ConfigSchema private constructor {
    public operator fun plus(other: ConfigSchema): ConfigSchema
    public fun checking(vararg keys: ConfigKey<*>, rule: ConfigReport.(ConfigValues) -> Unit): ConfigSchema
    public fun reserving(namespace: String): ConfigSchema
    public fun read(inputs: ConfigInputs): Result<ConfigValues>

    public companion object {
        public fun of(vararg keys: ConfigKey<*>): ConfigSchema
    }
}

public class ConfigInputs(
    prefix: String,
    environment: Map<String, String> = System.getenv(),
    properties: Map<String, String> = emptyMap(),
    secretFiles: (path: String) -> Result<String> = SecretFiles::read,   // SecretFiles is internal
)

public class ConfigValues internal constructor {
    public operator fun <T : Any> get(key: ConfigKey<T>): T
}

public class ConfigReport internal constructor {
    public fun problem(key: ConfigKey<*>, message: String)
}

public object ConfigProperties {
    public fun parse(reader: Reader): Result<Map<String, String>>
    public fun read(path: Path): Result<Map<String, String>>
}

public object CoreEvents : EventCatalogue() {   // package logging
    public val CONFIG_LOADED: EventName
    public val CONFIG_UNKNOWN_KEY: EventName
}
```

What each unit and issue takes:

- **[#7](https://github.com/SpartanLaboratories/KotlinBottools/issues/7), the bot runtime:** takes a `BotConfig`;
  exhausts `ShardTotal`, `ShardSelection` and `CommandRegistration`; maps an intent's name with `GatewayIntent.valueOf`;
  warns when `barePrefixInGuilds` lacks `MESSAGE_CONTENT`; measures the four timeouts; adds its events to `CoreEvents`,
  each with its row in `docs/logging-events.md` and a record in `LoggingEventsTableGatingTest`. It takes the role of the
  legacy token reading.
- **[MagicBot#2](https://github.com/SpartanLaboratories/MagicBot/issues/2):** declares its keys in a `ConfigSchema`,
  joins it with `BotConfig.keys` and reads both under `MAGICBOT` in one pass; gives a key that may be missing a sealed
  type with a default; prints the failure's message and exits with a code that is not 0.
- **[#5](https://github.com/SpartanLaboratories/KotlinBottools/issues/5), the command model, and
  [#6](https://github.com/SpartanLaboratories/KotlinBottools/issues/6), the SQLite storage:** nothing.

---

## 12. Sequencing and follow-ups

The stages run in the order of [§5.13](#513-stages). [`consequences.md`](consequences.md) is written with this plan and
brought up to date once the change is built. The as-built record is written with the work.

Left for later, beside what [§4](#4-non-goals) names with its owner:

- The reader and the events graduate from Experimental once an application has built against them, which is one of
  [the phase's follow-ups](../consequences.md#6-follow-ups).
- The four timeouts' defaults are measured with the runtime
  ([#7](https://github.com/SpartanLaboratories/KotlinBottools/issues/7)).

---

## 13. Considerations

None.
