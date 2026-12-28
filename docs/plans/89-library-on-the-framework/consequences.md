# The library on the organization's JVM build framework: consequences

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#89](https://github.com/SpartanLaboratories/KotlinBottools/issues/89),
  *"Move the build onto the organization's JVM build framework (SpartanLabsBuildFramework 1.0.0)"*. The landing also
  closes [#79](https://github.com/SpartanLaboratories/KotlinBottools/issues/79), the POM's `git://` address, and
  [#102](https://github.com/SpartanLaboratories/KotlinBottools/issues/102), the classes the Java-floor check left out.
- **What this document is:** what the change, as built, does to its surroundings and what it leaves behind:
  - the published artifacts;
  - the blast radius in this repository, on GitHub and in the documents;
  - adoption;
  - the sibling units and the neighbouring issues;
  - the known gaps, and the outcome of the plan's assumptions;
  - the follow-ups.
- **Related:**
  - [`final-implementation.md`](final-implementation.md): what was built, and where it departs from the plan;
  - [`plan.md`](plan.md): the change, file by file;
  - the roadmap, [`../94-bottools-and-magicbot/architecture.md`](../94-bottools-and-magicbot/architecture.md#101-the-units-in-order),
    unit `library-on-the-framework`, and [its consequences](../94-bottools-and-magicbot/consequences.md);
  - the framework's own [roadmap][bf-move], section 7.2, where the same unit is `move-kotlinbottools`;
  - [the build skeleton's consequences](../1-bottools-consolidation/3-phase-1-build-skeleton/consequences.md): the build
    that this change replaces.

---

## 1. Published artifacts

None is released and no version moves: the six artifacts stay at `1.0.0-SNAPSHOT`.

- **What the build writes for them** changes as [the plan's acceptance](plan.md#acceptance) lists, file by file, and
  [in some more places](final-implementation.md#the-published-files-differ-in-more-places-than-the-plans-list). None of
  it changes what the library does.
- **The public API of `bottools-core`** changes in one name. `TextParser` and `TextCodec` carry
  `com.spartanlabs.annotation.SupportedExtension` in place of the library's own annotation, which the ABI dump no
  longer lists.
- **What the artifacts ask of a consumer.** `bottools-core`, and the umbrella through it, brings one more dependency,
  `io.github.spartanlaboratories:markers-core` `1.0.0`, at compile and run time. `kotlin-stdlib` is asked for at
  `2.5.0` in place of the release candidate. The floors stay: Kotlin 2.4.0 or newer and Java 21. Nothing compiles
  against the library yet; MagicBot is to be the first.
- **What is fixed for good from the first release:** the marker's class on the two seams, and `markers-core` as an
  `api` dependency of `bottools-core`.

---

## 2. Blast radius

### 2.1 This repository

- **`build-logic`:** ten of its fourteen main files go, and its two conventions become one. 23 of its 48 test classes
  go with them, and one support class ([plan, what goes](plan.md#the-builds-own-tests-what-goes)). Of the 21 classes
  that start nested builds, 12 stay.
- **The scripts:** both settings files, the build scripts of the root and of the six modules, `gradle.properties`, the
  version catalog and `config/detekt/detekt.yml`.
- **`bottools-core`:** the two seams, one KDoc, the dump, and the test code that the newer detekt reports. The old
  annotation and its test go. No other module's code changes.
- **What behaves otherwise in a module's build:**
  - A module without a POM description fails its `check`.
  - The tests' Logback stands on the test runtime classpath alone. A module whose tests compile against it declares
    it, as `bottools-core` does.
  - Every module's pages take every style sheet of `docs/dokka/styles` and every file of `docs/brand`. A missing theme
    file fails the root's pages and no longer a module's.
  - The versions of the tools, and the framework's own detekt configuration, come with the framework's version. Moving
    to another release of it changes two lines, and what that release brings, a new finding of detekt included, shows
    in the same change.
  - The version stands in `gradle.properties`, so changing it no longer compiles `build-logic` again.
- **Documentation:** `README.md`, `CONTRIBUTING.md`, `CHANGELOG.md` and the comments that name the old build
  ([plan, Documentation impact](plan.md#documentation-impact)).

### 2.2 GitHub

- **The four required checks of `main` keep their names,** so the ruleset stays as it is and the owner has nothing to
  change there (step H3 of [the roadmap](../94-bottools-and-magicbot/consequences.md#72-the-owners-steps)). `ci.yml`,
  `pages.yml` and `secret-scan.yml` do not change.
- **`Release` starts at other moments.** It runs on a pull request that changes `release.yml` or `gradle.properties`,
  and by hand. It no longer runs on a pushed tag. It is no required check.
- **The project site.** The deployment on the merge to `main` drops the page of the old annotation from the API
  reference. The pages' "View source" links name the default branch as `HEAD`.
- **The landing closes** #89, #79 and #102.

### 2.3 Documents and boards

- **Earlier plan documents keep their text.** Where they name the old conventions, checks or pins, they describe the
  build of their time. The follow-ups that this change closes ([section 6](#6-follow-ups)) carry dated notes of
  2026-12-27 in the two consequences documents that collect them: sections 5 and 6 of
  [the build skeleton's](../1-bottools-consolidation/3-phase-1-build-skeleton/consequences.md#6-follow-ups) and
  section 6 of
  [the core foundation's](../1-bottools-consolidation/4-phase-2-core-foundation/consequences.md#6-follow-ups). The
  documents of the core foundation's units take none: their entries on the pins link to the build skeleton's
  section 6.
- **The roadmap's consequences** have this unit's line in
  [their section 5](../94-bottools-and-magicbot/consequences.md#5-what-one-unit-leaves-for-another). The change also
  answers two of the assumptions in
  [their section 9](../94-bottools-and-magicbot/consequences.md#9-the-designs-assumptions). A2 is met: the framework's
  first fix release is `1.0.1`. A3 holds: the skip works on top of the publishing plugin, once the convention has made
  the publication itself.
- **The framework's roadmap** keeps four questions open until this move
  ([its consequences][bf-cons], sections 8.2 and 10), and the change answers them:

  | Question there | Answer |
  |---|---|
  | Does Maven Central serve `markers-core`? (A1) | Yes: the POMs, the module metadata and the jar this build asks for. That GitHub's runners resolve them straight from there shows first on the pull request ([section 5](#5-known-gaps)) |
  | Does the skip work on top of the publishing plugin? (A2) | Yes, once the convention has made the publication itself ([plan](plan.md#the-skip-that-keeps-test-fixtures-unpublished)) |
  | Does the move need a change to the framework? (A7) | None beyond its release `1.0.1` |
  | Does the library keep tests that start nested builds? `published-test-harness` waits to know | Yes, 12 classes |

- **The organization's page on Dokka** ([`dokka.md`][dokka-page]) has a library's convention plugin apply Dokka to its
  published modules and set their javadoc jar. In a build on the framework the publishing plugin does both. The page's
  wording for such a build is a change of SpartanLaboratories/.github ([section 6](#6-follow-ups)).
- **The state board** under `docs/dashboards/` names the old conventions and pins. It is brought up to date with the
  landing.

---

## 3. Adoption

- **In scope, with this change:** the six modules and the root script take the framework's plugins and catalog. Both
  uses of the library's own `@SupportedExtension`, on `TextParser` and on `TextCodec`, take the organization's.
- **What stays the library's own, and until when,** is in [the plan's design](plan.md#design).
- **`build-logic` applies no plugin of the framework to itself.** It holds one convention plugin, is published nowhere
  and registers its own test sets.
- **Later adopters:** a new module applies `bottools.published-library`, by the steps in `CONTRIBUTING.md`. A new seam
  of the Supported Extension tier, or one that graduates to it, carries the organization's marker.

---

## 4. Sibling units and neighbouring issues

What later units find here is in [the plan](plan.md#interfaces-with-sibling-units), and it is built so.

**Units of the roadmap**
([in their order](../94-bottools-and-magicbot/architecture.md#102-the-one-order-with-what-each-entry-needs)):

- **The release process ([.github#36][gh36]),** landed. This repository becomes a caller of its shared workflow.
- **`snapshots`,** in SpartanLaboratories/.github, publishes what lands here. It changes what `CONTRIBUTING.md` says of
  snapshots under "Publishing".
- **The library's phases (#5 to #15)** are built on the framework from their start. None of them waits for this change.
- **`ready-for-1-0-0` ([#97](https://github.com/SpartanLaboratories/KotlinBottools/issues/97)) and the release
  ([#16](https://github.com/SpartanLaboratories/KotlinBottools/issues/16))** stop waiting for it.
- **Published test fixtures ([#17](https://github.com/SpartanLaboratories/KotlinBottools/issues/17))** replace the skip
  and its check with the framework's own setting
  ([SpartanLabsBuildFramework#69](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/69)). With
  the check goes [#76](https://github.com/SpartanLaboratories/KotlinBottools/issues/76), the wording of its failure
  message.
- **MagicBot's skeleton (MagicBot#2)** builds this repository in a composite and takes the framework itself. Whether
  two versions of the framework hold in one composite stays open (the roadmap's assumption A4).
- **`roots-adopt`,** the last unit of the framework's roadmap, takes over the root's API reference, the umbrella's
  folded jars, the theme and the shared values.

**Neighbouring issues:**

- **#79 and #102** close with this change. The framework's side of #102 is
  [SpartanLabsBuildFramework#73](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/73), fixed in
  `1.0.1`. WebTools has the same defect in a check of its own (WebTools#131), which this change does not touch.
- **[#74](https://github.com/SpartanLaboratories/KotlinBottools/issues/74),** the state board's record of each system's
  type and adoption, stays open. With this change the board can record a build on the framework, and what stays the
  library's own as its additions.
- **[#104](https://github.com/SpartanLaboratories/KotlinBottools/issues/104),** the reference's header on narrow
  screens, and **[#60](https://github.com/SpartanLaboratories/KotlinBottools/issues/60),** the commits that old
  documents name, are untouched.

---

## 5. Known gaps

- **What the framework proves is not tested here again.** Explicit API mode, the ABI dump, the seven test sets, the
  required KDoc and the five checks of published output are tested in the framework's repository. A fault of the
  framework that shows only in a build of this one's shape would show in the build itself, with no test to name it.
- **The published files are compared once.** No test repeats [the comparison](plan.md#acceptance), nor the compile of a
  consumer on Kotlin 2.4. A later release of the framework that changes a POM field or a jar is noticed only where a
  check, `PublishToMavenLocalEndToEndTest` or `StrictPinConsumerEndToEndTest` reads it.
- **Nothing of this library has been uploaded, and nothing tagged.** The rehearsal checks unsigned files. Maven
  Central's own validation meets them first at the release (#16), where `release.yml` also makes its first tag and
  GitHub release.
- **The API reference no longer explains the marker.** The page of `@SupportedExtension` goes with the old annotation,
  and on the pages of the two seams its name is plain text with no link. The README says what it marks.
- **Nothing tells this repository of a new release of the framework.** The two lines that name its version are moved by
  hand. Automated updates are an optional hardening that no unit holds
  ([the build skeleton's section 6](../1-bottools-consolidation/3-phase-1-build-skeleton/consequences.md#6-follow-ups)).
- **A change of `release.yml` cuts off older commits.** No workflow can then tag a commit from before it
  ([plan, Risks](plan.md#risks-and-edge-cases)).
- **`ci.yml` keeps its list of the six artifacts by hand.** No test compares it with the modules.
- **detekt's reduced accuracy stands,** on language features that exist only from Kotlin 2.5 and on calls that the
  serialization plugin generates
  ([the build skeleton's section 5](../1-bottools-consolidation/3-phase-1-build-skeleton/consequences.md#5-known-gaps)).

**The plan's assumptions** ([plan](plan.md#assumptions)). Each is about GitHub's own runners, settings or network, so
the pull request is the first to show whether it holds:

| Assumption | What holds |
|---|---|
| The shared rehearsal passes for the six modules | The pull request's `Release` run is the first to show it. The files the build publishes have each POM field and each jar that the rehearsal looks for. It warns once for each artifact, since a SNAPSHOT version is never released. A fault of the shared workflow is filed in SpartanLaboratories/.github |
| The repository's Actions settings let a workflow call the organization's shared one | The same run is the first to show it: if the settings bar the call, it does not start. The owner then changes the setting, without which this repository can rehearse and tag no release |
| GitHub's runners reach Maven Central's copy of the framework and of its plugins' dependencies | The pull request's required checks are the first to show it. Three of the four build with no mirror, and the change cannot land while one of them fails |

---

## 6. Follow-ups

**Of earlier units.** [The plan](plan.md#sequencing-and-follow-ups) lists each one that waited for a move of Kotlin,
detekt, JUnit, Logback or Dokka, with its document and what this change does with it:

- **Closed,** with a dated note at each ([section 2.3](#23-documents-and-boards)): the Kotlin pin to `2.5.0` with the
  hand check before a release, the missing guard against a release on the release candidate, Dokka's pull request 4628
  with its rule in `CONTRIBUTING.md`, and the form of the release's tag.
- **Run on the new versions, and passing:** the tests that the units of the core foundation name for such a move. The
  API dumps, made again, differ by the old marker alone. Both come round again whenever the framework's version moves.
- **Still open:** detekt on a release built on Kotlin 2.5.0, or a stable 2.x. A later release of the framework brings
  it.

**Left by this change:**

- **In this repository,** none that needs an issue of its own. What stays the library's own ends with the units that
  [the plan](plan.md#design) names.
- **In SpartanLaboratories/.github,** the wording of [the page on Dokka][dokka-page] for a build on the framework
  ([section 2.3](#23-documents-and-boards)).

[bf-move]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/docs/plans/65-roadmap-after-1-0-0/architecture.md#72-kotlinbottools-first-and-now
[bf-cons]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/docs/plans/65-roadmap-after-1-0-0/consequences.md
[gh36]: https://github.com/SpartanLaboratories/.github/issues/36
[dokka-page]: https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/dokka.md
