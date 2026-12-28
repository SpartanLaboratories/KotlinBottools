# What the old command kinds gave, and what the command model touches

Read from this repository at commit `265db47`. Line numbers are of that commit. Nothing was built or run, so every
statement about behaviour is read from the code.

Short paths:

- **C** is `legacy/src/main/kotlin/bottools/commands/`, **L** is `legacy/src/main/kotlin/bottools/`, **T** is
  `legacy/src/test/kotlin/`;
- **P** is `docs/plans/1-bottools-consolidation/`, and **arch** is `P/architecture.md`.

## 1. Question

What did each of the eleven old command files give the classes that extended or called it, and which planned commands,
core signatures, build pieces and documents does the command model touch?

An answer lists every old member and its fault, names what does the same job today or in a planned system, lists every
planned command, and names every place that states something the command model changes. It records what is there and
gives no verdict on the design.

## 2. Bottom line

- **Most of the old surface is one class, `Command`, and it mixes definition, one invocation and sending.** The fields of
  the running invocation sit on the one shared instance. `reply`, `messageEvent` and the stored slash event are never
  cleared, so after one slash call a later typed call still sees them.
- **The reusable parts of the old library are thin.** `get`, `set`, `enable` and `disable` are only name groups for
  aliases, with no behaviour, no `clear`, and no caller of `enable` or `disable`. The working reusable parts are the
  property commands and the stats class's subcommands. `ChannelReservingCommand` and `MessageInteractionCommand` have
  no subclass, and there is no user-menu class.
- **Four jobs have no counterpart in any built or designed system:** the invoker's `Member` and `Guild` objects in a
  handler (the context is JDA-free apart from `native`), the list of members a message mentions, the embed helpers with
  their default footer and timestamp, and choosing Discord's option type from a `Setting<T>`, which exposes no type
  tag, range or list of values.
- **`bottools-core` holds no command code.** It holds the settings, key-value, codec, failure, id and event surface the
  command model attaches to. MockK is declared nowhere in this repository's build, and core's test fixtures hold only
  the storage contract suite, under a `testing.support` package.
- **The design contradicts earlier text in these places:** `get<name>`/`set<name>` (arch §7.1, §10.1), "no class per
  command" (arch §13 and the parent work board), `GameCommands` building a game's whole group (arch §7.5), channel
  reservation as a later feature (arch §4, §10.1, roadmap §7, `consequences.md` §1), and the dispatcher's order and late
  reply (arch §7.1, §8.1). Autocomplete is designed nowhere. No document says which permission "administrator" means.
- **`README.md`, `CONTRIBUTING.md`, `CHANGELOG.md` and `docs/dashboards/systems.json` state nothing that this
  phase's command model contradicts,** apart from the wording of the stats framework's entry in the registry.

## 3. Findings

Every finding here is a repository fact, read from the source at `265db47`.

### 3.1 `Command`, the base of every kind (`C/Command.kt:57`)

`abstract class Command protected constructor(val name: String)`.

**Extended directly by** `SubCommand` (`C/SubCommand.kt:9`), `OnlineCommand` (`C/OnlineCommand.kt:13`), `HelpCommand`,
`MessageInteractionCommand`, `ChannelReservingCommand`, `AddReactionRole`
(`L/plugins/reactionroles/AddReactionRole.kt:11`) and `CreateMainWelcomeMessage` (same folder, `:14`).

**Called by** `L/main/Bot.kt` (`commands:135`, `handleCommand:150-184`, `createCommand:186`, `getCommand:191`),
`HelpCommand.executeCommandNameVersion:29` and `SingleChannelListener.onMessageReceived`
(`L/main/SingleChannelListener.kt:31`). `L/plugins/Plugins.kt:20-21` and `T/TestBot.kt:8-10` construct commands.

#### State of one invocation, kept on the shared instance

| Member (line) | Holds | Does the same job now or in a plan |
|---|---|---|
| `open lateinit var guild` (64) | the server | planned: context `location` (`Guild(guildId, channelId)`), an id |
| `protected lateinit var member` (66) | the invoking `Member` | planned: context `invoker: UserId`. **No `Member` object** short of `native` |
| `open val targetMember: Member?` (67) | the first user option of the slash event, else the invoker | planned: a user option with `orInvoker()`, an id or entity option |
| `protected lateinit var user` (74) | the author; the clicked person in a user menu; never read | planned: `invoker`, and `target` for a menu |
| `open lateinit var channel`, `infix fun setChannel` (76-77) | the channel | planned: `location` |
| `protected lateinit var message` (78) | the typed message or menu target; unset on slash | planned: `target` for a message menu; else `native` |
| `protected var tagged` (79), `protected val mentions` (355) | members the message mentions; `tagged` is never read | **none**: the typed parser binds a mention to an option |
| `protected var args: Array<String>` (85) | the words after the name | planned: bound option values |
| `protected var reply: ReplyCallbackAction?` (87) | an unsent reply action for an interaction | planned: the context's `reply`, `defer`, `edit`, `followUp` and acknowledgement state |
| `protected var eb: EmbedBuilder` (84) | the embed being built | **none**: a reply payload is JDA's own type, built in the handler |
| `private var scEvent` (110), `var messageEvent` (108, public) | the native events | planned: `native` (Experimental) |
| `protected var usedCommandName` (102) | the name typed; written, never read | planned: the alias used |
| `protected var deferredReply` (109), `protected var terminalArg` (83) | nothing: never used | — |

