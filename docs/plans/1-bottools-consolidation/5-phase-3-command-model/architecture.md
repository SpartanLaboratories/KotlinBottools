# Phase 3 — Command model: systems design

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#5](https://github.com/SpartanLaboratories/KotlinBottools/issues/5),
  *"Phase 3 — Command model: definitions, validation, typed invocation, dispatch and help"*, a sub-issue of
  [#1](https://github.com/SpartanLaboratories/KotlinBottools/issues/1) and unit 3, `command-model`, of the parent design
  ([`../architecture.md` §14](../architecture.md#14-decomposition)).
- **What this document is:** the systems design of the command model of `bottools-core`. It names the systems, what each
  owns, the seams between them and to the bot runtime, their tiers, and the units the work is cut into. File lists, full
  signatures, per-function error handling and the test matrix belong to the plans written from it. Type and function
  names are illustrative, and a plan fixes each, except the class names that [§15](#15-considerations), 10 marks as
  settled.
- **Status:** systems design — implementation plans to follow, one per unit of [§13](#13-decomposition). Nothing is
  built by this document: each unit is a sub-issue of #5, planned and built later.
- **Parent documents:** [`../architecture.md`](../architecture.md) (the grand design, whose §7.1 is the command model as
  first designed), [`../roadmap.md`](../roadmap.md) (Phase 3), [`../consequences.md`](../consequences.md), and
  [the roadmap of bottools and MagicBot](../../94-bottools-and-magicbot/architecture.md), which keeps the order of the
  phases. The points of those documents this design changes are listed in
  [§11](#11-amendments-to-the-earlier-documents).
- **A model followed:** [`../4-phase-2-core-foundation/architecture.md`](../4-phase-2-core-foundation/architecture.md),
  the design of the phase before this one, cut into units the same way.
- **Evidence:** [`research/README.md`](research/README.md) holds the questions, the verification results and the
  summary; each `research/<topic>.md` file holds the detail. The earlier findings this design also rests on are in
  [`../research/`](../research/README.md) and
  [`../4-phase-2-core-foundation/research/`](../4-phase-2-core-foundation/research/README.md).
- **Baseline:** `main` at `265db47`. Code, and the earlier documents in
  [§11](#11-amendments-to-the-earlier-documents), are cited as `path:line` at that commit.
- **Rules applied:** stability tiers (R-131), open-ended library design (R-132), the design manifesto (R-3), the named
  test sets (R-12), documentation levels (R-11) and planning documents (R-138).

---

## 1. Requirements

### 1.1 What the work must achieve

`bottools-core` gains the command model, in the new package `com.spartanlabs.bottools.command`.

- **Its place.** The command model never connects: it holds no `JDA`, registers nothing and stores nothing. The bot
  runtime (#7), built after it, owns the gateway, the router, the registrar, the messenger and the built-in `help` and
  `privacy` commands. The command model is built and tested with no runtime.
- **One definition, one handler.** One definition and one handler serve the slash form, the typed form and, where
  declared, a context-menu entry. A command that exists in the context menu alone is possible. Every other command
  answers in both forms, and none is switched off for one.
- **Two ways to define.** A command is defined by subclassing the library's open command classes or through a builder.
  Both write one description and end in the same immutable, validated tree, whose node kinds are `Group`, `Leaf`,
  `UserMenu` and `MessageMenu`, to a depth of command, group and subcommand. Nothing after the tree tells the two styles
  apart.
  - A command object holds its definition only. Everything of one invocation is in a context made for that invocation,
    so one definition serves invocations that run at the same time.
  - A group has no handler, and its bare typed name shows its help.
  - A second declaration of a top-level name is an error, and no form extends a command declared elsewhere.
  - A definition error from either style fails start-up with every violation listed.
  - No open member is read, and no base hands `this` to another object, before a subclass's constructor has finished.
  - No reflection over a consumer's code, and no annotation that binds by name.
- **The old command kinds.** Each of the twelve names of
  [`legacy/src/main/kotlin/bottools/commands/`](../../../../legacy/src/main/kotlin/bottools/commands/) has a home: in
  the command model, or in the issue that owns what it needs ([§9.3](#93-the-old-command-kinds)). Two of those homes
  are bases that other modules build on this work, `OnlineCommand<T>` (#8) and `GameStatsCommand` (#10). Each is
  written on the public surface of the open classes, the scope and the context alone.
- **Ready-made subcommands.** `get`, `set`, `clear`, `enable` and `disable` are ready-made and available to every
  command. A property command has `get` and `set` from its definition, and whatever inherits it has them. `clear` is
  added by the command that wants it.
- **Options** are typed keys from named factories, with explicit names. A required option is bound before the handler
  runs.
- **Commands for a setting.** A setting is a group named after it: `reactionroles defaultrole get` and
  `reactionroles defaultrole set <role>`. `clear` returns it to its default or to "not configured". A `set` takes
  Discord's own picker for a role, a channel, a person, yes or no, a fixed list or a whole number, and text otherwise.
  The default role takes a role, never a member.
  - A property command is created as it is or extended. It takes its name as an argument, or wraps the Kotlin variable
    that holds its setting and is then named after it.
  - What it stands over is a typed value that belongs to a server or to a person, and is stored. No command stands
    over a plain variable of the bot.
- **Who may run a command.**
  - There are two levels. **Administrator** is exactly Discord's Administrator permission. **Manager** is Manage Server.
  - The commands of a server's setting are for administrators, to read and to change. A definition may restrict a
    command further, and may say that a server's administrators may not loosen it. It may never open one.
  - The bot decides in every form: a server can change a slash command's permissions in Discord's own settings, and a
    typed message passes them by.
  - **The decision is made by the library in one place, and the part of it that can be replaced is one question: has
    this server granted this command to this member?** A replacement can add access for a member who does not meet a
    command's level. It cannot refuse an administrator, open a command whose definition forbids loosening, or skip a
    check. Until a later permission system answers that question, nothing is loosened.
  - Discord's own default permission is set on a top-level command only when every command under it needs it.
- **A person's own setting.** Anyone sees anyone's value and changes only their own. A definition may hide other
  people's values. An administrator sees and changes anyone's value that belongs to their own server
  (`KvOwner.Member`). A value that holds in every server (`KvOwner.User`) is changed by its owner alone. Each
  definition says which of the two it is.
- **The other checks.** A cooldown is kept in memory and counts per person unless the definition says otherwise, and
  showing help uses none up. The bot's owner is the owner Discord names, a person or a team. A plugin is on in every
  server until it is switched off there.
- **The typed form** works by mention everywhere, by the bare prefix in direct messages, and by the bare prefix in
  servers when the switch is on. The prefix is `!`, overridable per server. A message that holds the mention alone gets
  the help its author may see. Edited messages, and messages from bots and webhooks, start nothing. The old spellings,
  such as `getcity`, are not generated: a plugin or an application adds the aliases it wants.
- **Suggestions while a person types** are part of the command model, for the slash form alone. A source shows nobody
  what the command itself would refuse them.
- **Acknowledgement.** A leaf is `Automatic` (the default: the dispatcher defers with the declared visibility when the
  handler has not answered by a deadline of about 2 seconds), `Manual` or `Immediate`. The deadline counts from the
  moment the command arrives, and the context exists before the checks run. The handler and the timer never both
  acknowledge, and no reply is lost.
- **Replies** are public unless the definition says private, and ping nobody unless the handler asks.
  - A private reply to a typed command goes by direct message with a short public note. With direct messages closed,
    the public reply holds nothing personal and names the slash command.
  - A private reply never reaches a channel: one that comes after the interaction's 15 minutes goes by direct message.
- **Failures are data,** shown through one replaceable `CommandMessages`. A refusal is a `Denial`, which a plugin can
  extend. In the slash form a refusal or an error is private wherever Discord still allows it. In the typed form it is
  a short reply in the same channel that does not repeat what was typed.
- **Help** is made from the tree and shows a person only what they may use.
- **One language.** Command names and descriptions are in one language. Messages can be translated through
  `CommandMessages`.
- **Component routes** cover buttons and every kind of select menu JDA offers, are registered at start-up, and outlive
  a restart. An id that carries the library's mark and that no route knows is answered "expired". An id without the
  mark is left unanswered, since an application may handle some components through JDA's own listeners. Forms are not
  built, and nothing rules them out.
- **Channel reservation** is carried in the form that is sound on today's Discord: a shorthand of the typed form for
  one group in one channel ([§7.15](#715-channel-reservation)).
- **No game's commands.** The library declares none. An application declares its game's top-level command and puts the
  stats framework's ready-made subcommands under it beside its own, by adding the parts or by extending the framework's
  `GameStatsCommand`.
- **The version** stays `1.0.0-SNAPSHOT` (`gradle.properties:3`).

Constraints the build already holds, which apply as they stand:

- Kotlin 2.5.0 at language and API version 2.5, `explicitApi()`, KDoc on every public declaration, and consumers on
  Kotlin 2.4.0 or newer (`CONTRIBUTING.md:98`).
- No Kotlin context parameter in a public signature (`CONTRIBUTING.md:111`). No `kotlin-reflect` on the library's
  classpath. No public `reified` or `inline` function that reaches a non-public declaration.
- Expected failures and lookups that can miss return `kotlin.Result`. A suspend call is wrapped with `suspendCatching`
  (`CONTRIBUTING.md:29`). Points in time are `kotlin.time` types (`CONTRIBUTING.md:31`).
- A named event goes through `EventLog`, with a row in `docs/logging-events.md` (`CONTRIBUTING.md:20`).
- Tests sit in `com.spartanlabs.testing.<set>.bottools.*`, one package per set (`CONTRIBUTING.md:10`). Test fixtures
  stay out of every publication (`CONTRIBUTING.md:24`).
- Every seam is placed in a stability tier on purpose.

### 1.2 Acceptance criteria

The issue's "Done when" names three groups of tests. In this repository's named test sets they are:

1. **Component set.** The typed parser, alias resolution, the validator and help pass as pure functions. The deferral
   timer passes on a controllable clock.
2. **Deterministic set.** The registration passes when compared with JDA's JSON. The alias and path tables pass. The
   `custom_id` codec passes.
3. **Nonfunctional set.** Overlapping invocations of one definition do not interfere.

[§13.3](#133-which-unit-meets-which-criterion) says which unit meets which.

---

## 2. Current state

### 2.1 The repository

- **The module.** `bottools-core` holds the packages `annotation`, `config`, `failure`, `id`, `logging`, `result`,
  `setting`, `storage` and `text` under `com.spartanlabs.bottools`. It has no command code: its ABI dump,
  `bottools-core/api/bottools-core.api`, names no `command` package. The other four feature modules hold no main code.
- **What the command model attaches to** in the module, all under
  `bottools-core/src/main/kotlin/com/spartanlabs/bottools/`:
  - `Setting<T>` (`setting/Setting.kt:38`): a `SettingKey`, a `TextCodec<T>` and an optional default. It "holds no value
    of a guild, no description and no rule about who may change it" (`setting/Setting.kt:15`), and its equality is
    identity. It is declared once, as a `val` with an initialiser, and never as a property with a getter, which would
    make another setting at each read (`setting/Setting.kt:19`). A key derived from another name goes through
    `SettingKey.parse`, since the combined length can pass the bound (`id/SettingKey.kt:65`).
  - Typed access to a server's setting: `read`, `write`, `readFormatted` and `writeParsed` on `GuildSettingStore`
    (`setting/SettingAccess.kt:41`, `:78`, `:103`, `:137`). The port's own `clear` removes a value
    (`storage/GuildSettingStore.kt:70`).
  - `PluginKvStore` (`storage/PluginKvStore.kt:71`), keyed by `KvKey(plugin, owner, text)` (`storage/KvKey.kt:25`),
    whose owner is `Global`, `Guild`, `User` or `Member` (`storage/KvOwner.kt:18`). No typed access to it exists.
  - `TextParser` and `TextCodec` (`text/TextParser.kt:31`, `text/TextCodec.kt:49`), both `@SupportedExtension`, and the
    supplied codecs of `TextCodecs` (`text/TextCodecs.kt:36`). Its id codecs read a mention or an unsigned id
    (`text/TextCodecs.kt:57`, `:65`, `:72`). The codec classes are `internal`, so the range of a number and the entries
    of an enumeration cannot be read from a codec.
  - The ids `GuildId`, `UserId`, `ChannelId`, `RoleId` and `MessageId`, and the names `PluginId`
    (`id/PluginId.kt:29`) and `SettingKey` (`id/SettingKey.kt:29`), which share the grammar of `NameSyntax`
    (`id/NameSyntax.kt:21`): lowercase segments joined by dots, at most 64 characters, with neither `:` nor `\`.
  - `BotToolsException` (`failure/BotToolsException.kt:23`), `ValueFormatException`
    (`failure/ValueFormatException.kt:17`), `suspendCatching` and the `Result` helpers.
  - `ConfigFailure`, which carries every `ConfigProblem` of one read (`config/ConfigFailure.kt:29`,
    `config/ConfigProblem.kt:19`).
  - `BotConfig` (`config/BotConfig.kt:35`), with `barePrefixInGuilds` under the key `typed.guild-prefix`
    (`config/BotConfigKeys.kt:87`) and `commandRegistration` (`config/BotConfigKeys.kt:91`). It has no field for the
    prefix itself or for a deferral deadline.
  - `EventLog` (`logging/EventLog.kt:59`) and `CoreEvents` (`logging/CoreEvents.kt:14`), Experimental.
  - The markers `@ExperimentalBotToolsApi` (`annotation/ExperimentalBotToolsApi.kt:27`) and
    `ExperimentalForInheritanceBotToolsApi` (`annotation/ExperimentalForInheritanceBotToolsApi.kt:27`).
  - `InMemoryStorage`, which implements every port, and an internal helper that finds the nearest declared name to a
    misspelled one (`config/NearestName.kt:10`).
- **The build.** `bottools-core` applies `java-test-fixtures` (`bottools-core/build.gradle.kts:3`) and declares
  `kotlinx-coroutines-test` for its tests (`bottools-core/build.gradle.kts:14`). JDA is 6.7.0 and jda-ktx 0.15.0
  (`gradle/libs.versions.toml:2`, `:3`). MockK is declared nowhere: the version catalog has no entry for it.
- **The fixtures** are the eight files of the storage contract suite, in
  `bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/`. No fake context exists.
- **The old command kinds** are the eleven files of `legacy/src/main/kotlin/bottools/commands/`, which is not built.
  - `Command` (`legacy/src/main/kotlin/bottools/commands/Command.kt:57`) keeps the server, member, channel, message,
    arguments and reply of the running invocation in its own fields (`:64` to `:87`).
  - Its `init` calls members that read the open `helpMessage` and `description` before a subclass exists (`:120`).
  - Its `get`, `set`, `enable` and `disable` are name groups for aliases, with no behaviour (`:111` to `:114`).
  - `SubCommand` hands `this` to its parent from its own `init`
    (`legacy/src/main/kotlin/bottools/commands/SubCommand.kt:10`).
  - `PropertyCommand` wraps a reference to a `String?` variable of the command, takes the variable's name, and reads
    and writes the value itself through `kotlin-reflect`
    (`legacy/src/main/kotlin/bottools/commands/PropertyCommand.kt:6`, `:12`). It adds its children only when
    `this::class == PropertyCommand::class` (`:16`).
  - `OnlineCommand` keeps the page it fetched, and the values cut from it, in fields of the command
    (`legacy/src/main/kotlin/bottools/commands/OnlineCommand.kt:20`, `:22`). `GameStatsCommand` extends it, and a game
    overrides its two hooks, `showStats` and `lastGame`
    (`legacy/src/main/kotlin/bottools/commands/GameStatsCommand.kt:92`, `:100`).
  - [`research/old-archetypes-and-blast-radius.md`](research/old-archetypes-and-blast-radius.md) §3.1 and §3.2 list
    every member and fault.

### 2.2 What the earlier designs hold

The parent design's command model ([`../architecture.md` §7.1](../architecture.md#71-command-model)) stands wherever
this document does not change it: the sealed node kinds; a builder marked with a `@DslMarker` whose `build()` returns
`Result`; options as typed keys read as `context[option]`; an alias table that is typed-only unless an alias is marked
for the slash form, resolved by longest match with a canonical path winning; the typed grammar; the prefix policy and
its three modes; the context with its reply surface; `Denial` and `ArgumentError` as data behind `CommandMessages`; help
as a pure function; and the tiers of [its §12](../architecture.md#12-extension-and-stability).
[§11](#11-amendments-to-the-earlier-documents) lists every place this design changes.

### 2.3 Verified outside-world facts the design rests on

Each is established in the findings file named. [`research/README.md`](research/README.md#verification-results) records
what held when the claims were checked on 2026-12-28.

| Fact | Source |
|---|---|
| Discord's limits on registered commands: the name pattern, the lengths, 25 options or subcommands at one place with required ones first, 25 choices, a depth of command, group and subcommand, 100 slash, 15 user and 15 message commands per scope, 8,000 characters per command, unique names per type and scope | [`../research/discord-platform-rules.md`](../research/discord-platform-rules.md) §3.1 |
| An interaction is answered within 3 seconds and its token lasts 15 minutes. The first answer, a deferral included, fixes whether replies are private. A follow-up sent directly after a deferral edits the loading message and keeps its visibility | the same file, §3.2; [`research/acknowledgement-on-a-deadline.md`](research/acknowledgement-on-a-deadline.md) F1 |
| Without `MESSAGE_CONTENT`, a message's content arrives for the bot's own messages, direct messages, messages that mention it and the target of a message command | [`../research/discord-platform-rules.md`](../research/discord-platform-rules.md) §3.4 |
| In JDA 6.7.0 the default member permissions, the contexts and the installation types are set on `CommandData`, the top-level command. `SubcommandData` and `SubcommandGroupData` have none of them | [`research/README.md`](research/README.md), "The libraries" |
| Only text, whole-number and number options allow suggestions, never beside choices. An answer holds at most 25 entries, and a request cannot be deferred | [`research/suggestions-while-typing.md`](research/suggestions-while-typing.md) F1, F3 |
| The server's owner and a holder of Administrator hold every permission. Manage Server is a server-wide permission that no channel changes. JDA computes a member's server permissions from the member each event carries, with no privileged intent and no member cache | [`research/command-access.md`](research/command-access.md) F1, F2, F11 to F13 |
| A bot token cannot change a server's command permissions | the same file, F5 |
| In Kotlin a base class is initialised before the properties of a derived class, and a constructor cannot call a `suspend` function. Kotlin 2.5.0 has no diagnostic for a leaked `this` or for an open member used in a constructor, and detekt 2.0.0-alpha.7 has no rule for either | [`research/open-command-classes-in-kotlin.md`](research/open-command-classes-in-kotlin.md) F2 |
| A member added to a released open class can stop a consumer's subclass compiling, stop it loading, or, when the new member is `open`, be overridden by an unrelated function without a word from the compiler | the same file, F6 |
| `@SubclassOptInRequired` applies to open and abstract classes and to interfaces that are not `fun` interfaces | the same file, claim 14 |
| Every project read that offers two styles of definition translates the declarative one into the programmatic one. The ones that mirror two public APIs by hand lose operations in one of them | [`research/two-definition-styles.md`](research/two-definition-styles.md) F1, F2 |
| Five frameworks defer after a delay of 1.5 to 2 seconds, three of them by default. None is on the JVM | [`research/acknowledgement-on-a-deadline.md`](research/acknowledgement-on-a-deadline.md) §4 |
| JDA's own acknowledgement flag stays set when the request fails or is cancelled, in 6.7.0 and in 6.8.0. jda-ktx's `await` cancels the request when its coroutine is cancelled | the same file, F3, F4 |
| `advanceTimeBy` of `kotlinx-coroutines-test` 1.11.0 runs what is scheduled strictly before the new time | the same file, claim 16 |
| A component's `custom_id` holds 1 to 100 characters and is unique within its message. JDA counts code points. Discord fails on an unpaired surrogate in one | [`research/component-routes.md`](research/component-routes.md) F1, F4, F5 |
| JDA fires a component event without requiring the id to be on the message, and the event's message can be absent for an ephemeral message | the same file, F12, F13 |
| JDA 6.7.0 and 6.8.0 offer six kinds of component that carry a `custom_id`: the button and five select menus. Discord's documentation added two more kinds on 2026-12-17 that JDA does not know | [`research/README.md`](research/README.md#verification-results) |
| JDA's command JSON has no stable key order, its pretty form sorts keys, and `Commands.fromList` reads `toData()` back, filling JDA's defaults | [`research/testing-without-discord.md`](research/testing-without-discord.md) F1, F2 |
| MockK 1.14.13 is the newest release. Three faults that concern `Result` and value classes are fixed upstream and are in no release | the same file, F7 |
| The Message Content intent is granted to a whole application, and a command is registered for an application or a server, never for a channel | [`research/channel-reservation.md`](research/channel-reservation.md) §3.2, §3.3 |

---

## 3. Assumptions

Nothing in the findings was compiled or run, and nothing was sent to Discord
([`research/README.md`](research/README.md#verification-results), "Not reproduced"). What the design relies on beyond
the facts above:

| Assumption | If it turns out false |
|---|---|
| `fun interface CommandPart { fun CommandScope.declare() }` compiles at Kotlin 2.5 under the builder's `@DslMarker`, and a lambda makes one | `CommandPart` is a plain interface and each factory returns an object. No other system changes |
| A consumer's subclass that calls the base's final members from property initialisers and `init` blocks behaves as the specification says, and a member added to a released base breaks a subclass in the ways [§2.3](#23-verified-outside-world-facts-the-design-rests-on) names | A probe in the unit of the open classes shows the difference before anything is released, and the rule on the member set is adjusted to what the probe shows |
| A reference to a variable gives its name and reads its value with no reflection library. Read once construction is over, a variable that is declared below the code that wraps it, or that a subclass overrides, gives its final value, while the same read during construction gives nothing and raises no error. Kotlin tells a constructor over a reference from one over a name, and lets no class pass a reference to its own variable to its base's constructor. Each held on Kotlin 2.4.0 with stand-ins for the library's types. None was compiled at Kotlin 2.5 or against the library's own types | A probe in the unit of a setting's commands shows the difference before anything is released. A reference that cannot be read without `kotlin-reflect` ends the form over a reference, and the form with a name and a setting stays ([§7.14](#714-commands-for-a-setting)) |
| In a class that takes `OnlineSupport` by delegation, a handler written inside the class calls the interface's `fetchAndShow` and not the function of the same name. It held on Kotlin 2.4.0 with stand-ins for the library's types, with the builder's marker on the scopes alone and on the contexts too: in a builder block inside a `CommandPart` that a lambda makes, with `suspend` steps, in a server-only leaf, and with no `leaf` member on the group class. With the marker on a command class or on `CommandPart` the same call did not compile. Where the contexts carry the marker, a step whose receiver is the plain context could not read the server of a server-only leaf, and a step that keeps its handler's own context type could. None of it was compiled at Kotlin 2.5 or against the library's own types | The tests of the unit `online-command` of #8 show the difference, by the wording that answers a failed fetch, before the interface leaves the Experimental tier. `OnlineCommand<T>` and the function do not depend on it |
| A follow-up sent after a public deferred response has been completed may be private | A private first answer after a public deferral goes by direct message, with the note in the completed loading message. The rule of [§7.8](#78-the-context-and-its-replies) for a first answer whose visibility differs changes, and nothing else |
| A click on a component of an ephemeral message carries the whole message | The check of a click against its message is skipped for a message flagged ephemeral, which only its recipient can use |
| Every message the bot sends, an interaction's replies included, names the bot's own account as its author | The check reads the application id of the message instead |
| A follow-up sent after a component's silent deferred update is a new message and chooses its own visibility | A route's refusal is sent before any deferral, and a route that replies privately is declared `Manual` or `Immediate` |
| Discord counts the 3 seconds from an instant close enough to the event's arrival that 1 second covers delivery, queueing and the deferral's round trip | A second bound, counted from the interaction's creation time, joins the timer. `Immediate` is already the mode for a bot whose events arrive late |
| Discord counts an id's 100 characters as code points, as JDA does | The codec counts UTF-16 units, which is stricter. Every field the library writes is ASCII, so only a consumer's parts are affected |
| The margins are sound: a 2-second default, a 2.5-second ceiling for one leaf, 10 seconds before the 15 minutes, a typing indicator every 8 seconds | Only the default values change, when a running bot measures them |
| Strict MockK mocks of JDA 6.7.0's event and action classes work on Java 21 and Kotlin 2.5.0, with `-XX:+EnableDynamicAgentLoading` | The two adapters are tested through JDA's own request capture, in the integration set alone. The line between the adapters and the rest does not move |
| The tests resolve a `kotlin-reflect` that suits Kotlin 2.5.0 beside MockK, which is built against Kotlin 2.2.21 | `bottools-core` declares `testImplementation(kotlin("reflect"))` |
| One interaction and one message can be driven through real JDA objects over a mocked requester, as JDA's own suite drives other entities | The reply port's two rules, one acknowledgement and the flags on the wire, rest on reading JDA's source at each change of its version, as a step of the unit that moves JDA |
| The comparison of the registration after a round trip through JDA behaves as its sources read | The two sides are compared as structures, with numbers normalised |
| The library's plugins (#11 to #15) define their commands by the open classes before `1.0.0`, so the classes are proven while they can still change | The classes ship `1.0.0` behind `@ExperimentalBotToolsApi` and graduate in a feature release ([§15](#15-considerations), 5) |
| A shipped command is written on `OnlineCommand<T>` before `1.0.0`: `profile` and `lastmatch` of the stats framework (#10), or the weather plugin (#14). MagicBot's Dota 2 command is written on `GameStatsCommand` before then | The base that no command is written on by then ships `1.0.0` behind `@ExperimentalBotToolsApi` and graduates in a feature release. `GameStatsCommand` never ranks above `OnlineCommand<T>`, so it is Experimental wherever that class is ([§15](#15-considerations), 7 and 11) |
| A shipped plugin is built on a component route before `1.0.0`: the weather plugin's step for an ambiguous place (#14) | The routes ship `1.0.0` Experimental and graduate with the first plugin built on them, the poker plugin (#18) at the latest |
| A channel named in typed text is named by a mention or an id. A channel the bot cannot view reaches it with its name obfuscated | Nothing changes: a channel is never found by its name |
| What Discord's client does with a late or an empty list of suggestions, and how often it asks, has no bound | Nothing changes: the design takes no figure from either |

The three rules that rest on reading Discord's documentation are each confirmed by one call against Discord from a test
application, made by hand: the private follow-up and the click on an ephemeral message before `1.0.0`, in the unit that
builds the rule where a test application exists by then and at the live check otherwise. The third, that a bot token
may read a server's command permissions, concerns the later permission system alone
([§4](#4-non-goals)).

---

## 4. Non-goals

- **No connection, registration or storage.** The gateway, the router, the registrar, the messenger and the built-in
  `help` and `privacy` commands are the bot runtime's (#7).
- **No game's command and no game subcommand.** The link, profile, last match, tracking and news subcommands, and the
  `GameStatsCommand` built from them, are the stats framework's (#10). A game's top-level command is the application's.
- **No loosening of a command by a server.** That is the later permission system's (below). Three things belong to it
  and are not offered here:
  - a definition that requires another Discord permission, such as Ban Members, as its access. Here such a condition
    is a check, which sets no default permission and cannot be loosened;
  - a server narrowing a command;
  - administrators handing others their reach over members' values.
- **No forms.** A route or a leaf that would open one is not deferred first, and the id codec serves a form's id, so
  forms can be added.
- **No commands installed for a person.** The parent design leaves them out of `1.0.0`
  ([`../architecture.md` §4](../architecture.md#4-non-goals)), so a member of a server the bot is not in never
  reaches the access decision.
- **No names in several languages.** They can be added later.
- **No typed form** for suggestions or for a command that exists in the context menu alone.
- **No exclusive channel and no reading of messages without a trigger.** A reservation refuses no other command and
  needs no privileged intent.
- **No waiting for a click in memory,** no signed ids, and no route that matches by pattern.
- **No cache of suggestions** in the library and no ranking by closeness.
- **No embed helpers, no list of mentioned members and no speech** ([§9.3](#93-the-old-command-kinds)).
- **No online command class in this work.** `OnlineCommand<T>` is a unit of the HTTP call surface (#8), in
  `bottools-http` ([§15](#15-considerations), 7).
- **No page fetching, cookies or text cutting,** in that class or anywhere else.
- **No command over a plain variable of the bot.** A property command stands over a setting of a server or of a
  person, which is stored ([§7.14](#714-commands-for-a-setting)).
- **No permissions of a person in a server resolved from a direct message.** A component that needs a level is refused
  in a direct message.
- **No model checker.** The acknowledgement's state sits behind a lock, which the ordered cases on virtual time cover.
- **No published fake context.** Publishing the fixtures is #17.
- **No move of the event-capture test helper.** It belongs to the SQLite storage (#6).
- **No edit to `legacy/`.**

**Follow-ups this design leaves, each with its owner:**

- **The permission system** is a new issue of this repository, not a unit of this work.
  - **Title:** "Per-server command permissions: grant a command to a role or to a Discord permission".
  - **Scope.** A server's administrators loosen a command for their own server by mapping a role or a Discord
    permission to it. The system keeps its own map for each server through the storage ports, from a role or a
    permission to a command path, where a path can stand for the group under it. It answers the question of
    `AccessGrants` from that map, declares its own commands `Access.Administrator.locked()`, and has that seam leave the
    Experimental tier. Its design settles the three points this design leaves to it: whether a definition may require
    another Discord permission as its access, whether a server may narrow a command, and whether administrators may
    hand others their reach over members' values.
  - **What it finds ready.** The seam and its request ([§7.5](#75-access)): the command's canonical path, its
    effective access, the server, the channel, the member, the member's roles and server permissions, and the other
    person where the question is about someone else's value. The lock is honoured outside the seam, so no map can open
    a locked command.
  - **What Discord allows a bot** ([`research/command-access.md`](research/command-access.md) §3.2, §6):
    - the typed form follows the bot's answer alone;
    - a slash command that Discord's default permission hides stays hidden until the server also allows the role on
      that top-level command in Discord's own settings, since a bot token cannot change a server's command
      permissions;
    - a bot token can read them, by Discord's specification and three libraries' practice, and a change is reported by
      an event that needs no intent. One call against Discord confirms the read before the system relies on it;
    - Discord's own command permissions name a role, a member or a channel and never a permission, belong to a
      top-level command and are lost when a command is renamed.
  - **What it has to watch.** A grant keyed by a command path is orphaned by a rename. Help asks the seam once for
    every command a person does not meet, so a stored map wants a cache for each server.
- **MockK's three rules** ([§7.17](#717-the-fake-context-and-the-tests)) go when a MockK release carries the fixes: the
  first unit that moves MockK drops them.
- **Graduations,** each recorded in the changelog by the entry `ready-for-1-0-0` of
  [the roadmap of bottools and MagicBot](../../94-bottools-and-magicbot/architecture.md#8-extension-and-stability):
  the component routes, once a shipped plugin is built on them, and the member set of the open classes, which is
  closed there, with those of `OnlineCommand<T>` and `GameStatsCommand`. `AccessGrants` graduates with the permission
  system, channel reservation with its first consumer, and `OnlineSupport` with the first shipped group command built
  on it.
- **The fake context's public face** is settled when the fixtures are published (#17).

---

## 5. Module and package layout

### 5.1 Packages

Everything is in `bottools-core`. The fake context is in the module's unpublished `testFixtures` source set.

```
com.spartanlabs.bottools.command               The shared vocabulary: CommandPath, Invocation, InvocationLocation,
                                               Visibility, Acknowledgement.
com.spartanlabs.bottools.command.option        Option keys and their factories; ArgumentError; Suggestion,
                                               SuggestionSource, SuggestionContext.
com.spartanlabs.bottools.command.access        Access, AccessGrants, AccessRequest; the decision (internal).
com.spartanlabs.bottools.command.check         Precondition, CheckContext, Denial and its kinds; the supplied checks;
                                               the plugin switch.
com.spartanlabs.bottools.command.message       CommandMessages and its English default; HelpPage.
com.spartanlabs.bottools.command.context       CommandContext, GuildCommandContext, MenuTarget, ReplyFailure; the
                                               context, the reply port, the acknowledgement's state and timer, and
                                               the port for what is sent outside an event (all internal).
com.spartanlabs.bottools.command.definition    commandTree, CommandTreeBuilder, the scopes and their settings,
                                               CommandPart, CommandTree, CommandNode, CommandDefinitionFailure; the
                                               open command classes; the description and the freeze (internal).
com.spartanlabs.bottools.command.registration  Discord's rules and the projection to JDA's CommandData (internal).
com.spartanlabs.bottools.command.typed         PrefixPolicy, IncomingMessage, TypedTrigger; the alias table, path
                                               resolution, the parser and the entity lookup (internal).
com.spartanlabs.bottools.command.help          HelpRenderer.
com.spartanlabs.bottools.command.component     The route factories, ComponentRoute, Audience, ComponentContext,
                                               ComponentState; the id codec and the checks of a click (internal).
com.spartanlabs.bottools.command.setting       The five verbs; PropertyCommand and its per-person variant.
com.spartanlabs.bottools.command.reservation   The reservation part; its store (internal).
com.spartanlabs.bottools.command.dispatch      The dispatcher and what it is given (internal).
com.spartanlabs.bottools.command.jda           The mapping from JDA's events and the two reply adapters (internal).

com.spartanlabs.bottools.annotation            + BotToolsDsl, the builder's @DslMarker.
com.spartanlabs.bottools.setting               + PersonalSetting<T> and typed access to PluginKvStore.
com.spartanlabs.bottools.config                + two fields of BotConfig.
com.spartanlabs.bottools.logging               + the command model's names in CoreEvents.

com.spartanlabs.testing.support.bottools.command    The fake context and the recording port (testFixtures).
com.spartanlabs.testing.<set>.bottools.command.*    Tests, by set (test).
```

`com.spartanlabs.bottools.command.jda` is the only package of the command model that names a JDA event or a JDA request.
The others name JDA's data types alone: a reply's `MessageCreateData`, an attachment, a `Permission`.

> **Dated note, 2026-12-29 — the kinds of channel an option takes** ([`110-command-options/plan.md`](110-command-options/plan.md#52-where-jda-is-visible)).
> **Here:** JDA is visible in a reply's data types, an attachment, a `Permission` and `native`. **Now:** and in the kinds
> of channel an option takes, `ChannelType`.

> **Dated note, 2026-12-31 — where Discord's rules stand**
> ([`113-command-registration/plan.md`](113-command-registration/plan.md#53-where-the-rules-stand)). **Here:**
> Discord's rules stand in `command.registration`, as in the graph of §5.2 and the Registration row of §6. **Now:**
> they stand in `command.definition`, beside the model's own, because the freeze applies them, and
> `command.registration` holds the projection alone.

> **Dated note, 2026-12-31 — where the access decision stands**
> ([`114-command-access/plan.md`](114-command-access/plan.md#53-where-the-decision-stands)). **Here:** the decision
> stands in `command.access`, beside `Access`, `AccessGrants` and `AccessRequest`, as in the Access row of §6. **Now:**
> it stands in `command.check`, beside `Denial`, because it returns one, and a `Denial` carries the `Access` that was
> needed. In `command.access` the two packages would use each other, which §5.2 rules out.

Two bases stand in other modules and belong to their issues ([§15](#15-considerations), 7 and 11). Each uses the public
surface of `command.definition`, `command.option`, `command.context` and `command.message` alone:

- `OnlineCommand<T>`, with `OnlineSupport` for a group, in `com.spartanlabs.bottools.http.command` of `bottools-http`
  (#8). It is the one package of that module that uses the command model, so the call surface itself still names no
  command type.
- `GameStatsCommand` and the stats framework's ready-made parts, in `com.spartanlabs.bottools.stats.commands` of
  `bottools-stats` (#10).

### 5.2 Dependency direction

```mermaid
graph TD
    vocab[command<br/>CommandPath · Invocation · location]
    option[option<br/>Option · ArgumentError · Suggestion]
    access[access<br/>Access · AccessGrants]
    check[check<br/>Precondition · Denial]
    message[message<br/>CommandMessages · HelpPage]
    context[context<br/>CommandContext · replies]
    component[component<br/>routes · ComponentContext]
    definition[definition<br/>scopes · parts · classes · tree]
    registration[registration<br/>rules · projection]
    typed[typed<br/>PrefixPolicy · aliases · parser]
    help[help<br/>HelpRenderer]
    csetting[command.setting<br/>verbs · PropertyCommand]
    reservation[reservation]
    dispatch[dispatch<br/>the dispatcher]
    jda[jda<br/>event mapping · reply adapters]
    core[(id · text · setting · storage · failure<br/>result · config · logging)]
    JDA[(JDA 6.7.0 · jda-ktx 0.15.0)]

    option --> vocab
    access --> vocab
    check --> access
    message --> option
    message --> check
    context --> message
    context --> access
    component --> context
    definition --> context
    definition --> component
    registration --> definition
    typed --> definition
    help --> definition
    csetting --> definition
    reservation --> definition
    dispatch --> typed
    dispatch --> help
    dispatch --> registration
    dispatch --> reservation
    jda --> dispatch
    vocab --> core
    csetting --> core
    jda -.-> JDA
```

An arrow reads "uses". Each package may also use every package its targets use, and all of them use the rest of core.
There are no cycles: the shared vocabulary sits below everything, `HelpPage` sits with the messages so that the context
can show a help page without knowing the tree, and a component route knows the context but not the definitions it is
registered with. No package of core outside `command` uses `command`, and no package of `command` uses the bot
runtime's packages, which do not exist yet.

The modules above core use `command` through its public surface, along the module edges the parent design already has
([`../architecture.md` §5.2](../architecture.md#52-dependency-direction)). The two bases of [§5.1](#51-packages) add
no edge and change the kind of none:

```mermaid
graph TD
    subgraph core[bottools-core]
        classes[command.definition<br/>LeafCommand · GroupCommand · the scope]
        ctx[command.context<br/>CommandContext]
        msg[command.message<br/>CommandMessages]
    end
    subgraph http[bottools-http]
        surface[http<br/>ApiClient · HttpFailure]
        online[http.command<br/>OnlineCommand · the two steps as a function · OnlineSupport]
    end
    subgraph stats[bottools-stats]
        game[stats.commands<br/>the parts · GameStatsCommand]
    end
    weather[bottools-plugins<br/>the weather command]
    app[The application<br/>the command of its game]

    online --> surface
    online --> classes
    online --> ctx
    online --> msg
    game --> classes
    game --> online
    weather --> online
    app --> game
```

- **`bottools-http` already depends on core as `api`,** which a public superclass from core needs. Core cannot depend
  on `bottools-http`, and `bottools-plugins` does not depend on `bottools-stats`. `bottools-http` is therefore the
  lowest module that knows an `HttpFailure` and that both the weather plugin and the stats framework reach.
- **`bottools-stats` reaches core and `bottools-http`** through the edges it has: the first for `GroupCommand` and the
  scope, the second for `OnlineCommand<T>`, which its `profile` and `lastmatch` each are. It uses nothing of
  `OnlineSupport`.

### 5.3 Third-party libraries

| Library | Version | Scope | Arrives with |
|---|---|---|---|
| `io.mockk:mockk` | 1.14.13 or newer, in this repository's own version catalog | `testImplementation` of `bottools-core`, never of its fixtures | the JDA adapters ([§7.16](#716-the-jda-adapters)), with `-XX:+EnableDynamicAgentLoading` on that module's test tasks |
| `net.dv8tion:JDA`, `club.minnced:jda-ktx` | 6.7.0 and 0.15.0, unchanged | `api` and `implementation` | — |
| `org.jetbrains.kotlinx:kotlinx-coroutines-test` | 1.11.0, unchanged | `testImplementation` and `testFixturesApi`, as today | — |

The build framework's catalog names no mocking library, so MockK is declared in `gradle/libs.versions.toml`. It brings
`kotlin-reflect` to the tests' classpath alone. No published runtime classpath changes.

---

## 6. System inventory

| System | One-sentence responsibility | Package |
|---|---|---|
| Options | Declare each argument of a command once, as a typed key that knows its slash form and its typed form | `command.option` |
| Definitions | Record what the builder and the classes declare in one description, and freeze it into one immutable tree or a list of every violation | `command.definition` |
| Open command classes | Let a command be defined by subclassing, on top of the same description | `command.definition` |
| Registration | Hold a tree to Discord's rules and project it to JDA's registration data | `command.registration` |
| Access | Decide who may run a command from two levels, a lock and one replaceable question | `command.access` |
| Checks and messages | Refuse an invocation for a reason other than access, and turn every refusal and failure into a message | `command.check`, `command.message` |
| Typed invocation | Turn a message into a command path and bound arguments, as pure functions | `command.typed` |
| Context and replies | Carry one invocation and turn each reply into the right call for the state it is in | `command.context` |
| Dispatcher | Take one invocation from its arrival to its handler and its answer, along one path | `command.dispatch` |
| Suggestions | Answer Discord's requests for suggestions from a source declared on an option | `command.option`, `command.dispatch` |
| Help | Render what a person may use, from the tree | `command.help` |
| Context-menu entries | Offer a command in the menu of a person or of a message | `command.definition` |
| Component routes | Route a click on a button or a select menu to a handler registered at start-up | `command.component` |
| Commands for a setting | Give a setting, a server's or a person's own, its ready-made subcommands | `command.setting` |
| Channel reservation | Let a server make one group the meaning of a short typed word in one channel | `command.reservation` |
| JDA adapters | Translate JDA's events into invocations and the reply port into JDA's requests | `command.jda` |
| Fake context | Run a handler, a request for suggestions or a click without Discord, on the library's own context | `testFixtures` |

All of them are parts of one system of the parent design, the command model
([`../architecture.md` §6](../architecture.md#6-system-inventory)). The additions to `setting`, `config` and `logging`
([§7.18](#718-additions-to-the-rest-of-core)) extend systems of the phase before this one.

Two bases that other modules build on the open classes, `OnlineCommand<T>` and `GameStatsCommand`, belong to the parent
design's outbound HTTP and stats framework. They are drawn here as far as they meet the command model
([§15](#15-considerations), 7 and 11).

---

## 7. Systems

### 7.1 Options

**Owns.** The typed keys a leaf declares, their factories, the binding of one raw value to one option, and the kinds of
failure of an argument.

**Must not own.** The values of an invocation (the context's), how typed text is split into arguments (the typed
parser's), or the running of a source of suggestions (the dispatcher's).

- **An option is an immutable value:** an explicit name and description, Discord's option type, its bounds, its
  choices, and whether a value is always there. No name is taken from a Kotlin identifier.
- **The key's type says whether a value is always there.** An option that is required or has a default is read as
  `context[option]`. One that may be absent is read as `context.optional(option): Result<T>`.
- **Factories are top-level and named,** neither `reified` nor `inline`: `stringOption`, `integerOption`,
  `numberOption`, `booleanOption`, `userOption`, `roleOption`, `channelOption`, `mentionableOption`, `attachmentOption`,
  and `textOption`, a text option whose value a core `TextParser<T>` makes. A new kind of option arrives as a new
  factory, so both styles of definition get it and it reserves no name in any class.
  - Their refinements are a fixed list of at most 25 choices, a range, a length, the kinds of channel, one greedy last
    text, a default, and the invoker as the default of a person option.
  - `textOption` joins the command model to core's parsing vocabulary: a duration, an enumeration of more than 25
    entries, a setting's key and an emoji are each a `TextParser` away, and a setting's own codec is one.
- **A person, a role and a channel option yield `UserId`, `RoleId` and `ChannelId`.** A mentionable option yields a
  person or a role. An attachment option yields JDA's attachment, which is data with no connection. Ids are what the
  rest of the design works in:
  - a setting's `set` takes Discord's picker for a `Setting<RoleId>`, and one type parameter ties the option to the
    setting only when the option yields a `RoleId`;
  - a request for suggestions carries a person, a role or a channel as a bare id, since Discord sends no object with it;
  - a select menu of a component route yields ids;
  - the typed form reads a mention or an id through `TextCodecs`' id codecs with no call to Discord;
  - the fake context supplies an id with no mock, while a live JDA entity cannot be made without a connection.

  The entity behind an id is reached through the context's native event ([§7.8](#78-the-context-and-its-replies)).
  The parent design has such an option yield a JDA entity ([§15](#15-considerations), 9).
- **Each option knows both forms:** the data Discord registers, and how its typed text is read. Text goes through the
  option's parser, a yes or no through `TextCodecs.boolean`'s spellings, and an id through the matching id codec.
- **`ArgumentError`** is a sealed set of stackless failures: missing, unparseable with what was expected, out of range,
  not among the choices, too many, an unclosed quote, and an unknown subcommand with candidates. None carries what was
  typed.

**Failure model.** Binding a value returns `Result.failure(ArgumentError)`. A factory throws for no fault of a
definition: a name or a list of choices that Discord would refuse is a violation at the freeze
([§7.2](#72-definitions)).

**Tier.** Stable Core ([§10](#10-extension-and-stability)).

### 7.2 Definitions

**Owns.** The one internal description of the commands, the scope that writes it, parts, the collector of
contributions, the freeze with the model's own violations, and the tree.

**Must not own.** Discord's registration rules ([§7.4](#74-registration)), or the running of anything.

**One writer.** The builder's scope is the only way into the description. The open classes hold a piece of the same
description and write to it through the same functions ([§7.3](#73-the-open-command-classes)), so the class style is the
builder with inheritance on top. A builder that made class instances would put every builder block under the class
style's rules of initialisation, and a public third model would be a third surface to keep compatible.

**The scopes** are marked with the `@DslMarker` `BotToolsDsl` and are closed to implementation by a consumer. No
command class carries the marker, and `CommandPart` does not: a builder block written inside a class then reaches the
class's own members, its collaborators and what it takes by delegation among them ([§15](#15-considerations), 7).

- `CommandScope` is a place where commands are declared: `leaf`, `guildLeaf`, `group`, `userMenu`, `messageMenu`, and
  `add(part)`.
- `GroupScope` is a `CommandScope` that also states its group's settings.
- `LeafScope` states its leaf's settings, declares options with `add(option)`, which returns the option, and takes the
  handler, a `suspend CommandContext.() -> Unit`. `guildLeaf` hands its handler a `GuildCommandContext`.
- **A node's settings** are everything it can state besides its name and its description: its long help, its
  visibility, its acknowledgement, its access, its checks, its cooldown and its menu entries. The scope of a node is
  its settings plus what only the builder writes. The settings are one type for both styles, so an attribute added
  later reaches both at once.

> **Dated note, 2026-12-29 — the settings of a group and of a leaf** ([`111-command-definition/plan.md`](111-command-definition/plan.md#55-the-scopes-and-a-nodes-settings)).
> **Here:** the settings of a node are one type, its acknowledgement included. **Now:** two. `NodeSettings` holds what
> every node can state, and `LeafSettings` extends it with what a leaf alone can, its acknowledgement now and its menu
> entry later. Each is one type for both styles.

**A ready-made part is a value.**

```kotlin
public fun interface CommandPart {
    public fun CommandScope.declare()
}
```

- It has no parent and no mutable state. It is told what it acts on by the arguments of the factory that makes it, so
  the compiler checks it.
- It declares fresh nodes each time it is mounted, one node, several or none, so one part can sit under several
  parents. A handler learns the path it was invoked by from its context. No part spells or stores a path.
- **One mount operation, `add(part)`,** serves every mix: a builder block mounts a class, and a class mounts a
  builder-made part, since a command written as a class is itself a part.

**The collector.** `commandTree { }` opens a `CommandTreeBuilder`, and `contribute(owner: PluginId) { }` takes one
contribution. The bot runtime calls it for each plugin and for the application.

- **Every contribution names its owner,** so every node knows the plugin that declared it. A command's stored state, a
  person's own value or a component's state, is keyed by that id, and the plugin's switch finds it.
- **An application's own commands carry the application's own `PluginId`.** No id is reserved for them: the key-value
  rows they store are reported by dataset name (`kv.<pluginId>`), so an application-chosen name is what a person reads.
- A contribution also declares its aliases ([§7.7](#77-typed-invocation)) and registers its component routes
  ([§7.13](#713-component-routes)).

**One freeze.** A declaration only records, in both styles, and throws for no fault of the definition. After every
contribution, `build()` expands the parts, checks the whole description, and returns `Result<CommandTree>`: the tree, or
a `CommandDefinitionFailure` that lists every `CommandViolation`, in the shape `ConfigFailure` has. Each violation names
the command path and the plugin that contributed the node.

- **Children are grouped by name before any table is made.** A second declaration of a name under one parent is a
  violation, never a merge or an overwrite: a top-level name declared by two plugins, and two parts that declare one
  name under one parent.
- **Depth is checked while parts are expanded,** so a part that includes itself stops at the limit as a violation.
- **The model's other rules:** a group has at least one child; a menu sits at the top; an option's name is unique in
  its leaf; a greedy text is the last option. Each later system adds its rules to the same pass, Discord's among them.
- **The description is sealed at the freeze.** A later write to it, such as an `add` from inside a handler, throws
  `IllegalStateException`.

> **Dated note, 2026-12-29 — a violation of no command** ([`111-command-definition/plan.md`](111-command-definition/plan.md#58-the-freeze-and-its-rules)).
> **Here:** each violation names a command path and a plugin. **Now:** the path is absent where the fault belongs to no
> command.

**The tree** is an immutable copy: data, and a `suspend` function for each leaf.

- `CommandNode` is sealed: `Group`, `Leaf`, `UserMenu`, `MessageMenu`. A node holds its path, its description, its
  owner and its settings as they hold at that node: its access combined with every ancestor's
  ([§7.5](#75-access)), and its own checks after its ancestors'.
- A leaf also holds its options, in order. Its function is not a public member.
- No field and no type says which style wrote a node.
- The alias table, the path table and the registered routes are frozen with it.

**Failure model.** A definition error is `Result.failure(CommandDefinitionFailure)` from `build()`, and fails start-up.
A write after the freeze is a programming error and throws.

**Tier.** Stable Core.

### 7.3 The open command classes

**Owns.** The class style: the bases a consumer extends, and the one-function command.

**Must not own.** Any capability the scope lacks, any data of an invocation, or any check of its own: the freeze checks
a class as it checks a builder block.

**The classes.**

```kotlin
public abstract class Command internal constructor(name: String, description: String) : CommandPart

public abstract class GroupCommand(name: String, description: String) : Command(name, description)
public abstract class LeafCommand(name: String, description: String) : Command(name, description)
```

- `Command` is the common root. Its constructor is `internal`, so only the library's bases extend it and the library
  can still give it `internal` members.
- `GroupCommand` holds children and has no handler. `LeafCommand` has a handler and no children, and
  `GuildLeafCommand` is the leaf whose handler takes a `GuildCommandContext`. A missing handler is therefore a compile
  error, and a group cannot have one.
- The commands of the context menu ([§7.12](#712-context-menu-entries)) and the property commands
  ([§7.14](#714-commands-for-a-setting)) are further bases of the same shape. A property command has no abstract
  member and is `open`, so it is also created as it is.
- `FunctionCommand` is the command made from one function, the old `MethodCommand`. It is `final`: its name, its
  description, its options and its function are constructor arguments, so it can gain parameters freely.
- No type marks a child. A `GroupCommand` or a `LeafCommand` is a top-level command or a child by where it is added,
  so the old `SubCommand` has no class of its own.

**Where a subclass states its definition.**

| What | How |
|---|---|
| The name and the description | arguments of the base constructor, which keeps its two parameters for good |
| An option of a leaf | a plain `val`, set through the registering call: `private val city = add(stringOption("city", "Which city"))`. The call returns its argument and is not marked as a call whose result must be used |
| A child or a ready-made part of a group | `add(…)` in an `init` block: another command, or any `CommandPart` |
| Every optional attribute | `settings`, one protected property that holds the node's settings, the same type the scope has |
| The handler of a leaf | the one member a subclass overrides: `protected abstract suspend fun handle(context: CommandContext)` |

> **Dated note, 2026-12-29 — what `settings` is in a class** ([`111-command-definition/plan.md`](111-command-definition/plan.md#55-the-scopes-and-a-nodes-settings)).
> **Here:** `settings` is the same type for every node. **Now:** it is a `NodeSettings` in a group class and a
> `LeafSettings` in a leaf class, so a group class cannot state an acknowledgement.

```kotlin
class Forecast(private val weather: WeatherProvider) : LeafCommand("weather", "The weather at a place") {
    private val place = add(stringOption("place", "A city or a postal code"))
    init { settings.cooldown(10.seconds) }
    override suspend fun handle(context: CommandContext) { context.reply(weather.at(context[place])) }
}
```

**What a subclass may do while it is constructed.** It calls `add` and `settings` from property initialisers and
`init` blocks. Those are `final` members of the base that write only into the base's own state, which Kotlin
initialises before any property of the subclass.

- The base reads nothing open while it is constructed, and hands `this` to no other object. A part holds no parent, so
  adding one hands nothing out either.
- The base cannot call the handler early: a constructor cannot call a `suspend` function, so the compiler itself
  forbids it.
- The handler takes the context as a parameter and not as a receiver. A member extension would put two implicit
  receivers in its body, and a marker that both carried would hide the class's own options there.
- Options are not delegates: a delegate would make the property look as if it held the value of one invocation.

**What a subclass must not do.**

- Use, from an `init` block, a property declared below it: Kotlin runs initialisers in textual order. The library
  switches detekt's `PropertyUsedBeforeDeclaration` on for its own commands, and the KDoc of the bases says so. A
  reference handed to a property command is no such use: the variable behind it is read at the freeze
  ([§7.14](#714-commands-for-a-setting)).

  > **Dated note, 2026-12-30 — the reach of the rule** ([`112-command-classes/plan.md`](112-command-classes/plan.md#59-the-order-of-declarations)).
  > **Here:** detekt's `PropertyUsedBeforeDeclaration` is on for the library's own commands. **Now:** it is on for every
  > source of every module, because detekt cannot tell a command from another class.
- Keep anything of one invocation in a field. The language cannot forbid a `var` in a consumer's subclass. What holds
  the rule is the design: the context carries everything of one invocation and is all a handler is given, and a test
  runs overlapping invocations of one definition, with a faulty command as its control
  ([§7.17](#717-the-fake-context-and-the-tests)).
- Call `add` or change `settings` after the freeze: both throw.

**What survives the freeze.** A command written as a class survives only as the receiver inside its leaf's function.
Its constructor's collaborators keep working, and no node exposes the instance.

**The member set is closed at `1.0.0`.** A member added to a released open class can break a consumer's subclass at
compile time, at load time or, for an `open` member, silently
([§2.3](#23-verified-outside-world-facts-the-design-rests-on)).

- The public and protected members of each open class are `name`, `description`, `add`, `settings`, the handler and
  `declare`. A property command adds `setting`, `get`, `set` and `clear`
  ([§7.14](#714-commands-for-a-setting)). The KDoc of each base lists them as names a subclass cannot reuse.
- Later growth goes onto the settings, into top-level factories and into extensions. No constructor parameter and no
  abstract member is added to a released base.
- The validator's `apiCheck` records such an addition like any other line, so a test over the open classes' blocks of
  the `.api` file guards the set.
- **A base that another module builds on these classes is an open class under the same rule.** It lists its own set,
  the members it inherits and those it adds, and closes it as these are closed, with a guard over its own module's
  `.api` file. `OnlineCommand<T>` adds its two steps and the step for a failure, and makes the handler final.
  `GameStatsCommand` adds `track` and `news` ([§15](#15-considerations), 7 and 11).

**How subclassing is offered.** The bases are plainly `abstract`, and the property commands plainly `open`. An opt-in
for subclassing would sit on every command a consumer writes, to warn of a risk the closed member set removes.

**Keeping the two styles in step.** The class bases have no capability the scope lacks, and the library's own
ready-made parts are written against the public scope alone, as another module's are. One table of tests writes each
feature both ways and compares each node's declared fields, the registration and the help page, and compares handlers
by running them. Every unit that adds a feature both styles can state adds its row. A base of another module keeps to
the same rule: what it gives the class style is also a function or a part that a builder block uses
([§15](#15-considerations), 7 and 11).

**Failure model.** None of its own: a faulty class is a violation at the freeze.

**Tier.** Stable Core, with the member set closed ([§15](#15-considerations), 1, 2 and 5).

### 7.4 Registration

**Owns.** Discord's rules on registered commands, as violations of the freeze, and the projection of a tree to JDA's
`CommandData`.

**Must not own.** The call that registers (the bot runtime's registrar), or any decision at run time: nothing Discord's
client enforces is read when a command runs.

- **Discord's rules join the one pass of the freeze:** the pattern and the case of a name; the lengths; 25 options or
  subcommands at one place, with required options first; at most 25 choices; no choices beside a source of
  suggestions; the depth; 100 slash, 15 user and 15 message commands; 8,000 characters for one command; a name that is
  unique for its type.
- **The projection is a pure function of a validated tree.** JDA throws at the first fault it meets, and the library
  reports all of them, so JDA's data is built only once the tree is known to be valid.
- **Discord's default permission** exists on a top-level command alone. It is set from the weakest level under that
  command, and only when every leaf under it needs one: any leaf open to everyone sets none; otherwise any leaf at
  `Manager` sets Manage Server; otherwise it is Administrator. The permission bits are never combined: Manage Server
  and Administrator have no bit in common, and a default with no bit hides a command from managers.
- **The contexts** of a top-level command are the server alone when every leaf under it is server-only or needs a
  level, and the server and the bot's direct messages otherwise. The installation type is the server's.
- **An alias marked for the slash form** is registered as a path of its own and counts against the limits.
- **The comparison with JDA's JSON** is made after a round trip through JDA: the expected JSON is parsed with
  `Commands.fromList`, both sides are rendered with `toData().toPrettyString()`, and the two are compared keyed by
  command type and name. The order of keys and of commands and JDA's defaults stop mattering. The order of options and
  of choices, which a person sees, still counts. The expected files are reviewed by hand, under
  `bottools-core/src/test/resources/`, and state the contexts, the installation types and the default permission
  outright.

> **Dated note, 2026-12-31 — the length of a text**
> ([`113-command-registration/plan.md`](113-command-registration/plan.md#52-texts-without-the-spaces-around-them)).
> **Here:** the lengths. **Now:** the whitespace around a description and around the name of a choice is left out first,
> and the lengths hold for what is left.

**Failure model.** A broken rule is a `CommandViolation` of the freeze.

**Tier.** None: the rules and the projection are internal, and the bot runtime, in the same module, calls them.

### 7.5 Access

**Owns.** What a definition declares about who may run it, the one decision, its replaceable part, and the question of
acting on another person's value.

**Must not own.** Any other condition: the bot's owner, the bot's permissions and a consumer's own rule are checks
([§7.6](#76-checks-and-messages)), which can only narrow and which no grant passes by.

**What a definition declares** is an `Access`: a final class with a private constructor, the values `Everyone`,
`Manager` and `Administrator`, and `locked()` for "a server's administrators may not loosen this".

- `Manager` is Discord's Manage Server and `Administrator` is Discord's Administrator, and nothing else.
- It is a final class and not an `enum` or a sealed type: a `when` over either can be exhaustive with no `else`, so a
  later value would break a consumer's build.
- **A node's access is its own combined with every ancestor's:** the stricter level, and locked when any of them is.
  No part and no subcommand opens what encloses it, in either style.
- The two levels are the whole vocabulary of a definition. The ready-made commands of a server's setting declare
  `Administrator`, so "restrict further, never open" holds by construction.

**One place decides.** One internal function serves the dispatcher, help, suggestions and component routes:

| Order | Case | Result |
|---|---|---|
| 1 | The command is open to `Everyone` | passes |
| 2 | The invocation is outside a server | refused: a level exists in a server alone |
| 3 | The member holds Administrator, the server's owner included | passes |
| 4 | The member holds the level's permission | passes |
| 5 | The command is locked | refused |
| 6 | `AccessGrants` is asked | `true` passes, `false` is refused, and a failure is refused and logged as a named event |

Then the checks run, for everyone, administrators included.

- **The permissions are the member's in the server,** computed from the member each event carries. No privileged
  intent and no member cache is needed, and a channel's overwrites change neither level. A manager in a time-out is
  refused, since Discord takes Manage Server from them for as long as it lasts.
- **The decision comes first.** It runs before options are bound and before a source of suggestions is asked, so
  nobody learns a command's arguments or data from a command they may not use.

**The replaceable part only adds.**

```kotlin
@ExperimentalBotToolsApi
public fun interface AccessGrants {
    public suspend fun isGranted(request: AccessRequest): Result<Boolean>
}
```

- It is asked only about a member who does not meet the level of an unlocked command, and the default grants nothing.
- **Whatever an implementation does, it cannot shut an administrator out, open a locked command or skip a check,**
  since those three rules are applied outside it. A failing store refuses only someone who would have been refused.
- `AccessRequest` is a final class with a public constructor, so that a consumer can test its own implementation. It
  carries the command's canonical path, its access, the server, the channel, the member, the member's roles and server
  permissions, and the other person where the question is about someone else's value.
- It carries no JDA object and not the form of the invocation, so the answer is the same in every form.
- A refusal is a `Denial` that carries the level needed.

**A person's own value** is a second question, asked once the target is known:

| Acting on | Read | Change |
|---|---|---|
| Their own value | yes | yes |
| Another member's value that belongs to this server (`KvOwner.Member`) | yes unless hidden, then as `Administrator` | as `Administrator` |
| Another person's value that holds in every server (`KvOwner.User`) | yes unless hidden, then no | no |

"As `Administrator`" is the same decision, asked with that level and the other person in the request. The last row is
decided before the seam, so no grant reaches it. The context can put this question
([§7.8](#78-the-context-and-its-replies)), so a part of another module asks it as the library's own parts do.

**Failure model.** A refusal is `Result.failure(Denial)`. A failure of `AccessGrants` refuses.

**Tier.** `Access` is Stable Core. `AccessGrants`, `AccessRequest` and the place that installs an implementation are
Experimental until the permission system is built against them ([§4](#4-non-goals)).

### 7.6 Checks and messages

**Owns.** The conditions besides access that refuse an invocation, the cooldown, the refusal as data, and the one
interface that turns every refusal, failure and note into a message.

**Must not own.** The access decision, or what a handler replies.

- **`Precondition`** is an open interface with one `suspend` question over a `CheckContext`, whose failure is a
  `Denial`. A plugin writes its own. A node's checks run after its ancestors', and all must pass.
- **`CheckContext`** says who asks, where, about which command, with the member's roles and server permissions, the
  bot's permissions there and the read ports. It is not a `CommandContext`:
  - help and suggestions ask the checks about a command that no invocation of its own exists for;
  - a check has no reply to give, since its refusal is data.
- **A check has no side effect,** so help, suggestions and component routes ask the same checks the dispatcher asks.
- **The supplied checks:**
  - `GuildOnly`, which `guildLeaf` and `GuildLeafCommand` imply;
  - `BotPermissions`, over JDA's `Permission` values;
  - `Owner`, which asks an internal port for the owner Discord names, a person or a team
    ([§8.3](#83-the-seam-to-the-bot-runtime));
  - `GuildEnabled`, which reads the plugin's switch for the server.
- **The plugin's switch** is a `Setting<Boolean>` under the key `plugin.<id>.enabled`, on by default. One public
  function makes it from a `PluginId`, so the runtime's gate and the administration plugin use the same key. A plugin
  id too long for a setting key is a violation at the freeze.
- **The cooldown** is a limiter, not a question: the dispatcher alone applies it, when a handler is about to run. Help
  and suggestions never read it, so showing help uses none up. It is kept in memory on the injected monotonic time
  source, counts per person unless the definition names another scope, and is lost at a restart.
- **`Denial`** is an open, stackless failure. The supplied kinds say what was missing: the level, the server, the
  owner, the bot's permissions, the plugin's switch, the time left of a cooldown.
- **`CommandMessages`** is one interface with an English default. It renders a `Denial`, an `ArgumentError`, an unknown
  command, a handler's failure, the notes of a reply ([§7.8](#78-the-context-and-its-replies)), a help page, and the
  texts of the ready-made commands. A member added later has a default body. The context exposes it, so a ready-made
  part words its replies as the rest of the bot does. A base of another module words through it too, with members in
  core's own types: the two texts of `OnlineCommand<T>` for a source that fails are added by its unit
  ([§15](#15-considerations), 7).

> **Dated note, 2026-12-31 — two more kinds of refusal**
> ([`114-command-access/plan.md`](114-command-access/plan.md#55-the-kinds-of-refusal)). **Here:** the supplied kinds
> say what was missing: the level, the server, the owner, the bot's permissions, the plugin's switch, the time left of
> a cooldown. **Now:** two more stand beside them. One says that it could not be checked whether the server has granted
> the command. It carries the level needed and has the failure as its cause, so a failing `AccessGrants` (§7.5) is not
> told as a level that is not met. The other says that a value is its owner's alone. It carries no level, and neither
> does the refusal outside a server, although §7.5 has a refusal carry the level needed: no level would let the person
> in there.

**Failure model.** `Result.failure(Denial)`. A check that fails otherwise refuses, and is logged as a named event.

**Tier.** `Precondition`, `Denial` and `CommandMessages` are `@SupportedExtension`, as the parent design places them.
`CheckContext` is Stable Core to call, and implementing it needs the opt-in.

### 7.7 Typed invocation

**Owns.** The way from a message to a command path and bound arguments: the prefix policy, the aliases, path
resolution and the argument parser.

**Must not own.** The reading of messages (the runtime's router hands them over), or anything that needs a connection:
every function here is pure, with what it looks up handed in.

- **`PrefixPolicy`** answers one `suspend` question, whether an `IncomingMessage` starts a command, with a
  `TypedTrigger` or a failure. It has three supplied modes: the mention, always; the bare prefix in direct messages,
  always; the bare prefix in servers, when the switch is on.
  - `IncomingMessage` is free of JDA: the text, its author, whether a bot or a webhook wrote it, the place, a thread's
    parent channel, and whether the text opens with the bot's own mention.
  - A message from a bot or a webhook starts nothing. An edited message never reaches the policy: the dispatcher takes
    no event for one.
- **The prefix** is the server's own where it has set one, and the bot's otherwise.
  - The server's is a `Setting<String>` under the key `core.prefix`, with no default of its own.
  - The bot's is a new field of `BotConfig`, `typedPrefix`, under the key `typed.prefix`, with `!` as its default. It
    is also the prefix in direct messages.
  - The bare prefix in servers is read only where `BotConfig.barePrefixInGuilds` is on and the runtime holds the
    Message Content intent.
- **Aliases** are declared in a contribution, against canonical paths, in the parent design's phrase form. An alias
  maps one or several typed words to a path, and is typed-only unless it is marked for the slash form. The table is
  built at the freeze. An alias declared twice, and one whose target is not in the tree, are violations.
- **Path resolution** is a pure function over the frozen tables: the longest match among canonical paths and aliases,
  ignoring case, with a canonical path winning over an alias of the same words. It yields a node and the words left.
  A group with no further word resolves to its help. The channel's reserved group, or none, is one of its inputs
  ([§7.15](#715-channel-reservation)).
- **The argument parser** is a pure function. Its inputs are one value that can gain a member, never a list of
  parameters, so a later input breaks no caller.
  - Words are split with quotes honoured, the typographic ones included. Nothing is lowercased, and a word that starts
    with `@` or `#` is kept.
  - Options bind by position in the order they are declared, and by name, as `name=value` and `--name value`, for any
    option. One greedy last text takes the rest. An optional person, role or channel is matched by what its word is.
  - A person, a role and a channel are a mention or an id. An attachment option takes the message's attachments.
    Choices are checked.
  - A role or a channel given as a bare id is looked up through `EntityResolver`, an internal port, so that the typed
    form takes only what the slash form's picker would offer. The message adapter implements it over the event's own
    server, whose roles and channels JDA holds, and the tests supply a fake. It needs nothing of the runtime.
- **An unknown command** in mention mode is answered with the nearest names, found by core's existing helper
  ([§9.4](#94-adoption-verdicts)). Under a shared bare prefix it is met with silence.

**Failure model.** No trigger is a failure of the policy, and nothing happens. A faulty argument is
`Result.failure(ArgumentError)`.

**Tier.** `PrefixPolicy`, with `IncomingMessage` and `TypedTrigger`, is `@SupportedExtension`, as the parent design
places it. The alias table, path resolution, the parser and `EntityResolver` are internal.

### 7.8 The context and its replies

**Owns.** Everything of one invocation, the reply operations, the acknowledgement's state and its timer.

**Must not own.** Which command runs or who may run it (the dispatcher's), or a connection: it reaches Discord through
two ports.

**`CommandContext`** is made for each event and never shared. It carries:

- the `Invocation` (`Slash`, `Typed`, `UserMenu` or `MessageMenu`), the invoker, the `InvocationLocation` (a server and
  a channel, or a direct message), the canonical path and the alias used;
- the bound options, the target of a menu, and the locale where Discord gives one;
- the two stores, `GuildSettingStore` and `PluginKvStore`, and the id of the plugin that declared the command;
- `CommandMessages`, the reply operations, and the access question of [§7.5](#75-access);
- `native`, the one accessor of JDA's event.

`GuildCommandContext` is the context of a server-only leaf, with a server that is always there. The context is free of
JDA except for `native` and for the data types of a reply.

**The reply operations** are `reply`, `defer`, `edit` and `followUp`. Each returns a `Result`. A reply is public unless
the leaf is declared private or the call says otherwise, and it pings nobody unless the handler asks: the context sets
a reply's allowed mentions itself and never relies on JDA's process-wide default.

**Two ports.**

- The **reply port** is internal, one instance for each event, with `suspend … : Result<T>` methods that take finished
  values. Two adapters implement it, one for an interaction and one for a message ([§7.16](#716-the-jda-adapters)),
  and a hand-written fake records it. The context builds the whole message before it calls the port.
- What is sent **outside the event** goes through a second internal port: a direct message, a channel message once the
  interaction's token has run out, and an edit of either. The bot runtime implements it over its messenger
  ([§8.3](#83-the-seam-to-the-bot-runtime)).

**The acknowledgement.**

- **The mode** is a sealed value on the leaf: `Automatic(after)`, `Manual` or `Immediate`.
- **One lock around one state.** The timer and every reply operation take one `Mutex` around a sealed, internal state
  (open, deferred, answered, dead), hold it until Discord has answered, and make the call where cancellation cannot cut
  it. The loser of the race then knows what the winner did. JDA's own acknowledgement flag is not that state.
- **The timer** is a coroutine of its own. It waits for what is left of the deadline since a monotonic mark taken when
  the event reached the process, on a coroutine context that handlers cannot fill.
  - The deadline is 2 seconds by default, a new field of `BotConfig`, `answerDeadline`, under the key
    `commands.answer-deadline`. One leaf may state its own, up to 2.5 seconds, and a value outside that is a
    violation at the freeze.
  - `Manual` arms no timer. `Immediate` defers as soon as the context exists, before the checks.

**What each operation becomes,** in the slash form:

| | Open | Deferred | Answered | Past the 15 minutes |
|---|---|---|---|---|
| `reply` | the first response | with the deferral's visibility: an edit of the loading message. With the other: the loading message completed with a short note, then a follow-up with the visibility asked for | a follow-up | public: a channel message. Private: a direct message |
| `followUp` | as `reply` | as `reply` | a follow-up | as `reply` |
| `defer` | the deferral | nothing | nothing | a failure |
| `edit` | as `reply` | as `reply` | an edit of the first answer the handler gave | an edit of a message the bot itself sent late, else a failure |

- **The race is invisible.** What a person ends up seeing, and who can see it, is the same whether the timer or the
  handler won.
- A follow-up is never the first thing sent after a deferral: Discord treats it as an edit that keeps the deferral's
  visibility.
- An edit with nothing to edit behaves as a reply. A first reply that carries files is sent as a deferral and an edit.
- **Past the 15 minutes** is read at each operation, from the arrival mark, with a margin of 10 seconds. A private
  reply never falls back to a channel, and a public one that the channel refuses goes to the invoker by direct message.

**What Discord refuses** maps to kinds of `ReplyFailure`, each with one behaviour:

| Cause | What the context does |
|---|---|
| An unknown interaction on the first response | the reply is delivered as one past the 15 minutes, and a named event is logged |
| An interaction already answered elsewhere | nothing is sent anywhere, and a named event is logged at error level |
| A transport failure on the first response | the failure is returned and nothing is sent again, since Discord may have received it |
| The handler answered through the native event | a private reply goes by direct message, since the hook's visibility is then unknown, and a named event is logged |
| Direct messages closed | the public note that names the slash command |

**When the handler ends,** the timer is cancelled. In the `Automatic` and `Immediate` modes a handler that returned
without replying gets a short default answer from `CommandMessages` and a named event. In the `Manual` mode it is only
logged. A failure is answered privately while Discord still allows it, and publicly once a public acknowledgement has
fixed that.

**The typed form** has no acknowledgement and no deadline.

- A public reply is a message in the same channel. A private one is a direct message with one short public note for
  the invocation. With direct messages closed, the public reply holds nothing of the handler's and names the slash
  command.
- `defer` shows a typing indicator, sent again every 8 seconds until the first reply or the handler's end, under the
  same lock so that none follows the reply. `Automatic` arms the same timer and shows typing only for a slow command.
- A refusal or an error is a short reply in the same channel that does not repeat what was typed.

**Failure model.** Each operation returns `Result.failure(ReplyFailure)`. A failure of JDA that is a
`CancellationException` is returned as a failure and never rethrown as a cancellation.

**Tier.** `CommandContext` and `GuildCommandContext` are Stable Core to call. Implementing either needs the opt-in
`ExperimentalForInheritanceBotToolsApi`. `native` is Experimental. The state and both ports are internal.

### 7.9 The dispatcher

**Owns.** The one path of every invocation, the presentation of its failures, and the named events of the command
model.

**Must not own.** A JDA listener, a coroutine scope or a registry: the runtime's router calls it once for each event.

**The order,** for a slash, a typed or a menu invocation:

1. The arrival mark is taken by the caller, as the first thing it does with the event, and handed in.
2. The invocation is resolved to a node: by its registered path, by the prefix policy and path resolution, or by a
   menu's name.
3. The context is made, over the event's reply port. `Immediate` defers now. `Automatic` arms the timer, counted from
   the arrival mark.
4. The access decision is asked.
5. The checks run, for everyone.
6. The options are bound. A required option is bound before the handler runs.
7. The cooldown is taken, and the handler runs.
8. The timer is cancelled, a handler that did not reply gets the default answer, and a failure is presented.

- **A refusal at step 4 or 5 and an error at step 6** are shown through `CommandMessages`: privately in the slash form
  where no public acknowledgement has gone out, and as a short reply in the typed form.
- **A handler's exception never escapes.** It is logged as a named event and answered with the generic message. A
  `CancellationException` of the caller propagates.
- **Named events** join `CoreEvents`, each with a row in `docs/logging-events.md`: an event that arrived late, a
  handler that failed, a handler that did not reply, an interaction lost or answered elsewhere, a failure of
  `AccessGrants`, and the failures of suggestions and routes. No event carries what a person typed or the value of an
  option.
- **One definition, many invocations.** Each invocation runs in the coroutine of its caller with a context of its own.
  The dispatcher's only shared state that changes is the cooldown's table.

Suggestions ([§7.10](#710-suggestions)) and clicks ([§7.13](#713-component-routes)) take shorter paths of the same
dispatcher, with the same decision and the same checks.

**Failure model.** Nothing is returned to the caller but completion: every failure is answered, logged or both.

**Tier.** None: the dispatcher is internal.

### 7.10 Suggestions

**Owns.** The declaration of a source on an option, the context a source sees, and the answer to a request.

**Must not own.** A cache, or a rule finer than the command: which rows belong to the invoker stays with the source.

- **A source is part of an option's definition,** given to its factory: a
  `suspend SuggestionContext.() -> Result<List<Suggestion<W>>>`. Only the text, whole-number and number factories take
  one, since only those three of Discord's types allow suggestions, so asking for one elsewhere does not compile.
  - Both styles make options through the factories, so both get suggestions with no second mechanism, and a ready-made
    part brings its sources with it.
  - `W` is what Discord sends back, a text, a whole number or a number, not the option's parsed type.
- **A source sees** the typed text as it is, unvalidated; the other options that are filled and valid, where a person,
  a role or a channel is a bare id; the invoker, the place and the read ports. It has no reply, no deferral and no
  bound options, so `SuggestionContext` is a type of its own.
- **The dispatcher owns the answer.** It finds the leaf and the option, asks what would refuse this invocation here
  (the plugin's switch, the server requirement, the access decision and the checks), runs the source under one cut-off
  counted from arrival, trims to Discord's limits and replies once.
  - The cut-off is the answer deadline of [§7.8](#78-the-context-and-its-replies). The dispatcher awaits the source
    under it and does not wait for a source that ignores its cancellation.
  - A refusal, a failure and a late source all answer with an empty list. A failure and a late source are logged as
    named events, without the typed text.
  - The list is cut to 25 entries in the source's order. A label too long is shortened, and an entry whose value is
    blank or too long is dropped.
  - No deferral exists for a suggestion, and the cooldown is neither read nor used.
- **The library asks the access decision itself.** None of the frameworks read runs a command's own checks on a
  request for suggestions, which leaves the leak to the author of every source.
- **Fixed lists use choices.** A list fixed at start-up with at most 25 entries is a choice list, which Discord
  enforces and the typed parser checks. A longer one, or one that depends on the server, is a source. One pure helper
  filters a list by what was typed, ignoring case.
- The typed form has no suggestions.

**Failure model.** A source returns a `Result`, and the dispatcher also catches what it throws. Every failure is an
empty list.

**Tier.** The declaration, `Suggestion` and `SuggestionContext` to call are Stable Core, with the option factories they
belong to. Implementing `SuggestionContext` needs the opt-in.

### 7.11 Help

**Owns.** The rendering of what a person may use, as a pure function of the tree.

**Must not own.** The `help` command itself, which the bot runtime declares, or the wording of a page, which is
`CommandMessages`'.

- `HelpRenderer` takes the tree, a path and who is looking, and returns a `HelpPage`: the description and the long
  help, a usage line made from the declared options (`<required> [optional] a|b|c`), the children, and the aliases
  under their canonical path.
- **It shows only what the invoker may use.** For each node it asks the access decision and the checks, and never the
  cooldown.
- The dispatcher shows a page in two places of its own: a group typed with no further word, and a message that holds
  the bot's mention alone.

**Failure model.** A path that names no node is a failure, shown as an unknown command.

**Tier.** `HelpRenderer` and `HelpPage` are Stable Core, as the parent design places the renderer.

### 7.12 Context-menu entries

**Owns.** The commands of a person's and of a message's context menu, alone or as a second way into a leaf.

- **A command in the menu alone** is a `UserMenu` or a `MessageMenu` node: `userMenu(name) { }` and
  `messageMenu(name) { }` in the builder, `UserMenuCommand` and `MessageMenuCommand` among the classes. It has a
  handler, an access and checks, no description and no options, and its name may hold capitals and spaces.
- **A menu entry of a leaf** is one of the leaf's settings. It names the entry and the option the target fills, and
  the freeze adds a menu node that shares the leaf's function. The leaf's other options are then optional or have a
  default, which the freeze checks.
- **The target is on the context,** apart from the invoker: a `MenuTarget`, which is a person, or a message with its
  id, its author and its text. The JDA entity is reached through `native`.
- A menu node is a top-level command of its type, registered beside the slash commands, 15 of each at most. It has no
  typed form.

**Failure model.** A menu under a group, and a leaf's entry whose options cannot all be bound, are violations at the
freeze.

**Tier.** Stable Core: the two node kinds are part of the sealed set, and the classes are open command classes.

### 7.13 Component routes

**Owns.** The routing of a click on a button or a select menu: the routes, their ids, the checks of a click, the
context of a click and the state a component keeps.

**Must not own.** The components of a message, which a handler builds with JDA's own types, or a wait for a click.

- **A route is a typed token** from one factory for each kind JDA offers: `buttonRoute`, `stringSelectRoute`,
  `userSelectRoute`, `roleSelectRoute`, `mentionableSelectRoute` and `channelSelectRoute`. The token both makes the id
  and receives the click, so no route name is typed twice. A contribution registers its routes, and a name registered
  twice is a violation.
  - The kinds are not a sealed type a consumer matches on, because the set grows: a form later, and the menu action
    item of Discord's documentation once JDA offers it.
  - A select's handler reads what was selected as texts or as ids, already checked against the menu.
- **The id** is `b1:<route>:<owner>:<server>[:<part>]*`: the mark of the library and of the grammar's version, a route
  name of at most 32 characters in the grammar of core's names, the owner and the server as base-36 ids or empty, and
  parts in which `\` and `:` are escaped.
  - The whole is at most 100 code points, and U+0000 and unpaired surrogates are refused. The codec is an internal pure
    function that refuses an id over the limit when it encodes, so the grammar can change with no change of the public
    surface.
  - An id is readable by everyone who sees its message. It holds a route name, two ids and what the message already
    shows, and it is not signed.
- **A click is routed only when the interaction's message was written by the bot itself and holds an enabled
  component with exactly that id and of that kind.** The message in the payload is Discord's copy, so this ties the id
  to what the bot posted with no signature and no secret. A select's values are checked against the same component.
- **"Expired" answers the library's own ids alone.** An id with the mark that no route knows, or that fails the check
  against the message, is answered "expired". An id without the mark is left unanswered: an answer would take the
  acknowledgement from the application's own listener for that component.
- **Who may use a component is declared on the route:** an audience, the invoker alone or anyone, with no default, and
  the same access declaration a command has. Both are decided for the person who clicks, when they click. Every refusal
  is a new private reply and never an edit. A route that needs a level is refused in a direct message.
- **`ComponentContext`** is made for each click and shares the reply operations. The three acknowledgement modes apply
  to a route, and a route's deferral is the silent deferred update.
- **State** is kept, in this order of preference:
  1. in the id's parts or in a select's option values, which need no storage and survive a restart;
  2. in `PluginKvStore`, through `ComponentState`: a random 22-character id as the part, a required expiry in the
     value, and `remove` as the claim of a one-time action. The key carries a fixed prefix, so the runtime can sweep
     what has expired.
- A reply whose components repeat an id is refused before it is sent, since Discord refuses the whole message.

**Failure model.** An id that does not fit is a failure when it is made. A click that fails a check is answered and
never reaches the handler.

**Tier.** A Supported Extension by purpose, as the parent design places it, released behind `@ExperimentalBotToolsApi`
until a shipped plugin is built on a route ([§15](#15-considerations), 6).

### 7.14 Commands for a setting

**Owns.** The ready-made subcommands of a setting, a server's or a person's own.

**Must not own.** The setting, its codec or its store (core's `setting` and `storage`), or the registry of settings
(the bot runtime's).

- **The five verbs are factories of parts,** in one spelling for both styles: `get(setting)`, `set(setting, input)`,
  `clear(setting)`, `enable(flag)` and `disable(flag)`. Each declares one leaf of its name that acts on the target it
  is given.
  - `get` shows the value as its codec formats it, or "not configured". `clear` removes the stored value, which returns
    the setting to its default or to "not configured". `enable` and `disable` write `true` and `false` to a
    `Setting<Boolean>`.
  - They are written against the public scope alone. Their texts come from `CommandMessages`.
  - A property command has `get`, `set` and `clear` as members of its own as well, bound to its setting. No other
    base class has a member for a verb ([§15](#15-considerations), 3).
- **`set` learns Discord's option type from its `input`,** an option whose value type is the setting's: `roleOption`
  for a `Setting<RoleId>`, a yes or no for a `Setting<Boolean>`, a choice list for a fixed list. With no `input`, `set`
  takes a text and parses it with the setting's codec. A `Setting<T>` exposes no display text, no command name and
  nothing to choose an option type from. The description and the `input` are therefore arguments, and the name is an
  argument or the name of the variable that holds the setting.
- **A setting is a group named after it.** `PropertyCommand<T>` is a `GroupCommand` that takes the name, the
  description, the setting and the `input`, and has `get` and `set` from its constructor, so whatever inherits it has
  them. Its `clear` is ready-made too, a member bound to its setting, and is not added until a subclass adds it in
  its `init`:

  ```kotlin
  class DefaultRoleCommand : PropertyCommand<RoleId>(
      "defaultrole", "The role a new member gets", DefaultRole, roleOption("role", "The role"),
  ) {
      init { add(clear) }
  }
  ```

  In the builder the same group is `group("defaultrole", …) { add(get(DefaultRole), set(DefaultRole, …)) }`.
- **A property command can be created as it is, or extended.** It is `open` and has no abstract member, so a value
  that needs nothing beyond `get` and `set` needs no class of its own. `clear` is added from inside the class, so a
  property command that offers it is extended, which an object expression does in place. In the builder the group
  holds the three verbs.
- **It is a group, so it stands at the top or directly under a top-level command.** One step deeper, its `get` and
  `set` would be a fourth level, which the freeze refuses.
- **It can wrap the variable that holds the setting,** and is then named after it:

  ```kotlin
  abstract class TournamentCommand(name: String, game: GameId) : GroupCommand(name, "Tournaments of one game") {
      protected val matchesChannel =
          Setting(SettingKey.parse("tournaments.${game.value}.matches_channel").getOrThrow(), TextCodecs.channelId)

      init {
          add(PropertyCommand(::matchesChannel, "Where matches are posted", channelOption("channel", "The channel")))
      }
  }

  class DotaCup : TournamentCommand("dotacup", GameId("dota2"))
  ```

  A person types `dotacup matcheschannel get` and `dotacup matcheschannel set <channel>`.
  - **The variable holds the setting and not a value.** A server is named at each read, as in the store's
    `read(guild, matchesChannel)`. A getter cannot suspend, and Kotlin allows no reference to a member that is also an
    extension, so neither a value nor a server can stand behind the reference.
  - **The name is the variable's, in lower case:** `matcheschannel`, in the form of the library's own `defaultrole` and
    `lastmatch`. It is the one name the command model takes from a Kotlin identifier. The case is folded by a rule
    that does not follow the host's language. The result is held to Discord's rules at the freeze as any name is, so
    a variable whose name is longer than 32 characters is a violation.
  - **No reflection is involved.** A property reference is a value the compiler makes. It gives its name and reads its
    variable with no reflection library and no look into the class that declares it.
  - **The reference is read in two steps.** Its name is taken when the command is constructed, which reads nothing of
    the object that declares the variable. Its setting is read once, when the parts are expanded at the freeze, by
    which time every such object is complete. A variable declared below the code that wraps it, and an `open` one
    that a subclass overrides, are therefore read as they finally are. Read while the enclosing command is still
    being constructed, either would give nothing, and no error would say so before the first invocation. A reference
    that cannot be read at the freeze is a violation.
  - **A name can be given beside the reference,** as a further argument, since a renamed variable otherwise renames
    the command on Discord. Neither name moves what is stored: the key is the setting's.
  - **The form that takes a name and a setting stays,** for a setting declared elsewhere. Kotlin tells the two
    constructors apart by their first argument. A class that extends `PropertyCommand` wraps a variable declared
    outside itself or takes the form with a name, since no class can pass a reference to its own variable to its
    base's constructor.
  - **One key belongs to one setting.** The variable is a `val` with an initialiser, as `Setting` asks
    (`setting/Setting.kt:19`): a getter would make another setting at each read, and the command would hold one and
    every other reader another. A base that is extended once for each game builds the key from a constructor
    argument, never from a member that a subclass gives, and through `SettingKey.parse`, since a derived name can pass
    the key's length (`id/SettingKey.kt:65`). Built from a literal, the key would be one for every command that
    extends the base, and all of them would share one stored value.
  - **The command model keeps no registry of settings** ([§8.3](#83-the-seam-to-the-bot-runtime)), so it does not see
    two settings under one key. The bot runtime's registry refuses the second among the settings contributed to it
    ([`../4-phase-2-core-foundation/architecture.md` §7.5](../4-phase-2-core-foundation/architecture.md#75-settings)).
- **The commands of a server's setting declare `Administrator`** and are server-only. The enclosing group can lock
  them or add a check. Nothing can open them.
- **A person's own setting** is a `PersonalSetting<T>` ([§7.18](#718-additions-to-the-rest-of-core)), which says
  whether the value belongs to a member of one server or to a person everywhere. Its verbs and
  `PersonalPropertyCommand<T>`, the old `TargetablePropertyCommand`, are open to everyone and follow the table of
  [§7.5](#75-access): an optional person names whose value is meant, a definition may hide other people's values, and
  a value that holds in every server has no way to be changed for someone else. `PersonalPropertyCommand<T>` is
  created, extended and named in the same ways, over the variable that holds a `PersonalSetting<T>`.

**Failure model.** Text that does not parse is an `ArgumentError`. A store's failure is shown as an error. A setting
with no value and no default reads as "not configured", which is no failure. A reference that cannot be read at the
freeze is a violation.

**Tier.** Stable Core.

### 7.15 Channel reservation

**Owns.** A shorthand of the typed form: in a reserved channel, a first word that names no command and no alias is read
under the reserved group, so `@Bot play` means `@Bot music play`.

**Must not own.** The slash form, which is unchanged; other commands, none of which is refused; or a message with no
trigger, which the bot does not read.

- **Canonical paths and aliases resolve first,** so `help`, `privacy` and every other command keep working in a
  reserved channel.
- **One ready-made part,** `channelReservation()`, is added to a top-level group in either style. It adds
  `reserve [channel]` and `unreserve [channel]` and marks the group as one that can be reserved.
  - The mark is not a public member of the scope: the freeze sets it where it expands the part. It is the one part of
    the library that the freeze knows by its type, because what it adds is a rule of the typed parser and not a
    command's behaviour. Both styles add the same value, so the two still cannot differ.
- **Who may run them** is what a change to a server's setting requires: `Administrator`.
- **The freeze refuses a clash:** a group that can be reserved whose subcommand's name is also a top-level name or the
  first word of an alias.
- **The parser stays pure.** The dispatcher looks the channel's reservation up, only for a message that already
  matched a trigger and whose first word resolved to nothing, and hands it in.
- **The store** is one entry of `PluginKvStore` for each channel, owned by the server (`KvOwner.Guild`), under the
  library's own `PluginId`, `core`. It is erased with the server's data.
  - One group for each channel, and any number of channels for one group.
  - A thread takes its parent channel's reservation unless it has its own.
  - The runtime removes the entry of a deleted channel. One that stays is inert, since ids are unique, and a stored
    name that no group has is ignored.
- The confirmation names the typed short form, never a slash command.

**Failure model.** A store's failure on a lookup is logged, and the message resolves as if nothing were reserved.

**Tier.** Experimental: it has no planned consumer ([§15](#15-considerations), 4).

### 7.16 The JDA adapters

**Owns.** The only code of the command model that meets a JDA event or a JDA request: the mapping from an event to an
invocation, and the two implementations of the reply port.

**Must not own.** Any rule. An adapter extracts and calls, and pure code does the rest.

- **The mapping** turns each event into a plain invocation: the path or the text, the raw values of the options, the
  invoker, the place, the member's roles and server permissions, the bot's permissions there, the attachments and the
  native event. It covers the slash command, the two menus, the request for suggestions, the three component events
  and the received message.
  - The member's permissions are read in one place, with the server-wide computation: the one that knows the owner and
    Administrator, never the one that ignores them.
- **The two reply adapters,** one for an interaction and one for a message, do no more than one call chain for each
  method of the port and turn a failure into a `Result` with `suspendCatching`. They make each call where a cancelled
  coroutine cannot cancel the request.
- **They are tested with strict MockK mocks.** Only they and the mapping ever see a mocked JDA type. One interaction
  and one message are also driven through real JDA objects, in the integration set, which pins the port's two rules,
  one acknowledgement and the flags on the wire, to the JDA on the classpath.
- **The entries the runtime calls** are here: one `suspend` function for each kind of event, which takes the event and
  its arrival mark ([§8.3](#83-the-seam-to-the-bot-runtime)).

**Failure model.** Every JDA failure becomes a `ReplyFailure`. Nothing is thrown to the caller.

**Tier.** None: the package is internal.

### 7.17 The fake context and the tests

**Owns.** The way a handler, a request for suggestions and a click are run without Discord.

- **Three layers.**
  - Pure functions need no test double: the parser, the alias and path tables, the id codec, the registration, the
    access decision and the binding of raw values to typed options.
  - The context and the dispatcher stand on the internal reply port, which a hand-written fake records.
  - The adapters are tested with MockK.
- **The fake context is the real context.** The fixtures build the library's own context over a recording port and
  `InMemoryStorage`, so the reply rules exist once and cannot drift.
  - It records each acknowledgement, reply, edit, follow-up, direct message and list of suggestions in one ordered
    list.
  - It can be told to fail the next operation, and it refuses a second acknowledgement as JDA does.
  - Permissions, roles and the place are inputs. It leaves out Discord's clock and its rate limits.
  - It drives a slash, a typed and a menu invocation, a request for suggestions and a click through the real
    dispatcher.
- **Another module's tests use it inside the build,** as the SQLite storage (#6) takes the storage contract suite: the
  module declares core's test fixtures as a test dependency. Its public face is its own types alone, so the tests of
  `bottools-http`, `bottools-stats` and `bottools-plugins` run their commands through it before #17 publishes it.
- **Non-interference is forced, not hoped for.** Several hundred invocations of one definition park in its handler
  until all have arrived, and each must then report its own values and exactly one acknowledgement. The same test, run
  on a command that keeps a value in a field, must report the mix-up on every run. It runs for a command of each style.
- **The deadline is proved on virtual time,** with ordered cases around it, and the two contenders for the
  acknowledgement are also released together many times.
- **MockK's rules.** Never mocked: values such as the ids, `Result` and settings; JDA's builders and data; a function
  whose return type is a type parameter that would carry a value class; a nullable `Result`; the context itself. Mocks
  are strict, never relaxed. The rules tied to MockK's unreleased fixes go when a release has them.

**Tier.** None: the fixtures are in no publication until #17.

### 7.18 Additions to the rest of core

Nothing of this library is released, so an addition to core's surface breaks no consumer. Each renews
`bottools-core/api/bottools-core.api` where the dump records it.

- **`PersonalSetting<T>`** joins `com.spartanlabs.bottools.setting`: a typed key for a person's own value, with the
  plugin that owns it, a name, a `TextCodec<T>`, an optional default, and whether the value belongs to a member of one
  server (`KvOwner.Member`) or to a person everywhere (`KvOwner.User`). Typed access to `PluginKvStore` mirrors what a
  server's setting has: `read`, `write`, `readFormatted`, `writeParsed`, and a `clear`. A stored text that does not
  decode is `Corrupt`, never a silent default.
- **`BotConfig`** gains `typedPrefix` (`typed.prefix`, default `!`) and `answerDeadline` (`commands.answer-deadline`,
  default 2 seconds, above zero and at most 2.5 seconds), each with its rule, its key and its row in the README's
  table of keys.
- **`CoreEvents`** gains the command model's names, each with the code that emits it and its row in
  `docs/logging-events.md`.
- **`BotToolsDsl`** joins `com.spartanlabs.bottools.annotation`.
- **The names this design fixes** are stored or operator-facing, and are read by later versions: the setting keys
  `core.prefix` and `plugin.<id>.enabled`, the library's own `PluginId` `core`, the mark `b1` of a component's id, and
  the two configuration keys.

---

## 8. Interactions

Every boundary inside the command model is a direct call. Nothing is an event. The state that changes is in three
places: the description until the freeze, the acknowledgement's state behind its lock for the life of one context, and
the cooldown's table.

### 8.1 From two styles to one tree

```mermaid
graph LR
    subgraph styles[Two ways to write]
        builder[Builder block<br/>leaf · group · add]
        classes[Open classes<br/>add · settings · handle]
        parts[Ready-made parts<br/>CommandPart values]
    end
    desc[(One description<br/>internal, sealed at the freeze)]
    freeze{{build<br/>expand parts · check everything}}
    tree[(CommandTree<br/>immutable: data and one function a leaf)]
    fail[CommandDefinitionFailure<br/>every violation]
    reg[Registration<br/>JDA CommandData]
    tables[Alias and path tables]
    help[Help pages]
    disp[Dispatcher]

    builder -- "scope functions" --> desc
    classes -- "the same scope functions" --> desc
    parts -- "declare, at each mount" --> desc
    desc --> freeze
    freeze -- "valid" --> tree
    freeze -- "any violation" --> fail
    tree --> reg
    tree --> tables
    tree --> help
    tree --> disp
```

Registration, the typed parser, help and the dispatcher read the tree alone.

### 8.2 One slash invocation

```mermaid
sequenceDiagram
    participant R as Router (bot runtime)
    participant A as JDA adapters
    participant X as Dispatcher
    participant C as Context
    participant T as Timer
    participant H as Handler
    participant P as Reply port
    R->>A: event, arrival mark
    A->>X: invocation (path, raw values, invoker, place, permissions)
    X->>C: make, over the event's reply port
    X-->>T: arm, counted from the arrival mark
    X->>X: access decision, then the checks
    X->>X: bind the options
    X->>H: handle(context)
    alt the handler replies before the deadline
        H->>C: reply(message)
        C->>P: first response, under the lock
    else the deadline passes first
        T->>C: defer, under the lock
        C->>P: deferral, with the declared visibility
        H->>C: reply(message)
        C->>P: edit of the loading message
    end
    X-->>T: cancel
    X-->>R: done (a failure is answered and logged)
```

A typed invocation differs before the dispatcher, where the prefix policy and the parser take the place of the slash
payload, and in the port, where a message's adapter takes the place of an interaction's.

### 8.3 The seam to the bot runtime

The bot runtime (#7) is built after the command model, in the same module. Most of the seam is therefore `internal`: it
commits to no tier, the runtime implements it from its own package, and the test fixtures, which compile as a friend of
the module's main code, fake it.

**What the command model hands the runtime.**

| Handed over | Form | The runtime uses it to |
|---|---|---|
| The collector | `CommandTreeBuilder`, public: `contribute(owner)` and `build()` | take each plugin's and the application's commands at installation, and fail start-up with every violation |
| The tree | `CommandTree`, public and immutable | keep the frozen definitions |
| The registration | an internal pure function from a tree to JDA's `CommandData` | register, and skip an unchanged registration |
| The dispatcher | an internal class, made from a tree and the ports below | answer every invocation |
| The entries | one `suspend` function for each kind of JDA event: the slash command, the two menus, the request for suggestions, the button, the two select events and the received message. Each takes the event and its arrival mark and returns when the invocation is over | route events. The event types also tell the runtime which intents the typed form needs |
| Help | `HelpRenderer`, public | build the `help` command |
| Its stored names | the setting `core.prefix`, the function that makes a plugin's switch, the library's `PluginId` `core` and the prefix of a component's stored state | fill its registry of settings and its erasure |
| Two clean-ups | internal functions that remove the reservation of a deleted channel and sweep expired component state | call them from a channel-deletion handler and a job |
| The event names | additions to `CoreEvents` | — |

**What the command model needs from the runtime.**

| Needed | Declared | Stands in for it in tests |
|---|---|---|
| `GuildSettingStore` and `PluginKvStore` | `com.spartanlabs.bottools.storage`, built | `InMemoryStorage` |
| What is sent outside an event: a direct message, a late channel message, an edit of either | an internal interface of `command.context`, declared by this work. The runtime implements it over its messenger | the recording fake |
| Who owns the bot | an internal `fun interface` of `command.check`, declared by this work. The runtime asks Discord once and keeps the answer | a fake |
| A coroutine context for the timers that handlers cannot fill; a monotonic `TimeSource`; a wall `Clock` | parameters of the dispatcher | `kotlinx-coroutines-test`'s scheduler and its time source |
| The arrival mark | taken by the runtime's listener as its first statement, so "arrives" is the moment the event reaches the process | a mark of the test's time source |
| The bot's prefix, the answer deadline, and whether the bare prefix is read in servers | `BotConfig`, and the runtime's own knowledge of the intent it holds | values |
| The replaceable parts: `CommandMessages`, `PrefixPolicy`, `AccessGrants` | public interfaces of this work, each with a supplied default | the defaults |

- **Nothing above the command model is named by it.** Each port the context needs is declared in the command model's
  own packages or below them, and the runtime comes to the ports.
- **The resolution of entities in the typed form needs no runtime.** A mention or an id is read by core's codecs, and
  the one lookup, of a role or a channel given as a bare id, is answered by the message adapter from the event's own
  server ([§7.7](#77-typed-invocation)).
- **The registry of settings is no port of the context.** The command model never looks a setting up by its key: a
  setting's commands hold their `Setting<T>`, and a plugin's switch is made from the plugin's id. The plugin that does
  look settings up, the administration plugin (#13), takes the registry from the runtime, which owns it
  ([`../4-phase-2-core-foundation/architecture.md` §7.5](../4-phase-2-core-foundation/architecture.md#75-settings)).
  A setting that a property command holds is in that registry only where its plugin contributes it, as the same
  object ([§7.14](#714-commands-for-a-setting)).
- **The typing indicator needs no runtime either:** it is a call of the message's adapter on the event's own channel.
- **A handler's coroutine is the caller's.** The router calls an entry in a coroutine of its handler scope and puts no
  time limit on it shorter than an interaction's 15 minutes. Cancelling that coroutine cancels the handler, and a call
  to Discord that is under way completes.

### 8.4 Boundaries

| From | To | What crosses | Contract |
|---|---|---|---|
| a builder block, a class, a part | the description | declarations | recording only; no check and no exception for a fault of the definition |
| a property command | the variable it wraps | a property reference | its name when the command is constructed; its setting once, at the freeze |
| the freeze | every system that has rules | the expanded description | one pass, every violation returned at once |
| the freeze | the tree | a copy | immutable; no trace of the style that wrote a node |
| the adapters | the dispatcher | a plain invocation | free of JDA apart from the native event it carries for `native` |
| the dispatcher | the access decision | who, where, which command | asked before the options are bound; the same answer in every form |
| the access decision | `AccessGrants` | an `AccessRequest` | asked only for a member below the level of an unlocked command; a failure refuses |
| the dispatcher, help, suggestions, routes | the checks | a `CheckContext` | no side effect |
| the context | the reply port | a finished message, a visibility | one acknowledgement; every failure a `Result` |
| the context | the port outside the event | a message and where it goes | a private reply never to a channel |
| the timer and a handler | the acknowledgement's state | — | one lock, held until Discord has answered |
| a handler | the stores | text through `GuildSettingStore` and `PluginKvStore` | the ports' own contracts |
| a suggestion source | the dispatcher | at most 25 entries, as a `Result` | cut off at the answer deadline; an empty list for every failure |
| a click | a route | a decoded id | routed only when the bot's own message holds that id on an enabled component of that kind |

---

## 9. Integration with existing systems and adoption

### 9.1 What the new systems attach to

| Existing part | How they meet |
|---|---|
| `Setting<T>` and its typed access (`setting/Setting.kt:38`, `setting/SettingAccess.kt:41`) | The verbs of [§7.14](#714-commands-for-a-setting) read through `readFormatted`, write through `write` and `writeParsed`, and clear through the port's `clear`. The setting stays a key, a codec and a default: its command's description and its option are arguments of the command, and its command's name is an argument or the name of the variable that holds the setting |
| `GuildSettingStore`, `PluginKvStore` (`storage/GuildSettingStore.kt:39`, `storage/PluginKvStore.kt:71`) | Handed to every context. The prefix, the plugin's switch, a reservation and a component's state are read and written through them |
| `KvOwner` (`storage/KvOwner.kt:18`) | `PersonalSetting<T>` states `Member` or `User`. A reservation is owned by a `Guild` |
| `TextParser`, `TextCodec`, `TextCodecs` (`text/TextParser.kt:31`, `text/TextCodec.kt:49`, `text/TextCodecs.kt:36`) | `textOption` takes a `TextParser`. The typed form reads a yes or no and an id through the supplied codecs. `set` with no option parses with the setting's own codec |
| `PluginId` (`id/PluginId.kt:29`) | Every contribution names one, an application's included |
| `NameSyntax` (`id/NameSyntax.kt:21`) | A route's name follows it. Its grammar admits neither `:` nor `\`, the two characters the id's grammar escapes |
| `ConfigFailure` (`config/ConfigFailure.kt:29`) | `CommandDefinitionFailure` has its shape: one failure that lists every problem |
| `BotConfig` (`config/BotConfig.kt:35`, `config/BotConfigKeys.kt:87`) | Gains two fields. `barePrefixInGuilds` is read as it is |
| `EventLog`, `CoreEvents` (`logging/EventLog.kt:59`, `logging/CoreEvents.kt:14`) | The dispatcher logs through the emitter. The names join `CoreEvents` and the table in `docs/logging-events.md` |
| `ExperimentalForInheritanceBotToolsApi` (`annotation/ExperimentalForInheritanceBotToolsApi.kt:27`) | Gates implementing `CommandContext`, `GuildCommandContext`, `ComponentContext`, `SuggestionContext` and `CheckContext` |
| `suspendCatching`, `BotToolsException` (`failure/BotToolsException.kt:23`) | Every call of a port is wrapped. `Denial`, `ArgumentError`, `ReplyFailure` and `CommandDefinitionFailure` extend the base |
| `InMemoryStorage`, and the fixtures (`bottools-core/build.gradle.kts:3`) | The fake context stands on the first and joins the second, in a package of its own beside the storage contract suite |
| `bottools-core/api/bottools-core.api` | Grows with each unit. Declarations behind `@ExperimentalBotToolsApi` stay out of it |
| `gradle/libs.versions.toml`, `bottools-core/build.gradle.kts` | MockK's entry, its test dependency and the JVM flag |
| `README.md`, `CHANGELOG.md`, `docs/logging-events.md` | Each unit records what it adds |

### 9.2 What the command model needs from core as built

| Need | Answer |
|---|---|
| A setting's group has to learn Discord's option type, its display text and its command name, and `Setting<T>` exposes none | The description, and an option whose value type is the setting's, are arguments of the command. The name is an argument, or the name of the variable that holds the setting ([§7.14](#714-commands-for-a-setting)). `Setting<T>` and `TextCodec` do not change |
| Typed access to a person's own value over `PluginKvStore` | `PersonalSetting<T>` and its typed access, in `com.spartanlabs.bottools.setting` ([§7.18](#718-additions-to-the-rest-of-core)) |
| The `PluginId` under which a command an application declares outside any plugin stores state | The application's own: every contribution names its owner, and no id is reserved ([§7.2](#72-definitions)). The runtime's builder takes the application's id (#7) |
| The setting and the key of the typed prefix | A `Setting<String>` under `core.prefix`, with no default of its own, and `BotConfig.typedPrefix` under `typed.prefix` for the bot's default ([§7.7](#77-typed-invocation)) |
| The `BotConfig` keys the dispatcher needs | `typed.prefix` and `commands.answer-deadline`, beside the existing `typed.guild-prefix` |
| MockK, and a home for the fake context | [§5.3](#53-third-party-libraries) and [§7.17](#717-the-fake-context-and-the-tests) |

Both additions to the phase before this one, `PersonalSetting<T>` and the two fields, take a dated note there
([§11](#11-amendments-to-the-earlier-documents)).

### 9.3 The old command kinds

Each of the twelve names has a home, in this work or in the issue that owns what it needs.

| Old kind | What it gave | Its home | Where |
|---|---|---|---|
| `Command` | definition, one invocation and sending, in one shared object | the root `Command` with `GroupCommand` and `LeafCommand`; the context of one invocation; the reply operations | this work: `command-classes`, `command-context` |
| `SubCommand` | a child that adds itself to its parent and reads the parent's fields | group and leaf nodes of checked depth; a parent adds its children with `add`, and no type marks a child | this work: `command-definition`, `command-classes` |
| `OrganizationCommand` with `orgData` | a second spelling of a sibling: `get city` for `getcity` | the alias table, typed unless an alias is marked for the slash form | this work: `typed-paths` |
| `MethodCommand` | a child made from one function | `FunctionCommand`, and `leaf { handler { } }` in the builder | this work: `command-classes`, `command-definition` |
| `PropertyCommand` | `get<name>` and `set<name>` over a Kotlin property | `PropertyCommand<T>` over a `Setting<T>`: `<name> get`, `<name> set`, and `clear` where added. It is named by an argument, or after the variable that holds the setting | this work: `setting-commands` |
| `TargetablePropertyCommand` | the same with an optional person | `PersonalPropertyCommand<T>` over a `PersonalSetting<T>` | this work: `personal-setting-commands` |
| `GameStatsCommand` | link, profile, last match, tracking and news for one game | ready-made parts, and an open `GameStatsCommand` built from them, which the application extends for its own command ([§15](#15-considerations), 11) | the stats framework (#10), which owns the providers, the links and the tracker those subcommands call |
| `OnlineCommand` | page fetching and text cutting for its subclasses | `OnlineCommand<T>`, a leaf of two steps, fetch and show, which words the source's failures for the person, and the same steps as a function for a builder's leaf ([§15](#15-considerations), 7). The page fetching and the text cutting are not carried | the HTTP call surface (#8), in `bottools-http`: its unit `online-command` |
| `HelpCommand` | `help` and `help <name>` | `HelpRenderer` here, and the built-in `help` command | this work: `command-help`; the bot runtime (#7) |
| `MessageInteractionCommand` | a command in a message's context menu | `MessageMenuCommand` and `UserMenuCommand`, with their target on the context | this work: `context-menus` |
| `ChannelReservingCommand` | a channel in which a short word means one command | `channelReservation()` | this work: `channel-reservation` |
| `Option` | an option whose type is a text | the typed option factories | this work: `command-options` |

**The old faults do not return.**

- **Nothing of one invocation is on a command object.** The context carries it all and is the only thing a handler is
  given, a definition is sealed at the freeze, and the non-interference test fails on a command that keeps a value in a
  field.
- **No open member is read before a subclass is constructed.** The name and the description are constructor
  arguments, and everything else is a call to a `final` member. Every member a subclass overrides is `suspend`, the
  handler and the steps of `OnlineCommand<T>` alike, so no constructor can call one. The variable a property command
  wraps is read at the freeze.
- **No child enters itself in its parent.** A parent adds its children, and a part has no parent.
- **No behaviour is keyed on a class.** The old `PropertyCommand` asked `this::class`. The tree has no type that says
  what wrote a node.

**Three jobs of the old base have no counterpart** in anything built or designed
([`research/old-archetypes-and-blast-radius.md`](research/old-archetypes-and-blast-radius.md) §2):

| Old job | Verdict | Reason |
|---|---|---|
| The list of the members a message mentions (`tagged`, `mentions`) | dropped | the typed parser binds a mention to the option it fills, and nothing read the old list. A handler that wants every mention reads the message through `native` |
| The embed helpers, with the bot's name as the default footer and a timestamp (`quickEmbed`, `sendEmbed`) | left to JDA's `EmbedBuilder`; the default footer and timestamp are dropped | a reply's payload is JDA's own type, built in the handler. A footer with the bot's name needs the bot's account, which the command model does not hold. A house style is one function of the application |
| The invoker's `Member` and `Guild` objects in a handler | left to JDA's own types, through `native` | the context carries ids, which every port takes. A live JDA entity cannot be made without a connection, so a context that held one could not be faked |

The first two are dropped as the library's own surface ([§15](#15-considerations), 8).

### 9.4 Adoption verdicts

For every existing file that uses a mechanism the new systems replace or sit beside:

| Existing file | Mechanism | Verdict |
|---|---|---|
| `bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/NearestName.kt:10` | the nearest declared name to a misspelled one, used for unknown configuration keys | **In scope now.** An unknown command and an unknown subcommand name their candidates the same way. The helper moves to a package both can use, unchanged, with `typed-paths` |
| `bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/TextCodecs.kt:43`, `:57`, `:65`, `:72` | the grammars of a yes or no and of an id | **In scope now.** The typed form reads its yes-or-no and id arguments through them, with `command-options`. No second grammar is written |
| `bottools-core/src/main/kotlin/com/spartanlabs/bottools/setting/SettingAccess.kt:41` to `:137` | typed access to a server's setting | **In scope now.** `PersonalSetting<T>`'s access is written beside it and shares its internal check of an encoded value, with `personal-settings` |
| `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoragePortsGateTest.kt` | reads the gate of each gated interface from its class bytes | **In scope now.** Each unit that adds a gated interface adds it to a test of this kind |
| `bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/logging/LoggingEventsTableGatingTest.kt` | keeps the table of events equal to `CoreEvents`, and logs every event to compare its fields | **In scope now.** Its comparison of names covers a new one as it stands. Each unit that adds a name extends the test's run so that the new event is logged with every field |
| `bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/logging/CaptureEvents.kt` | captures logged events in core's own tests | **No change.** The command model's tests are core's, and use it where it is. Its move to the fixtures is the SQLite storage's (#6) |
| `bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/` | the storage contract suite | **No change.** The fake context is a second package beside it |
| `legacy/src/main/kotlin/bottools/commands/*.kt` | the twelve old kinds | **In scope now or a named follow-up,** kind by kind, as [§9.3](#93-the-old-command-kinds) says. The files are unbuilt and leave with `legacy/` |
| `legacy/src/main/kotlin/bottools/main/Parser.kt` | lowercases a message, drops words that start with `@` or `#`, flattens slash options to text | **In scope now:** `typed-parser` and `typed-paths` take the role |
| `legacy/src/main/kotlin/bottools/main/Bot.kt` (`handleCommand`, `createCommand`) | a registry that silently replaces a same name, and the replies for an unknown command and an error | **In scope now** for the replies and the duplicate rule: `command-dispatcher`, `command-definition`. **Follow-up: the bot runtime (#7)** for the registry and the registration |
| `legacy/src/main/kotlin/bottools/main/BotListener.kt`, `SingleChannelListener.kt` | the trigger `/`, ignored channels, and a listener for each reserved channel | **In scope now:** `typed-paths` and `channel-reservation`. **Follow-up: the bot runtime (#7)** for the one router |
| `legacy/src/main/kotlin/bottools/botactions/BotAction.kt` | blocking send helpers | **In scope now** for a reply: `command-context`. **Follow-up: the bot runtime (#7)** for a post elsewhere, through its messenger |
| `legacy/src/main/kotlin/bottools/plugins/reactionroles/AddReactionRole.kt`, `CreateMainWelcomeMessage.kt` | commands that extend the old `Command` and check no permission. The second wraps its variable `welcomeMessage` in the old `PropertyCommand` (`:20`) | **Follow-up: the reaction-roles plugin (#11),** which writes them on the open classes, with `welcomemessage` as a property command over its setting |
| `legacy/src/main/kotlin/bottools/commands/GameStatsCommand.kt:36`, `:37` | the old `PropertyCommand` and `TargetablePropertyCommand` over the variables `matchesChannelId` and `userID` | **Follow-up: the stats framework (#10).** Neither becomes a property command. The channel a game's matches are posted in is a tracking subscription, set by `track on <channel>`, and a person's game id is an account link, set by `link set` |
| `legacy/src/main/kotlin/bottools/services/CheckValueService.kt:7`, and its four subclasses in that folder | polling services that extend the old `OnlineCommand` to reach HTTP, and are never registered as commands | **Follow-up: the bot runtime's jobs (#7), and the stats framework's tracker and news job (#10).** None adopts `OnlineCommand<T>`: a job answers no person, and calls its source through an `ApiClient` |
| `legacy/src/test/kotlin/DotaCommand.kt` | the one subclass of `GameStatsCommand` | **Follow-up: none in this repository.** MagicBot writes its Dota 2 command new, on the stats framework's `GameStatsCommand` or its parts |

No built module holds a call site that could adopt a new system today: the four other feature modules have no main code.

### 9.5 What changes outside this work

Each later issue's text is brought up to date before the document it belongs to.

| Issue | What this design changes for it or asks of it |
|---|---|
| **#7, the bot runtime** | It calls the entries of [§8.3](#83-the-seam-to-the-bot-runtime) with an arrival mark, and routes three kinds of event its issue does not name: the request for suggestions and the two kinds of click. It implements the port for what is sent outside an event, over its messenger, and the port that names the bot's owner. Its plugin builder hands each plugin a contribution under the plugin's id, and its bot builder takes the application's own id. Its `game(...)` brings jobs and settings and no command. It builds `help` on `HelpRenderer`, states the access of `help` and of the `privacy` commands, and sets the default acknowledgement mode, `CommandMessages`, `PrefixPolicy` and `AccessGrants`. Its registry of settings records who may change a setting as an `Access`, and holds the library's own `core.prefix`. It refuses a second setting under one key, as the phase before this one designs it, which is where two commands that built one key are found. A setting that a property command holds reaches the registry as any setting does, contributed by its plugin as the same object, and its design says whether a contribution hands such settings over by itself, which the command model does not do. Its gate for a plugin in a server reads the switch the checks define. It removes a deleted channel's reservation and sweeps expired component state. It puts no time limit shorter than 15 minutes on an entry. When it moves JDA to 6.8.0 or later, the adapters' integration test shows what changed in the acknowledgement |
| **#8, the HTTP call surface** | It is carried out as two units. `http-call-surface` is the parent design's unit 6a as it stands. It waits for nothing of this work, and it is what #9 and everything else that needs the call surface waits for. `online-command` brings the base of [§15](#15-considerations), 7, in a package of its own: the two steps as a function, `OnlineCommand<T>` on it, `OnlineSupport` with its factory for a group, behind `@ExperimentalBotToolsApi`, and the wording of an `HttpFailure`. It needs `http-call-surface`, for `HttpFailure`, and this work's `fake-context`, which brings the open classes, the context and the dispatcher. Both needs are met by landing. The unit adds two texts with default bodies to core's `CommandMessages`, takes core's test fixtures as a test dependency of `bottools-http`, tests the command in both styles over the fake context with a fetch that fails in each kind, tests a group that takes `OnlineSupport`, with a wording of its own and with the default, and guards the class's block of its module's ABI dump as `command-classes` guards core's. `OnlineSupport` and its factory stay out of that dump, and the tests that use them opt in. Its plan settles the names beside the class's, which kind of `HttpFailure` falls under which text, how a step given as an argument reaches the default step for the failures it hands on, and which of the module's own events records a failure the command has worded, since the dispatcher's event for a failed handler does not. Its tiers are [§15](#15-considerations), 7's |
| **#10, the stats framework** | It installs no group for a game. It publishes ready-made parts, one factory for each subcommand, which an application adds under its own top-level command: the account link, the profile, the last match, tracking and news. A part takes the game's registration as an argument and spells no path. It also publishes `GameStatsCommand`, an open group built from those parts, in the form of [§15](#15-considerations), 11 and at the tier that entry gives. `profile` and `lastmatch` each declare their subcommand only where the game's provider has the capability it needs, so the class and a group of the same parts give one tree. Its plan says whether `track` and `news`, which a command adds by name, do the same for a game that lacks what they need, or answer that the game does not offer it: a part can add no violation of its own. `profile` and `lastmatch` fetch and show, so each is an `OnlineCommand<T>` of #8's `online-command`, and words the provider's own failures in its step for a failure. `link`, `track` and `news` fill the group and the subcommand of the application's command, so neither they nor the class can stand one step deeper. The framework guards the class's block of its module's ABI dump. Its plan settles the factories' names, and states who may run `track` and `news`, which no document says: they change what a server's channel receives, which is `Administrator` by the rule for a server's setting, with a member's `track off` of their own feed beside it. An account link holds in every server, so `link set` for another person has no form. Neither the class nor a part of it uses `OnlineSupport`, which is Experimental, in its surface or behind it: they rely on online leaves alone, and a game's command may add it. The library has one marker for all its Experimental surface, so an opt-in that the framework makes for another seam admits `OnlineSupport` too, and no compiler error keeps it out: the guard over the class's block of the dump shows it in the class's surface, and the plan says what keeps it out behind the parts |
| **#11, reaction roles** | Its commands are written on the open classes. `defaultrole` and `welcomemessage` are property commands with `get` and `set`, each named by an argument or after the variable that holds its setting. Its plan says whether each adds `clear`, which is what switches the join feature off again, and which a property command has once it is extended. "Administrator" is Discord's Administrator permission. Its emoji argument is a `textOption` with a parser of its own. Its report of a role the bot cannot assign needs the role's position, which it reads through `native` |
| **#12, math** | One leaf with one greedy text, open to everyone. A parse error with its position is the handler's reply |
| **#13, the administration plugin** | Its commands declare `Administrator`. It takes the registry of settings from the runtime. Its sources of suggestions for a setting, a value and a plugin's id are sources of [§7.10](#710-suggestions). Its plan says whether it offers a `clear`, which no document designs, and how its `set` keeps a setting that is locked or checked in its own group from being opened through `admin` |
| **#14, weather** | `weather <place> [country]` is a leaf, written on `OnlineCommand<T>`, and a leaf cannot hold a group. It is one of the shipped commands that prove that base, with #10's `profile` and `lastmatch`. A place that nobody knows and a place that several match are the plugin's own failures and no `HttpFailure`: its step for a failure words the first, opens the choice for the second, and hands every other failure to the base. Its plan says where the commands of its `units` setting stand, for a server and for a person, since no document designs one. Its step for an ambiguous place is asked to be a string select on a component route, with the place in the option's value: it is then the shipped plugin that proves the routes. The route's handler fetches too, and words a failure of the source through the same texts. `getcity` and `getzip` are aliases the plugin declares |
| **#15, feeds** | Its commands declare `Administrator` and are server-only. The source of suggestions for `unsubscribe <id>` lists the server's own feeds, and the library already hides it from a person who may not run the command |
| **#18, the poker plugin** | It builds on the component routes while they are Experimental, and is the consumer that exercises audiences, stored state and clicks that arrive at the same time. A wait for a click in memory and forms are not offered |
| **#16 and `ready-for-1-0-0`** | The entry that settles the tiers closes the open classes' member set, and graduates the component routes if a shipped plugin is built on one. It closes the sets of `OnlineCommand<T>` and `GameStatsCommand` with them, and marks Experimental the one that no command is written on by then, and `GameStatsCommand` wherever it marks `OnlineCommand<T>` |
| **#17, the published fixtures** | The fake context's public face becomes published surface there |
| **The application (MagicBot)** | It declares its game's top-level command, written on `GameStatsCommand` or on the stats framework's parts. Written on the class, it is the command that proves it before `1.0.0`. It adds its own subcommands under it, and declares the old spellings (`setid`, `getid`, `lastgame`, `showstats`) as typed aliases. Where its command takes `OnlineSupport` for a wording of its own, it opts in to an Experimental interface. It names itself with a `PluginId`. Its handlers work in ids, and reach a JDA entity through `native`. It can replace `CommandMessages`. Until the fixtures are published it cannot use the fake context: it tests a handler through a context of its own, which implementing `CommandContext` behind the opt-in allows |

Commands the plans leave undefined, each for the issue that owns it: the weather plugin's `units` (#14); who may run
`track` and `news` (#10); a `clear` for the administration plugin (#13); who may run `help`, `privacy`, `math`,
`weather` and the game subcommands, which no document states and which default to everyone (#7, #12, #14, #10); and
`economy`, `ladder`, the later games' and the poker plugin's commands, which are not designed.

---

## 10. Extension and stability

| Surface | Open or closed, and why | Mechanism | Tier |
|---|---|---|---|
| `CommandNode` kinds, `Invocation`, `InvocationLocation`, `Acknowledgement`, `MenuTarget`, `ArgumentError` kinds | closed: each is a protocol the dispatcher exhausts | sealed | Stable Core |
| `Visibility` | closed: Discord has two | enum | Stable Core |
| `commandTree`, `CommandTreeBuilder`, the scopes and a node's settings | closed to implementation: the one way to write a definition. Each grows by members, which no consumer implements | final or gated types, under `@BotToolsDsl` | Stable Core |
| `CommandPart` | open: a plugin, the stats framework and an application write parts | `fun interface`, member set final, so a lambda is a part | Stable Core |
| `Command`, `GroupCommand`, `LeafCommand`, `GuildLeafCommand`, the menu commands | open: defining commands is what the library is for. A member set closed at `1.0.0`, with at most one abstract member each | abstract classes; the root's constructor is `internal` | Stable Core |
| `PropertyCommand<T>`, `PersonalPropertyCommand<T>` | open: created as they are, or extended. No abstract member, and a member set closed at `1.0.0` | open classes, each with a constructor over a name and a setting and one over a reference to the variable that holds the setting | Stable Core |
| `FunctionCommand` | closed: a value made from a function | final class | Stable Core |
| `Option` keys and their factories | closed: Discord's option types are a set the library follows. A consumer's own type comes in through `TextParser` | final classes; top-level factories | Stable Core |
| `Suggestion`, the source on three factories, `SuggestionContext` to call | closed: the shape is Discord's, a typed text in and at most 25 labelled values out | final class; a function type | Stable Core; implementing `SuggestionContext` needs the opt-in |
| `Access` | closed: the two levels are the whole vocabulary, and a later value must not break a `when` | final class, private constructor | Stable Core |
| `AccessGrants`, `AccessRequest` | open: the one replaceable part of the decision | `fun interface`; final class | Experimental, until the permission system is built against them. It then becomes a Supported Extension |
| `Precondition`, `Denial` | open: a plugin adds its own checks and refusals | interface; open class | `@SupportedExtension` |
| `CheckContext` | closed to implementation | gated interface | Stable Core to call |
| The supplied checks, the cooldown, the plugin's switch | closed: values; every number is a parameter | final classes and one function | Stable Core |
| `CommandMessages` | open: wording, tone and translation are the consumer's. New members arrive only with defaults | interface and an English default | `@SupportedExtension` |
| `HelpRenderer`, `HelpPage` | closed: a pure function and its value. How a page is shown is `CommandMessages`' | function; final class | Stable Core |
| `PrefixPolicy`, `IncomingMessage`, `TypedTrigger` | open: a bot may derive triggers differently | interface and three supplied modes | `@SupportedExtension` |
| `CommandContext`, `GuildCommandContext` | to call: the library's contract with every handler. To implement: closed, since members are added in feature releases | interfaces gated by `@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)` | Stable Core to call; Experimental to implement |
| `CommandContext.native` | JDA's minors can break it | accessor | Experimental |
| `ReplyFailure` and its kinds | open to new kinds from the library | abstract class; open classes | Stable Core |
| `CommandDefinitionFailure`, `CommandViolation` | closed: values whose equality is their content | final classes | Stable Core |
| The route factories, `ComponentRoute`, `Audience`, `ComponentContext`, `ComponentState` | open by registration: a plugin registers routes. The kinds grow by factory | final classes; top-level factories | Supported Extension by purpose, behind `@ExperimentalBotToolsApi` until a shipped plugin is built on a route |
| The five verbs | closed: ready-made parts, and the worked examples of writing one | top-level factories | Stable Core |
| `PersonalSetting<T>` and its typed access | closed: a typed key | final class; extension functions | Stable Core |
| `channelReservation()` | closed: one part | factory | Experimental |
| `BotConfig.typedPrefix`, `BotConfig.answerDeadline` | closed: fields with defaults | fields | Stable Core, with `BotConfig` |
| The command model's names in `CoreEvents` | — | — | Experimental, with the logging events |
| `BotToolsDsl` | closed: a marker | annotation | Stable Core |
| The description, the freeze, Discord's rules and the projection, the alias and path tables, the parser, `EntityResolver`, the dispatcher, the acknowledgement's state, the two ports, the adapters, the id codec | not surface | `internal` | none |
| The fake context | not published | test fixtures | none, until #17 |

Three consequences of the tiers:

- **A seam of the Supported Extension tier carries `@SupportedExtension`** from
  `io.github.spartanlaboratories:markers-core`, which `bottools-core` brings. The module is a JVM module, so the marker
  applies as it is.
- **`@SubclassOptInRequired` does not apply to a `fun interface`.** `CommandPart`, `Precondition` and `AccessGrants`
  are therefore ungated, and each keeps one abstract function for good.
- **The library's own modules use the Experimental surface by opting in:** the plugin that builds on a route, and the
  runtime that installs an `AccessGrants`. A change to it is made across the modules in one repository and one version.

**The bases of other modules are no rows of this table.** `OnlineCommand<T>`, with the function it is written on, is
surface of `bottools-http`, and `GameStatsCommand`, with the stats framework's parts, of `bottools-stats`. Each base is
open by inheritance, since a consumer extends it to define a command, with a member set closed as the classes above
are. Both are Supported Extensions, and the second never ranks above the first. Each part is a closed factory and
Stable Core, as the five verbs are. `OnlineSupport` is surface of `bottools-http` too: an interface that a group
command takes by delegation, from the object that its factory makes over the wording it is given. It is Experimental
([§15](#15-considerations), 7 and 11).

---

## 11. Amendments to the earlier documents

This design changes the following points. Each is recorded by a dated note, of the day the design is accepted, under
the place named, linking here. No text is rewritten in place, and the issues are brought up to date first. Lines are
those of the documents at `265db47`.

### 11.1 The parent architecture

| Section, line | Says today | The note |
|---|---|---|
| §1.1, lines 67–70 and 83–91 | the alias DSL and "property-backed get/set commands" are rebuilt on immutable definitions; plugins are "administrator-only" | Commands are defined by open classes as well as by the builder, on one description. A setting's commands are a group named after it. "Administrator" is Discord's Administrator permission, and a second level, Manager, is Manage Server |
| §4, lines 408–411 | "channel-reserving conversations" is a potential feature that is not designed | Channel reservation is part of the command model, as a shorthand of the typed form for one group in one channel. It refuses no other command and reads no message without a trigger |
| §1.1, lines 105–107, and §5.1, lines 441 and 461–467 | the stats framework holds "the GameCommands factory"; core's package roots | The stats framework publishes ready-made parts and an open `GameStatsCommand` built from them, and installs no game's group. The command model's packages are those of this design's §5.1 |
| §5.1, lines 432–438, §5.2, lines 518–520, and §6, line 675 | `bottools-http` is the call surface and the adapter, and depends on core for the base of its failures, its clock and its markers | It also holds `OnlineCommand<T>`, the base of a command that fetches and shows, in one package that uses the command model. No module edge is added: the edge to core is `api` already, and a public superclass from core is one more reason for it |
| §5.3, line 571 | core's tiers | The tiers of the command model's surface are those of this design's §10. `HelpRenderer` stays Stable Core. `AccessGrants` and channel reservation are Experimental, and a component route is released behind the Experimental marker until a shipped plugin is built on one |
| §5.3, lines 573–574, and §12, lines 1855–1865 | the surface and the tiers of `bottools-http` and of `bottools-stats`, with `GameCommands` in the Stable Core of the second | `OnlineCommand<T>`, with the function it is written on, joins the first, and so does `OnlineSupport`, which is Experimental. The parts and `GameStatsCommand` take the place of `GameCommands` in the second. Both classes are Supported Extensions, the second never above the first, and the parts stay Stable Core, by this design's §15, 7 and 11 |
| §6, lines 672 and 676 | the stats framework will "build the standard game commands" | It publishes the standard subcommands as parts and as `GameStatsCommand`, and the application declares the game's command |
| §7.1, lines 753–757 | only `commandTree { }`; `property<T>(setting)` adds `get<name>` and `set<name>`; `leaf(name) { }` is the rebuilt `MethodCommand` | A command is also defined by subclassing `GroupCommand`, `LeafCommand` and their kin. Both styles write one description, and one `build()` returns the tree or every violation. A setting is a group, `<name> get` and `<name> set`, with `clear` where added, named by an argument or after the variable that holds the setting. `FunctionCommand` is the class form of a one-function command. A second declaration of a top-level name is a violation |
| §7.1, lines 758–762 and 775 | entity-valued options; "the `EntityResolver` is a port so tests supply fakes" | A person, a role and a channel option yield ids, and the JDA entity is reached through `native`. `EntityResolver` is an internal port that checks a role or a channel given as a bare id, which the message adapter answers from the event's own server. An option over text takes a core `TextParser`. A source of suggestions is declared on a text, a whole-number or a number option |
| §7.1, lines 780–787 | an atomic `AcknowledgementState` (`Unacknowledged` → `Deferred` or `Responded`) | The state is internal, has four values (open, deferred, answered, dead) and sits behind one lock that the timer and every reply operation take. The context also carries `CommandMessages`, the owning plugin's id and the access question |
| §7.1, lines 793–796 | `Precondition` is `suspend (CommandContext) -> Result<Unit>`; `UserPermissions` "also sets `default_member_permissions`"; `Cooldown` is a precondition | Who may run a command is an `Access` of two levels with a lock, decided in one place whose replaceable part, `AccessGrants`, can only add access. `UserPermissions` is gone. A check takes a `CheckContext` and has no side effect. The cooldown is a limiter the dispatcher alone applies. Discord's default permission is set on a top-level command from the weakest level under it, and only when every leaf under it needs one |
| §7.1, lines 745–752 and 797–800 | `Immediate` acknowledges "once preconditions pass"; the dispatcher resolves, binds, checks, and then starts the timer | The context exists before the checks, and the deadline counts from the moment the event reached the process. The order is: resolve, context and timer, the access decision, the checks, binding, the handler. `Immediate` defers as soon as the context exists. The dispatcher also answers requests for suggestions |
| §7.1, lines 806–809 | an unknown route answers "expired" | "Expired" answers an id that carries the library's mark alone. A click is routed only when the bot's own message holds that id. Who may use a component is declared on its route |
| §7.1, lines 811–815 | "plugins contribute tree fragments" | A contribution names its owner, and no form extends a command another contribution declares |
| §7.1, lines 820–821 | a reply after the token has expired "falls back to a channel message" | A public one does. A private one goes by direct message and never to a channel |
| §7.2, line 836 and lines 874–884 | `game(...)`; `ChannelMessenger`; the built-in commands | A game's registration brings no command. The messenger implements the command model's port for what is sent outside an event. The bot builder takes the application's own `PluginId` |
| §7.4, lines 988–1001 and 1074–1078, and §14, line 1950 | `bottools-http` owns the call surface and the adapter, and nothing in it touches JDA, storage or the runtime; unit 6a's contents, which depend on `core-foundation` alone | It also holds `OnlineCommand<T>`, the base of a command that fetches and shows, in one package that uses the command model. Unit 6a is carried out as two units of #8: `http-call-surface`, as it stands, and `online-command`, which waits for it and for the unit `fake-context` of #5 |
| §7.5, lines 1119–1124, 1138–1141 and 1143–1147 | "`GameCommands` builds the canonical group"; it installs "a plugin-shaped contribution per registered game" | The framework publishes each standard subcommand as a part, and `GameStatsCommand`, an open group built from them. The application declares its game's top-level command on either. The installation of a game brings jobs and settings alone |
| §7.6, lines 1174–1178 | `defaultrole set/get`; "administrator-only" | The property commands are `defaultrole get`, `set <role>` and, where the plugin adds it, `clear`. "Administrator" is Discord's Administrator permission |
| §7.7, lines 1243–1244 | aliases "at top level and under `dota`" | MagicBot declares `dota` itself, on `GameStatsCommand` or on the stats framework's parts |
| §8.1 and §8.2, lines 1330–1386 | the two sequence diagrams | The order is that of this design's §7.9 and §8.2 |
| §9, lines 1504–1511 | entity-valued options are JDA-visible | Options yield ids. JDA is visible in a reply's data types, an attachment, a `Permission` and `native` |
| §10.1, lines 1643–1654 | every old class is rebuilt as a node, a DSL call or a factory; `ChannelReservingCommand` is "later"; `GameStatsCommand` is replaced by `GameCommands` | Each of the twelve old kinds has the home of this design's §9.3 |
| §10.4, line 1688 | `OnlineCommand` is replaced by providers over an `ApiClient` | The providers stand. A base of the old name stands beside them, for a command: it runs a fetch and a show and words the source's failures. The page cutting, the cookies and the headers are not carried |
| §10.7, line 1758 | GKB2 #2 is closed as obsolete | Its subject, a channel kept for one command, is carried as channel reservation in the form of this design's §7.15 |
| §12, lines 1842–1847 | the tiers of the command model | The rows of this design's §10. The open command classes are Stable Core with a closed member set. `AcknowledgementState` is not public |
| §13, line 1901 | "Annotations or a class per command" is rejected: reflection, and the shared-state defect | A class for each command is offered beside the builder. The defect it named, an invocation kept in a shared object's fields, is ruled out by the context. Annotations stay rejected. One name is taken from a Kotlin identifier, through a property reference and with no reflection: that of a property command that wraps the variable holding its setting |
| §14, lines 1946 and 1952 | unit 3; unit 7 with `GameCommands` | Unit 3 is carried out as the sub-issues of #5 that this design's §13 lists, in that order. Unit 7 publishes parts and `GameStatsCommand` |
| §15, line 2025 | the automatic deferral timer "has no precedent in a surveyed framework" | Five frameworks defer after a delay of 1.5 to 2 seconds. The timer and the handler share one lock |

### 11.2 The roadmap and the consequences

| Document, place | Says today | The note |
|---|---|---|
| [`../roadmap.md`](../roadmap.md), Phase 3, lines 467–488 | the scope of the command model; "Done when" by numbered levels | The scope adds the open command classes, access, suggestions, the commands of a setting and channel reservation. Phase 3 is carried out as the sub-issues this design's §13 lists. "Done when" is met in the component, deterministic and nonfunctional sets by the units of its §13.3 |
| The same, Phase 5, lines 507–531 | the runtime's scope | The runtime also routes requests for suggestions and clicks, implements the two ports of this design's §8.3 and takes the application's id |
| The same, the table of phases, line 305, and Phase 6a, lines 533–547 | the scope of the HTTP call surface; it depends on Phase 2 alone | The scope adds `OnlineCommand<T>`, as a second unit. That unit alone waits for the fake context of Phase 3, and with it for the open command classes |
| The same, Phase 7, line 610 | "`GameRegistration` and `GameCommands`" | The framework publishes the standard subcommands as parts, and `GameStatsCommand` built from them |
| The same, Phases 10 and 12, lines 657–662 and 686–688 | "administrators" | Discord's Administrator permission |
| The same, §7, line 1020 | "channel-reserving conversations" among the features that do not carry over | Carried, as channel reservation |
| [`../consequences.md`](../consequences.md), §1, lines 31–34 | the command surface is "rebuilt on immutable definitions"; `GameStatsCommand` is "replaced by `GameCommands`" | The homes of this design's §9.3 |
| The same, §1, lines 62–68 | "channel-reserving conversations" leaves the roadmap | Carried, as channel reservation |

### 11.3 The phase before this one, and the roadmap of bottools and MagicBot

| Document, place | Says today | The note |
|---|---|---|
| [`../4-phase-2-core-foundation/architecture.md`](../4-phase-2-core-foundation/architecture.md) §4, lines 164–165 | MockK is declared by the first later unit whose tests mock a collaborator | The unit `jda-adapters` of #5 declares it |
| The same, §7.5, lines 544–549 | typed access is four functions on `GuildSettingStore`, used by "the command model's `property<T>(setting)`" | `PersonalSetting<T>` and typed access to `PluginKvStore` stand beside them. The command model's form is `PropertyCommand<T>` and the five verbs |
| The same, §7.9, line 835 | the keys of `BotConfig` | Two more: `typed.prefix` and `commands.answer-deadline` |
| The same, §9.2, line 1049, and §13.2, line 1220 | `property<T>(setting)` | As above |
| [`../4-phase-2-core-foundation/consequences.md`](../4-phase-2-core-foundation/consequences.md), lines 135, 209–213 and 297–301 | the same | As above |
| [The roadmap of bottools and MagicBot](../../94-bottools-and-magicbot/architecture.md), §8, lines 599–608 | the seams whose tier changes before `1.0.0` | Three more rows: the component routes, which leave the Experimental marker in `ready-for-1-0-0` if a shipped plugin is built on one; the open command classes, whose member set is closed there, with those of `OnlineCommand<T>` and `GameStatsCommand`, each of the two marked Experimental there where no command is written on it by then, and `GameStatsCommand` wherever `OnlineCommand<T>` is; and `AccessGrants`, which stays Experimental, as `OnlineSupport` does until a shipped group command is built on it |
| The same, §10.2, lines 722, 725 and 793, and §10.4, lines 836–848 | #5 is one entry; #8 needs nothing and is free from the start; the texts of #7 and #10 to #15 | #5 is carried out as its sub-issues. #8 is carried out as two units: the first is free from the start and is what #9 waits for, and the second waits for the unit `fake-context` of #5. The texts of #7, #8 and #10 to #15 gain what this design's §9.5 says of each |

The boards' data that repeats these points is regenerated, not annotated: the entry of the stats framework in
`docs/dashboards/systems.json`, `docs/dashboards/workspace.dsl` and `docs/dashboards/content.json`, and the parent work
board's record of the rejected class for each command.

---

## 12. Alternatives considered

The choices between forms that are each sound are in [§15](#15-considerations). These are the ones the design
rejects.

| Rejected | Why it does not fit | What would have to be true for it to win |
|---|---|---|
| A builder that makes class instances | every builder block becomes an anonymous subclass under the class style's rules of initialisation, and the tree is made of objects a consumer can extend | a class style that is the only public one |
| A public third model that both styles translate into | a third surface to document, test and keep compatible | a third style, such as annotations, that needs a programmatic target |
| Overridable `name`, `description` and `options` members, read at the freeze | each is a read the base must postpone with no help from the compiler, and a permanent name in every consumer's class that a later member can collide with | a compiler diagnostic for an open member used during construction |
| A lambda passed to the base constructor and run there | it runs before the subclass exists | — |
| Options as delegates (`val city by stringOption(…)`) | the property looks as if it held the value of one invocation, and Clikt's delegates do hold it, which is why its command objects serve one parse at a time | command objects made anew for each invocation |
| `+part` | a dropped `+` leaves an expression that adds nothing, with no error | — |
| An opt-in for subclassing the open classes | it would sit on every command a consumer writes, to warn of a risk the closed member set removes | a base class that has to gain abstract members after `1.0.0` |
| A check when a command object is constructed, or when it is added | the subclass is not finished at the first, and a duplicate that another plugin adds later is invisible at the second | — |
| A merge, or the last one winning, for a name declared twice | both are silent, and both are faults on record in the projects that do them | a form that extends a command declared elsewhere, which this design does not have |
| A registry of suggestion sources by path and option name | texts that a rename breaks, and a second thing to validate | sources that must be replaced without touching a definition |
| A cache of suggestions in the library | Discord's client caches by what was typed, and a shared cache whose key omits the server or the invoker leaks across them | a measured source too slow to ask again |
| A seam that returns the whole access decision | one forgotten branch of an implementation opens a locked command or shuts an administrator out | a permission system that must narrow as well as loosen. A second member with a default body then adds narrowing without breaking an implementation |
| `Access` as an `enum` or a sealed type | a `when` over either can be exhaustive with no `else`, so a later value breaks a consumer's build | a vocabulary that can never grow |
| Discord's own command permissions as the store of grants | they cannot name a permission, stop at the top-level command, cover no typed message, are lost on a rename, and can be changed by someone who is not an administrator | a bot that offers no typed form |
| The bot's owner passing every check | "Administrator" would then mean something besides Discord's permission. A command for the owner alone is a check | — |
| JDA's acknowledgement flag as the state, or a bare compare-and-set | the flag stays set when a request fails or is cancelled. The loser of a compare-and-set still has to wait for the winner's outcome before it knows what to send | a state of one value with nothing to wait for |
| A deadline counted from the interaction's creation time | it is read on the host's clock, so a host that runs behind defers late and one that runs ahead defers at once | a measured delivery delay that the margin does not cover. It then joins as a second bound |
| The codec says what it accepts, so that a setting's `set` derives its option | a new member on a Supported Extension and on thirteen supplied codecs, a derived option still needs a name and a description, and a range written twice is the only thing it saves | a consumer that needs a setting's type with no option at hand, such as suggestions for the administration plugin's `<value>` |
| A property command that reads its reference while the enclosing command is constructed | a variable declared below the code that wraps it, or overridden in a subclass, is then read as nothing, and no error says so before the first invocation | a compiler diagnostic for a property read before it is initialised |
| A property command over a plain variable of the bot, or over a variable that holds a server's value | a value belongs to a server or to a person and is stored. A getter cannot suspend and cannot be told which server is meant | a value of the whole bot that its owner changes while the bot runs, which no planned command has |
| A reserved `PluginId` for an application's own commands | the id shows in the dataset name of every erasure report, where a reserved word says nothing | several applications that share one store |
| The messenger declared by this work, as the port for what is sent outside an event | the messenger is the runtime's seam, with its own failure kinds and a consumer who may replace it. The context needs three operations, and the runtime's implementation comes to them | a command model that posts to channels of its own accord |
| Mocks of JDA's events everywhere; JDA's request capture everywhere | the first ties every reply test to the spelling of JDA's call chains. The second needs JDA's internal classes and hand-written payloads | — |
| A second implementation of `CommandContext` as the fake | the reply rules would exist twice and drift | a context with no rules of its own |
| A model checker for the acknowledgement | a lock puts the two contenders in one order or the other by construction, which the ordered cases cover. Whether the tool runs on Kotlin 2.5.0 is unknown | a state changed without a lock |
| An exclusive reserved channel; reading messages there without a trigger | the first hides `help` and `privacy`, and Discord's own command permissions already restrict a channel. The second needs a privileged intent granted to the whole application, for something the slash form does | — |
| Signed ids; routes matched by pattern; a wait for a click in memory | a signature needs a secret that outlives restarts and cannot cover the message's id. Two patterns can claim one id. A wait is lost at a restart | a component that has to act before its message exists |
| `OnlineCommand<T>` in `bottools-core` | core cannot name an `HttpFailure`, so the base could word no failure of a source, which is what it is for | a failure type in core that every source's failure extends |
| The texts of a failed source kept in `bottools-http` | a second place for wording: a bot that replaces `CommandMessages` would still answer a failed source in the library's English | messages that a module owns, and not the bot |
| A second base for a server-only command that fetches and shows | it doubles a closed member set for no planned command, and a `GuildLeafCommand` whose handler calls the function has the behaviour | a planned command that fetches, shows and is server-only |
| `GameStatsCommand` reading the provider's capabilities in its constructor | a group of the same parts in the builder would then lack the check, and the two styles would give two trees for one registration | a class style that is the only one |

---

## 13. Decomposition

### 13.1 The units

Each unit is a sub-issue of #5, planned and built on its own, and each leaves `main` green: it builds, its tests pass,
and it renews `bottools-core/api/bottools-core.api` where it adds a declaration the dump records. Every unit updates
`README.md` and `CHANGELOG.md` for what it adds. The module's version does not change.

| Order | Slug | Title | Scope | Depends on |
|---|---|---|---|---|
| 1 | `command-options` | Command options: typed keys, their factories and the binding of one value | In `command.option`: the two kinds of option key; the named factories for Discord's option types and `textOption` over a core `TextParser`, with their refinements (choices, ranges, lengths, the kinds of channel, one greedy last text, a default, the invoker as a default); ids as the values of a person, a role and a channel option; the pure binding of one raw value to an option's type, from the slash form and from typed text through core's codecs; the sealed `ArgumentError` with every one of its kinds. Component tests of the factories and deterministic tables of the binding | — |
| 2 | `command-definition` | Command definitions: one description, the builder's scope, parts and the freeze | The shared vocabulary (`CommandPath`, `Invocation`, `InvocationLocation`, `Visibility`, `Acknowledgement`), `Access` as a declared value with `locked()` and its combination with an ancestor's, and `BotToolsDsl`; `CommandContext` and `GuildCommandContext` as the types a handler receives, with the members that name an invocation and read its options; the internal description; `commandTree`, `CommandTreeBuilder` with `contribute(owner)`, `CommandScope`, `GroupScope`, `LeafScope` and a node's settings; `CommandPart` and `add`; the freeze with the model's own violations and `CommandDefinitionFailure`; the immutable `CommandTree` with its `Group` and `Leaf` nodes and its path table. Tests: the model's rules as a pure function, every violation returned at once; a part under two parents; a part that includes itself; a write after the freeze | 1 |
| 3 | `command-classes` | The open command classes: groups, leaves and the one-function command | `Command`, `GroupCommand`, `LeafCommand`, `GuildLeafCommand` and `FunctionCommand`, on the one description the builder writes: `add` for options, children and parts; `settings`; the one abstract `suspend` handler; sealing at the freeze. The table of tests that writes each feature both ways and compares the nodes' declared fields. The guard over the open classes' blocks of the `.api` dump. A probe of what a subclass does while it is constructed and of what an added member does to a compiled subclass. detekt's `PropertyUsedBeforeDeclaration` for the library's own commands | 2 |
| 4 | `command-registration` | Registration: Discord's rules as violations, and the projection to JDA's command data | Discord's rules, in the pass of the freeze; the internal pure projection from a tree to `CommandData`, with the default permission derived from the weakest level under a top-level command, the contexts and the installation type; the expected JSON files and the comparison after a round trip through JDA; the registration in the table of both styles | 3 |
| 5 | `command-access` | Who may run a command: the decision, the lock and the grants seam | The one internal decision over a member's server permissions and roles; `AccessGrants` with its default and `AccessRequest`, both Experimental; `Denial`, and the refusal that names the level needed; the question of acting on another person's value. Tests: the decision as a table, and three implementations of `AccessGrants` (one that fails, one that grants everything, one that refuses everything) that show that none shuts an administrator out or opens a locked command | 2 |
| 6 | `command-checks` | Checks before a handler: server only, the owner, the bot's permissions, the plugin's switch and the cooldown | `Precondition`, `CheckContext`, the supplied checks and their `Denial` kinds; checks in a node's settings, a node's after its ancestors'; the plugin's switch as a `Setting<Boolean>` made from a `PluginId`, and its violation at the freeze; the internal port that names the bot's owner; the cooldown on the injected time source, proved on virtual time | 5 |
| 7 | `typed-paths` | Typed commands: the prefix policy, aliases and path resolution | `PrefixPolicy`, `IncomingMessage`, `TypedTrigger` and the three supplied modes; the setting `core.prefix`, and `BotConfig.typedPrefix` with its key `typed.prefix`, its rule and its row in the README; alias declarations in a contribution, the alias table and its violations; an alias marked for the slash form, in the projection; path resolution as a pure function, with the nearest names for an unknown one, found by core's existing helper, moved to where both can use it. Alias resolution in the component set, and the alias and path tables in the deterministic set | 4 |
| 8 | `typed-parser` | Typed commands: the argument parser | The words of a message and the binding of a leaf's options, by position and by name, with the greedy last text, optional entity options, attachments and choices; `EntityResolver` as an internal port, with a fake; the parser's input as one value that can gain a member; the whole way from a trigger's text to a parsed invocation, as pure functions in the component set | 7 |
| 9 | `personal-settings` | Typed access to a person's own value in the key-value store | `PersonalSetting<T>` in `com.spartanlabs.bottools.setting`, with its owner kind, and `read`, `write`, `readFormatted`, `writeParsed` and `clear` on `PluginKvStore`, tested against `InMemoryStorage`. It uses nothing of the command model | — |
| 10 | `command-context` | The command context: replies, and acknowledgement on a deadline | The context's reply operations, its stores and its access question; the internal reply port and the internal port for what is sent outside an event; the acknowledgement's state behind one lock; the timer, on an injected coroutine context and time source; what each operation becomes in each state, for the slash and the typed form; `ReplyFailure` and its kinds; `CommandMessages` with its English default and the notes a reply needs; `BotConfig.answerDeadline` with its key, its rule and its row in the README. A recording port in the test fixtures. Every case on virtual time, in the component set | 2, 5 |
| 11 | `command-dispatcher` | The dispatcher: one path from an invocation to its handler | The internal dispatcher over a plain invocation: resolution, the context, the access decision, the checks, binding, the cooldown, the handler, the default answer, and the presentation of every refusal and failure through `CommandMessages`; an unknown command; the named events, with their rows in `docs/logging-events.md`. Tested over the recording port | 6, 8, 10 |
| 12 | `jda-adapters` | The JDA adapters: events in, replies out | The mapping from the slash command and the received message to a plain invocation, with the member's server permissions read in one place; the two reply adapters; `EntityResolver` over the event's own server; the entries the bot runtime calls. MockK in the version catalog, as a test dependency of `bottools-core`, with the JVM flag on its test tasks. Strict mocks in the component set, and one interaction and one message through real JDA objects in the integration set | 11 |
| 13 | `fake-context` | The fake context, and the proof that invocations do not interfere | In the test fixtures: the fake context, built from the library's own context over the recording port and `InMemoryStorage`, with its ordered record and its failures on demand, and the harness that drives a slash and a typed invocation through the dispatcher. Its public face is its own types alone, so the tests of another module run commands through it inside the build. In the nonfunctional set: the forced overlap of several hundred invocations of one definition, for a command of each style, with a faulty command as its control, and the timer and the handler released together many times. Handlers compared by running them, in the table of both styles | 3, 11 |
| 14 | `command-help` | Help generated from the tree | `HelpRenderer` and `HelpPage`, filtered by the access decision and the checks; `CommandMessages`' rendering of a page; the dispatcher's two uses of it, a group typed alone and the bot's mention alone; the help page in the table of both styles. The renderer as a pure function in the component set | 13 |
| 15 | `setting-commands` | Commands for a setting: the five verbs and the property command | The factories `get`, `set`, `clear`, `enable` and `disable` over a `Setting<T>`; `PropertyCommand<T>`, created or extended, over a name and a setting or over a reference to the variable that holds one: the name taken when the command is constructed, the setting read at the freeze, and the violation for a reference that cannot be read; a probe of the form over a reference on the library's own types; `Administrator`, and server-only; their texts in `CommandMessages`. Tests through the fake context against `InMemoryStorage`, in both styles and from a module other than core. It is the rebuilt `PropertyCommand` | 13 |
| 16 | `personal-setting-commands` | Commands for a person's own setting | The verbs over a `PersonalSetting<T>` and `PersonalPropertyCommand<T>`, created, extended and named as `PropertyCommand<T>` is: the optional person, the flag that hides other people's values, and who may read and change whose value, for the two owner kinds, with a test for every case. It is the rebuilt `TargetablePropertyCommand` | 9, 15 |
| 17 | `command-suggestions` | Suggestions while a person types | `Suggestion`, the source on the three factories, `SuggestionContext` and the helper that filters a list; the violation for choices beside a source, and the flag in the projection; the dispatcher's path, with its cut-off on virtual time, its trimming and its named events; the mapping of the request's event; the fake drives a request | 4, 12, 13 |
| 18 | `context-menus` | Context-menu entries: a person's and a message's menu | The `UserMenu` and `MessageMenu` nodes in both styles, `UserMenuCommand` and `MessageMenuCommand` included; a leaf's menu entry; `MenuTarget` on the context; their rules at the freeze and their registration; the mapping of the two menu events; the fake drives a menu invocation | 4, 12, 13 |
| 19 | `component-routes` | Component routes: buttons and select menus routed by id | The six route factories, `Audience` and `ComponentContext`, behind `@ExperimentalBotToolsApi`; registration in a contribution; the internal id codec, with its table in the deterministic set; the checks of a click as pure functions; the dispatcher's path, with "expired" for the library's own ids alone and the three acknowledgement modes over the silent deferred update; the mapping of the three component events, and the reply adapter's calls for a component; the fake drives a click | 12, 13 |
| 20 | `component-state` | Stored state for a component, with an expiry | `ComponentState` over `PluginKvStore`: the random id, the required expiry, the one-time claim, the key's prefix, and the internal function that sweeps what has expired | 19 |
| 21 | `channel-reservation` | Channel reservation: a typed shorthand for one group in one channel | `channelReservation()`, with `reserve` and `unreserve`, behind `@ExperimentalBotToolsApi`; the mark and the rule against a clash, at the freeze; the store under the library's own `PluginId`; the dispatcher's lookup, a thread's parent included, handed to the parser as its input; the internal function that removes a deleted channel's entry | 13 |

A unit named in "Depends on" brings the units it depends on. Units 3 and 5 can proceed side by side once unit 2 has
landed, unit 10 beside unit 3 once unit 5 has, unit 9 at any time, and units 14 to 21 side by side once unit 13 has,
unit 16 after 15 and unit 20 after 19. Unit 10 waits for unit 5 because the context's access question is the decision
of that unit, and its refusal is that unit's `Denial`. Two units that touch `bottools-core/api/bottools-core.api` land
one after the other, the later one renewing the dump. A unit adds to the scopes, to `CommandMessages` and to the pass
of the freeze what it brings: nothing is released, so each addition breaks no consumer.

Two follow-ups of the phase before this one land here: MockK is declared by unit 12, and the property commands are
rebuilt by units 15 and 16, over `Setting<T>` and, for a person's own value, over `PluginKvStore` through unit 9.

### 13.2 The contracts between the units

| Seam | Given by | Relied on by | The contract |
|---|---|---|---|
| An option | 1 | 2, 4, 8, 11, 15, 17 | an immutable value with its name, description, Discord type, bounds, choices and default; one pure binding from a raw value to a `Result`; `ArgumentError` is complete from unit 1 on |
| The scope and the description | 2 | 3, 6, 7, 14 to 21 | a declaration only records. A later unit adds members to the scopes and to a node's settings, never a second way to write |
| The freeze | 2 | 4, 6, 7, 15, 17 to 19, 21 | one pass. A unit's rules are functions over the expanded description that return violations, and `build()` returns the tree or all of them |
| The tree | 2 | 4, 5, 7, 11, 14 | immutable. A node has its path, its owner and its settings as they hold at that node. A leaf's function is reachable inside the module and from the fixtures alone |
| `CommandContext` | 2 for the type, 10 for the replies | 3, and every handler | unit 2 declares what names an invocation and reads its options. Unit 10 adds the reply operations, the stores, `CommandMessages` and the access question. Implementing it is gated, so a later unit adds members |
| The decision | 5 | 6, 10, 11, 14, 16, 17, 19 | one internal function from an access, a place and a member's roles and permissions to a pass or a `Denial`, with no side effect but its one call of `AccessGrants` |
| A check | 6 | 11, 14, 17, 19 | a question over a `CheckContext` with no side effect. The cooldown is applied by the dispatcher alone |
| A resolved path | 7 | 8, 11, 21 | a pure function from the words, the frozen tables and the channel's reserved group to a node and the words left |
| Bound arguments | 8 | 11 | a pure function from a leaf's options, the words left, the attachments and an `EntityResolver` to values or an `ArgumentError` |
| The reply port | 10 | 11, 12, 13, 19 | internal; one instance for an event; finished values; every method `suspend … : Result<T>`; a second acknowledgement is refused |
| The port outside an event | 10 | 13, and #7 | internal; a direct message, a channel message and an edit, each a `Result`; closed direct messages are a kind of failure of their own |
| `CommandMessages` | 10 | 11, 14 to 16, 19, 21, and #8 | each unit adds the members it needs, each with a default body. A unit of another module adds members in core's own types |
| The open classes | 3 | 15, 16, 18, and #8, #10 to #15 | the members of [§7.3](#73-the-open-command-classes) and no other, on classes that do not carry the builder's marker. A base that another module builds on them uses nothing that is not public |
| A plain invocation | 11 | 12, 13, 17 to 19 | what the dispatcher takes: free of JDA but for the native event it carries. The adapters and the fake both make one |
| The entries | 12 | #7 | one `suspend` function for each kind of event, which takes the event and its arrival mark |
| The fake context | 13 | 14 to 21, and the tests of later modules | the library's own context over the recording port, with a public face of its own types alone |
| The table of both styles | 3 | every unit that adds a feature both styles can state | one row for a feature, written both ways |

### 13.3 Which unit meets which criterion

| Criterion of [§1.2](#12-acceptance-criteria) | Met by |
|---|---|
| The typed parser as a pure function (component set) | `typed-parser` |
| Alias resolution as a pure function (component set) | `typed-paths` |
| The validator as a pure function (component set) | `command-definition` for the model's rules, and `command-registration` for Discord's |
| Help as a pure function (component set) | `command-help` |
| The deferral timer on a controllable clock (component set) | `command-context` |
| The registration compared with JDA's JSON (deterministic set) | `command-registration`. `typed-paths`, `command-suggestions` and `context-menus` each add to the expected files, and `setting-commands` adds a group named after a variable |
| The alias and path tables (deterministic set) | `typed-paths` |
| The `custom_id` codec (deterministic set) | `component-routes` |
| Overlapping invocations of one definition do not interfere (nonfunctional set) | `fake-context` |

### 13.4 What the later issues wait for

- **The bot runtime (#7)** stays blocked by #5 as a whole: it routes every kind of event the command model takes, and
  each of the last units brings an entry or a clean-up the runtime calls. Its own criteria rest on `jda-adapters` (one
  handler for the slash and the typed form, and a private reply by direct message), `context-menus` (the same handler
  from a menu), `command-registration` and `command-help`.
- **The stats framework and the plugins (#10 to #15)** reach the command model through #7, as today. Of this work they
  use `command-classes` and `fake-context` throughout, and beside them: `setting-commands` (#11), `command-suggestions`
  (#13, #15), `personal-setting-commands` and `component-routes` (#14). #10 and #14 also build on #8's
  `online-command`.
- **The HTTP call surface (#8)** waits for this work with its second unit alone. `online-command` needs
  `fake-context`, which brings `command-classes`, `command-context` and `command-dispatcher`. Its first unit, and #9
  with it, wait for nothing here.
- **MagicBot's design** is written on #5 to #9 as built, so it waits for the last unit.
- **The poker plugin (#18)** uses `component-routes` and `component-state`.

### 13.5 The route

The units land on the default branch one by one, in the order above. None leaves it in a breaking intermediate state.

- **What decides it:** nothing of this library is released. Its version is `1.0.0-SNAPSHOT` (`gradle.properties:3`),
  it has no tag, and it publishes no snapshot (`CONTRIBUTING.md:132`), so no landing can force a major version.
- **Every unit adds.** The units that touch the surface of the phase before this one add to it: `personal-settings`
  adds a class and five functions, and `typed-paths` and `command-context` each add a field to `BotConfig`.
- A unit that changes what an earlier unit of this work declared, such as a member added to a scope, changes surface
  that no release has carried.

---

## 14. Risks at the systems level

| Risk | Shape | Mitigation in the design |
|---|---|---|
| **An open class cannot gain members after it is released** | every command a consumer writes as a class, on core's bases and on the two that #8 and #10 build on them | at most one abstract member for a base of core, and none added to a released base; constructors that gain no parameter; growth on the settings, in factories and in extensions; a guard over each module's dump; each set is closed once, in `ready-for-1-0-0` |
| **A command named after a variable is renamed by a refactoring** | a property command over a reference: its slash name, its typed path, and whatever is keyed by its path | the stored key is the setting's and does not move; an alias to the old path is a violation at the freeze; a name can be given beside the reference; the expected registration pins the name of the library's own commands |
| **A base stands in one issue and needs another** | `online-command` of #8 needs this work's `fake-context`, and adds two members to core's `CommandMessages` | it is #8's last unit and its only one that needs this work; what waits for the call surface waits for #8's first unit; the members have default bodies, and nothing is released |
| **One call is the group's or the library's by where it is written** | a group that takes `OnlineSupport`: outside the class's body the same call is the function, with the default wording and no error from the compiler | the interface is Experimental; a child class takes the same object, or is handed the same step; the unit's tests tell the two apart by the wording that answers a failed fetch |
| **Two public styles drift apart** | definitions | one description and one writer; the classes have no capability the scope lacks; the library's parts use the public scope alone; one table of tests writes each feature both ways |
| **A consumer keeps an invocation's data on a command object** | concurrent invocations | the context carries everything and is all a handler is given; the KDoc of the bases says so; the forced-overlap test with its control proves the library's side |
| **The timer and a handler both acknowledge, or a reply is lost** | every slash command | one lock around one state, held until Discord has answered, with the call where cancellation cannot cut it; ordered cases on virtual time; both contenders released together many times |
| **Discord's 3 seconds start at an instant no source names** | an event that reaches the process late | a deadline from arrival that leaves a second; a named event for a late arrival; `Immediate` for a leaf or as the bot's default |
| **A private reply reaches a channel** | privacy | the rule is the context's alone: a private reply past the token goes by direct message, and closed direct messages give a note with nothing of the handler's. Each state has a case |
| **Three rules rest on reading Discord's documentation** | a private follow-up after a public deferral; a click on an ephemeral message; the read of command permissions | each is an assumption with what replaces it ([§3](#3-assumptions)), and each is confirmed by one call before `1.0.0` |
| **A component's id is input its sender controls** | routes | a click is checked against the bot's own message; an id holds nothing a person should not see; who may click is decided when they click |
| **A person learns of data through help or suggestions** | commands for administrators | the library asks the decision and the checks itself, before a source runs and for every node of a help page |
| **A replacement of the grants shuts someone out or opens too much** | the later permission system | it can only add: the administrator's pass, the lock and the checks are applied outside it |
| **A slow source, store or check holds up an answer** | suggestions, access | one cut-off from arrival; the source is cancelled and an empty list answers; the timer runs on a context handlers cannot fill |
| **JDA changes under the adapters** | JDA's minors, and the move to 6.8.0 with #7 | two thin adapters with one call chain a method; strict mocks; one test through real JDA objects; JDA's flag is never the state |
| **MockK 1.14.13 has three faults that are fixed in no release** | the adapters' tests | the rules of [§7.17](#717-the-fake-context-and-the-tests); the storage ports and the reply port have hand-written fakes |
| **Names fixed now are fixed for good** | `core.prefix`, `plugin.<id>.enabled`, `typed.prefix`, `commands.answer-deadline`, the `PluginId` `core`, the mark `b1`, a route's name | each is fixed by one unit, before any release; a later grammar of an id takes a new mark, and the decoder keeps reading every one a release has written |
| **A unit's surface is used before it is proven** | the classes, the routes, the grants, reservation | the tiers of [§10](#10-extension-and-stability); the Experimental ones are out of the dump; `ready-for-1-0-0` settles each |
| **Twenty-one units, each adding to the scopes** | the order of landings | one dependency order; every addition is to unreleased surface; the dump is renewed by each landing in turn |
| **Concurrency and performance** | one coroutine for an invocation; every received message meets the prefix policy; help asks the grants once for each node a person does not meet | the policy's first tests are free of any lookup; the tables are immutable; the cooldown's table sweeps what has expired; a store of grants keeps a cache for each server, which is the permission system's |
| **Cross-repository impact** | MagicBot | none before its design: MagicBot's design is written on the command model as built. It cannot use the fake context until #17 |

---

## 15. Considerations

Each entry is a choice between forms that are each sound, and each is settled. An entry names the option that holds
and keeps the others, with what speaks against them. A name is fixed where an entry marks it settled. Every other name
is illustrative, and the plan of its unit fixes it.

**1. The shape of the open classes.**

- **(a) One `Command` base** that either handles or holds parts. One name to learn, as in the old library. The handler
  cannot be abstract, since a group has none. A class that overrides the handler and also adds parts, or does neither,
  cannot be found at start-up: whether a subclass overrode a member can be read only by reflection over the consumer's
  class, which this library does not use. The first mistake leaves a handler that never runs, and the second shows at
  the first invocation. Finding both at the freeze needs the handler given by a call in `init` instead of an override.
- **(b) Two bases under one root,** `GroupCommand` and `LeafCommand` (settled). A missing handler is a compile error,
  and a group cannot have one. `Command` stays the name of the root, the type every `add` takes.
- **Settled:** (b), with those names. No further type marks a child: a `GroupCommand` or a `LeafCommand` is one by
  where it is added, so the old `SubCommand` has no class of its own.

**2. The spelling for adding a part.**

- **`this + clear`,** the old library's. A `plus` that changes its receiver reads as making a new value, needs the
  written `this`, and has to return its receiver for a chain, which then also allows `val x = this + a`. It cannot
  register an option: `val city = this + stringOption(…)` would hold the command and not the option, so options would
  need a second spelling.
- **`this += clear`,** the operator Kotlin defines for adding in place. It takes one part at a time, is rare in a class
  body, and cannot return an option either.
- **`add(clear)`** (settled), a named function. It takes several parts, returns the option it registers, and is one
  verb for options, children and parts. The builder's scope has the same verb, so the two styles spell one act one way.
- **Settled:** `add(…)` in both styles, with no operator. Every base built on `GroupCommand` inherits it, so the forms
  of [§7.14](#714-commands-for-a-setting) and of 11 are spelled with it. The spelling has not been compiled on this
  toolchain: the probe of the unit `command-classes` does that ([§3](#3-assumptions)).

**3. What a ready-made verb acts on, and where the verbs live.**

The old library's base class had `get`, `set`, `enable` and `disable` as members of every command, and they acted on
nothing: each was a name for aliases. A verb that does something needs to know what it acts on.

- **(a) A verb acts on the setting it is given** (settled). In a property command the verbs are members of its own,
  bound to its setting: `get` and `set` are there from its constructor, and a subclass writes `add(clear)`. A property
  command that is created as it is has the two, and offers `clear` once it is extended
  ([§7.14](#714-commands-for-a-setting)). In any other command a verb is a factory that takes its target,
  `add(clear(setting))` or `add(enable(flag))`, in the one spelling the builder and another module use too. The verbs
  are members of no other base class, so they take no name from a command that is not over a setting.
  `GameStatsCommand` holds `track` and `news` in the way a property command holds `clear`, as members bound to what it
  is constructed over (11).
- **(b) The verbs are members of every group base as well,** as functions that take their target. A command is
  written exactly as in (a), since `add(enable(flag))` reads the same whether `enable` is a member or a factory. It
  puts five more members into a set that is closed at `1.0.0`, takes five common names from every group a consumer
  writes and from every base built on `GroupCommand`, and each is a second copy of a factory the builder needs anyway.
- **(c) A verb is a named subcommand whose behaviour the command supplies,** as the old ones were: a name and a
  description with no behaviour. A plain `leaf("enable", …)` already gives that.
- **Settled:** (a).

**4. Channel reservation: how much of the old one.**

- **(a) The sound form** (settled): typed only, canonical commands first, nothing refused. One part, one rule of the
  freeze, one input of the parser and one stored entry for a channel, with no privileged intent.
- **(b) The sound form and the old exclusion** of every other typed command in the channel. It hides `help` and
  `privacy` there unless exceptions are listed, and Discord's own command permissions already let a server restrict a
  channel.
- **(c) Left out,** with typed aliases as the short form. A one-word alias gives the same short word in every channel
  with no storage. What is lost is a server's own choice of what a short word means in each channel. The parser's
  input can gain a member, so (a) can be added later without a break.
- **Settled:** (a), in the Experimental tier, since no planned command asks for it. Its unit lands last and nothing
  depends on it.

**5. The tier of the open command classes.**

- **(a) Stable Core, with the member set closed at `1.0.0`** (settled). The classes carry the promise the builder
  carries, for the same reason: defining commands is what the library is for. The promise can be kept only with the
  closed set. It rests on the library's own plugins being written on the classes before the release, which this design
  asks of #11 to #15.
- **(b) Experimental until a consumer has built on them.** An opt-in sits on every command written as a class until the
  classes graduate.
- **Settled:** (a). `ready-for-1-0-0` closes the set, and marks the classes Experimental there if no plugin is written
  on them by then. The property commands are among these classes. The bases that other modules build on them take
  their tiers in 7 and 11.

**6. The tier of component routes.**

- **(a) `@SupportedExtension` from the day they land,** as the parent design places them. No plugin opts in, and the
  routes are in the ABI dump from their landing. If no plugin uses a route before `1.0.0`, the release carries a full
  promise on a seam with no shipped implementation, and the poker plugin meets it as it is.
- **(b) The same tier by purpose, behind `@ExperimentalBotToolsApi` until a shipped plugin is built on a route**
  (settled). The shipped implementations of a Supported Extension are its worked examples, and the library ships no
  route until a plugin uses one. The plugin opts in. The gate comes off in `ready-for-1-0-0` if the weather plugin's
  step for an ambiguous place is built on a route, and with the poker plugin otherwise.
- **Settled:** (b). The marker stands on the route factories, `Audience`, `ComponentContext` and `ComponentState`.

**7. `OnlineCommand`.**

- **(a) No command class.** A command that calls an online source takes the HTTP client through its constructor, as it
  takes any collaborator. Each such command then words its source's failures itself.
- **(b) A base that holds an `ApiClient`.** Its one member is a constructor parameter, which saves nothing over (a).
- **(c) A base of two steps, fetch and show** (settled). It takes over what every online command repeats: it fetches,
  shows the result, and tells the person clearly when the source fails.
- **Settled:** (c), as the unit `online-command` of the HTTP call surface (#8). Nothing in this work's units changes:
  it is written on `LeafCommand`, the context and `CommandMessages`, as any module writes a command.
- **It stands in `bottools-http`,** in the package `com.spartanlabs.bottools.http.command`. The base has to know an
  `HttpFailure`, which core cannot name, and the weather plugin and the stats framework both have to reach it, which
  only a module below both allows ([§5.2](#52-dependency-direction)).
- **It lands after two units:** #8's own `http-call-surface`, for `HttpFailure`, and this work's `fake-context`, which
  brings the open classes, the context and the dispatcher. Nothing else of #8 waits for this work.

The form, whose names are illustrative:

```kotlin
class Weather(private val api: WeatherProvider) :
    OnlineCommand<Forecast>("weather", "The weather at a place") {

    private val place = add(stringOption("place", "A city or a postal code"))

    override suspend fun fetch(context: CommandContext): Result<Forecast> = api.at(context[place])

    override suspend fun show(context: CommandContext, result: Forecast) {
        context.reply("${result.place}: ${result.temperature}°")
    }
}
```

- **Two steps.** `OnlineCommand<T>` is a `LeafCommand` whose handler is `final`: it calls `fetch`, then `show` with the
  value. Both steps are abstract. The value goes from one to the other as an argument, so nothing of one invocation is
  kept on the command, where the old class kept its fetched page.
- **A third step answers a failed fetch,** and `show` does not run. It is open and has a body:
  - an `HttpFailure` is answered with one of two texts, for a source that does not answer and for one that is asked
    too often, with the wait where the failure names one;
  - any other failure is thrown on and takes the dispatcher's path for a handler's failure, a named event and the
    generic message ([§7.9](#79-the-dispatcher));
  - a subclass overrides the step for what its provider returns in place of an `HttpFailure`, such as a place that
    nobody knows or a profile that is private. It words that, or answers with something other than a text, and hands
    every other failure to the base.
- **The two texts are `CommandMessages`',** read through the context, so a bot that replaces its messages replaces
  these with the rest. `CommandMessages` is core's and `HttpFailure` is not, so the members speak in core's types, a
  text and a duration, and the base chooses between them. The unit adds them, each with a default body.
- **The answer is a reply of the leaf,** with the leaf's visibility, under the rules of
  [§7.8](#78-the-context-and-its-replies) for the state the acknowledgement is in. It is not the dispatcher's
  presentation of an error.
- **It holds no client.** The subclass takes its sources through its constructor, so one command can call several.
- **It adds no acknowledgement of its own.** The leaf's mode answers Discord's deadline for a slow source.
- **The same steps are a function,** on which the class is written. A handler calls it with a fetch and a show, and
  with a step for a failure where it has one:

  ```kotlin
  leaf("weather", "The weather at a place") {
      val place = add(stringOption("place", "A city or a postal code"))
      handler {
          fetchAndShow(fetch = { api.at(this[place]) }) { forecast ->
              reply("${forecast.place}: ${forecast.temperature}°")
          }
      }
  }
  ```

  - That is how the builder has the behaviour, which keeps the two styles in step
    ([§7.3](#73-the-open-command-classes)).
  - It is also how a server-only command has it, as a `GuildLeafCommand` or a `guildLeaf` whose handler calls the
    function. No second base stands beside `OnlineCommand<T>` for a server: no planned command that fetches and shows
    is server-only, and a class added later breaks nothing.
  - A step for a failure that is given as an argument keeps to the rule of the third step: it words what it has words
    for, and hands every other failure on to the default step, the one the function runs when it is given none.
- **A group shares one wording through `OnlineSupport`,** an interface that a group command takes by class delegation.
  `OnlineCommand<T>` is for a leaf, and `OnlineSupport` is for a group whose handlers fetch:

  ```kotlin
  @OptIn(ExperimentalBotToolsApi::class)
  class Dota(game: GameRegistration, private val api: MatchProvider) :
      GameStatsCommand("dota", "Dota 2 stats", game),
      OnlineSupport by onlineSupport(onFailure = { failure ->
          if (failure is HttpFailure) reply("Dota's servers do not answer. Try again later.") else throw failure
      }) {
      init {
          add(track, news)
          add(CommandPart {
              leaf("heroes", "The most played heroes") {
                  handler { fetchAndShow(fetch = { api.heroes() }) { heroes -> reply(heroes.joinToString()) } }
              }
          })
      }
  }
  ```

  - **It has one member, `fetchAndShow` on a context,** in the spelling of the function, with a fetch and a show.
    Inside the class the member is the one a handler's call resolves to, so the handlers read the same with it and
    without it, and the group's wording is the difference.
  - **Where a call is written decides which of the two it is.** Kotlin takes a member that is in reach before a
    function of a package, however the function is imported. A handler written in the class's body calls the member,
    in a builder block under the builder's marker too, since no command class carries that marker
    ([§7.2](#72-definitions), [§3](#3-assumptions)). The same call written outside the class is the function, with
    the default wording and no error from the compiler: in a child that is a class of its own, and in a part made
    elsewhere. So is a call that gives a step of its own for a failure, which the member does not take.
  - **A child that is a class of its own** takes the same object by delegation, or is handed the group's step and
    gives it to the function. The object holds a wording and no state, so one serves several commands. An
    `OnlineCommand<T>` among the children words its failures in its own third step.
  - **It serves a server-only leaf as the function does:** its steps see the context of their handler, a
    `GuildCommandContext` included.
  - **The wording is an argument of the factory `onlineSupport`,** which makes the implementation. It is never an
    override: a delegate calls its own members and not those of the class that delegates to it, so a step overridden
    in the group would be ignored without an error. It is written before the instance exists, so it reads what the
    constructor is given and no member of the class, and the compiler refuses one that does. With no argument it words
    a failure as the function does. A wording is a step given as an argument, and keeps to the same rule: the one
    above words a source that fails, and throws every other failure on, as the default step does.
  - **It adds no node, no option and no state,** and it is written on the function, so a failure has one path. In the
    builder a group shares a wording by giving one step to each call of the function, so the two styles stay in step.
  - **The member is public on the command,** since an interface has no protected one.
  - **`GameStatsCommand` does not take it.** A game's command adds it, as above. The class would otherwise hold an
    Experimental member in a set that is closed at `1.0.0`. The parts `profile` and `lastmatch` are online commands of
    their own and word their own failures (11).
  - **Its tier is settled: Experimental.** The interface and its factory carry `@ExperimentalBotToolsApi`, and a group
    that takes it opts in. It graduates once a shipped group command is built on it, and nothing else waits for that.
    Its tests run a group with a wording of its own, written as above, and one with the default. The wording that
    answers a failed fetch shows which of the two was called.
- **The class's member set** is `LeafCommand`'s, with the handler final, and `fetch`, `show` and the step for a
  failure. Every member a subclass overrides is `suspend`, so no constructor can call one. The set is closed under the
  rule of [§7.3](#73-the-open-command-classes), and the unit guards the class's block of `bottools-http`'s ABI dump.
- **The class's tests** run the command through core's fake context, which `bottools-http` takes inside the build
  ([§7.17](#717-the-fake-context-and-the-tests)). The command is written in both styles, with a fetch that fails in
  each kind.
- **The tier of the class and the function is settled: a Supported Extension.** Both carry `@SupportedExtension`,
  which reaches `bottools-http`, a JVM module, through core. A command that fetches and shows is a likely need, and it
  is not what `bottools-http` is for, which is the call surface. The promise is Stable Core's, with the closed member
  set. The weather command is its worked example.
  - It rests on a shipped command being written on the class before `1.0.0`. The stats framework's `profile` and
    `lastmatch` (#10) count, and so does the weather command (#14): either is enough. With none of them written on it
    by then, `ready-for-1-0-0` marks it Experimental, and `GameStatsCommand` with it (11).

**8. The old base's jobs that are dropped.**

- **The list of the members a message mentions:** (a) dropped (settled); (b) carried on the context, as ids. With (b)
  the context gains a member that no planned command reads.
- **The embed helpers, with their default footer and timestamp:** (a) dropped, a reply being JDA's own type (settled);
  (b) a helper of the library that stamps a footer and a time; (c) a place where an application styles every reply.
  With (b) the library needs the bot's name, which the command model does not hold.
- **Settled:** (a) for both.
- The third job, the invoker's `Member` and `Guild` objects, is neither carried nor dropped: a handler reaches them
  through `native`, which is Experimental, so it opts in.

**9. What a person, a role and a channel option yield.**

- **(a) Ids, with the JDA entity through `native`** (settled). One type ties a role option to a `Setting<RoleId>`.
  Suggestions and select menus speak ids already. The typed form needs no call to Discord, and the fake context needs
  no mock. A handler that needs a role's position or a member's nickname opts in to `native`, which is Experimental,
  and reads the entity from JDA's event, whose type differs between the slash and the typed form.
- **(b) JDA entities,** as the parent design's "entity-valued options" reads. A handler has the entity at hand. The
  typed form looks every such argument up, a setting's `set` maps the entity to the id it stores, and the fake context
  cannot make a live entity, so a test of any handler with such an option needs a mock. The parent design names the
  line of (a) as its fallback, should the reaction-roles plugin show this one leaking
  ([`../architecture.md` §9](../architecture.md#9-cross-cutting-principles)).
- **What each leaves open.** After (a), a member of the context that yields an option's entity can be added without
  a break. After (b) has been released, a move to ids is a major version.
- **Settled:** (a).

**10. Names and places that differ from the old library's.**

| Drawn | The other form | View |
|---|---|---|
| `Command` as the root, with `GroupCommand` and `LeafCommand` | `Command` alone | settled, as 1 |
| No type for a child | `SubCommand` | settled, as 1 |
| `add(clear(setting))` | `this + clear` | settled, as 2 and 3 |
| The verbs as factories of `command.setting` | members of the base class | settled as factories, as 3. Their names, `get`, `set`, `clear`, `enable` and `disable`, are bare words in a package: `getCommand` and its like are the form that cannot be mistaken for anything else |
| `FunctionCommand` | `MethodCommand` | it takes a function, and "method" is not Kotlin's word for one |
| `PropertyCommand<T>` | `SettingCommand<T>` | settled: the name is kept. It is how the kind is known, and it stands over a `Setting` and can again wrap the variable that holds one |
| `PersonalPropertyCommand<T>`, `PersonalSetting<T>` | `TargetablePropertyCommand` | the class's name is settled. The old name says that a person can be named, and the new one whose value it is |
| `OnlineCommand<T>`, in `bottools-http` | no class | settled, as 7: the old name, for a class that fetches and shows and carries none of the old one's page cutting |
| `OnlineSupport`, in `bottools-http` | `OnlineCommand` as an interface to delegate to | settled, as 7: a group that takes it is no online command, and gains an ability |
| `GameStatsCommand`, in `bottools-stats` | parts alone, or the parent design's `GameCommands` | settled, as 11: the old name, for a class built from the parts |

- **Settled:** the names marked settled are fixed. Every other is illustrative, and the plan of its unit fixes it.

**11. `GameStatsCommand`.**

- **(a) Parts alone.** An application adds each standard subcommand to a group of its own.
- **(b) The parts, and an open `GameStatsCommand` built from them** (settled). A game's command inherits the standard
  subcommands, as a property command inherits `get` and `set`.
- **Settled:** (b). Both stand in `bottools-stats`, in the package `com.spartanlabs.bottools.stats.commands`, and
  belong to the stats framework (#10). Nothing in this work's units changes: the class is written on `GroupCommand`
  and the parts on the public scope.

The form, whose names are illustrative:

```kotlin
class Dota(game: GameRegistration) : GameStatsCommand("dota", "Dota 2 stats", game) {
    init { add(track, news, Heroes()) }     // two ready-made parts, and one of the application's own
}
```

- **From the constructor:** `link` (`set`, `get`, `remove`), `profile [user]` and `lastmatch [user]`.
- **Ready-made, and added by the subclass in its `init`:** `track` (`on <channel>`, `off`) and `news` (`on <channel>`,
  `off`), members bound to the game's registration. They post into a server's channels, so a game's command states that
  it wants them.
- **The parts stand on their own too,** as factories that take the registration, for a command that wants some of them
  or extends another base. The class has nothing that a group of the same parts lacks, so the builder writes the same
  command: `group("dota", …) { add(link(game), profile(game), lastmatch(game), track(game), news(game)) }`.
- **Whether `profile` and `lastmatch` exist for a game is each part's own answer.** A part declares its subcommand only
  where the game's provider has the capability it needs, and reads that from the registration when it is expanded at
  the freeze. The class's constructor adds the parts and reads nothing. The registration is an argument, complete
  before any command is made, so no member of the command is read while it is constructed.
- **It is a top-level command.** `link`, `track` and `news` are groups, so the class fills Discord's three levels.
  Added under another group it is refused at the freeze, and what a subclass adds beside the parts is a leaf or a
  group of leaves.
- **Its member set** is `GroupCommand`'s, with `track` and `news`, and its constructor takes the registration as a
  third argument. It has no member to override. The set is closed under the rule of
  [§7.3](#73-the-open-command-classes), and the stats framework guards the class's block of its module's ABI dump.
- **The class is built on online commands.** `profile` and `lastmatch` are each an `OnlineCommand<T>` (7), and word the
  provider's own failures in its step for a failure: an account that nobody knows, a profile that is private, a person
  with no linked account. The class itself is a group and cannot extend `OnlineCommand<T>`, which is a leaf. The old
  class extended the old base to lend its subcommands the fetching. Here each subcommand that fetches has it itself.
- **The class holds no provider logic and no layout.** The registration brings the provider and the presentation, which
  take the place of the old hooks `showStats` and `lastGame`. Tracking is a job of the framework and never runs through
  the command.
- **No game is installed by the library.** The application still declares the command, and a second declaration of its
  name is a violation.
- **Its tier is settled: that of `OnlineCommand<T>`, and never a higher one.** The class is built on online commands,
  so it promises no more than they do.
  - It is a Supported Extension, marked `@SupportedExtension`, with its member set closed at `1.0.0`.
  - It keeps that tier by relying on online leaves alone. Neither the class nor a part of it uses `OnlineSupport`,
    which is Experimental, in its surface or behind it.
  - Where `ready-for-1-0-0` marks `OnlineCommand<T>` Experimental, it marks this class so too. It also does where no
    command is written on this class by then. MagicBot's Dota 2 command is the one planned.
  - The parts are closed factories and Stable Core, as the five verbs are. `profile` and `lastmatch` are themselves
    commands written on `OnlineCommand<T>`, so once they ship that class is proven, and no part stands on an
    Experimental one.
