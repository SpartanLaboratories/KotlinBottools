# Channel reservation: can a command reserve a channel on today's Discord?

Read and checked on 2026-12-28. Discord's documentation is cited at
[`discord/discord-api-docs` @ `391bea7`](https://github.com/discord/discord-api-docs/tree/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers)
(2026-12-23).

## 1. Question

Can a command reserve a server channel, so that its subcommands are typed there without the command's name, and what
may a reservation change? An answer asks no bot to hold a privileged intent (a part that needs `MESSAGE_CONTENT` is
optional and switches off), outlives a restart through the storage ports and is erased with the server's data, leaves
the typed parser a pure function, works for both styles of defining a command, and puts reserving under the same
decision on who may run a command as any other change to a server. What works in mention mode alone is either worth
having or is not offered.

## 2. Bottom line

- **A sound reservation exists, and it is narrow:** a typed-only shorthand in which a message that already reaches the
  bot is read under the reserved group. `@Bot play` means `@Bot music play`, and with the bare prefix switched on
  `!play` means `!music play`. It needs no privileged intent.
- **It cannot do three other things.** It cannot read a message with no mention and no prefix without the app-wide
  `MESSAGE_CONTENT` intent. It cannot make `/play` mean `/music play` in one channel. It cannot make a channel
  exclusive: a bot can refuse only its own commands there, and Discord's per-channel command permissions can be written
  by a server's own people, never with a bot token.
- **Its worth is small.** It saves one word in the typed form, which comes second to slash. A one-word typed alias
  (`play` for `music play`) already gives the same short form in every channel with no storage and no permission, and
  the slash picker has matched partial words since September 2026. Only two things are the reservation's own: a server
  chooses the meaning of a short word per channel, and every subcommand gets it at once.
- **None of the seven projects read implies a command path from the channel.** They bind a feature to a channel either
  by restricting where commands run, or by reading every message there under `MESSAGE_CONTENT`.
- **Recommendation: leave reservation out of the command model and offer aliases.** It can be added later without
  breaking a consumer if the typed parser's inputs can grow. Section 6 gives the one shape that is sound if it is
  carried over now.

## 3. Findings

Tiers: **established** is Discord's own documentation or a language's official guidance; **practice** is what the named
projects visibly do; **inference** is drawn from those and marked as such.

### 3.1 What the old library did

From the code (this repository, `legacy/src/main/kotlin/bottools/`):

- [`ChannelReservingCommand`](../../../../../legacy/src/main/kotlin/bottools/commands/ChannelReservingCommand.kt) adds
  `reserve` and `unreserve`. A reservation lives in `HashMap<Guild, SingleChannelListener>` on the command object: one
  per command and server, lost at restart.
- [`SingleChannelListener`](../../../../../legacy/src/main/kotlin/bottools/main/SingleChannelListener.kt) calls
  `BotListener.ignoreChannel`, so the main listener drops every message of that channel, and reads them itself. Only a
  message that starts with a trigger counts
  ([`BotListener`](../../../../../legacy/src/main/kotlin/bottools/main/BotListener.kt) adds the one trigger, `/`). If
  the first word is the command's own name the arguments are read as usual, otherwise every word is an argument.
- It never read a message without a prefix. What it changed was the implied command path and the exclusion of every
  other command.
- Faults: `reserved[guild]!!` throws when `unreserve` comes first; nothing checks who reserves; two commands can reserve
  one channel and then both answer; nothing handles a deleted channel.
- No command of the old codebases extended it
  ([inventory](../../research/codebase-inventory-and-fate.md) §3.3).

### 3.2 Message content

- **Established.** `MESSAGE_CONTENT` is granted to the application, not to a channel: it "controls data within message
  objects everywhere" (claim 1). No per-channel grant appears in the documentation or in its change log from June 2026
  to 2026-12-23.
- **Established.** Without it, content arrives for the bot's own messages, direct messages, messages that mention it,
  replies to its ordinary messages with the reply ping on, and the target of a message command (claim 2; also
  [platform rules](../../research/discord-platform-rules.md) §3.4). A reply that pings is therefore the only message in
  a server that can carry content with no typed mention or prefix. Such replies are ordinary conversation, so reading
  them as commands would answer conversation with "unknown command" (inference).
- **Established.** Under 10,000 users the intent is a portal toggle; from 10,000 it needs a reviewed application, and a
  request may be denied when the use "can be accomplished through interactions or other means without privileged
  intents" (claims 3 and 4). Discord names slash commands as the replacement for text commands (claim 5).
- **Inference.** An application that asked for the intent in order to read `play` without a prefix would be asking for
  something `/music play` does, which is the denial ground above.

### 3.3 The slash form

- **Established.** Commands are registered globally or for one server, never for a channel (claim 17). A reservation
  cannot shorten a slash command in one channel.
- **Established.** A command's permissions can allow or disallow it per channel, and a channel's setting covers its
  threads (claims 6 and 7). Writing them needs a Bearer token of a person with Manage Server and Manage Roles; a bot
  token is refused (claim 8). Members with Administrator can use every command regardless (claim 9). This is a
  restriction of where a command runs, the opposite of implying a command from a channel, and typed messages do not pass
  through it.
- **Inference.** Those permissions are keyed by a command's id and a subcommand has none, so they apply to a top-level
  command as a whole.
- **Established.** The picker matches partial words: "type `/r a` to find `/role add`" (claim 10). A person who wants a
  short way to `/music play` has one without any reservation.
- **Inference.** A thread in place of a channel changes nothing: a thread has no commands of its own, takes its parent's
  command permissions, and message content in it falls under the same intent.

### 3.4 What exclusivity would amount to

- **Inference.** The runtime sees the channel of every interaction and message, so it could refuse its own other
  commands in a reserved channel, in both forms, with no intent. It could not hide them from the picker, stop other
  bots, or stop conversation. Discord's own per-channel command permissions hide them as well (claim 9 gives the
  exception), and a server's administrators already hold that control.
