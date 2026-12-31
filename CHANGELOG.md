# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). This repository follows the
organization's [versioning standard](https://github.com/SpartanLaboratories/.github/blob/main/policy/public-surface/versioning.md):
`Major.Feature.MinorChange`, with an optional trailing letter for a bug fix.

## [Unreleased]

### Added

- The six-artifact multi-module build (`bottools-core`, `bottools-data-sqlite`, `bottools-http`, `bottools-stats`,
  `bottools-plugins` and the `bottools` umbrella) at `1.0.0-SNAPSHOT`, with the `build-logic` convention plugin
  `bottools.published-library`; the opt-in marker `@ExperimentalBotToolsApi`; a JDK 21 toolchain with a Java floor of
  21 and `verifyJavaFloor`; explicit API mode, Dokka with `reportUndocumented` and `failOnWarning`, the
  binary-compatibility validator, and detekt with `SuspendFunSwallowedCancellation` on the type-resolving tasks; the
  seven test-set tasks; `verifyNoLoggingBackend` and `verifyReleasableMetadata`, and the umbrella's strict pins on
  its five modules; the umbrella's sources and javadoc jars, which fold in its modules' sources and API pages, each
  checked by its own task; every module's POM with its name and description and the project's license, developer and
  SCM details; the aggregated API reference at the root, checked by `verifyDocsAggregate`; the `CI` workflow, which
  also publishes every module to Maven Local and checks the six artifacts, and the `GitHub Pages` and `Release`
  workflows; the project site, with checks of its accessibility and its links; `CONTRIBUTING.md` and `LICENSE`;
  compile-level checks of JDA 6.7.0 with jda-ktx 0.15.0 and of kotlinx-serialization 1.13.0. The Java floor check and
  the umbrella's jar checks take only a module's Kotlin files as source.
- The `Secret scan` workflow (`.github/workflows/secret-scan.yml`). On every push and pull request to `main`, it scans
  the full history and the working tree with gitleaks 8.30.1, pinned and checked against its checksum, through the scan
  wrapper `.github/scripts/secret_scan.py`, after a canary has shown that the rules fire. Its log shows counts, rule
  ids, exit statuses and fixed markers only, and never a path, a match or a secret.
- The gitleaks configuration, `.gitleaks.toml`: gitleaks' default rules, plus rules for Discord bot tokens, the bot's
  token file, its legacy data files, the older bots' key files and their runtime-state directories. One allowlist entry,
  scoped to one rule, one document and one exact text, exempts a single known false positive.
- The allowlist controls, `.github/scripts/allowlist_controls.py`, which the workflow runs on every push and pull
  request. They build throwaway repositories at run time and show that the one allowlist entry exempts its own match
  and nothing else.
- The failure model of `bottools-core`: `BotToolsException`, the stackless base of every expected failure, and
  `ValueFormatException`; the `Result` helpers `foldFailure`, `flatMap` and `recoverFailure`; `suspendCatching`, which
  turns an exception into a failure without swallowing the calling coroutine's cancellation; the marker
  `ExperimentalForInheritanceBotToolsApi`, which gates implementing a seam; `kotlinx-coroutines-test` in the version
  catalog; a test in `bottools-data-sqlite` that calls the helpers across modules; and two detekt guards, a ban on
  `mapCatching` and `recoverCatching` in every library module and a ban on importing `java.time.Instant`, `Clock` and
  `Duration` in `bottools-core`. The detekt configuration also loosens two default rules: `InjectDispatcher` leaves
  test sources alone, and `MaxLineLength` leaves comment lines alone.
- The conventions for unpublished test fixtures: `bottools.published-library` skips the three test-fixtures variants
  (`testFixturesApiElements`, `testFixturesRuntimeElements` and `testFixturesSourcesElements`) of every module that
  applies `java-test-fixtures`, with no per-module opt-out; `verifyNoPublishedTestFixtures`, a check of what is
  published, fails on a test-fixtures variant or capability in a generated `.module` file, joins `check` and runs
  before every publication; and `config/detekt/detekt.yml` leaves `src/testFixtures` alone in `InjectDispatcher` and
  in nine rules that test code trips, while the two source guards and `SuspendFunSwallowedCancellation` still read
  it. `bottools-core` applies the plugin, for the contract suite of its stores.
