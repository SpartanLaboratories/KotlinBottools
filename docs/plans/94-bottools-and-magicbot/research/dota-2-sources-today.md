# The Dota 2 sources today: OpenDota, Steam, patch posts, and what the live check needs

Read on 2026-12-26 (UTC). This adds to
[`dota2-data-sources.md`](../../1-bottools-consolidation/research/dota2-data-sources.md) (read on 2026-10-20), called
"the October file" below, and does not repeat it.

Read today: live keyless calls to `api.opendota.com`, `www.opendota.com`, `api.steampowered.com` and Valve's pages;
`odota/core` @ `8ceb7fef96` (2026-12-25) compared with `449fb7bf7b`; `odota/web` @ `ad3d5c346e` (2026-12-25);
`odota/dotaconstants` @ `f39638469a` (package 10.10.0).

## 1. Question

Do OpenDota and Steam still give what the Dota 2 provider and MagicBot's Dota features need, on the limits and terms
read in October, and what does MagicBot need of them before the live check?

An answer has to cover linking an account by id or profile address, a profile, the last match and its detail, a tracker
that posts new matches, and patch-note posts, for a public bot that is free to use, with no key in a repository.

Where the work stands in the issues:

- SpartanLaboratories/MagicBot#3 holds `OpenDotaProvider`, `DotaPresentation` and `DotaNewsFilter`.
- SpartanLaboratories/KotlinBottools#10 holds the game-agnostic provider SPI, account links, the tracker and
  `SteamNewsSource`.
- SpartanLaboratories/KotlinBottools#9 is the HTTP adapter and holds nothing specific to Dota.

## 2. Bottom line

- **The sources still give everything.** OpenDota's limits (60 a minute and 3,000 a day keyless, 3,000 a minute keyed),
  the key's price ($0.01 per 100 calls) and the endpoints and fields are unchanged. Steam's news call is still keyless.
  Neither service's terms have changed. #9 stands as written; #10 stands, its news item carrying tags and the full
  body; MagicBot#3 stands with three small amendments.
- **No key is needed to build, for the live check, or for `1.0.0`,** except to resolve `steamcommunity.com/id/<name>`
  addresses. An OpenDota key is not worth getting until the tracked accounts near the keyless budget (about 37).
- **Recommended: the owner gets a Steam Web API key before the live check,** so vanity names are tried there. It is
  free, but needs a Steam account that has spent $5 and may wait on Steam Guard, so it is started early. Without it the
  bot works and refuses vanity addresses.
- **Amend the patch-post rule.** 7.42, the one major patch since October, carries no `patchnotes` tag. Select on the
  tag, or a version number in the title, or a `dota2.com/patches/` link in the body.
