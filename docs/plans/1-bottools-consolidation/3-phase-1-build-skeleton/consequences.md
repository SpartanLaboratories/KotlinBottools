# Phase 1 — Build skeleton: consequences

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#3](https://github.com/SpartanLaboratories/KotlinBottools/issues/3),
  *"Phase 1 — Build skeleton: multi-module build, conventions, CI and repository scaffolding"*, a sub-issue of
  [#1](https://github.com/SpartanLaboratories/KotlinBottools/issues/1). Folded in and closed by the same change:
  - [#29](https://github.com/SpartanLaboratories/KotlinBottools/issues/29), the organisation's Dokka and project site standard
    ([its plan](29-dokka-and-project-site/plan.md));
  - [#33](https://github.com/SpartanLaboratories/KotlinBottools/issues/33), the logging backend the old build shipped
    ([its plan](33-logging-backend/plan.md)).
  The landing also closes [#57](https://github.com/SpartanLaboratories/KotlinBottools/issues/57), a Java floor set apart from the toolchain, which this change's floor meets.
- **What this document is:** what the change does to its surroundings and what it leaves behind:
  - the published artifacts;
  - the blast radius on GitHub, in this repository, on this machine and in the documents;
  - adoption;
  - the sibling units and the neighbouring issues;
  - the known gaps;
  - the follow-ups.

  It is written with the plan and brought up to date with the build, with the outcome of the plan's assumptions, before the landing
  that carries it.
- **Related:**
  - [`plan.md`](plan.md): the stages, the files and the checks;
  - [`research/README.md`](research/README.md): the evidence;
  - the parent design, [`../architecture.md`](../architecture.md), unit `build-skeleton` (§14, unit 1), rewritten for Kotlin 2.5 and
    with its dated notes of 2026-11-18 on §1.1, §5.4 and §9; the roadmap, [`../roadmap.md`](../roadmap.md), rewritten for Kotlin 2.5;
  - the parent [`../consequences.md`](../consequences.md).

---

## 1. Published artifacts

None. Nothing is published to Maven Central or anywhere else, and no version is released.

- **The six artifacts.** `bottools-core`, `bottools-data-sqlite`, `bottools-http`, `bottools-stats`, `bottools-plugins` and the
  `bottools` umbrella exist as build outputs at `1.0.0-SNAPSHOT` under `io.github.spartanlaboratories`. A publish to Maven Local is a
  check of the build only.
- **Snapshots.** The first snapshot waits for the namespace's "Enable SNAPSHOTs" switch, which belongs to the maintainer (§6).
- **The 7.x line.** `7.5-SNAPSHOT` ends here with no further release (parent consequences §2.2: no consumer exists).
- **What the artifacts ask of a consumer.** They are compiled at Kotlin language and API version 2.5, so a consumer compiles with
  Kotlin 2.4.0 or newer, and each module's Gradle Module Metadata and POM carry a plain requirement of `kotlin-stdlib` at the
  Kotlin plugin's version, `2.5.0-RC` while the pin is the release candidate, which puts the 2.5 standard library on the consumer's
  compile and runtime classpaths ([plan, The toolchain and Java floor](plan.md#the-toolchain-and-java-floor)). What the release
  candidate builds is rebuilt on 2.5.0 and never reused.
- **No guard against a release on the release candidate.** `verifyReleasableMetadata` refuses `-SNAPSHOT` only, so a version that is
  not a snapshot passes it with `kotlin-stdlib` 2.5.0-RC in its metadata. The Kotlin pin moving to 2.5.0 before the first release is a
  step of `CONTRIBUTING.md`'s publishing section, checked by hand (§6).

What becomes public is the project site: `https://spartanlaboratories.github.io/KotlinBottools/`, with the API reference generated
from the build at `/api/`, deployed on each push to `main`.

---

## 2. Blast radius

### 2.1 GitHub

- **Three new workflows** run beside `Secret scan`:
  - `CI`, on every push and pull request to `main`;
  - `GitHub Pages`, on every push to `main`;
  - `Release`, on a pushed version tag, verifying only.

  The repository is public, so its Actions runs cost nothing.
- **Four required checks on `main`.** One ruleset requires `Secret scan (gitleaks)`, `Build (gradlew build)`, `API docs (Dokka)` and
  `build-logic (TestKit)`, each from GitHub Actions. It also requires:
  - a pull request, with the branch up to date with `main`;
  - no force-push and no deletion of `main`.

  It has no bypass actor ([plan, The repository settings](plan.md#the-repository-settings)). From then on:
  - every change reaches `main` through a pull request whose four checks pass;
  - a direct push to `main` is refused;
  - renaming a required job needs the ruleset edited first;
  - the up-to-date rule costs a CI run after every other merge.
- **Merge commits only.** Squash and rebase merging are turned off, as the organisation's merge strategy has them.
- **GitHub Pages.** The repository gets a GitHub Pages site whose source is GitHub Actions, and a `github-pages` environment limited to
  `main`.
- **Issues.**
  - #3, #29, #33 and #57 are closed by the landing's pull request. #1 stays open.
  - #3's body has its plan-folder line corrected to `3-phase-1-build-skeleton`, as the Phase 0 consequences
    ([§2.6](../2-phase-0-history-rewrite/consequences.md#26-documents)) ask of each phase's landing, and its three lines on the Kotlin
    Gradle plugin, jda-ktx and kotlinx-serialization carry this change's versions; #1's body names Kotlin 2.5 at language and API
    version 2.5 ([plan, P4 and P5](plan.md#the-repository-settings)). Both edits follow the landing.

### 2.2 This repository

- **The build is replaced.** The single-module build becomes the six-module one with an included `build-logic`, a version catalog and the
  Gradle 9.7.1 wrapper, on Kotlin 2.5 at language and API version 2.5 (the Kotlin Gradle plugin 2.5.0-RC), with JDA 6.7.0, jda-ktx
  0.15.0, kotlinx-coroutines 1.11.0 and kotlinx-serialization-json 1.13.0, and Dokka 2.3.0. The old build's repositories go with it: `jcenter()`, the `%PROJECTS%` folder that Phase 0's path scrub left
  ([Phase 0 consequences §1](../2-phase-0-history-rewrite/consequences.md#1-published-artifacts)), and the GeneralTools dependency that no
  public repository holds.
- **`legacy/`.** The 46 tracked files of the 7.x framework move there unchanged. Nothing builds, tests or documents them, and they leave the
  tree in Phase 17 (§6).
  - **What still reads it.** Tools that index the whole repository, such as an IDE or the code graph, still see the folder.
  - **The secret scan.** It reads the moved files at their new paths. None of the scan's path rules matches a moved path, and the
    re-runs prove it ([plan, S13](plan.md#s13--the-secret-scan-re-runs)).
- **New files:**
  - `build-logic/` with its tests; `config/detekt/detekt.yml`; one `api/<module>.api` dump per module;
  - `website/`, `docs/brand/` and `docs/dokka/styles/`;
  - `LICENSE` (Apache-2.0) and `CONTRIBUTING.md`.

  The README becomes a stub, and the changelog gains its versioning statement and this change's entries.
- **A second binary.** `docs/brand/spartan-laboratories-logo.png` joins the Gradle wrapper jar as the only binary files in the tree. The
  organisation's branding standard asks for it.
- **The secret-scan files.** Their comments, docstrings and message text change, and so does the ignore list's comment. One pattern,
  `__pycache__/`, is added. No scan behaves differently: the two scripts' syntax trees are unchanged once their docstrings and help text are
  set aside, and the hygiene procedure's checks pass again ([plan, S12 and S13](plan.md#s12--the-ci-files-follow-ups)).
- **The gates every later change meets:**
  - explicit API mode;
  - Dokka with no undocumented public declaration;
  - the ABI dumps;
  - detekt with `SuspendFunSwallowedCancellation`;
  - the Java floor of 21;
  - the logging-backend check;
  - the release-metadata check.

  The first public declaration in a module whose dump is empty fails `apiCheck` until the dump is refreshed and reviewed. Library code
  may use language features that exist only from Kotlin 2.5; in a file that uses one, detekt, whose compiler is Kotlin 2.4.10, analyses
  with reduced accuracy, shown only as a count of compiler errors in its output, and the build does not fail (§5).
- **The system.** The repository gains the system `build-and-ci-skeleton`. The registered system `repository-hygiene` changes only in its
  files' comments and message text, its ignore pattern, and its check becoming required.

### 2.3 This machine

- **The first build downloads.** The Gradle 9.7.1 distribution, a JDK 21 toolchain if none is installed, and the build's plugins and
  libraries, the Kotlin Gradle plugin 2.5.0-RC with its compiler among them, go into the Gradle user home; the consumer check of S8
  adds the Kotlin Gradle plugin 2.4.21.
- **The hygiene re-runs.** They read `gitleaks-8.30.1` and `p25/logshapes.py` from the data folder's tools copy,
  `%USERPROFILE%\BotLegacyData\run\tools\`, and write only scratch folders outside the repository. Nothing in the data folder changes.
- **The code graph** is refreshed locally after the change. It writes only the git-ignored `graphify-out/`.

### 2.4 Documents and boards

- **This folder:**
  - the plan, the research and this document;
  - the two folded-in issues' plans;
  - `final-implementation.md`, which records the build as built.
- **The plan's committed version** is kept at [`superseded/plan-2026-11-23.md`](superseded/plan-2026-11-23.md).
- **The parent architecture** is rewritten where it rests on Kotlin 2.2 (the platform, the facts, assumptions and dependency rows, the
  context-parameters rule's grounds, WebTools' metadata condition, unit 1, the risks and the Kotlin gap), with its landed version kept at
  [`../superseded/architecture-2026-11-23.md`](../superseded/architecture-2026-11-23.md), and takes three dated notes of 2026-11-18:
  - §1.1: the Java floor, the logging API and the test sets;
  - §5.4: the logging rows;
  - §9: the logging events and the test tasks.
- **The roadmap** is rewritten in Phase 1's toolchain and walking-skeleton lines and in WebTools' metadata condition, with its landed
  version kept at [`../superseded/roadmap-2026-11-23.md`](../superseded/roadmap-2026-11-23.md).
- **The parent consequences** take one dated note of 2026-11-18, on §1: the old code leaves `main` in Phase 17.
- **The Phase 0 units' documents** each take a dated note, written with the build's record, for each follow-up this change closes (§6).
  These notes are the only edits those landed documents take.
- **The boards** regenerated from these documents:
  - the issue board;
  - the tracking board of #1, on which unit 1 lands;
  - the state board of `build-and-ci-skeleton`;
  - the repository's boards.

---

## 3. Adoption

- **The 7.x code adopts nothing.** It moves to `legacy/` unbuilt. Each later phase rebuilds the part of its surface the design keeps
  ([architecture §10](../architecture.md#10-integration-with-existing-systems-and-adoption)), and none of its code carries over.
- **MagicBot (Phase 13, SpartanLaboratories/MagicBot#2)** consumes this build as a composite:
  - each module directory equals its artifact id, and the convention plugin sets `group` and `version`, so substitution matches;
  - the library's included `build-logic` sits beside MagicBot's own without a clash;
  - the workflow patterns are the ones its CI can adopt: commit-pinned actions, required jobs with fixed names, and the GitHub Pages
    permissions on the deploy job only;
  - MagicBot builds on Kotlin 2.4.0 or newer and takes `kotlin-stdlib` 2.5, through the composite as through a published artifact;
    that is MagicBot's own work.
- **The organisation's other libraries.** Several of this build's patterns serve MyGameTools and WebTools as well:
  - typed check tasks over pure, `Result`-returning scans;
  - the logging-backend check;
  - the release-metadata check of strict edges;
  - umbrella jar guards that derive their expectations from the modules' sources.

  Two of their workflow defects are already filed:
  - their `pages.yml` grants the GitHub Pages scopes at workflow level (MyGameTools#142, WebTools#101);
  - MyGameTools' release workflow creates a GitHub release that its release process also creates (MyGameTools#145).

---

## 4. Sibling units and neighbouring issues

**What the later units take from this unit.** The contract is [plan, Interfaces with sibling units](plan.md#interfaces-with-sibling-units);
this is its summary:

- **`core-foundation` (#4):**
  - `bottools-core` with JDA 6.7.0, kotlinx-coroutines 1.11.0 and jda-ktx 0.15.0, and the two stability markers;
  - Kotlin 2.5 at language and API version 2.5, its language features usable, with detekt's reduced accuracy in a file that uses one
    that exists only from Kotlin 2.5;
  - until the Dokka pin moves, no documented class that inherits, from a class in another module, a private member typed from that
    module's `implementation` dependency, such as a class-level logger (Dokka's regression 4620);
  - no Kotlin context parameters in a public signature;
  - the conventions and the seven test-set tasks;
  - how a logging module declares kotlin-logging 8.0.7 and slf4j-api 2.0.19;
  - the logging-backend check;
  - the stricter shape detekt's cancellation rule asks of `suspendCatching`.
- **`http-call-surface` (#8):** the `bottools-http` module with an empty dump, and the place of its unpublished test fixtures.
- **`webtools-adapter` (#9):**
  - the release-metadata check's edge map, waiting for the WebTools edge;
  - `settings.gradle.kts` ready for the WebTools include;
  - the `CI` workflow it adds lanes to. Each new required lane needs the ruleset edited;
  - kotlinx-coroutines 1.11.0 as the version WebTools' plain 1.10.2 requirement resolves to, and WebTools' release condition of Kotlin
    metadata a Kotlin 2.5 compiler reads.
- **MagicBot's skeleton (MagicBot#2):** the composite conditions above.
- **`release-1.0.0-and-archive` (#16):**
  - the verify-only `release.yml`;
  - the release-metadata check at a release version;
  - the version's one home, `BotToolsBuild.VERSION`;
  - the hand check that the Kotlin pin is a released Kotlin, 2.5.0 or later, before the release;
  - deleting `legacy/`.

**Neighbouring issues:**

- **#29, #33 and #57** are closed by this change.
- **#1** stays open. Its tracking board shows unit 1 landed and `core-foundation` next.
- **`SpartanLaboratories/.github#6`** stays open. The Dokka standard already asks for what it proposes, `failOnWarning` on every Dokka
  configuration, and this build sets it.
- **MyGameTools#145** concerns that repository's release workflow. This repository's `release.yml` creates nothing.
- **MagicBot#9**, MagicBot's own adoption of the Dokka and project site standard, is MagicBot's.
- **#47** is untouched.
- **#57** asks for a Java floor set apart from the toolchain; this change's floor of 21 is one, and the landing closes it.
- **#58** asks for imports grouped as the organisation's commenting rule sets out, across the repository; this change's files are
  grouped that way at the documentation review.
- **WebTools#55, across repositories.** The comment that records the library's conditions on WebTools' release
  ([#55 comment](https://github.com/SpartanLaboratories/WebTools/issues/55#issuecomment-6301722252)) asks for Kotlin metadata readable
  by a 2.2.x compiler. With the library on Kotlin 2.5 the condition is metadata a Kotlin 2.5 compiler reads (2.6.0 or older), which a
  release meeting the recorded condition also meets. The comment's argument against Ktor, a runtime floor of kotlinx-coroutines 1.11.0
  and `kotlin-stdlib` 2.3.21 above the library's own, no longer holds: the library is on both already. Telling WebTools is
  communication across repositories, not work of this change (§6).

---

## 5. Known gaps

What the build leaves open is recorded here once it is built, with the outcome of each of the plan's assumptions
([plan, Assumptions](plan.md#assumptions)).

**Known only from the hosted runs.** The landing reads each of these, and they stay open until it does:

- whether GitHub parses the three new workflow files;
- whether the four checks report under the names the ruleset requires;
- the first GitHub Pages deployment and the live site;
- whether the `github-pages` environment exists before the first deployment.

**Known only once the build runs on Kotlin 2.5.0-RC.** The plan's assumptions on the release candidate stay open until the stages
that prove them run ([plan, Assumptions](plan.md#assumptions)): the plugin on Gradle 9.7.1; `kotlin-dsl` with the release candidate on
`build-logic`'s classpath; no "plugin loaded in multiple projects" error; Dokka 2.3.0 reading the 2.5.0-RC standard library under
`failOnWarning`; the validator reading metadata 2.5.0; detekt resolving the standard library and the modules' classes; the consumer
compile on Kotlin 2.4.21.

**Accepted, and open until the pins move:**

- detekt's type-resolved analysis loses accuracy in a file that uses a language feature that exists only from Kotlin 2.5: the
  line "There were N compiler errors found during analysis. This affects accuracy of reporting." in its output, the rules running
  on, no build failure;
- Dokka 2.3.0 carries regression 4620, which later units avoid by the shape §4 names;
- nothing in the build stops a release cut while the Kotlin pin is the release candidate (§1).

**Not exercised by any stage:**

- the ruleset's refusal of a direct push to `main`;
- `release.yml`, which runs at the first version tag;
- the rendered look of the Dokka theme and of the landing page, which a person reads once after the first deployment.

---

## 6. Follow-ups

**Left by this change:**

- **Deleting `legacy/` (Phase 17, #16).** Remove the folder, remove the README's paragraph on it, and write the full README for `1.0.0`.
- **The five files with their own verdicts follow them when their phases arrive**
  ([architecture §10.6](../architecture.md#106-tests-resources-build-files-readme); [plan, The `legacy/` folder](plan.md#the-legacy-folder)):
  - `Main.kt`, `TestBot.kt` and `DotaCommand.kt`: nothing carries them, and they leave with `legacy/` in Phase 17;
  - `ReactionRoles.xml`: the reaction-roles plugin's stored defaults take over its role (Phase 8, #11);
  - `logback.xml`: the first module whose tests need a logback configuration adds one to its test resources, and MagicBot adds its own in
    Phase 13 (MagicBot#2).
- **The first snapshot.** Once the maintainer turns on "Enable SNAPSHOTs" for the namespace
  ([parent consequences §3.1](../consequences.md#31-for-the-maintainer), item 3), publish a `1.0.0-SNAPSHOT` by hand from a clean `main`.
- **The Kotlin pin to 2.5.0.** When Kotlin 2.5.0 is released (planned for December 2026, on an approximate schedule), and in any case
  before the first release: the four version strings ([plan, Sequencing and follow-ups](plan.md#sequencing-and-follow-ups)), the
  clean-clone build again, and everything the release candidate built rebuilt. Before a release it is checked by hand, as a step of
  `CONTRIBUTING.md`'s publishing section; the build has no guard for it.
- **Dokka to the first release that carries pull request 4628,** the fix of regression 4620, re-evaluated against the real modules
  with `failOnWarning` on; until then later units avoid the shape §4 names.
- **detekt to the first release built on Kotlin 2.5.0** (detekt#9786, draft #9888), or a stable 2.x. Each bump goes with the convention
  plugin's seeded-violation test passing.
- **MagicBot on Kotlin 2.4.0 or newer,** MagicBot's own work (§3).
- **WebTools#55's comment.** Its metadata condition and its Ktor argument are stated for a library on Kotlin 2.2 (§4); bringing the comment
  in line is a message to WebTools, outside this change.
- **The first release's tag (#16).** The roadmap names `v1.0.0`, while the release process tags a bare `X.Y.Z` in a repository with no
  tags. `release.yml` matches both forms; which one the first release takes is Phase 17's to settle.
- **Optional hardening, not planned:**
  - the repository's setting that actions be pinned by commit;
  - automated updates of the action pins and Gradle dependencies;
  - a required review count, once a second person works on the repository, as the organisation's pull-request rule has it.

**Closed by this change.** Each is marked closed in its own document by a dated note with a link here, written with the build's record:

- the comment, docstring and message-text follow-ups of the secret-scan files and the `__pycache__/` pattern
  ([hygiene consequences §6](../2-phase-0-history-rewrite/24-repository-hygiene/consequences.md#6-follow-ups),
  [residual-report consequences §6](../2-phase-0-history-rewrite/28-residual-report-and-cleanup/consequences.md#6-follow-ups));
- the changelog's versioning statement, which the hygiene change left for this phase
  ([hygiene consequences §3](../2-phase-0-history-rewrite/24-repository-hygiene/consequences.md#3-adoption));
- the required status check on `main`
  ([publication consequences §6](../2-phase-0-history-rewrite/25-kotlinbottools-publish/consequences.md#6-follow-ups));
- the old build's local Maven repository line, which the new build no longer has
  ([hygiene plan, Sequencing and follow-ups](../2-phase-0-history-rewrite/24-repository-hygiene/plan.md#sequencing-and-follow-ups)).
