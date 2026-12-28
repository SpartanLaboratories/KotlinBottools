# Who may run a command, decided in one replaceable place

Versions read: JDA 6.7.0 (and 6.8.0 for changes); `discord/discord-api-docs` at `391bea74` (2026-12-23);
`discord/discord-api-spec` at `860a2708` (2026-12-22); the other projects at the tags named where they are cited.
Read on 2026-12-28.

## 1. Question

How is it decided who may run a command, so that a later permission system can change the decision alone?

An answer meets these requirements:

- Administrator is exactly Discord's Administrator permission and Manager is Manage Server.
- The decision never relies on what Discord's client enforces, and is the same for the slash form, the typed form, a
  menu entry, a component and a request for suggestions. Help shows a person only what they may use.
- A definition may restrict and may forbid loosening; it may never open. A definition that forbids loosening stays
  restricted whatever a later system stores.
- A later permission system changes the decision without a change to any definition, in either style of defining.
- A person's own setting follows its own rule, the limit on an administrator's reach included.
- A refusal is data that `CommandMessages` shows, and the place of the decision is a public seam with a tier.

## 2. Bottom line

- A definition declares an `Access`: a final class with a private constructor, the three values `Everyone`, `Manager`
  and `Administrator`, and `locked()` for "a server's administrators may not loosen this". A node's effective access is
  never weaker than its ancestors', so no part and no subcommand can open what encloses it.
- The library keeps the rules that must not break, in one internal function: administrators (the server's owner
  included) pass, a holder of the level's permission passes, a locked command stops there. The replaceable seam,
  `fun interface AccessGrants`, is a `suspend` question that returns `Result<Boolean>` and is asked only about a member
  who does not meet the level of an unlocked command. It can add access and nothing else. The default grants nothing.
- Every other condition (the bot's owner, bot permissions, a consumer's own rule) is a check that can only narrow and
  that no grant bypasses.
- The invoker's permissions are computed for the **server** (`Member.permissions` / `hasPermission(permission)`), from
  the member each event carries. No privileged intent and no member cache is needed. Neither Administrator nor Manage
  Server can be changed by a channel's overwrites.
- `Access` is Stable Core. `AccessGrants` and its request are Experimental until the permission system is built
  against them.
- A later system can loosen the typed form by itself. It cannot make a slash command **appear** where Discord's default
  permission hides it: a bot token cannot change a server's command permissions, so the server also has to allow the
  role on that top-level command in Discord's settings. A bot token can read them.

## 3. Findings

`D/` is <https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/>.
`J/` is <https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/>.

The earlier findings this builds on: how six frameworks declare checks
([`command-framework-prior-art.md`](../../research/command-framework-prior-art.md) §3 F7), and the platform's limits
and interaction rules ([`discord-platform-rules.md`](../../research/discord-platform-rules.md) §3.1, §5).

### 3.1 Discord's permissions

