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
- **Snapshots.** What lands in the library is published automatically as a snapshot: before `1.0.0`, so that #16 can check
  MagicBot against published files, and between its later releases. The organization's release process refuses a `-SNAPSHOT`
  version today, so it has to change first.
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

---

## Verification results

The load-bearing claims of the seven findings files are claims about the outside world: Maven Central, GitHub, Gradle,
Kotlin, Discord, the game and weather services, and other projects. Each was checked against its source on 2026-12-26.

| Findings | Claims | Hold | Unclear | Fail |
| --- | --- | --- | --- | --- |
| [`central-snapshot-repository.md`](central-snapshot-repository.md) §7 | 1 to 21 | 20 | 5 | – |
| [`snapshot-automation.md`](snapshot-automation.md) §7 | 1 to 17 | all | – | – |
| [`composite-with-the-build-framework.md`](composite-with-the-build-framework.md) §7 | 1 to 9 | all | – | – |
| [`discord-before-going-live.md`](discord-before-going-live.md) §7 | 1 to 19 | 18 | 6 | – |
| [`dota-2-sources-today.md`](dota-2-sources-today.md) §7 | 1 to 20 | all | – | – |
| [`later-game-and-weather-sources-today.md`](later-game-and-weather-sources-today.md) §7 | 1 to 18 | 16 | 8, 9 | – |
| [`project-over-several-repositories.md`](project-over-several-repositories.md) "Load-bearing claims" | 1 to 18 | all | – | – |

- **Unclear: `central-snapshot-repository.md`, claim 5.** Builds disappear at about 90 days; from when the days count is
  open. One build answered 404 between 01:14 and 01:17 UTC, 90.8 days after its upload and 90.0 days after its version's
  metadata was last written; another, uploaded seven hours later with metadata written on 2026-09-28, was still served.
  That leans towards the last write of the metadata. A renewal after 30 days holds under both readings.
- **Unclear: `discord-before-going-live.md`, claim 6.** The 75 servers are Discord's figure of 2020; a Spanish-language
  record says 76, and the English article no longer gives one. Nothing current confirms or contradicts it. A watch at 75
  servers leaves room either way, since the limit is at 100.
