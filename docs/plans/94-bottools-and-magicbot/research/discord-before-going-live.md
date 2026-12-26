# What Discord asks before MagicBot goes live

- **For:** SpartanLaboratories/KotlinBottools#94
- **Read on:** 2026-12-26
- **Builds on:** [`discord-platform-rules.md`](../../1-bottools-consolidation/research/discord-platform-rules.md) (read
  2026-10-20), cited below as **the October findings**. What it states and has not changed is not repeated.
- **Sources at:** `discord/discord-api-docs` @ `391bea74b9` (2026-12-23), written `D/...`; the developer Help Centre at
  `support-dev.discord.com`, written `HC/<article id>`; JDA tag `v6.8.0`. The Developer Portal is behind a sign-in and was
  not read.

## 1. Question

Which of Discord's requirements apply to MagicBot at its first start in a test server, at the live check, at a public
`1.0.0` and past 100 servers; what has changed since 2026-10-20; and which steps only the application's owner can take.

The answer must fit these facts: MagicBot has slash commands, typed commands by mention, reaction roles, a welcome message
and a default role on joining (needing the privileged `GUILD_MEMBERS` intent), automatic match and patch-note posts, news
feeds that administrators subscribe a channel to, stored account links and locations, and `privacy delete-my-data`.
MagicBot#2 to #5 end at code proven by builds and tests; a live check then runs the bot in a test server before the
library's `1.0.0`; MagicBot's `1.0.0` follows the library's. Hosting is undecided and outside the roadmap.

## 2. Bottom line

- **No rule that decides the order has changed since 2026-10-20.** The Terms and Policy are still the 2024-07-08 texts, the
  intent threshold is still 10,000 users, and no Help Centre article has been edited since 2026-09-30. Two changes touch
  MagicBot: age-restricted labels for apps (2026-12-10) and channel obfuscation, now live (2026-11-16). No announced change
  with a date still ahead bears on MagicBot.
- **Nothing from Discord has a waiting time that must start early.** A private test server needs only portal settings.
  Create the application, under a Developer Team, when MagicBot#2 starts; keep it private until `1.0.0`; run the live check
  on that same application.
- **App Verification is a growth step, not a `1.0.0` step.** Discord has said applications open above 75 servers and that
  an unverified bot cannot grow past 100. A bot that is private until `1.0.0` will not get there. Watch at 75 guilds, not
  90, because Discord publishes no review time.
