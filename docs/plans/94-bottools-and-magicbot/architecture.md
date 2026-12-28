# Systems design: one roadmap for bottools and MagicBot

Covers: [SpartanLaboratories/KotlinBottools#94][kb94], "Roadmap: bottools and MagicBot".

This document orders the work that takes the `bottools` library and the bot built on it, MagicBot, to their `1.0.0`
and through the releases planned after it: the library's open phases, MagicBot's phases, and what both need first from
the organization's build framework and its release process. It designs no unit: each unit has, or gets, an issue of its
own in the repository its work lands in, and its design or plan is written there.

Status: systems design — implementation plans to follow.

Related: the library's first roadmap, [`roadmap.md`][first-roadmap], its design, [`architecture.md`][first-design], and
what it left behind, [`consequences.md`][first-cons], all in `../1-bottools-consolidation/`; the findings this order
rests on, [`research/README.md`][r-readme]; the build framework's roadmap, [its `architecture.md`][bf-roadmap]
([SpartanLabsBuildFramework#65][bf65]); and the roadmap of the game client's split, [its `architecture.md`][sg-roadmap]
([SpartanGraphics#22][sg22]), which shares one unit with this one. A path in another repository is given from that
repository's root. An issue without a repository's name is KotlinBottools'.

**Terms.** A *tracking issue* is an issue whose parts are its sub-issues; it closes with the last of them. A *unit* is
an issue or a tracking issue that this roadmap orders: #94 is blocked by each unit and is the parent of none. An *entry*
is one line of the order in section 10.2: a unit, a sub-issue of a unit that is a tracking issue, or the design of a
tracking issue. A design is done when its document is on its repository's default branch and the issues it leads to
are filed and linked; the tracking issue itself stays open, and a need of it is met when it closes. An entry *needs*
another when it cannot land without it. A need is met in one of two ways:

- **L**, by landing: the needed work is on its default branch;
- **P**, by a published version: Maven Central serves the version of a named artifact that the needed work's landing
  gave it.

Where an entry only comes *after* another, neither needs the other, and the entry says "after"; an "after" holds the
later entry back as a need does, and after a design means once that design is done. An entry is *free* when its needs
are met and what it comes after is done; it is *held* while a need of the second kind waits for Maven Central. An
*owner's step* is something only a person can do, listed in section 10.7; some of them hold an entry back too. A
*sibling checkout* is the library's repository checked out beside MagicBot's and included in MagicBot's build, which is
how MagicBot builds against a library that has no release yet; Gradle calls the result a composite build. A *snapshot*
is a build of the library's default branch published under its `-SNAPSHOT` version. The *live check* is the entry in
which the owner runs the bot in a Discord test server and goes through a list by hand.

## 1. Requirements

- **One order over everything the two tracking issues hold:** the library's open phases ([#5][kb5] to [#18][kb18]),
  MagicBot's ([MagicBot#2][mb2] to [MagicBot#8][mb8]), and what they need from the build framework and the release
  process. Every other open issue of the two repositories has a place in it or a stated reason to stay outside.
- **Both tracking issues stay.** [#1][kb1] keeps its sub-issues and stays the home of the library's design, amended
  where this roadmap changes it. [MagicBot#1][mb1] gets a design in MagicBot's own repository before any of its
  sub-issues is taken up. The desktop manager ([#19][kb19]) leaves #1 and stays open by itself.
- **MagicBot is designed on the library's core as built.** Its design follows [#5][kb5] to [#9][kb9] and comes before
  MagicBot#2. It uses what is built and states what it still needs of the library. What is written about MagicBot
  before it is its material, and only what section 7.3 lists binds it. The library's plan answers each need in an
  entry of its own, `library-additions`, where #1 and this roadmap are gone over again.
- **A live check before the release.** MagicBot's phases, [MagicBot#2][mb2] to [MagicBot#5][mb5], end at code that
  builds and tests prove. One issue then has the owner start the bot on their own computer and go through a short list
  in a test server. The library's `1.0.0` waits for its closing. Where the Discord application exists earlier, each
  phase from MagicBot#2 on also starts the bot for real.
- **The predecessors' data stays outside.** [MagicBot#4][mb4] ends at an importer proven on made-up data. The import of
  the real data follows MagicBot `1.0.0`, on the machine that will host the bot, in an issue of its own that is no part
  of this roadmap and holds back neither release. The copies are kept until that import's report has been checked. No
  work of this roadmap reads, quotes or names anything from them.
- **What lands in the library is published as a snapshot, automatically,** before `1.0.0` and between its later
  releases: after each release the default branch moves to the next `-SNAPSHOT` version, and a release starts with a
  change that takes `-SNAPSHOT` off. The release process changes for it first, and the automation stands before
  [#16][kb16], whose check of MagicBot against published files then uses a real snapshot.
- **The framework's roadmap decides how the framework is built.** [#89][kb89] and
  [SpartanLabsBuildFramework#67][bf67] stay units of it, and nothing here contradicts it.

**What the order holds to:**

- A unit lands in one repository, once, and never waits for its own release in the middle.
- Every need is marked L or P, a P with its artifact; an order that is no need is called one.
- It can be worked one entry at a time or with every free entry at once, by whoever takes the next free entry. An
  owner's step is named with its entry, and an entry that one holds back is passed over until the step is done
  (section 10.7).
- A landing that gives an artifact a released version is released by the organization's release process, within seven
  releases a month for the namespace `io.github.spartanlaboratories` ([the framework's roadmap][bf-roadmap], section 2).

**Acceptance criteria:**

1. Every open issue of KotlinBottools and of MagicBot is a unit, a sub-issue of one, or named in section 4 with its
   reason.
2. Section 10.2 gives each entry its needs, what it comes after and its owner's steps. Walked from its first entry to
   its last, no entry waits for a later one, for itself, or for something this document does not name.
3. No entry's landing spans two repositories. The archiving's writes in the predecessors are steps of the owner
   (section 10.7).
4. MagicBot `1.0.0` is tagged on a build that resolves `bottools` `1.0.0` from Maven Central alone, after the live
   check has closed.
5. Each issue whose links or text change is listed in section 10.4, and each new issue in section 10.6.
6. Each need that MagicBot#1's design states is answered in the library's plan before any entry builds on the answer.

## 2. Current state

Baseline: this repository at `9af37da`, with the issues, links, branches and tags of the five repositories read on
GitHub, and the published versions on Maven Central, on 2026-12-26 (UTC).

### 2.1 The repositories

| Repository | State | Read at |
|---|---|---|
| KotlinBottools | Six modules at `1.0.0-SNAPSHOT` ([`BotToolsBuild.kt:45`][f-version]); code in `bottools-core` alone. Its own `build-logic`, Kotlin 2.5.0-RC and Dokka 2.3.0 ([`settings.gradle.kts:6-8`][f-settings]), Gradle 9.7.1. `legacy/` holds the old code, unbuilt (46 files). No tag. [`release.yml`][f-release] checks a pushed tag, `1.0.0` or `v1.0.0`, and creates nothing. The ruleset of `main` requires `Secret scan (gitleaks)`, `Build (gradlew build)`, `API docs (Dokka)` and `build-logic (TestKit)` | `main` `9af37da` |
| MagicBot | Public. It holds `.gitleaks.toml`, `LICENSE` and `README.md`: no code, no workflow, no ruleset, no milestone, no tag; Pages is off | `main` `9cdcc59` |
| SpartanLabsBuildFramework | Released at `1.0.0`: `build-base`, `build-jvm-library`, `build-publishing`, `build-catalog` and `markers-core`, tagged `1.0.0` and `markers-core-1.0.0`. Its roadmap is being worked: [SpartanLabsBuildFramework#23][bf23] has landed, and no release has followed `1.0.0` yet | `main` `c9b3b6a`; Maven Central |
| SpartanLaboratories/.github | The shared workflows [`library-release.yml`][wf-release], [`library-publish.yml`][wf-publish] and [`library-rehearse.yml`][wf-rehearse]. `main` has no ruleset, and the environment `maven-central`, which holds the credentials, admits that branch alone | `main` `5bf7b82` |
| WebTools | `webtools-http` `1.0.0` and `1.0.0a` and `webtools-feeds` `1.0.0` are released; `webtools-http` publishes its test fixtures as a variant. [WebTools#55][wt55] is closed | `master` `8116494`; Maven Central |

### 2.2 The links that exist today

| Issue | Parent | Blocked by, open issues only |
|---|---|---|
| [#5][kb5], [#6][kb6], [#8][kb8] | #1 | — |
| [#7][kb7] | #1 | #5 |
| [#9][kb9] | #1 | #8 |
| [#10][kb10], [#14][kb14], [#15][kb15] | #1 | #7, #8, #9 |
| [#11][kb11], [#12][kb12], [#13][kb13] | #1 | #7 |
| [#16][kb16] | #1 | #5 to #15; MagicBot#2 to MagicBot#5 |
| [#17][kb17], [#18][kb18] | #1 | #16 |
| [#19][kb19] | #1 | — |
| [#89][kb89] | — | .github#36. It blocks SpartanLabsBuildFramework#65 |
| #47, #56, #58, #60, #74, #76, #79, #83, #85, #91, #94 | — | — |
| [MagicBot#2][mb2] | MagicBot#1 | #6, #7, #8; SpartanLabsBuildFramework#67 |
| [MagicBot#3][mb3] | MagicBot#1 | MagicBot#2; #9, #10 |
| [MagicBot#4][mb4] | MagicBot#1 | MagicBot#2, MagicBot#3; #6, #10, #11 |
| [MagicBot#5][mb5] | MagicBot#1 | MagicBot#2; #6, #7 |
| [MagicBot#6][mb6] | MagicBot#1 | #10, #16 |
| [MagicBot#7][mb7], [MagicBot#8][mb8] | MagicBot#1 | #10; MagicBot#6 for the first, MagicBot#7 for the second |
| [MagicBot#9][mb9] | — | — |
| [.github#36][gh36] | — | —. It blocks #89, both other roadmaps and six more issues |
| [SpartanLabsBuildFramework#67][bf67] | — | —. It blocks MagicBot#2 and SpartanLabsBuildFramework#65 |

#16 and the ten issues without a parent from #56 to #91 carry no `type:` label, and only #5 to #16 have a milestone,
`1.0.0`. MagicBot has no milestone.

### 2.3 Outside facts the order rests on

| Fact | Established in |
|---|---|
| The release process publishes no `-SNAPSHOT`: its written rules exclude one, and the shared rehearsal refuses one in its check of the inputs and in its check of the files | [`library-rehearse.yml`][wf-rehearse]; [summary][r-readme], "Snapshots before `1.0.0`" and "On the repositories' own side" |
| Maven Central's snapshot repository is an ordinary Maven repository behind one switch of the namespace, "Enable SNAPSHOTs", which only its owner can set and read. It keeps a build about 90 days. One timestamp and build number can be given to all six artifacts | [`central-snapshot-repository.md`][r-central], F1, F2, F7 |
| A scheduled workflow in SpartanLaboratories/.github can publish a library's snapshots with the credentials where they stand today and with no means for a library to start a release | [`snapshot-automation.md`][r-snap], section 6 |
| Beside each artifact the snapshot repository holds a list of that artifact's versions, which each upload brings up to date | [`central-snapshot-repository.md`][r-central], F5 and section 6, step 4 |
| A composite of two builds works with the framework's released plugins, each build loading its own plugins; on Gradle's default memory it fails after a few builds. Two framework versions side by side were not run | [`composite-with-the-build-framework.md`][r-composite], sections 3.2 to 3.4 and 8 |
| A consumer of the library needs Kotlin 2.4.0 or later, and reads what the release candidate compiled | [`kotlin-2-5-consumers.md`][r-kotlin] |
| `webtools-http` `1.0.0a` and `webtools-feeds` `1.0.0` resolve together under strict pins, in the library and through its umbrella module. Gradle orders `1.0.0a` below `1.0.0`, so only a strict pin holds it | [summary][r-readme], "The library on the released WebTools"; [`webtools-consumption.md`][r-webtools] |
| Nothing Discord asks has a waiting time that has to start early. A privacy policy is owed from the first use by another person, App Verification opens above 75 servers, and no sandbox exists | [`discord-before-going-live.md`][r-discord], sections 3.2 to 3.4 |
| The Dota 2 sources give everything without a key, save vanity profile addresses, which need a Steam Web API key | [`dota-2-sources-today.md`][r-dota], section 2 |
| Path of Exile 2's economy data needs no key; No More Room in Hell needs the Steam key; Marvel Rivals has no permitted source of rank or matches. Open-Meteo shows a monthly limit of 300,000 calls | [`later-game-and-weather-sources-today.md`][r-games], sections 2 and 3 |
| An issue has one place and one set of values in a Project, and a new Project moves closed issues to `Done` by itself while its three `Status` options keep their ids | [`project-over-several-repositories.md`][r-project] |
| An archived repository takes no edit, so issues and README come first and the archive switch last | [`rename-visibility-archive-sequence.md`][r-archive] |

### 2.4 What has changed since the first roadmap

- **WebTools has released what the library needs.** The first step of #16 is met, and the machinery [#9][kb9] was to
  build for an unreleased WebTools has no purpose left.
- **The organization has a build framework and a release process.** The first roadmap has the library publish by hand
  with conventions of its own. Releases are now made by the release process through the shared workflows, and #89 moves
  the library's build onto the framework.
- **Phases 0 to 2 have landed** (#2, #3, #4), and left follow-ups for later phases (section 4).
- **The sources of the later games have moved** (section 2.3), and the organization has a standard for a project site
  ([its Dokka page][pol-dokka]), which [MagicBot#9][mb9], [#83][kb83] and [#85][kb85] answer to.

## 3. Assumptions

| # | Assumption | If it is false |
|---|---|---|
| A1 | The snapshot repository takes the upload script's files as the findings describe, and "Enable SNAPSHOTs" can be switched on | `snapshots` falls back to Maven's `deploy:deploy-file`, which the findings name as second choice: the six artifacts then share no timestamp. With no upload at all, this document changes: MagicBot's check runs against the library published to a folder on its own runner, #16 loses its need of `snapshots`, and the version between two releases (section 10.5) has no reader left |
| A2 | The framework's roadmap reaches its first fix release before this one reaches `ready-for-1-0-0` | Section 7.1's rule holds: what is left of that release is worked there, as entries of that roadmap, and #89 follows |
| A3 | The library's skip of its test-fixtures variants works on top of the publishing plugin's publication (that roadmap's A2) | As that roadmap says: its `test-fixtures` unit moves ahead of #89, or #89 keeps the library's own publishing convention until then. The marker and the released Kotlin still land with #89 |
| A4 | The composite works with two framework versions, and on GitHub's runners | MagicBot and the library hold one framework version, and MagicBot#1's design says which follows the other |
| A5 | MagicBot#1's design moves nothing that section 7.3 lists as binding, whatever else it changes | The point is settled on #94 first, with a comment that says why, and this document changes before that design lands. Everything else the design changes follows section 7.5 |
| A6 | The organization's written rules take in all that H1 names: a listed library's snapshots, its version between two releases, and the release process setting the next version after a release | If they leave the next version to each landing, the first library entry that lands after a release sets it, and nothing else moves |
| A7 | The monthly limit leaves room for the releases of section 10.5 as they fall due | A deferred release holds the entries with a P need on it until it is served; the others go on |
| A8 | Every file that [#56][kb56] and [#58][kb58] are about lies in `legacy/` | `ready-for-1-0-0` corrects what lies outside before it closes them |
| A9 | The game services give, when each phase starts, what they gave on 2026-12-26 | MagicBot#1's design reads the sources again, and so does each of MagicBot#3, MagicBot#7, MagicBot#8 and MagicBot#6 when it starts; MagicBot#6 is the one most likely to change |

## 4. Non-goals and follow-ups

- **No unit is designed here,** MagicBot#1's design least of all: sections 7.3 and 7.5 say what binds and follows it.
- **Going into service has no issue:** the public switch, the install link, a new token, name, icon and description,
  and the policy's statement of where the bot runs. Where it will run is not settled, and settling it opens that work.
  It follows MagicBot `1.0.0`.
- **The import of the real data** is a MagicBot issue outside this roadmap (`real-import`, section 10.6), blocked by
  `magicbot-1-0-0`. Its first condition is the host.
- **App Verification and the intent application** are steps of a bot in service: the first at 75 servers.
- **No WebTools work.** The library takes two released versions under strict pins, each with its tag, its changelog
  entry and a CI behind it, and asks nothing more of that repository. What is left of [WebTools#58][wt58], its
  repository practices, stays WebTools' own.
- **The library's root on the framework's conventions.** Its root block, its settings block, its copy of the theme and
  the values its modules repeat go with the last unit of the framework's roadmap, `roots-adopt`, which gets an issue in
  each moved library. No entry here waits for it.
- **The tier of the published test fixtures and of the poker plugin:** each leaves Experimental in a later feature
  release of the library, once MagicBot has built against the first and a full game has been played on the second. No
  issue holds either yet.
- **A second Discord application** for work after the bot is in service, and **an OpenDota key,** which is worth getting
  only near the keyless budget.

**Open issues that are no unit:**

| Issue | What it is | Its place |
|---|---|---|
| [#47][kb47] | Sentences that two requests of the clone tools carry | Closed with this roadmap's filing: the finished history rewrite used those tools once, no later work uses them, and the one request built with those sentences came out right |
| [#56][kb56], [#58][kb58] | The old code logs through slf4j directly and leaves its imports ungrouped | They end with `legacy/`, in `ready-for-1-0-0` |
| [#60][kb60] | Ten planning documents name commits from before the history rewrite | Outside, at any time; it changes no entry |
| [#74][kb74] | The state board's record of each system's type and adoption | Outside, at any time. #89 changes what it records of the build |
| [#76][kb76] | The failure message of `verifyNoPublishedTestFixtures` | It ends with #17, which replaces the check |
| [#79][kb79] | The POM's `git://` address | It ends with #89: the publishing plugin writes the `https` address |
| [#85][kb85] | The version row of the API reference's header | It ends with #83, in the same stylesheet |
| [#19][kb19] | The desktop manager | It leaves #1 and stays open, with no place in this order |

**Follow-ups of the landed phases, and who carries each.** A dated note under each names the carrier (section 7.2).

| Follow-up | Recorded in | Carrier |
|---|---|---|
| The Kotlin pin to the released 2.5.0, with every test that runs again on it and the dumps; the detekt pin, with the tests of its configuration; the hand check before a release that the Kotlin is a released one | [Phase 1][p1-cons], section 6; the units of [Phase 2][p2-cons], each section 6 | #89: the framework carries Kotlin 2.5.0 and detekt 2.0.0-alpha.7 |
| The Dokka pin to the release that carries Dokka's pull request 4628, and the rule in `CONTRIBUTING.md` until then | [Phase 1][p1-cons], section 6 | #89 reads whether the framework's Dokka carries it; the rule stays until it does |
| The first snapshot, by hand | [Phase 1][p1-cons], section 6 | Replaced by `snapshots` |
| The form of the first release's tag | [Phase 1][p1-cons], section 6 | #16: `1.0.0` (section 10.5) |
| `legacy/` deleted, and the README written in full; of its five files with a verdict, the role of `ReactionRoles.xml` passes to #11's stored defaults and that of `logback.xml` to MagicBot's own | [Phase 1][p1-cons], section 6 | `ready-for-1-0-0`; #11; MagicBot#2 |
| MagicBot on Kotlin 2.4.0 or later | [Phase 1][p1-cons], section 6 | MagicBot#2: the framework's catalog brings 2.5.0 |
| The tiers that change once a consumer has built against them: implementing the storage interfaces, the configuration reader, the logging events, the page helpers | [Phase 2][p2-cons], section 6 | `ready-for-1-0-0` |
| MockK, declared by the first unit whose tests mock a collaborator; the event-capture helper into core's test fixtures; each new event catalogue in the uniqueness test | [Phase 2][p2-cons], section 6 | #5; #6, the first module outside core that logs |
| What each later phase takes from the core, listed phase by phase: #5 to #8, #10, #11, #13, #15, #17 and MagicBot#2 | [Phase 2][p2-cons], section 4 | Each of them, when it is planned; MagicBot#2's list goes to MagicBot#1's design first |
| The rules for the importer: the predecessors' default role and welcome message under the new setting keys; each subscription's key through the helpers of the module that owns its kind; every name through `parse`; every account link carried; no cursor reset on a second run | [Phase 2][p2-cons], section 4 | MagicBot#4 |
| WebTools before the library's release: its own release, and its repository practices | [The first roadmap's][first-cons], section 3.1 | Both are met as far as the library needs them (above) |
| Acceptance testing by a person, left to a later plan | [The first roadmap's][first-cons], section 3.2 | `live-check` |
| MagicBot's scan configuration: no global allowlist, the two path rules, the workflow's pattern | [Phase 0][p0-cons], sections 3 and 6 | MagicBot#2 (section 7.3) |
| Sixteen links in MagicBot#1 to MagicBot#8 to a deleted branch; MagicBot's README has two more | [Phase 0][p0-cons], section 6 | This roadmap's filing (section 10.4); the README's with MagicBot#2. One more, in the closed WebTools#55, stays |
| The predecessors archived with README pointers | [Phase 0][p0-cons], sections 2.1 and 4 | `predecessors-archived`, which also says what becomes of BotTools' webhook |
| The rehearsal repositories, and two credentials that may still be live | [Phase 0][p0-cons], section 6 | The owner's, outside this roadmap |
| A warning for an ignored `Result`; Mermaid on the API pages; the theme's storage key shared by two sites | The storage units of [Phase 2][p2-cons]; [Phase 1][p1-cons], section 5 | Outside: no issue holds them, and each can come in a later release without a break |

## 5. System inventory

The systems of a roadmap are its streams of work.

| Stream | Responsibility | Entries | Does not own |
|---|---|---|---|
| The release process | A library's release and its snapshots are made in one place, with the credentials in no library's reach | [.github#36][gh36]; `snapshots` | How far a library's version moves, which each landing's change says |
| The shared build | Both repositories build on the framework's released plugins | [SpartanLabsBuildFramework#67][bf67]; [#89][kb89] | How the framework is built: its own roadmap |
| The library | `bottools` to `1.0.0` and its later feature releases | [#1][kb1] with #5 to #18, `library-additions`, `ready-for-1-0-0`, `predecessors-archived`, `fixtures-released`, `capabilities-graduate` and `poker-released`; [#91][kb91]; [#83][kb83] | Anything of a game: a game is a consumer's |
| MagicBot | The bot: its design, its phases, its site, the live check, its `1.0.0` and the later games | [MagicBot#1][mb1] with MagicBot#2 to MagicBot#8, `live-check`, `magicbot-1-0-0`, `fixtures-adopted` and `poker-installed`; [MagicBot#9][mb9] | Hosting, going into service and the real data |

## 6. Interactions

A thin arrow reads "has to land before" (L). A thick arrow reads "has to be published before" (P). A dotted arrow reads
"lands before", an order that is no need. A rounded box is no entry of this roadmap. An arrow from or to a box of
entries stands for each of them. An arrow that another path implies is left out; section 10.2 has every need.

```mermaid
flowchart LR
  subgraph org["SpartanLaboratories/.github"]
    RP["#36 release process"]
    SNAP["new: snapshots"]
  end

  subgraph bf["SpartanLabsBuildFramework"]
    APP["#67 application conventions"]
    BFX(["the first fix release"])
    BFT(["#69 test fixtures"])
  end

  subgraph lib["KotlinBottools"]
    MOVE["#89 build on the framework"]
    LC["#91 list codec"]
    SH["#83 with #85: site headers"]
    subgraph core["the core"]
      P5["#5 commands"]
      P6["#6 SQLite storage"]
      P7["#7 runtime"]
      P8["#8 HTTP call surface"]
      P9["#9 WebTools adapter"]
    end
    ADD["new: library additions"]
    P10["#10 statistics"]
    subgraph plugins["the plugins"]
      P11["#11 reaction roles"]
      P12["#12 math"]
      P13["#13 admin"]
      P14["#14 weather"]
      P15["#15 feeds"]
    end
    READY["new: ready for 1.0.0"]
    REL["#16 release 1.0.0"]
    ARCH["new: predecessors archived"]
    P17["#17 published test fixtures"]
    RFX["new: fixtures released"]
    P18["#18 poker"]
    CAP["new: two capabilities leave Experimental"]
    RPK["new: poker released"]
  end

  subgraph bot["MagicBot"]
    DES["#1: its design"]
    M2["#2 first start"]
    M9["#9 site"]
    M3["#3 Dota 2"]
    M4["#4 importer"]
    M5["#5 public-bot obligations"]
    LIVE["new: live check"]
    M100["new: MagicBot 1.0.0"]
    MFX["new: tests on published fixtures"]
    M7["#7 Path of Exile 2"]
    M8["#8 No More Room in Hell"]
    M6["#6 Marvel Rivals"]
    MPK["new: poker installed"]
  end

  RP -.-> SNAP
  RP --> MOVE
  BFX -.-> MOVE
  P5 --> P7
  P8 --> P9
  core --> DES
  core --> ADD
  DES -.-> ADD
  ADD -.-> M2
  ADD -.-> P10
  ADD -.-> plugins
  P7 --> P10
  P9 --> P10
  P7 --> plugins
  P9 --> P14
  P9 --> P15
  LC -.-> P13
  DES --> M2
  APP ==> M2
  M2 --> M9
  SH -.-> M9
  M2 --> M3
  P10 --> M3
  M3 --> M4
  P11 --> M4
  M3 --> M5
  M9 --> M5
  plugins --> M5
  MOVE --> READY
  M4 --> READY
  M5 --> READY
  ADD --> READY
  READY --> LIVE
  LIVE --> REL
  SNAP --> REL
  REL ==> M100
  M100 --> ARCH
  REL --> P17
  BFT -.-> P17
  P17 --> RFX
  RFX ==> MFX
  M100 --> MFX
  M100 --> M7
  M100 --> M8
  M7 --> CAP
  M8 --> CAP
  M8 --> M6
  REL --> P18
  P18 --> RPK
  CAP --> RPK
  RPK ==> MPK
```

**What the arrows rest on:**

- **MagicBot#1 has no design, and a sub-issue of a tracking issue without one is not taken up.** Its design needs the
  core, #5 to #9, as built: it uses what stands and states what is missing, where a design written before the core
  could only guess at both. `library-additions`' design answers those needs in the library's plan (section 7.5),
  before all that a need could still change: MagicBot#2, #10 and the plugins. Its dotted arrows leave that design; its
  thin arrow leaves its closing, which `ready-for-1-0-0` needs.
- **MagicBot's first code builds with the application plugin as Maven Central serves it,** so
  SpartanLabsBuildFramework#67 is needed as a published version of the catalog, which gains the plugin's alias in that
  release. That code also makes its HTTP clients through the factory of `bottools-http`, whose default is #9's adapter
  (the library's design, section 7.4), so it needs #9 beside the surface #8 gives it.
- **The release process recognises a module of the publishing plugin before the library moves onto it.** The snapshot
  automation changes the same rehearsal, so it comes after .github#36 and not beside it.
- **#89 lands before the surface is settled.** It replaces the library's own `@SupportedExtension` with the one from
  `markers-core`, in another package, and brings the released Kotlin. Both are part of what `1.0.0` fixes, and no
  consumer sees either while nothing is released. Nothing before `ready-for-1-0-0` waits for it: the composite builds
  the library with the library's own plugins, whichever they are ([findings][r-kotlin]).
- **What `1.0.0` ships is on the default branch before the live check, and of what is published the release changes
  the version alone.** A snapshot is only ever a build of the default branch. `ready-for-1-0-0` therefore lands the
  last changes to what is published; the live check runs on that state; and #16's landing turns it into a release.
- **MagicBot `1.0.0` needs the library as published,** and proves it: its build passes from Maven Central alone.
- **Each later game follows MagicBot `1.0.0`,** and Marvel Rivals follows No More Room in Hell, whose Steam provider it
  reuses.
- **A capability leaves Experimental once its first game has shipped** ([stability tiers][pol-tiers]): economy with
  MagicBot#7, achievements with MagicBot#8. After `1.0.0` what lands in the library is released by an entry of its own
  (section 10.5), so MagicBot waits for the one that carries what it takes: `fixtures-released`, and `poker-released`,
  which carries both capabilities too.

**What crosses each boundary:**

- **The library into MagicBot, before `1.0.0`: the composite.** MagicBot's settings include `../KotlinBottools` when it
  is there, and its one declaration, `io.github.spartanlaboratories:bottools:1.0.0-SNAPSHOT`, is then met by the
  included build. On a developer's machine that is the sibling checkout as it stands. In CI it is the commit
  `bottools.ref` names, which each MagicBot entry moves to the library's head when it starts. A scheduled build against
  both default branches shows a break between two moves. A green MagicBot build proves nothing about the library's own
  checks, which stay in the library's workflow. Each repository takes a framework release when it likes, under two
  conditions that MagicBot's next build shows: its Gradle is not older than the library needs, and its Kotlin reads
  what the library's compiler wrote ([findings][r-composite], section 6). From `magicbot-1-0-0` on, MagicBot's CI
  resolves the released library from Maven Central, and the composite stays a developer's tool.
- **The library to Maven Central, between releases: snapshots.** A scheduled workflow in SpartanLaboratories/.github
  holds a list of libraries, with KotlinBottools the first on it. Three jobs: one finds what is due and holds no
  secret; one builds the library in the read-only rehearsal, in a new snapshot mode; one, in the environment
  `maven-central`, uploads the files with the organization's own script and runs none of the library's code. All six
  artifacts get one timestamp and build number, and the umbrella's metadata is written last. A snapshot is due when the
  default branch has moved or the last one is 30 days old, and only while the version on that branch ends in
  `-SNAPSHOT`: a branch at a release version ends the run cleanly ([findings][r-snap], section 6;
  [findings][r-central], section 6). It needs nothing more to go on after a release: the release process moves the
  branch to the next `-SNAPSHOT` version (section 10.5), and what lands there is published again.
- **MagicBot's check against published files.** A job of MagicBot's workflow that runs on a schedule and by hand,
  outside the required checks: the composite off, dependencies refreshed, all six artifacts from one upload, and a
  failure when the build it finds is older than 45 days, which is how a snapshot that stopped being renewed is noticed.
  Until a snapshot exists it says so and ends cleanly. After `1.0.0` it goes on against the version under way, whose
  number it reads from the list of versions the snapshot repository holds beside each artifact, and so shows before a
  release what that release will hold. MagicBot's build and CI take the released library from Maven Central alone: the
  snapshot repository stays in its build behind this job's switch.
- **The live check.** `bottools.ref` stands at the library's head, which `ready-for-1-0-0` left. The owner starts the
  bot on their own computer and goes through the nine points of [the Discord findings][r-discord], section 6, and the
  table of [the Dota 2 findings][r-dota], section 6, with a second account in the test server. The record is committed
  in MagicBot. A fault is fixed as an issue of its own before the check closes, and the points it touches are run again.
  From its closing to #16's landing, nothing else lands that changes what the library publishes.
- **The release.** #16 first reads that a snapshot of the default branch's head exists, by the commit in its POM, and
  that MagicBot's check passed against that upload; both workflows can be started by hand, so it waits for no schedule.
  Its pull request then takes `-SNAPSHOT` off the version, in the build, in the changelog's heading and in the
  coordinates the README and the site show, and the shared rehearsal checks the six artifacts' files on it. Its landing
  is released by the release process and tagged `1.0.0`. Once Maven Central serves the release, the release process
  moves the default branch to the next `-SNAPSHOT` version, in a landing of its own that changes that line alone.
  `fixtures-released` and `poker-released` are releases in the same way, each of whatever has landed since the last
  one. `magicbot-1-0-0` is held until Maven Central serves `bottools` `1.0.0`, then names it, puts the snapshot
  repository behind the check's switch and passes with the composite off. It is tagged `1.0.0` through a release
  workflow of its own, which calls the shared one for the tag and the GitHub release and publishes nothing. The release
  process considers a landing that moves a published version, and MagicBot has none, so the owner starts that workflow.
- **MagicBot's needs into the library.** MagicBot codes against the library's public surface alone; what it cannot do
  through it is an issue in the library's repository. MagicBot#1's design states those needs as one list, which crosses
  with that design's landing. `library-additions` answers it (section 7.5), and from then on a need is a link from a
  MagicBot entry to the library issue that meets it.

## 7. Integration with what is already planned

### 7.1 The build framework's roadmap

[The framework's roadmap][bf-roadmap] ([SpartanLabsBuildFramework#65][bf65]) orders the framework's open issues and
each library's move.

**Shared issues.** Each is a unit here and stands in that roadmap's list too:

| Unit here | Issue | Its name there | What this roadmap adds |
|---|---|---|---|
| 1 | [.github#36][gh36] | `release-process` | Nothing. It is also a unit of [SpartanGraphics#22][sg22] |
| 3 | [SpartanLabsBuildFramework#67][bf67] | `application-conventions` | Nothing. There it is bound to MagicBot's first code; here it stands early, so that its release is served before MagicBot#2 is reached |
| 6 | [#89][kb89] | `move-kotlinbottools` | A link from #16 and from `ready-for-1-0-0`, and the additions to its text in section 10.4 |

**What each repository takes from the framework, and what it keeps:**

| Repository | Takes | Keeps |
|---|---|---|
| KotlinBottools, with #89 | The catalog; `build-jvm-library` and `build-publishing` on all six modules, which bring the Kotlin, Dokka and detekt versions, the toolchain, explicit API mode, the API dump, the seven test sets, signing, the POM, the sources and javadoc jars and the checks of published output; `markers-core` for `@SupportedExtension`. Each module states where it differs: a Java floor of 21, the library's experimental marker, its test package suffix, the strict pins and the umbrella | A smaller `build-logic`: the skip of the test-fixtures variants with its check, until #17; the root's API reference with `verifyDocsAggregate`, the umbrella's folded jars, the theme and the values its modules repeat, until `roots-adopt` (section 4); the tests of its own scripts, workflows, strict-pin consumer and site. Its two experimental markers stay its own |
| MagicBot, from MagicBot#2 on | The application plugin through the same catalog: the framework's base plugin, Kotlin/JVM, the test sets and the Java floor | No `build-logic`. It publishes nothing and takes no publishing plugin. The composite, its CI, its scan and its release workflow are its own files |

In the composite each build loads its own plugins and sees none of the other's ([findings][r-composite], sections 3.2
to 3.4); two different pins are assumption A4. One Gradle process builds both, so the memory line of section 7.3 has to
serve the library's build as well.

**What this roadmap waits for there and does not work.** Two entries come after work of the framework's own:

| Entry here | Comes after, in that roadmap | Free when |
|---|---|---|
| #89 | The first fix release, which holds [SpartanLabsBuildFramework#63][bf63], [SpartanLabsBuildFramework#73][bf73] and the half of [SpartanLabsBuildFramework#37][bf37] that does not wait, and itself comes after [SpartanLabsBuildFramework#57][bf57]. SpartanLabsBuildFramework#23, which #89 comes after too, has landed | .github#36, SpartanLabsBuildFramework#63 and SpartanLabsBuildFramework#73 are closed |
| #17 | [SpartanLabsBuildFramework#69][bf69], the framework's setting for test fixtures, which #17 publishes through. That roadmap has it come after #89 | #16 has landed, and Maven Central serves the framework release that SpartanLabsBuildFramework#69's landing gives |

- None of the five still open is a unit here: they are the framework's own work, SpartanLabsBuildFramework#37 stays open
  after its half has landed, and listing them would let this roadmap cut that one's units anew.
- Until it is free, the entry is passed over. Nothing but `ready-for-1-0-0` waits for #89, and nothing but
  `fixtures-released`, with `fixtures-adopted` after it, for #17.
- If one of the five is still open when nothing else here is free, it is worked in its own repository as an entry of the
  framework's roadmap. There SpartanLabsBuildFramework#57 needs nothing, the fix release comes after it, and
  SpartanLabsBuildFramework#69 comes after #89. This roadmap then goes on.

**What that roadmap says, and how it stands here:**

- Its assumption A9, a composite of two builds on the framework, holds for equal versions: the trial ran it. Unequal
  versions stay open until a second framework release exists (A4).
- Its section 7.2 expects the library's first upload through the publishing plugin at a release version. That is
  #16. A snapshot is uploaded by the release process's own script, not by the plugin.
- Its section 7.2 lists what stays the library's own after the move. #17 is where the first of those, the skip of the
  test-fixtures variants and its check, ends.

**When both roadmaps are worked on:**

- A shared unit is worked once, and its closing frees what waits for it in both.
- Before a shared unit is taken up from here, the branches and open pull requests of its repository are read. A branch
  that carries the issue's number, as `feat/issue-23-self-hosting` did for SpartanLabsBuildFramework#23, means the
  other roadmap has it in hand. This one goes on with its other entries until the issue is closed.
- This document puts no order of its own on a shared unit: #89 keeps the one it has there, and the other two have none.
- A repository's checkout takes one unit at a time. While the other roadmap works in SpartanLabsBuildFramework or in
  SpartanLaboratories/.github, an entry of this one there is passed over, and the order goes on in the other
  repositories.

### 7.2 The first roadmap and its design

[#1][kb1]'s documents stay the library's design. Their text is not rewritten: a dated note under each place this
roadmap changes points here.

| Document | Where | What the note says |
|---|---|---|
| [`roadmap.md`][first-roadmap] | Its header; section 3 | The order of the open phases, their links and their releases are kept in this document |
| | Section 2; Phase 17, step 5; MagicBot `1.0.0` | Releases and snapshots are made by the release process, none by hand; the tag is `1.0.0` |
| | Sections 1.2 and 2, on later versions; section 4's table and Phases 18 and 19, "Version" | Between two releases the default branch carries the next `-SNAPSHOT` version, so a later phase's landing is no release: `fixtures-released` and `poker-released` release them (section 10.5) |
| | Section 1.1; Phase 6b; section 6 | #9 takes the released WebTools: no nested composite, no `webtools.ref`, no lanes, no drift build |
| | Phase 17 | Its first step is met; the others are `ready-for-1-0-0`, `live-check`, #16, `magicbot-1-0-0` and `predecessors-archived` |
| | Section 2, on MagicBot's seven phases; section 5, Phases 13 to 16 and 20 to 22; section 8 | They are input to MagicBot#1's design, which may cut MagicBot's phases anew (section 7.3); the watch at 75 servers |
| | Section 1.2; Phases 20 to 22 | The order of the later games and Marvel Rivals' shape; the two capabilities graduate together, in `capabilities-graduate` |
| | Phase 18; section 9; Phase 23 | C1 is settled when #17 is planned, after the framework's setting; #19 is no part of #1 |
| [`architecture.md`][first-design] | Its header; sections 1.2 and 7.7; section 14, units 13 to 16 and 20 to 22 | What it says of MagicBot is input to MagicBot#1's design, which is written in MagicBot's repository on the core as built; what binds that design is section 7.3 here. The application is private until the bot goes into service; the watch at 75 servers |
| | Sections 5.2, 5.4, 7.4, 9, 10.7, 13, 15 and 16 | The released WebTools, as above; the points that waited on WebTools#55 are answered; JDA 6.8.0 or later |
| | Sections 1.1, 3, 9 and 13 to 16, on snapshots and on later versions | Snapshots are published automatically, before `1.0.0` and between the later releases; none by hand, none every 90 days. A later unit's landing is no release (section 10.5) |
| | Sections 7.5, 7.6 and 12 | A news item's fields; the weather budget; `FeedParser` in `bottools-http`; the marker from `markers-core` after #89 |
| | Section 1.4, criteria 4, 5 and 7; section 11 | Where each criterion is met: in `live-check` and MagicBot's check against published files; in MagicBot#4 and, after MagicBot `1.0.0`, the real import; in the library's one CI build. The data copies are kept until the real import's report is checked, outside this roadmap |
| | Section 14, units 6b and 17 to 19; section 17 | As section 10.4 here |
| [`consequences.md`][first-cons] | Sections 2.4, 3.1 and 3.2 | Snapshots and releases are the release process's, none by hand (section 10.5). What they say of MagicBot is input to MagicBot#1's design. The two capabilities graduate together |
| The four `consequences.md` of #1 and of its landed phases | Each follow-up section 4 gives a place or a carrier; in Phase 1's, the checks of #9 as well | That place or carrier |

### 7.3 MagicBot: what binds its design, what it starts from, and what it reuses

MagicBot#1's design is written in MagicBot's repository once #5 to #9 have landed. It uses the library as built and
states what it still needs of it. What is written about MagicBot before it is its material, and binds it only here:

| Subject | What binds the design |
|---|---|
| The order's fixed points | Every phase before the live check ends at code that builds and tests prove. The live check comes before the library's `1.0.0`. MagicBot `1.0.0` ships on the published library. The later games follow in the order of section 10.2, Marvel Rivals in its smaller shape |
| What crosses the boundary | Section 6: the composite before `1.0.0` and Maven Central after it, the check against published files, the live check's list, and the release workflow |
| The build | Code against `bottools` alone, with no WebTools coordinate; the framework's application plugin through the released catalog, with no `build-logic` of its own; the organization's standards. Its tests use nothing the library does not publish: MagicBot's own fake of the library's `ApiClient` until `fixtures-adopted` |
| Discord | One application under a Developer Team, private until the bot goes into service; no second person in the test server before the bot can show its policy and delete a person's data; the watch on the number of servers at 75 |
| The predecessors' data | Personal data, in copies that stay in the owner's local folder, outside every repository. The importer is proven on made-up data. The import on the host, outside this roadmap, is the only thing that reads the copies, from the folder it is given, and it writes its report beside them. Nothing from them stands in a commit, a test, a log or an issue: no person, no server, no identifier. The importer's tests write their made-up files while they run, since the scan refuses a committed file under such a name, made-up or not; that rule and the ignore rules of the library, which MagicBot's first code takes over, keep the real ones out. The owner deletes the copies once the report of the real import has been checked |
| What it delivers besides its document | MagicBot's list of issues, with each of MagicBot#2 to MagicBot#8 kept, rewritten, merged or dropped, and new ones added; their links; and the list of what it needs of the library, each need with the phase that needs it and whether `1.0.0` has to hold it (section 7.5) |

**What it starts from and may change:** the library as built, first of all; sections 1.2 and 7.7 of the library's
design and the first roadmap's Phases 13 to 16 and 20 to 22; the present cut and texts of MagicBot#2 to MagicBot#8; and
what this roadmap's findings suggest, phase by phase as the phases are cut today:

| Phase | What the findings suggest |
|---|---|
| All, in the composite | Backed by a trial ([findings][r-composite]): the commit in `bottools.ref`, the scheduled build against both default branches, and a `gradle.properties` with `org.gradle.jvmargs=-Xmx2g -XX:MaxMetaspaceSize=1g -Dfile.encoding=UTF-8` |
| MagicBot#2 | One Gradle module. The application plugin and the catalog; the composite and its CI of section 6, with no reading of a `webtools.ref`; the check against published files in place of its snapshot wiring; the memory line; the scan files of the adoption table below; its own `logback.xml`; the README without its dead links; a ruleset on `main` (H5); the release workflow. No WebTools pin, no page skeletons and no Pages workflow. It installs the plugins that exist by then, and starts the bot for real where the application exists |
| MagicBot#3 | A patch post is recognised by its tag, a version number in its title or a link to `dota2.com/patches/` in its text; fields that only a parsed match has, or that no document names, default to `null`; an event match is posted with its mode, an unknown hero or mode is shown as such, and a parse of an event match without a key answers with a failure. A way to have a patch note that is already published posted once, for the live check |
| MagicBot#4 | Its title names the importer. It ends at the importer proven on made-up data, by the rules of section 4. "Done when" loses the real import and the deletion, and the invitation to the predecessors' servers goes with them |
| MagicBot#5 | It installs every plugin not yet installed and proves the deletion of a person's data over all of them; the policy and the terms stand on MagicBot#9's site; the watch is at 75 servers |
| MagicBot#6 | Its title, "Phase 20 — MagicBot Marvel Rivals: patch notes, and Steam playtime and achievements (Experimental)", and its scope: patch notes through the library's `SteamNewsSource`, and playtime and achievements of Steam players through MagicBot#8's provider. Rank, match history and match detail leave it |
| MagicBot#7, MagicBot#8 | MagicBot#8 writes its Steam provider with the application's id as a constructor value, so that MagicBot#6 can use it |

**Adoption.** What exists in the two repositories and uses a mechanism this roadmap replaces:

| What exists | Replaced by | Verdict |
|---|---|---|
| The library's `build-logic` conventions and [`release.yml`][f-release], which checks a pushed tag | The framework's plugins; a `release.yml` that calls the shared workflow | In scope: #89. What stays the library's own is listed in the framework's roadmap, section 7.2 |
| The library's own [`SupportedExtension`][f-marker], on every seam that carries it | `@SupportedExtension` of `io.github.spartanlaboratories:markers-core` | In scope: #89, every use |
| [`CONTRIBUTING.md`][f-contributing]: a publish by hand and a hand check of the Kotlin pin under "Publishing" (lines 109 to 122), and a link to the versioning standard that leads nowhere (line 127) | The release process; [the versioning page][pol-versioning] | In scope: #89 |
| The skip of the test-fixtures variants, `verifyNoPublishedTestFixtures` and their tests | The framework's setting for test fixtures | In scope: #17, which closes #76 |
| The library's copy of the theme; its root's API reference; the values its modules repeat | The framework's later units | Named follow-up: `roots-adopt` in the framework's roadmap (section 4) |
| MagicBot's [`.gitleaks.toml`][mb-gitleaks]: three rules and a global allowlist | The library's configuration: the same three rules byte for byte, the two path rules, no global allowlist, a suppression scoped to one rule and one path | In scope: MagicBot#2 |
| Nothing in MagicBot | From the library: `.gitignore`; `secret-scan.yml` with its pinned and checksum-verified scanner, its canary, its full-history scan and its counts-only log; `secret_scan.py`; `allowlist_controls.py` once a suppression is scoped; the ruleset's shape | In scope: MagicBot#2. MagicBot's history is clean and needs no rewrite |
| MagicBot's own fake of `ApiClient`, once it exists | The library's published test fixtures | In scope: `fixtures-adopted` |

### 7.4 The organization's release process

Three things change in it, each in the entry named: it recognises a module of the publishing plugin (.github#36); it
publishes snapshots (`snapshots`); and the library becomes one of its callers (#89). The organization's contributing
guide already calls a `-SNAPSHOT` publish from the default branch a library's staging ([deployment
environments][pol-staging]), while the rules the releases follow exclude one, so those rules change first (H1). For a
library on the snapshot list, KotlinBottools alone for now, H1 has them take in the snapshots and the version between
two releases, as section 10.5 lays them out. Every other library keeps its way: its release is a landing that moves a
published version. All of it is published from SpartanLaboratories/.github, where the credentials stand once. MagicBot
uses the shared release workflow for its tag and GitHub release alone.

### 7.5 What follows MagicBot's design

`library-additions` is a tracking issue in this repository, a sub-issue of #1 with no sub-issue of its own until it is
designed. Its design is the entry after MagicBot's, and does three things:

1. It answers each need MagicBot's design states: an open library issue takes the need and its text is amended; a new
   issue, a sub-issue of `library-additions`, takes it; or it is declined, with the reason and what MagicBot does.
2. It goes over #1 again: its text, its links, and a dated note at each place of the library's design that changes.
3. It goes over this roadmap again, in the same landing: #94's links, the Project and this document.

**Issues change first, documents after:** a tracking issue is where scope and order are kept
([planning large work][pol-planning]). So MagicBot#1's design files MagicBot's issues, sets their links and says on
#94 what moved, and entry 13 brings this document in line right after; until then the issues are what holds.

| What the two designs add | Where it stands | What it holds back |
|---|---|---|
| A library addition that `1.0.0` has to hold | A sub-issue of `library-additions`, in entry 13's place before everything after it, or directly after an entry it needs | Each MagicBot entry that needs it, by a link; and `ready-for-1-0-0`, through `library-additions` |
| A library addition that `1.0.0` can do without | A sub-issue of #1 in stage 9, before the release entry that carries it | The MagicBot entry that needs it, which waits for that release (P) |
| A MagicBot issue | A sub-issue of MagicBot#1 | `live-check`, where MagicBot `1.0.0` has to hold it; nothing where not, and `magicbot-1-0-0` then blocks it |
| An issue the design merges or drops | Closed, with a pointer to what takes its place | Its links pass to what takes its place |
| What a later MagicBot phase finds missing in the library | An issue in this repository; after `1.0.0`, before a release entry that carries it, a new one where none is to come | That phase, by a link; after `1.0.0` it waits for that release (P) |
| A need of the framework or of the release process | An issue in that repository | The entry that needs it, by a link |

## 8. Extension and stability

The library's seams and their tiers are the library's design ([`architecture.md`][first-design], section 12). This
order decides when each can change ([stability tiers][pol-tiers]):

| Seam | In `1.0.0` | Changes in |
|---|---|---|
| Implementing the storage interfaces, behind `ExperimentalForInheritanceBotToolsApi` | Supported Extension | `ready-for-1-0-0`: #6 and MagicBot#2 have built against them by then |
| The configuration reader; the logging events; the `Flow` page helpers | Out of Experimental | `ready-for-1-0-0`: MagicBot#2 reads its configuration through the reader, #6 logs events, #10 and #15 page |
| The capabilities Dota 2 uses | Stable Core | `ready-for-1-0-0`: MagicBot#3 has proven them |
| `EconomyCapability`, `AchievementsCapability` | Experimental | `capabilities-graduate`, after MagicBot#7 and MagicBot#8: Stable Core, beside the capabilities Dota 2 uses. `poker-released` releases the change |
| `LadderCapability`, the `UserOAuth` scheme | Experimental | No entry: no game of this roadmap uses either, and #10's plan says whether `1.0.0` holds them (section 9) |
| `ParseRequestCapability`, `Gateway`, `CommandContext.native` | Experimental, as designed | No entry |
| `FeedParser` | Supported Extension, in `bottools-http`, with an adapter over `webtools-feeds` as its default | #15; its place is no longer provisional |
| The published test fixtures; the poker plugin | — | Experimental from #17 and #18, which `fixtures-released` and `poker-released` release; they leave it outside this roadmap (section 4) |

> **Dated note, 2026-12-28 — the command model** ([the design of the command model](../1-bottools-consolidation/5-phase-3-command-model/architecture.md#113-the-phase-before-this-one-and-the-roadmap-of-bottools-and-magicbot)).
> **Here:** The seams whose tier changes before `1.0.0`. **Now:** Three more rows: the component routes, which leave
> the Experimental marker in `ready-for-1-0-0` if a shipped plugin is built on one; the open command classes, whose
> member set is closed there, with those of `OnlineCommand<T>` and `GameStatsCommand`, each of the two marked
> Experimental there where no command is written on it by then, and `GameStatsCommand` wherever `OnlineCommand<T>` is;
> and `AccessGrants`, which stays Experimental, as `OnlineSupport` does until a shipped group command is built on it.

From #89 on, a seam of the Supported Extension tier carries `@SupportedExtension` from
`io.github.spartanlaboratories:markers-core`; all six modules are JVM modules, so each can. `ready-for-1-0-0` records
every change of tier in the changelog and in the API dump. A seam that an addition brings gets its tier in the design
of `library-additions`. MagicBot is an application and has no surface of its own. The application plugin's tiers are
the framework's.

## 9. Alternatives considered

- **Every phase a unit of #94.** It repeats two hierarchies that exist, gives #94 some forty links, and has MagicBot's
  phases taken up under a tracking issue with no design. It wins if the two tracking issues are closed and replaced.
- **The framework's first units as units here,** as the roadmap of the game client's split takes
  SpartanLabsBuildFramework#57. Here they would include a unit of three issues, one of which stays open for a long
  time. It wins if the framework's roadmap stops being worked.
- **The live check and MagicBot `1.0.0` as units with no parent.** The links that guard the release exist from the
  first day either way, since this roadmap's filing makes them. As sub-issues they stand where MagicBot#1's own list of
  stages already has its release, and MagicBot#1 closes when its "Done when" holds. It wins if MagicBot#1 is to close
  before its release.
- **[MagicBot#9][mb9] as a sub-issue of MagicBot#1.** It meets a standard of the organization, as #83 does here, and
  MagicBot#5's link holds it in its place with a parent or without one. It wins if MagicBot#1's design is to own the
  site.
- **`snapshots` just before #16,** its first user. It stands early because it rests on settings and an upload nobody has
  tried: a fault found there has time, and passing over it costs nothing. It wins if the automation is not to run for
  months without a reader.
- **#16 as one landing that also settles the tiers and deletes `legacy/`.** The check against a snapshot would then
  prove a state the release changes again. It wins if a snapshot could be made of a branch.
- **#9 with the nested composite, `webtools.ref` and three lanes.** They served an unreleased WebTools. It wins if the
  library comes to need WebTools code ahead of a WebTools release; Gradle's `--include-build` then covers a trial.
- **A library that publishes its own snapshot on each landing.** The credentials would stand in the library's reach.
  It wins if Maven Central offers publishing without a stored secret.
- **One common framework version for both repositories.** Every framework release would become an order across two
  repositories. It wins if A4 fails.
- **Marvel Rivals first, as first planned.** It has no permitted source of matches, and it would hold two releases
  that can be built. It wins if such a source appears before MagicBot `1.0.0`.
- **Marvel Rivals out of the order,** open by itself as the desktop manager is. Its smaller shape costs little and
  needs no new key. It wins if patch notes and Steam figures alone are not worth a phase; entry 36 then goes and
  nothing else moves.
- **`LadderCapability` and the `UserOAuth` scheme settled here.** Path of Exile 2's ladders and profiles are closed to
  new applications, and no other game here uses either. The design in force has both as Experimental, a tier that binds
  nobody, so whether `1.0.0` holds them is #10's to say when it is planned, with this finding. It wins if another entry
  comes to depend on the answer.
- **The tag `v1.0.0`,** as the first roadmap and #16 say. The release process tags a repository that has no tag yet,
  and one version for all its modules, with the bare version, as the framework is tagged. It wins if that rule changes
  for this repository first; `release.yml` takes both forms today.
- **Page skeletons in MagicBot#2.** Two entries would build the one site. It wins if MagicBot#9 is dropped.
- **A value in an existing Project.** An issue has one item per Project, and three units stand in the framework's. It
  wins if no unit is shared.

| Alternative, for MagicBot's design and the library's later versions | What it loses on | It wins if |
|---|---|---|
| MagicBot#1's design first of all, before the core | It would rest on the library's design alone and guess at what the built core gives and lacks; what it took from that design it would take back wherever the core came out otherwise | MagicBot's needs have to shape #5 to #9 before they are built, more than its design has to rest on them as built |
| #10 to #15 beside MagicBot's design | A need the design states on one of them would meet built code, and cost a second change to it instead of a change to its text | The two designs take long enough that waiting costs more than those second changes |
| The library's issues filed by MagicBot's design itself | That design lands in MagicBot's repository, and a landing spans one repository; the library's seams and tiers are the library's to design | Every need fits an open library issue as a change of its text |
| The additions as loose sub-issues of #1 | `ready-for-1-0-0` would wait for issues nobody can name today, link by link, and nothing in the order would say when MagicBot's needs are all answered | MagicBot's design states one need or none |
| #1 planned anew as a whole | Its design would stop being in force while it is redone, and the phases no need touches would wait for it | MagicBot's design overturns the library's module layout or the seams of its core |
| The snapshots resting after each release, with the default branch at the released version | What lands between two releases would be published nowhere, MagicBot's check would have no current build to read, and the branch would name a version its content no longer is | Every landing after `1.0.0` is to be a release of its own |
| The next library landing setting the next version, with no landing for it | From a release to that landing the snapshots would stop with no fault to see, and a landing that changes nothing published would have to move the version | The organization's rules leave the version to each landing (A6) |
| Every landing after `1.0.0` a release of its own | MagicBot's check could not show a release beforehand, and each landing would take one of the namespace's seven releases a month | A consumer outside the organization needs each change as a release at once |
| One release at the end, after #18 | `fixtures-adopted`, and with it the later games' tests on the library's fixtures, would wait for the poker plugin | Nothing in MagicBot is to use the published fixtures before the poker plugin exists |
| A release for the two capabilities alone | One more of the seven monthly releases and one more entry, for a change nothing waits for | The poker plugin is wanted in MagicBot before both later games have shipped: `poker-released` then loses its need of `capabilities-graduate` |

## 10. Decomposition

This document is the whole of [#94][kb94]. The units below are issues of their own, in four repositories; none is a
part of #94, and this document files and changes none of them.

### 10.1 The units, in order

"Kept" means the issue stands as it is; "amended" is explained in section 10.4. L unless marked.

| # | Slug | Repository | Issue | Scope | Needs | After |
|---|---|---|---|---|---|---|
| 1 | `release-process` | SpartanLaboratories/.github | [#36][gh36], kept | The release process recognises a module the publishing plugin publishes | — | — |
| 2 | `snapshots` | SpartanLaboratories/.github | New | A library's snapshots published by a scheduled workflow, KotlinBottools first | — | 1; the owner's steps H1 and H2 (section 10.7) |
| 3 | `application-conventions` | SpartanLabsBuildFramework | [#67][bf67], kept | The framework's plugin for a JVM application | — | — |
| 4 | `list-codec` | KotlinBottools | [#91][kb91], kept | `TextCodecs.list`: `parse` refuses an item whose stored form is empty, as `encode` does | — | — |
| 5 | `site-headers` | KotlinBottools | [#83][kb83], amended | The logo readable on both dark headers, and the version row of [#85][kb85] | — | — |
| 6 | `library-on-the-framework` | KotlinBottools | [#89][kb89], amended | The six modules on the framework's plugins, the marker from `markers-core`, releases through the shared workflow | 1 | The framework's first fix release (section 7.1) |
| 7 | `bottools` | KotlinBottools | [#1][kb1], tracking, designed; amended | The library's phases to `1.0.0` and after, and what MagicBot's design still needs of the library | None of its own. Its sub-issues carry them (section 10.2) | — |
| 8 | `magicbot` | MagicBot | [#1][mb1], tracking, no design yet; amended | The bot: its design on the library's core as built, then its sub-issues | For its design, #5 to #9, sub-issues of 7. Its sub-issues carry the others (section 10.2) | — |
| 9 | `magicbot-site` | MagicBot | [#9][mb9], amended | The repository's one site: its landing page and its API reference, and the place of the policy and the terms | MagicBot#2, a sub-issue of 8 | 5 |

**Landing order:** as section 10.2 numbers its entries, wherever needs leave a choice. The units stand here in the order
in which they first come up there.

- **Units 7 and 8 carry no link between them as wholes.** #16 waits for MagicBot's phases and MagicBot's release waits
  for #16, so a link in either direction would be a circle. Their sub-issues carry the needs, MagicBot#1 its design's.
- **Unit 8 has no design.** It is designed once the core stands, before any of its sub-issues. Unit 7 has one, amended
  by the notes of section 7.2 and gone over again in `library-additions`.
- **Units 3, 4 and 5 stand in the first stage** though nothing needs them yet: each needs nothing, a release has to be
  served before MagicBot#2, a defect is cheapest to correct before more is built on it, and MagicBot's site copies the
  theme #83 corrects.
- **Unit 9 stands inside MagicBot's phases without being one of them:** it needs MagicBot#2, for a build and a source
  to document, and MagicBot#5 needs it.

### 10.2 The one order, with what each entry needs

A need without a mark is met by landing. The last column names the entry's rows in section 10.7: a step in **bold**
holds the entry back until it is done, and any other does not. No sub-issue of MagicBot#1 is taken up before entry 12
has given it a design. Two values are the entry's in the Project (section 10.7): its `Initiative` is the
tracking issue that owns it, "The library" for #1 and "MagicBot" for MagicBot#1, and none for an entry outside both;
its `Phase` is its stage.

| # | Entry | Repository | Initiative | Needs | After | Owner's steps |
|---|---|---|---|---|---|---|
| | **Stage 1: Groundwork** | | | | | |
| 1 | [.github#36][gh36], `release-process` | .github | — | — | — | — |
| 2 | `snapshots`, new | .github | — | — | .github#36 | **H1**, **H2** |
| 3 | [SpartanLabsBuildFramework#67][bf67], `application-conventions` | SpartanLabsBuildFramework | — | — | — | — |
| 4 | [#91][kb91], `list-codec` | KotlinBottools | — | — | — | — |
| 5 | [#83][kb83] with [#85][kb85], `site-headers` | KotlinBottools | — | — | — | — |
| 6 | [#89][kb89], `library-on-the-framework` | KotlinBottools | — | .github#36 | The framework's first fix release | H3, if a required check goes |
| | **Stage 2: The library's core** | | | | | |
| 7 | [#5][kb5], the command model | KotlinBottools | The library | — | — | — |
| 8 | [#6][kb6], the SQLite storage | KotlinBottools | The library | — | — | — |
| 9 | [#7][kb7], the bot runtime | KotlinBottools | The library | #5 | — | — |
| 10 | [#8][kb8], the HTTP call surface | KotlinBottools | The library | — | — | — |
| 11 | [#9][kb9], the WebTools adapter | KotlinBottools | The library | #8 | — | — |
| | **Stage 3: MagicBot's design and its needs** | | | | | |
| 12 | [MagicBot#1][mb1]: its design | MagicBot | MagicBot | #5 to #9 | — | — |
| 13 | `library-additions`, new: its design. Its sub-issues then stand in its place (section 7.5) | KotlinBottools | The library | #5 to #9 | MagicBot#1's design | — |
| | **Stage 4: MagicBot's first start** | | | | | |
| 14 | [MagicBot#2][mb2], the first start | MagicBot | MagicBot | #6, #7, #8, #9; SpartanLabsBuildFramework#67 (**P** `io.github.spartanlaboratories:build-catalog`) | `library-additions`' design | H4, useful; H5 |
| 15 | [MagicBot#9][mb9], `magicbot-site` | MagicBot | — | MagicBot#2 | #83 | H6 |
| | **Stage 5: Statistics** | | | | | |
| 16 | [#10][kb10], the stats provider framework | KotlinBottools | The library | #7, #8, #9 | `library-additions`' design | — |
| 17 | [MagicBot#3][mb3], Dota 2 | MagicBot | MagicBot | MagicBot#2; #9, #10 | — | — |
| | **Stage 6: Plugins** | | | | | |
| 18 | [#11][kb11], reaction roles | KotlinBottools | The library | #7 | `library-additions`' design | — |
| 19 | [#12][kb12], math | KotlinBottools | The library | #7 | `library-additions`' design | — |
| 20 | [#13][kb13], admin | KotlinBottools | The library | #7 | `library-additions`' design; #91 | — |
| 21 | [#14][kb14], weather | KotlinBottools | The library | #7, #8, #9 | `library-additions`' design | — |
| 22 | [#15][kb15], feeds | KotlinBottools | The library | #7, #8, #9 | `library-additions`' design | — |
| | **Stage 7: MagicBot complete** | | | | | |
| 23 | [MagicBot#4][mb4], the importer | MagicBot | MagicBot | MagicBot#2, MagicBot#3; #6, #10, #11 | — | — |
| 24 | [MagicBot#5][mb5], the public-bot obligations | MagicBot | MagicBot | MagicBot#2, MagicBot#3, MagicBot#9; #6, #7, #11 to #15 | — | **H7** |
| | **Stage 8: Release 1.0.0** | | | | | |
| 25 | `ready-for-1-0-0`, new | KotlinBottools | The library | #5 to #15; #89; `library-additions`; MagicBot#2 to MagicBot#5 | — | — |
| 26 | `live-check`, new | MagicBot | MagicBot | MagicBot#2 to MagicBot#5, MagicBot#9; `ready-for-1-0-0` | — | **H4**, **H9**; H8, recommended |
| 27 | [#16][kb16], the library's release | KotlinBottools | The library | `live-check`; `ready-for-1-0-0`; `snapshots`; #89; #5 to #15; MagicBot#2 to MagicBot#5 | — | — |
| 28 | `magicbot-1-0-0`, new | MagicBot | MagicBot | #16 (**P** `io.github.spartanlaboratories:bottools`) | — | H10, after it |
| 29 | `predecessors-archived`, new | KotlinBottools | The library | `magicbot-1-0-0` | — | H11, its own work |
| | **Stage 9: After 1.0.0** | | | | | |
| 30 | [#17][kb17], the published test fixtures | KotlinBottools | The library | #16 | The release of SpartanLabsBuildFramework#69 | — |
| 31 | `fixtures-released`, new | KotlinBottools | The library | #17 | — | — |
| 32 | `fixtures-adopted`, new | MagicBot | MagicBot | `fixtures-released` (**P** `io.github.spartanlaboratories:bottools`); `magicbot-1-0-0` | — | — |
| 33 | [MagicBot#7][mb7], Path of Exile 2 | MagicBot | MagicBot | #10; `magicbot-1-0-0` | — | H12; H10, after it |
| 34 | [MagicBot#8][mb8], No More Room in Hell | MagicBot | MagicBot | #10; `magicbot-1-0-0` | — | H8; H10, after it |
| 35 | `capabilities-graduate`, new | KotlinBottools | The library | MagicBot#7, MagicBot#8 | — | — |
| 36 | [MagicBot#6][mb6], Marvel Rivals | MagicBot | MagicBot | #10, #16; MagicBot#8 | — | H10, after it |
| 37 | [#18][kb18], the poker plugin | KotlinBottools | The library | #16 | — | — |
| 38 | `poker-released`, new | KotlinBottools | The library | #18; `capabilities-graduate` | — | — |
| 39 | `poker-installed`, new | MagicBot | MagicBot | `poker-released` (**P** `io.github.spartanlaboratories:bottools`); `magicbot-1-0-0` | — | H10, after it |

> **Dated note, 2026-12-28 — the command model** ([the design of the command model](../1-bottools-consolidation/5-phase-3-command-model/architecture.md#113-the-phase-before-this-one-and-the-roadmap-of-bottools-and-magicbot)).
> **Here:** #5 is one entry; #8 needs nothing and is free from the start; the texts of #7 and #10 to #15. **Now:** #5
> is carried out as its sub-issues. #8 is carried out as two units: the first is free from the start and is what #9
> waits for, and the second waits for the unit `fake-context` of #5. The texts of #7, #8 and #10 to #15 gain what that
> design's §9.5 says of each.

Why the stages stand as they do:

- **`snapshots` stands early** though #16 is the first to need it: it rests on settings and an upload nobody has
  tried, and a fault found in the first stage has time.
- **#89 stands before the library's phases** so that they are built on the framework from the start. None of them
  waits for it.
- **The two designs come right after the core,** on which MagicBot's rests, and before everything a need could still
  change: on a phase not yet built a need costs a change of its text, on a built one a second change to its code.
- **MagicBot#2 follows them** because it is the first consumer: it proves the runtime, the storage and the
  configuration reader before statistics and plugins are built on them. MagicBot#9 follows it at once: the site
  then says, truly and shortly, what the bot stores, before a second person meets it.
- **#10 and MagicBot#3 come before the plugins** because the provider interface is the part least proven, and Dota 2
  is its only proof before `1.0.0`.
- **#17 and its release stand first after `1.0.0`** so that the later games can be tested on the library's fixtures.
  Where those are not released yet, the games go ahead on MagicBot's own fake.

Where an entry can be passed over, and what goes on meanwhile:

- **Entry 2** without H1 and H2: every entry up to 26 goes on.
- **Entry 6** while the framework's units are open: every entry up to 24 goes on. Section 7.1 says what is done when
  entry 25 is reached without it.
- **Entries 12 and 13,** the two designs: beside them only entries 1 to 6 go on, where they are not done.
- **Entry 14** held for the release of entry 3, or entry 3 itself waiting for its repository's checkout: entries 16
  and 18 to 22 go on.
- **Entry 24** without H7: entry 23 goes on, and nothing after stage 7.
- **Entry 26** without H4 and H9: nothing after it goes on. The live check is a person's work, and the release waits
  for it.
- **Entry 28** held for the release of entry 27: entries 30, 31 and 37 go on.
- **Entry 30** before the framework's release: entries 33 to 39 go on.

Entries 1, 3, 4, 5, 7, 8 and 10 are free from the start. Worked one entry at a time, or with every free entry at once,
this order comes to no standstill of its own: where it waits, it waits for Maven Central, for the framework's roadmap
or for an owner's step named here.

> **Dated note, 2026-12-28 — the command model** ([the design of the command model](../1-bottools-consolidation/5-phase-3-command-model/architecture.md#113-the-phase-before-this-one-and-the-roadmap-of-bottools-and-magicbot)).
> **Here:** #5 is one entry; #8 needs nothing and is free from the start; the texts of #7 and #10 to #15. **Now:** #5
> is carried out as its sub-issues. #8 is carried out as two units: the first is free from the start and is what #9
> waits for, and the second waits for the unit `fake-context` of #5. The texts of #7, #8 and #10 to #15 gain what that
> design's §9.5 says of each.

### 10.3 The needs that only a published version meets

| Entry | Artifact | The version it waits for | What is done meanwhile |
|---|---|---|---|
| MagicBot#2 | `io.github.spartanlaboratories:build-catalog` | The one SpartanLabsBuildFramework#67's landing gives the framework's line: a feature release, with the application plugin's alias in the catalog | #10 and the plugins |
| `magicbot-1-0-0` | `io.github.spartanlaboratories:bottools` | `1.0.0`, which #16's landing gives all six artifacts | #17, #18 |
| `fixtures-adopted` | `io.github.spartanlaboratories:bottools` | The feature release `fixtures-released`'s landing gives | The later games |
| `poker-installed` | `io.github.spartanlaboratories:bottools` | The feature release `poker-released`'s landing gives | — |

Each of these landings gives the artifact named a released version, so each need can be met. Two more entries wait
for work that is no unit here, #89 and #17 (section 7.1); #17 waits for that work's release.

### 10.4 What changes in the issues that exist

**Links added or removed:**

| Change | Why |
|---|---|
| [#19][kb19] is no longer a sub-issue of #1 | It is no part of this roadmap, and #1 can close without it |
| `library-additions`, `ready-for-1-0-0`, `predecessors-archived`, `fixtures-released`, `capabilities-graduate` and `poker-released` are sub-issues of #1; `live-check`, `magicbot-1-0-0`, `fixtures-adopted` and `poker-installed` of MagicBot#1 | Each is a part of what its tracking issue delivers |
| MagicBot#1 is blocked by #5 to #9 | Its design uses the core as built |
| #16 is blocked by #89, `snapshots`, `ready-for-1-0-0` and `live-check` | The release is cut from the framework's build, checked against a real snapshot, of a state the live check ran on |
| MagicBot#2 is blocked by #9 | It makes its HTTP clients through the factory whose default #9 brings |
| MagicBot#5 is blocked by MagicBot#3 and MagicBot#9 and by #11 to #15; MagicBot#9 by MagicBot#2 | The policy names every source the bot calls, deletion is proven over everything installed, and the pages stand on the site |
| MagicBot#7 is blocked by `magicbot-1-0-0` and no longer by MagicBot#6; MagicBot#8 by `magicbot-1-0-0` and no longer by MagicBot#7; MagicBot#6 by MagicBot#8 as well | The order of the later games |
| Each new issue is blocked by what its row in section 10.2 names; `real-import` by `magicbot-1-0-0`; [#94][kb94] by the nine units | The roadmap's own links |

No link is made for an "after": #13 after #91, MagicBot#9 after #83, `snapshots` after .github#36, `library-additions`
after MagicBot#1's design, MagicBot#2 and #10 to #15 after `library-additions`' design, and the two of section 7.1.
Every other link of section 2.2 stays.

**Texts amended.** MagicBot#2 to MagicBot#8 keep their titles and what their texts ask for until MagicBot#1's design
rewrites them (section 7.3). Until then their links are those above, so that GitHub and section 10.2 say the same from
the first day, and a line at the top of each says that MagicBot#1 and the links hold where the text differs. In the
texts of MagicBot#1 to MagicBot#8, a link into the deleted branch `docs/issue-1-bottools-consolidation` leads to
`main`, and `KotlinBottools-next#N` becomes MagicBot's own issue where it names MagicBot#1 or one of MagicBot's phases
(13 to 16 are MagicBot#2 to MagicBot#5; 20 to 22 are MagicBot#6 to MagicBot#8) and
`SpartanLaboratories/KotlinBottools#N` elsewhere. In this repository's texts that name redirects and stays.

| Issue | What changes |
|---|---|
| [#1][kb1] | Its text is brought up to date, since its list of stages is what a reader takes for the order: the six new sub-issues, #19 gone, the released WebTools, automatic snapshots and the version between two releases, the tag `1.0.0`, MagicBot's design after the core, MagicBot private until it goes into service, the real import outside, and this document for the order and the links. "Done when" keeps its four conditions |
| [#7][kb7] | JDA 6.8.0 or later in place of 6.7.0: a release of fixes its maintainers advise taking ([findings][r-discord], section 6) |
| [#9][kb9] | Its title, "Phase 6b — WebTools adapter: the internal adapter, strict pins and alignment checks", and its scope: the adapter, strict pins of `webtools-http` `1.0.0a` and `webtools-feeds` `1.0.0` with their assertion in `verifyReleasableMetadata`, `verifyClasspathAlignment`, tests on WebTools' published fakes and against `mockwebserver3`. No nested composite, no `-D` switches, no `webtools.ref`, no lanes, no drift build; CI resolves from Maven Central on JDK 21. An unreleased WebTools is tried with `--include-build` |
| [#10][kb10] to [#15][kb15] | Each says that it comes after the design of `library-additions`, which may still change it, since no link shows that |
| [#10][kb10] | A news item carries its tags, its title and its full text. Its plan says whether `1.0.0` holds `LadderCapability` and the `UserOAuth` scheme, which no game here uses |
| [#13][kb13] | It comes after #91, whose defect its commands over a list setting would meet |
| [#14][kb14] | The call budget gains the monthly figure of 300,000; the rate-limit headers are read when present and never required |
| [#15][kb15] | `FeedParser` and its default, an adapter over `webtools-feeds`, are in `bottools-http`; Rome is not used |
| [#16][kb16] | Its title, "Phase 17 — Release 1.0.0 to Maven Central", and its scope: what section 6, "The release", gives it, and `CONTRIBUTING.md` brought up to date, under "Publishing" and under "Versioning", on snapshots, on the version between two releases and on a release as a landing that takes `-SNAPSHOT` off. The tiers, `legacy/`, the README's text and the archiving leave it; its first step, the WebTools release, is met. "Done when" is the six artifacts served by Maven Central under the tag `1.0.0`, no longer #1's own closing condition. Label `type: feature` |
| [#17][kb17] | Which fixtures are published, the design's C1, is settled when it is planned; WebTools now publishes its own fakes. It publishes through the framework's setting, removes the library's own skip and check, and closes #76. In place of "Version: `1.N.0`": it lands between two releases and raises the version by a feature; `fixtures-released` releases it, and MagicBot adopts the fixtures in `fixtures-adopted` |
| [#18][kb18] | In place of "Version: `1.N.0`": it lands between two releases; `poker-released` releases it, and MagicBot installs it in `poker-installed` |
| [#47][kb47] | It is closed, with a comment that gives the reason of section 4 |
| [#83][kb83] | It also brings the rule of [#85][kb85] and closes it. Label `type: bug` |
| [#89][kb89] | Added: `release.yml` calls the shared release workflow, at `main` of SpartanLaboratories/.github, in place of its check of a pushed tag; "Publishing" in `CONTRIBUTING.md` is rewritten for the release process, its hand check gone, and says of snapshots what holds that day; the dead link under "Versioning" there leads to the standard again; the follow-ups of section 4 that the Kotlin, Dokka and detekt pins carry; the ruleset's check names change with the job (H3); it closes #79. Label `type: feature` |
| [MagicBot#1][mb1] | The plan of record is this document and, once entry 12 has landed, its own design. Its settled requirements say what binds that design, and a part of its own says what the design starts from and what it delivers (section 7.3). Its stages are listed as they stand, in the order of section 10.2: the design first, MagicBot#2 to MagicBot#8 under their present titles, the site and the four new sub-issues. The application is private until the bot goes into service, and the identity check is due at 75 servers. "Done when" loses the import of the real data and the deletion of the copies |
| [MagicBot#9][mb9] | It is the repository's one site, before MagicBot#5. From its first deployment it says, truly and shortly, what the bot stores while it runs in a test server |
| [SpartanLabsBuildFramework#65][bf65] | A comment names what section 7.1 lists, and that MagicBot's first code is entry 14 here, after the library's core and two designs, so that SpartanLabsBuildFramework#67 is wanted by the time the core is done. Its document changes in its own repository |

> **Dated note, 2026-12-28 — the command model** ([the design of the command model](../1-bottools-consolidation/5-phase-3-command-model/architecture.md#113-the-phase-before-this-one-and-the-roadmap-of-bottools-and-magicbot)).
> **Here:** #5 is one entry; #8 needs nothing and is free from the start; the texts of #7 and #10 to #15. **Now:** #5
> is carried out as its sub-issues. #8 is carried out as two units: the first is free from the start and is what #9
> waits for, and the second waits for the unit `fake-context` of #5. The texts of #7, #8 and #10 to #15 gain what that
> design's §9.5 says of each.

### 10.5 The releases, and what waits for each

One version and one tag for each release. The tag is the bare version, as the release process tags a repository that
has no tag yet and one version for all its modules.

**The library's version between two releases.** Once Maven Central serves a release, the release process moves the
default branch to the lowest next version with `-SNAPSHOT`, `1.0.1-SNAPSHOT` after `1.0.0`. The first landing whose
change calls for more raises it, a feature to `1.1.0-SNAPSHOT`: the version only goes up, and
[the versioning page][pol-versioning] says which part moves, counted from the last release. Such a landing is no
release: its changelog entry stands under `## [Unreleased]`, as the library's do today, and the README and the site go
on showing the released version. A release is an entry of its own, whose landing takes `-SNAPSHOT` off, gives those
changelog entries their heading and carries whatever has landed since the last release. An entry that finds the
branch still at a released version sets the next one itself. MagicBot publishes nothing and has no snapshots: its
default branch goes on carrying released versions. The numbers after `1.0.0` are the ones these releases take if they
land in this order and nothing else is released between; the two release entries carry none in their names, since a
release in between would move it.

| Release | Entry | Kind | What waits for it |
|---|---|---|---|
| The framework's line, with the application plugin | 3 | Feature release | MagicBot#2 |
| `bottools` snapshots, of `1.0.0-SNAPSHOT` and of each later version under way | 2 | Snapshots; no release | The first step of #16, `fixtures-released` and `poker-released`, through MagicBot's check |
| `bottools` `1.0.0`, six artifacts, tag `1.0.0` | 27 | First release. A consumer needs Kotlin 2.4.0 or later and Java 21 | `magicbot-1-0-0` |
| MagicBot `1.0.0`, tag `1.0.0` | 28 | Tag and GitHub release, started by the owner (H10), as MagicBot's later ones are; nothing is published | Entries 29, 32, 33, 34 and 39, and `real-import`, each for the landing and not for the tag |
| `bottools` `1.1.0` | 31 | Feature release: test fixtures as a variant. #17 has raised the version to `1.1.0-SNAPSHOT` | `fixtures-adopted` |
| MagicBot `1.1.0`, `1.2.0` | 33, 34 | A game each | `capabilities-graduate`; MagicBot#6 |
| MagicBot `1.3.0` | 36 | A game | — |
| `bottools` `1.2.0` | 38 | Feature release: the poker plugin, and two capabilities out of Experimental. `capabilities-graduate` has raised `1.1.1-SNAPSHOT` to `1.2.0-SNAPSHOT`, and #18 leaves it there. It is the order's last release of the library, so it carries both, and comes after the two later games the capabilities wait for | `poker-installed` |
| MagicBot `1.4.0` | 39 | A plugin | — |

No other entry gives a released version: #89, `ready-for-1-0-0`, #91 and #83 leave the library at `1.0.0-SNAPSHOT`; #17,
#18 and `capabilities-graduate` land between two releases; and `fixtures-adopted` changes MagicBot's tests alone.

### 10.6 What is new

Each row is work with no issue. This document files none.

| Repository | New issue | Slug | Part of | Brings |
|---|---|---|---|---|
| SpartanLaboratories/.github | Automatic snapshots of a library's default branch | `snapshots` | — (unit 2) | The rehearsal's snapshot mode in place of its two refusals; the workflow, its list and its upload script with their tests; the built commit in each POM's `<scm><tag>`; KotlinBottools on the list. Its landing is followed by the first upload, which is read as its last step: one timestamp and build number over all six artifacts, and a build elsewhere that resolves them with no credential. A fault that upload shows is an issue of its own there, and #16 is blocked by it |
| KotlinBottools | What MagicBot's design still needs from the library | `library-additions` | #1, tracking | Section 7.5: its design answers each need MagicBot's design states, goes over #1 and this roadmap again, and files what it adds as its sub-issues. It closes with the last of them; with a single addition it is that addition, and with none its design's landing closes it |
| KotlinBottools | Ready for 1.0.0: the tiers settled and `legacy/` removed | `ready-for-1-0-0` | #1 | Section 8's changes of tier, each in the changelog and the API dump; `legacy/` deleted, which closes #56 and #58; the README and the project site written in full. The version stays |
| KotlinBottools | Archive the predecessor repositories | `predecessors-archived` | #1 | The open issues of GKB2, GKB, BotTools and the private repositories closed with a pointer, a README pointer in each, then each archived, in that order. Its landing here is the record |
| KotlinBottools | Release the published test fixtures to Maven Central | `fixtures-released` | #1 | Section 6, "The release": the snapshot and MagicBot's check read first, then `-SNAPSHOT` off. A feature release of #17 and of whatever else has landed since `1.0.0` |
| KotlinBottools | The economy and achievements capabilities leave Experimental | `capabilities-graduate` | #1 | Both to Stable Core, recorded in the changelog. It raises the version by a feature, and `poker-released` releases it |
| KotlinBottools | Release the poker plugin and the two settled capabilities to Maven Central | `poker-released` | #1 | As `fixtures-released`: a feature release of #18, of `capabilities-graduate` and of whatever else has landed since the last release |
| MagicBot | Live check in a test server before 1.0.0 | `live-check` | MagicBot#1 | Section 6, "The live check" |
| MagicBot | MagicBot 1.0.0 on the published library | `magicbot-1-0-0` | MagicBot#1 | Section 6, "The release" |
| MagicBot | Tests on the library's published test fixtures | `fixtures-adopted` | MagicBot#1 | The library's fixtures in place of MagicBot's own fake; no version moves |
| MagicBot | Install the poker plugin | `poker-installed` | MagicBot#1 | The plugin of #18, in a feature release |
| MagicBot | Import the predecessors' data on the host | `real-import` | — (outside) | The real import, its report, and then the deletion of the copies |

### 10.7 Where the units land, how they are marked, and what a person does first

**Landing.** Each unit lands in its own repository, so the units share no branch and this document gives them no
common one. A unit that is a tracking issue says in its own design how its sub-issues reach the default branch.

**Labels and milestones.** Each issue carries one `type:` label: `type: tracking` on the tracking issues, `type: bug`
on a defect (#91, #83, #85, #79, #76, #56, #58, #60), `type: feature` on everything else, #16, #89, #74, .github#36 and
the new issues among them. SpartanLabsBuildFramework#67 is labelled as its own repository labels its issues. A milestone
says which release ships an issue, and a tracking issue has none ([planning large work][pol-planning]). KotlinBottools'
`1.0.0` gains #89, #91, #83, #85, #79, #56, #58 and `ready-for-1-0-0`, and each addition `1.0.0` has to hold when it is
filed. MagicBot gets a milestone `1.0.0` for MagicBot#2 to MagicBot#5, MagicBot#9, `live-check` and `magicbot-1-0-0`.
A later milestone is made when its release is the next one.

**The Project.** A new, private Project, "bottools and MagicBot", linked to the four repositories
([findings][r-project], "Recommendation for this repo"). `Status` has `Todo`, `Planned`, `In progress`, `Blocked` and
`Done`, the three options a new Project has kept by their ids. `Initiative` and `Phase` take the values of section
10.2; `Phase` has `Landed` besides, for #2, #3 and #4. It holds #94, every unit and every sub-issue of the two tracking
issues once, the closed ones as `Done`. #1, MagicBot#1 and `library-additions` take an `Initiative` and no `Phase`,
and #94 takes neither; the sub-issues of `library-additions` get an `Initiative` of their own, named when they are
filed, and the stage they stand in. What is blocked is read from the links, in a view filtered by `is:open is:blocked`.

**The owner's steps.** A step in bold holds its entry back as an "after" does, and can be done long before the entry is
reached. A step is done when a comment on its entry's issue says it is.

| # | Step | When | Without it |
|---|---|---|---|
| **H1** | The organization's written rules on publishing take in, by the owner's direction: a snapshot of a listed library is allowed; how its version moves between two releases; a landing at a `-SNAPSHOT` version is no release, and its changelog entry has no version yet; the release process sets the next version after a release | Before `snapshots` is taken up | `snapshots` waits, and #16 after it |
| **H2** | "Enable SNAPSHOTs" for `io.github.spartanlaboratories` in the Portal; a valid token in `maven-central`, with no reviewer and no wait timer on that environment; a ruleset on `main` of SpartanLaboratories/.github | Before `snapshots` is taken up, whose last step is an upload. After that upload the Usage Center is read for whether snapshots count against the monthly limits | As H1 |
| H3 | The ruleset of KotlinBottools' `main` names the checks #89 leaves | Before #89 lands, and only if it renames or drops one of the four | #89 can be built and cannot land |
| **H4** | Discord: two-factor sign-in, a Developer Team, the application with Public Bot off, no install link and guild install alone, `Server Members Intent` on, the token outside every repository, a test server that holds the owner alone | Useful from MagicBot#2; before `live-check` | MagicBot#2 to MagicBot#5 end at builds and tests, and `live-check` waits |
| H5 | A ruleset on MagicBot's `main` with the checks MagicBot#2 brings | Before MagicBot#2 lands | It lands unguarded |
| H6 | MagicBot's Pages source is GitHub Actions | Before MagicBot#9's first deployment | The site is built and not served |
| **H7** | A contact e-mail address for the privacy policy | Before MagicBot#5 | MagicBot#5 waits: it cannot finish its policy |
| H8 | A Steam Web API key: an account that has spent US$5, and a domain name | Recommended before `live-check`; before MagicBot#8 is tried | The live check tries the refusal of a vanity address alone. MagicBot#8 is built and not tried live |
| **H9** | The policy's and the terms' addresses entered in the Developer Portal; a second human account in the test server; a Dota 2 account that shows its matches, and someone to play one | Before `live-check` | `live-check` waits: it cannot be gone through |
| H10 | MagicBot's release workflow started by hand, for the tag and the GitHub release | After each of entries 28, 33, 34, 36 and 39 has landed | The version stands on the default branch without its tag; nothing waits for it |
| H11 | The writes in the predecessors: their issues closed, the README pointer committed, the archive switch; whether BotTools' webhook goes | Inside `predecessors-archived` | Nothing waits for it |
| H12 | A public contact for the `User-Agent` of the calls to poe.ninja | Before MagicBot#7 runs | MagicBot#7 is built and not run |
| H13 | Where the bot runs | Outside: going into service and `real-import` | Nothing in this roadmap waits: until then the policy describes the bot as it runs in a test server |

## 11. Risks at the systems level

- **The release waits on another roadmap.** #89 comes after the framework's first fix release, and #16 needs #89.
  Every entry up to 24 is free of it, and section 7.1 says what is done at entry 25.
- **MagicBot#1 has no design until the core stands, and all of MagicBot waits for it.** While the two designs are
  written, only what is left of the groundwork goes on. A need MagicBot's design states can reach landed code, in #5
  to #9: that is a second change to them, planned in `library-additions`, and `1.0.0` waits for it.
- **The next version may not get set after a release.** The snapshots then stop with no fault to see. The next
  library entry sets it as it lands (section 10.5); with none under way, MagicBot's check fails at 45 days.
- **No snapshot has been uploaded yet.** The first upload is the proof of the script and of the switch. The workflow's
  schedule switches itself off after 60 quiet days in SpartanLaboratories/.github; MagicBot's check at 45 days is what
  notices. `main` of that repository has no ruleset, and the environment that holds the credentials trusts that
  branch: H2 guards it before the first scheduled upload.
- **Owner's steps hold three entries back,** 2, 24 and 26, and `1.0.0` waits for all three; section 10.2 says what goes
  on without them. Each can be done at any time before its entry, save one part of H9, the addresses of the policy and
  the terms, which exist once MagicBot#9's site is served. Of the other steps, H3, H5, H10 and H11 wait for the work
  they belong to.
- **`bottools` `1.0.0` may be the first upload that Maven Central validates through the framework's publishing plugin,**
  in a release that cannot be taken back. The shared rehearsal checks its files on #16's pull request, and the snapshot
  has shown the same build's files beforehand.
- **A release that fails or is deferred** leaves the entries with a P need on it held: MagicBot#2 after entry 3,
  `magicbot-1-0-0` after #16. The namespace's seven releases a month are shared with the framework and with every
  other library published under it.
- **The library is built by a release candidate of Kotlin until #89.** #16's need of #89 is what keeps a release from
  being cut on it.
- **A lettered WebTools version sorts below the plain one.** #9's strict pins and their assertion hold `1.0.0a`; a
  later WebTools fix is taken by moving the pin.
- **The services are not the organization's.** OpenDota was under load in November 2026, Discord may suspend a token
  unused for 30 days, and Marvel Rivals' sources may change again (A9).
- **The data copies hold personal data.** No entry reads them; MagicBot#4's tests use made-up data alone.
- **Nothing here breaks a consumer:** the library has released nothing, and the marker's package, the tag's form and
  the tiers all change before `1.0.0`.

[kb1]: https://github.com/SpartanLaboratories/KotlinBottools/issues/1
[kb5]: https://github.com/SpartanLaboratories/KotlinBottools/issues/5
[kb6]: https://github.com/SpartanLaboratories/KotlinBottools/issues/6
[kb7]: https://github.com/SpartanLaboratories/KotlinBottools/issues/7
[kb8]: https://github.com/SpartanLaboratories/KotlinBottools/issues/8
[kb9]: https://github.com/SpartanLaboratories/KotlinBottools/issues/9
[kb10]: https://github.com/SpartanLaboratories/KotlinBottools/issues/10
[kb11]: https://github.com/SpartanLaboratories/KotlinBottools/issues/11
[kb12]: https://github.com/SpartanLaboratories/KotlinBottools/issues/12
[kb13]: https://github.com/SpartanLaboratories/KotlinBottools/issues/13
[kb14]: https://github.com/SpartanLaboratories/KotlinBottools/issues/14
[kb15]: https://github.com/SpartanLaboratories/KotlinBottools/issues/15
[kb16]: https://github.com/SpartanLaboratories/KotlinBottools/issues/16
[kb17]: https://github.com/SpartanLaboratories/KotlinBottools/issues/17
[kb18]: https://github.com/SpartanLaboratories/KotlinBottools/issues/18
[kb19]: https://github.com/SpartanLaboratories/KotlinBottools/issues/19
[kb47]: https://github.com/SpartanLaboratories/KotlinBottools/issues/47
[kb56]: https://github.com/SpartanLaboratories/KotlinBottools/issues/56
[kb58]: https://github.com/SpartanLaboratories/KotlinBottools/issues/58
[kb60]: https://github.com/SpartanLaboratories/KotlinBottools/issues/60
[kb74]: https://github.com/SpartanLaboratories/KotlinBottools/issues/74
[kb76]: https://github.com/SpartanLaboratories/KotlinBottools/issues/76
[kb79]: https://github.com/SpartanLaboratories/KotlinBottools/issues/79
[kb83]: https://github.com/SpartanLaboratories/KotlinBottools/issues/83
[kb85]: https://github.com/SpartanLaboratories/KotlinBottools/issues/85
[kb89]: https://github.com/SpartanLaboratories/KotlinBottools/issues/89
[kb91]: https://github.com/SpartanLaboratories/KotlinBottools/issues/91
[kb94]: https://github.com/SpartanLaboratories/KotlinBottools/issues/94
[mb1]: https://github.com/SpartanLaboratories/MagicBot/issues/1
[mb2]: https://github.com/SpartanLaboratories/MagicBot/issues/2
[mb3]: https://github.com/SpartanLaboratories/MagicBot/issues/3
[mb4]: https://github.com/SpartanLaboratories/MagicBot/issues/4
[mb5]: https://github.com/SpartanLaboratories/MagicBot/issues/5
[mb6]: https://github.com/SpartanLaboratories/MagicBot/issues/6
[mb7]: https://github.com/SpartanLaboratories/MagicBot/issues/7
[mb8]: https://github.com/SpartanLaboratories/MagicBot/issues/8
[mb9]: https://github.com/SpartanLaboratories/MagicBot/issues/9
[mb-gitleaks]: https://github.com/SpartanLaboratories/MagicBot/blob/main/.gitleaks.toml
[gh36]: https://github.com/SpartanLaboratories/.github/issues/36
[bf23]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/23
[bf37]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/37
[bf57]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/57
[bf63]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/63
[bf65]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/65
[bf67]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/67
[bf69]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/69
[bf73]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/73
[bf-roadmap]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/docs/plans/65-roadmap-after-1-0-0/architecture.md
[sg22]: https://github.com/SpartanLaboratories/SpartanGraphics/issues/22
[sg-roadmap]: https://github.com/SpartanLaboratories/SpartanGraphics/blob/main/docs/plans/22-split-game-client/architecture.md
[wt55]: https://github.com/SpartanLaboratories/WebTools/issues/55
[wt58]: https://github.com/SpartanLaboratories/WebTools/issues/58
[wf-release]: https://github.com/SpartanLaboratories/.github/blob/main/.github/workflows/library-release.yml
[wf-publish]: https://github.com/SpartanLaboratories/.github/blob/main/.github/workflows/library-publish.yml
[wf-rehearse]: https://github.com/SpartanLaboratories/.github/blob/main/.github/workflows/library-rehearse.yml
[pol-planning]: https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md#planning-large-work
[pol-staging]: https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md#deployment-environments
[pol-versioning]: https://github.com/SpartanLaboratories/.github/blob/main/policy/public-surface/versioning.md
[pol-tiers]: https://github.com/SpartanLaboratories/.github/blob/main/policy/public-surface/stability-tiers.md
[pol-dokka]: https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/dokka.md
[first-roadmap]: ../1-bottools-consolidation/roadmap.md
[first-design]: ../1-bottools-consolidation/architecture.md
[first-cons]: ../1-bottools-consolidation/consequences.md
[p0-cons]: ../1-bottools-consolidation/2-phase-0-history-rewrite/consequences.md
[p1-cons]: ../1-bottools-consolidation/3-phase-1-build-skeleton/consequences.md
[p2-cons]: ../1-bottools-consolidation/4-phase-2-core-foundation/consequences.md
[r-readme]: research/README.md
[r-snap]: research/snapshot-automation.md
[r-central]: research/central-snapshot-repository.md
[r-composite]: research/composite-with-the-build-framework.md
[r-discord]: research/discord-before-going-live.md
[r-dota]: research/dota-2-sources-today.md
[r-games]: research/later-game-and-weather-sources-today.md
[r-project]: research/project-over-several-repositories.md
[r-webtools]: ../1-bottools-consolidation/research/webtools-consumption.md
[r-kotlin]: ../1-bottools-consolidation/3-phase-1-build-skeleton/research/kotlin-2-5-consumers.md
[r-archive]: ../1-bottools-consolidation/2-phase-0-history-rewrite/22-transfer-rehearsal/research/rename-visibility-archive-sequence.md
[f-version]: ../../../build-logic/src/main/kotlin/BotToolsBuild.kt
[f-settings]: ../../../settings.gradle.kts
[f-release]: ../../../.github/workflows/release.yml
[f-contributing]: ../../../CONTRIBUTING.md
[f-marker]: ../../../bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation/SupportedExtension.kt