- **Unclear: `later-game-and-weather-sources-today.md`, claims 8 and 9.** `poe.ninja/docs/api` refused the check with 403.
  Another project states the same rules in its own words
  ([poestash-workers#33](https://github.com/sdelanos/poestash-workers/pull/33), 2026-11-19): the economy endpoints only,
  with a User-Agent that says who calls. They are read again when the Path of Exile 2 phase starts.

**Claims that hold, but reach further or less far than their quote:**

| Claim | What to take from it |
| --- | --- |
| `snapshot-automation.md` 8 | The sentence is about public repositories. SpartanLaboratories/.github is one. |
| `snapshot-automation.md` 10 | An environment used without a deployment record cannot have custom deployment protection rules. `maven-central` has none. |
| `snapshot-automation.md` 11 | It describes the default. `queue: max` keeps up to 100 runs pending. |
| `composite-with-the-build-framework.md` 9 | The line is the same in the final Kotlin 2.5.0. |
| `discord-before-going-live.md` 14 | One developer's report of 2022, confirmed by a comment of 2025-07-30; not in the documentation. |
| `dota-2-sources-today.md` 8 | The fault was fixed on 2026-11-11 ([odota/core#3003](https://github.com/odota/core/issues/3003)). It shows that the daily limit is enforced, not how the service behaves today. |
| `dota-2-sources-today.md` 9 | The same comment says that things are looking better. |
| `project-over-several-repositories.md` 4 | One other project saw the workflows that use `Status` turn off when its options were written without their ids. |

**Four more statements were checked**, which the findings make outside their lists. All hold:

- a scheduled workflow runs on the default branch, and that branch is its `GITHUB_REF`, so the environment's branch rule
  admits it;
- Sonatype's publishing limits are in force since 2026-10-01, and passing one starts a grace period of 30 days
  ([Sonatype](https://www.sonatype.com/blog/open-publishing-commercial-scale));
- with a Project's `Auto-close issue` on, setting an item to `Done` closes the issue
  ([changelog, 2024-04-25](https://github.blog/changelog/2024-04-25-github-issues-projects-auto-close-issue-project-workflow/));
- JDA 6.7.0, which the library pins, knows Discord's channel obfuscation
  ([release notes](https://github.com/discord-jda/JDA/releases/tag/v6.7.0)); 6.8.0 is the newest release.

**On the repositories' own side**, read or tried on 2026-12-26:

- **What moved since the baseline.** SpartanLaboratories/.github is at `5bf7b82d36`. A library's release workflow now
  calls the shared one from its `main`, no longer at a fixed commit, and GitHub lets no workflow tag a commit whose
  workflow files differ from the default branch's. `library-publish.yml` and `library-rehearse.yml` are as at the baseline.
  SpartanLaboratories/SpartanLabsBuildFramework is at `c60fbcfb07`; its roadmap now also moves the framework's own build
  onto its releases. In WebTools, at `1a484a4842`, only the release workflow changed.
- **The rehearsal refuses a `-SNAPSHOT` in two places:** in its check of the inputs and in its check of the files, where it
  also asks Maven Central whether the version exists.
- **The library's metadata check does not stand in the way.** `ReleasableMetadataScan` reports a dependency on a
  `-SNAPSHOT` only when the published version is a release. A snapshot that names another library's snapshot is therefore
  the shared workflow's to refuse.
- **`main` of SpartanLaboratories/.github has no ruleset yet,** and the environment `maven-central` admits that branch
  alone.
- **In both existing roadmap Projects every workflow that uses `Status` is off,** and their options carry new ids, as the
  findings say.

---

## Summary

### Snapshots before `1.0.0`

**A scheduled workflow in SpartanLaboratories/.github publishes them; a library only stands on its list.** Every few hours
it looks at the default branch of each listed library and publishes a snapshot when there is a new commit, or when the last
one is 30 days old ([automation, §6](snapshot-automation.md#6-recommendation-for-this-repo)).

- **Three jobs.** One finds what is due and holds no secret. One builds the library in the read-only workflow the releases
  already use, in a new snapshot mode. One runs in the environment `maven-central`, holds the token, runs none of the
  library's code and uploads the files.
- **The upload is a script of the organization's own** that writes the files with plain HTTP requests. The snapshot
  repository is an ordinary Maven repository: no bundle, no signature, no validation. The script gives all six artifacts one
  timestamp and build number, and writes the version's metadata last, the umbrella's at the very end, so a consumer sees one
  build or the one before ([snapshot repository, §6](central-snapshot-repository.md#6-recommendation-for-this-repo)).
- **What has to change first** is the release process: the rehearsal's two refusals, the organization's written rules on
  publishing, which exclude a `-SNAPSHOT` too, and the "Publishing" section of the library's `CONTRIBUTING.md`, which
  still describes a publish by hand.
- **Between two releases** the default branch carries the next `-SNAPSHOT` version: a change right after a release sets it, and
  a release starts with a change that takes `-SNAPSHOT` off ([automation, §6](snapshot-automation.md#6-recommendation-for-this-repo)).
  What lands is then always published, and MagicBot's check against published files keeps a current build to read. The upload
  keeps a list of the versions beside each artifact, where a build finds the one under way
  ([snapshot repository, §6](central-snapshot-repository.md#6-recommendation-for-this-repo)).
- **One step only the owner can take:** "Enable SNAPSHOTs" for `io.github.spartanlaboratories` in the Portal. Whether it is
  on cannot be seen without signing in.
- **A snapshot names released versions only** outside the set. A library whose default branch needs unreleased code of
  another library gets none until that code is released.
- **Nothing before the check against published files needs a snapshot,** since MagicBot's daily work rests on the composite
  build. The automation has to stand before SpartanLaboratories/KotlinBottools#16.
- **A missing renewal shows in MagicBot:** its check against published files fails when the build it finds is older than
  45 days.
- **What does not fit:** a library that uploads by itself needs the token in its reach; one that asks
  SpartanLaboratories/.github to publish needs a permission that could also start a release or change that repository's
  `main`; Maven Central offers no publishing without a stored secret; the bundle upload of the releases refuses snapshots;
  `deploy:deploy-file` stamps each artifact with a time of its own.

### MagicBot and the library in one build

**The composite works with the released plugins of the build framework, so MagicBot's work before `1.0.0` rests on it.** A
trial built both sides at `1.0.0`, ran the test sets and the application, reused the configuration cache and saw a change in
the library without a publication ([composite, §3.2](composite-with-the-build-framework.md#32-the-runs)).

- **Each repository takes a framework release when it likes.** Two conditions replace a common order: MagicBot's Gradle,
  which runs both builds, is not older than the library needs, and MagicBot's Kotlin compiler reads what the library's
  wrote (2.4.0 or later for a library at 2.5).
- **MagicBot's first code brings a `gradle.properties`** with
  `org.gradle.jvmargs=-Xmx2g -XX:MaxMetaspaceSize=1g -Dfile.encoding=UTF-8`. On Gradle's default memory the composite runs
  out of it after a few builds.
- **A green MagicBot build proves nothing about the library's own checks.** They stay in the library's own workflow.
- **What does not fit:** one common framework version for both, which would make every framework release an order across two
  repositories; snapshots alone, which put a publication and hours between a change in the library and its use.

### The library on the released WebTools

**What the library needs of WebTools is on Maven Central, so no WebTools work stands on this roadmap.** The library's HTTP
module takes `webtools-http` `1.0.0a` and `webtools-feeds` `1.0.0` with strict pins. A trial with Gradle 9.7.1 resolved that
pair both in a library with those pins and in a consumer that reaches it through an umbrella module. `webtools-feeds`
`1.0.0` asks for `webtools-http` `1.0.0`, and the strict pin settles it at `1.0.0a`.

- The first step of SpartanLaboratories/KotlinBottools#16, a WebTools release, is met.
- With these versions the library's default branch needs no unreleased WebTools code, so nothing there keeps a snapshot
  back.

### What Discord asks, and when

**Nothing from Discord decides the order; one step comes before the live check and one with going into service**
([Discord, §6](discord-before-going-live.md#6-recommendation-for-this-repo)).

| When | What has to exist | Who |
| --- | --- | --- |
| MagicBot's first start (SpartanLaboratories/MagicBot#2) | one application under a Developer Team, private; the token; `Server Members Intent`; a test server that holds the owner alone | the owner, in minutes |
| Before the live check | the privacy policy and the terms served and entered in the portal; the command that deletes a person's data; a second account; a contact address | MagicBot's phases, and the owner for the portal, the pages setting, the account and the address |
| Going into service | name, icon and description; the public switch; the install link; a new token | the owner |
| At 75 servers | the identity check and App Verification | the owner |

- **The phases do not wait for the application; the live check does.** With it in place from the first phase on, each phase
  can also start the bot for real.
- **The application stays private until the bot goes into service.** SpartanLaboratories/MagicBot#1 calls it public from the
  start; private is the safer form, because the duty to publish a privacy policy has no exception for tests.
- **The first pages say something true and short,** not a placeholder, once they are served.
- **The watch on the number of servers starts at 75,** not at 90, because Discord publishes no time for its review.
- **What the live check covers** is a list of nine points in the findings.
- **What does not fit:** two applications from the start, which would leave the one that goes public unchecked; an
  application created only for the live check, which would find intent and permission faults last; verification as a
  condition of `1.0.0`.

### The Dota 2 sources

**The design stands, and nothing is needed before the phases that use it**
([Dota 2, §6](dota-2-sources-today.md#6-recommendation-for-this-repo)).

- **No key is needed,** save for one thing: a profile address of the form `steamcommunity.com/id/<name>` needs a Steam Web
  API key. The same key serves No More Room in Hell later, so it is worth getting once, before the live check. It asks for
  an account that has spent US$5 and for a domain name.
- **Three changes to SpartanLaboratories/MagicBot#3.** A patch post is recognised by its tag, a version number in its title
  or a link to `dota2.com/patches/`. Fields that only a parsed match has default to `null`. A match of an event mode is
  posted with its mode, and a parse of it without a key answers with a failure.
- **One addition to SpartanLaboratories/KotlinBottools#10:** a news item carries its tags, its title and its full text.
- **The live check needs** a Dota account that shows its matches, someone to play one, and a way to post a patch note that
  was already published.

### The later games and the weather

**The order Path of Exile 2, No More Room in Hell, Marvel Rivals fits the sources better than Marvel Rivals first**
([later games, §6](later-game-and-weather-sources-today.md#6-recommendation-for-this-repo)).

| Game | What its source gives today | What the owner does first |
| --- | --- | --- |
| Path of Exile 2 (SpartanLaboratories/MagicBot#7) | economy data without a key; profiles and ladders stay closed | names a public contact for the User-Agent |
| No More Room in Hell (SpartanLaboratories/MagicBot#8) | playtime and achievements through the Steam Web API | gets the Steam Web API key |
| Marvel Rivals (SpartanLaboratories/MagicBot#6) | patch notes without a key; playtime and achievements for Steam players with one; no rank and no matches | – |

- **Marvel Rivals cannot be built as scoped.** The community's API has not loaded since July 2026 at the latest, the maker
  offers none, and the one other source forbids automated reading. It can ship in the smaller shape, on the provider that
  No More Room in Hell brings, or leave the release order until a permitted source exists. The order is the same either way,
  and nothing else depends on it.
- **The first two follow `1.0.0` with the capabilities they are the first users of:** economy, then achievements.
- **The weather plugin's design stands.** Its call budget gains the monthly figure of 300,000; the service's new rate-limit
  headers are read when present and never required. The free tier covers a bot without subscriptions and advertising.

### One Project for the roadmap

**The roadmap gets a new, private Project of its own**
([Project, "Recommendation for this repo"](project-over-several-repositories.md#recommendation-for-this-repo)). An issue has
one place and one set of values per Project, and three issues of this roadmap also stand in the build framework's.

- **It moves closed issues to `Done` by itself** when the options of `Status` are changed with the ids of the three existing
  ones. The workflows are read again after the change; one that is off is one step in the web interface.
- **`Status` has the five values of the organization's other roadmap Projects,** `Todo`, `Planned`, `In progress`, `Blocked`
  and `Done`. The findings would leave out `Planned` and `Blocked`, which nothing sets by itself. They are kept, so that the
  roadmaps read alike, and are set together with the work on each issue. What is blocked at any moment is read from the
  links, in a view filtered by `is:open is:blocked`.
- **Every unit and every existing sub-issue is added once,** with `Done` set for those already closed.
- **What does not fit:** a value in an existing Project; a view grouped by milestone, which merges the `1.0.0` of two
  repositories into one group; the synchronised statuses, which are a preview and would tie the three roadmaps together.

### What stays open

- **No snapshot has been uploaded.** Whether the repository takes the script's files as described is first seen with the
  first real upload, followed by a resolution without a credential from a build elsewhere. Whether snapshots count against
  the monthly limits is then read in the Portal's Usage Center.
- **Before a second library joins the snapshot list** it has to be settled whether one library's build could place files
  under another's name in the same run.
- **The composite has not run with two versions of the framework,** because only `1.0.0` exists, nor on GitHub's runners.
- **What the Developer Portal shows only after signing in** is unread: the verification checklist, and what it demands when
  an application is created. None of it bears on the order.
- **Where the bot will run is undecided.** It decides neither the live check, which runs on the owner's computer, nor
  `1.0.0`, but it does decide going into service and the import of the real data.