- The ids and the names of `bottools-core`, in `com.spartanlabs.bottools.id`. The five ids `GuildId`, `UserId`,
  `ChannelId`, `RoleId` and `MessageId` are value classes over a Discord snowflake that refuse `0`, JDA's and the stored
  data's mark of an absent id, and print the unsigned decimal JDA's `getId()` prints. The six names `SubscriptionKind`,
  `GameId`, `AccountKind`, `PluginId`, `JobId` and `SettingKey` are value classes over text in one grammar,
  dot-separated lowercase segments of at most 64 characters in all: the constructor builds one from a literal and
  throws for text outside the grammar, and `parse` reads stored or typed text into a `Result` holding a
  `ValueFormatException`, and never throws. The grammar can loosen in a later release and never tighten.
- The text vocabulary of `bottools-core`, in `com.spartanlabs.bottools.text`. `TextParser`, a parse-only
  `fun interface`, so a lambda is a parser, and `TextCodec`, which adds the stored form (`encode`, `decode`), the typed
  form (`parse`) and the shown form (`format`), are both Supported Extensions. `TextCodecs` supplies codecs for
  booleans, bounded text, whole numbers, the five ids with their mentions, durations, enums by name or by wire name, and
  lists with `\,` and `\\` escapes. Their `decode` reads only the canonical stored form and their `parse` reads wider
  spellings; neither throws on a bad input, and a failure reports what was expected without the input. `encode` refuses
  a value the codec cannot hold with `IllegalArgumentException`.
- The named logging events of `bottools-core`, in `com.spartanlabs.bottools.logging`, all Experimental. A module
  lists its event names in an `EventCatalogue`, each an `EventName` in the names' grammar, and logs them through an
  `EventLog`: a constant message beside the key-value `event.name` and the typed fields its block adds through
  `EventFields`. An exception while an event is logged is reported at WARN and never reaches the caller. A field
  under a wrong key is left out and reported at WARN, and a text field is kept to one line and cut at 512 code points
  unless the call says otherwise. The types graduate from Experimental once a consumer has built against them.
  `bottools-core` logs through kotlin-logging and slf4j 2 and brings no logging backend.
- The keyed stores of `bottools-core`, in `com.spartanlabs.bottools.storage`: `AccountLinkStore` for a person's game
  accounts, `GuildSettingStore` for a guild's settings as text, `JobStateStore` for where a background job stands, and
  `PluginKvStore` for a plugin's own entries, with `update`, which changes one entry in one step, and two paged scans.
  Every call is one complete unit of work and returns a `Result`. A failure is a `StorageException` of one of six kinds,
  `NotFound`, `Conflict`, `Busy`, `SchemaTooNew`, `Corrupt` and `Unexpected`, whose message never holds a stored text; a
  removal says whether there was something to remove. A key's text and an account have 1 to 256 characters, and a text
  that holds U+0000 or an unpaired surrogate is refused. `DataSetName` names a set of stored data, such as
  `core.guild_settings`. `InMemoryStorage` implements the stores for tests and for a bot that needs no durability.
  Calling a store is Stable Core. Implementing one is Experimental, behind `ExperimentalForInheritanceBotToolsApi`,
  until the SQLite storage and an application have built against the stores. A contract suite in the module's test
  fixtures, which are not published, holds every implementation to the same behaviour.
- Subscriptions and user-data erasure in `bottools-core`, in `com.spartanlabs.bottools.storage`: `SubscriptionStore`
  keeps what the channels of guilds follow, one row for each guild, channel, kind and target, with the person it is
  about, the poller's cursor and the row's health. Subscribing again changes nothing; a poll is recorded as a success or
  a failure, and a failure pauses the row once the count of failures reaches the threshold it is given; the due
  subscriptions of a kind are read in pages, the most overdue first, without the paused ones. A change to a row that is
  not there is `NotFound` and makes none. A target has 1 to 2048 characters, counted as code points, and no `toString`
  prints a target, a cursor or an error. `UserDataEraser` removes everything the stores hold of a person or a guild in
  one step and returns an `ErasureReport`: how much went, for each dataset. A plugin's own report is added to it by
  `plus`. `DataSetName` gains `core.subscriptions`. `InMemoryStorage` implements both interfaces. The extension
  functions `dueSubscriptionPages`, `guildSubscriptionPages`, `pluginEntryPages` and `guildEntryPages` read the paged
  lists as a `Flow` and are Experimental. Calling the two interfaces is Stable Core; implementing one is Experimental,
  behind `ExperimentalForInheritanceBotToolsApi`. The contract suite covers both.