- **The privacy policy, terms and delete command must stand before the live check starts.** The phase order already gives
  this (MagicBot#5 precedes it). Until then the test server holds the owner alone.
- **The live check needs a second human account** (for the join features and the refusal cases) and a short list of
  portal-side checks that no build or test can prove (section 6).

- **Only the owner can** make the team, application and token, switch the intent and the public setting, enter the two
  URLs, pass the identity check and apply for verification or the intent. No build or test does any of these.

## 3. Findings

Tiers: **Consensus** is Discord's own current documentation or terms; **Practice** is what mature projects visibly do;
**One source** is a single report.

### 3.1 What changed since 2026-10-20 (Consensus)

| Change | Date | Effect on MagicBot |
|---|---|---|
| Age-restricted labels for apps, set on General Information ([change log][cl], [page][age]) | 2026-12-10 | Leave the app unlabelled and keep it fit for under-18s, feeds included. A label limits the whole bot to adults and age-restricted channels. Discord can set a label itself; it can be appealed |
| Channel obfuscation live for all bots ([change log][cl]) | 2026-11-16 | Announced in the October findings (3.7). JDA 6.7.0 or later handles it |
| Message `actor` on the bot-join system message ([change log][cl]) | 2026-11-30 | None needed |
| Permission-lookup endpoints, voice-status and audit-log notes, content-scan flags, AVIF, audio previews, new components, PKCE, OAuth `iss`, Social SDK releases ([change log][cl]) | 10-14 to 12-23 | None |

- **Terms and Policy:** unchanged ([Terms][tos], [Policy][pol], both effective 2024-07-08).
- **Intents and verification:** the privileged-intent guides changed only two link paths
  ([compare](https://github.com/discord/discord-api-docs/compare/fd75e22e8c327f60c3ceaa366878c8b223043142...391bea74b9b5850901ccc1c61443f7adf31ce5d1));
  the Help Centre articles on verification, intents and the identity check predate 2026-10-20
  ([article list](https://support-dev.discord.com/api/v2/help_center/en-us/articles.json?per_page=100)).
- **Dates ahead:** the change log names none for bots. The only 2027 dates in it are Social SDK console support.
- **API versions:** v10 is available with no announced end ([reference][ref]); JDA uses v10 for REST and gateway
  ([`JDAInfo`](https://github.com/discord-jda/JDA/blob/v6.8.0/buildSrc/src/main/resources/JDAInfo.java)).

### 3.2 Each step: what must exist, who does it, how long

"Owner" means only the person who holds the application, in the Developer Portal or the Discord client.

| Step | What must exist | Who does it | How long |
|---|---|---|---|
| First start in a test server | Discord account with 2FA; Developer Team; application with its bot user; token | Owner | Minutes; no review |
| | `Server Members Intent` on; Message Content and Presence off | Owner | Toggle; no review below 10,000 users |
| | Test server; bot added with scopes `bot` and `applications.commands`; bot role above the roles it gives | Owner | Minutes |
| | Guild command registration; intents requested at connect | Code | None stated (guild commands update at once) |
| Live check | All of the above; policy and terms pages served; their URLs in the portal; `privacy delete-my-data`; report route | Code and pages; the URLs and GitHub Pages setting: owner | No Discord review |
| | A second human account in the test server; a contact e-mail address | Owner | None from Discord |
| Public `1.0.0` | Public Bot on; install link with default scopes and permissions; name, icon, description; no age label | Owner (description and install settings also have an API) | No Discord review |
| | Global commands, test-guild copies removed; policy reachable from the bot | Code | None stated |
| | Encryption at rest and a written Service Provider agreement for the host | Owner, with the hosting decision | Outside Discord |
| Past 75, then 100 servers | Team owner's identity check (16 or older, Stripe); the portal's checklist all green; `Verify App` | Owner | Not published; identity rechecked every three years |
| Past 10,000 users | Intent application for `GUILD_MEMBERS`, renewed yearly | Owner | 90 days to apply; review time not published |

### 3.3 What a private test server needs at least

- **Application and bot user.** A new application has a bot user by default ([getting started][gs]). Creating one accepts
  the Developer Terms ([Terms][tos] 1(a)). Consensus.
- **Token.** Reset on the Bot page; shown once ([getting started][gs]). Terms 9(a) allow Discord to suspend a token
  unused for 30 days, so a paused test setup may need a new one. Consensus.
- **Team.** Teams need 2FA ([teams][teams]) and are required for verification
  ([HC/34905563063703](https://support-dev.discord.com/hc/en-us/articles/34905563063703), edited 2025-09-30). Creating the
  application in one from the start avoids a transfer. A transferred app cannot go back to a person ([teams][teams]), and
  moving a team that owns verified apps to a new owner removes verification and takes 30-60 days
  ([HC/34905402845591](https://support-dev.discord.com/hc/en-us/articles/34905402845591), edited 2026-07-27). Consensus.
- **Install.** `https://discord.com/oauth2/authorize?client_id=<id>&scope=bot%20applications.commands&permissions=<n>`
  ([OAuth2][oauth]). The installer needs Manage Server. For the features listed: View Channels, Send Messages, Embed Links,
  Read Message History, Add Reactions and Manage Roles, `permissions=268520512`. The set is derived here, not a Discord
  rule. `Manage Roles` requires the owner to have 2FA in a server that enforces it ([permissions][perm]).
- **Intent.** `GUILD_MEMBERS` requested but not switched on closes the connection with 4014 ([gateway][gw]). Consensus.
- **Privacy and terms addresses.** Both are optional fields of the application object ([application][app]). The Terms
  require a privacy policy, linked in the portal, for an application, with no exemption for private or test use
  ([Terms][tos] 5(a)). Only the privacy link is required; a terms address is not. Consensus for the text; applying it to an
  owner-only test server is a reading.
- **Keeping it private.** With Public Bot off, only the owner can add the bot ([OAuth2][oauth]; Consensus), and members of
  the owning team can add it too ([teams][teams]). Developers report that the switch is refused until the install link is
  `None`
  ([discord-api-docs#5292](https://github.com/discord/discord-api-docs/issues/5292), 2022 with replies to 2025). One
  source; [another report](https://github.com/DenisD3D/Mc2Discord/issues/128) (2024) of the same refusal cleared it by
  turning Guild Install off. With `None`, the URL above still works, because a `scope` in the URL overrides the default
  settings.
- **Install contexts.** A new application supports guild install only ([application][app]); leave User Install off.
- **Interactions Endpoint URL.** Leave it empty: it is the opt-in that moves interactions from the gateway to HTTP
  ([interactions](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/interactions/overview.mdx)).

### 3.4 Testing without a live server

- Discord offers no sandbox or simulated server for bots; none appears in the documentation at this commit. Test
  entitlements exist only for paid features. It advises a server that others do not actively use ([getting started][gs]).
- Discord recommends separate development, staging and production applications for Activities
  ([design patterns](https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/activities/design-patterns.mdx)),
  and no such statement for bots was found. Consensus for the absence within the pages searched.
- The platform does not require any particular application for a pre-release check.

### 3.5 The open points of the October findings, section 8

- **Verification checklist: still open.** Public text adds only the team requirement, the identity check and "other
  criteria". Discord's getting-started page still says privileged intents must be approved before verifying
  ([getting started][gs]), against the June 2026 separation.
- **At 100 servers without verification: closable, with dated sources.** The Help Centre still says verification is
  required to scale past 100 ([HC/23926564536471](https://support-dev.discord.com/hc/en-us/articles/23926564536471),
  edited 2024-08-30). Discord's [announcement](https://discord.com/blog/the-future-of-bots-on-discord) (2020-04-07) says an
  unverified bot cannot grow past 100 servers; a
  [2020 report](https://github.com/aigeroni/Winnie_Bot/issues/96) shows the refusal on the invite page. Neither text says
  that servers already joined are removed. No newer text withdraws this. Consensus for the cap, dated wording.
- **When one can apply (new).** The same 2020 announcement opens verification to bots above 75 servers, and the Spanish
  translation of [HC/6275923204375](https://support-dev.discord.com/hc/es/articles/6275923204375) (2024-06-10) says 76 or
  more. The English article no longer has that sentence. Treat it as likely, not certain.

## 4. How comparable projects do it

- **discord.js guide** @ `a9b4d7e3` (2025-10-05),
  [command deployment](https://github.com/discordjs/guide/blob/a9b4d7e383a0fd0104e30f9728f24d5dc1824256/guide/creating-your-bot/command-deployment.md):
  guild commands in the developer's own server while developing, global when ready, and optionally a separate application
  and token for development so that guild and global copies do not duplicate. Practice.
- **classic-tetris-project** @ `b5918a60`,
  [contributing guide](https://github.com/professor-l/classic-tetris-project/blob/b5918a60568b3e1dd6bd08714c2e0c9de1cd2d5c/docs/CONTRIBUTING.md):
  separate test-bot tokens beside the production bot. One example.
- **JDA** `v6.8.0`: the portal settings can be read back through `JDA.retrieveApplicationInfo()`, giving
  `ApplicationInfo.isBotPublic()`, `getPrivacyPolicyUrl()`, `getTermsOfServiceUrl()` and `getFlags()` (with
  `GATEWAY_GUILD_MEMBERS_LIMITED`)
  ([`ApplicationInfo`](https://github.com/discord-jda/JDA/blob/v6.8.0/src/main/java/net/dv8tion/jda/api/entities/ApplicationInfo.java)).
- **The API's reach.** `PATCH /applications/@me` edits the description, tags, install settings and the limited intent
  flags, and lists no privacy URL, terms URL or public switch ([application][app]). JDA wraps part of it as
  `ApplicationManager`.

## 5. Pitfalls & regrets

- **Verification left to the cap.** Review time is unpublished; starting at 90 guilds leaves ten joins of margin.
- **Renaming after verification.** A verified app's name and bot username can each change once in 180 days
  ([HC/43187606277271](https://support-dev.discord.com/hc/en-us/articles/43187606277271), 2026-09-30). Settle the name
  before verifying.
- **Public switch without a running host.** It offers users an offline bot. With hosting outside the roadmap, turning the
  switch belongs to going into service, not to tagging `v1.0.0`.
- **Guild and global copies of one command** show twice. Remove the test-guild copies at go-live.
- **A feed with adult content** in an unlabelled app breaks Policy item 10. The label is no fix, since it turns the whole
  bot into an adults-only one.
- **A join test with a bot account or the owner alone** proves nothing about the welcome path for a new human member.

## 6. Recommendation for this repo

**Application.** One application, `MagicBot`, under a Developer Team, created by the time MagicBot#2 starts. The phases do
not wait for it; the live check does. Guild install only, Public Bot off, install link `None`, until the bot goes into
service at `1.0.0`. Afterwards add a second, private application for developing `1.N.0`, and reset the production token.

- **Not two applications from the start:** before `1.0.0` there is no live bot to protect, and a check run on a different
  application does not prove the portal settings that will be opened.
- **Not created only at the live check:** nothing waits on it, and each phase that starts the bot for real finds intent,
  permission and registration errors where they arise.
- **To amend:** MagicBot#1 calls the application "public from the start". Private until `1.0.0` is the safer form.

**Policy, terms, deletion.** Require them as inputs of the live check. Because the Terms have no test exemption, make the
skeleton pages of MagicBot#2 a short true statement rather than a placeholder once they are published, and add no second
person to the test server before MagicBot#5 has landed.

**Verification.** After `1.0.0`. Change the guild-count watch from 90 to 75 (MagicBot#5 and the library's design
give 90 as the default).

**Owner steps in order.**

1. Before or during MagicBot#2: 2FA, team, application, token, `Server Members Intent`, private settings, test server.
2. Before the live check: contact e-mail address, GitHub Pages on, the two URLs in the portal, a second human account.
3. Going into service: name, icon, description, no age label, public switch, install link, token reset.
4. At 75 guilds: identity check and verification. At 10,000 users: intent application, then yearly.

**What the live check's list has to cover.**

1. Connects with `Server Members Intent` on and the other two privileged intents off.
2. Slash commands appear and answer in time; an administrator command is refused to the second account.
3. Typed commands by mention in a channel and by prefix in a DM; a private reply arrives by DM; with DMs closed, the public
   reply holds nothing personal.
4. Reaction roles add and remove, still work after a restart, and report a role placed above the bot's.
5. The second account joins: nothing happens until an administrator switches the features on, then default role and
   welcome message.
6. A match post and a patch-note post arrive; an administrator subscribes and removes a feed; hiding the channel from the
   bot leads to a disabled subscription, not repeated errors.
7. Policy and terms links open from the bot; the report route works; `delete-my-data` reports counts and a second run finds
   nothing.
8. Removing the bot from the server removes that server's data.
9. An account outside the team cannot add the bot.

**Library.** The live start needs no change for Discord. The pinned JDA 6.7.0 handles obfuscation. JDA
[6.8.0](https://github.com/discord-jda/JDA/releases/tag/v6.8.0) (2026-12-15) is bug fixes its maintainers advise taking,
including a path traversal in `FileProxy#downloadToPath`; take it as ordinary dependency upkeep.

## 7. Load-bearing claims

Each quotation is verbatim; all sources were read on 2026-12-26.

1. The Terms and Policy are current: "Effective date: July 8, 2024" ([Terms][tos], [Policy][pol]).
2. A privacy link is owed in the portal: "publicly available, up-to-date links to your privacy policy in the Developer
   Portal" ([Terms][tos] 5(a), 2024-07-08).
3. The Terms bind on creation: "creating or operating an Application" ([Terms][tos] 1(a), 2024-07-08).
4. Verification gate: "Verification is required for your app to scale past 100 servers."
   ([HC/23926564536471](https://support-dev.discord.com/hc/en-us/articles/23926564536471), edited 2024-08-30).
5. The cap on joins: "you will not be able to grow past 100 servers"
   ([announcement](https://discord.com/blog/the-future-of-bots-on-discord), 2020-04-07).
6. Early application: "Verification is open to any bot in more than 75 servers" (same announcement, 2020-04-07); "Bots
   begin qualifying for verification once they're in 76 servers or more"
   ([HC/6275923204375, Spanish](https://support-dev.discord.com/hc/es/articles/6275923204375), 2024-06-10).
7. Teams: "Teams are required for app verification"
   ([HC/34905563063703](https://support-dev.discord.com/hc/en-us/articles/34905563063703), 2025-09-30).
8. Identity recheck: "reverify their ID once every three years"
   ([HC/6226051178775](https://support-dev.discord.com/hc/en-us/articles/6226051178775), 2026-06-23).
9. Intent toggle below the threshold: below 10,000 users an app "can use Privileged Intents without needing to
   apply" ([HC/6205754771351](https://support-dev.discord.com/hc/en-us/articles/6205754771351), 2026-06-11).
10. Intent window: "You will have **90 days** from the date of the notification to apply."
    ([review guide][review], `391bea74b9`).
11. Missing toggle: "your Gateway connection will be closed with a (`4014` close code)" ([gateway][gw], `391bea74b9`).
12. Private bot: "If unchecked, only you can add the bot to guilds." ([OAuth2][oauth], `391bea74b9`).
13. Team members: "Members can also invite bots associated with team-owned apps that are marked private."
    ([teams][teams], `391bea74b9`).
14. Install link: "bot cannot be private unless the OAuth2 Default Authorization Link is set to 'None'"
    ([#5292](https://github.com/discord/discord-api-docs/issues/5292), 2022-08-07).
15. Age label: "Are only available to users in the adult (18+) age group" ([page][age], 2026-12-10).
16. Unlabelled apps: "make sure your Application is appropriate for users under the age of 18" ([Policy][pol] 10).
17. Obfuscation: "channel obfuscation is now rolling out to all bots" ([change log][cl], 2026-11-16).
18. Test server: "in a server that isn't actively used by others" ([getting started][gs], `391bea74b9`).
19. Token suspension: "not been used or accessed within at least the prior 30-day period" ([Terms][tos] 9(a)).

## 8. Gaps

- **Developer Portal, unread:** the verification checklist; whether it asks for the policy and terms URLs, a description, or
  a justification of `GUILD_MEMBERS`; whether any of these is demanded when an application is created; the present rule
  tying Public Bot to the install link; the present eligibility count and refusal message at 100 servers. None blocks the
  order.
- **Durations:** Discord publishes none found for the identity check, the verification review or the intent review.
- **Verification below 75 servers:** no current English text says whether the button is offered. If it is, verifying at
  `1.0.0` becomes possible, not necessary.
- **Owner-only testing and the privacy duty:** the Terms neither exempt it nor mention it.
- **Permission set:** derived from the feature list, not tried. Threads or file uploads in a plugin would add to it.
- **What public `1.0.0` means without a host** is not a Discord question and stays open for the roadmap.

[cl]: https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/change-log.mdx
[age]: https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/platform/age-restricted-labels-for-apps.mdx
[ref]: https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/reference.mdx
[gs]: https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/quick-start/getting-started.mdx
[teams]: https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/topics/teams.mdx
[oauth]: https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/topics/oauth2.mdx
[perm]: https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/topics/permissions.mdx
[gw]: https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/events/gateway.mdx
[app]: https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/resources/application.mdx
[review]: https://github.com/discord/discord-api-docs/blob/391bea74b9b5850901ccc1c61443f7adf31ce5d1/developers/gateway/getting-started-with-privileged-intent-review.mdx
[tos]: https://support-dev.discord.com/hc/en-us/articles/8562894815383-Discord-Developer-Terms-of-Service
[pol]: https://support-dev.discord.com/hc/en-us/articles/8563934450327-Discord-Developer-Policy