#### Definition and tree

| Member (line) | Gave a subclass or caller | Now or planned |
|---|---|---|
| `val name` (57) | the registry key and, lower-cased, the slash name | planned: the node's name, explicit |
| `open var helpMessage: String?`, protected set (100-101) | the help text | planned: `brief`, `details`, `HelpRenderer` |
| `protected open val description: String?` (306) | the slash description, cut to the first line past 100 characters | planned: `brief`; `RegistrationValidator` checks lengths |
| `fun help(subcommand)` (148), `protected fun help()` (146) | posts a command's or subcommand's help | planned: built-in `help`, typed help of a bare group |
| `protected fun setNoSubCommandDescription` (234), no caller | text for "used without a subcommand" | **none needed by the model**: a group has no handler |
| `val subCommands` (89), `fun addSubCommand` (211), `protected fun removeSubCommand` (216, no caller), `fun getSubCommand` (222) | a mutable map of children | planned: the immutable tree. No removal or lookup by a handler is designed |
| `protected var subCommandRequired` (90) | whether a bare call is refused | planned: `Group` against `Leaf` |
| `protected fun treatAsSubCommand` (178), `validateSubCommand` (238, no caller), `getSecondaryArgs` (204) | routing to a child | planned: path resolution in `TypedParser` and the dispatcher |
| `val get`, `set`, `enable`, `disable` (111-114), `protected infix operator fun plus(name)` (339) | an `OrganizationCommand` of that name, made on first read | see 3.2; the verb-named ready-made subcommands of the class style share only the names. `clear` has no old form |
| `protected open fun addOption` (315), `open operator fun plus(option)` (318) | adds a JDA option | planned: typed `Option<T>` factories |
| `fun makeInteractible` (272), `var isInteractible` (91) | opts into slash registration | **none by design**: every command answers in both forms |
| `lateinit var slashCommandData` (103), `open val commandData: CommandData` (274), `generateSlashCommandData` (329), three `addToSlashCommandData` (336-338) | the JDA registration payload, open to override | planned: `SlashProjection`, a pure function of the tree |
| `open fun getOption(name): OptionMapping?` (365) | a raw slash option by name | planned: `ctx[option]`, `ctx.optional(option)` |
| `protected var debug` (63), no reader | nothing | — |

#### Entry points, sending and helpers

| Member (line) | Gave | Now or planned |
|---|---|---|
| `fun setEvent(event)` (133); `invoke(MessageReceivedEvent)` (258); `invoke(Interaction)` (277); `invoke` for message menu, user menu and slash (279-293) | how the bot started a command | planned: the runtime's router and the internal dispatcher |
| `open operator fun invoke(CommandContainer)` (259) | subcommand routing | planned: the dispatcher |
| `protected abstract operator fun invoke(args: Array<String>)` (269) | **the handler** | planned: `suspend CommandContext.() -> Unit` |
| `open infix fun reply(message)` (320), `protected infix fun replyWith` (322, no caller) | answer the interaction, else post in the channel | planned: context `reply` |
| `infix fun say(String)` (151), `fun say(Message)` (270) | post in the invocation's channel | planned: `reply`; a post elsewhere is the runtime's `ChannelMessenger` |
| `protected fun say(secondsDelay, message)` (161), no caller | blocking delayed post | **none**; a handler can `delay` |
| `protected fun show(url)`, `show(file)` (152-153), `tts(message)` (353), none called | post a link or file; speak | planned: reply payloads; no speech member is designed |
| `protected fun quickEmbed` (240, no caller), `sendEmbed(channel, filePath)` (247), `sendEmbed(channels)` (254), `replyWithEmbed` (354, no caller), `private finalEmbed` (358) | embed building and sending, with the bot's name as default footer and a timestamp | **none** for the helpers and defaults |
| `protected var jda` (80), `protected val guilds` (81, no caller) | the JDA client | **none by design**: the command model holds no `JDA` |
| `protected fun resetChannel`, `resetMember`, `resetGuild`, `resetMessage` (340-351), no caller | repair fields another call overwrote | not needed with a context for each invocation |
| companion: `protected val log` (369); `fun concatArgs` (378), `fun removeLeadingElement` (385), neither called | a logger; word joining | planned: a greedy option; core's `EventLog` logs named events |

#### Faults

1. **Shared invocation state.** One instance per name (`Bot.commands`) holds everything in the first table, so two calls
   at once overwrite each other.
2. **Stale slash state.** `reply`, `scEvent` and `messageEvent` are assigned and never cleared (290-291, 134). After a
   slash call, a typed call's `reply` goes to the old interaction's action (320) and `getOption` reads the old event.
   Before any slash call, `getOption` throws in a typed call (`scEvent!!`, 365).
3. **The "deferral" sends nothing.** `reply = event.deferReply()` (280, 284, 290) stores the action without queueing it.
   It is run only by `reply` or `replyWithEmbed`, so a handler that only calls `say` or `sendEmbed` never answers.
4. **A bare call of a command that requires a subcommand throws.** `treatAsSubCommand` returns `true` for empty
   arguments, and `invoke` then reads `args[0]` (178-182, 259-264).
