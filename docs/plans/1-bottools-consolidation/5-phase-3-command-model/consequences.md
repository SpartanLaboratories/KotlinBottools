# Phase 3 — Command model: consequences

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#5](https://github.com/SpartanLaboratories/KotlinBottools/issues/5),
  *"Phase 3 — Command model: definitions, validation, typed invocation, dispatch and help"*, a sub-issue of
  [#1](https://github.com/SpartanLaboratories/KotlinBottools/issues/1).
- **What this document is:** what the phase does to its surroundings and what it leaves behind, at the level of its
  systems:
  - the published artifacts;
  - the blast radius in this repository, on GitHub and in the documents;
  - adoption;
  - the units, the later phases and the neighbouring issues;
  - the known gaps;
  - the follow-ups.

  It is written with the design and brought up to date as the units land. Each unit's own consequences hold the detail
  of its change.
- **Related:**
  - [`architecture.md`](architecture.md): the systems design and its units (§13);
  - [`research/README.md`](research/README.md): the evidence;
  - the parent design, [`../architecture.md`](../architecture.md#14-decomposition), unit `command-model` (§14, unit 3),
    with its dated notes of 2026-12-28; the roadmap, [`../roadmap.md`](../roadmap.md), with its note under Phase 3;
  - the parent [`../consequences.md`](../consequences.md);
  - [the roadmap of bottools and MagicBot](../../94-bottools-and-magicbot/architecture.md), which keeps the order of
    the phases.

---

## 1. Published artifacts

None. Nothing is published and no version moves: the modules stay at `1.0.0-SNAPSHOT`
([architecture §13.5](architecture.md#135-the-route)).

- **`bottools-core`'s public API grows with each unit,** and its ABI dump, `bottools-core/api/bottools-core.api`, with
  it. Declarations behind `@ExperimentalBotToolsApi` stay out of the dump: the component routes with their context and
  their stored state, `AccessGrants` and its request, `channelReservation()`, and the context's `native`
  ([architecture §10](architecture.md#10-extension-and-stability)).
- **What the artifact asks of a consumer.** No published classpath changes. MockK, and a `kotlin-reflect` that suits
  it, are on the tests' classpath alone ([architecture §5.3](architecture.md#53-third-party-libraries)). JDA stays an
  `api` dependency, and a consumer meets its types in five places: a reply's data, an attachment, the kinds of channel
  an option takes, a `Permission`, and the event behind `native`.
- **Names that are contract from the unit that fixes them:** the configuration keys `typed.prefix` and
  `commands.answer-deadline`; the setting `core.prefix`; a plugin's switch, `plugin.<id>.enabled`; the library's own
  `PluginId`, `core`; the mark `b1` of a component's id; and the key prefix of a component's stored state. Each is
  fixed by the plan of its unit, before any release
  ([architecture §14](architecture.md#14-risks-at-the-systems-level)).
- **The test fixtures stay unpublished.** The fake context joins core's `testFixtures`. The other modules of this
  build take it as a test dependency, and nothing outside the build can until Phase 18 (#17) publishes the fixtures
  ([architecture §7.17](architecture.md#717-the-fake-context-and-the-tests)).
- **Two bases change other artifacts, under their own issues:** `OnlineCommand<T>` joins `bottools-http` with the
  HTTP call surface (#8), and `GameStatsCommand` joins `bottools-stats` with the stats framework (#10)
  ([architecture §15](architecture.md#15-considerations), 7 and 11). `OnlineSupport` joins `bottools-http` with the
  first, as an Experimental interface, and stays out of that module's ABI dump.

---

## 2. Blast radius

### 2.1 This repository

Everything this phase builds is in `bottools-core`.

- **New:** fifteen packages under `com.spartanlabs.bottools.command`, the fake context in
  `com.spartanlabs.testing.support.bottools.command` of the test fixtures, and tests in
  `com.spartanlabs.testing.<set>.bottools.command.*` ([architecture §5.1](architecture.md#51-packages)).
- **Additions to what the phase before built:**
  - `annotation`: `BotToolsDsl`, the builder's marker;
  - `setting`: `PersonalSetting<T>` and typed access to `PluginKvStore`, beside the four functions that serve a
    server's setting;
  - `config`: two fields of `BotConfig`, each with its key, its rule and its row in `README.md`;
  - `logging`: the command model's names in `CoreEvents`, with their rows in `docs/logging-events.md`. The test that
    keeps that table equal to `CoreEvents` logs each new event with every field;
  - `config/NearestName.kt` moves, unchanged, to a package that the configuration reader and the command model both
    reach.
- **The build:**
  - MockK 1.14.13 in `gradle/libs.versions.toml`, as a test dependency of `bottools-core`, with
    `-XX:+EnableDynamicAgentLoading` on that module's test tasks;
  - detekt's `PropertyUsedBeforeDeclaration` for the library's own commands;
  - a test over the open classes' blocks of the ABI dump, since the validator records a member added to an open class
    like any other line.
- **`README.md` and `CHANGELOG.md`** change with every unit, for what it adds.
- **Untouched:** `legacy/`, which is unbuilt and leaves with its own entry of the roadmap, and the main code of the
  five other modules, none of which holds a call site today
  ([architecture §9.4](architecture.md#94-adoption-verdicts)).

### 2.2 GitHub

- **#5 becomes a tracking issue** with twenty-one sub-issues, each blocked by the units it depends on
  ([architecture §13.1](architecture.md#131-the-units)).
- **One new issue** is filed for the later permission system (§6).
- **#8 is carried out as two units,** `http-call-surface` and `online-command`. The second is blocked by the first and
  by this phase's `fake-context`.
- **The texts of #7, #8, #10 to #18 and of the entry `ready-for-1-0-0`** are brought up to date with what
  [architecture §9.5](architecture.md#95-what-changes-outside-this-work) says of each, before the documents that
  repeat them.
- **No other repository changes.** MagicBot's design is written on the command model as built.

### 2.3 Documents and boards

- **Forty-seven dated notes of 2026-12-28** stand in six earlier documents, each under the place it amends and
  linking to [architecture §11](architecture.md#11-amendments-to-the-earlier-documents). No text is rewritten in
  place.

  | Document | Notes |
  |---|---|
  | [`../architecture.md`](../architecture.md) | 25 |
  | [`../roadmap.md`](../roadmap.md) | 8 |
  | [`../consequences.md`](../consequences.md) | 2 |
  | [`../4-phase-2-core-foundation/architecture.md`](../4-phase-2-core-foundation/architecture.md) | 5 |
  | [`../4-phase-2-core-foundation/consequences.md`](../4-phase-2-core-foundation/consequences.md) | 3 |
  | [The roadmap of bottools and MagicBot](../../94-bottools-and-magicbot/architecture.md) | 4 |

- **The boards' data that repeats these points is regenerated, not annotated:** the entry of the stats framework in
  `docs/dashboards/systems.json`, `docs/dashboards/workspace.dsl` and `docs/dashboards/content.json`, and the parent
  work board's record of the rejected class for each command.
- **The research stays as written.** What the design showed to be wrong in it is corrected in
  [`research/README.md`](research/README.md), under "Where the findings differ".

---

## 3. Adoption

For every existing file that uses a mechanism the new systems replace or sit beside
([architecture §9.4](architecture.md#94-adoption-verdicts)):

| Existing code | Verdict | Taken up by |
|---|---|---|
| `config/NearestName.kt`, the nearest declared name to a misspelled one | in scope now: an unknown command names its candidates the same way | `typed-paths` |
| `text/TextCodecs.kt`, the grammars of a yes or no and of an id | in scope now: the typed form reads its arguments through them | `command-options` |
| `setting/SettingAccess.kt`, typed access to a server's setting | in scope now: a person's own value gets the same access beside it | `personal-settings` |
| The test that reads the gate of each gated interface from its class bytes | in scope now: each unit that adds a gated interface adds it | the unit that adds one |
| The test that keeps the table of events equal to `CoreEvents` | in scope now: each unit that adds a name extends its run | the unit that adds one |
| The event-capture helper of core's tests | no change: its move to the fixtures is the SQLite storage's | #6 |
| The storage contract suite in the test fixtures | no change: the fake context is a second package beside it | — |
| The twelve old command kinds under `legacy/` | each has the home of [architecture §9.3](architecture.md#93-the-old-command-kinds) | this phase, #8 and #10 |
| `legacy/`'s parser, registry, listeners and send helpers | in scope now for parsing, the duplicate rule, the replies and reservation; the registry, the one router and posts elsewhere are a follow-up | this phase; #7 |
| The old reaction-roles commands | follow-up | #11 |
| The old property commands over `matchesChannelId` and `userID` | follow-up: neither becomes a property command. The first is a tracking subscription, the second an account link | #10 |
| The old polling services that extend `OnlineCommand` | follow-up: none adopts `OnlineCommand<T>`, since a job answers no person | #7, #10 |
| The one old subclass of `GameStatsCommand` | follow-up outside this repository: MagicBot writes its command new | MagicBot |

---

## 4. Sibling units and neighbouring issues

**The units of this phase,** sub-issues of #5 in landing order
([architecture §13.1](architecture.md#131-the-units)):

1. `command-options`: option keys, their factories, the binding of one value, and `ArgumentError`. Blocked by none.
2. `command-definition`: the shared vocabulary, `Access` as a declared value, the description, the builder's scope,
   parts, the freeze and the tree. Blocked by `command-options`.
3. `command-classes`: `Command`, `GroupCommand`, `LeafCommand`, `GuildLeafCommand` and `FunctionCommand`, with the
   table of tests that writes each feature both ways. Blocked by `command-definition`.
4. `command-registration`: Discord's rules as violations, and the projection to JDA's command data. Blocked by
   `command-classes`.
5. `command-access`: the one decision, the lock, `AccessGrants` and `Denial`. Blocked by `command-definition`.
6. `command-checks`: `Precondition`, `CheckContext`, the supplied checks, the plugin's switch and the cooldown.
   Blocked by `command-access`.
7. `typed-paths`: the prefix policy, aliases and path resolution. Blocked by `command-registration`.
8. `typed-parser`: the argument parser of the typed form. Blocked by `typed-paths`.
9. `personal-settings`: `PersonalSetting<T>` and typed access to `PluginKvStore`. Blocked by none.
10. `command-context`: the reply operations, and the acknowledgement on a deadline. Blocked by `command-definition`
    and `command-access`.
11. `command-dispatcher`: one path from an invocation to its handler. Blocked by `command-checks`, `typed-parser` and
    `command-context`.
12. `jda-adapters`: JDA's events in and replies out, with MockK declared. Blocked by `command-dispatcher`.
13. `fake-context`: the fake context in the test fixtures, and the proof that invocations do not interfere. Blocked by
    `command-classes` and `command-dispatcher`.
14. `command-help`: help generated from the tree. Blocked by `fake-context`.
15. `setting-commands`: the five verbs and `PropertyCommand<T>`. Blocked by `fake-context`.
16. `personal-setting-commands`: the verbs and `PersonalPropertyCommand<T>` over a person's own value. Blocked by
    `personal-settings` and `setting-commands`.
17. `command-suggestions`: suggestions while a person types. Blocked by `command-registration`, `jda-adapters` and
    `fake-context`.
18. `context-menus`: a person's and a message's menu entries. Blocked by the same three.
19. `component-routes`: buttons and select menus routed by id, Experimental. Blocked by `jda-adapters` and
    `fake-context`.
20. `component-state`: stored state for a component, with an expiry. Blocked by `component-routes`.
21. `channel-reservation`: a typed shorthand for one group in one channel, Experimental. Blocked by `fake-context`.

Each lands on the default branch by itself: nothing of the library is released, and every unit only adds
([architecture §13.5](architecture.md#135-the-route)). The issue's three groups of tests are met by the units of
[architecture §13.3](architecture.md#133-which-unit-meets-which-criterion).

`command-options` (#110) has landed; what it leaves for the units after it is in
[its consequences, §4](110-command-options/consequences.md#4-sibling-units-and-neighbouring-issues), with its known
gaps, the outcome of its plan's assumptions and of the design's assumption that concerns it, and its follow-ups in §5
and §6 there.

`command-definition` (#111) has landed; what it leaves for the units after it is in
[its consequences, §4](111-command-definition/consequences.md#4-sibling-units-and-neighbouring-issues), with its known
gaps, the outcome of its plan's assumptions and of the design's assumptions that concern it, and its follow-ups in §5
and §6 there.

`command-classes` (#112) has landed; what it leaves for the units after it is in
[its consequences, §4](112-command-classes/consequences.md#4-sibling-units-and-neighbouring-issues), with its known
gaps, the outcome of its plan's assumptions and of the design's assumptions that concern it, and its follow-ups in §5
and §6 there.

`command-registration` (#113) has landed; what it leaves for the units after it is in
[its consequences, §4](113-command-registration/consequences.md#4-sibling-units-and-neighbouring-issues), with its known
gaps, the outcome of its plan's assumptions and of the design's assumption that concerns it, and its follow-ups in §5
and §6 there.

`command-access` (#114) has landed; what it leaves for the units after it is in
[its consequences, §4](114-command-access/consequences.md#4-sibling-units-and-neighbouring-issues), with its known gaps,
the outcome of its plan's assumption, and its follow-ups in §5 and §6 there.

**Two follow-ups of the phase before this one land here.** MockK is declared by `jda-adapters`. The property commands
are rebuilt by `setting-commands` and `personal-setting-commands`, over `Setting<T>` and, for a person's own value,
over `PluginKvStore` through `personal-settings`.

**What the later issues take up** ([architecture §9.5](architecture.md#95-what-changes-outside-this-work)):

- **#7, the bot runtime.**
  - It calls one entry for each kind of JDA event, with an arrival mark taken as its listener's first statement, and
    routes three kinds its issue does not name: the request for suggestions and the two kinds of click.
  - It implements two internal ports: what is sent outside an event, over its messenger, and who owns the bot.
  - Its plugin builder hands each plugin a contribution under the plugin's id, and its bot builder takes the
    application's own id. Its registration of a game brings jobs and settings and no command.
  - It builds `help` on `HelpRenderer`, and states who may run `help` and the `privacy` commands.
  - Its registry of settings records who may change a setting as an `Access`, holds `core.prefix`, and refuses a
    second setting under one key. Its design says whether a contribution hands the settings that its property
    commands hold to the registry by itself, which the command model does not do.
  - It removes a deleted channel's reservation, sweeps expired component state, and puts no time limit under 15
    minutes on an entry.
  - It stays blocked by #5 as a whole.
- **#8, the HTTP call surface,** is carried out as two units.
  - `http-call-surface` is the parent design's unit 6a as it stands. It waits for nothing of this phase, and it is
    what #9 and everything else that needs the call surface waits for.
  - `online-command` brings `OnlineCommand<T>`, a leaf of two steps, fetch and show, with a third that answers a
    failed fetch, and the same steps as a function for a builder's leaf. It is blocked by `http-call-surface` and by
    this phase's `fake-context`.
  - That unit adds two texts with default bodies to core's `CommandMessages`, takes core's test fixtures as a test
    dependency of `bottools-http`, and guards the class's block of its module's ABI dump.
  - Its plan settles the names beside the class's, which kind of `HttpFailure` falls under which text, how a step
    given as an argument reaches the default step for the failures it hands on, and which of the module's events
    records a failure the command has worded.
  - It also brings `OnlineSupport`, an Experimental interface that a group command takes by class delegation, so that
    the handlers written in it share one wording for a failed fetch. The wording is an argument of its factory. Its
    tests run a group with a wording of its own and one with the default, and opt in.
  - The class is a Supported Extension. It ships `1.0.0` Experimental if no command is written on it by
    then. #10's `profile` and `lastmatch` count, and so does #14's `weather`: either is enough.
- **#10, the stats framework.**
  - It installs no group for a game. It publishes one ready-made part for each standard subcommand, and
    `GameStatsCommand`, an open group built from them: `link`, `profile` and `lastmatch` from its constructor, `track`
    and `news` added by the subclass.
  - `profile` and `lastmatch` are each an `OnlineCommand<T>`, so the framework waits for #8's `online-command`. Each
    declares its subcommand only where the game's provider has the capability it needs.
  - The class's tier is that of `OnlineCommand<T>` and never a higher one. The parts are Stable Core.
  - Neither the class nor its parts use `OnlineSupport`, which is Experimental: they rely on online leaves alone. A
    game's command adds it where it wants a wording of its own. No opt-in keeps it out of the framework, since the
    library has one marker for all its Experimental surface: its plan says what does.
  - Its plan settles the factories' names, says what `track` and `news` do for a game that lacks what they need, and
    states who may run them, which no document says.
  - An account link holds in every server, so `link set` for another person has no form.
- **#11, reaction roles.**
  - Its commands are written on the open classes. `defaultrole` and `welcomemessage` are property commands with `get`
    and `set`, each named by an argument or after the variable that holds its setting.
  - Its plan says whether each adds `clear`, which is what switches the join feature off again.
  - "Administrator" is Discord's Administrator permission. Its emoji argument is a text option with a parser of its
    own.
  - Its report of a role the bot cannot assign needs the role's position, which it reads through `native`.
- **#12, math:** one leaf with one greedy text, open to everyone.
- **#13, the administration plugin:** its commands declare `Administrator`, it takes the registry of settings from the
  runtime, and its sources of suggestions are the command model's. Its plan says whether it offers a `clear`, and how
  its `set` keeps a locked setting from being opened through `admin`.
- **#14, weather.**
  - `weather <place> [country]` is a leaf written on `OnlineCommand<T>`, and is one of the shipped commands that
    prove that base, with #10's `profile` and `lastmatch`. A place that nobody knows and a place that several match
    are the plugin's own failures: its step for a failure words the first and opens the choice for the second.
  - Its step for an ambiguous place is asked to be a string select on a component route, with the place in the
    option's value. It is then the shipped plugin that proves the routes.
  - A leaf cannot hold a group, so its plan says where the commands of its `units` setting stand, for a server and
    for a person.
  - `getcity` and `getzip` are aliases the plugin declares.
- **#15, feeds:** its commands declare `Administrator` and are server-only, and the library hides its suggestions from
  a person who may not run the command.
- **#16 and the entry `ready-for-1-0-0`:** the entry that settles the tiers closes the member sets of the open classes,
  of `OnlineCommand<T>` and of `GameStatsCommand`, graduates the component routes if a shipped plugin is built on one,
  and marks Experimental each base that no command is written on by then, and `GameStatsCommand` wherever it marks
  `OnlineCommand<T>`.
- **#17, the published fixtures:** the fake context's public face becomes published surface there.
- **#18, the poker plugin:** it builds on the component routes and their stored state while they are Experimental.
- **MagicBot** declares its game's top-level command, on `GameStatsCommand` or on the framework's parts, and the old
  spellings as typed aliases. Where its command takes `OnlineSupport`, it opts in to an Experimental interface. It
  names itself with a `PluginId`, works in ids, and cannot use the fake context until #17.

---

## 5. Known gaps

- **Only what has landed of the design is compiled and run** (§4). Its assumptions
  ([architecture §3](architecture.md#3-assumptions)) stay open until the unit each concerns is built, and that unit's
  consequences record the outcome.
- **Three rules rest on reading Discord's documentation,** and each needs one call against Discord from a test
  application: that a follow-up after a completed public deferral may be private, that a click on an ephemeral message
  carries the whole message, and that a bot token may read a server's command permissions. The third concerns the
  later permission system alone.
- **Discord's 3 seconds start at an instant no source names.** A deadline counted from arrival holds against anything
  a handler does, and not against an event that reaches the process more than about a second late.
- **A handler that needs a JDA entity opts in to `native`,** which is Experimental, and reads it from an event whose
  type differs between the slash and the typed form.
- **A component that needs a level is refused in a direct message,** since a level exists in a server alone.
- **JDA knows no menu action item,** the component Discord's documentation added in December 2026. A route covers the
  six kinds JDA offers.
- **The ABI validator cannot tell a harmful addition to an open class from a harmless one.** A test over the classes'
  blocks of the dump guards the member sets.
- **A command named after a variable is renamed by a refactoring** of that variable. The stored key does not move, and
  a name can be given beside the reference.
- **The command model does not see two settings under one key.** The bot runtime's registry refuses the second among
  the settings contributed to it.
- **A call of `fetchAndShow` is `OnlineSupport`'s or the function's by where it is written.** Inside the class that
  takes the interface it is the interface's, in a builder block under the builder's marker too. That held on Kotlin
  2.4.0 with stand-ins for the library's types, and is not compiled at Kotlin 2.5 or against those types. The same
  call written outside the class, in a child that is a class of its own or in a part made elsewhere, is the function,
  with the default wording and no error from the compiler. The tests of the unit `online-command` of #8 tell the two
  apart, while the interface is Experimental ([architecture §3](architecture.md#3-assumptions) and
  [§15](architecture.md#15-considerations), 7).
- **The fake context runs only inside this build** until #17 publishes the fixtures.
- **MockK 1.14.13 has three faults that are fixed in no release,** which is why a value, a JDA builder and a function
  whose return is a type parameter are never mocked.
- **No model checker runs on the acknowledgement's state.** A lock puts its two contenders in one order or the other,
  and the ordered cases on virtual time cover both.
- **Not offered:** a wait for a click in memory, forms, names in several languages, and a typed form for suggestions
  ([architecture §4](architecture.md#4-non-goals)).

---

## 6. Follow-ups

**Left by this design,** each with its owner:

- **The permission system** is a new issue of this repository: "Per-server command permissions: grant a command to a
  role or to a Discord permission".
  - A server's administrators loosen a command for their own server by mapping a role or a Discord permission to it.
  - It answers the one question the access decision leaves to a replacement, and has `AccessGrants` leave the
    Experimental tier.
  - Its design settles three points that this phase leaves to it: a definition that requires another Discord
    permission as its access, a server narrowing a command, and administrators handing others their reach over
    members' values.
  - A slash command that Discord's default permission hides stays hidden until the server also allows the role in
    Discord's own settings, since a bot token cannot change them.
  - Its scope, what it finds ready and what Discord allows a bot are in
    [architecture §4](architecture.md#4-non-goals).
- **The three calls against Discord** (§5) are made by hand from a test application: in the unit that builds the rule
  where a test application exists by then, and at the live check before `1.0.0` otherwise.
- **MockK's three rules** go when a MockK release carries the fixes: the first unit that moves MockK drops them.
- **Graduations,** each recorded in the changelog by the entry `ready-for-1-0-0`: the component routes, once a shipped
  plugin is built on one, and the member sets of the open classes, of `OnlineCommand<T>` and of `GameStatsCommand`,
  which are closed there. `AccessGrants` graduates with the permission system, channel reservation with its first
  consumer, and `OnlineSupport` with the first shipped group command built on it.
- **The move to JDA 6.8.0 or later** is the bot runtime's (#7). The adapters' test through real JDA objects shows what
  changed in the acknowledgement.
- **A member of the context that yields an option's JDA entity** can be added without a break. The reaction-roles
  plugin (#11) is the first to show whether handlers need one.
- **The commands the plans leave undefined,** each for the issue that owns it: the weather plugin's `units` (#14); who
  may run `track` and `news` (#10); a `clear` for the administration plugin (#13); who may run `help` and `privacy`
  (#7), `math` (#12), `weather` (#14) and the game subcommands (#10), which default to everyone.
- **The fake context's public face** is settled when the fixtures are published (#17).

**Carried from the phase before this one, and unchanged:**

- **The event-capture helper** moves from core's test sources to core's test fixtures with the first module outside
  core that asserts an event, the SQLite storage (#6) or the WebTools adapter (#9).