- **Two new things to model:** event matches (game mode 19 made up nearly all of today's public sample) need a label
  and cannot be parsed without a key; lane fields on an unparsed match are absent, not `null`.
- **The service carries some risk, not a blocker:** a storage migration and heavy load in November, and a fault that
  held the keyless daily counter over for a second day.

## 3. Findings

Tiers: **consensus**, **practice**, **single source** (a service's own code, page or live answer about itself). Every
finding here is single source unless it says otherwise, and holds as of the date and commits above.

### 3.1 What the October file said, and what holds today

| Topic | October (2026-10-20) | Today (2026-12-26) |
| --- | --- | --- |
| `/metadata` limits | 3,000 a day, 60 and 3,000 a minute | Same |
| Key price, payment method | $0.01 per 100 calls, card required | Same; checkout is now Stripe's hosted page |
| OpenAPI version | 31.1.0 | 31.1.1 |
| Rate headers, 429 bodies, parse cost 10 | As read from code | Same; counters are now keyed by time window |
| Daily 429 in production | Not observed (its Gap 2) | Observed by a user and confirmed by a maintainer (3.3) |
| Parse request | Any match, key or not | Event matches now need a key |
| `/players/{id}` | `profile`, rank fields | All still there; `profile` also has `fh_unavailable` |
| `recentMatches` | 20 rows, 26 columns | Same 20 and same 26 |
| Match detail | Net worth, denies, scores, talents, items unparsed | Same; lane keys absent rather than `null` |
| Heroes in constants | 127 | 128; image paths unchanged, sample image still 200 |
| Terms of OpenDota | 2014 FAQ only | Same; no blog post since 2022 |
| Steam Web API terms | "Last updated July 2010" | Same |
| `GetNewsForApp` | Keyless, `tags` and `feeds` work | Same |
| `ResolveVanityURL` without a key | HTTP 400 | HTTP 400 |
| Patch-post rule | Tag, or "Gameplay Patch" / "Update" | Finds both new patches; misses three older ones (3.5) |

### 3.2 Keyless calls made today (single source, live)

- `GET /api/metadata`, `/players/{id}`, `/players/{id}/recentMatches` (the account id comes from `odota/core`'s test
  fixtures), `/publicMatches`, `/matches/{id}`, `/constants/heroes`: all HTTP 200. The daily counter fell by about one
  a call from 2,998.
- An event match that had ended 83 s earlier was already served, with `od_data.has_gcdata` and `has_parsed` false. It
  had `net_worth`, `denies` and `ability_upgrades_arr` for every player and no `lane` key. So a post made straight
  after a match can show talents and items.
- Match `9053824229`, the October file's unparsed sample, has the same three and no `lane`, `purchase_log` or
  `lane_efficiency_pct` key. Match `9022423471`, parsed, has them all.
- Of the 100 rows of one `/publicMatches` answer, the newest had ended 53 s before the call, the median 234 s.
- One match document from the public sample was a co-op bot game with `duration` 0 and one account id.

### 3.3 Changes to OpenDota since 2026-10-20

- **Event matches** (game mode 19 or lobby type 12): a keyless `POST /request/{match_id}` answers 400
  ([`spec.ts`](https://github.com/odota/core/blob/8ceb7fef9635d758949cb8054b8bcd89749390bc/svc/api/spec.ts),
  `isEvent`). Single source. In today's two `publicMatches` samples 98 and 100 of 100 rows were event matches.
- **The daily counter failed to reset** from about 2026-11-09 to 11-11: a keyless caller got `daily api limit exceeded`
  on the next day after about 3,000 calls ([core#3003](https://github.com/odota/core/issues/3003)). Fixed that day; on
  2026-12-24 the counters were re-keyed by window
  ([`f84bcb6`](https://github.com/odota/core/commit/f84bcb6d0228825f0d22ab16a04d360b6f9dcc2c)). One report, confirmed
  by a maintainer.
- **Load and migration:** Cassandra was replaced by ClickHouse in November, and a maintainer reported "2.5x normal
  load" after weeks of a failing website ([web#3431](https://github.com/odota/web/issues/3431), 2026-11-23).
- **Explorer** (SQL) queries now cost 10 units; `/status` is admin-only. The design uses neither.
- Both repositories are active (commits on 2026-12-25). No release, announcement or notice of closure, price change or
  new terms was found. A request for permission to use OpenDota statistics, open since 2026-11-07, has
  no answer ([core#3001](https://github.com/odota/core/issues/3001)).

### 3.4 Steam: terms and keys

- The [Web API Terms of Use](https://steamcommunity.com/dev/apiterms) are the July 2010 text: retrieval only as the end
  user requests, a privacy policy naming the storage country, a confidential key, 100,000 calls a day.
- A [user key](https://partner.steamgames.com/doc/webapi_overview/auth) needs a Steam account, a domain name and
  agreement to the terms. The key may be sent in the `x-webapi-key` request header instead of the query string.
- [Limited accounts](https://help.steampowered.com/en/faqs/view/71D3-35C2-AD96-AA3A) (under $5.00 spent) cannot use the
  Web API.
- Community reports say the request is approved in the Steam Guard Mobile Authenticator, and that changing the
  authenticator can impose a wait of about 15 days
  ([forum thread](https://steamcommunity.com/discussions/forum/1/4299321840540926741), 2024-03-22). One thread; weak.
- `GetNewsForApp` answered without a key, and
  [Valve's page for it](https://partner.steamgames.com/doc/webapi/ISteamNews) lists no `key` parameter, although
  [`steamcommunity.com/dev`](https://steamcommunity.com/dev) says all use of the Web API requires one.

### 3.5 Patch posts

Since October, from `GetNewsForApp` with `feeds=steam_community_announcements` (live, single source):

| Posted (UTC) | Title | `patchnotes` tag | `dota2.com/patches/` link | Current rule |
| --- | --- | --- | --- | --- |
| 2026-11-18 20:00 | `7.42 Gameplay Update` | No (moderation tags only) | `7.42` | Selected, by "Update" alone |
| 2026-11-24 23:39 | `7.42a Gameplay Patch` | Yes | `7.42a` | Selected |
| 2026-12-07 23:52 | `Dota 2 Update - 12/7/2026` (bug fixes) | Yes | None | Selected |

Rules compared over the last 100 Valve posts (2023-12-21 to 2026-12-09) against the 31 gameplay patches that
`dota2.com/datafeed/patchnoteslist` names in that span (undocumented; used here only as a check):

| Rule | Patches found | Missed |
| --- | --- | --- |
| Tag only | 21 | Ten, including 7.41 and 7.42 |
| Tag, or title contains "Gameplay Patch" or "Update" (current design) | 28 | 7.39, 7.39d, 7.40 |
| Tag, or `\b\d\.\d{2}[a-z]?\b` in the title, or a patches link in the body | 30 | 7.39 |

7.40 was posted as `Introducing Largo and Patch 7.40`, untagged and without a link. 7.39's post names no version. The
third rule also drops two untagged posts the current design selects: a `Dota Plus Update`, which is no patch, and a
bug-fix update of August 2024. It reads the body, so the call asks for full content (`maxlength=0`). Every gameplay
patch since October is in the feed.

## 4. How comparable projects do it

Account forms, parse polling and the news call are in the October file, section 4. New here (practice):

- **`odota/core`** marks an event match by
  [`isEvent`](https://github.com/odota/core/blob/8ceb7fef9635d758949cb8054b8bcd89749390bc/svc/util/utility.ts):
  `match.game_mode === 19 || match.lobby_type === 12`.
- **MangoByte** (@ `c56f30f`,
  [`cogs/dotastats.py`](https://github.com/mdiller/MangoByte/blob/c56f30f2fc5b4f26f8f0f2a0017231026fba8b0e/cogs/dotastats.py))
  names the game mode in its match post, with "Unknown" as the fallback. It was updated for 7.42a on 2026-11-26.
- **OpenDota's key flow** (@ `8ceb7fef96`,
  [`keyManagement.ts`](https://github.com/odota/core/blob/8ceb7fef9635d758949cb8054b8bcd89749390bc/svc/api/keyManagement.ts)):
  Steam sign-in, `POST /keys/checkout` to Stripe, and the key is created on the return to `/keys/success`; billing starts
  on the first of the next month. An unpaid invoice disables the key.

## 5. Pitfalls and regrets

- **`patchnotes` is not reliable for the big patches:** 7.35d, 7.36, 7.37, 7.38, 7.39, 7.41 and 7.42 came untagged.
  Test for the tag among others, not for an exact list: posts also carry moderation tags.
- **Post bodies open with `[img]{STEAM_CLAN_LOC_IMAGE}/…[/img]`.** The BBCode conversion drops the whole element.
- **A missing key breaks a strict decoder.** In `kotlinx.serialization` a property without a default is required, so a
  wire class needs `val lane: Int? = null`, which covers both absent and `null`.
- **The daily allowance can fail to reset** (3.3). The bot reports a daily 429 to its operator and keeps its polling
  state, rather than assuming midnight UTC clears it.
- **An empty history is not the only sign of a private account.** `profile.fh_unavailable` is set when Valve refused the
  history, after OpenDota has tried; a missing or false value proves nothing.
- **A key in a URL ends up in logs.** Send OpenDota's as `Authorization: Bearer` and Steam's as `x-webapi-key`.
- **A live check cannot wait for a patch.** Gameplay patches are irregular (two since 2026-10-20).

## 6. Recommendation for this repo

**Keep the design.** OpenDota keyless, Steam's news call keyless, vanity resolution an optional capability present only
with a key. Keys come from the environment or a `_FILE` path, as the design already says; none enters a repository.

**Amend for MagicBot#3 (and, for the news item, #10):**

1. `DotaNewsFilter`: the third rule of 3.5. The item `SteamNewsSource` hands a filter therefore carries `tags`, `title`
   and the full body.
2. Wire classes give every parsed-only and undocumented field a `null` default.
3. An event match is posted like any other, labelled with its mode from the constants' `game_mode`; the presentation
   copes with an unknown hero or mode; a keyless `parse` on one answers with a plain `Result` failure, not a 400 passed
   through. Skipping event matches is not advised: during an event they can be most of what a player plays.

**Owner steps:**

| Step | Needed | Before | How long |
| --- | --- | --- | --- |
| Steam Web API key | Recommended, for vanity names only | The live check | A web form; no published wait. Longer if the account is limited or lacks the authenticator |
| OpenDota key | No | Only when tracked accounts near the keyless budget, or the host shares its IP | Steam sign-in and card checkout; the key is created on return |
| A test Dota account with "Expose Public Match Data" on, and someone to play a match | Yes | The live check | One match |

Nothing is needed before #9, #10 or MagicBot#3: they are proven on fakes and a mock server. Today's sources also allow a
match to be seen within minutes of ending.

**What the live check tries:**

| Feature | Without any key | What a key adds |
| --- | --- | --- |
| Link by account id, Steam64, `opendota.com`, `dotabuff.com`, `/profiles/` address | Yes | Nothing |
| Link by `/id/<name>` | Only the refusal message | Steam key: the link itself |
| Profile, last match, match detail (unparsed, and a parsed one if to hand) | Yes | Nothing |
| Parse request on a normal match | Yes, 10 units, lower priority | OpenDota key: higher priority, event matches |
| Tracker posts a newly played match, once, and not again after a restart | Yes | OpenDota key: no daily cap |
| Patch-note post | Yes, given a way to post a post already published | Nothing |
| Messages for an unknown account and a private history | Yes | Nothing |
| Remaining-budget headers read | Yes | Keyed answers carry only the minute header |

A 429 is not provoked on the live services; the tests cover it.

## 7. Load-bearing claims

Read on 2026-12-26.

1. Deployed limits. `"freeCallLimit":3000,"freeRateLimit":60,"premRateLimit":3000`.
   <https://api.opendota.com/api/metadata> (live).
2. Price. `premRateLimit,m=.01` with unit `l=100`, shown as "$price per $unit calls".
   <https://www.opendota.com/assets/index-xn2Hx0bp.js> and <https://www.opendota.com/assets/en-US-Bj5-rAjO.js>.
3. A key needs payment. "Getting an API key requires a linked payment method."
   <https://www.opendota.com/assets/en-US-Bj5-rAjO.js>.
4. The key is created on return from checkout. `const apiKey = crypto.randomUUID();`
   <https://github.com/odota/core/blob/8ceb7fef9635d758949cb8054b8bcd89749390bc/svc/api/keyManagement.ts>.
5. A very new account may be refused a key. "Account ID requirement (delta from max) for generating API keys".
   <https://github.com/odota/core/blob/8ceb7fef9635d758949cb8054b8bcd89749390bc/config.ts> (default `"0"`).
6. Key header. "API key can also be sent using the authorization header".
   <https://api.opendota.com/api> (OpenAPI 31.1.1).
7. Event parses need a key. "API key required to parse event matches".
   <https://github.com/odota/core/blob/8ceb7fef9635d758949cb8054b8bcd89749390bc/svc/api/spec.ts>.
8. The daily 429 happens. "This matches the counter not having reset at 2026-11-10 00:00 UTC."
   <https://github.com/odota/core/issues/3003> (2026-11-11).
9. Load. "trying to complete a data migration while also dealing with 2.5x normal load."
   <https://github.com/odota/web/issues/3431> (2026-11-23).
10. OpenDota's terms. "The service is provided on a best-effort basis."
    <https://blog.opendota.com/2014/08/01/faq/> (2014-08-01).
11. History refused. `if (body?.result?.status === 15) {` with "player %s disabled match history".
    <https://github.com/odota/core/blob/8ceb7fef9635d758949cb8054b8bcd89749390bc/svc/fullhistory.ts>.
12. Retrieval on request. "You will only retrieve Steam Data about a Steam end user as requested".
    <https://steamcommunity.com/dev/apiterms> (July 2010).
13. Call cap. "You are limited to one hundred thousand (100,000) calls" per day. Same page.
14. Who gets a key. "all that is required is a Steam account and the domain name".
    <https://partner.steamgames.com/doc/webapi_overview/auth>.
15. Key header. "setting the 'x-webapi-key' request header value." Same page.
16. Limited accounts. "until an account has spent at least $5.00 USD in Steam", covering "Accessing the Steam Web API".
    <https://help.steampowered.com/en/faqs/view/71D3-35C2-AD96-AA3A>.
17. Authenticator approval. "it is pending approval via the Steam Guard Mobile Authenticator".
    <https://steamcommunity.com/discussions/forum/1/4299321840540926741> (2024-03-22).
18. Vanity needs a key. "Required parameter 'key' is missing".
    <https://api.steampowered.com/ISteamUser/ResolveVanityURL/v1/?vanityurl=valve> (HTTP 400, live).
19. 7.42's post. Title `7.42 Gameplay Update`, no `patchnotes` tag, "Patch 7.42 is out now".
    <https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=570&count=100&maxlength=0&feeds=steam_community_announcements>
    (live).
20. Required properties. "adding a default value to the property, which automatically makes it optional".
    <https://github.com/Kotlin/kotlinx.serialization/blob/v1.9.0/docs/basic-serialization.md> (v1.9.0).

## 8. Gaps

- **How long a Steam key takes, and what a bot without a web domain enters,** are not published; the form needs a
  sign-in and was not opened.
- **OpenDota has no written terms on caching or a public bot,** as in October. No message was sent.
- **The value of OpenDota's new-account threshold in production** is unknown.
- **Whether the October fault can recur,** and whether 2.5x load persists, are not known. No public status page was
  found.
- **The delay from a match ending to `recentMatches` listing it** for one account is still not measured; the live check
  is the first chance.
- **Today's public sample is all event matches,** so unparsed-field presence was checked on an event match and on
  October's sample, not on a fresh ranked match.
- **The patch rule is fitted to past titles.** A patch posted under a new form with no tag, version or link is missed,
  as 7.39 is. Comparing `odota/dotaconstants` patch versions would be a second signal; it is not proposed, since a late
  catch-up post adds more machinery than it is worth at this scale.
