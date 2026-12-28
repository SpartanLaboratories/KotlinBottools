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

## Verification results

Eight of the nine findings files end with the load-bearing claims their recommendations rest on. The inventory of the
old command kinds reads this repository alone and makes no claim about the outside world. 156 claims were checked
again on 2026-12-28 against their sources, at the version or date each names: the 138 the files list, and 18 that a
file states in its text and a recommendation rests on. Every source was reached. 155 hold and one is no longer
current. None is left unclear.

| Findings file | Listed | From its text | Hold | No longer current |
|---|---|---|---|---|
| [`two-definition-styles.md`](two-definition-styles.md) | 13 | 0 | 13 | 0 |
| [`open-command-classes-in-kotlin.md`](open-command-classes-in-kotlin.md) | 16 | 3 | 19 | 0 |
| [`suggestions-while-typing.md`](suggestions-while-typing.md) | 19 | 1 | 20 | 0 |
| [`command-access.md`](command-access.md) | 19 | 1 | 20 | 0 |
| [`acknowledgement-on-a-deadline.md`](acknowledgement-on-a-deadline.md) | 18 | 7 | 25 | 0 |
| [`component-routes.md`](component-routes.md) | 20 | 3 | 22 | 1 |
| [`channel-reservation.md`](channel-reservation.md) | 17 | 0 | 17 | 0 |
| [`testing-without-discord.md`](testing-without-discord.md) | 16 | 3 | 19 | 0 |

**The claim that is no longer current.** `component-routes.md` §3.1 F2 names the kinds of component a message can
hold that carry a `custom_id`: the button and the five select menus. That is true of the commit it cites, `fd75e22`.
At `391bea7`, the head of Discord's documentation on 2026-12-23, the
[component reference](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/components/reference.mdx)
adds two, announced on 2026-12-17: the Overflow Menu (type 25), a button that opens a menu, and its Menu Action Item
(type 26). "Non-link items **must** have a `custom_id`", and a click on one "sends an interaction to your app". A
message that holds one needs the `IS_COMPONENTS_V2` flag. The limits the finding gives still hold: a string select
has at most 25 options, and an option's `value` at most 100 characters.

