# Research: one roadmap for bottools and MagicBot

- **Issue:** [SpartanLaboratories/KotlinBottools#94](https://github.com/SpartanLaboratories/KotlinBottools/issues/94),
  "Roadmap: bottools and MagicBot".
- **Baseline**, the commits these findings start from, read on 2026-12-25:

  | Repository | Branch | Commit |
  | --- | --- | --- |
  | SpartanLaboratories/KotlinBottools | `main` | `9af37daa20` |
  | SpartanLaboratories/MagicBot | `main` | `9cdcc5932b` |
  | SpartanLaboratories/SpartanLabsBuildFramework | `main` | `988ddeaff5` |
  | SpartanLaboratories/.github | `main` | `66c90ed1bf` |
  | SpartanLaboratories/WebTools | `master` | `801eb6944e` |

- **Citations:** issues as `owner/repo#n`, documents by path and section, code by symbol; outside sources at a pinned tag,
  version or date.

This file holds the questions behind the roadmap's design that need evidence from outside the repositories, and the earlier
findings that already answer others. Each question's findings live in the file it names. The check of the claims those
findings rest on, and a topic-by-topic summary, follow below.

---

## What the roadmap holds

- **The library.** SpartanLaboratories/KotlinBottools#1 holds the phases of `bottools`. Phases 0 to 2 have landed (#2, #3,
  #4). #5 to #15 build the rest of what `1.0.0` ships, #16 releases it, and #17 and #18 follow `1.0.0`. The desktop bot
  manager (#19) is not part of the roadmap.
- **The application.** SpartanLaboratories/MagicBot#1 holds MagicBot's phases: the bot (#2), Dota 2 (#3), the importer of the
  predecessors' data (#4), the last features before its `1.0.0` (#5), and three later games (#6, #7, #8). Its repository
  holds no code yet. MagicBot is a JVM application that builds against `bottools` alone and publishes nothing.
- **The shared build.** SpartanLaboratories/KotlinBottools#89 moves the library's build onto the organization's build
  framework. SpartanLaboratories/SpartanLabsBuildFramework#67 gives MagicBot its build conventions, as a published plugin.
- **The live check.** MagicBot's phases #2 to #5 end at code that builds and tests prove. One issue of its own then runs the
  bot in a test server, and the library's `1.0.0` waits for it.
- **The predecessors' data.** MagicBot#4 ends at an importer proven on made-up data. The import of the real data follows
  MagicBot's `1.0.0`, on the machine that will host the bot, outside this roadmap.
- **Snapshots.** Pre-release builds of the library are published automatically before `1.0.0`, so that #16 can check
  MagicBot against published files. The organization's release process refuses a `-SNAPSHOT` version today, so it has to
  change first.
- **Every need between two pieces of work is one of two kinds:** met when the needed work lands on its default branch, or met
  only when a version of a named artifact is on Maven Central. A plain order, where neither needs the other, is stated as an
  order.

---

## Findings reused

These findings answer parts of the design and are cited by path rather than researched again.

| Topic | What it settles | Where |
| --- | --- | --- |
| MagicBot builds against the library before a release | A composite build with the sibling checkout first, `1.0.0-SNAPSHOT` as the fallback, one dependency declaration for both; the pinned library commit in continuous integration; why GitHub Packages, JitPack and source dependencies do not fit | [`unreleased-build-consumption.md`](../../1-bottools-consolidation/research/unreleased-build-consumption.md) |
| Two included builds that apply the build framework | Gradle keeps plugin class paths and build services of two builds apart, so two framework versions do not meet; the root build's Gradle runs them all; a publication runs without the sibling. Read from documentation and source, not tried | [`building-against-unreleased-libraries.md`](https://github.com/SpartanLaboratories/SpartanGraphics/blob/main/docs/plans/22-split-game-client/research/building-against-unreleased-libraries.md) F1, F2, F4, F8, in SpartanGraphics |
| What Maven Central checks in a release, and how an upload ends | The checks of the Portal, the bundle, the outcomes of a failed or half-known upload | [`central-upload-and-its-outcomes.md`](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/docs/plans/1-jvm-build-framework/14-first-release/research/central-upload-and-its-outcomes.md), in SpartanLabsBuildFramework |
| WebTools under the library | Exact `strictly` pins, `implementation` only, released versions only in anything published | [`webtools-consumption.md`](../../1-bottools-consolidation/research/webtools-consumption.md) |
| What Kotlin 2.5 asks of the library's consumers | Kotlin 2.4.0 or later for a consumer | [`kotlin-2-5-consumers.md`](../../1-bottools-consolidation/3-phase-1-build-skeleton/research/kotlin-2-5-consumers.md) |
| Retiring a repository | Issues and README first, archiving last, since an archived repository takes no edit | [`rename-visibility-archive-sequence.md`](../../1-bottools-consolidation/2-phase-0-history-rewrite/22-transfer-rehearsal/research/rename-visibility-archive-sequence.md) |
| The secret scan MagicBot takes over | The rules, their scoped allowlist, the pinned scanner and the proof that a scan ran | [`scoped-allowlist-semantics.md`](../../1-bottools-consolidation/2-phase-0-history-rewrite/24-repository-hygiene/research/scoped-allowlist-semantics.md), [`workflow-on-the-hosted-runner.md`](../../1-bottools-consolidation/2-phase-0-history-rewrite/24-repository-hygiene/research/workflow-on-the-hosted-runner.md) |

---

## Questions

### 1. Snapshots on Maven Central's snapshot repository

**What does the snapshot repository ask of an upload, what does it keep and for how long, and can it take files that
another job has built?**

- **Already established** (first row above): snapshots are switched on for each namespace in the Portal; they go to
  `https://central.sonatype.com/repository/maven-snapshots/`; nothing validates them; signing is optional; they are "cleaned
  up after a period of time (currently 90 days)"; anyone can read them without a credential.
- **Options**
  - the library's own build uploads, by the publishing plugin's task at a `-SNAPSHOT` version;
  - a job that runs none of the library's code uploads what another job built, as the organization's workflow for releases
    does. The files then go up by Maven's `deploy:deploy-file`, by a release tool such as JReleaser, or by plain uploads of
    a prepared repository layout.
- **An answer has to respect**
  - six artifacts of one version (`bottools-core`, `bottools-data-sqlite`, `bottools-http`, `bottools-stats`,
    `bottools-plugins` and the umbrella `bottools`) go out as one set, with Gradle module metadata, sources and API
    documentation jars, and a consumer does not end up with a mixture of two builds;
  - the job that holds the publishing credentials runs neither the library's code nor its build;
  - what a snapshot names outside the set is a released version;
  - MagicBot reads it without a credential;
  - releases keep their monthly allowance on Maven Central.
- **What settles it:** Sonatype's documentation as it stands now, on snapshots, on the publishing limits, on tokens and on
  publishing without a stored secret; the snapshot metadata of public projects on the repository, for how old the oldest and
  the newest builds of a version are; the source of the publishing plugin 0.37.0, of Gradle's `maven-publish` plugin and of
  the deploy tools; Gradle's documentation on changing modules.
- **Findings:** [`central-snapshot-repository.md`](central-snapshot-repository.md)

### 2. What publishes the snapshots, and what starts it

**Where does the automation that publishes a library's snapshots live, what starts it, and where do its credentials stand?**

- **Today.** SpartanLaboratories/.github holds one workflow that publishes every library of the organization's namespaces,
  `library-publish.yml`. It is started by hand, on `main` only. It builds and checks the release in a read-only workflow,
  `library-rehearse.yml`, and a second job, which runs no code of the library, signs and uploads the files. That job runs in
  the environment `maven-central`, which holds the credentials and which only that repository's `main` may use. The
  rehearsal refuses a `-SNAPSHOT` version.
- **Options**
  - a scheduled workflow in SpartanLaboratories/.github, which looks at the default branch of each library on a list and
    publishes its snapshot when there is something new or when the last one is close to expiring;
  - the library's own workflow on each push to its default branch, which calls a shared workflow and hands it the
    credentials;
  - the library's own workflow, which only asks SpartanLaboratories/.github to publish, by `workflow_dispatch` or
    `repository_dispatch`, with a token or a GitHub App;
  - the release process starts the workflow after each landing;
  - publishing without a stored secret, if Maven Central offers it, which would let each library publish by itself.
- **An answer has to respect**
  - nobody has to remember a snapshot, and none expires while MagicBot builds against it;
  - the credentials stay in one place, in no library's repository, and never stand beside a library's code;
  - a snapshot never holds up a landing or a release, and nothing that publishes a release can be started by it;
  - it serves every library that asks for it and publishes nothing of one that does not.
- **What settles it:** GitHub's documentation as it stands now, on reusable workflows and their secrets, on environments and
  their branch rules, on what `GITHUB_TOKEN` reaches, on `schedule` (its delay, and its end after 60 days without activity),
  on `workflow_run`, `workflow_dispatch` and `repository_dispatch` across repositories, and on GitHub Apps; GitHub's advice
  on secrets beside untrusted code; how comparable Kotlin and Java libraries publish their snapshots, with what starts them,
  where the secrets stand and what a failure stops.
- **Findings:** [`snapshot-automation.md`](snapshot-automation.md)

### 3. MagicBot and the library in one build

**Does a composite of two builds that both apply the build framework's published plugins work, and may the two name
different versions of it?**

- **Already established** (second row above): by documentation and source, two included builds keep their plugins apart. No
  one has tried it, and the framework's own roadmap states it as an assumption.
- **Options**
  - each repository moves to a new framework release when it likes;
  - the two move together, which makes every framework move one order across both;
  - no composite: MagicBot builds against snapshots of the library alone.
- **An answer has to respect**
  - MagicBot, a JVM application on the framework's base plugin with the named test sets, includes `../KotlinBottools` when
    it is there;
  - the library applies the framework's plugins for a JVM library and for publishing, and keeps an included build of its own
    for what the framework does not do;
  - Gradle 9.7.1, Kotlin 2.5.0, a JDK 21 toolchain, and the configuration cache;
  - `bottools` resolves to the included project, with the five other modules behind it and its strict pins.
- **What settles it:** a trial of small builds in a throwaway folder that apply the framework's released `1.0.0` plugins,
  once with equal plugin class paths and once with different ones; the sources and issue trackers of Gradle, Kotlin and the
  plugins involved where something fails.
- **Findings:** [`composite-with-the-build-framework.md`](composite-with-the-build-framework.md)

### 4. What Discord asks before MagicBot goes live

**Which of Discord's requirements apply to MagicBot at each step (its first start in a test server, the live check, a public
`1.0.0`, growth past 100 servers), what has changed in them since 2026-10-20, and which of them can only the application's
owner do?**

- **Already established:** [`discord-platform-rules.md`](../../1-bottools-consolidation/research/discord-platform-rules.md),
  read on 2026-10-20.
- **Options**
  - the application, its bot user, its switches for privileged intents and its test server exist from MagicBot's first phase
    on, or from the live check on;
  - the privacy policy, the terms and the command that deletes a user's data stand before the first live start, before the
    live check ends, or before a public `1.0.0`;
  - App Verification before `1.0.0`, or once the bot grows.
- **An answer has to respect** what MagicBot does: slash commands, typed commands by mention, reaction roles, a welcome
  message and a default role on joining (the one use of a privileged intent, `GUILD_MEMBERS`), automatic match and
  patch-note posts, open news feeds, stored account links and locations.
- **What settles it:** Discord's developer documentation and its change log, the Developer Terms of Service and Developer
  Policy, and the help-centre articles on verification and intents, each as it stands now and with its date.
- **Findings:** [`discord-before-going-live.md`](discord-before-going-live.md)

### 5. The Dota 2 sources

**Do OpenDota and Steam still give what the library's Dota 2 provider and MagicBot's Dota features need, on the limits and
terms found in October, and what does MagicBot need of them before the live check?**

- **Already established:** [`dota2-data-sources.md`](../../1-bottools-consolidation/research/dota2-data-sources.md), read on
  2026-10-20.
- **Options:** OpenDota without a key or with one; a Steam Web API key for vanity names, or none, for the live check and for
  `1.0.0`.
- **An answer has to respect** the features: linking an account by id or profile address, a profile, the last match and its
  detail, a tracker that posts new matches, and patch-note posts; a public bot that is free to use.
- **What settles it:** OpenDota's deployed limits, its key page and the changes to its API since October; the Steam Web API's
  terms; one keyless call to each endpoint the design uses; the form of the patch posts since October.
- **Findings:** [`dota-2-sources-today.md`](dota-2-sources-today.md)

### 6. The sources of the later games and of the weather

**Do the sources behind MagicBot's three later game phases and its weather command still stand, what does each give today,
and does anything speak for another order than Marvel Rivals, Path of Exile 2, No More Room in Hell?**

- **Already established:**
  [`game-and-weather-data-sources.md`](../../1-bottools-consolidation/research/game-and-weather-data-sources.md), read on
  2026-10-20. Left open there: the plans, limits and terms of the Marvel Rivals community API, whose site was down, and when
  Grinding Gear Games takes new applications again.
- **Options:** the three games in the present order; a game with a certain source first; a game left out until its source can
  be used.
- **An answer has to respect** that each later game is one feature release of MagicBot after `1.0.0`, that Path of Exile 2 is
  the first user of the library's economy capability and No More Room in Hell the first of its achievements capability, and
  that a public bot has to be allowed to use the source at no cost to its users.
- **What settles it:** each source's own site, terms, limits and documentation as they stand now, with one keyless call where
  the source allows it.
- **Findings:** [`later-game-and-weather-sources-today.md`](later-game-and-weather-sources-today.md)

### 7. One Project over several repositories

**What can a GitHub Project show and keep current by itself for issues of several repositories, which parts can be set through
the API, and which need a person?**

- **Today.** Two Projects of the organization show a roadmap each, with the fields `Status` (Todo, Planned, In progress,
  Blocked, Done), `Initiative` and `Phase`. Three issues of this roadmap also belong to the build framework's:
  SpartanLaboratories/.github#36, SpartanLaboratories/KotlinBottools#89 and SpartanLaboratories/SpartanLabsBuildFramework#67.
- **Options:** a Project of its own for this roadmap; a value in the fields of an existing one; milestones without a Project.
- **An answer has to respect**
  - one issue can stand in two roadmaps, with a place of its own in each;
  - a closed issue shows as done without anyone setting it;
  - a milestone belongs to one repository;
  - what blocks an issue is recorded as a link between issues and is visible in the Project.
- **What settles it:** GitHub's documentation and its GraphQL schema as they stand now, on creating a Project, its fields,
  views and built-in workflows, on an issue in several Projects, on issue dependencies and sub-issues in a Project, and on
  the limits.
- **Findings:** [`project-over-several-repositories.md`](project-over-several-repositories.md)