- The old exclusion also made the general help unreachable in the channel. A rebuilt one would block the built-in
  `help` and `privacy` commands there unless it listed exceptions.

### 3.5 A short word without a reservation

- **Current state of the design.** Typed-only aliases map tokens to a command path, a single top-level word included
  (parent design, [§7.1](../../architecture.md), `AliasTable`: `setid` for `dota link set`). An application that wants
  `@Bot play` declares the alias `play` for `music play`.
- **Inference.** What an alias cannot do: give one word different meanings in different channels (`start` for a trivia
  game in one and a card game in another), let a server choose, or cover all subcommands of a group without one
  declaration each.

## 4. How comparable projects do it

Read from source at the commits shown.

| Project | How a channel is bound | Message content |
|---|---|---|
| [Lavamusic](https://github.com/bongodevs/lavamusic/tree/32e5f73727f1d9f038795806188d7d992e608b4f) (2026-10-23) | `setup create` makes a song-request channel with a panel of buttons; [`MessageCreate.run`](https://github.com/bongodevs/lavamusic/blob/32e5f73727f1d9f038795806188d7d992e608b4f/src/events/client/MessageCreate.ts) sends every message of that channel to [`SetupSystem.run`](https://github.com/bongodevs/lavamusic/blob/32e5f73727f1d9f038795806188d7d992e608b4f/src/events/client/SetupSystem.ts) as a song query. [`ChannelDelete.run`](https://github.com/bongodevs/lavamusic/blob/32e5f73727f1d9f038795806188d7d992e608b4f/src/events/client/ChannelDelete.ts) deletes the stored setup | Required (claim 11) |
| [Countr](https://github.com/countr/countr/tree/0950460559e097427fc312f4fdc378e4297e3fd7) (2026-12-27) | `/channels link` stores a counting channel; its [`messageCreate` handler](https://github.com/countr/countr/blob/0950460559e097427fc312f4fdc378e4297e3fd7/src/index.ts) reads every message of it, and reads mention commands elsewhere | Required (claim 12) |
| [JMusicBot](https://github.com/jagrosh/MusicBot/tree/859e5c5862decf433f8face5eaca3372d7d27b22) (2024-08-12) | `settc <channel>` restricts music commands to one channel ([`SettcCmd`](https://github.com/jagrosh/MusicBot/blob/859e5c5862decf433f8face5eaca3372d7d27b22/src/main/java/com/jagrosh/jmusicbot/commands/admin/SettcCmd.java)); elsewhere [`MusicCommand.execute`](https://github.com/jagrosh/MusicBot/blob/859e5c5862decf433f8face5eaca3372d7d27b22/src/main/java/com/jagrosh/jmusicbot/commands/MusicCommand.java) refuses by direct message | Not needed for the restriction itself |
| [YAGPDB](https://help.yagpdb.xyz/docs/core/command-settings/) (help page, read 2026-12-28) | Per-channel and per-category overrides that enable, disable or restrict commands. Built-in text commands were discontinued: slash, or a mention (claim 13) | Kept for moderation and custom commands |
| [Red-DiscordBot](https://github.com/Cog-Creators/Red-DiscordBot/blob/e508fe8bb1c9345d6ed835450960e9631fdb3e66/redbot/core/bot.py) (2026-12-27) | Ignored channels; `ignored_channel_or_guild` checks a thread's parent channel | Declared by default |
| [JDA-Chewtils](https://github.com/Chew/JDA-Chewtils/blob/db6eaa55e11fa2162e1d66e3df2e0de5bc28fb1f/command/src/main/java/com/jagrosh/jdautilities/command/Command.java) (2025-12-17) | `Command.isAllowed(TextChannel)` reads tags such as `{-name}` in the channel's topic: restriction with no storage | Not needed for the restriction itself |
| [discord.py](https://github.com/Rapptz/discord.py/blob/v2.7.1/discord/ext/commands/bot.py) 2.7.1 | `command_prefix` may be a callable on the message, so a channel could be given an empty prefix; the library warns against that in servers (claim 14) | Required for an empty prefix |

**Practice.** Binding by restriction is common (four of these). Binding by reading everything exists where the feature
is the text itself (a query, a number), and both bots that do it declare the intent. A short form for a command is a
matter of prefix and alias. None of these keeps a mention-mode path shorthand per channel.

## 5. Pitfalls & regrets

- **A short word changes meaning silently.** If the reserved group is tried first, it hides top-level commands (the old
  behaviour, `help` included). If top-level names are tried first, a command added by a later release or plugin takes a
  word away from the reserved channel. Only a start-up check on the two sets of names closes this.
- **Unprefixed reading** turns every sentence into a command attempt. discord.py's documentation says an empty prefix
  "should be avoided in servers, as it's likely to cause performance issues and unintended command invocations"
  (claim 14).
- **Stored bindings outlive what they point at:** a deleted channel, a renamed or removed command. Lavamusic deletes its
  setup on the channel-delete event; an event missed while the bot is offline still leaves a row.
- **Promising exclusivity** that the bot cannot give: the picker still lists other commands, and other bots still answer.
- **Prefix commands as a primary interface** are what Discord has steered away from; YAGPDB discontinued typed prefix
  triggers for its built-in commands for that reason (claim 13).
- **Extending a released parser** by adding a parameter, even one with a default, breaks binary compatibility
  (claim 15).

## 6. Recommendation for this repo

**Do not build channel reservation into the command model. Give short forms through typed aliases.** The reservation
is soundly buildable, but what it adds over an alias (a per-channel, server-chosen meaning) applies to the second-choice
form only, and costs two public subcommands, a parser input, a stored row, a precedence rule, a validator rule and
cleanup, all kept compatible after `1.0.0`. This is a judgement about worth, not about feasibility.

One thing to do now so that it stays additive: if the typed parser is public, give its inputs as a type that can gain a
member, not as positional parameters (claim 15).

**If it is carried over, this is the shape to build.**

- **Effect:** typed only. Canonical paths and aliases resolve first; only a first word that names none is read under the
  reserved group. Every other command, `help` and `privacy` keep working. The slash form is unchanged.
- **Not included:** unprefixed messages, and refusing other commands. A deployment that wants a channel kept for one
  command uses Discord's command permissions.
- **Declaration:** one ready-made part added to a top-level group, usable from both styles, which adds
  `reserve [channel]` and `unreserve [channel]` and thereby marks the group reservable. A leaf or a menu cannot be
  reserved, since every word after the mention would become its argument.
- **Validator:** a reservable group whose subcommand name (or group name) is also a top-level name or the first word of
  an alias fails start-up.
- **Parser:** stays pure; it takes the channel's implied group path, or none, as an input that the runtime looks up.
- **Storage:** one `PluginKvStore` entry per channel, owner `KvOwner.Guild`, the key the channel id, the value the
  group's name, all under one namespace the library owns so that the lookup is one exact-key `read`, made only for a
  message that already matched a trigger. One command per channel, any number of channels per command. `eraseGuild`
  removes it. A stored name that no command has is ignored.
- **Threads:** a thread takes its parent's reservation unless it has its own, as Discord's command permissions and Red
  do.
- **Who may reserve:** `reserve` and `unreserve` declare what a change to a server's setting declares; the decision
  itself is [command access](command-access.md).
- **Lost channels:** the runtime removes the row on the channel-delete event. A row that stays is inert, because ids
  are unique (claim 16), and `unreserve`'s channel option clears it. A channel the bot cannot see sends it nothing.
- **Reply wording:** the confirmation names the typed short form (`@Bot play`), never `/play`.

**Rejected:** the old behaviour as it was (exclusive, reserved-first), because it hides general commands and Discord
already offers per-channel restriction; a prefixless reserved channel, because it rests on an app-wide privileged intent
that review may refuse for a feature slash commands cover.

## 7. Load-bearing claims

`D` is `https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers` (commit
of 2026-12-23).

1. "Unlike the other two, this isn't tied to specific events. Instead, it controls data within message objects
   everywhere." ([`D/gateway/you-might-not-need-a-privileged-intent.mdx`](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/gateway/you-might-not-need-a-privileged-intent.mdx), "The Three Privileged Intents")
2. "The Message Content intent is **not** needed for your app to access message content in these situations: -
   **Messages your app sends** - **Direct Messages sent to your app** - **Messages that @mention your app** - **Replies
   to your app's messages.** Note: this applies to replies sent using Discord's reply feature to a regular bot message
   (not an interaction response) and the user has "ping on reply" enabled." (same file, "Exceptions")
3. "If your app has fewer than 10,000 users, you can continue accessing Privileged Intents by toggling them on in the
   Developer Portal. **Once your app reaches 10,000 users, you'll need to apply for Privileged Intent access**."
   ([`D/change-log.mdx`](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/change-log.mdx), 2026-06-10)
4. "Requests may be denied when the information provided in your submission does not demonstrate that the stated use
   case requires access (e.g., can be accomplished through interactions or other means without privileged intents)"
   ([`D/gateway/getting-started-with-privileged-intent-review.mdx`](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/gateway/getting-started-with-privileged-intent-review.mdx), "My intent application was denied")
5. "**Text commands to slash commands**: This is the most common reason developers request the Message Content
   privileged intent." and slash commands "are the recommended replacement and don't require any privileged intents."
   (same file)
6. "Application command permissions allow your app to enable or disable commands for up to 100 users, roles, and
   channels within a guild."
   ([`D/interactions/application-commands.mdx`](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/interactions/application-commands.mdx), "Permissions")
7. "any command permissions for a channel will apply to the threads it contains." (same file)
8. "Command permissions can only be updated using a [Bearer token](/developers/topics/oauth2#client-credentials-grant).
   Authenticating with a bot token will result in an error." (same file)
9. "If you don't have permission to use a command, it will not show up in the command picker. Members with the
   Administrator permission can use all commands." (same file)
10. "Command autocomplete now has fuzzy search, so you can skip letters or type `/r a` to find `/role add`"
    (`D/change-log.mdx`, 2026-09-11)
11. `intents: [Guilds, GuildMessages, MessageContent, GuildVoiceStates],`
    ([`src/LavaClient.ts`](https://github.com/bongodevs/lavamusic/blob/32e5f73727f1d9f038795806188d7d992e608b4f/src/LavaClient.ts), 2026-10-23)
12. `IntentsBitField.Flags.MessageContent,` and `if (countingChannel) return countingHandler(message, document,
    countingChannel);`
    ([`src/index.ts`](https://github.com/countr/countr/blob/0950460559e097427fc312f4fdc378e4297e3fd7/src/index.ts), 2026-12-27)
13. "This change is driven by Discord’s message content access policy. Scanning every message in a server just to spot a
    leading - is a broad permission, and YAGPDB should only use that access for features that genuinely need it, such as
    moderation and custom commands."
    ([YAGPDB help, "Text Commands Have Been Discontinued"](https://help.yagpdb.xyz/docs/core/command-settings/), undated, read 2026-12-28)
14. "An empty string as the prefix always matches, enabling prefix-less command invocation. While this may be useful in
    DMs it should be avoided in servers, as it's likely to cause performance issues and unintended command invocations."
    ([`discord/ext/commands/bot.py`](https://github.com/Rapptz/discord.py/blob/v2.7.1/discord/ext/commands/bot.py), discord.py 2.7.1)
15. "Adding non-default arguments to a public API breaks both binary and source compatibility, as users are required to
    provide more information on an invocation than before. However, even adding default arguments can break
    compatibility."
    ([Kotlin, backward-compatibility guidelines](https://kotlinlang.org/docs/api-guidelines-backward-compatibility.html), read 2026-12-28)
16. "These IDs are guaranteed to be unique across all of Discord, except in some unique scenarios in which child objects
    share their parent's ID."
    ([`D/reference.mdx`](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/reference.mdx), "Snowflakes")
17. "Commands can be scoped either globally or to a specific guild."
    ([`D/interactions/application-commands.mdx`](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/interactions/application-commands.mdx))

## 8. Gaps

- **Whether the picker finds `/music play` from `/play` alone** was not established. Discord's example matches the start
  of each part (`/r a`), and no client was tried. If it does not, a slash invoker types one or two more letters; a
  reservation would not change the slash form either way.
- **Discord publishes no approved or refused example about a feature bound to one channel.** The current review guide
  gives only the general denial ground. The documentation still links a message-content review policy article
  (`5324827539479`) that the Help Centre now answers as not found, and no archived copy was read. That a request for
  unprefixed reading in a reserved channel would be refused is inference.
- **Demand is unknown.** No old command used the reservation, and nothing planned asks for it.
- **The survey is small:** seven projects, chosen as likely to bind features to channels. That none implies a command
  path from a channel is not proof that no bot does.
- **That command permissions cannot target a subcommand** is inferred from the endpoint being keyed by command id.