- **F1. The owner and an Administrator hold everything** (consensus: Discord's documentation). The computation returns
  every permission for the server's owner and for a holder of `ADMINISTRATOR`, and channel overwrites are skipped
  ([permissions, "Permission Overwrites"](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/topics/permissions.mdx)).
- **F2. Manage Server is a server-wide permission** (consensus). `MANAGE_GUILD` has no channel type in the table of
  permission flags, and overwrites apply only to the flags that have one (same page).
- **F3. A timed-out member loses it** (consensus). Only `VIEW_CHANNEL` and `READ_MESSAGE_HISTORY` remain; owners and
  administrators are exempt (same page, "Permissions For Timed Out Members").

### 3.2 A command's permissions in one server

- **F4. Administrators can use every command** (consensus), whatever is configured
  ([application commands, "Permissions"](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/interactions/application-commands.mdx)).
  The owner holds Administrator by F1. Discord's help article "Command Permissions Lockout" says the same of both, but
  see Gaps on how it was read.
- **F5. Changing them needs a person's Bearer token** (consensus). A bot token is refused. The person needs Manage
  Server **and** Manage Roles and must be able to run the command (same section). Administrator is not required, so
  someone who is not an Administrator can change who sees a command.
- **F6. A bot token can read them** (common practice, and Discord's machine-readable spec; no sentence of the
  documentation says so). The [OpenAPI spec](https://github.com/discord/discord-api-spec/blob/860a27080be053cf05dc1a7f810eec5e0631ef43/specs/openapi.json)
  lists `BotToken` beside OAuth2 for both `GET …/commands/permissions` and `GET …/commands/{command.id}/permissions`.
  It lists `BotToken` for the `PUT` too, which the documentation contradicts, so the spec alone does not settle it.
  Three libraries send the read with the bot token: JDA
  ([`Guild.retrieveCommandPrivileges`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/entities/GuildImpl.java)),
  discord.py 2.7.1
  ([`AppCommand.fetch_permissions`](https://github.com/Rapptz/discord.py/blob/v2.7.1/discord/app_commands/models.py)) and discord.js 14.26.2
  ([`ApplicationCommandPermissionsManager.fetch`](https://github.com/discordjs/discord.js/blob/14.26.2/packages/discord.js/src/managers/ApplicationCommandPermissionsManager.js),
  whose `set` alone takes a Bearer token).
- **F7. A change is reported** (consensus). `APPLICATION_COMMAND_PERMISSIONS_UPDATE` is listed under no intent, so it is
  always sent ([gateway, "List of Intents"](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/events/gateway.mdx));
  JDA raises
  [`ApplicationCommandUpdatePrivilegesEvent` and `ApplicationUpdatePrivilegesEvent`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/handle/ApplicationCommandPermissionsUpdateHandler.java).
- **F8. How they combine with the default** (consensus). A command-level setting overrides
  `default_member_permissions`: it can let a role run a command whose default it does not meet. A setting for the whole
  app does not: the default still applies. Discord describes this as what its **clients** determine
  ([change log, 2022-11-17](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/change-log.mdx)).
- **F9. Their shape** (consensus). Entries name a role, a member or a channel, never a permission; at most 100; they
  belong to a command id, so to a top-level command and everything under it; renaming or deleting the command deletes
  them ([application commands](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/interactions/application-commands.mdx)).
- **F10. The default** (consensus). `"0"` keeps a command from everyone but administrators and those a setting allows;
  `MANAGE_GUILD`'s bit gives it to holders of Manage Server (same page, "Using Default Permissions").

### 3.3 What JDA 6.7.0 gives in each form

- **F11. The member** (consensus: source). An interaction in a server carries `member`, and `MESSAGE_CREATE` carries the
  author's member except for webhooks and ephemeral messages
  ([gateway events](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/events/gateway-events.mdx)).
  For a server the bot is in, JDA builds or updates an ordinary `Member` from that payload's role ids
  ([`InteractionEntityBuilder.createMember`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/entities/InteractionEntityBuilder.java),
  [`EntityBuilder.createMember`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/entities/EntityBuilder.java))
  and resolves them against the server's role cache. The `permissions` field of an interaction's member (computed by
  Discord for the channel) is read only for a server the bot is **not** in.
- **F12. Intents and caches** (consensus: source). Roles and the owner's id come with `GUILDS`, which JDA's builders
  always add ([`GatewayIntent`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/requests/GatewayIntent.java),
  [`JDABuilder`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/JDABuilder.java)).
  `GUILD_MEMBERS` and a member cache are not needed, because the member arrives with the event.
- **F13. Server or channel** (consensus: source,
  [`PermissionUtil`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/utils/PermissionUtil.java)).
  `member.hasPermission(permission)` and `member.permissions` are computed for the server: everything for the owner or
  an Administrator, otherwise `@everyone` and the roles, cut down while the member is timed out.
  `hasPermission(channel, permission)` adds the channel's overwrites and answers nothing for a channel the member cannot
  see. `getPermissionsExplicit` ignores ownership and Administrator.
- **F14. A detached member throws** (consensus: source). For a server the bot is not in, `hasPermission(permission)` and
  `isOwner` throw `DetachedEntityException`
  ([`DetachedMemberImpl`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/entities/detached/DetachedMemberImpl.java)).
  That arises only with user installation, which `1.0.0` does not offer
  ([the parent design](../../architecture.md)).
- **F15. 6.8.0** (consensus: source). Its `PermissionUtil` changes only what a member holds in a channel they cannot see
  (setting a voice channel's status). Nothing about the two levels changes.

## 4. How comparable projects do it

| Project | What a command declares | Where it is enforced | How a server changes it |
|---|---|---|---|
| Red-DiscordBot 3.5.25 | A privilege level (`MOD`, `ADMIN`, `GUILD_OWNER`, `BOT_OWNER`) or Discord permissions, plus checks | `Requires.verify` | A permissions cog: stored allow and deny rules, and hooks |
| YAGPDB (`7d1c29af`, 2026-12-23) | `RequireDiscordPerms`, `RequireBotPerms` | `checkCanExecuteCommand` | Stored overrides per channel and command: enabled, required roles, ignored roles |
| discord.py 2.7.1 | `default_permissions` (Discord's side) and, separately, `checks.has_permissions` | The check, on `interaction.permissions` | Discord's settings only |
| Sapphire 5.5.1 | `requiredUserPermissions` | A precondition on channel permissions, for message, slash and menu alike | Preconditions a bot writes |
| BotCommands 3.4.0 | `@UserPermissions` | `getUsability`, on channel permissions; the bot's owner passes | Filters a bot writes |
| Discord.Net 3.20.1 | `DefaultMemberPermissions` (Discord's side) and, separately, `RequireUserPermission` | The precondition | Preconditions a bot writes |
| Kord Extensions 2.6.0 | See the earlier survey, F7 | Checks; its `requirePermission` is not enforced by the library | Checks a bot writes |

- **Red** is the closest system to the one wanted
  ([`requires.py`](https://github.com/Cog-Creators/Red-DiscordBot/blob/3.5.25/redbot/core/commands/requires.py)).
  `Requires.verify` lets the bot's owner through, refuses owner-only commands to everyone else, then asks the
  permission hooks (`Optional[bool]`: allow, deny or no opinion), then the stored rules, then the command's own
  requirement. It keeps two kinds of check apart: `Requires.checks` "can be overridden by rules", and `Command.checks`
  never are. A level that cannot be overridden exists only for the bot's owner. The permissions cog needs a hook of its
  own so that a server's owner cannot lock themselves out of its configuration commands
  ([`Permissions.__permissions_hook`](https://github.com/Cog-Creators/Red-DiscordBot/blob/3.5.25/redbot/cogs/permissions/permissions.py)).
- **YAGPDB** overrides only narrow: a required role is demanded **in addition to** `RequireDiscordPerms`
  ([`yagcommmand.go`](https://github.com/botlabs-gg/yagpdb/blob/7d1c29af549fcc8ab2b1e7dc20149029859b96a4/commands/yagcommmand.go)).
  It sends Discord a default only when the requirement is unambiguous, and for a command with subcommands only what
  every one of them agrees on (`slashCommandDefaultMemberPermissions`, `containerDefaultMemberPermissions` in
  [`slashcommands.go`](https://github.com/botlabs-gg/yagpdb/blob/7d1c29af549fcc8ab2b1e7dc20149029859b96a4/commands/slashcommands.go)).
- **discord.py** says of its default permission that it "only serves as a hint" and that members "are not required to
  have the permissions given to actually execute this command"
  ([`default_permissions`](https://github.com/Rapptz/discord.py/blob/v2.7.1/discord/app_commands/commands.py)).
- **Sapphire** ([`UserPermissions`](https://github.com/sapphiredev/framework/blob/v5.5.1/src/preconditions/UserPermissions.ts)),
  **BotCommands** (`ApplicationCommandInfoImpl.getUsability` and `TextCommandInfoImpl.getUsability` under
  [`internal/commands`](https://github.com/freya022/BotCommands/tree/v3.4.0/BotCommands-core/src/main/kotlin/io/github/freya022/botcommands/internal/commands))
  and **Discord.Net**
  ([`RequireUserPermissionAttribute`](https://github.com/discord-net/Discord.Net/blob/3.20.1/src/Discord.Net.Interactions/Attributes/Preconditions/RequireUserPermissionAttribute.cs))
  all check again in the bot.

Common practice, then: the bot enforces; Discord's default is a display hint; and the one surveyed system that lets
stored rules widen access (Red) separates what rules may override from what they may not.

## 5. Pitfalls & regrets

- **Combining the bits for Discord's default.** The bitwise AND of Manage Server and Administrator is `0`, which hides a
  command from managers. Derive the default from the weakest **level** under the top-level command: any `Everyone`, send
  nothing; otherwise any `Manager`, send Manage Server; otherwise Administrator.
- **A seam that is trusted to honour "not loosenable"** can open a locked command through one forgotten branch. Keep the
  rule outside the seam.
- **Asking the seam about everyone** makes a failing store refuse commands that need no permission, and costs a read per
  command in help. Ask only when the level is not met: a failure then refuses only someone who would have been refused.
- **The wrong JDA call.** `getPermissionsExplicit` refuses the owner; `hasPermission(permission)` throws on a detached
  member; the interaction's channel permissions are a different value from the server's. One internal adapter reads the
  permissions, for every form.
- **A stored `Member`** goes stale without `GUILD_MEMBERS`. Decide from the member of the event at hand, at the moment of
  a click as well, not when a message with a component was posted.
- **A timed-out manager is refused** (F3, F13). That matches Discord. JDA tells "timed out" by the system clock, not by
  an injected one.
- **Help asks the seam once for every node the person does not meet.** A stored grant map wants a per-server cache.
- **Suggestions have no deferral.** A slow grants store spends Discord's 3 seconds before the source is asked.
- **Grants keyed by command path are orphaned by a rename**, as Discord's own permissions are (F9).
- **The bot's owner passing everything** is a habit of Red and BotCommands. Here it would make "Administrator" mean
  something besides Discord's permission, so the owner gets no pass in a server.
- **Inheritance through parents gets intricate when rules can both allow and deny**: Red carries a table of state
  transitions (`PermState`) from parent to subcommand. A grant-only seam with a never-weaker rule needs none.

## 6. Recommendation for this repo

### What a definition declares

```kotlin
public class Access private constructor(
    public val permissionBits: Long,      // Discord's own bits: 0, MANAGE_GUILD or ADMINISTRATOR
    public val isLoosenable: Boolean,
) {
    public fun locked(): Access           // the same level, which a server's administrators may not loosen

    public companion object {
        public val Everyone: Access
        public val Manager: Access
        public val Administrator: Access
    }
    // internal: within(outer) = bits OR outer bits, loosenable AND outer loosenable
    // equals, hashCode, toString; no data class
}
```

- A node's effective access is its own combined with every ancestor's by that internal rule. The generated setting
  commands start from `Administrator`, so "restrict but never open" holds by construction in both styles of defining.
- A final class is used and not an `enum` or `sealed` type: a `when` over either can be exhaustive without `else`, so a
  later entry breaks a consumer's build. A factory for other Discord permissions can then be added without breaking
  anything (see Gaps on whether it is wanted).
- A set of Discord permissions is not offered at first: the two levels are the whole vocabulary, and anything else is a
  check. A consumer's own rule is not an `Access` value, because a later system could then neither compare nor loosen it.

### Where the decision is made

One internal function, called by the dispatcher, help, suggestions and components alike:

| Order | Case | Result |
|---|---|---|
| 1 | Effective access is `Everyone` | passes |
| 2 | Not in a server | refused: server only |
| 3 | The member holds Administrator (the owner included) | passes |
| 4 | The member holds the level's permission | passes |
| 5 | The command is locked | refused |
| 6 | `grants.isGranted(request)` | `true` passes, `false` is refused, a failure refuses, logs a named event and is shown as an error |

Then the checks run, for everyone, administrators included: all of them must pass.

```kotlin
@ExperimentalBotToolsApi
public fun interface AccessGrants {
    /** Whether a server has granted this to a member who does not meet its level. Free of side effects. */
    public suspend fun isGranted(request: AccessRequest): Result<Boolean>

    public companion object {
        public val None: AccessGrants      // the default: nothing is loosened
    }
}
```

`AccessRequest` is a plain final class (not a `data class`) holding:

- the command's canonical path, the same in every form and for its menu entry and its components (a menu-only command
  is told apart by its kind);
- the effective `Access`;
- `GuildId`, `ChannelId` and the member's `UserId`;
- the member's `Set<RoleId>` (JDA leaves `@everyone`, whose id is the server's, out of it);
- the member's server permissions as Discord's bits;
- the other person, when the question is about acting on someone else's value.

It holds no JDA object and not the form of the invocation: a grant that depended on the form would break "the same
decision in every form". Its constructor is public, so that a consumer can test their own `AccessGrants`: the fake
context's fixtures are not published.

- **It suspends** because a later system reads storage. It returns `Result` as every expected failure does here.
- **Why grant-only** and not a seam that returns the whole decision: the rule to be served is loosening, and with this
  shape no implementation, however faulty, can shut an administrator out, open a locked command or skip a check. If
  narrowing is ever wanted, it is a second member with a default body, which adds to a `fun interface` without breaking.
- **A refusal is data:** a `Denial` that carries the level needed, for `CommandMessages`. The same refusal answers a
  person whom Discord's settings let see the command but the bot does not let run it.
- **Order:** the decision runs before options are bound and before a source of suggestions is asked, so nobody learns
  about a command's arguments or data from a command they may not use. Help, suggestions and components ask it and the
  side-effect-free checks, never the cooldown.

### A person's own setting

The target is known only once the options are bound, so this is a second question, asked then:

| Acting on | Read | Change |
|---|---|---|
| Their own value | yes | yes |
| Another's `KvOwner.Member` value in this server | yes if not hidden, else as `Administrator` | as `Administrator` |
| Another's `KvOwner.User` value | yes if not hidden, else no | no |

"As `Administrator`" is the same function with `Access.Administrator` (locked where the definition is locked) and the
other person in the request. The `KvOwner.User` row is decided before the seam and no grant reaches it. A grant of a
command therefore never carries a reach over others' values unless the implementation reads that field and says so.

### Discord's side

- Set `default_member_permissions` as derived above, and register a top-level command whose every leaf needs a level
  for the server context alone.
- Never read it, or anything Discord's client enforces, in the decision. A server's own command permissions that narrow
  a slash command do not reach the typed form; the decision does not consult them.

### The seam's tier

- `Access` and the definition members that take it: **Stable Core**. Every command declares it and the two levels are
  part of the contract.
- `AccessGrants`, `AccessRequest` and the place that installs one: **Experimental** (`@ExperimentalBotToolsApi`), since
  no consumer is built against them yet; it graduates to Supported Extension once the permission system is.
  `@SubclassOptInRequired` is not used: it cannot be put on a `fun interface`, and the marker on the type already gates
  writing one.

### What a later permission system does through it

1. Keeps its own map per server, from a role or a Discord permission to a command path (a path prefix can stand for a
   group), through the storage ports, and answers `isGranted` from it.
2. Declares its own commands `Access.Administrator.locked()`.
3. Tells the server, for the slash form, to also allow the role on the top-level command under Integrations. It can read
   those settings (F6) and hear of changes (F7) to say whether that step is done. It cannot write them (F5).

Discord's own command permissions are not used as its store: they cannot name a permission, stop at the top-level
command, cover no typed message, are lost on a rename, and can be changed by someone who is not an Administrator (F5,
F9). A system that chose to read them anyway fits behind the same seam.

## 7. Load-bearing claims

1. The owner and administrators compute to every permission. "`if guild.is_owner(member): return ALL`" and
   "`# ADMINISTRATOR overrides any potential permission overwrites, so there is nothing to do here.`"
   [permissions.mdx](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/topics/permissions.mdx), 2026-12-23.
2. "Members with the Administrator permission can use all commands."
   [application-commands.mdx](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/interactions/application-commands.mdx), 2026-12-23.
3. "Overwrites can be used to apply certain permissions to roles or members on a channel-level. Applicable permissions
   are indicated by a **T** for text channels, **V** for voice channels, or **S** for stage channels in the table
   above." The `MANAGE_GUILD` row carries none.
   [permissions.mdx](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/topics/permissions.mdx), 2026-12-23.
4. "Timed out members will temporarily lose all permissions except `VIEW_CHANNEL` and `READ_MESSAGE_HISTORY`. Owners and
   admin users with `ADMINISTRATOR` permissions are exempt." Same page.
5. "Command permissions can only be updated using a [Bearer token](/developers/topics/oauth2#client-credentials-grant).
   Authenticating with a bot token will result in an error."
   [application-commands.mdx](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/interactions/application-commands.mdx), 2026-12-23.
6. For the person changing them: "Has [permission to Manage Guild and Manage Roles](/developers/topics/permissions) in
   the guild where the command is being edited" and "Has the ability to run the command being edited". Same page.
7. The spec's security list for `get_guild_application_command_permissions` and
   `list_guild_application_command_permissions` is `BotToken`, or `OAuth2` with
   `applications.commands.permissions.update`.
   [openapi.json](https://github.com/discord/discord-api-spec/blob/860a27080be053cf05dc1a7f810eec5e0631ef43/specs/openapi.json), 2026-12-22.
8. "Command-level configurations override what is present at the app-level *and* any restrictions set by
   `default_member_permissions`. This means that an admin can explicitly grant a user access to a specific command even
   if they are denied access on the app-level *or* if they don't have permissions that meet that command's
   `default_member_permissions`." And: "Discord's clients determine whether a user can see or invoke a command based on
   three different permission configurations".
   [change-log.mdx, 2022-11-17](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/change-log.mdx).
9. "Setting it to `"0"` will prohibit anyone in a guild from using the command unless a specific overwrite is configured
   or the user has admin permissions."
   [application-commands.mdx](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/interactions/application-commands.mdx), 2026-12-23.
10. "Deleting or renaming a command will permanently delete all permissions for the command". Same page.
11. JDA's server-wide computation: `if (member.isOwner()) { return ALL_PERMISSIONS; }`, then per role
    `if (isApplied(permission, Permission.ADMINISTRATOR.getRawValue())) { return ALL_PERMISSIONS; }`, then
    `if (member.isTimedOut()) { permission &= … }`.
    [`PermissionUtil.getEffectivePermission(Member)`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/utils/PermissionUtil.java), 6.7.0.
12. A member of a server the bot is in comes from the payload's roles: `if (!guild.isDetached()) { return
    entityBuilder.createMember((GuildImpl) guild, memberJson); }`, and `permissions` is read only after that branch.
    [`InteractionEntityBuilder.createMember`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/entities/InteractionEntityBuilder.java), 6.7.0.
13. A detached member's `hasPermission(Permission...)` is `throw detachedRequiresChannelException();`.
    [`DetachedMemberImpl`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/entities/detached/DetachedMemberImpl.java), 6.7.0.
14. "`// GUILDS(0), we currently don't support to disable this one as its required to get a good base`" (cache), and the
    builder's `this.intents = 1 | intents;`.
    [`GatewayIntent`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/requests/GatewayIntent.java),
    [`JDABuilder`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/JDABuilder.java), 6.7.0.
15. A message's `member`: "Member properties for this message's author. Missing for ephemeral messages and messages from
    webhooks". [gateway-events.mdx](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/events/gateway-events.mdx), 2026-12-23.
16. "Any events *not* listed means it's not associated with an intent and will always be sent to your app."
    [gateway.mdx](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/events/gateway.mdx), 2026-12-23.
17. "Uses of this annotation are limited to open and abstract classes, and non-`fun` interfaces."
    [`SubclassOptInRequired` in `OptIn.kt`](https://github.com/JetBrains/kotlin/blob/v2.5.0-RC/libraries/stdlib/src/kotlin/annotations/OptIn.kt), Kotlin 2.5.0-RC.
18. "The functional interface can have several non-abstract member functions but only one abstract member function."
    [Functional (SAM) interfaces](https://kotlinlang.org/docs/fun-interfaces.html), read 2026-12-28.
19. On `when` as an expression: "if your subject is a `Boolean`, `enum` class, `sealed` class, or one of their nullable
    counterparts, you can cover all cases without an `else` branch".
    [Conditions and loops](https://kotlinlang.org/docs/control-flow.html#when-expressions-and-statements), read 2026-12-28.

## 8. Gaps

- **Nothing was run against Discord.** That a bot token can read a command's permissions rests on the spec and on three
  libraries (F6). One call from a test application settles it.
- **Whether Discord refuses a slash invocation it would not show** is not established. The design does not depend on it.
- **The server's owner and command permissions:** no sentence of the developer documentation names the owner; it follows
  from claims 1 and 2. The help article
  [Command Permissions Lockout](https://support.discord.com/hc/en-us/articles/10952702911639-Command-Permissions-Lockout)
  says "Server owners and administrators cannot lock themselves out of a command since they can access all commands in
  the server", but the page refused a fetch and the sentence was read from a search excerpt.
- **Loosening in the slash form needs a step in Discord.** A top-level command whose every leaf needs a level carries a
  default permission, so a role granted by the bot alone runs it typed and does not see it as a slash command. Loosening
  both forms from the bot alone would need such a command to carry no default, against the rule in §6 that sets one.
- **Open: whether a definition may require another Discord permission** (Ban Members, say) as part of its `Access`, so
  that it sets Discord's default and can be loosened. As recommended it is a check, which does neither.
- **Open: whether the later permission system may also narrow** access for a server. As recommended it only adds.
- **Open: whether a server's administrators may give others their reach over members' values.** The request carries the
  other person, so either answer fits.
- **The bot's owner** has no pass in the recommended decision. A command for the owner alone is a check.
- **Kord Extensions** was not read again (its host limited requests); the statement about it is the earlier survey's.
- **Who may use a component** is question 6's ([`component-routes.md`](component-routes.md)); the function and request
  here can serve a route that states an access and a command path.