5. **No `else`.** `invoke(CommandContainer)` runs the subcommand and then the parent's handler too (262-267).
6. **Open members read before a subclass exists.** `init` (120-124) calls `setHelpMessage` and
   `generateSlashCommandData`, which read the open `helpMessage` and `description`. The slash description of a root
   command is the generated default (only `HelpCommand` overwrites it), which formats the argument array as its JVM
   identity string (168-170).
7. **Construction needs a logged-in bot** (`Bot.jda!!`, 80), so no command can be built in a test.
8. **Direct messages fail:** `event.member!!` and `asTextChannel()` (136, 138), `event.guild!!` (296).
9. `description` calls `substring(0, indexOf("\n"))` past 100 characters (309-310), which throws with no newline.
10. No permission is checked anywhere.

### 3.2 The kinds built on `Command`

#### `SubCommand` (`C/SubCommand.kt:9`)

`abstract class SubCommand(name: String, protected val parent: Command) : Command(name)`.

- **Members:** `protected val parent`; `guild`, `channel` and `targetMember` delegated to the parent (11-13);
  `val nestLevel` (14, no outside reader); `protected fun getParent(steps)` (23); `protected val parentCommand` (29);
  `protected infix fun getNestLevel` (32); `fun addOrganization(org, suffix)` (35);
  `internal fun generateSlashSubcommandData` (40); `fun addToSCGData`, `fun addToSCData` (53-54); overrides of
  `generateSlashCommandData` (empty), `getOption` (the parent's), `addOption`, `reply` (the root's) and `plus`.
- **Extended by** `OrganizationCommand`, `MethodCommand`, `PropertyCommand`, `TargetablePropertyCommand`, and the inner
  classes `GameStatsCommand.SCSetID`, `SCGetID`, `ChannelReservingCommand.SCReserve`, `SCUnreserve`.
- **What it gave:** a child that adds itself to its parent by being constructed, and that reads the parent's server,
  channel, target and reply.
- **Now or planned:** `Group` and `Leaf` nodes with validated depth; the context replaces delegation.
- **Faults:** `this` is handed to the parent from `init` (10), and a second child of one name replaces the first.
  `member`, `user`, `message` and the events are not delegated, so a child that reads `member` finds it unset. A
  direct child is registered as a subcommand *group* and its options are held back until an alias group adds it again
  (43-44, 61). A third level writes to a `slashCommandData` that was never set, so it throws while it is constructed
  (49), and `getParent`, which `addOption` calls at that level (63), has no base case. The slash description of every
  child is the generated default, because it is read before the subclass sets its text (20-22).

#### `OrganizationCommand` with `orgData` (`C/OrganizationCommand.kt:6`)

- **Members:** public class and constructor `(name, parent)`; `data class orgData(alias, trueName)` (8);
  `fun addCommand(alias, command = alias)` (22); `operator fun plus(orgData)` (31); overrides of both `invoke` forms;
  `private val orgCommands`.
- **State:** the alias map, fixed after construction. It rewrites the passed `CommandContainer` in place (16).
- **What it gave:** a second spelling of an existing sibling, in typed and slash form: `get city` for `getcity`.
- **Users:** `Command.get`/`set`/`enable`/`disable`/`plus(name)`, `PropertyCommand.add`, `GameStatsCommand`'s `show`,
  `id` and `last` (`C/GameStatsCommand.kt:18-20`, `:33`).
- **Now or planned:** `AliasTable` and `becomes`, typed only unless marked for slash.
- **Faults:** `orgCommands[...]!!` throws on an unknown word (16); only a direct sibling can be aliased; an alias adds a
  second copy of the target to the slash data; `show`, `id`, `get` and `set` groups with no alias are empty entries.

#### `MethodCommand` (`C/MethodCommand.kt:5`)

- **Signature:** `class MethodCommand(private val onExecute: Consumer<Array<String>>, name: String =
  onExecute.toString(), override var helpMessage: String? = "default description", parent: Command)`.
- **What it gave:** a child from one function, with a name and a text.
- **Users:** `PropertyCommand.getCommand`, `setCommand` (`C/PropertyCommand.kt:8-9`); `GameStatsCommand.showStats`,
  `lastGame` (`:21-24`).
- **Now or planned:** `leaf(name) { }` with an inline handler; in the class style, a command made from one function.
- **Faults:** the default name is a function's `toString()`; the given text never reaches the slash description
  (the parent constructor has already read the default).

#### `PropertyCommand` and `TargetablePropertyCommand` (`C/PropertyCommand.kt:6`, `:31`)

- **Signatures:** `open class PropertyCommand(private val property: KMutableProperty<String?>, parent: Command,
  valueType: String = "string") : SubCommand(property.name, parent)`; `class TargetablePropertyCommand(property,
  parent) : PropertyCommand(property, parent)`.
- **Members:** `protected val propertyName`; `protected open val getCommand`, `setCommand`; `protected fun add()`;
  private `value` over reflection, `reply`, `write`; empty `invoke`.
- **What it gave:** from one Kotlin property, the children `get<name>` and `set<name>` (a required `value` option), and
  the aliases `get <name>` and `set <name>` under the parent. The targetable one adds an optional `user` option to both.
  The old spellings are therefore verb first, in both forms.
- **Users:** `CreateMainWelcomeMessage` (`welcomeMessage`, `:20`); `GameStatsCommand` for `matchesChannelId` (typed as
  `"channel"`, `:36`) and, targetable, for `userID` (`:37`).
