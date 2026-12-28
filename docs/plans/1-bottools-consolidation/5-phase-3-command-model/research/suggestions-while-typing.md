# How a command offers suggestions while a person types

## 1. Question

How should the command model declare, answer and test Discord's requests for suggestions in the slash form, given that:

- an option with fixed choices offers no suggestions, and the validator refuses a definition that asks for both;
- every request is answered within Discord's limit, and a slow or failing source holds up no other invocation;
- a source shows nobody what the command would refuse them;
- the definition stays immutable and shared, with a context of its own for each request;
- the whole path is testable without Discord;
- it is built on JDA 6.7.0, and what JDA 6.8.x changes in it is named?

The first uses take an id or a name a server holds: `feeds unsubscribe <id>`, `admin get <setting>`,
`admin set <setting> <value>` and `admin plugin enable|disable <id>`.

## 2. Bottom line

- **Declare the source on the option**, as a suspend function over a `SuggestionContext` of its own that returns
  `Result<List<Suggestion>>`. Only the text, whole-number and number factories accept one, because only those three
  Discord types allow it. No registry by name or path.
- **The dispatcher owns the answer:** resolve the leaf, ask the access decision and the plugin switch, run the source
  under one cut-off counted from arrival (2 s by default, against Discord's 3 s), trim to Discord's limits, and reply
  once. A refusal, a failure and a timeout all answer with an empty list; failures and timeouts are logged as named
  events. No deferral exists, and no cooldown is read or used.
- **The library has to ask the access decision itself, before the source.** None of the six frameworks read runs the
  command's own checks on a suggestion request, so each leaves the leak to the author of the source.
- **A source sees little:** the typed text (unvalidated), the other filled options (only valid ones arrive, and a
  person, role or channel arrives as a bare id), the invoker, the place and the read ports.
- **No library cache.** Discord's client already caches answers by what was typed, and a shared cache with a key that
  omits the server or the invoker leaks across them.
- **JDA 6.8.0 changes nothing in this path.** The autocomplete classes are identical; only the internal moment at which
  an interaction counts as acknowledged moved.

## 3. Findings

Tiers: **Consensus** = a specification, or several independent sources; **Practice** = what mature libraries visibly do;
**Opinion** = one source. Numbers in brackets point at section 7. Discord's documentation was read at commit `391bea7`
(2026-12-23); its autocomplete text does not differ in substance from commit `fd75e22`.

### F1. Which options, and what a request and an answer are (Consensus)

- Only `STRING`, `INTEGER` and `NUMBER` options allow suggestions, and never together with `choices` [1]. JDA enforces
  the same in `OptionData.setAutoComplete`, which throws `IllegalStateException` for another type or a non-empty choice
  list [12].
- An answer holds 0 to 25 entries, each a label of 1 to 100 characters and a value of the option's type, a text value
  up to 100 characters [5]. JDA's `replyChoices` throws `IllegalArgumentException` above 25 [12].
- Suggestions do not constrain: a person may send any value [6]. The handler validates the value as it validates a typed
  one.

### F2. What the values are while a person is still typing (Consensus)

- The focused option carries whatever has been typed, as text, even on a number option (Discord staff, 2022; JDA's
  `AutoCompleteQuery` says the same) [4][12]. Discord's page says partial text may arrive "but not invalid numbers"
  [2], which the staff reply corrects for the focused option. Treat the focused value as free text on every type.
- Other options appear only when filled, and only when their input is valid; a required one may be absent [2][4].
  The validation is the client's alone [3].
- No resolved data is sent: a person, role, channel or mentionable option arrives as an id without its object [8][9].
  In JDA, `OptionMapping.getAsUser`, `getAsRole` and `getAsChannel` then throw and `getAsMember` returns null
  (read from
  [`OptionMapping` at v6.7.0](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/interactions/commands/OptionMapping.java)).
- The invoker is in the payload: JDA builds the `Member` of a server interaction from it, whatever the interaction's
  kind [13].

### F3. Time, deferral and failure (Consensus for the limit; see Gaps for the client's behaviour)

- The first response is due within 3 seconds [7], and suggestions cannot be deferred: the only answer is the list
  [8][17]. JDA's `IAutoCompleteCallback` has no `deferReply`.
- A late answer is refused as an unknown interaction. BotCommands logs exactly that at debug level and drops it (§4).
- A request that fails before an answer shows the person "Loading options failed" (reported for a 400, 2022) [18].

### F4. How many requests one command line causes (Opinion and reports; no documented number)

- Every option with suggestions is asked on its own, as the text in it changes. Discord documents no debounce and no
  ceiling. A 2022 report measured an iOS client asking every 500 ms while the field was merely focused [11].
- The client caches answers by the focused text. Until October 2026 it kept them when another option changed, which
  broke dependent suggestions such as a value that depends on the chosen setting. Discord fixed this on desktop and web
  on 2026-10-02 and announced mobile for the following week [10].
- Design for a request per keystroke, overlapping, from every person typing.

### F5. Checks before the source (Practice: six frameworks, none runs the command's checks)

See §4. The command being hidden in Discord's client is not the guard: a server's administrators change who sees it,
and the decision belongs to the bot.

### F6. The cut-off has to survive a source that does not cooperate (Consensus)

`withTimeout` and `withTimeoutOrNull` cancel only code that notices the cancellation; blocking JVM code runs on [14].
The dispatcher therefore awaits the source's `Deferred` under the timeout, instead of running the source inside the
timed block, and replies without waiting for the source to end.

### F7. JDA 6.8.0 (Consensus)

`CommandAutoCompleteInteractionEvent`, `AutoCompleteQuery`, `IAutoCompleteCallback`, `OptionData`, `OptionMapping`,
`CommandAutoCompleteInteractionImpl` and `AutoCompleteCallbackActionImpl` are identical at `v6.7.0` and `v6.8.0`
(compared file by file). `InteractionImpl` and `InteractionCallbackImpl` changed: an interaction now counts as
acknowledged only after the request is validated and queued [15].

## 4. How comparable projects do it

| Project | Where the source is declared | What it gets | Command checks before it | Time limit, cache |
|---|---|---|---|---|
| discord.py 2.7.1 | decorator on the command, per parameter; or on a `Transformer` type | interaction, typed value; others through `interaction.namespace` | No. Only checks put on the source, and the tree-wide `interaction_check` | none |
| BotCommands 3.5.0 | named or referenced handler function, bound to options | the event, plus other options bound to parameters | No | 1 minute, only when cached; opt-in Caffeine cache |
| Sapphire 6.0.0 | `autocompleteRun` method on the command class | raw interaction | No | none |
| Discord.Net 3.20.2 | `AutocompleteHandler` class on a parameter, or an `[AutocompleteCommand]` method | context, interaction, parameter | No for the handler. A method runs its own preconditions, not the slash command's | none |
| interactions.py 6.0.0 | decorator on the command, or a global one by option name | a context | No | none |
| Kord Extensions 2.6.0 | `autoComplete { }` on the option's converter builder | raw interaction and event; the block replies itself | No | none; own thread pool |

- **discord.py** documents the gap: "Parent checks are ignored within an autocomplete", checks go on the source, and a
  failed one answers with an empty list [16].
  [`Command._invoke_autocomplete`](https://github.com/Rapptz/discord.py/blob/v2.7.1/discord/app_commands/commands.py)
  is the path; [`CommandTree._call`](https://github.com/Rapptz/discord.py/blob/v2.7.1/discord/app_commands/tree.py)
  runs `interaction_check` first and sends nothing when it fails.
- **BotCommands**
  ([`AutocompleteListener`](https://github.com/freya022/BotCommands/blob/v3.5.0/BotCommands-core/src/main/kotlin/io/github/freya022/botcommands/internal/commands/application/slash/autocomplete/AutocompleteListener.kt),
  [`AutocompleteHandler`](https://github.com/freya022/BotCommands/blob/v3.5.0/BotCommands-core/src/main/kotlin/io/github/freya022/botcommands/internal/commands/application/slash/autocomplete/AutocompleteHandler.kt))
  is the fullest: it launches a coroutine per request, answers with an empty list for an unknown command, does not call
  the source while a required option it reads is missing, sorts plain strings by fuzzy score by default, can echo the
  typed text as the first entry, and cuts the list to 25. Its cache is keyed by command path, typed text and the options
  named in `compositeKeys`; `guildLocal`, `userLocal` and `channelLocal` all default to `false`.
- **Discord.Net**
  ([`ExecuteAutocompleteAsync`](https://github.com/discord-net/Discord.Net/blob/3.20.2/src/Discord.Net.Interactions/InteractionService.cs),
  [`AutocompleteHandler`](https://github.com/discord-net/Discord.Net/blob/3.20.2/src/Discord.Net.Interactions/AutocompleteHandlers/AutocompleteHandler.cs))
  returns an `AutocompletionResult`, success with suggestions or an error as data, and raises an "executed" event for
  both.
- **Sapphire**
  ([`CorePossibleAutocompleteInteraction`](https://github.com/sapphiredev/framework/blob/v6.0.0/src/listeners/application-commands/CorePossibleAutocompleteInteraction.ts))
  calls `command.autocompleteRun(interaction)` with no precondition pass.
- **interactions.py**
  ([`client.py`](https://github.com/interactions-py/interactions.py/blob/6.0.0/interactions/client/client.py))
  skips auto-defer for these requests and, before it is ready, ignores them on purpose so that Discord does not cache an
  answer.
- **Kord Extensions**
  ([2.6.0 sources](https://repo.kordex.dev/releases/dev/kordex/kord-extensions/2.6.0/kord-extensions-2.6.0-sources.jar),
  `DefaultApplicationCommandRegistry.handle`) launches each request on a fixed pool of
  `autoCompleteContextThreads` threads and, when `Arguments.parseForAutocomplete` is on, parses the earlier arguments
  through a `DummyAutocompleteCommandContext`. It refuses a definition with both choices and a callback in
  `ConverterBuilder`. The earlier survey notes the same two hooks
  ([`command-framework-prior-art.md`](../../research/command-framework-prior-art.md) §3 F2, F6).

## 5. Pitfalls & regrets

- **The leak.** A source that reads a server's data and runs for whoever asks shows it to people the command refuses.
  Putting the guard on each source, as discord.py does, is a guard that is forgotten per source.
- **A cache key that forgets who is asking.** BotCommands' cache is shared across servers and people unless each flag
  is set.
- **A lock around the computation.** BotCommands' cached path holds one `Mutex` per handler while the source runs
  ([`ConstantByKeyAutocompleteCache`](https://github.com/freya022/BotCommands/blob/v3.5.0/BotCommands-core/src/main/kotlin/io/github/freya022/botcommands/internal/commands/application/slash/autocomplete/caches/ConstantByKeyAutocompleteCache.kt)),
  so one slow lookup queues every other request of that handler [19].
- **A small fixed pool** (Kord Extensions) is exhausted by a few blocking sources. Blocking work belongs on
  `Dispatchers.IO`, and the dispatcher's own threads must never be the ones a source blocks.
- **JDA throws** above 25 entries or for a label outside 1 to 100 characters. One long stored name would then lose the
  whole list unless the dispatcher trims first.
- **Casting a half-typed value.** A number option's focused text need not be a number; JDA's `getAsLong` or
  `getAsDouble` on it throws.
- **Trusting the suggestion.** The value sent with the command is whatever the person left in the field.
- **A required earlier option with length limits** made Discord reject the request before the bot saw it (2022; closed
  by Discord, with one later report that it persisted) [18].
- **Logging what was typed.** BotCommands puts the focused value into its error message. Log the path and the option
  only.

## 6. Recommendation for this repo

### Declaration

A source is part of the option's immutable definition, passed to the option's factory (as a parameter or inside its
block, whichever shape the options take). Both definition styles make options through the factories, so both get it
with no second mechanism, and a ready-made part carries its sources with it.

```kotlin
public class Suggestion<out W : Any>(public val label: String, public val value: W) // W: String, Long or Double
public typealias SuggestionSource<W> = suspend SuggestionContext.() -> Result<List<Suggestion<W>>>
```

- `W` is what Discord sends back, not the option's parsed type: an option over text takes `Suggestion<String>`.
  Factories for entity, yes-or-no and attachment options have no parameter for a source, so asking for one does not
  compile. A text or number option given both choices and a source is a validator violation.
- The function type matches the handler's `suspend CommandContext.() -> Unit`, and `Result` matches the storage ports,
  so `store.read().map { ... }` is a whole source. The dispatcher also wraps the call in `suspendCatching`, so a thrown
  exception is a failure and not a crash.
- Not used: a registry keyed by path and option (strings that a rename breaks, and a second thing to validate), and a
  per-leaf hook that switches on the focused name (every leaf rewrites the switch, and a reusable option cannot bring
  its source).

### What the source receives

`SuggestionContext` is a separate interface from `CommandContext`, without `reply`, `defer` or bound options:

- `typed`, the focused text as it is;
- the leaf's path, the invoker, the server (or none) and the channel, as `CommandContext` names them, and the same read
  ports;
- `filled(key): Result<T>` for another option: a failure when it is not filled, does not parse, or needs resolved data
  that Discord does not send. A type that can be built from an id alone succeeds.

Implementing it takes the same opt-in as `CommandContext`.

### The dispatcher's path

The JDA listener only translates `CommandAutoCompleteInteractionEvent` into a request and the answer into
`replyChoices(...).queue(...)`. Between the two is a JDA-free function, run in its own coroutine per request:

1. Mark the arrival. Find the leaf by path and the option by name. Unknown, or no source: empty.
2. Ask everything that would refuse this invocation in this place: the plugin's switch, the server or direct-message
   requirement, and the access decision ([`command-access.md`](command-access.md)). Refused: empty. The cooldown is
   neither read nor used: it limits how often a command runs and hides nothing.
3. Run the source. Steps 2 and 3 share one cut-off from the mark, 2 seconds by default, a parameter of the dispatcher
   on the injected monotonic time source. Await the source's `Deferred` under the timeout and cancel it on expiry (F6).
4. Failed or late: empty, and a named event with the path, the option and the cause, without the typed text. A source
   that is cut off gives nothing: partial answers would need a `Flow` or an emitting builder for no planned source.
5. Success: keep the first 25 in the source's order; shorten a long label; drop a blank label and a blank or over-long
   value (shortening a value changes it); log what was dropped once.
6. Reply once. An unknown-interaction refusal of the reply is logged quietly.

Nothing is shown through `CommandMessages`: a suggestion list has no place for a refusal.

A rule finer than the command (whose value may be seen, which rows belong to the invoker) stays with the source, which
has the invoker and the server. The library's own sources over people's data apply it, and the KDoc of
`SuggestionSource` says so.

### Matching, caching, fixed lists

- One pure helper over a list, ignoring case: entries that start with the typed text, then entries that contain it,
  each in their given order; an empty text keeps everything. No closeness ranking: the planned lists are short, and a
  source that queries a store filters there anyway.
- No library cache and no cancellation of a person's older request. Both can be added later without changing a source's
  signature.
- A list fixed at start-up with at most 25 entries uses choices, which Discord enforces and the typed parser checks.
  A longer one, or one that depends on the server, uses suggestions.

### Testing

The unpublished fixtures drive the same JDA-free function: path, option, typed text, filled values, invoker and server
in; the offered list and what happened (answered, refused, no source, failed, late) out. The cut-off is tested on
virtual time in the component set. Cases that matter: a refused invoker gets an empty list and the source is not called;
a source that hangs, throws or returns 30 entries; a missing other option.

### Tier

The declaration, `Suggestion` and `SuggestionContext` are what the command model is for, so they are recommended as
Stable Core at `1.0.0`, proven first by the `feeds` and `admin` commands. See Gaps.

## 7. Load-bearing claims

1. "autocomplete? \*\* | boolean | If autocomplete interactions are enabled for this option | `STRING`, `INTEGER`,
   `NUMBER`" and "`autocomplete` may not be set to true if `choices` are present."
   [Application commands](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/interactions/application-commands.mdx),
   commit `391bea7`, 2026-12-23.
2. "Your application will receive partial data for any existing user input, as long as that input passes client-side
   validation. For example, you may receive partial strings, but not invalid numbers." and "This is a special case where
   options that are otherwise required might not be present, due to the user not having filled them yet." Same page,
   "Autocomplete".
3. "This validation is **client-side only**." Same page, "Autocomplete".
4. "unfocused options will only be sent in autocomplete if their input is valid" (and, of the focused one, "This is
   intentional. Autocomplete sends you the user input (which is a string).").
   [discord-api-docs issue #4338](https://github.com/discord/discord-api-docs/issues/4338), 2022-01-13.
5. "autocomplete choices (max of 25 choices)"
   ([receiving and responding](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/interactions/receiving-and-responding.mdx),
   "Autocomplete"); "1-100 character choice name" and "Value for the choice, up to 100 characters if string"
   (application commands, choice structure). Commit `391bea7`.
6. "Options using `autocomplete` are not confined to only use choices given by the application." Application commands,
   commit `391bea7`.
7. "you **must send an initial response within 3 seconds of receiving the event**. If the 3 second deadline is exceeded,
   the token will be invalidated." Receiving and responding, commit `391bea7`.
8. "You cannot defer the response to an autocomplete interaction." and "Discord does not send the respective full
   objects for these methods until the slash command is completed."
   [discord.js guide, autocomplete](https://github.com/discordjs/guide/blob/main/guide/slash-commands/autocomplete.md),
   read 2026-12-28.
9. "Discord does not send the resolved data as well, so this means that certain fields end up just as IDs rather than
   the resolved data."
   [discord.py `Namespace`](https://github.com/Rapptz/discord.py/blob/v2.7.1/discord/app_commands/namespace.py), v2.7.1.
10. "finally fixed this! editing other options now invalidates the autocomplete cache." and "out on desktop/web, coming
    to mobile next week". [discord-api-docs issue #4804](https://github.com/discord/discord-api-docs/issues/4804),
    2026-10-02.
11. The iOS client "sends an autocomplete request to the bot every 500ms".
    [discord-api-docs issue #4731](https://github.com/discord/discord-api-docs/issues/4731), 2022-03-31.
12. "Cannot enable auto-complete for options with choices"; `MAX_CHOICES = 25`; "If more than
    {@value OptionData#MAX_CHOICES} choices are added"; "Discord does not do any validation for auto-complete queries."
    [`OptionData`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/interactions/commands/build/OptionData.java),
    [`IAutoCompleteCallback`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/interactions/callbacks/IAutoCompleteCallback.java),
    [`AutoCompleteQuery`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/interactions/AutoCompleteQuery.java),
    JDA v6.7.0.
13. `this.member = interactionEntityBuilder.createMember(guild, data.getObject("member"));`
    [`InteractionImpl`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/interactions/InteractionImpl.java),
    v6.7.0.
14. "[withTimeout] will not automatically stop all code inside it from being executed once the timeout gets triggered.
    It only cancels the running [block], but it's up to the [block] to notice that it was cancelled"
    [`Timeout.kt`](https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-core/common/src/Timeout.kt),
    kotlinx.coroutines 1.11.0.
15. "Acknowledge interactions after the message request was validated and queued".
    [JDA v6.8.0 release notes](https://github.com/discord-jda/JDA/releases/tag/v6.8.0).
16. "Parent :func:`checks <check>` are ignored within an autocomplete. However, checks can be added to the autocomplete
    callback and the ones added will be called. If the checks fail for any reason then an empty list is sent as the
    interaction response."
    [`Command.autocomplete`](https://github.com/Rapptz/discord.py/blob/v2.7.1/discord/app_commands/commands.py),
    v2.7.1.
17. "You can also use {@link #replyChoices(Command.Choice...)} without parameters to acknowledge the interaction with 0
    choices." `IAutoCompleteCallback`, JDA v6.7.0 (link in 12).
18. "Auto-complete requests will return a 400 for the user (showing \"Loading options failed\")" and "and won't even be
    requested from the bot." [discord-api-docs issue #5413](https://github.com/discord/discord-api-docs/issues/5413),
    2022.
19. `return lock.withLock { cache.getIfPresent(compositeKey) ?: withTimeout(1.minutes) { ... } }`
    `ConstantByKeyAutocompleteCache.retrieveAndCall`, BotCommands v3.5.0 (link in §5).

## 8. Gaps

- **What the client shows for a late answer** is not documented, and whether it asks again is unknown. "Loading options
  failed" is on record for a rejected request (18), not for a timeout.
- **How often the client asks** has no documented figure. The one measurement is from 2022 and one platform (11). The
  number of requests per command line is unbounded for design purposes.
- **Whether the client caches an empty list** given after a failure or a timeout, so that the same text shows nothing
  until the command line is started again. Only a source comment in interactions.py says answers are cached even then.
  An empty answer is still recommended, because a request is to be answered in time.
- **The mobile client's cache fix** was announced on 2026-10-02 and not confirmed here.
- **The member in the payload** is read from JDA's code (13), not observed on a live request. That its permissions
  suffice for the access decision is for [`command-access.md`](command-access.md).
- **The 2-second cut-off** is a margin chosen to match the acknowledgement deadline. No round-trip time was measured.
- **The tier** rests on consumers that are planned and not yet built. Under the tier rules a seam no consumer has built
  against can be argued to be Experimental; which applies at `1.0.0` is open.
- **Trackers** of the six frameworks were not searched exhaustively for reports of suggestions reaching people who may
  not run the command; the finding in F5 rests on their code and documentation.
- **Kord Extensions** was read from its published 2.6.0 sources jar, not from its repository.
