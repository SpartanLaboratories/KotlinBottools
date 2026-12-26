# The sources of the later games and of the weather, as they stand on 2026-12-26

Checked 2026-12-26 (UTC) against
[`game-and-weather-data-sources.md`](../../1-bottools-consolidation/research/game-and-weather-data-sources.md), read
2026-10-20 and called "the earlier file" below. It holds the endpoints, shapes and terms, which are not repeated here.

## 1. Question

Do the sources behind MagicBot's three later games (MagicBot#6 Marvel Rivals, MagicBot#7 Path of Exile 2, MagicBot#8
No More Room in Hell) and its weather command still stand, what does each give today, and should the three games keep
their order?

An answer has to respect: a public bot that is free to its users is allowed to use the source; the cost to the owner is
stated; no site is scraped against its terms; each game is one feature release of MagicBot after `1.0.0`; Path of
Exile 2 is the first user of the library's economy capability and No More Room in Hell the first of its achievements
capability.

## 2. Bottom line

- **Change the order to Path of Exile 2, No More Room in Hell, Marvel Rivals** (MagicBot#7, #8, #6).
- **Marvel Rivals cannot be built as scoped.** The community API has not loaded since at least July 2026, there is no
  official one, and Tracker Network's terms forbid scraping. What is left is official Steam data: patch notes without a
  key, and playtime and achievements for Steam players with one. There is no rank and no match data.
- **Path of Exile 2 is the surest and cheapest.** Economy data needs no key, application or money. The game has reached
  `1.0.0`. New applications to Grinding Gear Games are still closed, so profiles and ladders stay out.
- **No More Room in Hell stands unchanged** on the Steam Web API. Its audience on Steam is small (230 players at one
  reading; its paid sequel had 1,170).
- **The one owner's step is a Steam Web API key:** a Steam account that has spent at least US$5, a domain name and
  acceptance of the terms. It is due before MagicBot#8, or earlier if the Dota 2 features take a key.
- **Weather stands.** Open-Meteo stays free and keyless for a bot without subscriptions or advertising. It now sends
  rate-limit headers, and its pricing page shows a monthly limit of 300,000 calls.

## 3. Findings

Tiers: **single source** (the provider's own page, about its own service), **observed** (a keyless call or page load on
2026-12-26), **common practice** (what comparable code visibly does), **weak** (a search summary; page not read).

### 3.1 Marvel Rivals

| Earlier findings said | What holds today |
| --- | --- |
| No official API | Unchanged. `developer.marvelrivals.com` still does not resolve (observed). |
| `marvelrivalsapi.com` answers 502; its docs are up | Unchanged (observed). Reported broken since [2026-07-20][mr-i1]; its `status.` host is also 502. |
| Plans and free tier unread | Read from an [archived home page][mr-arch] of 2026-05-31: see below. No terms page was found. |
| Tracker Network unverified | Its [terms][tt-tos] (updated 2026-10-28) forbid scraping. It offers no Rivals API (weak). |
| The phase rests on one community API | It has no working source for rank, match history or match detail. |

- **The community API is, in effect, gone.** (observed, plus single source) Every path tried returns Cloudflare's
  `error code: 502`. Three issues on its wrapper are open with no reply from a maintainer: [does it exist][mr-i1]
  (July, answered by a passer-by "think its sadly dead"), a note that it [has faded][mr-i2] (September) and
  [is it coming back][mr-i3] (October). A [second project's issue][mr-rjs] reports the same, the key page included, so
  no new key can be made. No shutdown notice was found.
- **What it offered while it ran.** (single source, snapshot of 2026-05-31) Basic: US$0 a month, 3,000 requests a day,
  "Basic player stats". Premium: US$6 a month, 20,000 requests a day, "Full player stats".
- **Other community routes are not permitted ones.** (common practice) The wrappers that still work read other sites'
  internal data: [`mrivals`][mrivals] describes itself as a "wrapper/scraper" over Tracker Network, and
  [`rivals-api`][rivals-api] combines three fan sites, Tracker.gg among them.
- **Steam gives an official, smaller set** for app 2767030 (observed): patch notes from `GetNewsForApp` (the last two
  a week apart, titled like "Marvel Rivals Version 20261224 Patch Notes"), the player count (72,801) and global
  achievement percentages, all without a key. The store lists 49 achievements. With a key, the same per-player calls as
  for No More Room in Hell give persona, playtime and achievements. That covers players on Steam only, not consoles, and
  no match or rank.

### 3.2 Path of Exile 2

| Earlier findings said | What holds today |
| --- | --- |
| "We are currently unable to process new applications" | Unchanged on the [developer page][ggg-index] (no page date). |
| The changelog's newest entry is 21/07/2026 | It is 18/12/2026, ["PoE2 - 1.0.0"][ggg-log]: the game has left early access. |
| The official API carries leagues, ladder and characters | Unchanged, and still behind an approved application. Ladder top 1,000. |
| poe.ninja: economy endpoints allowed, no SLA | [Unchanged][ninja]. One new exchange type, `Forgemarks`. |
| Public currency feed: hourly history | Unchanged and keyless. A recent hour loads directly (below). |

- **Still closed.** (single source) The sentence stands, and no date for reopening was found. Profiles, characters and
  ladders cannot be built.
- **poe.ninja answers for the new leagues.** (observed) `leagues` returns `Conquerors of Wraeclast` first, then its
  hardcore form, `Standard`, `Hardcore`, `Early Access` and its hardcore form. The exchange overview returned 53 lines
  and the unique-weapon overview, not called in October, 191, with the fields the earlier file names. Both sit behind
  `cache-control: public, max-age=600`. No numeric limit is published.
- **The official feed works for recent hours.** (observed) `.../currency-exchange/poe2/<start of an hour, unix>` for
  three hours back returned 4,708 markets (220 KB), private leagues among them. The [reference][ggg-ref] calls the id a
  code "received from this endpoint", so computing it is not a written guarantee. It covers currency pairs only.
- **New and public, outside the phase:** an Endgame Castles endpoint (observed, no key). It gives castle ownership, not
  prices, and carries account names.
- **Audience.** (observed, one reading) 368,602 players on Steam for app 2694490.

### 3.3 No More Room in Hell (app 224260)

| Earlier findings said | What holds today |
| --- | --- |
| Free to play, 115 achievements | Unchanged (observed). Global percentages and player count answer without a key. |
| Per-player calls need a user key | Unchanged: [a Steam account and a domain name][steam-auth]. |
| Terms last updated July 2010; 100,000 calls a day | [Unchanged][steam-terms]. Retrieval only as the person asks, so commands only. |
| Sequel is a separate app, not covered | The sequel is out (app 292000, paid, 35 achievements, release date 11 Aug 2026). |
| Conditions on limited accounts unread | A [limited account][steam-limited] cannot use the Web API until US$5 is spent. |

- **The game is not shut down.** (observed, its Steam news) Its maker released "NMRiH Networking Update (1.15)",
  posted 2026-09-01.
- **Audience.** (observed, one reading) 230 players for the original, 1,170 for the sequel.
- **News is keyless** through `GetNewsForApp`, but posts are rare: before September 2026, the newest update posts for
  this game are from March and April 2025.

### 3.4 Weather

| Earlier findings said | What holds today |
| --- | --- |
| Free for non-commercial use: 10,000 a day, 5,000 an hour, 600 a minute, per IP | [Unchanged][om-terms]; the page's source has no commit since 2026-10-19. |
| CC BY 4.0 with a visible link; GeoNames credited | [Unchanged][om-licence], no commit since 2026-10-19. |
| No quota or rate-limit header | **Changed:** `X-RateLimit-Cost`, `-Limit`, `-Remaining`, `-Reset`, `-Window`, [added 2026-10-26][om-rl]. |
| (no monthly figure) | The [pricing page][om-price] shows 300,000 calls a month for the free tier. |
| Forecast and geocoder fields | Still there. `90210`, `10115`, `SW1A 1AA` and `Springfield` behave as before. |
| Zippopotam.us resolves `/de/10115` to Berlin | Unchanged (observed). |

- **Geocoder ranking has moved.** (single source) [Commits after 2026-10-19][om-geo] change how partial and
  alternative-name matches are scored, and the service moved to a beta of its web framework's next major version on
  2026-12-18.
  The four queries above return the same places. Result order is not a contract.

## 4. How comparable projects do it

- **Marvel Rivals:** the typed wrappers the earlier file names still point at the dead host. The working ones aggregate
  fan sites (3.1), which moves the permission problem into a dependency.
- **Path of Exile 2 prices:** poe.ninja tells app authors to [proxy and cache through their own backend][ninja], which
  a bot does by nature. See the earlier file, section 4, for PoE 2 tools.

## 5. Pitfalls

- **A release queue behind a dead source.** In the present order, MagicBot#7 and #8 wait on MagicBot#6, and with them
  the proof of both library capabilities.
- **A Steam-only Marvel Rivals release placed before MagicBot#8** would become the first user of the achievements
  capability.
- **League names change at every league.** Read them from `leagues`; an enum or a configured default breaks, as at
  `1.0.0`.
- **The two poe.ninja overviews are spelled differently:** `sparkline` in the exchange response, `sparkLine` in the item
  response. They need separate wire classes.
- **The official currency feed lists private leagues,** whose names are chosen by players. Filter to the league ids from
  `leagues` before showing anything.
- **Grinding Gear Games asks for a User-Agent built from a client id,** which an unregistered application does not have.
  Send an honest app name, version and contact.

## 6. Recommendation for this repo

**Order: MagicBot#7, then MagicBot#8, then MagicBot#6.** This puts first the game with two keyless sources and no
owner's step, proves economy and achievements in the two releases after `1.0.0`, and leaves the one phase without a
match-data source where nothing waits on it. Keeping the present order is rejected: it blocks two buildable releases.

- **MagicBot#7, Path of Exile 2.** Scope unchanged. An `EconomySource` port with poe.ninja behind it; the official feed
  stays a possible second implementation for currency. Drop the dependency on MagicBot#6.
- **MagicBot#8, No More Room in Hell.** Scope unchanged. Write the Steam provider with the app id as a constructor
  value, so Marvel Rivals reuses it. Offering the sequel as well would be a wider scope, not a different source.
- **MagicBot#6, Marvel Rivals.** Shrink it to patch-note posts through the library's `SteamNewsSource(2767030, filter)`
  (`architecture.md` §7.5), plus Steam playtime and achievements from the provider of MagicBot#8. Drop rank, match
  history and match detail from the phase. It then costs little and needs no new key. If a release without match
  statistics is not worth making, the alternative is to take the phase out of the release order until a permitted source
  exists. Either way, no other unit is to depend on it, and its start reads the sources again.

| Owner's step | For | When | Cost |
| --- | --- | --- | --- |
| Choose a public contact for the User-Agent | Path of Exile 2 | before MagicBot#7 runs | none |
| Get a Steam Web API key (account, domain name, terms) | MagicBot#8, then #6 | before MagicBot#8's first live use | US$5 spend if the account is limited; a domain name |
| Keep the bot free of subscriptions and advertising | Weather | from the first live start | donations stay allowed |
| Marvel Rivals community key | nothing today | only if that site returns | US$0 or US$6 a month (May 2026 prices) |

A privacy policy naming Valve, Open-Meteo and GeoNames is needed as the earlier file says. No application to Grinding
Gear Games can be filed today.

**Weather plugin (KotlinBottools#14).** The design holds. Keep the local call budget, add the monthly figure to it, and
treat the `X-RateLimit-*` headers as optional input: parse them when present and never require them.

## 7. Load-bearing claims

1. The community site has been broken for months. "the API site, besides the documentation, no longer loads"
   [wrapper issue 1][mr-i1], 2026-07-20. Observed 502 on 2026-12-26.
2. It was never sanctioned. "was not explicitly made usable by their entities for third parties"
   [introduction page](https://docs.marvelrivalsapi.com/introduction-1284853m0), modified 2025-07-25.
3. Its plans. "3,000 requests / day" (US$0) and "20,000 requests / day" (US$6 a month),
   [archived home page][mr-arch], 2026-05-31.
4. No scraping of Tracker Network. "use manual or automated software, devices, or other processes to “crawl,” “scrape,”"
   [terms][tt-tos], updated 2026-10-28.
5. Steam carries Marvel Rivals patch notes without a key. "Marvel Rivals Version 20261224 Patch Notes"
   [`GetNewsForApp`](https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=2767030&count=3&feeds=steam_community_announcements),
   2026-12-26.
6. Applications are closed. "We are currently unable to process new applications." [developer page][ggg-index],
   2026-12-26.
7. The game is at `1.0.0`. "PoE2 - 1.0.0: Conquerors of Wraeclast" [changelog][ggg-log], updated 18/12/2026.
8. poe.ninja allows the economy endpoints. "Public access to the economy endpoints is allowed but incidental."
   [API reference][ninja], 2026-12-26.
9. It asks for identification. "Send a descriptive User-Agent that identifies your app and a contact."
   [API reference][ninja], 2026-12-26.
10. The official feed is public and historical. "The Currency Exchange endpoint is now available publicly."
    [changelog][ggg-log], 3.29.0, 21/07/2026; "there isn't any way to get data from the current hour"
    [reference][ggg-ref], 2026-12-26.
11. User keys are open to anyone. "all that is required is a Steam account and the domain name"
    [authentication page][steam-auth], 2026-12-26.
12. Limited accounts have no Web API. "Accessing the Steam Web API" (in the list of unavailable features) and "You will
    need to spend at least $5.00 USD within the Steam store." [support page][steam-limited], 2026-12-26.
13. Retrieval is on request only. "only retrieve Steam Data about a Steam end user as requested"
    [API terms][steam-terms], July 2010.
14. Open-Meteo's free tier is non-commercial. "You may only use the free API services for non-commercial purposes."
    [terms][om-terms], 2026-12-26.
15. What counts as commercial. "Websites or apps that have subscriptions or display advertisements." [terms][om-terms],
    2026-12-26.
16. Attribution. "You must include a link next to any location Open-Meteo data are displayed" [licence][om-licence],
    2026-12-26.
17. Monthly limit. "300.000 calls / month" [pricing][om-price], 2026-12-26.
18. Rate-limit headers are new. "feat: X-RateLimit-* headers (#2263)" [commit][om-rl], 2026-10-26; observed on a
    forecast response on 2026-12-26.

## 8. Gaps

- **Whether the Marvel Rivals community API returns.** Nothing says it has ended or will come back. No terms of
  service of it were ever read; which calls its free plan covered, match history above all, is unknown.
- **Tracker Network's "no Rivals API"** comes from a search summary of its forum, which refused the page load.
- **NetEase's user agreement** was not read; nothing in the recommendation reads NetEase's own services.
- **Marvel Rivals on Steam with a key:** whether the game defines per-player statistics, and what the achievements'
  names are, needs a key.
- **When Grinding Gear Games reopens applications,** and how an unregistered application is to identify itself to the
  public endpoints.
- **The Steam key form** needs a sign-in: whether the domain name must be one the owner controls is not established,
  nor whether the owner's account is limited.
- **No More Room in Hell:** statistics beyond achievements, and the answer for a private profile, need a key.
- **Player counts** are single readings on Steam and leave out other platforms.
- **The monthly Open-Meteo figure** is on the pricing page, not in the terms; whether the server enforces it was not
  established.
- **Zippopotam.us** still publishes no terms that were read; one call was made and its pages were not re-read.

None of these blocks the order. The one choice left open by the evidence is whether Marvel Rivals ships in the smaller
shape or leaves the release order.

[mr-i1]: https://github.com/MarvelRivalsAPI/MarvelRivalsAPI-Wrapper/issues/1
[mr-i2]: https://github.com/MarvelRivalsAPI/MarvelRivalsAPI-Wrapper/issues/2
[mr-i3]: https://github.com/MarvelRivalsAPI/MarvelRivalsAPI-Wrapper/issues/3
[mr-rjs]: https://github.com/MatthewSH/rivalsjs/issues/18
[mr-arch]: http://web.archive.org/web/20260531012256/https://marvelrivalsapi.com/
[tt-tos]: https://thetrackernetwork.com/home/tos
[mrivals]: https://github.com/iFraan/mrivals/blob/5921883df8d3d193aa40b16e64c027a5a16d60d3/README.md
[rivals-api]: https://github.com/GS-Rionnag/rivals-api/blob/55517663252132785dfc47cb04b81001a943e7d5/README.md
[ggg-index]: https://www.pathofexile.com/developer/docs/index
[ggg-log]: https://www.pathofexile.com/developer/docs/changelog
[ggg-ref]: https://www.pathofexile.com/developer/docs/reference
[ninja]: https://poe.ninja/docs/api
[steam-auth]: https://partner.steamgames.com/doc/webapi_overview/auth
[steam-terms]: https://steamcommunity.com/dev/apiterms
[steam-limited]: https://help.steampowered.com/en/faqs/view/71D3-35C2-AD96-AA3A
[om-terms]: https://open-meteo.com/en/terms
[om-licence]: https://open-meteo.com/en/licence
[om-price]: https://open-meteo.com/en/pricing
[om-rl]: https://github.com/open-meteo/open-meteo/commit/aeab72e33
[om-geo]: https://github.com/open-meteo/geocoding-api/commits/main/?since=2026-10-19