- **Now or planned:** `property<T>(setting)` over `Setting<T>`; a person's own value over `PluginKvStore`.
- **Faults:** text only and no check of the value; `value!!` in each caller's setter; reflection needs `kotlin-reflect`;
  the node named after the property is an empty child of its own; `write` answers before it writes; only the exact class
  calls `add()`, by comparing `this::class` (16); the targetable option does nothing by itself, since the property's
  getter has to read `targetMember`; the command's name is the Kotlin identifier (`setmatcheschannelid`).

#### `GameStatsCommand` (`C/GameStatsCommand.kt:12`)

`abstract class GameStatsCommand protected constructor(protected var gameName: String, primaryAddress: String = "") :
OnlineCommand(gameName, primaryAddress)`. Extended by `DotaCommand` (`T/DotaCommand.kt:14`) alone.

| Member | Gave the game's class | Now or planned |
|---|---|---|
| `tagSymbol`, inner `SCSetID` (child `setid`: `id` required, `tagline`, `person`) | link an account, one's own or another person's | stats: `link set`, `AccountLinkService`, `AccountRefParser`, `AccountLinkStore` |
| inner `SCGetID` (public; child `getid`) | show a link | stats: `link get` |
| `userOption`, `targetMemberOption`; `show`, `id`, `last`; `showStats` (child `showstats`), `lastGame` (child `lastgame`, alias `last game`) | ready-made children and a group | stats: `profile [user]`, `lastmatch [user]` |
| `internal var userID`, `matchesChannelId`; `protected var lastMatchID` (unused); `protected fun sendNoIDMessage` | stored values by server, person and game | `AccountLinkStore` (global per person), `SubscriptionStore` with its cursor |
| `protected open fun showStats(args)`, `lastGame(args, auto)` | the two hooks a game overrides | stats: `GamePresentation` and the provider's capabilities |
| `protected open infix fun postPatchNotes`, `protected fun createPatchNotesService` | news poll | `GameNewsSource`, `NewsJob` |
| `protected fun createdUserGamesService`, private `userGameServiceTrigger` | match tracking | `MatchTracker` on `JobRunner`; `track on`/`off` |
| `override getValueFromKey` (prefixes the game) | scraping keys | none by design: typed providers |

- **Faults:** `getOption` makes typed `setid` throw or read a stale event; `userGameServiceTrigger` writes `guild`,
  `member` and `channel` of the shared command from a polling thread (101-105); nothing limits who sets another
  person's id.
- **Account links are global per person** in the plans (arch §1.1), and a value that holds in every server is changed by
  its owner alone, so the old "set for that person" option has no like-for-like form.

#### `OnlineCommand` (`C/OnlineCommand.kt:13`)

`abstract class OnlineCommand protected constructor(name: String, protected var primaryAddress: String = "")`.

- **Members:** `protected val valueMap`, `protected lateinit var data`, `protected fun prepAddress`, `cutToAfter` (two),
  `protected open fun getValueFromKey`, `connect()`, `protected infix fun connect(address)`, `connectViaSkrape` (two),
  `open(address, block)`, `operator fun get(URL)`, `protected open fun mapValueByKey`.
- **Extended by** `GameStatsCommand`, and by `CheckValueService` (`L/services/CheckValueService.kt:6`), with its
  subclasses `ServiceCommand`, `RssService`, `UserBasedService` and `UserGameService`. These services are never
  registered as commands; they inherit the command surface to reach HTTP, `jda`, `guild` and `member`.
