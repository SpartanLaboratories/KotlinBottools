# What makes a component's id safe to route by, and who may use a component?

## 1. Question

How is a button's or select menu's `custom_id` built, checked and read so that a click reaches the right route after a
restart, and who may press it?

An answer meets these requirements:

- it covers buttons and every kind of select menu of JDA 6.7.0;
- routes are registered at start-up, an id no route knows is answered with "expired", and nothing a restart may not
  lose is held in memory;
- the id is the route and an escaped key within Discord's 100 characters, state that does not fit is stored under a
  short id through `PluginKvStore`, and the codec is a pure function that refuses an id over the limit when it encodes;
- a component's context is made for each event and shares the reply surface;
- nothing a person should not see is readable from an id;
- forms are not built and are not ruled out.

## 2. Bottom line

- **Treat the id as input that the sender controls.** Discord documents no check that a click's `custom_id` belongs to
  the message. Route a click only when the interaction's message is the bot's own and holds an enabled component with
  exactly that id and of that kind. That message comes from Discord, not from the person's client, so this binds the id
  to what the bot posted without a signature or a secret. Check selected values against the same component.
- **Grammar:** `b1:<route>:<owner>:<server>[:<part>]*`, with `\` and `:` escaped inside parts, `owner` and `server` as
  base-36 snowflakes or empty, the route at most 32 characters, and the total at most 100 code points (what JDA counts).
  Refuse unpaired surrogates and U+0000. With every field at its longest, 36 characters remain for one part.
- **Who may use it is declared on the route, never carried by the id:** a required audience (`Invoker` or `Anyone`, no
  default) and the same access declaration and decision a command has, both evaluated for the person who clicks, when
  they click. The id carries only whose component it is. Every refusal is a new private reply, never an edit.
- **State:** in the parts or the select's option values first; then in `PluginKvStore` under a random 22-character id,
  with the expiry in the value and `remove` as the claim of a one-time action. No in-memory waits.
- **Acknowledgement:** a component's deferral is the silent deferred update. A route that may later open a form cannot
  defer first, so the three modes apply to routes as they do to leaves.

## 3. Findings

Tiers: **standard** (the platform's own documentation or code), **common practice** (several mature projects),
**one source** (one opinion or one project), **inference** (reasoned from the sources named).

### 3.1 What Discord says about `custom_id`

- F1 (standard). 1 to 100 characters, unique among the components of one message, returned in the interaction.
  [Component reference](https://github.com/discord/discord-api-docs/blob/fd75e22e8c327f60c3ceaa366878c8b223043142/developers/components/reference.mdx),
  commit `fd75e22`; the same text stands at `391bea7` (2026-12-23). The newer layout changes nothing for `custom_id`:
  components nest in sections and containers, up to 40 per message, and each also has a numeric `id`, which is a
  different field.
- F2 (standard). The kinds in a message are Button, String Select, User Select, Role Select, Mentionable Select and
  Channel Select. A row holds up to five buttons or one select. A string select has at most 25 options, each `value` at
  most 100 characters, so option values are a second place for state. Same page.
- F3 (common practice). A repeated id gets the whole message refused. A bot's pager whose active tab and back button
  had one id was refused with `COMPONENT_CUSTOM_ID_DUPLICATED`
  ([otr-web #872](https://github.com/osu-tournament-rating/otr-web/pull/872), 2026-09). JDA 6.7.0 has no check of its
  own for this when a message is built (searched `api/utils/messages`, the action row and component tree classes).
- F4 (one source, and in code the standard for JDA). The documentation says "characters" and no more. A member of the
  documentation repository wrote that the API counts code points
  ([#1315](https://github.com/discord/discord-api-docs/issues/1315), 2020-01-23). JDA counts code points
  ([`Checks.notLonger`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/utils/Checks.java)
  through `Helpers.codePointLength`), as this repository's `StoredText.requireKey` does. Discord.Net counts UTF-16 units
  ([`ButtonBuilder.CustomId`](https://github.com/discord-net/Discord.Net/blob/3.20.2/src/Discord.Net.Core/Entities/Interactions/MessageComponents/Builders/ButtonBuilder.cs)),
  which is stricter outside the Basic Multilingual Plane.
- F5 (standard). An unpaired surrogate in a `custom_id` makes Discord answer 500, not 400
  ([#6561](https://github.com/discord/discord-api-docs/issues/6561), open since 2023-12-04).

### 3.2 Who can read an id, and who can send one

- F6 (standard). The id is part of the message object. Another application holding the message-content intent reads the
  `components` of messages it did not send
  ([gateway, message content intent](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/events/gateway.mdx),
  2026-12-23).
- F7 (inference). Everyone who can see a message therefore has its ids. An ephemeral message is seen by one person.
- F8 (one source: unofficial documentation of the client's API). The client sends the interaction itself: the channel
  id, the message id, the component's type, its `custom_id` and any selected values
  ([Create Interaction](https://github.com/discord-userdoccers/discord-userdoccers/blob/93e0b434587703f57042653e46ba6461bff6f2ff/pages/interactions/receiving-and-responding.mdx),
  2026-12-17). It sends no message body.
- F9 (not established either way). No Discord document says the server compares a sent `custom_id` or value with the
  message. Some clicks are refused to the client with `COMPONENT_VALIDATION_FAILED`
  ([#5943](https://github.com/discord/discord-api-docs/issues/5943), open since 2023-02-19), so something is checked,
  but what is not stated. One library says ids "can be modified by users"
  ([data-custom-id](https://github.com/iamtheyammer/data-custom-id), undated).
- F10 (standard). Nothing documented limits who may press a component: `USE_APPLICATION_COMMANDS` is described for
  commands alone
  ([permissions](https://github.com/discord/discord-api-docs/blob/fd75e22e8c327f60c3ceaa366878c8b223043142/developers/topics/permissions.mdx)).
  Restricting who may run a command does not restrict who may press the buttons its reply left in a channel.

### 3.3 What JDA 6.7.0 gives

- F11 (standard). Three events cover the six kinds: `ButtonInteractionEvent`, `StringSelectInteractionEvent` and
  `EntitySelectInteractionEvent`. An entity select has `SelectTarget.USER`, `ROLE` and `CHANNEL`; a mentionable menu is
  user and role together.
  ([`InteractionCreateHandler`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/handle/InteractionCreateHandler.java))
- F12 (standard). JDA fires the event without requiring the id to be on the message. It looks the component up in the
  message's component tree (nested sections and containers included) and keeps `null` when there is none, behind a
  getter annotated `@Nonnull`
  ([`ButtonInteractionImpl`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/interactions/components/buttons/ButtonInteractionImpl.java)).
  On a select event `getComponentType()` then dereferences that `null`
  ([`SelectMenuInteractionImpl`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/interactions/components/selections/SelectMenuInteractionImpl.java)).
  JDA [6.8.0](https://github.com/discord-jda/JDA/compare/v6.7.0...v6.8.0) leaves these classes as they are.
- F13 (standard). `message` itself can be `null` when the payload holds only the message's id and flags, which JDA's
  source says of ephemeral messages
  ([`ComponentInteractionImpl`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/interactions/components/ComponentInteractionImpl.java)).
- F14 (standard). `StringSelectInteraction.getValues()` returns the raw texts, unchecked. An entity select's
  `getMentions()` builds entities from the interaction's resolved data and drops an id that has none; roles and channels
  come back empty outside a server
  ([`SelectMenuMentions`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/interactions/components/selections/SelectMenuMentions.java)).
  A role, channel or mentionable menu is therefore of no use in a direct message.

### 3.4 Answering a component

- F15 (standard). A component allows a new reply (4), a deferred reply (5), a deferred update with no loading state (6),
  an update of its message (7) and a form (9), once
  ([response types](https://github.com/discord/discord-api-docs/blob/fd75e22e8c327f60c3ceaa366878c8b223043142/developers/interactions/receiving-and-responding.mdx)),
  within 3 seconds.
- F16 (standard, then inference). After `deferEdit` the component's message is the hook's "original"
  ([`IMessageEditCallback`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/interactions/callbacks/IMessageEditCallback.java)).
  The documented rule that a follow-up takes the deferral's visibility names the deferred reply (5) alone. Inferred: a
  follow-up after a deferred update is a new message and chooses its own visibility, so a component's deferral needs no
  declared visibility. A live check settles it.

## 4. How comparable projects do it

| Project | Where state lives | Who may use it, by default | A click nothing knows |
|---|---|---|---|
| BotCommands 3.5.0 | In a database; the id is `BotCommands-Components-<number>`. "Ephemeral" components are removed at start-up | Anyone, unless constraints name users, roles or permissions (any one is enough) | A private "expired" reply for its own id format; other ids are ignored |
| discord.py 2.7.1 | In the id, matched by a `DynamicItem` regular expression; or callbacks in memory for a `View` | Anyone: `interaction_check` returns `True` | Nothing answers it |
| Discord.Net 3.20.2 | In the id, captured by `*` wildcards or a regular expression | Preconditions, where a handler declares them | Reported by the interaction service, not answered |

- BotCommands keeps constraints, single use and timeouts beside each component:
  [`InteractionConstraints`](https://github.com/freya022/BotCommands/blob/v3.5.0/BotCommands-core/src/main/kotlin/io/github/freya022/botcommands/api/components/data/InteractionConstraints.kt)
  (`addUserIds`, `addRoleIds`, `addPermissions`),
  [`IUniqueComponent.singleUse`](https://github.com/freya022/BotCommands/blob/v3.5.0/BotCommands-core/src/main/kotlin/io/github/freya022/botcommands/api/components/builder/IUniqueComponent.kt),
  [`ITimeoutableComponent`](https://github.com/freya022/BotCommands/blob/v3.5.0/BotCommands-core/src/main/kotlin/io/github/freya022/botcommands/api/components/builder/ITimeoutableComponent.kt),
  and
  [`ComponentsListener.handleComponent`](https://github.com/freya022/BotCommands/blob/v3.5.0/BotCommands-core/src/main/kotlin/io/github/freya022/botcommands/internal/components/controller/ComponentsListener.kt).
  Its stored row is what a forged number cannot change; the price is a database for every button.
- discord.py builds a dynamic item only when the interaction's message holds a component of that type with that id
  ([`ViewStore.schedule_dynamic_item_call`](https://github.com/Rapptz/discord.py/blob/v2.7.1/discord/ui/view.py)),
  which is the check recommended here. The same file starts every template that matches an id
  (`dispatch_dynamic_items`), so two overlapping templates both run.
- Discord.Net states patterns such as `player:*,*` and passes the captured texts as parameters
  ([guide](https://github.com/discord-net/Discord.Net/blob/3.20.2/docs/guides/int_framework/intro.md),
  [`ComponentInteractionAttribute`](https://github.com/discord-net/Discord.Net/blob/3.20.2/src/Discord.Net.Interactions/Attributes/Commands/ComponentInteractionAttribute.cs)).
- Discord.Net logs an unknown id at debug level and raises its executed event with the failure
  ([`InteractionService.ExecuteComponentCommandAsync`](https://github.com/discord-net/Discord.Net/blob/3.20.2/src/Discord.Net.Interactions/InteractionService.cs));
  the person sees Discord's own failure notice.
- DIH4JDA and Kord Extensions are on record in
  [`command-framework-prior-art.md`](../../research/command-framework-prior-art.md) §3 F10 and §5.
- Ids that outgrow the limit are an ordinary fault: one bot's settings button reached 107 characters with a UUID in it
  and threw when rendered, until the UUID was packed to base64url
  ([tzurot #2508](https://github.com/lbds137/tzurot/pull/2508), 2026-09-24).

## 5. Pitfalls & regrets

- **The id decides the restriction.** If an empty owner field means "anyone", a changed id removes the restriction.
  Declare the restriction on the route and fail when the id lacks what the route needs.
- **Two controls, one target, one id.** "First" and "previous" on page 2 encode the same page; Discord refuses the
  message (F3). Put the control's name in the parts, and refuse a message with a repeated id before sending it.
- **Joining and splitting on a separator** without escaping corrupts routing (the prior-art file, §5).
- **Lone surrogates from cutting a text to length** give a 500 (F5). Cut by code points, and refuse at encode.
- **Reading `event.component` as non-null**, or a select event's `componentType`, throws on a mismatched id (F12).
- **A restriction only at post time.** Permissions change, and a button lives as long as its message. Decide at click.
- **Buttons are pressed twice and by many at once.** A route that does something once must claim it in one step, and a
  handler must tolerate concurrent clicks on one message.
- **A stale click.** Once a handler has edited the message, an id from the old layout may no longer be on it, and a
  quick second press can be answered "expired". This is the right outcome for a stale page; it is not a fault.
- **A direct message has no server.** A component sent there (a private reply to a typed command) arrives with no guild
  and no member. The id has to name the server, and the decision has to resolve the person's permissions in it.
- **State kept per component in storage is never deleted by Discord's deleting the message.** `PluginKvStore` has no
  expiry, so stored state needs its own and a sweep.
- **Components V2 is one-way.** A message with that flag takes no `content` or embeds, so an edit of it goes through
  components.

## 6. Recommendation for this repo

### 6.1 The grammar

```
id     = "b1" ":" route ":" owner ":" server *( ":" part )
route  = dot-joined name in NameSyntax, 1..32 characters
owner  = "" | UserId in base 36      (at most 13 characters)
server = "" | GuildId in base 36     (at most 13 characters)
part   = any storable text, with "\" written "\\" and ":" written "\:"
total  = at most 100 code points
```

- `b1` marks the library's ids and the grammar's version. A later grammar takes `b2`, and the decoder keeps reading
  every version a release has written.
- A separator with escaping costs one character per field in the common case. A length prefix costs digits on every
  field and is harder to read in a log; a route of fixed width needs a registry of codes that must never be reused.
- `route` is `<plugin>.<name>`, checked by the `NameSyntax` the module already has, which admits neither `:` nor `\`.
  A second registration of one name fails start-up. Match the whole name exactly: no wildcards and no patterns, so no
  two routes can claim one id.
- `owner` is whose component it is. `server` is filled only where the interaction will not name one, that is in a
  direct message; where both exist and differ, the click is refused.
- Count code points (`codePointCount`), as JDA and `StoredText` do, so the codec and JDA agree on every input. Refuse
  U+0000 and unpaired surrogates.
- The codec is `internal`, pure and table-tested; what is public is a route that returns `Result<String>` for an id. The
  grammar can then change without an ABI change.

Cases for the table: no parts against one empty part; parts holding `:`, `\` and both at a boundary; a trailing lone
`\`; an unknown escape; 100 and 101 code points, with a character outside the Basic Multilingual Plane at the edge; a
lone surrogate; a foreign mark; a missing field; a route over 32; a base-36 field that is not an unsigned 64-bit number;
the largest owner and server together.

An id is readable by everyone who sees its message (F6, F7), so it holds a route name, two snowflakes and what the
message already shows. A secret, an account id or text a person typed that the message does not show goes into storage
under a short id.

Do not sign the ids. A signature needs a secret that outlives restarts, costs a dozen characters and cannot cover the
message's id, which does not exist when the id is written. The message check covers it.

### 6.2 Declaring a route

A route is a typed token from a named factory, one per kind, mirroring how options are declared: `buttonRoute`,
`stringSelectRoute`, `userSelectRoute`, `roleSelectRoute`, `mentionableSelectRoute`, `channelSelectRoute`. The token
both makes the id and receives the click, so no route name is typed twice.

```kotlin
val pickPlace = stringSelectRoute("weather.pick", audience = Audience.Invoker) {
    val value = selected.single()          // List<String>, already checked against the menu
    // ...
}
val id: Result<String> = pickPlace.customId(owner = invoker, parts = emptyList())
```

`selected` is `List<String>` for a string menu, `List<UserId>`, `List<RoleId>` or `List<ChannelId>` for those menus, and
a two-case type (a person or a role) for a mentionable one. These are the core's own ids, so the context stays free of
JDA; the native event remains the way to the entities. A button route has no `selected`. Do not make the route kinds a
public sealed hierarchy that consumers match on: forms add a kind later.

### 6.3 From a click to the handler

1. Decode the id. A wrong shape or mark: "expired".
2. Find the route by name, and require the event's kind to be the route's. Otherwise "expired".
3. Require that the interaction's message was written by the bot itself and holds an enabled component with exactly
   this id and kind. Otherwise "expired". The author check keeps an id copied onto another application's message out.
4. For `Audience.Invoker`, require the owner field and that it is the person clicking. Otherwise a refusal that says the
   control belongs to someone else.
5. Ask the one access decision ([`command-access.md`](command-access.md)) with the route's declaration, for the person
   clicking, in the server from the interaction or the id.
6. For a select, require the values to be distinct, within the menu's minimum and maximum, and, for a string menu,
   among its options.
7. Run the handler.

Steps 1 to 3 and 6 are pure functions over the decoded id and a plain description of the clicked message, which the JDA
adapter fills. That keeps them in the component set.

`Audience` is required on each route and has no default. The three projects in §4 let anyone click unless told
otherwise, which suits a poll and is wrong for a confirmation; making the author say which costs one argument. A game's
"whose turn is it" is state, and the handler's to check.

### 6.4 State and its end

1. **In the parts or the option values** (the default): nothing to store or expire, and it survives restarts. The
   weather step needs no more: each option's `value` holds the place's coordinates and its `label` the name.
2. **In storage**, where it does not fit: one helper over `PluginKvStore`. The part is 16 random bytes as unpadded
   base64url (22 characters). The key's text has a fixed prefix so a sweep can tell these entries apart; the value holds
   the expiry and the payload. A read past the expiry, or of a missing entry, answers "expired". A one-time action calls
   `remove` and goes on only when it returns `true`. The `KvOwner` is chosen by what erasure must reach: the server, or
   the member where the state is about a person. An expiry is required, and the runtime sweeps what has passed.
3. **In memory:** not offered at `1.0.0`. An awaited click is lost at a restart, and neither planned use needs one.
   It can be added later without changing the grammar.

A stateless component lives as long as its message. Where a route must end sooner without storage, the message id's
timestamp gives its age; leave this out until a route needs it.

### 6.5 Acknowledgement, releases and forms

- The modes of a leaf apply to a route. `Automatic` and `Immediate` send the deferred update, which shows nothing;
  `edit` then changes the component's message and `reply` sends a new message with its own visibility (F16). The timer
  is [`acknowledgement-on-a-deadline.md`](acknowledgement-on-a-deadline.md)'s subject.
- "Expired" and every refusal are new private replies, so no one else's view of the message changes.
- Route names, and the meaning of each route's parts, are stored data: they sit on messages for as long as those exist.
  A changed layout takes a new route name, or a handler that reads both. A removed route answers "expired" by itself.
- Forms: a modal's `custom_id` has the same 100 characters, so the codec serves it. A form must be the first response,
  so a route or leaf that opens one is not deferred first. Keep the context able to gain an `openForm` member, and do
  not require a context to have a clicked message, since a command opens forms too.
- Tier: the evidence supports releasing the route factories and `ComponentContext` as Experimental until a shipped
  plugin has been built on them; the weather step can be that proof before `1.0.0`.

## 7. Load-bearing claims

1. `custom_id` length and uniqueness. "Multiple components on the same message must not share the same `custom_id`.
   This field is a string of 1 to 100 characters and can be used flexibly to maintain state or pass through other
   important data."
   [Component reference](https://github.com/discord/discord-api-docs/blob/fd75e22e8c327f60c3ceaa366878c8b223043142/developers/components/reference.mdx),
   commit `fd75e22`.
2. It is returned on a click. "The developer defines this field when sending the component payload, and it is returned
   in the interaction payload sent when a user interacts with the component." Same page and commit.
3. Discord refuses a repeated id. "Discord refused the message with `COMPONENT_CUSTOM_ID_DUPLICATED`."
   [otr-web #872](https://github.com/osu-tournament-rating/otr-web/pull/872), 2026-09-02.
4. Code points. "Our API uses Python 3, so the API calculates length based on the number of codepoints in the string."
   [discord-api-docs #1315](https://github.com/discord/discord-api-docs/issues/1315), 2020-01-23.
5. JDA counts code points. `check(Helpers.codePointLength(input) <= length, "%s may not be longer than %d characters!`
   [`Checks.notLonger`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/utils/Checks.java),
   6.7.0.
6. Surrogates. "If you send any component with a Unicode surrogate character in its custom ID, it results in 500
   Internal Server Error."
   [discord-api-docs #6561](https://github.com/discord/discord-api-docs/issues/6561), 2023-12-04.
7. Other applications read components. "For example, the `content`, `embeds`, `attachments`, `components`, and `poll`
   fields in message objects all contain message content and therefore require the intent."
   [Gateway](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/events/gateway.mdx),
   commit `391bea7`, 2026-12-23.
8. The click's message is the one the component is on. "For components or modals triggered by components, the message
   they were attached to"
   [Interaction structure](https://github.com/discord/discord-api-docs/blob/fd75e22e8c327f60c3ceaa366878c8b223043142/developers/interactions/receiving-and-responding.mdx),
   commit `fd75e22`.
9. The client names the message by id. "The ID of the message that the component is attached to" (the `message_id`
   parameter of Create Interaction, whose parameters include no message body).
   [Unofficial client documentation](https://github.com/discord-userdoccers/discord-userdoccers/blob/93e0b434587703f57042653e46ba6461bff6f2ff/pages/interactions/receiving-and-responding.mdx),
   commit `93e0b43`, 2026-12-17.
10. An id may be changed by the sender. "Custom IDs are sent by the client, and can be modified by users."
    [data-custom-id README](https://github.com/iamtheyammer/data-custom-id), undated, read 2026-12-28.
11. `USE_APPLICATION_COMMANDS` concerns commands. "Allows members to use application commands, including slash commands
    and context menu commands."
    [Permissions](https://github.com/discord/discord-api-docs/blob/fd75e22e8c327f60c3ceaa366878c8b223043142/developers/topics/permissions.mdx),
    commit `fd75e22`.
12. JDA keeps `null` for an unmatched id. `.find(Button.class, b -> customId.equals(b.getCustomId())).orElse(null);`
    [`ButtonInteractionImpl`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/interactions/components/buttons/ButtonInteractionImpl.java),
    6.7.0.
13. A partial message. "message might be just id and flags for ephemeral messages in which case our "message" is null"
    [`ComponentInteractionImpl`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/interactions/components/ComponentInteractionImpl.java),
    6.7.0.
14. The deferred update. "For components, ACK an interaction and edit the original message later; the user does not see
    a loading state"
    [Response types](https://github.com/discord/discord-api-docs/blob/fd75e22e8c327f60c3ceaa366878c8b223043142/developers/interactions/receiving-and-responding.mdx),
    commit `fd75e22`.
15. The deadline. "you **must send an initial response within 3 seconds of receiving the event**." Same page and commit.
16. One acknowledgement. "You can only acknowledge an interaction once!"
    [`ComponentInteraction`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/interactions/components/ComponentInteraction.java),
    6.7.0.
17. The visibility rule of a follow-up names type 5. "When using this endpoint directly after responding to an
    interaction with `DEFERRED_CHANNEL_MESSAGE_WITH_SOURCE`, this endpoint will function as Edit Original Interaction
    Response for backwards compatibility."
    [Create Followup Message](https://github.com/discord/discord-api-docs/blob/fd75e22e8c327f60c3ceaa366878c8b223043142/developers/interactions/receiving-and-responding.mdx),
    commit `fd75e22`.
18. discord.py checks the message. "# if the item is not found then return"
    [`schedule_dynamic_item_call`](https://github.com/Rapptz/discord.py/blob/v2.7.1/discord/ui/view.py), 2.7.1.

19. No member in a direct message. "`member` is sent when the interaction is invoked in a guild, and `user` is sent when
    invoked in a DM"
    [Interaction structure](https://github.com/discord/discord-api-docs/blob/fd75e22e8c327f60c3ceaa366878c8b223043142/developers/interactions/receiving-and-responding.mdx),
    commit `fd75e22`.
20. A select's type is read off the matched menu. `return menu.getType();`
    [`SelectMenuInteractionImpl.getComponentType`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/interactions/components/selections/SelectMenuInteractionImpl.java),
    6.7.0.

## 8. Gaps

- **Whether Discord checks a click against the message** (the id, the component's type, `disabled`, the values, and
  whether the sender can see the message) is not documented and was not established. The design does not depend on the
  first four. It does assume that the message in the payload is Discord's own copy (claims 8 and 9).
- **Whether today's payload for a click on an ephemeral message holds the whole message.** A contributor to Discord's
  documentation repository said in 2021 that it did not
  ([#3172](https://github.com/discord/discord-api-docs/issues/3172)), JDA's source still allows for that (claim 13), and
  the current documentation names no exception. The message check needs the whole message: press a button on an
  ephemeral reply against live Discord before building on it. Should it be partial, the check has to be skipped for a
  message flagged ephemeral or replaced there by a signature.
- **A follow-up after a deferred update** choosing its own visibility is inferred (F16), not quoted.
- **How Discord counts the 100** rests on one comment from 2020 and on JDA; no documentation states it.
- **Ids of other listeners.** An application that uses JDA's own listeners or waiters for some components beside the
  library's router would have them answered "expired", since no route knows them. Whether the router answers every
  unknown id, or only ids carrying the library's mark and leaves the rest alone, is open. BotCommands ignores ids that
  are not in its own format.
- **Audience with no default** and a required expiry on stored state are design choices proposed here; nothing on the
  platform forces either.
- **A typed command's permissions in a direct message.** How the decision resolves a member from the id's server, with
  no member in the interaction, belongs to [`command-access.md`](command-access.md).
- **The author check** assumes that every message the bot sends, an interaction's replies and follow-ups included,
  names the bot's own user as its author. A live check confirms it along with the ephemeral payload.
- The quotes of claims 3, 4 and 6 come from a summarised copy of each page and have not been compared with the page's
  own text.