- Typed settings in `bottools-core`, in `com.spartanlabs.bottools.setting`: a `Setting` names one guild setting by its
  `SettingKey`, its `TextCodec` and an optional default. Four extension functions on `GuildSettingStore` use it. `read`
  gives the stored value, else the default, else `NotFound`; a stored text that does not decode is `Corrupt` and is
  never replaced by the default. `write` stores a value; one that the codec cannot hold or could not read back, or whose
  stored text holds U+0000 or an unpaired surrogate, throws `IllegalArgumentException` and stores nothing.
  `readFormatted` gives the value as a person sees it, the default of an unset setting included. `writeParsed` stores
  what a person typed and answers with its shown form; text that does not parse, or that no store takes, is a
  `ValueFormatException`. A default is checked when its setting is made. `Setting` and the four functions are Stable
  Core.
- The configuration of a bot in `bottools-core`, in `com.spartanlabs.bottools.config`. `BotConfig.load` reads twelve
  keys under a prefix the application chooses, from environment variables and from a properties file, and returns every
  problem of the configuration in one `ConfigFailure`: each missing key, each value that is not valid and each pair of
  values that do not fit together, with the name to set and never with the text read for a key. `BotConfig.Builder`
  makes a configuration in code and is held to the same rules. The token is a `Secret`, which prints as `Secret(***)`;
  it is read from the file that `…_TOKEN_FILE` names or from `…_TOKEN`, never from the properties file. These are Stable
  Core, with `ConfigProblem`, `ShardTotal`, `ShardSelection`, `CommandRegistration` and the names in
  `PrivilegedIntents`. The reader below it is Experimental: an application declares its own keys with `ConfigKey`, adds
  them to `BotConfig.keys` in a `ConfigSchema`, with checks across keys, and reads all of them in one pass.
  `ConfigProperties` reads the file.
- The first events that `bottools-core` logs, both Experimental: `config.loaded`, once per read, with the keys by the
  place each value came from, and `config.unknown_key`, a warning for each name under the prefix that is no declared
  key, with the declared name it was probably meant to be. `CoreEvents` holds the names, and `docs/logging-events.md`
  lists each event with its level and its fields. A gating test keeps the table equal to the code.
- Command options in `bottools-core`, in `com.spartanlabs.bottools.command.option`, the first part of the command model.
  An `Option` is a typed key whose value is always there, and an `OptionalOption` one whose
  value may be absent; `optional`, `default` and, for a person, `orInvoker` say which, and the last call decides. Ten
  named factories make them: `stringOption`, `textOption`, whose value a `TextParser` reads, `integerOption`, which
  gives a `Long`, or an `Int` for an `Int` range, `numberOption`, `booleanOption`, `userOption`, `roleOption`,
  `channelOption`, `mentionableOption` and `attachmentOption`. A person, a role and a channel are a `UserId`, a `RoleId`
  and a `ChannelId`, a mentionable is a `MentionableId`, and a file is JDA's `Message.Attachment`; `channelOption` takes
  JDA's `ChannelType`. Texts and numbers can be limited to `Choice`s, texts by length and numbers by range. `OptionKind`
  says what an option's values are. `ArgumentError` is the sealed set of what is wrong with a given argument: missing,
  unparseable, out of range, not a choice, too many, an unclosed quote and an unknown subcommand; none holds what was
  typed. A factory throws for no fault of a definition. All of it is Stable Core.
- Command definitions in `bottools-core`, the second part of the command model, which nothing runs yet. In
  `com.spartanlabs.bottools.command.definition`, `commandTree` opens a `CommandTreeBuilder`, and `contribute` takes the
  commands of one plugin. A `CommandScope` declares them with `leaf`, `guildLeaf`, whose handler gets a
  `GuildCommandContext`, `group`, and `add`, which mounts ready-made `CommandPart`s. Every command can state its long
  help, its `Visibility` and its `Access`; a leaf also has its options, its `Acknowledgement` and its handler. A
  visibility holds for the commands below that state none, and an access combines with every access above it, so nothing
  opens what encloses it. `build` returns the immutable `CommandTree`, or one `CommandDefinitionFailure` that lists
  every `CommandViolation` with its command and its plugin: a name declared twice, a group that is empty or at the third
  level, parts nested without end, an option declared twice, a greedy option that is not the last, a default its option
  would refuse, a missing or a second handler, and an acknowledgement's deadline that is not above zero and at most 2.5
  seconds. A definition takes nothing more once it is built. `com.spartanlabs.bottools.command` holds the words of an
  invocation, `CommandPath`, `Invocation` and `InvocationLocation`, with `Visibility` and `Acknowledgement`; `Access` is
  in its `access` package, and the two contexts are in `context`. All of it is Stable Core to use. Implementing a scope,
  a node's settings or a context needs the opt-in of `ExperimentalForInheritanceBotToolsApi`.
