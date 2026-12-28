# Consequences: one roadmap for bottools and MagicBot

- **Covers:** [SpartanLaboratories/KotlinBottools#94][kb94], "Roadmap: bottools and MagicBot".
- **Architecture:** [`architecture.md`](architecture.md). A section number that names no other document is one of its
  sections, except "below" and "above", which stay in this one.
- **What this is:** what the roadmap changes around it by being written, and what it leaves to be done. What an entry
  publishes or changes belongs to that entry's own documents.
- **Status:** written with the design. What each entry leaves is in [section 5](#5-what-one-unit-leaves-for-another).
- **Baseline:** the repositories and the links of [section 2][a-2].
- **Names:** an issue without a repository's name is KotlinBottools'. An *entry* is a line of the order in
  [section 10.2][a-order]. The new issues go by their short names in [section 10.6][a-new]. *H1* to *H13* are the
  owner's steps of [section 10.7][a-mark].

## 1. Published artifacts

None. The roadmap is documents alone: no module, no published file and no version changes. The releases its order
leads to, and what waits for each, are in [section 10.5][a-rel]: `bottools` `1.0.0`, `1.1.0` and `1.2.0` on Maven
Central, its snapshots before and between them, and MagicBot `1.0.0` to `1.4.0`, each a tag with a GitHub release.

## 2. Blast radius

### 2.1 In this repository

- **This folder:** the design, its findings under `research/`, this document and the issue's board.
- **Six documents of [#1][kb1]** get dated notes and keep their own text: its `roadmap.md`, `architecture.md` and
  `consequences.md`, and the `consequences.md` of its three landed phases. Where each note stands and what it says is in
  [section 7.2][a-first].
- **Nothing else changes:** no source, test, build script, workflow or page of the project site. The README and the
  changelog stay as they are, since documents alone change nothing they describe. The state boards gain no system: each
  new one is designed in an entry of its own.

### 2.2 On GitHub

| What | How many | Where it is listed |
|---|---|---|
| New issues | Twelve: one in SpartanLaboratories/.github, six here and five in MagicBot. Eleven stand in the order; `real-import` stands outside it | [Section 10.6][a-new] |
| Issues with a new text | Twenty-three: #1, #7, #9 to #18, #83, #89 and MagicBot#1 to MagicBot#9. Two of them, #9 and #16, get a new title too | [Section 10.4][a-change] |
| *Blocked by* links between the entries | 60 are new and 51 stay. Two go: MagicBot#7 no longer waits for MagicBot#6, nor MagicBot#8 for MagicBot#7. Beside them #94 is blocked by its nine units, and `real-import` by `magicbot-1-0-0` | [Section 10.2][a-order] |
| Issues closed or moved | #47 is closed, and #19 is no longer a sub-issue of #1 | [Section 4][a-4] |
| Labels, milestones and the Project | One `type:` label on each issue, the milestone `1.0.0` here and in MagicBot, and a private Project over the four repositories | [Section 10.7][a-mark] |

### 2.3 In other repositories

| Where | What changes there | With |
|---|---|---|
| The organization's written rules on publishing | What a library with snapshots needs (7.3 below) | H1, before `snapshots` |
| SpartanLaboratories/.github | The shared rehearsal, a scheduled workflow with its list of libraries, and an upload script | .github#36, then `snapshots` |
| SpartanLabsBuildFramework | Its roadmap document, where [section 7.1][a-bf] answers its assumption A9 and its section 7.2 | Its own work, told by a comment on [SpartanLabsBuildFramework#65][bf65] |
| MagicBot | Everything: it holds no code yet. Two links of its README lead into a deleted branch | MagicBot#1's design; the links with MagicBot#2 |
| GKB2, GKB, BotTools and the private repositories | Their open issues closed, a README pointer, then archived | `predecessors-archived` |

## 3. Adoption

Nothing is adopted by this document. Each repository takes what it needs in an entry of the order; what it keeps is in
[section 7.1][a-bf] and [section 7.3][a-mb].

| Repository | Until then | Takes | With |
|---|---|---|---|
| KotlinBottools | Its own build conventions and `@SupportedExtension` marker, a release workflow that checks a pushed tag, and a publish by hand | The build framework's plugins, `markers-core` and the shared release workflow | #89 |
| | No snapshot | One published automatically for what lands on the default branch | `snapshots` |
| | Its own skip of the test-fixtures variants, with the check of it | The framework's setting for test fixtures | #17 |
| MagicBot | No code, and a scan configuration with a global allowlist | The framework's application plugin, the composite with the library, and the library's scan configuration and workflow | MagicBot#2 |
| | The library's default branch, through the composite | The released library, from Maven Central | `magicbot-1-0-0` |
| | A fake of its own for the library's `ApiClient` | The library's published test fixtures | `fixtures-adopted` |
| SpartanLaboratories/.github | A release process that does not recognise the publishing plugin's modules and refuses a `-SNAPSHOT` version | Both | .github#36; `snapshots` |

## 4. Downstream consumers

- **Nothing breaks for anyone.** The library has released nothing, and MagicBot is its first consumer. What changes in
  the library's public surface before `1.0.0`, the marker's package and the tiers among it, reaches no released version.
- **From `1.0.0` on** a consumer needs Kotlin 2.4.0 or later and Java 21. Later changes follow the tiers of
  [section 8][a-tiers].

## 5. What one unit leaves for another

No unit is designed here, so nothing is left yet. What crosses between the units is in [section 6][a-6]. One hand-over
shapes the order itself: MagicBot's design states what it still needs of the library as one list, and
`library-additions` answers it before MagicBot#2 and before #10 to #15 are taken up
([section 7.5][a-after]). What a unit leaves for the units after it is recorded in its own documents, and as each
one lands, a line here links to it.

- `list-codec` ([#91](https://github.com/SpartanLaboratories/KotlinBottools/issues/91)), fixed on the branch
  `fix/issue-91-list-codec`: [its as-built record](../1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/91-list-codec/final-implementation.md).
  It leaves nothing for a later unit.
- `site-headers` ([#83](https://github.com/SpartanLaboratories/KotlinBottools/issues/83) with
  [#85](https://github.com/SpartanLaboratories/KotlinBottools/issues/85)), fixed on the branch
  `fix/issue-83-site-headers`:
  [its as-built record](../1-bottools-consolidation/3-phase-1-build-skeleton/29-dokka-and-project-site/83-site-headers/final-implementation.md).
  `magicbot-site` takes its theme from these stylesheets; the reference's still has the narrow header's two layout faults
  ([#104](https://github.com/SpartanLaboratories/KotlinBottools/issues/104)).
- `library-on-the-framework` ([#89](https://github.com/SpartanLaboratories/KotlinBottools/issues/89) with
  [#79](https://github.com/SpartanLaboratories/KotlinBottools/issues/79) and
  [#102](https://github.com/SpartanLaboratories/KotlinBottools/issues/102)), built on the branch
  `feat/issue-89-library-on-the-framework`:
  [its as-built record](../89-library-on-the-framework/final-implementation.md). What later units find is in
  [section 4 of its consequences](../89-library-on-the-framework/consequences.md#4-sibling-units-and-neighbouring-issues).
  What it answers here, the assumptions A2 and A3 and the step H3, is in
  [section 2 there](../89-library-on-the-framework/consequences.md#2-blast-radius).

## 6. Neighbouring issues

| Issue | What it has to do with this roadmap |
|---|---|
| [SpartanLabsBuildFramework#65][bf65] | The build framework's roadmap. It shares .github#36, SpartanLabsBuildFramework#67 and #89 with this one. A shared unit is worked once, and its closing counts in both |
| [SpartanGraphics#22][sg22] | The roadmap of the game client's split. It shares .github#36 |
| [SpartanLabsBuildFramework#57][bf57], [#63][bf63], [#73][bf73] and half of [#37][bf37], all in that repository | The framework's first fix release, which #89 comes after |
| [SpartanLabsBuildFramework#69][bf69] | The framework's setting for test fixtures, which #17 comes after |
| [WebTools#58][wt58] | What is left of it, WebTools' repository practices, stays WebTools' own. The library waits for nothing there |
| [#60][kb60], [#74][kb74] | Outside the order, at any time |
| [#19][kb19] | The desktop manager. It stays open by itself |

## 7. Follow-ups

### 7.1 On GitHub, once this document is on the default branch

1. **The nine units:** #94 is blocked by each, `snapshots` is opened, and the Project is made.
2. **The library:** its phases and its six new issues, as sub-issues of #1.
3. **MagicBot:** its phases and its four new issues, as sub-issues of MagicBot#1.

They follow in this order, since each list names issues the one before it opens. Two links then join the lists: #16 is
blocked by `live-check`, and `predecessors-archived` by `magicbot-1-0-0`.

**Beside the lists:**

- **#19** is taken out from under #1 before the first entry is worked. Left there, it is an open part of #1 with no
  place in the order.
- **`real-import`** is opened in MagicBot, a part of no other issue and blocked by `magicbot-1-0-0`.
- **#47** is closed, with a comment that gives the reason of [section 4][a-4].
- **[SpartanLabsBuildFramework#65][bf65]** gets the comment [section 10.4][a-change] describes.
- **Labels and milestones** as [section 10.7][a-mark] says: KotlinBottools' `1.0.0` gains #89, #91, #83, #85, #79, #56,
  #58 and `ready-for-1-0-0`; MagicBot's `1.0.0` is new, for MagicBot#2 to MagicBot#5, MagicBot#9, `live-check` and
  `magicbot-1-0-0`.

#94 stays open until its nine units are closed.

### 7.2 The owner's steps

All are open but H3, which #89 leaves nothing to do for. A step in bold holds its entry back. What happens without a step is in
[section 10.7][a-mark].

| Step | In short | Due | Can be done now |
|---|---|---|---|
| **H1** | The organization's written rules take in what 7.3 below lists | Before `snapshots` | Yes |
| **H2** | "Enable SNAPSHOTs" for the namespace, a valid token in the environment `maven-central`, and a ruleset on `main` of SpartanLaboratories/.github | Before `snapshots`; the Usage Center is read after its first upload | Yes |
| H3 | The ruleset of KotlinBottools' `main` names the checks #89 leaves | Before #89 lands, if it renames or drops one | Not needed: #89 [keeps all four names](../89-library-on-the-framework/consequences.md#22-github) |
| **H4** | Discord: a Developer Team, the application with its token, and a test server | Before `live-check`; useful from MagicBot#2 on | Yes |
| H5 | A ruleset on MagicBot's `main` | Before MagicBot#2 lands | No: its checks come with MagicBot#2 |
| H6 | MagicBot's Pages source is GitHub Actions | Before MagicBot#9's first deployment | Yes |
| **H7** | A contact e-mail address for the privacy policy | Before MagicBot#5 | Yes |
| H8 | A Steam Web API key | Before MagicBot#8 is tried; recommended before `live-check` | Yes |
| **H9** | The addresses of the policy and the terms in the Developer Portal; a second human account in the test server; a Dota 2 account that shows its matches, and someone to play one | Before `live-check` | All but the addresses, which exist once MagicBot#9's site is served |
| H10 | MagicBot's release workflow, started by hand | After entries 28, 33, 34, 36 and 39 | No |
| H11 | The predecessors' issues closed, their README pointers committed, the archive switch, and whether BotTools' webhook goes | Inside `predecessors-archived` | No |
| H12 | A public contact for the calls to poe.ninja | Before MagicBot#7 runs | Yes |
| H13 | Where the bot runs | Before it goes into service and before `real-import` | Yes; no entry of the order waits for it |

### 7.3 What H1 changes in the written rules

Every library but those on the snapshot list keeps the rules as they are ([section 7.4][a-release]). For a library on
the list:

| Subject | What the rules say today | What they have to say |
|---|---|---|
| Whether a snapshot is published | No, in two places | Yes |
| Who starts a publication | The release process alone, through the one workflow that publishes | A scheduled workflow starts by itself as well, for snapshots alone |
| The seven releases a month of the namespace | Nothing on snapshots | Whether a snapshot is one of them |
| The version after a release | Nobody sets one, and the release process commits nothing | The release process sets the next `-SNAPSHOT` version, in a landing of that one line which is allowed once and for all, since no issue asks for it |
| A landing at a `-SNAPSHOT` version | Nothing | It is no release and is not considered for one |
| How a landing moves a `-SNAPSHOT` version | Nothing | As [section 10.5][a-rel] says: it only goes up, by the part the change calls for, counted from the last release |
| Its changelog entry | It stands under the heading of the version it brings | It stands under `## [Unreleased]` until the release gives it a heading |

One more text can be brought in line later: the rule for working several entries at once. It lets an entry that comes
after another start when that other is closed. A tracking issue stays open once its design is done, so read that way an
entry that comes after a design would wait for everything the design leads to. What is meant is in
[the design's Terms][a-top]: once the design is done. Worked one entry at a time, the order holds either way.

### 7.4 What comes after the order, or stands outside it

- **Each gets an issue:** `real-import`, on the machine that will host the bot, and the deletion of the copies once its
  report has been checked; `roots-adopt`, in the framework's roadmap, for the library's root build.
- **With no issue yet:**
  - going into service: the public switch, the install link, a new token, name, icon and description, and the policy's
    statement of where the bot runs;
  - App Verification, at 75 servers;
  - the tiers of the published test fixtures and of the poker plugin, once each has been proven;
  - a second Discord application for work after the bot is in service, and an OpenDota key near the keyless budget;
  - three follow-ups of the landed phases: a warning for an ignored `Result`, Mermaid on the API pages, and the theme's
    storage key that two sites share.
- **The owner's, outside every order:** the two rehearsal repositories of the history rewrite, and two credentials that
  may still be live.

## 8. Known gaps

- **No snapshot has been uploaded.** Whether the snapshot repository takes the script's files, and whether snapshots
  count against the monthly limits, shows with the first upload.
- **Before a second library joins the snapshot list,** it has to be settled whether one library's build could place
  files under another's name.
- **The composite is proven for equal versions of the framework,** on one machine. Two versions, and GitHub's runners,
  are open.
- **What MagicBot's design will need of the library is unknown,** and with it the size of `library-additions`.
- **What the Developer Portal shows only after signing in** has not been read. H4 meets it first.
- **poe.ninja's rules** were read in another project's words. MagicBot#7 reads them at their source.
- **Where the bot runs** is not settled (H13).

## 9. The design's assumptions

What each says, and what changes if it fails, is in [section 3][a-3].

| Assumption | Where it stands | What settles it |
|---|---|---|
| A1, the snapshot upload | Open | The first upload, in `snapshots` |
| A2, the framework's first fix release comes in time | Met: the release is `1.0.1`, and #89 [builds on it](../89-library-on-the-framework/consequences.md#23-documents-and-boards) | The closing of the issues section 7.1 names, before `ready-for-1-0-0` is reached |
| A3, the library's skip on top of the publishing plugin | Holds, [once the convention makes the publication itself](../89-library-on-the-framework/consequences.md#23-documents-and-boards) | #89 |
| A4, two framework versions in one composite | Open | MagicBot#2, and the next release of the framework |
| A5, what binds MagicBot's design | Open | MagicBot#1's design |
| A6, the written rules | Open | H1 |
| A7, room within the monthly limit | Open | Each release as it falls due |
| A8, the old code lies in `legacy/` alone | Open | `ready-for-1-0-0` |
| A9, the game services | As the findings have them on 2026-12-26 | Each phase that calls one, when it starts |

[kb94]: https://github.com/SpartanLaboratories/KotlinBottools/issues/94
[kb1]: https://github.com/SpartanLaboratories/KotlinBottools/issues/1
[kb19]: https://github.com/SpartanLaboratories/KotlinBottools/issues/19
[kb60]: https://github.com/SpartanLaboratories/KotlinBottools/issues/60
[kb74]: https://github.com/SpartanLaboratories/KotlinBottools/issues/74
[bf37]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/37
[bf57]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/57
[bf63]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/63
[bf65]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/65
[bf69]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/69
[bf73]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/73
[sg22]: https://github.com/SpartanLaboratories/SpartanGraphics/issues/22
[wt58]: https://github.com/SpartanLaboratories/WebTools/issues/58
[a-top]: architecture.md#systems-design-one-roadmap-for-bottools-and-magicbot
[a-2]: architecture.md#2-current-state
[a-3]: architecture.md#3-assumptions
[a-4]: architecture.md#4-non-goals-and-follow-ups
[a-6]: architecture.md#6-interactions
[a-bf]: architecture.md#71-the-build-frameworks-roadmap
[a-first]: architecture.md#72-the-first-roadmap-and-its-design
[a-mb]: architecture.md#73-magicbot-what-binds-its-design-what-it-starts-from-and-what-it-reuses
[a-release]: architecture.md#74-the-organizations-release-process
[a-after]: architecture.md#75-what-follows-magicbots-design
[a-tiers]: architecture.md#8-extension-and-stability
[a-order]: architecture.md#102-the-one-order-with-what-each-entry-needs
[a-change]: architecture.md#104-what-changes-in-the-issues-that-exist
[a-rel]: architecture.md#105-the-releases-and-what-waits-for-each
[a-new]: architecture.md#106-what-is-new
[a-mark]: architecture.md#107-where-the-units-land-how-they-are-marked-and-what-a-person-does-first
