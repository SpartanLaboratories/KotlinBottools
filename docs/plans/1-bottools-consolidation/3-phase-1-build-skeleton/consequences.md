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
  - the known gaps, with the outcome of the plan's assumptions;
  - the follow-ups.

  It is written with the plan and brought up to date with the build, before the landing that carries it.
- **Related:**
  - [`plan.md`](plan.md): the stages, the files and the checks;
  - [`final-implementation.md`](final-implementation.md): the build as built, its acceptance, its measurements and its
    deviations from the plan;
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
  compile and runtime classpaths ([plan, The toolchain and Java floor](plan.md#the-toolchain-and-java-floor)). A consumer on
  Kotlin 2.4.21 compiles against the published modules
  ([as built, §3.3](final-implementation.md#33-the-real-build-s8)). What the release candidate builds is rebuilt on 2.5.0 and
  never reused.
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
- **The settings the landing applies.** They are part of the landing, not follow-ups of the build
  ([plan, The repository settings](plan.md#the-repository-settings)): the GitHub Pages source is set to GitHub Actions before
  the merge (P1), because the merge's push to `main` is `pages.yml`'s first run; the merge settings, the ruleset and the two
  issue texts follow the merge (P2 to P5), each read back ([plan, S15](plan.md#s15--the-landing) and
  [S16](plan.md#s16--settings-after-the-landing)).
- **Four required checks on `main`.** The ruleset requires `Secret scan (gitleaks)`, `Build (gradlew build)`, `API docs (Dokka)` and
  `build-logic (TestKit)`, each from GitHub Actions. It also requires:
  - a pull request, with the branch up to date with `main`;
  - no force-push and no deletion of `main`.

  It has no bypass actor. From then on:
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
  - [#60](https://github.com/SpartanLaboratories/KotlinBottools/issues/60) is filed for the planning documents that still name
    commits from before the history rewrite (§6).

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
    re-runs prove it ([plan, S13](plan.md#s13--the-secret-scan-re-runs);
    [as built, §3.4](final-implementation.md#34-the-secret-scan-files-s12-and-s13)).
- **New files:**
  - `build-logic/` with its tests; `config/detekt/detekt.yml`; one `api/<module>.api` dump per module;
  - `website/`, `docs/brand/` and `docs/dokka/styles/`;
  - `LICENSE` (Apache-2.0) and `CONTRIBUTING.md`.

  The README becomes a stub, and the changelog gains its versioning statement and this change's entries.
- **A second binary.** `docs/brand/spartan-laboratories-logo.png` joins the Gradle wrapper jar as the only binary files in the tree. The
  organisation's branding standard asks for it.
- **The secret-scan files.** Their comments, docstrings and message text change, and so does the ignore list's comment. One pattern,
  `__pycache__/`, is added. No scan behaves differently: the two scripts' syntax trees are unchanged once their docstrings and help text are
  set aside, and the hygiene procedure's checks pass again ([as built, §3.4](final-implementation.md#34-the-secret-scan-files-s12-and-s13)).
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
- **The hygiene re-runs.** They read the gitleaks binary and the log filter from the data folder's tools copy
  ([plan, S13](plan.md#s13--the-secret-scan-re-runs)) and write only scratch folders outside the repository. Nothing in the data
  folder changes.
- **A signing key on the machine** signs every publication of the build, a snapshot one included
  ([as built, §4.18](final-implementation.md#418-a-snapshot-publication-is-signed-when-a-signing-key-is-configured)); a machine
  with none publishes a snapshot unsigned.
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
- **The architecture, the roadmap and their superseded copies** name no commit from before the history rewrite
  ([as built, §4.23](final-implementation.md#423-the-parent-documents-and-their-superseded-copies-name-no-commit-from-before-the-history-rewrite)).
- **The parent consequences** take one dated note of 2026-11-18, on §1: the old code leaves `main` in Phase 17; and, in §3.2, the
  line that links this document's §4.
- **The Phase 0 units' documents** each take a dated note of 2026-12-05 for each follow-up this change closes (§6). These notes are
  the only edits those landed documents take.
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
  - MagicBot compiles with Kotlin 2.4.0 or newer, the library's consumer floor, and takes `kotlin-stdlib` 2.5, through the
    composite as through a published artifact; that is MagicBot's own work, in its own repository.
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
this is its summary, with what the build adds to it:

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
- **`stats-provider-framework` (#10):** `bottools-stats` with the serialization compiler plugin and kotlinx-serialization-json
  1.13.0. detekt analyses without that compiler plugin, so a direct call to a member it generates, such as `serializer()`, is a
  compiler error in detekt's output; `CONTRIBUTING.md`'s Kotlin rules give the type-driven calls to use instead (§5).
  `bottools-stats` is the one module that applies the plugin today, so #10 is the first unit to meet it.
- **MagicBot's skeleton (MagicBot#2):** the composite conditions above.
- **`release-1.0.0-and-archive` (#16):**
  - the verify-only `release.yml`;
  - the release-metadata check at a release version;
  - the version's one home, `BotToolsBuild.VERSION`;
  - the hand check that the Kotlin pin is a released Kotlin, 2.5.0 or later, before the release;
  - deleting `legacy/`.

**Neighbouring issues:**

- **#29, #33 and #57** are closed by this change. #57 asks for a Java floor set apart from the toolchain; this change's floor of 21
  is one.
- **#1** stays open. Its tracking board shows unit 1 landed and `core-foundation` next.
- **`SpartanLaboratories/.github#6`** stays open. The Dokka standard already asks for what it proposes, `failOnWarning` on every Dokka
  configuration, and this build sets it.
- **MyGameTools#145** concerns that repository's release workflow. This repository's `release.yml` creates nothing.
- **MagicBot#9**, MagicBot's own adoption of the Dokka and project site standard, is MagicBot's.
- **#47** is untouched.
- **#58** asks for imports grouped as the organisation's commenting rule sets out, across the repository. This change's own Kotlin
  files group their imports that way; #58 covers the rest (§6).
- **#60** is filed by this change for the planning documents that still name commits from before the history rewrite (§6).
- **WebTools#55, across repositories.** The comment that records the library's conditions on WebTools' release
  ([#55 comment](https://github.com/SpartanLaboratories/WebTools/issues/55#issuecomment-6301722252)) asks for Kotlin metadata readable
  by a 2.2.x compiler. With the library on Kotlin 2.5 the condition is metadata a Kotlin 2.5 compiler reads (2.6.0 or older), which a
  release meeting the recorded condition also meets, and the parent architecture and roadmap state it so. The comment's argument
  against Ktor, a runtime floor of kotlinx-coroutines 1.11.0 and `kotlin-stdlib` 2.3.21 above the library's own, no longer holds: the
  library is on both already (§6).

---

## 5. Known gaps

**Read at the landing, not by the build.** The landing reads each of these and stops on a failure, so none is a follow-up of
this change ([plan, S15](plan.md#s15--the-landing) and [S16](plan.md#s16--settings-after-the-landing)):

- whether GitHub parses the three new workflow files, and the hosted runs of the four checks on the pull request and on `main`;
- whether the four checks report under the names the ruleset requires, before the ruleset is created;
- the first GitHub Pages deployment and the live site;
- whether the `github-pages` environment exists before the first deployment.

**Outcome of the plan's assumptions** ([plan, Assumptions](plan.md#assumptions)). None failed in the build:

| Assumption | Outcome |
|---|---|
| Every dependency on `bottools-core`'s runtime classpath has class files of Java 21 or lower | Held: `verifyJavaFloor` passes in every module ([as built, §3.2](final-implementation.md#32-the-checks-of-the-modules)) |
| The Kotlin Gradle plugin 2.5.0-RC, Dokka 2.3.0, the validator, vanniktech and detekt run on Gradle 9.7.1 with the configuration cache on | Held: the build passes and its second configuration-cache run reuses the entry with no problem ([as built, §3.3](final-implementation.md#33-the-real-build-s8)); `ConfigurationCacheReuseNonFunctionalTest` |
| `kotlin-dsl` with the 2.5.0-RC plugin on `build-logic`'s classpath prints no "Unsupported Kotlin plugin version" warning | Held: no such line, and `build-logic` compiles |
| The root's `apply false` request shares one Kotlin plugin with the subprojects | Held: no "Kotlin plugin loaded in multiple projects" error |
| Dokka 2.3.0 reads `kotlin-stdlib` 2.5.0-RC under `failOnWarning` with no warning | Held: every Dokka publication finishes with no warning |
| The validator 0.18.2 reads classes whose Kotlin metadata is 2.5.0 | Held: `apiCheck` reads the markers; `ApiValidationIntegrationTest`. The fallback, the plugin's own ABI validation, is not used |
| The `kotlin-stdlib` 2.5.0-RC classes carry no pre-release flag, and Kotlin 2.4 reads them | Held: the consumer on Kotlin 2.4.21 compiles |
| The Kotlin 2.4.0 floor holds as the compiler's rule says | Held for Kotlin 2.4.21, the newest of the 2.4 line; no build compiles against the library on 2.4.0 itself (below) |
| The serialization compiler plugin at 2.5.0-RC pairs with the 1.13.0 runtime, and jda-ktx 0.15.0 links against JDA 6.7.0 | Held: the integration tests `SerializationLinkageTest` and `JdaKtxLinkageTest` pass |
| Dokka's aggregate lays modules out as `build/dokka/html/<module>/index.html` | Held: `verifyDocsAggregate` and the umbrella's javadoc guard pass on the tree Dokka writes |
| `BotToolsBuild` is visible to a module build script that applies one of the plugins | Held: the umbrella's script reads `BotToolsBuild.FEATURE_MODULES` and `GROUP` |
| `./gradlew -p build-logic <task>` runs the included build's own test tasks with the root wrapper | Held: every `build-logic` test task runs that way, as the `build-logic (TestKit)` job does |
| The `github-pages` environment is absent, unrestricted or extensible before the first deployment | The landing's: P1's read-back settles it before the merge |
| The rulesets API takes the four check names, each satisfied by its job's run on a pull request's latest commit | The landing's: P3 follows the four checks' success on `main`'s head |
| Nothing else writes to `main` between the merge and the ruleset | The landing's: S16 reads `main`'s head first and stops on a mismatch |

**Accepted, and open until the pins move** (§6):

- detekt's type-resolved analysis loses accuracy in a file that uses a language feature that exists only from Kotlin 2.5: the
  line "There were N compiler errors found during analysis. This affects accuracy of reporting." in its output, the rules running
  on, no build failure;
- Dokka 2.3.0 carries regression 4620, which later units avoid by the shape §4 names;
- nothing in the build stops a release cut while the Kotlin pin is the release candidate (§1).

> **Dated note, 2026-12-27.** `library-on-the-framework` (#89) closes the last two. The build runs on Dokka 2.3.1,
> which carries the fix of regression 4620, and on the released Kotlin 2.5.0, so there is no release candidate left to
> guard against. The first stands: detekt 2.0.0-alpha.7 is still built on Kotlin 2.4.10
> ([the consequences of #89, section 6](../../89-library-on-the-framework/consequences.md#6-follow-ups)).

**Accepted, as built:**

- **detekt runs without the kotlinx-serialization compiler plugin.** A direct call to a member the plugin generates, such as
  `serializer()`, is a compiler error in detekt's analysis, counted in the same line, and the rules analyse that file with
  reduced accuracy. The cause is the compiler plugin, not the Kotlin version, so detekt's move to a release built on Kotlin
  2.5.0 does not by itself end it. `CONTRIBUTING.md`'s Kotlin rules carry it: the type-driven `Json.encodeToString(value)` and
  `Json.decodeFromString<T>(text)` are used instead
  ([as built, §4.22](final-implementation.md#422-contributingmds-kotlin-rules-name-the-serialization-compiler-plugins-generated-members)).
  `stats-provider-framework` (#10) is the first unit to meet it.
- **The logging check keys the resolved artifacts by file name.** `verifyNoLoggingBackend` maps each artifact's file name to its
  coordinates, so if two artifacts on one runtime classpath shared a file name from different groups, one would be checked
  against the other's coordinates; the content scan still reads both files. No artifact name occurs under two groups among the
  modules' dependencies today.
- **The two project sites share one theme preference.** The site's script keeps WebTools' theme storage key, `webtools-theme`, and
  both sites are served from the origin `spartanlaboratories.github.io`, so a theme chosen on one applies on the other.

  > **Dated note, 2026-12-26.** No issue holds this. It can change in a later release without a break
  > ([the roadmap of #94, section 4](../../94-bottools-and-magicbot/architecture.md#4-non-goals-and-follow-ups)).

**Not exercised by any stage:**

- the ruleset's refusal of a direct push to `main`;
- `release.yml`, which runs at the first version tag;
- the rendered look of the Dokka theme and of the landing page, which a person reads once after the first deployment;
- the consumer floor on Kotlin 2.4.0 itself: the consumer build runs Kotlin 2.4.21, the newest of that line, once, and no test
  runs on every build.

> **Dated note, 2026-12-27.** Since the fix of #83 with #85
> ([as built](29-dokka-and-project-site/83-site-headers/final-implementation.md)), a test holds the stylesheets'
> declarations for the two headers' logo outline and for the reference header's transparent second row. It renders nothing,
> so how the theme and the landing page look is still checked by a person.

**Left by the fix of the dark headers** ([#83](https://github.com/SpartanLaboratories/KotlinBottools/issues/83) with
[#85](https://github.com/SpartanLaboratories/KotlinBottools/issues/85),
[as built](29-dokka-and-project-site/83-site-headers/final-implementation.md)):

- **The narrow header's layout** ([#104](https://github.com/SpartanLaboratories/KotlinBottools/issues/104)). Below 900 px
  the page's edge cuts off the top 1.4 px of the logo, and the version starts flush at the screen's left edge. Both were so
  before the fix.
- **"LABORATORIES" keeps less contrast than before:** the cream outline that makes "SPARTAN" readable stands around the
  smaller lettering too ([measured](29-dokka-and-project-site/83-site-headers/final-implementation.md#acceptance-and-measurements)).
- **The headers' test holds declarations, not rendering.** `HeaderStylesheetNonFunctionalTest` passes while the rules
  declare them, whatever a browser paints.

---

## 6. Follow-ups

**Left by this change**, with the plan's follow-ups ([plan, Sequencing and follow-ups](plan.md#sequencing-and-follow-ups)), each
still open:

- **Before the first release:**
  - **The Kotlin pin to 2.5.0.** When Kotlin 2.5.0 is released (planned for December 2026, on an approximate schedule), and in
    any case before the first release: the four version strings, the clean-clone build again, and everything the release
    candidate built rebuilt, with the "-RC" leaving the README's, the changelog's and the parent documents' wording. Before a
    release it is checked by hand, as a step of `CONTRIBUTING.md`'s publishing section; the build has no guard for it.

    > **Dated note, 2026-12-26.** #89 brings Kotlin 2.5.0 with the build framework, and the hand check goes with it
    > ([the roadmap of #94, section 4](../../94-bottools-and-magicbot/architecture.md#4-non-goals-and-follow-ups)).

    > **Dated note, 2026-12-27.** Closed by `library-on-the-framework` (#89): the build framework's catalog brings
    > Kotlin 2.5.0, the "-RC" has left the README and the changelog, and the hand check has left `CONTRIBUTING.md`.
    > Nothing was published from the release candidate. The parent documents keep their wording, which names 2.5.0 as
    > the version after it
    > ([the consequences of #89, section 6](../../89-library-on-the-framework/consequences.md#6-follow-ups)).
- **Until the pins move:**
  - **Dokka to the first release that carries pull request 4628,** the fix of regression 4620, re-evaluated against the real
    modules with `failOnWarning` on; until then later units avoid the shape §4 names.

    > **Dated note, 2026-12-26.** #89 reads whether the build framework's Dokka carries that pull request. The rule in
    > `CONTRIBUTING.md` stays until it does
    > ([the roadmap of #94, section 4](../../94-bottools-and-magicbot/architecture.md#4-non-goals-and-follow-ups)).

    > **Dated note, 2026-12-27.** Closed by `library-on-the-framework` (#89): the build framework's Dokka is 2.3.1,
    > which carries that pull request. The pages of every module build with `failOnWarning` on, and the rule has left
    > `CONTRIBUTING.md`
    > ([the consequences of #89, section 6](../../89-library-on-the-framework/consequences.md#6-follow-ups)).
  - **detekt to the first release built on Kotlin 2.5.0** (detekt#9786, draft #9888), or a stable 2.x. Each bump goes with the
    convention plugin's seeded-violation integration test passing. The move ends the reduced accuracy on Kotlin 2.5's language
    features; by itself it does not end the serialization compiler plugin's case (§5).

    > **Dated note, 2026-12-26.** #89 brings detekt 2.0.0-alpha.7 with the build framework, and the tests of its
    > configuration run again
    > ([the roadmap of #94, section 4](../../94-bottools-and-magicbot/architecture.md#4-non-goals-and-follow-ups)).
- **The first snapshot.** Once the maintainer turns on "Enable SNAPSHOTs" for the namespace
  ([parent consequences §3.1](../consequences.md#31-for-the-maintainer), item 3), publish a `1.0.0-SNAPSHOT` by hand from a clean `main`.

  > **Dated note, 2026-12-26.** Replaced by `snapshots`: the release process publishes what has landed as a snapshot,
  > none by hand. The switch is a step of the owner before it
  > ([the roadmap of #94, section 10.6](../../94-bottools-and-magicbot/architecture.md#106-what-is-new)).
- **MagicBot on Kotlin 2.4.0 or newer,** the library's consumer floor: MagicBot's own work, in its own repository (§3).

  > **Dated note, 2026-12-26.** MagicBot#2 carries it: the build framework's catalog brings Kotlin 2.5.0
  > ([the roadmap of #94, section 4](../../94-bottools-and-magicbot/architecture.md#4-non-goals-and-follow-ups)).
- **Deleting `legacy/` (Phase 17, #16).** Remove the folder, remove the README's paragraph on it, and write the full README for `1.0.0`.

  > **Dated note, 2026-12-26.** `ready-for-1-0-0` carries it. #16 is the release alone
  > ([the roadmap of #94, section 10.6](../../94-bottools-and-magicbot/architecture.md#106-what-is-new)).
- **The five files with their own verdicts follow them when their phases arrive**
  ([architecture §10.6](../architecture.md#106-tests-resources-build-files-readme); [plan, The `legacy/` folder](plan.md#the-legacy-folder)):
  - `Main.kt`, `TestBot.kt` and `DotaCommand.kt`: nothing carries them, and they leave with `legacy/` in Phase 17;
  - `ReactionRoles.xml`: the reaction-roles plugin's stored defaults take over its role (Phase 8, #11);
  - `logback.xml`: the first module whose tests need a logback configuration adds one to its test resources, and MagicBot adds its own in
    Phase 13 (MagicBot#2).

  > **Dated note, 2026-12-26.** All five files leave with `legacy/`, in `ready-for-1-0-0`. #11 and MagicBot#2 take over
  > the two roles above
  > ([the roadmap of #94, section 4](../../94-bottools-and-magicbot/architecture.md#4-non-goals-and-follow-ups)).
- **MockK, `kotlinx-coroutines-test`, kotlin-logging and slf4j-api** are declared by #4, each with the first code that needs it;
  **the WebTools composite and its checks** are #9's.

  > **Dated note, 2026-12-06.** `kotlinx-coroutines-test`, kotlin-logging and slf4j-api are declared by #4's units, each with the
  > first code that needs it. No unit of #4 mocks a collaborator, so MockK passes to the first later unit whose tests do, in the
  > parent's order the command model (#5)
  > ([Phase 2's consequences, §6](../4-phase-2-core-foundation/consequences.md#6-follow-ups)).

  > **Dated note, 2026-12-26.** #9 takes the released WebTools under strict pins and builds no composite with it. The
  > checks of the pins and of the classpath stay its own
  > ([the roadmap of #94, section 10.4](../../94-bottools-and-magicbot/architecture.md#104-what-changes-in-the-issues-that-exist)).
- **The first release's tag (#16).** The roadmap names `v1.0.0`, while the release process tags a bare `X.Y.Z` in a repository with no
  tags. `release.yml` matches both forms; which one the first release takes is Phase 17's to settle.

  > **Dated note, 2026-12-26.** The first release is tagged `1.0.0`
  > ([the roadmap of #94, section 10.5](../../94-bottools-and-magicbot/architecture.md#105-the-releases-and-what-waits-for-each)).

  > **Dated note, 2026-12-27.** Closed by `library-on-the-framework` (#89): `release.yml` no longer runs on a tag of
  > either form. Started by hand after the publish, it makes the tag, and `CONTRIBUTING.md` says that the tag is the
  > version alone
  > ([the plan of #89, The release workflow](../../89-library-on-the-framework/plan.md#the-release-workflow)).
- **[#60](https://github.com/SpartanLaboratories/KotlinBottools/issues/60), filed.** Ten planning documents committed earlier,
  the parent's research files and its superseded draft, still name commits by ids from before the history rewrite. This change
  replaced such ids in the parent architecture, the roadmap and their superseded copies with the wording "a commit from before
  the history rewrite"; #60 brings the rest to the same wording.

  > **Dated note, 2026-12-26.** #60 stands outside the order and can be done at any time
  > ([the roadmap of #94, section 4](../../94-bottools-and-magicbot/architecture.md#4-non-goals-and-follow-ups)).
- **[#58](https://github.com/SpartanLaboratories/KotlinBottools/issues/58):** the imports of the repository's other Kotlin files.

  > **Dated note, 2026-12-26.** #58 ends with `legacy/`, in `ready-for-1-0-0`
  > ([the roadmap of #94, section 4](../../94-bottools-and-magicbot/architecture.md#4-non-goals-and-follow-ups)).
- **WebTools#55's comment.** Its metadata condition, Kotlin metadata readable by 2.2.x, is stricter than the library now needs, and
  its Ktor argument no longer holds (§4); the parent architecture and roadmap already state the condition the library needs.
  Whether the comment is brought in line is WebTools' to decide, outside this repository.
- **Optional hardening, not planned:**
  - the repository's setting that actions be pinned by commit;
  - automated updates of the action pins and Gradle dependencies;
  - a required review count, once a second person works on the repository, as the organisation's pull-request rule has it;
  - a test of the ruleset's refusal of a direct push, if the maintainer wants one: it needs a push attempt.

**Closed by this change.** Each is marked closed in its own document by a dated note of 2026-12-05 with a link here:

- the comment, docstring and message-text follow-ups of the secret-scan files and the `__pycache__/` pattern
  ([hygiene consequences §6](../2-phase-0-history-rewrite/24-repository-hygiene/consequences.md#6-follow-ups),
  [residual-report consequences §6](../2-phase-0-history-rewrite/28-residual-report-and-cleanup/consequences.md#6-follow-ups));
- the changelog's versioning statement, which the hygiene change left for this phase
  ([hygiene consequences §3](../2-phase-0-history-rewrite/24-repository-hygiene/consequences.md#3-adoption));
- the required status check on `main`, which the landing's settings set with the ruleset after the merge (§2.1)
  ([publication consequences §6](../2-phase-0-history-rewrite/25-kotlinbottools-publish/consequences.md#6-follow-ups)).

Also closed, with no note because no consequences document records it: the old build's dependency on a local Maven repository,
which the hygiene plan left for this phase
([hygiene plan, Sequencing and follow-ups](../2-phase-0-history-rewrite/24-repository-hygiene/plan.md#sequencing-and-follow-ups)).
The new build resolves everything from Maven Central and the Gradle Plugin Portal (§2.2).

**Left by the fix of the dark headers** ([#83](https://github.com/SpartanLaboratories/KotlinBottools/issues/83) with
[#85](https://github.com/SpartanLaboratories/KotlinBottools/issues/85)):

- **[#104](https://github.com/SpartanLaboratories/KotlinBottools/issues/104), filed:** the narrow header's two layout
  faults (§5).
- **The shared theme.** The one of
  [SpartanLabsBuildFramework#22](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/22), still open and
  not naming the file it starts from, is to replace this repository's copy. Before it does, it has to carry the cream outline
  and both transparent rules. `HeaderStylesheetNonFunctionalTest` reads the copy, so the replacing change moves or removes
  it. The framework's own reference theme already clears both blocks
  ([SpartanLabsBuildFramework#61](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/61), closed).