- Commands written as classes in `bottools-core`, the second style of the command definitions. A subclass of
  `GroupCommand`, `LeafCommand` or `GuildLeafCommand`, which runs in servers alone, states its settings and adds its
  commands or its options while it is constructed, and a leaf overrides its one handler. `FunctionCommand` is a command
  made from one function. Each is a `CommandPart`, so a plugin's block or another group takes it with `add`, any number
  of times, and a tree is the same in either style. All of it is Stable Core and extended without an opt-in, and the
  members of the open classes are closed: later releases add none. detekt's `PropertyUsedBeforeDeclaration` is on for
  every module, and the API reference holds the protected members of a class too.
- Discord's rules in `bottools-core`, the third part of the command model: `build` also reports whatever of a definition
  Discord would refuse, so that a `CommandTree` can be registered as it is. It reports a name that is not 1 to 32
  letters, digits, hyphens and underscores in lower case; a description that is not 1 to 100 characters; more than 100
  commands and groups at the top or 25 in a group; more than 25 options in a command or 25 choices in an option; a
  required option after one that is not; a length or a range that holds nothing or that Discord does not take; a kind of
  channel that no server has; a choice whose name or text is not 1 to 100 characters, whose name another choice has in
  any ASCII case, or whose value its option would refuse; and a command of more than 8000 characters with everything in
  it. The whitespace around a description and around the name of a choice is left out. A tree is also turned into the
  data that registers its commands, with who sees each and where; nothing sends it to Discord yet.
- Who may run a command in `bottools-core`, the fourth part of the command model, which nothing asks yet. A command with
  `Access.Manager` or `Access.Administrator` is for a member of a server with Discord's Manage Server or Administrator
  permission, an administrator passing every level. A member below the level passes only where `AccessGrants` grants the
  command, which a locked access forbids and which the default never does. `AccessGrants`, with the `AccessRequest` it
  answers, is Experimental and can only add: it cannot shut an administrator out, open a locked command or open anything
  outside a server. Changing another member's value of a server, or reading it where it is hidden, takes what
  `Access.Administrator` takes; for a value that holds in every server, both are its person's alone. A refusal is a
  `Denial` of `com.spartanlabs.bottools.command.check`, a Supported Extension that a plugin adds kinds to, with one
  English text for the person refused. Its kinds here are `LevelNotMet`, `GrantUnknown` for grants that could not be
  checked, `GuildOnly` and `OwnValueOnly`.

### Changed

- The build moves to Gradle 9.7.1 and Kotlin 2.5 (the Kotlin Gradle plugin 2.5.0, at language and API version 2.5),
  with JDA 6.7.0, jda-ktx 0.15.0, kotlinx-coroutines 1.11.0 and kotlinx-serialization 1.13.0 pinned as one set;
  consumers compile with Kotlin 2.4.0 or newer and take `kotlin-stdlib` 2.5; the README is a stub until `1.0.0`; the
  version line of the 7.x framework (`7.5-SNAPSHOT`) ends with no further release, and its sources move, unbuilt, to
  `legacy/` until Phase 17.
- `.gitignore` ignores the bot's local files and runtime folders (`key.txt`, `BotData.xml`, `WebParseKeys.xml`,
  `guildData/`, `services/`, `res/`, `logs/`) at the repository root only, so source packages of the same name stay
  tracked, and adds patterns for credential files, databases, logs and binaries.
- Comments, docstrings and message text of the secret-scan files corrected; `__pycache__/` ignored. No scan behaviour
  changed.
- The Spartan Laboratories logo on the project site and in the API reference is the redrawn one.
- The build runs on the organization's JVM build framework 1.0.1 in place of conventions of its own; the framework
  sets the versions of Kotlin, Dokka, detekt, JUnit and the tests' Logback. `@SupportedExtension` is the
  organization's, `com.spartanlabs.annotation.SupportedExtension` from
  `io.github.spartanlaboratories:markers-core`, an `api` dependency of `bottools-core`. The POMs name the licence
  `Apache-2.0`. The `Release` workflow is a call of the organization's shared one, which rehearses a release and
  makes its tag after the publish.

### Removed

- The 7.x build: its build files, its `application` entry point and its dependencies, the logging backend among them.

### Fixed

- `TextCodecs.list`: `parse` returns the list's failure for a typed item whose value the element codec stores as the
  empty text or refuses to encode, instead of a list that `encode` then refused.
- The project site and the API reference: the header's logo has a cream outline, so that its word "SPARTAN" can be read on
  the dark header.
- The API reference: below 900 px the version and the theme and search buttons in the header no longer stand on flat
  blocks.
- The POMs' SCM connection is https; it named the `git://` protocol, which GitHub does not serve.
- `verifyJavaFloor` holds the classes under `META-INF/versions/` to the floor, except those in the folder of a release
  above it.
