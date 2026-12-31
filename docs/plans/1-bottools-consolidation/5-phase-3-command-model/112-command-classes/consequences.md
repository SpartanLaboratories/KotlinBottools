# The open command classes: consequences

## Header / Association

- **Covers:**
  [SpartanLaboratories/KotlinBottools#112](https://github.com/SpartanLaboratories/KotlinBottools/issues/112),
  *"Phase 3 · 3 — The open command classes: groups, leaves and the one-function command"*, a sub-issue of
  [#5](https://github.com/SpartanLaboratories/KotlinBottools/issues/5).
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
  - the phase design, [`../architecture.md`](../architecture.md#73-the-open-command-classes), §7.3, unit
    `command-classes` ([§13.1](../architecture.md#131-the-units), row 3);
  - the consequences of the two landed units this change builds on:
    [`111-command-definition`](../111-command-definition/consequences.md) and
    [`110-command-options`](../110-command-options/consequences.md);
  - the phase's [`../consequences.md`](../consequences.md).

---

## 1. Published artifacts

None. Nothing is published and no version moves: the modules stay at `1.0.0-SNAPSHOT`.

- **`bottools-core`'s public API** gains five classes in `com.spartanlabs.bottools.command.definition`, at the Stable
  Core tier. The ABI dump, `bottools-core/api/bottools-core.api`, grows from 1099 to 1129 lines, and no line of it
  changes ([plan §6.11](plan.md#611-the-abi-dump-and-the-version)).
- **What the artifact asks of a consumer.** No new dependency, and no opt-in to extend a class or to use one
  ([plan §5.11](plan.md#511-tiers-and-linkage)). No JDA type joins the surface.
- **The members of the open classes are closed.** What commands gain later is a setting, a top-level function or an
  extension ([plan §5.7](plan.md#57-the-closed-member-set-and-its-guard)).
- **The other artifacts are unchanged,** except the umbrella's sources and javadoc jars, which gain the new files and
  declarations.
- **The names that are fixed for good** at the first release are in [plan §9](plan.md#9-risks-and-edge-cases).

---

## 2. Blast radius

### 2.1 This repository

- **`bottools-core`** ([plan §6](plan.md#6-file-by-file-changes)): four new main files; one internal function and the
  KDoc of two classes in `Declarations.kt`; the KDoc of `CommandPart` and of `CommandScope.add`; a private property of
  `StoredText.kt` that moves up; the regenerated dump; and the tests that
  [`final-implementation.md` §3.2](final-implementation.md#32-the-test-classes) lists.
- **The dump is an input of that module's tests now.** They run again when it changes
  ([plan §6.7](plan.md#67-bottools-corebuildgradlekts)).
- **`bottools-data-sqlite`** gains one test class, which extends the bases from another module.
- **Every module is held to one detekt rule more,** `PropertyUsedBeforeDeclaration`, in its sources, its tests and its
  test fixtures: a property stands above everything that reads it
  ([plan §5.9](plan.md#59-the-order-of-declarations)). The phase design has the rule for the library's own commands
  ([architecture §7.3](../architecture.md#73-the-open-command-classes)). detekt cannot tell a command from another
  class, so the rule holds for every source.
- **Every module's API reference holds its protected members,** and each needs its KDoc, as a public one does. Only
  `bottools-core` has any today, and its reference gains a page for each
  ([plan §5.10](plan.md#510-the-api-reference)).
- **`build-logic`** ([plan §6.8](plan.md#68-the-detekt-configuration-and-its-copy) and
  [§6.9](plan.md#69-the-convention-of-build-logic)): a Dokka block in the convention, the marker of Dokka's plugin among
  the dependencies, the sample projects' copy of the detekt configuration, and the tests of the rule and of the
  protected members.
- **Documentation:** `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md`, as
  [plan §6.10](plan.md#610-readme-changelog-and-contributing) sets out.

### 2.2 GitHub

- **CI.** The jobs are the same. The build job runs the new tests, the dump check and the detekt rule; the Dokka job
  renders the pages of the new classes and of the protected members; and the job over `build-logic` runs its new cases.
- **The project site.** Its next deployment, on the merge to `main`, carries those pages in the aggregated reference.
- **What stops waiting.** `command-registration` (#113), which this unit alone blocks. `fake-context` (#122) then waits
  for the dispatcher (#120) alone.
- **The build framework** has an issue for the setting that the Dokka block of `build-logic` stands in for
  ([§6](#6-follow-ups)).
- Nothing else on GitHub changes: no issue's text, workflow, label, setting or release.

### 2.3 Documents and boards

- **Two landed documents carry a dated note:**
  - [#111's consequences, §5](../111-command-definition/consequences.md#5-known-gaps), on a handler written inside a
    class that takes an interface by delegation ([plan §7](plan.md#7-documentation-impact));
  - [the phase design, §7.3](../architecture.md#73-the-open-command-classes), on the reach of the rule on the order of
    declarations ([plan §5.9](plan.md#59-the-order-of-declarations)).
- **The phase's own [`consequences.md`](../consequences.md)** links this document in its
  [§4](../consequences.md#4-sibling-units-and-neighbouring-issues).
- **The version of the plan that the work began with** is kept at
  [`superseded/plan-2026-12-30.md`](superseded/plan-2026-12-30.md).
- **The state boards** under `docs/dashboards/` are regenerated from the code when the work lands.
- **The work boards** of this issue and of the issues above it (#5, #1) record the change; they are generated.

---

## 3. Adoption

- **Replaced, under the unbuilt `legacy/`** ([plan §2.1](plan.md#21-baseline)): the open class of a command, as far as
  it is a definition (`Command.kt:57`); the child that enters itself in its parent (`SubCommand.kt:10`); and the child
  made from one function (`MethodCommand.kt:5`). No file there changes; they leave with the folder in
  `ready-for-1-0-0`, an entry of
  [the roadmap of bottools and MagicBot](../../../94-bottools-and-magicbot/architecture.md#106-what-is-new).
- **In scope, with this change:** the order of declarations in `StoredText.kt`, the one place the new detekt rule
  reports.
- **No built module has a call site** that could become a class today
  ([architecture §9.4](../architecture.md#94-adoption-verdicts)). The commands of a setting (#124, #125) and the online
  command (#8) build on the bases, and the plugins (#11 to #15) write the first commands.

---

## 4. Sibling units and neighbouring issues

What the change takes from other units, and what it provides to each of them, is in
[plan §11](plan.md#11-interfaces-with-sibling-units).

**The landed units this change builds on,** each used as it was built:

- **#111 `command-definition`.** A class owns the records that a block writes to. The freeze gains no rule, and the
  record of a scope gains one internal function. `CommandClassesLinkageTest` calls the builder from another module,
  which ends one of [its known gaps](../111-command-definition/consequences.md#5-known-gaps).
- **#110 `command-options`.** A leaf written as a class declares its options by the same keys. The same test calls
  `stringOption` from another module, which ends one of
  [its known gaps](../110-command-options/consequences.md#5-known-gaps) for that factory.

**The units of this phase** ([architecture §13.1](../architecture.md#131-the-units)), of which this one is the third to
land:

- **What #115 `command-checks` and #127 `context-menus` add to the settings** a class has at once, with no change to its
  members.
- **These add to the tests of both styles,** `DefinitionStylesTest`: #113 the comparison of the registration, #123
  `command-help` that of the help page, and #115, #126 `command-suggestions` and #127 the features they bring.
- **Three write open classes on these,** #124 `setting-commands`, #125 `personal-setting-commands` and #127, and each
  adds the block of its classes to `OpenCommandClassesGatingTest`.
- **#122 `fake-context`** runs overlapping invocations of a command in each style, with a class that keeps a value in a
  property as its control. Its harness is the first that a test of another module can run a command with, so it also
  runs the leaves of `CommandClassesLinkageTest` ([§5](#5-known-gaps)).
- **The others** need nothing of a class. What #130 `channel-reservation` makes is a part, which a group class adds.
- **The dump.** Units that touch `bottools-core/api/bottools-core.api` land one after the other, and each regenerates
  the dump on top of the last: this one follows #111. The same order holds for `README.md`, `CHANGELOG.md` and
  `CONTRIBUTING.md`.

**Neighbouring issues** ([the phase's consequences, §4](../consequences.md#4-sibling-units-and-neighbouring-issues)):

- **The online command (#8).** A base of another module can make `handle` final and give its subclasses steps, as
  `OnlineCommand<T>` does: a test of this change writes one in `bottools-data-sqlite` and builds a tree with a leaf over
  it. A handler written inside a group class calls the function of an interface that the group takes by delegation,
  which is how `OnlineSupport` is meant to reach it.
- **The stats framework (#10)** writes `GameStatsCommand` on `GroupCommand`.
- **#8 and #10 each guard their class** by a test over the dump of their own module, which that module's build script
  makes an input of its tests, as [plan §6.7](plan.md#67-bottools-corebuildgradlekts) does here.
- **The plugins (#11 to #15) and MagicBot** write their commands as classes or in blocks, and mount both with `add`. The
  plugins prove the classes before `1.0.0`.
- **The bot runtime (#7)** meets nothing new: a class is a part of a plugin's contribution. A definition that is
  refused closes the commands it read, as one that is built does, and another definition can still mount them
  ([plan §5.6](plan.md#56-a-command-as-a-part-and-the-freeze)).
- **#16 and the entry `ready-for-1-0-0`** close the member sets at `1.0.0`.
- **Published test fixtures (#17).** This change adds nothing to core's test fixtures.
- **#58** asks that imports be grouped as the organisation's Commenting page sets out; the new files group theirs that
  way.
- **#108, #131, #134 and WebTools** take nothing from this change.

---

## 5. Known gaps

- **Nothing runs a command yet.** A class can be mounted in a tree and read there, and no handler is called outside the
  tests until #120.
- **No handler of a class from another module has run.**
  [`final-implementation.md`](final-implementation.md#no-handler-of-another-modules-class-runs-yet) says why, and what
  core's own tests show instead. #122 runs the first one ([§4](#4-sibling-units-and-neighbouring-issues)).
- **Discord's own rules are not checked** until #113. A class with a name, a text or a count that Discord refuses gives
  a tree.

  > **Dated note, 2026-12-31.** `command-registration` (#113) checks them, for a class as for a block
  > ([its plan, §5.4](../113-command-registration/plan.md#54-the-rules)). Of two names that differ in case alone, the
  > one in upper case is refused.

- **Nothing reports a value kept in a property of a class,** which every invocation shares. The KDoc of the two leaves
  states the rule ([plan §5.4](plan.md#54-the-handler)).
- **A call meant for an inner block can reach the class around it.** It compiles, and throws when the tree is built or
  the handler runs ([plan §9](plan.md#9-risks-and-edge-cases)).
- **A command written from several threads is not protected,** except that a write after the freeze is refused from any
  thread ([plan §5.14](plan.md#514-error-handling-signature-by-signature)).
- **A refused definition can leave a command open.** A command that a fault of depth cut off, in a group at the third
  level or in a part nested too deep, was not read, and still takes options, commands and settings
  ([plan §5.6](plan.md#56-a-command-as-a-part-and-the-freeze)). The KDoc of `Command` says so, and no test shows it. No
  later unit relies on such a command being closed.
- **The order of declarations is checked in this repository alone.** In a consumer's class, a property that is read
  above its declaration, through a function, compiles and has no value yet
  ([plan §2.4](plan.md#24-what-a-subclass-and-an-added-member-do)).
- **What the compiler refuses, and what a member added to a base does to a compiled subclass,** were tried once and are
  in no test ([plan §2.3](plan.md#23-what-has-been-compiled) and
  [§2.4](plan.md#24-what-a-subclass-and-an-added-member-do)).
- **How the API reference, the README and the other documents read** is not tested.

**The plan's assumptions** ([plan §3](plan.md#3-assumptions)), as the build left them. What this build cannot put to the
test is left to the issue that can:

| Assumption | Outcome |
|---|---|
| One thread at a time writes a command | Left to the plugins (#11 to #15) and MagicBot, which write the first commands of a consumer |
| The six members are enough for the bases that later units and other modules build | Holds for the bases that the tests write, one of another module among them. The rest is left to #124, #125, #127, #8 and #10, which write theirs before `1.0.0` |
| `OnlineSupport` has the function that the test stands in for | Left to #8, which writes the interface |
| `PropertyUsedBeforeDeclaration` reports nothing that ought to stay as it is | Holds: it reports one place in the repository, which this change puts in order. The one `@Suppress` stands in a test that reads a property too early on purpose |

**The phase design's assumptions** ([architecture §3](../architecture.md#3-assumptions)): three bear on this unit.

- **A subclass can call the base's final members in its properties and `init` blocks, and a member added to a released
  base breaks a subclass in the ways the design names.** Both hold at Kotlin 2.5.0, so the rule on the member set stands
  as designed. Two of the cases were not run: an extension on the base, and an `open` member made `final`
  ([plan §2.4](plan.md#24-what-a-subclass-and-an-added-member-do)). The spelling `add(…)` compiles in both styles.
- **In a class that takes `OnlineSupport` by delegation, a handler written inside the class calls the interface's
  `fetchAndShow`.** It holds for a group written as a class, with a stand-in for the interface: in a part that a lambda
  makes, in a function command, in a member that one refers to, and in a server-only leaf one group further down. The
  interface itself is left to #8, which writes it.
- **The library's plugins define their commands by the open classes before `1.0.0`.** Left to #11 to #15, which write
  them, and to the entry `ready-for-1-0-0`, which marks the classes Experimental if no plugin is written on them by then
  ([architecture §15](../architecture.md#15-considerations), 5).

---

## 6. Follow-ups

**Left by this change** ([plan §4](plan.md#4-non-goals) and [§12](plan.md#12-sequencing-and-follow-ups)), each with its
owner:

- **What builds on the classes:** the units and issues that [plan §4](plan.md#4-non-goals) names.
- **The leaves of `CommandClassesLinkageTest`,** run through the harness of `fake-context`: #122
  ([§4](#4-sibling-units-and-neighbouring-issues)).
- **The assumptions that this build cannot put to the test:** the issues that [§5](#5-known-gaps) names.
- **The close of the member sets** at `1.0.0`: #16 and the entry `ready-for-1-0-0`.
- **A `FunctionCommand` with settings, or for servers alone:** a further constructor, with the change that needs it. No
  issue holds it.
- **The visibilities of the API reference as a setting of the build framework,** in its `apiDocs { }`:
  [SpartanLaboratories/SpartanLabsBuildFramework#110](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/110).
  The Dokka block of `build-logic` goes once it is there.
- **A move of detekt** runs `DetektPropertyUsedBeforeDeclarationIntegrationTest` again, beside the classes that the
  consequences of [#64](../../4-phase-2-core-foundation/64-failure-foundations/consequences.md#6-follow-ups) and of
  [#65](../../4-phase-2-core-foundation/65-test-fixtures-packaging/consequences.md#6-follow-ups) name: the change that
  moves the build framework, which brings detekt.

**Other units' follow-ups that this change does not touch** stay with their owners, as
[#111's consequences, §6](../111-command-definition/consequences.md#6-follow-ups) list them. One of
[#67's](../../4-phase-2-core-foundation/67-text-codecs/consequences.md#6-follow-ups) stays too: the shared
`inBothContexts` and `assertSuccess` of the linkage tests in `bottools-data-sqlite`, for the change that adds a third
such test there. `CommandClassesLinkageTest` is the third and needs neither, so they wait for the next one that does.
