# Phase 3 — Command model: research

This file holds the questions the design of the command model rests on, and the earlier findings that already answer
the others. Each new question is answered by its own findings file in this folder. The verification of the claims those
findings rest on, and the summary of what they establish, follow below.

**What is already established and not asked again.** The following findings are current: the versions they name are
the ones this build pins or older ones that nothing newer contradicts. They are cited instead of researched again.

| What the design needs | Answered by |
|---|---|
| One handler and one context for the slash and the typed form, and what six frameworks do instead; the typed grammar (quoted tokens, positional order, `name=value` and `--name value`, one greedy last text, mentions and ids for entity options); aliases that are typed-only, and that an alias of several tokens has no precedent; the context's reply sequence; failures as data behind one replaceable messages interface; a usage line generated from the declared options | [`../../research/command-framework-prior-art.md`](../../research/command-framework-prior-art.md) §2, §3 F2 to F5, F8, F9, §5, §6 |
| How those six frameworks define a command and whether the definition is shared between invocations; which checks each offers before a handler runs; how each routes a button or a select menu after a restart; that none of them offers a handler test without Discord | the same file, §3 F1, F7, F10, F11 |
| Discord's limits on registered commands: the name pattern, the lengths, 25 options or subcommands per level with required ones first, 25 choices and no suggestions beside them, a depth of command, group and subcommand, 100 slash, 15 user and 15 message commands per scope, 8,000 characters per command, unique names per type and scope, and what `default_member_permissions`, the contexts and the installation types say. The table was read again on 2026-12-28 against Discord's page on application commands, as of commit `fd75e22` of its documentation, and holds | [`../../research/discord-platform-rules.md`](../../research/discord-platform-rules.md) §3.1 |
| An interaction is answered within 3 seconds and its token lasts 15 minutes; the first answer, a deferral included, fixes whether replies are private; opening a form is itself an answer; a component's `custom_id` holds 1 to 100 characters; and, as that file infers from how interactions are delivered, a click still arrives as a new interaction after a restart | the same file, §3.2 |
| Which messages arrive with their content when the bot does not hold `MESSAGE_CONTENT`: its own, direct messages, messages that mention it (a reply to one of its messages that pings it included), and the target of a message command | the same file, §3.4 |
| A builder marked with a `@DslMarker` that produces immutable, sealed data; the handler as `suspend CommandContext.() -> Unit`; options as typed keys from named factories, with explicit names, no name-inferring delegate and no public `reified` factory; sealed sets for closed protocols alone; no `data class` in API that has to evolve; the opt-in markers and `@SubclassOptInRequired` | [`../../research/idiomatic-kotlin-api-shape.md`](../../research/idiomatic-kotlin-api-shape.md) §3 F1 to F3, F8, F9 |
| The JDA line and the coroutine bridge: JDA 6.7.0 as an `api` dependency, jda-ktx 0.15.0 as an internal one | [`../../research/jda-and-coroutine-bridge.md`](../../research/jda-and-coroutine-bridge.md) |
| What every part of the old codebases does, whether it is live, and its faults, by symbol | [`../../research/codebase-inventory-and-fate.md`](../../research/codebase-inventory-and-fate.md) §3.2, §5.1 |
| A setting's codec keeps what a person types and sees (`parse`, `format`) apart from the stored text (`encode`, `decode`), and a setting may have no default | [`../../4-phase-2-core-foundation/research/settings-and-names.md`](../../4-phase-2-core-foundation/research/settings-and-names.md) §3 F1 to F3 |
| The marker that gates implementing a core interface, how the gate behaves for each kind of implementer and in the ABI dump, and which shape of a `suspend … : Result<T>` method MockK 1.14.13 mocks | [`../../4-phase-2-core-foundation/research/implementation-opt-in-and-binary-surface.md`](../../4-phase-2-core-foundation/research/implementation-opt-in-and-binary-surface.md) §3 F1 to F3, F7 |
| Injected time is a wall `Clock` and a monotonic `TimeSource` of `kotlin.time`; `kotlinx-coroutines-test` 1.11.0 keeps virtual time apart from a wall clock and offers `timeSource` and `advanceTimeBy` | [`../../4-phase-2-core-foundation/research/time-types.md`](../../4-phase-2-core-foundation/research/time-types.md) §3 F5, F6, §6 |
| Test fixtures that no publication carries, and how a suite in them runs under a module's test-set tasks | [`../../4-phase-2-core-foundation/research/contract-suite-packaging.md`](../../4-phase-2-core-foundation/research/contract-suite-packaging.md) §3 F1 to F9 |
| `suspendCatching` and the `Result` helpers; named logging events through core's emitter | [`../../4-phase-2-core-foundation/research/suspend-catching-and-result-helpers.md`](../../4-phase-2-core-foundation/research/suspend-catching-and-result-helpers.md), [`../../4-phase-2-core-foundation/research/logging-events.md`](../../4-phase-2-core-foundation/research/logging-events.md) |
| Which language features are stable at Kotlin 2.5, and what a public signature that uses one asks of a consumer | [`../../3-phase-1-build-skeleton/research/kotlin-2-5-consumers.md`](../../3-phase-1-build-skeleton/research/kotlin-2-5-consumers.md) §3 F1, F9 |