- JDA knows neither kind: `Component.Type` ends at `CHECKBOX(23)` in 6.7.0 and in
  [6.8.0](https://github.com/discord-jda/JDA/blob/v6.8.0/src/main/java/net/dv8tion/jda/api/components/Component.java).
  A route for a menu action item cannot be built or received through JDA today.
- The kinds a route covers are therefore the six JDA offers, and the set of kinds is one that grows: a seventh kind
  arrives with a JDA release, as one more route factory.

**The pages this document cites at `fd75e22`** were compared with `391bea7`. The page on application commands, which
the table of limits at the top of this document rests on, differs in two link anchors and one comma of an example.
The page on receiving and responding differs in link anchors and in one added row, the Color Picker among the
components a submitted form can carry. The gateway page is the same. The permissions page differs in a link anchor,
a sentence on voice channels, the layout of an example and the notice of channel obfuscation, which is now in force.
No limit or rule this document states has changed.

**Claims that hold in a narrower reading.** Nine claims hold in less than the finding takes from them:

- `two-definition-styles.md` claim 13. Compose's `MeasurePolicy` is a `fun interface` with one abstract function beside
  functions with default bodies. The shape it shows, one abstract function over a scope as receiver, is the one a
  ready-made part takes.
- `suggestions-while-typing.md` claim 11. A request every 500 ms is one person's report of 2022-03-31
  ([#4731](https://github.com/discord/discord-api-docs/issues/4731)), which they reproduced only when the answer took
  about 200 ms. The issue was closed with no statement from Discord. The design takes no figure from it: the number of
  requests one command line causes has no bound.
- `suggestions-while-typing.md` claim 12. All four quotes are in JDA 6.7.0. One of them is in
  [`AutoCompleteCallbackAction`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/requests/restaction/interactions/AutoCompleteCallbackAction.java),
  a file the finding does not link.
- `suggestions-while-typing.md` claim 18. "Loading options failed" is on record for a fault of 2022
  ([#5413](https://github.com/discord/discord-api-docs/issues/5413)), reported fixed that October. It says nothing of
  what the client shows today for a late answer.
- `acknowledgement-on-a-deadline.md` claim 7. JDA sets its acknowledgement flag before the request is built in 6.7.0
  only. 6.8.0 sets it once the request is built and queued (the file's claim 8). In both, a failed or cancelled
  request leaves the flag set, so the flag is no state to build on.
- `component-routes.md` claim 4. The comment that Discord counts length in code points dates from 2020 and is about
  the limits of messages and embeds. It does not name `custom_id`. That an id's 100 characters are code points rests
  on it by analogy and on JDA's own check.
- `component-routes.md` claim 6. Discord fails on an unpaired surrogate in an id. A character sent as a valid pair is
  accepted, so the codec refuses unpaired surrogates and nothing else of that range.
- `component-routes.md` claim 7. The sentence says that a message's `components` are message content and need the
  intent. It does not speak of another application. An application that holds the Message Content intent receives
  them, which is why an id is treated as readable by anyone. The
  [same section](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/events/gateway.mdx)
  exempts "Content in messages that an app sends", so the check of a click against the bot's own message needs no
  intent.
- `acknowledgement-on-a-deadline.md` §5, MeoCord's changelog. The entry records its cause as a flag that MeoCord's
  `respond()` did not read as private. The rule it illustrates rests on Discord's own documentation, not on MeoCord: a
  follow-up sent directly after a deferred response is treated as an edit of that response (`component-routes.md`
  claim 17).

**Sources that moved.** The discord.js guide's repository, which `suggestions-while-typing.md` claim 8 cites, was
archived on 2025-10-05. The sentences stand in
[the guide's new home](https://github.com/discordjs/discord.js/blob/main/apps/guide/content/docs/legacy/slash-commands/autocomplete.mdx).

**How the sources were read.** A file at a tag or a commit was read as text and searched for the quoted words. A page
of an issue, a pull request or a release was read as a rendering of the page, so a quote from such a page is less
certain than a quote from a file. The claims above about issues #4731, #5413, #1315 and #6561 are of that kind.

**What this repository holds** was read from the code at `265db47` wherever a recommendation leans on it, and agrees
with the findings: the members and the faults of the old command classes; the signatures of `GuildSettingStore` and
`PluginKvStore` and their opt-in for implementers; `@SupportedExtension` on `TextCodec` and `TextParser`, with the
codec classes `internal`; `StoredText.requireKey`, which counts code points and refuses U+0000 and unpaired
surrogates; the grammar of `NameSyntax`, which admits neither `:` nor `\`; and `ConfigFailure`, which carries a list
of problems. The module `legacy/` is not part of the build, so nothing there is compiled by today's toolchain.

**Not reproduced.** Nothing in the nine files was compiled or run. That covers the Kotlin sketches (a part as a
`fun interface` under a DSL marker, `this += part` inside a class, what an added member does to a consumer's
subclass), MockK against JDA's classes on Java 21 and Kotlin 2.5.0, and the comparison of the registration after a
round trip through JDA. Nothing was sent to Discord either. Three rules rest on reading Discord's documentation and
need one call against Discord before the design relies on them:

- a follow-up sent after a public deferred response has been completed may be private
  (`acknowledgement-on-a-deadline.md` §8);
- a click on a component of an ephemeral message carries the whole message (`component-routes.md` §8);
- a bot token may read a server's command permissions (`command-access.md` §8). Only the later permission system
  needs this one.

## Summary

The findings answer the nine questions as far as sources can. Where two findings shape the same thing differently,
the resolution below is the one the design takes. Some things stay a matter of choice between sound forms, and each
is named where it comes up: the shape of the open classes, the spelling for adding a ready-made part, what a
ready-made verb acts on outside a setting's group, how much of the old channel reservation is carried, and the tier
of three parts.

### One description, two ways to write it

- **One writer.** The builder's scope is the only way into one internal description of a command. The class style
  holds such a description and writes to it through the same functions, so a class is the builder with inheritance on
  top. Every project read that offers two styles translates the declarative one into the programmatic one, and the
  ones that mirror two public APIs by hand lose operations in one of them
  ([`two-definition-styles.md`](two-definition-styles.md) F1, F2).
- **One freeze.** At start-up the description becomes the immutable tree: data and a `suspend` function for each
  leaf. A command written as a class survives only as the receiver inside its handler function, so its constructor's
  collaborators keep working and no node exposes the instance. The tree has no field and no type that says which
  style wrote a node (F3, §6.2).
- **A ready-made part is a value.** `fun interface CommandPart { fun CommandScope.declare() }` holds a function over
  the builder's scope. It has no parent and no mutable state, is told what it acts on by the arguments of the factory
  that makes it, and declares fresh nodes each time it is mounted. One part can therefore sit under several parents,
  and a handler learns the path it was invoked by from its context (F4, §6.3).
- **One mount operation.** A command written as a class is itself a part. A class mounts a builder-made part, and a
  builder block mounts a class, by the same operation.
- **Checks in one pass.** A declaration only records, in both styles, and throws for no fault of the definition. After
  every plugin and the application have contributed, one build expands the parts, checks the whole description and
  returns either the tree or every violation at once, in the shape `ConfigFailure` has
  (F5, F6, §6.4).
  - Children are grouped by name before any lookup table is made. A second declaration of a top-level name, across
    plugins or by two parts under one parent, is a violation and never a merge or an overwrite.
  - A part that includes itself stops at the depth limit as a violation.
  - JDA's command data is built from the validated tree only: JDA throws at the first fault it meets, and the
    library reports all of them.
  - A write to a class's description after the freeze throws.
- **Keeping the styles in step.** The class base has no capability the scope lacks. The library's own ready-made
  parts are written against the public scope alone, as another module's are, with one exception: the part that
  makes a group reservable marks its parent, which no part can do through the scope, so the build knows that one
  part by its type. One table of tests writes each feature both ways and compares the registration, the help page
  and each node's declared fields, and compares handlers by running them (§6.5).
- **Not used.** A builder that makes class instances would put every builder block under the class style's
  initialisation rules. A public third model that both styles translate into is a third surface to keep compatible.

### The open command classes

- **What caused the old faults.** The old base class does work in `init` through open members and hands `this` to its
  parent before the subclass exists. The wrong slash descriptions and the third level that throws while it is
  constructed both follow from that
  ([`old-archetypes-and-blast-radius.md`](old-archetypes-and-blast-radius.md) §3.1, §3.2, §5).
- **The shape that cannot repeat them.** The name and the description are arguments of the base constructor.
  Everything else is a call, in a property initialiser or an `init` block, to a `final` member of the base that writes
  only into the base's own state. The base reads nothing open while it is constructed. The one member a subclass
  overrides is an `abstract suspend` handler that takes the context as a parameter: a constructor cannot call a
  `suspend` function, so the compiler itself keeps the base from calling it early
  ([`open-command-classes-in-kotlin.md`](open-command-classes-in-kotlin.md) F2, F3, F5).
  - Kotlin 2.5.0 has no diagnostic for a leaked `this` or for an open member used in a constructor, and detekt
    2.0.0-alpha.7 has no rule for either. Only the IDE's inspection speaks of it. The shape is what protects a
    consumer's subclass (F2).
  - The handler takes the context as a parameter and not as a receiver. A member extension puts two implicit
    receivers in its body, and a DSL marker shared by the two would hide the class's own options there (F5).
- **Options** are plain `val`s set through one registering call over a top-level factory:
  `private val city = add(stringOption("city", "Which city"))`. A registration that is a separate call can be
  forgotten, and a delegate would make the property look as if it held the value of one invocation (F7). The
  registering call returns its argument, so it is not marked as a function whose result must be used: Kotlin 2.5.0
  checks such marks by default.
- **Nothing of one invocation on the object.** The language cannot forbid a `var` in a consumer's subclass, and no
  lint rule runs on a consumer's code (F8). What holds the rule is the design: the context carries everything of one
  invocation and is all a handler is given, a definition is sealed at the freeze, and a test runs overlapping
  invocations of one definition ([`testing-without-discord.md`](testing-without-discord.md) §6).
- **A released open class cannot gain members freely.** A member added later can stop a consumer's subclass
  compiling, stop it loading (`IncompatibleClassChangeError`), or, when the new member is `open`, be overridden by an
  unrelated function of the same signature without a word from the compiler (F6).
  - The set of public and protected members of each open class is closed at `1.0.0`.
  - Later growth goes onto a `final` settings object reached through one protected property, into top-level
    factories and into extensions. The base constructor keeps its two arguments, and no second abstract member is
    added.
  - The validator's `apiCheck` records such an addition like any other line, so a test or a review rule over the
    open classes' blocks of the `.api` file guards it.
- **How subclassing is offered.** The classes are plainly `abstract`. An opt-in for subclassing would sit on every
  command a consumer writes. The common root has an `internal` constructor, so the library can still add `internal`
  members to it (F9).
- **Two shapes of the bases are sound.**
  - One base that either handles or holds parts. The handler then cannot be abstract, since a group has none.
    Whether a subclass overrode it can be read only by reflection over the consumer's class, which the library does
    not use. So a class with a handler and parts, or with neither, is not found at start-up: the first leaves a
    handler that never runs, and the second shows at the first invocation. Finding both at start-up needs the
    handler given by a call in `init` in place of an override.
  - Two bases, one for a group and one for a leaf. A missing handler is then a compile error and a group cannot have
    one. The finding prefers this shape (§6, point 5).
  - Both write the same description. They differ in the names a consumer types and in when one mistake is reported.
- **Four spellings add a part, and all can be written.** `this + part` is the old library's, a `plus` that changes
  its receiver. `this += part` is the operator Kotlin defines for adding in place. `+part` is the form HTML builders
  use. `add(part)` is a named function that also takes several parts and registers options.
  - The finding prefers `add(...)`, and `this += part` where an operator is wanted (F4).
  - `plus` reads as making a new value, needs the written `this`, and has to return its receiver for a chain such as
    `this + a + b`, which then also allows `val x = this + a`.
  - None of the four was compiled on this toolchain.

### Ready-made parts and the old command kinds

Every old kind has a place. The members, the faults and the users of each are in
[`old-archetypes-and-blast-radius.md`](old-archetypes-and-blast-radius.md) §3.1 and §3.2.

| Old kind | What it gave | What carries it |
|---|---|---|
| `Command` | definition, one invocation and sending, in one shared object | the definition styles, the context of one invocation, and the reply operations |
| `SubCommand` | a child that adds itself to its parent and reads the parent's fields | group and leaf nodes of checked depth; a parent adds its children |
| `OrganizationCommand` with `orgData` | a second spelling of a sibling: `get city` for `getcity` | the alias table, typed unless an alias is marked for the slash form |
| `MethodCommand` | a child made from one function | a leaf with an inline handler; in the class style, a command that stores one function |
| `PropertyCommand` | `get<name>` and `set<name>` over a Kotlin property | a setting's group over `Setting<T>`: `<name> get`, `<name> set`, and `clear` where added; named by an argument, or after the variable that holds the setting |
| `TargetablePropertyCommand` | the same with an optional person | a person's own value over `PluginKvStore` |
| `GameStatsCommand` | link, profile, last match, tracking and news for one game | ready-made parts of the stats framework, and an open `GameStatsCommand` built from them, which the application's command extends |
| `OnlineCommand` | page fetching and text cutting for its subclasses | an open `OnlineCommand` of two steps, fetch and show, in `bottools-http`, which words a source's failures; the client comes through the subclass's constructor |
| `HelpCommand` | `help` and `help <name>` | the help renderer here, and the built-in `help` command of the bot runtime |
| `MessageInteractionCommand` | a command in a message's context menu | message-menu and user-menu nodes, with their target on the context |
| `ChannelReservingCommand` | a channel in which a short word means one command | channel reservation, below |
| `Option` | an option whose type is a text | the typed option factories |

- **The old ready-made members did nothing by themselves.** `get`, `set`, `enable` and `disable` on the old base were
  name groups for aliases, with no behaviour, and nothing called `enable` or `disable`. `clear` has no old form (§2).
- **A ready-made verb is a part made by a factory.** `get`, `set`, `clear`, `enable` and `disable` are written
  against the public scope alone, so a part of another module needs no hook they have.
  - In a setting's group, each acts on the group's setting.
  - In any other command a verb has nothing to act on until it is given a target: a `Setting<T>`, a
    `Setting<Boolean>` for `enable` and `disable`, or functions passed in. No source states which
    ([`two-definition-styles.md`](two-definition-styles.md) §8).
- **A setting's group cannot take everything from its `Setting<T>`.** A setting holds a key, a codec and an optional
  default. It has no display text and no access rule, its command's name is not derivable from its key, and it
  exposes nothing to choose Discord's option type from: the codec classes are internal, and the range of a number or
  the entries of an enumeration cannot be read
  ([`old-archetypes-and-blast-radius.md`](old-archetypes-and-blast-radius.md) §3.5). The group therefore takes its
  name, its description and its option as arguments, or the codec gains a way to say what it accepts.
- **A person's own value has no typed access.** The four typed functions work on `GuildSettingStore` alone, and a
  `KvKey` needs a `PluginId`, which a command an application declares outside any plugin does not have (§3.5).
- **Three jobs of the old base have no counterpart in anything built or designed** (§2): the list of the members a
  message mentions, the embed helpers with their default footer and timestamp, and the invoker's `Member` and `Guild`
  objects in a handler, where the context is free of JDA apart from its native accessor.
- **`OnlineCommand` was used to borrow behaviour.** The polling services extend it to reach HTTP and a server field,
  and are never registered as commands (§3.2, §5). Its content is page scraping, which the library does not carry.

### Who may run a command

- **What a definition declares.** An `Access`: a final class with a private constructor and the values `Everyone`,
  `Manager` (Discord's Manage Server) and `Administrator` (Discord's Administrator), with `locked()` for "a server's
  administrators may not loosen this". A node's effective access is its own combined with every ancestor's, so no
  part and no subcommand opens what encloses it, in either style
  ([`command-access.md`](command-access.md) §6).
  - It is a final class and not an `enum` or a sealed type: a `when` over either can be exhaustive with no `else`,
    so a later value would break a consumer's build.
  - The two levels are the whole vocabulary of a definition. Any other condition, another Discord permission
    included, is a check, which can only narrow.
- **One place decides.** One internal function serves the dispatcher, help, suggestions and components. In order:
  `Everyone` passes; outside a server a level is refused; a member with Administrator, the server's owner included,
  passes; a member with the level's permission passes; a locked command stops there; and for anyone left the
  replaceable part is asked. Then the checks run for everyone, administrators included.
- **The replaceable part only adds.** `fun interface AccessGrants` answers one `suspend` question with
  `Result<Boolean>`: has this server granted this command to this member? It is asked only about a member who does
  not meet the level of an unlocked command, and the default grants nothing. Whatever an implementation does, it
  cannot shut an administrator out, open a locked command or skip a check. A failure refuses and is logged.
- **What the question carries.** The command's canonical path, its effective access, the server, the channel, the
  member, the member's roles and server permissions, and the other person where the question is about someone
  else's value. It carries no JDA object and not the form of the invocation, so the answer is the same in every form.
- **The permissions are the member's in the server,** computed from the member each event carries. No privileged
  intent and no member cache is needed, and a channel's overwrites change neither Administrator nor Manage Server
  (§3.1, §3.3).
- **The decision comes first.** It runs before options are bound and before a source of suggestions is asked, so
  nobody learns a command's arguments or data from a command they may not use.
- **A person's own value** is a second question, asked once the target is known:

  | Acting on | Read | Change |
  |---|---|---|
  | Their own value | yes | yes |
  | Another member's value that belongs to this server (`KvOwner.Member`) | yes unless hidden, then as `Administrator` | as `Administrator` |
  | Another person's value that holds in every server (`KvOwner.User`) | yes unless hidden, then no | no |

- **Discord's side.** `default_member_permissions` exists on a top-level command alone. It is set to the weakest
  level under that command, and only when every leaf under it needs one. Nothing Discord's client enforces is read
  in the decision: a server's own command permissions do not reach the typed form.
- **What a later permission system can do through the part.** It keeps its own map for each server, from a role or a
  Discord permission to a command path, and answers from it.
  - The typed form follows the bot's answer alone.
  - A slash command that Discord's default hides stays hidden until the server also allows the role on that
    top-level command in Discord's own settings. A bot token cannot change a server's command permissions
    (§3.2 F5). It can read them, by Discord's specification and three libraries' practice (F6).
  - Whether that system also narrows, and whether administrators can hand others their reach over members' values,
    are its own questions. A second member with a default body would add narrowing without breaking an
    implementation.

### Suggestions while typing

- **Declared on the option.** A source is part of an option's definition, given to its factory:
  `suspend SuggestionContext.() -> Result<List<Suggestion<W>>>`. Only the text, whole-number and number factories
  take one, since only those three of Discord's types allow suggestions, so asking for one elsewhere does not
  compile. Both styles make options through the factories, and a ready-made part brings its sources with it. A
  registry by path and option name is not used: a rename breaks it
  ([`suggestions-while-typing.md`](suggestions-while-typing.md) §6).
- **What a source sees.** The typed text as it is, unvalidated; the other options that are filled and valid, where a
  person, role or channel arrives as a bare id; the invoker, the place and the read ports. It has no reply, no
  deferral and no bound options, so its context is a type of its own.
- **The dispatcher owns the answer.** It resolves the leaf, asks what would refuse this invocation here (the
  plugin's switch, the server requirement, the access decision), runs the source under one cut-off counted from
  arrival, trims to Discord's limits and replies once.
  - The cut-off is 2 seconds by default against Discord's 3, and the source is cancelled when it passes.
  - A refusal, a failure and a late source all answer with an empty list. A failure and a late source are logged as
    named events, without the typed text.
  - No deferral exists for a suggestion, and the cooldown is neither read nor used.
- **The library asks the access decision itself.** None of the six frameworks read runs a command's own checks on a
  suggestion request, so each leaves that leak to the author of every source (F5). A rule finer than the command,
  such as which rows belong to the invoker, stays with the source.
- **No cache in the library.** Discord's client caches answers by what was typed, and a shared cache whose key omits
  the server or the invoker leaks across them (§5).
- **Fixed lists use choices.** A list fixed at start-up with at most 25 entries is a choice list, which Discord
  enforces and the typed parser checks. A longer one, or one that depends on the server, is a source.
- **JDA 6.8.0 changes nothing here.** The classes of this path are the same in both releases (F7).

### Acknowledgement and replies

- **A deferral on a timer has precedent.** Five frameworks defer after a delay, between 1.5 and 2 seconds, three of
  them by default. None is on the JVM
  ([`acknowledgement-on-a-deadline.md`](acknowledgement-on-a-deadline.md) §4).
- **The timer.** A coroutine of its own waits for what is left of the deadline since a monotonic mark taken when the
  event reaches the process, on a dispatcher that handlers cannot fill. The deadline is 2 seconds by default, a
  per-leaf value up to 2.5 seconds is allowed, and `Manual` arms no timer while `Immediate` defers before the checks.
- **One lock around one state.** The timer and every reply operation take one `Mutex` around a sealed state (open,
  deferred, answered, dead), hold it until Discord has answered, and make the call where cancellation cannot cut
  it. The loser of the race then knows what the winner did.
  - JDA's own acknowledgement flag is not that state: a failed or cancelled request leaves it set in both releases.
  - The context builds the whole message before it calls JDA.
- **The race is invisible.** What a person ends up seeing, and who can see it, is the same whether the timer or the
  handler won (§6.3).
  - The first answer after a deferral edits the loading message.
  - A first answer whose visibility differs from the deferral's completes the loading message with a short note and
    goes out as a follow-up with the visibility asked for. A follow-up sent directly after a deferral is treated by
    Discord as an edit that keeps the deferral's visibility, so it is never the first thing sent.
  - An edit with nothing to edit behaves as a reply.
- **Past the 15 minutes** a public reply becomes a channel message and a private one a direct message. A private
  reply never falls back to a channel.
- **What Discord refuses** maps to a few kinds of failure, each with one behaviour: an unknown interaction on the
  first response is delivered as a late reply, an interaction already answered elsewhere sends nothing, and a
  transport failure on the first response is not sent again, since Discord may have received it (§6.4).
- **A handler that ends without replying** gets a short default answer in the automatic and immediate modes, and a
  named log event. In the manual mode it is only logged.
- **The typed form** has no acknowledgement and no deadline. A deferral there is a typing indicator, repeated every
  8 seconds until the first reply, and a private reply is a direct message with one short public note (§6.5).
- **The 3 seconds cannot be guaranteed against a late delivery.** No source says which instant Discord counts from.
  A deadline counted from arrival holds against anything a handler does, and leaves a second for delivery, queueing
  and the deferral's round trip.

### Component routes

- **An id is input its sender controls.** Discord documents no check that a click's `custom_id` belongs to the
  message. A click is routed only when the interaction's message was written by the bot itself and holds an enabled
  component with exactly that id and of that kind. The message in the payload is Discord's copy, so this ties the id
  to what the bot posted with no signature and no secret
  ([`component-routes.md`](component-routes.md) §3.2, §6.3).
- **The grammar.** `b1:<route>:<owner>:<server>[:<part>]*`: the mark of the library and of the grammar's version, a
  route name of at most 32 characters in the name grammar the module has, the owner and the server as base-36 ids or
  empty, and parts in which `\` and `:` are escaped. The whole is at most 100 code points, which is what JDA counts,
  and U+0000 and unpaired surrogates are refused. With every field at its longest, 36 characters remain for one part
  (§6.1). The codec is internal, so the grammar can change with no change of the public surface.
- **Ids are not signed.** A signature needs a secret that outlives restarts, costs a dozen characters and cannot
  cover the message's id, which does not exist when the id is written.
- **An id is readable by everyone who sees its message.** It holds a route name, two ids and what the message
  already shows. Anything else goes into storage under a short random id.
- **Who may use a component is declared on the route.** A route states an audience, the invoker alone or anyone,
  with no default, and the same access declaration a command has. Both are decided for the person who clicks, when
  they click. The three projects read let anyone click unless told otherwise, which suits a poll and is wrong for a
  confirmation (§4, §6.3). Every refusal is a new private reply and never an edit.
- **A route is a typed token** from one factory for each kind JDA offers: the button and the five select menus. The
  token both makes the id and receives the click, so no route name is typed twice. The kinds are not a sealed type a
  consumer matches on, because the set grows: forms later, and the menu action item that Discord's documentation
  added in December 2026, once JDA offers it.
- **"Expired" answers the library's own ids alone.** An id with the library's mark that no route knows, or that
  fails the check against the message, answers "expired". An id without the mark belongs to someone else: an
  application may handle some components through JDA's own listeners beside the router, and an answer from the
  router would take the acknowledgement from them. The router leaves such an id unanswered. BotCommands 3.5.0 draws
  the same line (§4).
- **State.** First in the id's parts or in a select's option values, which need no storage and survive a restart.
  Then in `PluginKvStore` under a random 22-character id, with a required expiry in the value and `remove` as the
  claim of a one-time action. Awaiting a click in memory is not offered: a restart loses it (§6.4).
- **Acknowledgement.** The three modes of a leaf apply to a route. A component's deferral is the silent deferred
  update, and a route that opens a form cannot defer first (§6.5).

### Channel reservation

- **What the old one did.** After `reserve`, the bot's main listener ignored the channel, and a listener of the
  command's own read each message there that began with the trigger: a first word that was not the command's name
  was read as its argument. It never read a message without a trigger. It kept its reservations in memory, checked
  no permission, and no command ever used it ([`channel-reservation.md`](channel-reservation.md) §3.1).
- **What Discord allows today.** A message with no mention and no prefix reaches a bot only with the Message Content
  intent, which is granted for the whole application. Nothing makes `/play` mean `/music play` in one channel. A bot
  can refuse only its own commands in a channel, and a server's per-channel command permissions cannot be written
  with a bot token (§3.2 to §3.4).
- **The form that is sound.** A reservation is a shorthand of the typed form: in a reserved channel, a first word
  that names no command and no alias is read under the reserved group, so `@Bot play` means `@Bot music play`. It
  needs no privileged intent (§6).
  - Canonical paths and aliases resolve first, so `help`, `privacy` and every other command keep working there. The
    slash form is unchanged.
  - One ready-made part, added to a top-level group in either style, adds `reserve [channel]` and
    `unreserve [channel]` and marks the group as one that can be reserved. Who may run them is what a change to a
    server's setting requires.
  - A group whose subcommand name is also a top-level name or the first word of an alias fails start-up.
  - The parser stays pure: it takes the channel's implied group, or none, as an input.
  - One stored entry for each channel, owned by the server and erased with it. A thread takes its parent's
    reservation unless it has its own. The row of a deleted channel is removed, and one that stays is inert.
- **What the sound form leaves out of the old one.** The old exclusion of every other typed command in the channel
  can be rebuilt, since it concerns the bot's own commands. The finding rejects it: it hides `help` and `privacy`
  there, and Discord's own command permissions already let a server restrict a channel.
- **Its worth beside an alias.** A one-word typed alias gives the same short form in every channel with no storage.
  What only a reservation gives is that a server chooses the meaning of a short word for each channel, and that every
  subcommand of the group gets it at once. No planned command asks for it, and none of seven projects read implies
  a command path from the channel (§4). The finding would leave it out on that ground and offer aliases.

### Testing without Discord

- **Three layers.** Pure functions need no test double: the parser, the alias and path tables, the id codec, the
  registration, the access decision and the binding of raw values to typed options. The context and the dispatcher
  stand on a thin `internal` reply port that a hand-written fake records. Two small JDA adapters, one for an
  interaction and one for a message, are tested with strict MockK mocks, and only they and the mapping from an event
  to an invocation ever see a mocked JDA type ([`testing-without-discord.md`](testing-without-discord.md) §6).
- **The fake context is the real context.** The fixtures build the library's own context over a recording port and
  `InMemoryStorage`, so the reply rules exist once and cannot drift. The fake records each acknowledgement, reply,
  edit, follow-up, direct message and set of suggestions in one ordered list, can be told to fail the next
  operation, and refuses a second acknowledgement as JDA does. It joins the test fixtures of `bottools-core`, which
  are in no publication.
- **The registration is compared after a round trip through JDA.** The expected JSON is parsed with
  `Commands.fromList`, both sides are rendered with `toData().toPrettyString()`, and the two are compared keyed by
  command type and name. The order of keys and of commands and JDA's defaults stop mattering; the order of options
  and of choices, which a person sees, still counts. The expected files state the contexts, the installation types
  and the default member permissions outright (F1, F2).
- **Non-interference is forced, not hoped for.** Several hundred invocations of one definition park in its handler
  until all have arrived, and each must then report its own values and exactly one acknowledgement. The same test,
  run on a command that keeps a value in a field, must report the mix-up on every run. It runs for a command of each
  style.
- **The deadline is proved on virtual time,** with ordered cases around it, and the two contenders for the
  acknowledgement are also released together many times. Lincheck is not added (F8).
- **MockK 1.14.13,** the newest release, is declared in this repository's own version catalog, as the build
  framework's catalog names no mocking library. It is a test dependency of `bottools-core` and not of the fixtures,
  with `-XX:+EnableDynamicAgentLoading` on that module's test tasks (F7).
  - Never mocked: values such as the ids, `Result` and settings; JDA's builders and data; a function whose return
    type is a type parameter that would carry a value class; a nullable `Result`; the context itself.
  - Three faults behind those rules are fixed upstream after 1.14.13 and are in no release (MockK #1073, #1696,
    #1698). The rules go when a release has the fixes.

### What the command model needs from the rest of the library

From [`old-archetypes-and-blast-radius.md`](old-archetypes-and-blast-radius.md) §3.5 and §3.6:

- **A port the context needs that nothing declares yet.** The channel messenger for late replies and direct messages
  is planned in the bot runtime, which is built after the command model. What the context sends outside an
  interaction goes through a port the runtime implements, and that port has to be declared where the context can
  reach it.
  - The entity resolver is no port of the runtime: the parent design places it in the command model, for the typed
    parser ([architecture §7.1](../../architecture.md#71-command-model)).
  - The registry of settings is the runtime's and is nothing the context reads: a setting's commands hold their
    `Setting<T>`. The inventory lists both among the ports the context needs, which they are not.
- **No setting for the typed prefix** is declared, and no key name for it is fixed. `BotConfig` has no key for the
  prefix itself or for the deferral deadline.
- **A `PluginId` for the application's own commands.** Stored state of a command, a person's own value or a
  reservation, is keyed by a plugin, and a command declared outside any plugin has none in any design.
- **Typed access to a person's own value** over `PluginKvStore`, beside the four functions that serve a server's
  setting.
- **MockK and the fake context** are new to the build: no file names MockK today, and the fixtures hold the storage
  contract suite alone.

### Tiers the evidence supports

The parent design places the builder, the option factories and the context to call in the stable core, as the
library's reason to exist, and a component route among the supported extensions
([architecture §12](../../architecture.md#12-extension-and-stability)).

- **`Access`** and the members that take it are stable core: every definition declares one, and the two levels are
  part of the contract. **`AccessGrants`** and its request are experimental: their one consumer is a permission
  system that is not designed yet ([`command-access.md`](command-access.md) §6).
- **The open command classes** are not a supported extension, since defining commands is what the library is for.
  The stable core's promise can be kept only with the member set closed. Whether the shape counts as proven at
  `1.0.0` is not a fact the sources hold: it turns on whether the library's own plugins, written in this style
  before the release, are the consumer that proves it. An experimental tier would put an opt-in on every command
  written as a class ([`open-command-classes-in-kotlin.md`](open-command-classes-in-kotlin.md) §8).
- **Suggestions** are part of the option factories, and their shape is set by Discord's protocol: a typed text in,
  at most 25 labelled values out. The finding places them in the stable core and notes that their consumers, the
  feeds and administration commands, are planned and not built
  ([`suggestions-while-typing.md`](suggestions-while-typing.md) §8).
- **Component routes.** The finding would release the route factories and their context as experimental until a
  shipped plugin is built on them, against the parent design's supported extension. The first likely use, the
  weather plugin's step for an ambiguous place, is fixed to no means yet, and poker comes after `1.0.0`
  ([`component-routes.md`](component-routes.md) §6.5).
- **Channel reservation** has no planned consumer at all.

### What this changes in the earlier designs

The places, with their lines, are in [`old-archetypes-and-blast-radius.md`](old-archetypes-and-blast-radius.md) §3.7.
The documents' practice is a dated note under each changed place, with the text left as written, and the issues are
brought up to date first.

- **Commands are also defined by classes.** The parent design rejects a class for each command (§13) and describes
  only the builder (§7.1, §10.1, §12, the roadmap's Phase 3 and issue #5).
- **A setting's commands are `<name> get` and `<name> set`,** with `clear` where added, where the parent design has
  `get<name>` and `set<name>` (§7.1, §10.1).
- **The library declares no game's command.** The parent design has the stats framework build and install a game's
  whole group (§7.5 and the places that repeat it, issue #10 and the systems registry among them). The framework
  publishes parts, and the application mounts them under its own command.
- **A second declaration of a top-level name is an error.** No document says otherwise, and two places assume
  something close to an extension (§7.1 "Interactions", §7.5 beside §5.1).
- **Channel reservation is designed now.** The parent design lists it as a later feature (§4, §10.1, §10.7, the
  roadmap's §7 and the parent's `consequences.md` §1).
- **Suggestions while typing** are designed nowhere, and are silent in the option factories, the context, the
  invocation kinds, the dispatcher and issue #5.
- **"Administrator" is Discord's Administrator permission,** and a Manage Server level stands beside it. No document
  defines the word or names a second level.
- **Access is two levels decided in one place.** The parent design has a list of preconditions, of which
  `UserPermissions` "also sets `default_member_permissions`" (§7.1).
- **The dispatcher's order.** The parent design resolves, binds and checks before the context and the timer exist
  (§7.1, §8.1, §8.2). The context exists before the checks, and the deadline counts from arrival.
- **A late private reply** goes by direct message. The parent design lets a late reply fall back to a channel
  message (§7.1 "Failure model").
- **The tier of a component route,** if the route ships as experimental (§12).

The plans also leave three commands undefined that the command model serves: no command reads or sets the weather
plugin's units, nothing says who may run the stats framework's `track` and `news`, and the administration plugin's
commands have no `clear` (§3.4). Each belongs to its own issue.

### Where the findings differ

- **The class base.** One finding sketches a single `Command` base with a mutating `plus`
  ([`two-definition-styles.md`](two-definition-styles.md) §6.1), the other two bases with `add(...)`
  ([`open-command-classes-in-kotlin.md`](open-command-classes-in-kotlin.md) §6). The first studies how two styles
  share one model and takes the class shape as given; the second studies the class shape itself. Its reasons, a
  compile error for a missing handler and a name that says what the call does, are the stronger evidence on that
  point. Both forms write the same description, so the choice between them changes no other part of the design.
  Both findings also say that with one base the mistake of a handler beside parts moves to start-up. It does not,
  where the handler is overridden: nothing but reflection over the consumer's class shows whether it was.
- **Channel reservation.** The finding gives a sound form and would still leave it out, on worth. Every old command
  kind is carried where a sound form exists, so its sound form is what carrying it means.
- **A component id that no route knows.** The finding's click path answers "expired" for a wrong mark, and its gaps
  leave open whether ids without the mark are answered at all. They are not: an answer would take the
  acknowledgement from the application's own listener for that component. "An id they do not know", in what is
  settled above, therefore reads as an id of the library's own.
- **Lincheck.** The testing finding would model-check the acknowledgement's state once it is more than one atomic
  value, and the acknowledgement finding keeps it behind a lock. A lock puts the two contenders in one order or the
  other by construction, so the ordered cases on virtual time cover both, and the repeated release of both probes
  the rest. Lincheck stays out, and whether it runs on Kotlin 2.5.0 is unknown.

### What stays uncertain

- **Nothing was compiled, and nothing was sent to Discord** ("Not reproduced", above). The three rules that need a
  call against Discord are named there.
- **Where Discord's 3 seconds start,** and so how late an event may arrive before a deadline counted from arrival
  fails. The margins (a 2-second default, a 2.5-second ceiling, 10 seconds before the 15 minutes, typing every 8
  seconds) are engineering choices, and no latency was measured.
- **What the client does with a late or empty list of suggestions,** and how often it asks.
- **How Discord counts an id's 100 characters.** JDA counts code points, and the library's own fields are ASCII.
- **A click on an ephemeral message.** If its payload holds only the message's id and flags, as JDA's source still
  allows for, the check against the message cannot run there.
- **Component kinds JDA does not know.** What reaches a listener when a person uses a menu action item is not
  established.
- **Channel obfuscation was not studied.** A channel the bot cannot view reaches it over the gateway with its name
  and most of its fields obfuscated, while an interaction's payload keeps the full channel
  ([channel resource](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/resources/channel.mdx)).
  Discord's documentation announced this for 2026-11-16 and now describes it as in force. A channel named in typed
  text by a mention or an id can still be found; one named by its name cannot.
- **The integration test through real JDA objects** may not be cheap: JDA's own suite builds other entities that
  way, not interactions. Without it, the port's two rules rest on reading JDA's source at each upgrade.
- **Which `kotlin-reflect` the tests resolve** beside MockK, which is built against Kotlin 2.2.21.
- **Whether the slash picker finds `/music play` from `play` alone.**
