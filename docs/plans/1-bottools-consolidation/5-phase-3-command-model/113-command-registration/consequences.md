# Registration: consequences

## Header / Association

- **Covers:**
  [SpartanLaboratories/KotlinBottools#113](https://github.com/SpartanLaboratories/KotlinBottools/issues/113),
  *"Phase 3 · 4 — Registration: Discord's rules as violations, and the projection to JDA's command data"*, a sub-issue
  of [#5](https://github.com/SpartanLaboratories/KotlinBottools/issues/5).
- **What this document is:** what the change does to its surroundings and what it leaves behind:
  - the published artifacts;
  - the blast radius in this repository, on GitHub and in the documents;
  - adoption;
  - the sibling units and the neighbouring issues;
  - the known gaps, and the outcome of the assumptions;
  - the follow-ups.

  It is written with the plan and brought up to date once the change is built.
- **Related:**
  - [`plan.md`](plan.md): the change, file by file;
  - [`final-implementation.md`](final-implementation.md): the change as built, and what it measured;
  - the phase design, [`../architecture.md`](../architecture.md#74-registration), §7.4, unit `command-registration`
    ([§13.1](../architecture.md#131-the-units), row 4);
  - the consequences of the three landed units this change builds on:
    [`110-command-options`](../110-command-options/consequences.md),
    [`111-command-definition`](../111-command-definition/consequences.md) and
    [`112-command-classes`](../112-command-classes/consequences.md);
  - the phase's [`../consequences.md`](../consequences.md).

---

## 1. Published artifacts

None. Nothing is published and no version moves: the modules stay at `1.0.0-SNAPSHOT`.

- **`bottools-core`'s public API** gains nothing, and no signature changes. The ABI dump,
  `bottools-core/api/bottools-core.api`, stays as it is ([plan §6.9](plan.md#69-the-abi-dump-and-the-version)).
- **What the artifact asks of a consumer.** No new dependency and no opt-in. A definition that Discord would refuse
  gives a failure from `build` ([plan §5.4](plan.md#54-the-rules)).
- **The other artifacts are unchanged,** except the umbrella's sources jar, which gains the new files, and its javadoc
  jar, in which the pages of the changed declarations change.

---

## 2. Blast radius

### 2.1 This repository

- **`bottools-core`** ([plan §6](plan.md#6-file-by-file-changes)): four new main files, one of them in the new package
  `command.registration`; the texts of `Choice`, `OptionSpec` and `NodeFacts`, kept without the whitespace around them;
  one expression of `Freeze.kt`; two constants of `OptionValues.kt`; the KDoc of four more files; the module's first
  test resources; and the tests that [`final-implementation.md` §3.2](final-implementation.md#32-the-test-classes)
  lists.
- **Every definition is held to more.** One that builds today can be refused. No built module defines a command, so
  none changes. One landed test asserted what is refused now, that `a` and `A` can both be commands
  ([plan §8.3](plan.md#83-component-set)).
- **A description and the name of a choice read back without the whitespace around them,** and two choices of one value
  whose names differ in that whitespace alone are equal ([plan §5.2](plan.md#52-texts-without-the-spaces-around-them)).
- **`bottools-data-sqlite`** changes no file. Its `CommandClassesLinkageTest` builds a tree through the stricter
  freeze.
- **The build is unchanged:** no build file, catalog entry or detekt configuration moves, so `build-logic` and its
  tests are untouched.
- **Documentation:** `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md`, as
  [plan §6.8](plan.md#68-readme-changelog-and-contributing) sets out.

### 2.2 GitHub

- **CI.** The jobs are the same. The build job runs the new tests, and the Dokka job renders the changed pages.
- **The project site.** Its next deployment, on the merge to `main`, carries those pages in the aggregated reference.
- **What stops waiting.** `typed-paths` (#116), which this unit alone blocks. `command-suggestions` (#126) and
  `context-menus` (#127) then wait for `jda-adapters` (#121) and `fake-context` (#122) alone.
- Nothing else on GitHub changes: no issue's text, workflow, label, setting or release.

### 2.3 Documents and boards

- **Four landed documents carry five dated notes** ([plan §7](plan.md#7-documentation-impact)):
  - the phase design two, under [§5.1](../architecture.md#51-packages) on the package of Discord's rules, and under
    [§7.4](../architecture.md#74-registration) on the length of a text;
  - the consequences of [#110](../110-command-options/consequences.md#5-known-gaps),
    [#111](../111-command-definition/consequences.md#5-known-gaps) and
    [#112](../112-command-classes/consequences.md#5-known-gaps) one each, on the gap that this change closes.
- **The phase's own [`consequences.md`](../consequences.md)** links this document in its
  [§4](../consequences.md#4-sibling-units-and-neighbouring-issues).
- **The state boards** under `docs/dashboards/` are regenerated from the code when the work lands.
- **The work boards** of this issue and of the issues above it (#5, #1) record the change; they are generated.

---

## 3. Adoption

- **Replaced, under the unbuilt `legacy/`** ([plan §2.1](plan.md#21-baseline)): the data that each command builds for
  itself while it is constructed (`commands/Command.kt:103`), the child that enters its data in its parent's
  (`commands/SubCommand.kt:40`) and the option whose type is given by a word (`commands/Option.kt:6`). The call that
  sends the data is #7's, and a message menu's data #127's. No file there changes; they leave with the folder in
  `ready-for-1-0-0`, an entry of
  [the roadmap of bottools and MagicBot](../../../94-bottools-and-magicbot/architecture.md#106-what-is-new).
- **In scope, with this change:** the tests of both styles, which compare the registration too.
- **No built module makes command data for JDA,** so nothing else moves to the projection. Its first caller is the
  registrar of #7.

---

## 4. Sibling units and neighbouring issues

What the change takes from other units, and what it provides to each of them, is in
[plan §11](plan.md#11-interfaces-with-sibling-units), signature by signature.

**The landed units this change builds on,** each used as it was built:

- **#110 `command-options`.** The rules and the projection read its keys. An option that Discord would refuse is
  reported now, which ends one of [its known gaps](../110-command-options/consequences.md#5-known-gaps). A typed word
  finds a choice that was declared with whitespace around its name, with no change to the binding.
- **#111 `command-definition`.** The freeze applies a second list of rules in its one pass, which ends one of
  [its known gaps](../111-command-definition/consequences.md#5-known-gaps).
- **#112 `command-classes`.** A class is held to the same rules as a block, which ends one of
  [its known gaps](../112-command-classes/consequences.md#5-known-gaps), and the tests of both styles compare the
  registration.

**The units of this phase** ([architecture §13.1](../architecture.md#131-the-units)), of which this one is the fourth
to land:

- **They add to the registration, and to its expected files:** #116 `typed-paths` an alias marked for the slash form,
  #124 `setting-commands` a group named after a variable, #126 `command-suggestions` the flag of an option with
  suggestions, and #127 `context-menus` the entries of the two menus.
- **They add to Discord's rules:** #116 counts such an alias among the commands and holds it to the rules of a name,
  #126 brings the rule on choices beside a source of suggestions, and #127 the 15 entries of each menu and what Discord
  asks of their names. The rules that #115 `command-checks`, #124, #128 `component-routes` and #130
  `channel-reservation` bring are the command model's own.
- **#127 also has to change two landed places of `command.definition`, and both together.** A menu entry can have the
  name of a slash command, because Discord asks for a name that is unique for its type alone. The rule on repeated
  names groups siblings by path alone (`DefinitionRules.kt:63`), so it would refuse such a pair. The path table keys
  nodes by path alone (`CommandTree.kt:27`), so it has room for one node of the pair. With the rule alone changed, the
  later node would take the place of the earlier one in the table, and no violation would say so. What each place has
  to become is in [plan §11](plan.md#11-interfaces-with-sibling-units).
- **#120 `command-dispatcher`** refuses in a direct message what the contexts of a mixed command let through.
- **#121 `jda-adapters`** gets back from Discord the names and the values that were registered.
- **#117 `typed-parser` and #123 `command-help`** read the names of choices and the descriptions without the whitespace
  around them.
- **#125 `personal-setting-commands`** names its groups as #124 does.
- **The tests of both styles** compare what is registered for each feature that #115, #126 and #127 add to them, with
  nothing more to write there.
- **#114, #118, #119, #122 and #128 to #130** take nothing from this change.
- **The shared files.** The dump is not touched. `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` are changed by one
  unit after the other: this one follows #112.

**Neighbouring issues** ([the phase's consequences, §4](../consequences.md#4-sibling-units-and-neighbouring-issues)):

- **The bot runtime (#7).** Its registrar sends what `toCommandData()` gives. The first registration is also the first
  answer from Discord itself, so it settles the assumptions of [§5](#5-known-gaps). A definition that Discord would
  refuse fails before anything is sent.
- **The online command (#8), the stats framework (#10), the plugins (#11 to #15) and MagicBot** are told of every fault
  of their commands at once, and need nothing more from this change.
- **Per-server permissions (#131).** The default permission set here hides a command in Discord's client and decides
  nothing when it runs. What that means for a command that a server opens to a role is in
  [the phase's consequences, §6](../consequences.md#6-follow-ups).
- **Published test fixtures (#17).** This change adds nothing to core's test fixtures.
- **#58** asks that imports be grouped as the organisation's Commenting page sets out; the new files group theirs that
  way.
- **#16, #18, #108, #134 and WebTools** take nothing from this change.

---

## 5. Known gaps

- **Nothing is sent to Discord yet.** A tree becomes data that JDA takes. That Discord takes it too is shown by #7
  first ([plan §8.7](plan.md#87-what-to-run-r-1025)).
- **Discord states one permission and one set of contexts for a whole command.** So everyone who may run the least
  strict leaf of a command is shown the stricter ones beside it, and a command with one leaf that everyone may run
  anywhere shows its server-only leaves in direct messages too ([plan §5.9](plan.md#59-who-sees-a-command-and-where)).
  #120 refuses each where it may not run.
- **The value of a choice of a `textOption` is checked by nothing,** because its parser reads text and cannot test a
  value. Its name, which Discord is given as its text, is held to the limits
  ([plan §5.7](plan.md#57-the-options-of-a-command)).
- **A text of zero-width characters alone passes** ([plan §9](plan.md#9-risks-and-edge-cases)).
- **A choice beyond Discord's numbers is reported late** where the range of its option is beyond them too: once the
  range is right ([plan §9](plan.md#9-risks-and-edge-cases)).
- **The text of a choice keeps the whitespace around it,** so a person who leaves that out finds the choice by its name
  alone ([plan §9](plan.md#9-risks-and-edge-cases)).
- **A message about an empty name** has nothing where the name would stand ([plan §9](plan.md#9-risks-and-edge-cases)).
- **`Command.description` of a command class gives back what its author wrote,** with any whitespace around it, while
  the tree has the trimmed text ([plan §4](plan.md#4-non-goals)).
- **How the API reference, the README and the other documents read** is not tested.

**The plan's assumptions** ([plan §3](plan.md#3-assumptions)), as the build left them. Each needs an answer from
Discord itself, so each is left to #7, which makes the first registration there:

| Assumption | Outcome |
|---|---|
| Discord counts code points, as JDA does | Left to #7: a description of 100 characters, some of them emoji, settles it. JDA takes a name of 32 and a description of 100 characters of two UTF-16 units each |
| The value of a number choice counts toward the 8,000 characters by its decimal text | Left to #7: a command of 8,000 characters with number choices settles it. JDA does not check this limit |
| Discord takes every name that both its documented pattern and JDA's check take | Left to #7: names in several scripts settle it. JDA takes every character that both patterns take |
| An option with choices needs no bounds in what Discord is given | Left to #7: an option that declares both, registered and used, settles it |
| Discord takes a choice's text that is blank or has spaces around it, as JDA does | Left to #7: a choice with such a text settles it. JDA takes one whose text is a single space |

**The phase design's assumptions** ([architecture §3](../architecture.md#3-assumptions)): one bears on this unit, that
the comparison after a round trip through JDA behaves as its sources read. It holds: the registration equals the three
expected files after that round trip, on the one condition that a bound or a choice of a number option is written with
a decimal point ([plan §5.11](plan.md#511-the-expected-files-and-the-comparison)). So the two sides are not compared as
structures.

---

## 6. Follow-ups

**Left by this change** ([plan §4](plan.md#4-non-goals) and [§12](plan.md#12-sequencing-and-follow-ups)), each with its
owner:

- **What builds on the registration:** the units and the issue that [plan §4](plan.md#4-non-goals) names.
- **Names that are unique for their type,** in the rule on repeated names and in the path table together: #127
  ([§4](#4-sibling-units-and-neighbouring-issues)).
- **The first registration with Discord,** which settles the assumptions of [§5](#5-known-gaps): #7.
- **A move of JDA** runs `DiscordRulesJdaIntegrationTest` and the comparison with the expected files again, which show
  what the new version refuses or writes otherwise. The rules take most of their limits from JDA's constants, and
  `DiscordTextsDeterministicTest` holds those limits in numbers, so it shows one that moves. The KDoc of
  `CommandTreeBuilder.build` states the same numbers and moves with it. The owner is #7, which moves JDA
  ([the phase's consequences, §6](../consequences.md#6-follow-ups)).
- **The age restriction of a command, and names and descriptions in several languages:** the change that needs each. No
  issue holds them.

**Other units' follow-ups that this change does not touch** stay with their owners, as
[#112's consequences, §6](../112-command-classes/consequences.md#6-follow-ups) list them.