- **State:** `data` and `valueMap` are the current fetch, shared on the instance.
- **Now or planned:** `bottools-http` (`ApiClient`, #8 and #9) and typed providers (#10); jobs (#7). The command model
  has no part in it.
- **Faults:** shared scraping state; cookie files keyed by command name; blocking calls on the event thread.

#### `HelpCommand` (`C/HelpCommand.kt:5`)

- **Members:** `class HelpCommand : Command("help")` with public `invoke`; the rest private.
- **What it gave:** `/help` and `/help <name> [sub]`; the one ready-made command the bot registered itself
  (`Bot.kt:55`).
- **Now or planned:** `HelpRenderer` and the runtime's built-in `help` (#7).
- **Faults:** it lists `Bot.commandNameList`, which nothing ever fills, so the general help is empty;
  `messageEvent!!` fails a slash call that names a command; it calls `setEvent` on the other command, overwriting that
  command's state; it shows everything to everyone.

#### `MessageInteractionCommand` (`C/MessageInteractionCommand.kt:6`)

- **Members:** `abstract class … protected constructor(commandName)`; `init { makeInteractible() }`;
  `override val commandData = Commands.message(name)`.
- **What it gave:** a message context-menu command. **No subclass**, in this repository or its history, nor, per the
  committed inventory (§3.1), in the second predecessor. There is no class for a user menu, though `Command.invoke`
  accepts one (283).
- **Now or planned:** `MessageMenu` and `UserMenu` nodes with a `target` on the context.
- **Fault:** `Bot.handleCommand` looks the name up lower-cased with spaces removed (182), so only such a name is found.

#### `ChannelReservingCommand` (`C/ChannelReservingCommand.kt:6`) with `L/main/SingleChannelListener.kt:9`

- **Members:** `abstract class … protected constructor(commandName)`; `abstract override fun invoke(args)`;
  `protected fun preExecute()` (empty, no caller); inner children `SCReserve` (`reserve`) and `SCUnreserve`
  (`unreserve`); `private val reserved = HashMap<Guild, SingleChannelListener>()`.
- **What it gave:** after `reserve`, the listener tells the main listener to ignore the channel
  (`BotListener.ignoreChannel:54`) and re-reads each triggered message there: one that starts with the command's name
  keeps its arguments, any other is read as the arguments, so `/play` means `/music play`.
- **State:** server-wide, on the command, in memory. **No subclass** in this repository or its history.
- **Now or planned:** nothing built or designed (arch §4 lists it as a later feature).
- **Faults:** no permission check; one reservation per command and server; lost on restart; `unreserve` works from any
  channel and throws with none (`reserved[guild]!!`, 39); every other command is silently ignored in the channel; a JDA
  listener per reservation.

#### `Option` (`C/Option.kt:6`)

- **Signature:** `class Option(type: String = "string", name: String, description: String, required: Boolean = false) :
  OptionData(...)`. It also exposes every public method of JDA's `OptionData`, choices and ranges included.
- **Users:** `AddReactionRole:16-17`, `GameStatsCommand:16-17`, `:51-52`, `PropertyCommand:10`, `:32-33`.
- **Now or planned:** typed `Option<T>` factories.
- **Faults:** the type is a text; `user`, `role`, `integer` and `channel` are known and anything else is a string.

### 3.3 Other code in `legacy/` that the command model replaces

| Code (under L) | What it did for commands | Home in the plans |
|---|---|---|
| `main/Bot.kt` `createCommand:186`, `createAllSlashCommands:148` | a mutable registry that silently replaces a same name; registers the interactive ones | registrar (#7); a second top-level name is an error in the command model |
| `main/Bot.kt` `handleCommand:150-184` | "does not exist", "insufficient permissions" and "an error occured" replies | dispatcher, `CommandMessages` |
| `main/BotListener.kt` `init:26`, `onMessageReceived:60` | the trigger `/`; ignored channels | prefix policy, router |
| `main/Parser.kt` `parse:15`, `:41`, `CommandContainer:76` | lower-cases, drops `@` and `#` words; flattens slash options to text. `L/main/Console.kt:43` also parses with it | `TypedParser`, `PrefixPolicy` |
| `botactions/BotAction.kt` `say:35`, `sendFileInChannel:46`, `tts:73`, `Bot say … in …:117-121` | the blocking send helpers under `Command` | reply surface, `ChannelMessenger` |

`AddReactionRole` reads both options with `getOption`, so it fails when typed (see 3.1, fault 2), and neither
reaction-role command checks a permission.

### 3.4 The commands the plans name

"—" means that no document states it. "Administrator" is the word the documents use.

| Command | Owner | Options | Who may run it | What it asks of the command model |
|---|---|---|---|---|
| `help [path]` | runtime (#7), renderer in the model | optional path, greedy or suggested: — | anyone; shows only what the invoker passes | the tree; the access decision with no side effect |
| `privacy policy`, `privacy report` | runtime; only when `privacy { }` is configured | none | — | direct messages too |
| `privacy delete-my-data` | runtime | none | — (the invoker's own data) | a private reply (arch §8.5); slow work, so deferral |
| `reactionroles welcome create <channel>` | #11 | channel | administrator | server only; bot permissions; depth 3 |
| `reactionroles role add <emoji> <role>`, `role remove <emoji>` | #11 | emoji, role | administrator | an emoji option: arch §7.1's factory list has none |
| `reactionroles defaultrole get`, `set <role>`, with `clear` if added | #11 | role | administrator | a setting group over `Setting<RoleId>`, no default, so "not configured" |
| `reactionroles welcomemessage get`, `set <text>`, likewise | #11 | text | administrator | a setting group over `Setting<String>`, no default |
| `math <expression>` | #12 | greedy text | — | one trailing greedy option; a parse error with a position |
| `weather <place> [country]`, aliases `getcity`, `getzip` | #14 | text, optional text | — | aliases; a choice step for an ambiguous place (a component or a retype, unfixed) |
| `units` of the weather plugin, per server and per person | #14 | — | — | a setting and a person's own value; **no command is designed to read or set them** |
| `admin list`, `admin get <setting>`, `admin set <setting> <value>` | #13 | setting key; text | administrator | a registry of settings; suggestions for `<setting>` (and `<value>`, which depends on it); `readFormatted`, `writeParsed`. `<value>` is one text option for every type, and no `clear` is designed |
| `admin plugin enable <id>`, `disable <id>` | #13 | plugin id | administrator | suggestions; the `plugin.<id>.enabled` flag |
| `feeds subscribe <channel> <url>` | #15 | channel, text | administrator | a refusal from `FeedUrlPolicy` |
| `feeds unsubscribe <id>`, `feeds list` | #15 | id; none | administrator | suggestions for `<id>`, hidden from those who may not run it |
| `<game> link set`, `get`, `remove` | stats (#10), mounted under the application's command | account text | — (links are global per person) | a provider call, so deferral; DM use |
| `<game> profile [user]`, `lastmatch [user]`, `achievements [user]` | stats | optional person | — | `orInvoker()` |
| `<game> track on <channel>`, `off` | stats | channel | — ; a member can `track off` their own feed (arch §7.7) | server only |
| `<game> news on <channel>`, `off` | stats | channel | — | server only |
| `<game> economy …`, `ladder …` | stats | not designed | — | under `<game>`, each already fills the group level |
| `<game> parse <match>` | stats, only where a provider offers it | match id | — | interactive lane |
| `dota` with the above; aliases `setid`, `getid`, `lastgame`, `showstats`, at top level and under `dota` | MagicBot | — | — | the application declares `dota` and mounts the stats parts; typed aliases |
| the later games (arch §7.7; `94-bottools-and-magicbot/architecture.md` §7.3) | MagicBot | not designed | — | the same mounting |
| poker (#18) | plugin after `1.0.0` | **no command is designed** | — | component routes |

Sources: arch §7.2, §7.5, §7.6, §7.7, §8.5; `P/roadmap.md` Phases 8 to 12; issues #10 to #15, #18. A part that the
application mounts takes a group or a subcommand of its own command, so an application cannot nest the stats parts one
level further down.

### 3.5 The surface of `bottools-core` the command model attaches to

All under `bottools-core/src/main/kotlin/com/spartanlabs/bottools/`. The dump is `bottools-core/api/bottools-core.api`;
declarations behind `@ExperimentalBotToolsApi` are not in it. There is no `command` package.

```kotlin
// setting/Setting.kt, SettingAccess.kt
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

// storage/ (both interfaces are @SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class))
public interface GuildSettingStore {
    public suspend fun read(guild: GuildId, key: SettingKey): Result<String>
    public suspend fun set(guild: GuildId, key: SettingKey, value: String): Result<Unit>
    public suspend fun clear(guild: GuildId, key: SettingKey): Result<Boolean>
    public suspend fun settingsOf(guild: GuildId): Result<List<GuildSetting>>
}
public interface PluginKvStore {
    public suspend fun read(key: KvKey): Result<String>
    public suspend fun put(key: KvKey, value: String): Result<Unit>
    public suspend fun remove(key: KvKey): Result<Boolean>
    public suspend fun update(key: KvKey, transform: (String?) -> String): Result<String>
    public suspend fun entriesOfPlugin(plugin: PluginId, after: KvKey? = null, limit: Int): Result<List<KvEntry>>
    public suspend fun entriesOfGuild(plugin: PluginId, guild: GuildId, after: KvKey? = null,
                                      limit: Int): Result<List<KvEntry>>
}
public class KvKey(public val plugin: PluginId, public val owner: KvOwner, public val text: String)
public class KvEntry(public val key: KvKey, public val value: String)
public sealed interface KvOwner              // Global, Guild(guild), User(user), Member(guild, user)
public class InMemoryStorage : AccountLinkStore, GuildSettingStore, JobStateStore, PluginKvStore,
    SubscriptionStore, UserDataEraser

// text/ (@SupportedExtension on both interfaces)
public fun interface TextParser<out T : Any> { public fun parse(input: String): Result<T> }
public interface TextCodec<T : Any> : TextParser<T> {
    public fun encode(value: T): String
    public fun decode(text: String): Result<T>
    override fun parse(input: String): Result<T>   // default: decode(input.trim())
    public fun format(value: T): String            // default: encode(value)
    public val expects: String
}
public object TextCodecs   // vals: boolean, guildId, userId, channelId, roleId, messageId
                           // funs: text(maxLength), int(range), long(range), duration(range),
                           //       enumeration(entries[, wireName]), list(element, size)

// id/: value classes GuildId, UserId, ChannelId, RoleId, MessageId (val value: Long);
//      PluginId, SettingKey (val value: String; companion parse(text): Result<...>)
// failure/
public abstract class BotToolsException protected constructor(message: String?, cause: Throwable? = null) : Exception
public open class ValueFormatException(public val expected: String) : BotToolsException
// result/: foldFailure, flatMap, recoverFailure, and
public suspend fun <T> suspendCatching(block: suspend () -> T): Result<T>
// logging/ (all @ExperimentalBotToolsApi): EventName, EventCatalogue, EventFields, EventLog
//      (debug/info/warn/error(event, message, cause, fields)), CoreEvents (config.loaded, config.unknown_key)
// config/BotConfig.kt
public val barePrefixInGuilds: Boolean                    // key typed.guild-prefix
public val commandRegistration: CommandRegistration       // Global | Guild(guild)
// annotation/: ExperimentalBotToolsApi, ExperimentalForInheritanceBotToolsApi
// @SupportedExtension comes from io.github.spartanlaboratories:markers-core
```

Facts of this surface that bear on the command model:

- **A `Setting<T>` carries no type to pick a Discord option from.** The codec classes are internal. The boolean and id
  codecs are single `val`s and can be told apart by identity; the range of `int` and `long` and the entries of
  `enumeration` cannot be read.
- **A `Setting` has no description and no access rule.** Both belong to the runtime's registry
  (`P/4-phase-2-core-foundation/architecture.md` §7.5).
- **A command name is not derivable from a key:** the planned command `defaultrole` sits over the key
  `reactionroles.default_role`.
- **A person's own value has no typed access;** the four typed functions work on `GuildSettingStore` alone.
- **A `KvKey` needs a `PluginId`,** and a command an application declares outside a plugin has none in any design.
- **No `Setting` for the typed prefix is declared,** and no key name for it is fixed.
- **`BotConfig`** has no key for the prefix itself or for the deferral deadline.
- **Planned ports the context needs that are not built:** the channel messenger (arch §7.2 places it in the runtime,
  #7, which comes after #5), the entity resolver and the settings registry.

### 3.6 MockK and the test fixtures today

- **MockK** appears in no file of the build: not in `gradle/libs.versions.toml`, no module's `build.gradle.kts`,
  `build-logic/src/main` or `settings.gradle.kts`. The research plan records that the build framework's catalog names no
  mocking library ([README.md](README.md), "The build").
- **`bottools-core/build.gradle.kts`** applies `java-test-fixtures` (line 3). `testImplementation` holds
  `libs.kotlinx.coroutines.test` (14) and the tests' Logback (16). `testFixturesApi` holds the JUnit BOM, the Jupiter
  API, `kotlin("test")` and coroutines-test (18-21).
- **The fixtures** are eight files in
  `bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/`: the port contract classes
  and their support. No fake context exists. Whatever joins them is in no publication (`CONTRIBUTING.md`, "Coding
  rules") until #17 publishes the fixtures, and publishing them publishes the contract suite and its package name too.

### 3.7 Where the documents say something the command model changes

The documents' practice is a dated note under each changed place, with the text left as written
(`94-bottools-and-magicbot/architecture.md` §7.2). Research files stay as written.

#### Commands are defined by classes as well as by the builder

| Place | What it says |
|---|---|
| arch §13 "Alternatives considered", row "Annotations or a class per command" (1901) | rejected: reflection, and "the class-per-command shape is today's shared-state defect" |
| `P/plan.json` (5125-5128), `P/plan.js` (5127), the command-model entry's options | "Kotlin annotations or a class per command", declined |
| arch §7.1 "Main types" (753-757) | only `commandTree { }`; `leaf(name) { }` is the rebuilt `MethodCommand` |
| arch §10.1 (1639) | every old class is rebuilt as a node, a DSL call or a factory |
| arch §12 rows (1842-1843), §5.3 core row (571) | list the DSL and sealed nodes; no open command class has a row or a tier |
| `P/roadmap.md` Phase 3 "Scope"; issue #5 | "the tree and its DSL" |

Evidence behind the old position: `P/research/idiomatic-kotlin-api-shape.md` §3 F1, and `P/research/README.md` §3.4
("built by DSL builders").

#### A setting's commands are `<name> get`, `<name> set`, and `clear` where added

| Place | What it says |
|---|---|
| arch §7.1 (755-756) | `property<T>(setting)` "adds the `get<name>` / `set<name>` pair" |
| arch §10.1, row `PropertyCommand`, `TargetablePropertyCommand` (1646) | "typed `get<name>`/`set<name>`" |
| arch §7.6, Reaction roles (1174) | already `defaultrole set/get`; no `clear` |

`P/research/codebase-inventory-and-fate.md` §5.1 and §6 use `get<name>` of the old code.

#### The library declares no game's command

| Place | What it says |
|---|---|
| arch §7.5 "Owns", `GameRegistration` (1121-1124) | "`GameCommands` builds the canonical group … `<game> link …`" |
| arch §7.5 "Interactions" (1143) | installs commands "into the runtime as a plugin-shaped contribution per registered game" |
| arch §7.5 "Must not own" (1140); §1.1 (107); §5.1 (441); §5.3 stats row (574) | name `GameCommands` |
| arch §6, Stats framework row (676) | "build the standard game commands from a provider's capabilities" |
| arch §7.2 `BotBuilder` (836) | `game(...)` registers a game; no document says where its commands then go |
| arch §10.1 row `GameStatsCommand` (1654), §14 unit 7 (1952) | "`GameCommands` from capabilities" |
| `P/consequences.md` §1 (34); `P/roadmap.md` Phase 7; issue #10 | the same name |
| `docs/dashboards/systems.json`, entry `stats-framework` (117); `docs/dashboards/workspace.dsl`; `docs/dashboards/content.json` (258) | "standard game commands", "the GameCommands factory" |

#### A second declaration of a top-level name is an error

No document says that one command may be extended by a second declaration. Two places assume something close: arch §7.5
(the framework installs a game's group) beside arch §5.1 (MagicBot adds "Dota 2 commands and aliases"), and arch §7.1
"Interactions" (812), "plugins contribute tree fragments". The names the library itself takes are `help`, `privacy`
(only when configured), `reactionroles`, `math`, `weather`, `admin` and `feeds`.

#### Channel reservation is wanted now

| Place | What it says |
|---|---|
| arch §4 "Non-goals" (407-410) | a post-roadmap feature, "not designed" |
| arch §10.1 row (1653) | "later — channel-reserving conversations" |
| `P/roadmap.md` §7 (1020) | in the list of potential features |
| `P/consequences.md` §1, "Post-roadmap potential features" (62-68) | the same list |
| arch §10.7 (1758), with the inventory's table of GKB2 issues (§7) | GKB2 #2, on `SingleChannelListener`, is closed as obsolete because reservation "leaves the roadmap" |

The inventory (§1, §3.1, §3.3, §5.1) and `P/research/README.md` (521, 1620) say the same as evidence.

#### Suggestions while typing are built

Nowhere designed. arch §7.1 has one mention, the validator's "no autocomplete on a choice option" (769), and the
parser's "autocomplete has no typed form" (775). Silent where it would appear: the option factories (758), the context
(780), the sealed `Invocation` kinds, the dispatcher (797), arch §12, §14 unit 3, roadmap Phase 3 and issue #5. In
arch §7.1 (800), "suggestions" means a did-you-mean for an unknown command.

#### "Administrator" means Discord's Administrator permission

No place says otherwise, and none defines the word. It stands in arch §1.1, §1.2, §7.6, §10.1 and §15,
`P/roadmap.md` Phases 10 and 12, and issues #13 and #15. No document names a Manage Server level for commands.

#### Other places that differ from this phase's command model ([README.md](README.md))

| Place | What it says | This phase's command model |
|---|---|---|
| arch §7.1 `Dispatcher` (797) and §8.1, §8.2 (from 1330) | resolve, bind, preconditions, then the context and the deferral timer | the context exists before the checks, and the deadline counts from arrival |
| arch §7.1 "Failure model" (821) | a reply after the token expires "falls back to a channel message" | a private one goes by direct message, never to the channel |
| arch §7.1 `Precondition` (794) | `UserPermissions` "also sets `default_member_permissions`" | set on a top-level command only when every command under it needs it |
| arch §7.1 `Precondition` | a list of preconditions, with no level and no one place that decides access | two levels, decided in one replaceable place |

### 3.8 What the later issues say today

Read on GitHub on 2026-12-28. #5 names the tree and DSL, three modes, help, components and `FakeCommandContext`, and
nothing of classes, suggestions, access levels or reservation. #7 holds the router, registrar, messenger and built-in
`help` and `privacy`, with nothing of suggestion requests or reservations. #10 names `GameCommands`. #13 and #15 say
"administrators". #11, #12 and #14 name no subcommand or option. #18 waits for #5's component routes. The order of
`94-bottools-and-magicbot/architecture.md` §7.5 is that issues change first and documents after.

## 4. How comparable projects do it

This question is answered from this repository alone. The nearest comparison is the second predecessor codebase, which
is not in the repository. The following comes from the committed inventory
(`P/research/codebase-inventory-and-fate.md`, read by its authors on 2026-10-20) and is not checked here:

- it has the same family, with `brief` and `details` as data and an alias DSL, `OrganizationCommand.and`/`becomes`
  (§3, §5.1);
- it has the `else` that this repository's `invoke(CommandContainer)` lacks, and custom getter and setter names on its
  property commands (§5.1);
- it adds `CommandFactory`, which looks commands up as Spring prototype beans, and `DataAccessCommand` with `admin`,
  which reads and writes any data path with no permission check and is disabled (§3.2, §5.1);
- its `GameStatsCommand` uses the invoker where this one uses the target, so it shows and overwrites the wrong link, and
  it adds a patch-notes channel (§3.2, §5.1);
- it spells the `enable` group `"enFable"` (§3.2).

## 5. Pitfalls & regrets

- **The old names do not describe the old behaviour.** `get`/`set`/`enable`/`disable` are alias groups; "defer" defers
  nothing; `Targetable` targets nothing by itself. Carrying a name over carries an expectation, not code.
- **Every order-of-construction fault has one cause:** the base class does work in `init` with open members and hands
  `this` to the parent (`Command.kt:120`, `SubCommand.kt:10`, `:20`). The visible results are wrong slash descriptions,
  not only rare crashes.
- **Inheritance was used to borrow behaviour.** The polling services extend `OnlineCommand` to get HTTP and a server
  field, so they are commands that are never registered.
- **Per-invocation state reached background work.** The match service writes the command's `guild` and `member` while
  events use them.
- **Ready-made parts that nobody used** (`ChannelReservingCommand`, `MessageInteractionCommand`, `enable`, `disable`,
  about a dozen helpers) were never exercised, and several of them fail.

## 6. Recommendation for this repo

The verdicts belong to the design. For its completeness, the inventory shows what a design has to state one way or the
other:

1. For each of the four jobs with no counterpart (§2, third point: member and server objects, mention lists, embed
   helpers, and the option type of a `Setting<T>`), whether it is carried, left to JDA's types or dropped.
2. Which module declares the ports the context needs before the runtime exists, and what a command outside any plugin
   uses as its `PluginId`.
3. Which commands the plans leave undefined: the weather plugin's `units`, who may run `track` and `news`, and whether
   `admin` offers `clear`.
4. A dated note under each place of §3.7, with issue #10 and #5 brought up to date first.

## 7. Load-bearing claims

None about the outside world. Everything above is read from this repository and its issues.

## 8. Gaps

- **Nothing was compiled or run.** What the old code does at run time, such as the reuse of a reply action or whether
  Discord accepts the old registration payload with empty groups and a newline in a description, is not established.
- **The second predecessor** was not read; §4 repeats the committed inventory.
- **MagicBot's issues were not read.** Its commands above come from this repository's documents, and its design is not
  written, so its list of commands can grow.
- **Who may run** `help`, `privacy`, `math`, `weather` and the stats commands is stated in no document.
- **Commands not designed:** `economy`, `ladder`, the later games' and poker's.
- **The boards' generated data** (`plan.json`, `plan.js`, `content.json`, the `.dsl` files) was searched for the terms
  above, not read whole, and the history-rewrite documents were searched only.