**Where an earlier finding is asked again.** Eight earlier findings rest on premises that have changed or stop short of
what the design now needs, and the questions below take them up:

- **A class per command was set aside** because the old command objects kept the server, member, channel and arguments
  of the running invocation in their own fields
  ([`idiomatic-kotlin-api-shape.md`](../../research/idiomatic-kotlin-api-shape.md) §3 F1; the parent design,
  [§13](../../architecture.md#13-alternatives-considered)). Commands are now defined by classes as well as by the
  builder, with everything of one invocation in the context. How two ways of defining stay one model is question 1,
  and how such a class hierarchy is made safe in Kotlin is question 2.
- **`plus` that changes its receiver was to be dropped** (the same file, §3 F10). The class style adds a ready-made
  subcommand from a subclass's `init`, and the spelling under consideration is `this + clear`. Question 2 weighs it
  against the alternatives.
- **"No surveyed framework defers on a timer"**
  ([`command-framework-prior-art.md`](../../research/command-framework-prior-art.md) §2, §8). That survey covered six
  frameworks and names others it left out. Question 5 reads those.
- **Suggestions while a person types** were named in one validation rule and designed nowhere. They are built with the
  command model (question 3).
- **The checks before a handler** were surveyed as lists (the same file, §3 F7). Who may run a command is now decided
  in one replaceable place, with two levels and room for a later permission system (question 4).
- **Component routing** was surveyed for how a click finds its handler after a restart (the same file, §3 F10). Who
  may use a component, the grammar of the id and which kinds JDA 6.7.0 has are open (question 6).
- **Reserving a channel for one command** was a later feature with no design
  ([`codebase-inventory-and-fate.md`](../../research/codebase-inventory-and-fate.md) §3.3, §5.1). It is wanted in the
  command model if a sound design exists on today's platform (question 7).
- **The inventory of the old command kinds** gives each a fate. What each gave the classes that extended it, member by
  member, is what the class style has to carry or replace (question 9).

**What is read directly, not researched.** The organization's rules on stability tiers, open-ended library design, the
design manifesto and the test sets, and the documents of the earlier units, are read where the design applies them.

**The current state the questions start from.**

- **The module.** `bottools-core` holds the packages `annotation`, `config`, `failure`, `id`, `logging`, `result`,
  `setting`, `storage` and `text` under `com.spartanlabs.bottools`. It has no command code: the command model is the
  new package `command`. What it builds on is there:
  - `Setting<T>`, a key, a `TextCodec<T>` and an optional default, with `read`, `write`, `readFormatted` and
    `writeParsed` over `GuildSettingStore`, whose `clear` removes a value;
  - `PluginKvStore`, keyed by a plugin, an owner and a text, where the owner is the plugin itself, a server
    (`KvOwner.Guild`), a person in every server (`KvOwner.User`) or a person in one server (`KvOwner.Member`);
  - `InMemoryStorage` for tests;
  - the snowflake ids as value classes, `BotToolsException` with stackless kinds, `suspendCatching`, the emitter of
    named events with `CoreEvents`, and the marker `ExperimentalForInheritanceBotToolsApi`;
  - `BotConfig`, with the switch for the bare prefix in servers (`typed.guild-prefix`, off by default) and where
    commands are registered.
- **The libraries.** JDA 6.7.0, kotlinx-coroutines 1.11.0 and the organization's `markers-core` 1.0.0 are `api`
  dependencies of `bottools-core`; jda-ktx 0.15.0, kotlin-logging 8.0.7 and slf4j-api 2.0.19 are `implementation`.
  The bot runtime moves JDA to 6.8.0 or later when it is built. In JDA 6.7.0 the default member permissions, the
  contexts and the installation types are set on `CommandData`, the top-level command; `SubcommandData` and
  `SubcommandGroupData` have none of them.
- **The build** stands on the organization's JVM build framework 1.0.1, which brings Kotlin 2.5.0 at language and API
  version 2.5, Dokka 2.3.1, detekt 2.0.0-alpha.7, the JUnit BOM 5.14.5, Logback 1.6.8 for tests and the
  binary-compatibility validator 0.18.2
  ([its as-built record](../../../89-library-on-the-framework/final-implementation.md)). Every module compiles with
  `explicitApi()`, a public declaration without KDoc fails the build, and consumers compile with Kotlin 2.4.0 or newer.
  `bottools-core` applies `java-test-fixtures`, and no publication carries the fixtures. `kotlinx-coroutines-test`
  1.11.0 is declared for tests. MockK is declared nowhere yet, and the framework's catalog names no mocking library:
  the command model's tests are the first to mock a collaborator, and they declare MockK in this repository's own
  catalog, at 1.14.13 or newer.
- **Constraints in force.** No Kotlin context parameters in a public signature; no `kotlin-reflect` on the library's
  classpath and no annotation that binds by name; no public `reified` or `inline` function that reaches a non-public
  declaration; expected failures and lookups that can miss return `kotlin.Result`; a suspend call is wrapped with
  `suspendCatching`; points in time are `kotlin.time` types; library code logs named events through the emitter; every
  seam is placed in a stability tier on purpose.
- **The old command kinds** are the eleven files of
  [`legacy/src/main/kotlin/bottools/commands/`](../../../../../legacy/src/main/kotlin/bottools/commands/): `Command`,
  `SubCommand`, `OrganizationCommand` with `orgData`, `MethodCommand`, `PropertyCommand` with
  `TargetablePropertyCommand`, `GameStatsCommand`, `OnlineCommand`, `HelpCommand`, `MessageInteractionCommand`,
  `ChannelReservingCommand` and `Option`. The folder is not built.

**What the command model is, as far as it is settled.** The questions take these as given.

- **Its place.** It never connects: it holds no `JDA`, registers nothing and stores nothing. The bot runtime owns the
  gateway, the router, the registrar, the messenger that sends direct messages and late replies, and the built-in
  `help` and `privacy` commands. The command model reads settings and plugin values through ports the runtime hands
  to the context.
- **One definition, one handler.** One definition and one handler serve the slash form, the typed form and, where
  declared, a context-menu entry; commands that exist in the context menu alone are possible too. Slash comes first.
  Every command answers in both forms, and none is switched off for one.
- **The typed form** works by mention everywhere, by the bare prefix in direct messages, and by the bare prefix in
  servers when the switch is on; the prefix is `!`, overridable per server. A message that holds the mention alone
  gets the help its author may see. Edited messages, and messages from bots and webhooks, start nothing. The old
  spellings, such as `getcity`, are not generated: a plugin or an application adds the aliases it wants.
- **Two ways to define.** A command is defined by subclassing the library's open command classes or through a builder,
  and both produce the same immutable, validated tree at start-up, with the node kinds `Group`, `Leaf`, `UserMenu` and
  `MessageMenu` and a depth of command, group and subcommand. A group has no handler, and its bare typed name shows
  its help.
  - In the class style, the base class has ready-made `get`, `set`, `clear`, `enable` and `disable` subcommands that a
    subclass adds in its `init`; a property command has `get` and `set` from the start; a small command passes one
    function.
  - A command object holds its definition only. Everything of one invocation is in a context made for that
    invocation, so one definition serves invocations that run at the same time.
  - A second declaration of a top-level name is an error, and no form extends a command declared elsewhere.
  - The old base class read open members in its `init` before a subclass was constructed, and a subcommand entered
    itself in its parent from its own constructor. Neither returns.
- **Options** are typed keys from named factories, with explicit names. A required option is bound before the handler
  runs.
- **Commands for a setting.** A setting is a group named after it: `reactionroles defaultrole get` and
  `reactionroles defaultrole set <role>`. `clear`, which returns it to its default or to "not configured", is there
  where the definition adds it. A `set` takes Discord's own picker for a role, a channel, a person, yes or no, a fixed
  list or a whole number, and text otherwise.
- **Who may run a command.** There are two levels: Administrator, which is Discord's Administrator permission and
  nothing less, and Manager, which is Manage Server. The commands of a server's setting are for administrators, to
  read and to change. A definition may restrict them further, and may say that a server's administrators may not
  loosen them; it may never open them. Loosening a command for one server belongs to a later permission system, which
  maps a Discord permission and a role to a command. Until it exists nothing is loosened, and the decision is made in
  one replaceable place. The bot makes it itself in every form, since a server can change a slash command's
  permissions in Discord's own settings and a typed message passes them by. Discord's own default permission is set
  on a top-level command only when every command under it needs it.
- **The other checks.** A cooldown is kept in memory and counts per person unless the definition says otherwise, and
  showing help uses none up. The bot's owner is the owner Discord names, a person or a team. A plugin is on in every
  server until it is switched off there.
- **A person's own setting.** By default anyone sees anyone's value and changes only their own. A definition may hide
  other people's values. An administrator sees and changes anyone's value that belongs to their own server
  (`KvOwner.Member`); a value that holds in every server (`KvOwner.User`) is changed by its owner alone. Each
  definition says which of the two it is.
- **Suggestions while typing** are part of the command model, for the slash form alone.
- **Acknowledgement.** A leaf is `Automatic` (the default: the dispatcher defers with the declared visibility when the
  handler has not answered by a deadline of about 2 seconds), `Manual` or `Immediate`. The deadline counts from the
  moment the command arrives, and the context exists before the checks run.
- **Replies** are public unless the definition says private, and ping nobody unless the handler asks. A private reply
  to a typed command goes by direct message with a short public note; with direct messages closed, the public reply
  holds nothing personal and names the slash command. A private reply that comes after the interaction's 15 minutes
  goes by direct message too, never to the channel.
- **Failures are data,** shown through one replaceable `CommandMessages`; a refusal is a `Denial`, which a plugin can
  extend. In the slash form a refusal or an error is private wherever Discord still allows it, and public once a
  public acknowledgement has fixed that. In the typed form it is a short reply in the same channel that does not
  repeat what was typed. Help is made from the tree and shows only what the invoker may use.
- **One language.** Command names and descriptions are in one language. Messages can be translated through
  `CommandMessages`, and names in several languages can be added later.
- **Component routes** cover buttons and every kind of select menu, are registered at start-up, and answer "expired"
  for an id they do not know. Forms are not built, and the design leaves room for them.
- **No game's commands.** The library declares none. An application declares its game's top-level command and puts
  the stats framework's ready-made subcommands (the account link, the profile, the last match, tracking, news) under
  it beside its own.
- **Its tests.** The parser, alias resolution, the validator and help are pure functions, and the deferral runs on a
  controllable clock (the component set). The registration is compared with JDA's JSON, and the alias tables, the path
  tables and the `custom_id` codec are tables (the deterministic set). Invocations of one definition that run at the
  same time do not interfere (the nonfunctional set). A fake context that records acknowledgements and replies stays
  in the unpublished test fixtures.

---

## The questions

### 1. How do command frameworks offer two ways to define a command over one model, and how is a ready-made part reused?

A command is defined by subclassing an open class or through a builder, and both end in the same frozen tree. The
library also ships parts that are mounted under a command someone else declares: the generic `get`, `set`, `clear`,
`enable` and `disable`; the group generated for a setting; and, in `bottools-stats`, the game subcommands an
application puts under its own top-level command. Six frameworks' definition styles are on record (the table above);
none of the six was read for how two styles are kept one model, or for how a part is reused.

- **Options worth comparing.**
  - One style written in terms of the other (a class that makes builder calls; a builder that makes class instances),
    or both writing to a third, internal description.
  - What the frozen tree keeps of a class-defined command: the instance, as its handler; or nothing but data and a
    function.
  - When a definition is frozen and checked: when the object is constructed, when it is added to a tree or a plugin,
    or once at start-up.
  - The form of a reusable part: a value mounted by reference; a function over the builder; a superclass or a mixin;
    a template made anew for each parent and told what it acts on.
  - How a mounted part learns what it acts on (the setting, the game's registration): a constructor argument, a
    lookup when it is mounted, or a value handed in when the tree is frozen.
  - Mixing the styles: a class-defined command inside a builder block, and a builder-made part added to a
    class-defined command.
- **Requirements an answer must meet.**
  - Both styles yield the same immutable, validated tree, and nothing after it tells them apart: the registration, the
    typed parser, help and the dispatcher read the tree alone.
  - A definition error from either style fails start-up with every violation listed.
  - A command object holds no data of an invocation.
  - No reflection over a consumer's code and no annotation that binds by name.
  - A ready-made part is usable from both styles and from another module.
  - A second declaration of a top-level name is an error.
  - Both styles are public surface that stays compatible after `1.0.0`, so what two styles cost to document, test and
    keep in step is part of the answer.
- **Evidence that would settle it.**
  - Frameworks that offer two or more ways to define over one model, read at a pinned version: picocli (annotated
    classes and the programmatic `CommandSpec`, with its mixins and reusable subcommands), Cloud (builders,
    annotations and a Kotlin DSL), discord.py's application commands (`Group` subclasses, decorators and command
    objects on one `CommandTree`), BotCommands 3 (annotations and its declarative DSL), Spring (annotated and
    functional registration over one registry), and any other in current use.
  - Builder-to-immutable-tree designs and how they mount a subtree built elsewhere: Brigadier, Clikt's `subcommands`
    and option groups.
  - Each project's tracker and changelog for where its styles drifted apart, and what its maintainers changed.
- **Findings file:** [`two-definition-styles.md`](two-definition-styles.md).

### 2. How is an open class hierarchy of command definitions made safe, idiomatic and able to evolve in Kotlin?

The class style is a public hierarchy that consumers extend: a base command, a property command, a command made from
one function, and the commands of the context menu. A subclass adds a ready-made subcommand in its `init`, for which
the spelling under consideration is `this + clear`. The class holds a definition and never an invocation. The
hierarchy is released at `1.0.0` and then evolves under the organization's stability tiers.

- **Options worth comparing.**
  - Where a subclass states its definition: arguments to the base constructor; overridable members that the library
    reads only when it freezes the tree; calls in `init`; a hook the library calls after construction; a lambda passed
    to the base constructor.
  - The spelling of adding a part: `plus` that changes its receiver (`this + clear`), `plusAssign` (`this += clear`),
    `unaryPlus` (`+clear`), or a named function.
  - Options as members of the class: a property initialised by a named factory that enters itself in the base; an
    explicit registration call; a delegate with an explicit name.
  - The handler: an overridable suspend function with the context as receiver or parameter; a function passed to the
    constructor.
  - Keeping an invocation's data off the shared object: a contract and a test; a handler object made anew for each
    invocation; a static check.
  - How subclassing is offered: plainly `open`, marked as a supported extension, or behind an opt-in for subclasses.
  - How the base class changes after release: a new final member, a new open member with a body, a new constructor
    parameter, a member whose name a subclass already uses.
- **Requirements an answer must meet.**
  - No open member is read, and `this` is handed to no other object, before the subclass's constructor has finished.
  - A subclass adds ready-made parts in its `init`.
  - Kotlin 2.5.0 at language and API version 2.5, `explicitApi()`, consumers on Kotlin 2.4.0 or newer, and the
    constraints in force above.
  - A name that Discord shows is an explicit text, never taken from a Kotlin identifier.
  - The answer says which additions to a released open class break a subclass at compile time, at link time or
    silently, since that decides what the base class may expose and at which tier.
- **Evidence that would settle it.**
  - Kotlin's documentation and specification on the order in which a derived class is initialised, and the compiler's
    and IDE's diagnostics for a leaked `this` and for a non-final member used in a constructor; what detekt
    2.0.0-alpha.7 offers for them.
  - Kotlin's guidelines for library authors on inheritance and backward compatibility, and its conventions on
    operator overloading.
  - The rules of binary compatibility for an open class on the JVM, and what the binary-compatibility validator 0.18.2
    records of one.
  - Kotlin libraries whose users subclass and declare members that enter themselves in the base: Exposed's `Table`,
    Clikt's `CliktCommand` (and what its version 5 changed in how a subclass states its name and help), Kotest's spec
    styles (the constructor lambda and the `init` block), kotlinx-cli's `Subcommand`, Kord Extensions' `Extension`
    with its set-up hook, Gradle's task classes; their trackers for initialisation-order faults and for breaks a base
    class caused.
- **Findings file:** [`open-command-classes-in-kotlin.md`](open-command-classes-in-kotlin.md).

### 3. How should a command offer suggestions while a person types?

An option can offer suggestions as a person types, the command model answers Discord's requests for them, and the fake
context covers it. The commands planned so far that need it take an id or a name a server holds: `feeds unsubscribe
<id>`, `admin get <setting>` and `admin set <setting> <value>`, `admin plugin enable <id>` and `disable <id>`. The typed
form has no suggestions.

- **Options worth comparing.**
  - Where the source of suggestions is declared: on the option's factory, on the leaf, or in a registry keyed by path
    and option.
  - What the source receives: the text typed so far, the other options' values as far as they are filled in, the
    invoker, the location, the plugin's ports.
  - Whether the decision on who may run the command, and the other checks, run before a source is asked.
  - The time limit: answering with what is ready at a cut-off, or with nothing; a cache, and what it is keyed by.
  - Matching: left to each source, or helpers over a list of candidates (by prefix, by part, by closeness).
  - A source that fails or is late: an empty list, and what is logged.
  - A value with a fixed list: choices fixed at registration, or suggestions.
- **Requirements an answer must meet.**
  - An option with fixed choices offers no suggestions, and the validator refuses a definition that asks for both.
  - A request is answered within Discord's limit, and a slow or failing source holds up no other invocation.
  - A source shows nobody what the command itself would refuse them: a person who may not run `feeds` is not shown the
    server's feeds.
  - The definition stays immutable and shared, and each request has a context of its own.
  - It can be tested without Discord: the fake drives a request and records the answer.
  - It is built on JDA 6.7.0, and what JDA 6.8.x changes in it is named.
- **Evidence that would settle it.**
  - Discord's documentation of the autocomplete interaction: which option types allow it, what a request carries
    (the focused option, the other values, whether they are validated), the response, its limits and its time limit,
    and what the client does with a late or failed answer.
  - JDA 6.7.0's sources: `CommandAutoCompleteInteractionEvent`, `AutoCompleteQuery`, `IAutoCompleteCallback` and
    `OptionData`'s switch for it.
  - How frameworks declare and run a source, at a pinned version: discord.py, Kord Extensions, BotCommands (with its
    cache), Sapphire, Discord.Net, interactions.py; whether each runs its checks before the source; what their
    trackers record about late answers and about suggestions shown to people who may not run the command.
- **Findings file:** [`suggestions-while-typing.md`](suggestions-while-typing.md).

### 4. How is it decided who may run a command, so that a later permission system can change the decision alone?

Two levels exist: Administrator, which is exactly Discord's Administrator permission, and Manager, which is Manage
Server. The commands of a server's setting are for administrators, a definition can restrict them further and can
forbid loosening, and none can open them. A later system lets a server's administrators loosen a command for their
server by mapping a Discord permission or a role to it. It is designed and built apart from the command model, which
leaves the one place it replaces. The same decision holds for the slash form, the typed form, a menu entry, a
component and a request for suggestions, and help shows a person only what they may use.

- **Options worth comparing.**
  - What a definition declares: one of a closed set of levels; a set of Discord permissions; an open type that holds
    either, the bot's owner, or a consumer's own rule.
  - Where the decision is made: one interface the dispatcher calls; one check among the others; a chain.
  - What the decision receives: the command's path, what it declares and whether it may be loosened, the server, the
    channel, the invoker, the invoker's permissions and roles, the form of the invocation.
  - Where the invoker's permissions come from in each form: what an interaction carries; what JDA computes for a
    member, for a server and for a channel; a typed message's author.
  - How a later system could loosen: a stored map of its own, from role and permission to command; or Discord's own
    permissions for a command in one server, read by the bot and followed.
  - Asking without side effects: help and suggestions ask the same decision, and neither uses up a cooldown.
- **Requirements an answer must meet.**
  - The two levels mean those two Discord permissions and nothing else.
  - The decision never relies on what Discord's client enforces.
  - A definition that forbids loosening stays restricted whatever a later system stores.
  - A later permission system replaces the decision without a change to any definition, in either style of defining.
  - A person's own setting follows the rule above, the limit on an administrator's reach included.
  - A refusal is data that `CommandMessages` shows.
  - The place of the decision is a public seam, and the answer says what tier the evidence supports for it.
- **Evidence that would settle it.**
  - Discord's documentation: what Administrator and Manage Server allow, how a member's permissions are computed, the
    server's owner, what the permissions in an interaction's payload cover; the permissions of an application command
    in one server (who can change them and how, what a bot can read and with which credential, the event that reports
    a change, how they combine with `default_member_permissions` and with Administrator).
  - JDA 6.7.0's sources: `DefaultMemberPermissions`, `IntegrationPrivilege`, `PrivilegeConfig`, the events that report
    a change of privileges, `Member.hasPermission` and the member an interaction or a message carries.
  - Systems that map a role or a permission to a command, and the seam each needs in its command framework:
    Red-DiscordBot's privilege levels and its permissions cog, YAGPDB's command overrides, and what discord.py,
    Sapphire, Kord Extensions, BotCommands and Discord.Net offer between a declared permission and a custom check.
  - What their maintainers and Discord's own guidance say about relying on Discord's client-side permissions.
- **Findings file:** [`command-access.md`](command-access.md).

### 5. How does a dispatcher acknowledge on a deadline without a race, and what does each reply become afterwards?

In the `Automatic` mode the dispatcher defers with the declared visibility when the handler has not answered by a
deadline of about 2 seconds, counted from the moment the command arrives. The handler and the timer must never both
acknowledge, and no reply may be lost. The context turns `reply`, `defer`, `edit` and `followUp` into the right call
for the state the invocation is in: unacknowledged, deferred, answered, or past the token's 15 minutes. The six
frameworks surveyed earlier leave deferral to the handler or acknowledge at once; others were not read.

- **Options worth comparing.**
  - What the deadline is measured from: the interaction's own creation time, the moment the event reached the
    process, or the moment the dispatcher took it.
  - The timer: a coroutine that races the handler, a `select`, or a scheduled task; and what makes it controllable in
    a test.
  - How the race is settled: one atomic state with a compare-and-set, or a lock; what a handler's first reply becomes
    when the timer was first, and what the timer does when the handler was first.
  - A first reply that asks for a visibility other than the declared one.
  - After the token's 15 minutes: a public reply as a message in the channel; a private one by direct message.
  - Discord's refusals: an unknown interaction, an interaction already acknowledged.
  - The typed form: what `defer` shows, and for how long.
- **Requirements an answer must meet.**
  - In the `Automatic` and `Immediate` modes an interaction is acknowledged within Discord's 3 seconds whatever the
    handler does, with the declared visibility.
  - The deadline is a parameter, with a default for the bot and a value per leaf.
  - The timer is proven on virtual time in the component set, with `kotlinx-coroutines-test` 1.11.0 and no real wait.
  - The context is made for each event before the checks run, and is free of JDA except for its one accessor of the
    native event.
  - No blocking call runs on a gateway or handler thread.
  - A private reply never reaches a channel.
- **Evidence that would settle it.**
  - Frameworks outside the earlier survey that offer an automatic deferral, read at a pinned version: interactions.py,
    hikari-tanjun, hikari-lightbulb, Discord.Net, DSharpPlus, JDA-Commands and any other in current use. Whether each
    defers at once or after a delay, how it measures the delay, how it settles the race, its default margin, and what
    its tracker records.
  - Discord's documentation of the response types, the 3 seconds and the 15 minutes, and its error codes for an
    unknown and for an already acknowledged interaction.
  - JDA 6.7.0's sources: `IReplyCallback`, `IDeferrableCallback`, `InteractionHook` with its expiry and its
    visibility, what JDA itself tracks of an acknowledgement, and what it throws or returns in each state.
- **Findings file:** [`acknowledgement-on-a-deadline.md`](acknowledgement-on-a-deadline.md).

### 6. What makes a component's id safe to route by, and who may use a component?

A route is registered at start-up, and a component's `custom_id` is the route and an escaped key within Discord's 100
characters. State that does not fit is stored under a short id through the plugin's key-value port, and an id that no
route knows is answered with "expired". The routes cover buttons and every kind of select menu. Their likely first uses
are the weather plugin's step that asks a person to pick one of several places, for which no means is fixed yet, and a
poker plugin after `1.0.0`. How six frameworks find a handler after a restart is on record (the table above).

- **Options worth comparing.**
  - The id's grammar: a separator with escaping, a length prefix, or a route of fixed width; a mark for the version of
    the grammar; which characters it uses, and how Discord counts the 100.
  - Where state lives: in the id; in storage under a short id, with an end of life; in memory for a wait that is
    declared short.
  - Who may use a component: whoever sees it; the invoker alone; whoever the decision of question 4 admits.
  - How a component interaction is acknowledged: a deferred update, a new reply, or the three modes a leaf has.
  - How a handler reads what was selected: texts, or typed entities.
  - Ids on messages that an earlier release posted.
  - What a form would need later, so that nothing rules it out.
- **Requirements an answer must meet.**
  - Buttons and every kind of select menu JDA 6.7.0 has.
  - A route outlives a restart, and nothing is kept in memory that a restart may not lose.
  - The codec is a pure function that refuses an id over the limit when it encodes, and its table of cases runs in the
    deterministic set.
  - A component's context is made for each event and shares the reply surface.
  - Nothing a person should not see is readable from an id.
- **Evidence that would settle it.**
  - Discord's documentation of components: the rules for `custom_id` (length, uniqueness within a message, who
    receives it), the kinds of select menu and their limits, the responses to a component interaction, and what the
    newer component layout changes for ids.
  - JDA 6.7.0's sources: the component and select-menu types, their limits, the events and the callbacks for editing
    the message.
  - What the earlier survey did not read: how BotCommands limits who may use a component and ends its life,
    Discord.Net's id patterns, discord.py's id templates, and published accounts of ids that were forged, collided or
    outgrew the limit.
- **Findings file:** [`component-routes.md`](component-routes.md).

### 7. Can a command reserve a channel on today's Discord, and what does a reservation change?

The old library let a command reserve a text channel. After `reserve`, its subcommands were typed there directly
(`play` in place of `music play`), every other command was ignored in that channel, and `unreserve` ended it. A
reservation was kept in memory, one per command and server, and a message counted only when it began with the command
prefix. No command of the old codebases used it. Today a message in a server reaches a bot with its content only when
it mentions the bot, a reply that pings the bot included, unless the bot holds the privileged `MESSAGE_CONTENT` intent,
and a slash command is registered for an application or a server, never for a channel.

- **Options worth comparing.**
  - What a reservation changes: how typed text resolves in that channel, with the command's path implied; that other
    commands are refused there as well; that a message with no prefix counts.
  - The slash form: unchanged; or Discord's own permissions for a command in a channel, which a server's
    administrators set; or a thread in place of a channel.
  - Where a reservation is stored, how many a command and a channel may have, and who may make one.
  - How a command declares it: a ready-made pair of subcommands that the command adds, or a property of its
    definition.
  - A reserved channel that is deleted or that the bot can no longer see.
- **Requirements an answer must meet.**
  - It asks no bot to hold a privileged intent. A part of it that needs `MESSAGE_CONTENT` is an optional feature,
    switched off with a named log event where the bot does not hold the intent, as the bot runtime treats every such
    feature; what is left in mention mode is either worth having or is not offered.
  - A reservation outlives a restart, is kept through the storage ports and goes when the server's data is erased.
  - The typed parser stays a pure function, with the reservation as one of its inputs.
  - It works for a command defined either way.
  - Reserving follows the same decision on who may run a command as any other command that changes a server.
- **Evidence that would settle it.**
  - Discord's documentation of the message-content intent and its exceptions, of command permissions for a channel,
    and its review guide's examples of approved and refused uses of message content.
  - Bots and frameworks that bind a command, or a whole feature, to one channel: how each does it without message
    content, if it does, and what its users are told.
- **Findings file:** [`channel-reservation.md`](channel-reservation.md).

### 8. How are the context, the dispatcher and the JDA-facing parts tested without Discord?

The command model is proven without a gateway. The tests above name what must pass and in which set. The context's
implementations for interactions and messages wrap JDA's events and start JDA's requests, and those are the parts a
pure function or a hand-written fake does not reach. MockK joins the build with the first test that mocks a
collaborator.

- **Options worth comparing.**
  - Code that meets JDA: MockK mocks of JDA's events and request objects; a thin internal port between the context and
    JDA, with a fake written by hand; the way JDA's own tests capture a request.
  - The registration compared with JDA's JSON: the text of `CommandData.toData()`, or its structure; where the
    expected files live and how they are renewed.
  - The fake context: what it records, what it leaves out, and how it stays true to the real contexts.
  - Proving that invocations of one definition do not interfere: many invocations on real threads, each with a mark
    of its own; a model checker for the acknowledgement state; a stress loop on coroutines.
  - MockK on this build: its newest release, value-class parameters, final classes, suspend functions that return
    `Result`.
- **Requirements an answer must meet.**
  - JUnit 5 from the build framework's BOM, `kotlin-test`, `kotlinx-coroutines-test` 1.11.0, and MockK at 1.14.13 or
    newer, on Kotlin 2.5.0 and Java 21.
  - Each test sits in the package of its set, and no test reaches Discord.
  - The fake context sits in the unpublished test fixtures, and implementing `CommandContext` needs the opt-in.
  - A port whose methods are `suspend … : Result<T>` is faked by hand, or mocked only in the shape MockK handles.
  - A comparison with JDA's JSON does not fail on a change that Discord would not see.
- **Evidence that would settle it.**
  - MockK's releases and tracker since 1.14.13, for Kotlin 2.5 and for the cases above.
  - JDA 6.7.0: how `CommandData.toData()` orders and writes its fields, and how JDA's own test suite at that tag
    builds events and compares requests.
  - How frameworks on JDA test a handler or a reply sequence, if any does, at a pinned version.
  - Lincheck's current release and what it supports on Kotlin 2.5, against a plain stress test.
- **Findings file:** [`testing-without-discord.md`](testing-without-discord.md).

### 9. What did each of the old command kinds give the classes that extended it, and what in this repository does the new design touch?

The class style has to carry, or replace on purpose, what the old command classes gave their subclasses. Every one of
the eleven files gets a home: in the command model, or in the unit that owns what it needs. The design also changes
what earlier documents state: that no command is a class, that a setting's commands are named `get<name>` and
`set<name>`, that the stats framework installs a game's whole group itself, and that reserving a channel is a later
feature.

- **What an answer contains.**
  - For each old command kind: every public and protected member a subclass or a caller could use, the state it kept
    and whether that state belonged to one invocation, its faults, and every class in `legacy/` that extends or calls
    it, tests included.
  - For each of those members, what in `bottools-core` as built, or in a system the designs plan, now does the same
    job, and what has none.
  - Every command the designs plan (the built-in ones, the five plugins', the stats framework's, the application's),
    with its options, who may run it and what it asks of the command model.
  - Every place in the planning documents, the README, the contributing guide, the changelog and the systems registry
    that states something the new design changes, with its file and heading.
  - The public surface of `bottools-core` that the command model attaches to, signature by signature, and what the
    build holds today for MockK and for the test fixtures the fake context joins.
- **Requirements an answer must meet.**
  - It reads this repository alone, and names every place by path and symbol or heading.
  - A statement about the predecessor codebase that is not in this repository comes from the committed inventory, and
    is marked as such.
  - It records what is there and gives no verdict on the design.
- **Evidence that would settle it.** `legacy/`, `bottools-core/`, the build scripts and the version catalog,
  `docs/plans/`, `docs/dashboards/systems.json`, `README.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, and the history of
  the files under `legacy/src/main/kotlin/bottools/commands/`.
- **Findings file:** [`old-archetypes-and-blast-radius.md`](old-archetypes-and-blast-radius.md).
