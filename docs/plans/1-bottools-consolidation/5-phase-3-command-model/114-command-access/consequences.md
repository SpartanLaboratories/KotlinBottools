# Who may run a command: consequences

## Header / Association

- **Covers:**
  [SpartanLaboratories/KotlinBottools#114](https://github.com/SpartanLaboratories/KotlinBottools/issues/114),
  *"Phase 3 · 5 — Who may run a command: the decision, the lock and the grants seam"*, a sub-issue of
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
  - the phase design, [`../architecture.md`](../architecture.md#75-access), §7.5, unit `command-access`
    ([§13.1](../architecture.md#131-the-units), row 5);
  - the consequences of the two landed units this change builds on:
    [`111-command-definition`](../111-command-definition/consequences.md) and
    [`113-command-registration`](../113-command-registration/consequences.md);
  - the phase's [`../consequences.md`](../consequences.md).

---

## 1. Published artifacts

None. Nothing is published and no version moves: the modules stay at `1.0.0-SNAPSHOT`.

- **`bottools-core`'s public API** gains `Denial` with its four kinds, in the new package
  `com.spartanlabs.bottools.command.check`. The ABI dump, `bottools-core/api/bottools-core.api`, gains their lines, and
  no signature in it changes ([plan §6.6](plan.md#66-bottools-coreapibottools-coreapi)).
- **`AccessGrants` and `AccessRequest` are Experimental,** so the dump leaves them out, and a consumer opts in to
  `@ExperimentalBotToolsApi` to use them.
- **What the artifact asks of a consumer.** No new dependency.
- **What the first release fixes for good:** the names and properties that
  [plan §5.10](plan.md#510-tiers-and-linkage) lists.
- **The other artifacts are unchanged,** except the umbrella's sources jar and its javadoc jar, which gain the new files
  and pages.

---

## 2. Blast radius

### 2.1 This repository

- **`bottools-core`** ([plan §6](plan.md#6-file-by-file-changes)): five new main files, three of them in the new package
  `command.check`; in `Access.kt` the permission of a level and an internal function; one expression of
  `CommandProjection.kt`; and the tests that
  [`final-implementation.md` §3.2](final-implementation.md#32-the-test-classes) lists.
- **Nothing that runs today behaves otherwise.** The registration reads the permission of a level from the level itself,
  and what it registers is the same ([plan §5.9](plan.md#59-the-permission-of-a-level)).
- **`bottools-data-sqlite`** changes no file. Its `CommandClassesLinkageTest` builds a tree over the changed levels.
- **The build is unchanged:** no build file, catalog entry or detekt configuration moves, so `build-logic` and its
  tests are untouched.
- **Documentation:** `CONTRIBUTING.md`, `README.md` and `CHANGELOG.md`, as [plan §6.18](plan.md#618-contributingmd) to
  [§6.20](plan.md#620-changelogmd) set out.

### 2.2 GitHub

- **CI.** The jobs are the same. The build job runs the new tests, and the Dokka job renders the new pages.
- **The project site.** Its next deployment, on the merge to `main`, carries the pages of `command.check`,
  `AccessGrants` and `AccessRequest` in the aggregated reference.
- **What stops waiting.** `command-checks` (#115) and `command-context` (#119), which this unit alone still blocks.
- Nothing else on GitHub changes: no issue's text, workflow, label, setting or release.

### 2.3 Documents and boards

- **The phase's own [`consequences.md`](../consequences.md)** links this document in its
  [§4](../consequences.md#4-sibling-units-and-neighbouring-issues).
- **Two documents carry a dated note of what this change made different.** The phase design has two, in its
  [§5.1](../architecture.md#51-packages) on where the decision stands and in its
  [§7.6](../architecture.md#76-checks-and-messages) on the two more kinds of refusal.
  [#111's consequences, §6](../111-command-definition/consequences.md#6-follow-ups), have one: this change adds no
  public reading of an access's level and lock.
- **The state boards** under `docs/dashboards/` are regenerated from the code when the work lands.
- **The work boards** of this issue and of the issues above it (#5, #1) record the change; they are generated.

---

## 3. Adoption

- **Nothing is replaced under the unbuilt `legacy/`.** No file there checks who may run a command
  ([plan §2.1](plan.md#21-baseline)). The two commands that change what a server holds get their access when the
  reaction-roles plugin (#11) writes them on the open classes.
- **In scope, with this change:** `CommandProjection.kt`, which had a mapping from levels to permissions of its own
  ([plan §5.9](plan.md#59-the-permission-of-a-level)).
- **No built module asks who may run a command,** so nothing else moves to the decision. Its first callers are #119, for
  another person's value, and #120, for running a command.

---

## 4. Sibling units and neighbouring issues

What the change takes from other units, and what it provides to each of them, is in
[plan §11](plan.md#11-interfaces-with-sibling-units), signature by signature.

**The landed units this change builds on,** each used as it was built:

- **#111 `command-definition`.** The decision reads the level and the lock of its `Access`, and the question to the
  grants carries its `CommandPath` and its place in a server. One of
  [its follow-ups](../111-command-definition/consequences.md#6-follow-ups) ends here: public accessors of an access's
  level and lock are not needed, because the grants are asked about an unlocked `Manager` or `Administrator` alone,
  which `==` tells apart ([plan §4](plan.md#4-non-goals)).
- **#113 `command-registration`.** Its default permission comes from the level itself now.
- **#110 `command-options` and #112 `command-classes`** are not touched.

**The units of this phase** ([architecture §13.1](../architecture.md#131-the-units)), of which this one is the fifth to
land:

- **They ask the decision:** #120 `command-dispatcher` before it binds a command's options, #123 `command-help` for each
  command of a page, #126 `command-suggestions` at each request for suggestions, #128 `component-routes` at each click
  on a route, and #119 `command-context` about another person's value. What each of them meets:
  - **A refusal is a failure with a `Denial`, and an `Error` is no refusal.** An `Error` of the grants, thrown or held
    in a failure that they return, passes through `mayRun`, `mayRead` and `mayChange`, as the caller's own cancellation
    does ([plan §5.7](plan.md#57-when-the-grants-cannot-answer)).
  - **Each question is put to the grants once,** and one that fails is refused and not put again. So a page of #123 puts
    one for every unlocked command that the person does not meet, and #126 can put the same one at every request.
  - **The decision logs nothing** ([plan §5.12](plan.md#512-logging)), so grants that fail show in a log only where
    whoever asked logs the cause of a `GrantUnknown`. #120 brings the named event, and each of the others can meet one
    too. A page that leaves out what is refused also leaves out a command whose grant could not be checked.
- **They add kinds of refusal:** #115 `command-checks` the four that remain of the phase design's six. Its check
  `GuildOnly` refuses with `Denial.GuildOnly`.
- **One words a refusal:** #119, whose `CommandMessages` words the library's kinds by their type and shows the text of
  any other.
- **They say who asks,** each with an `Invoker`: #121 `jda-adapters`, from the member's permissions in the server and
  never those in a channel, and #122 `fake-context`, from what a test states. The roles reach the grants as they are
  given, so whoever makes the `Invoker` leaves out `@everyone`, whose id is the server's, and gives sets that do not
  change afterwards. JDA leaves `@everyone` out of a member's roles by itself
  ([`Member.java`, 6.7.0](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/entities/Member.java),
  lines 506 and 530).
- **They say whose value it is:** #125 `personal-setting-commands`, which makes the `PersonalValue`, and #119, which
  refuses a value of a server other than the invocation's before it asks.
- **They settle what stands for a path:** #127 `context-menus` in a menu's entry, and #128 in a route. An
  `AccessRequest` carries a `CommandPath`, and is Experimental, so it can change for them.
- **#116 `typed-paths`, #117 `typed-parser`, #118 `personal-settings`, #124 `setting-commands`, #129 `component-state`
  and #130 `channel-reservation`** take nothing from this change.
- **The shared files.** The dump, `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` are changed by one unit after the
  other: this one follows #113.

**Neighbouring issues** ([the phase's consequences, §4](../consequences.md#4-sibling-units-and-neighbouring-issues)):

- **Per-server permissions (#131)** implement `AccessGrants`. They have to look at `valueOwner`, or a member whom a
  server grants a command can change other members' values in it as well. Nothing here keeps an answer, limits the time
  of a question or asks again after a failure, so each of the three is theirs.
- **The bot runtime (#7)** makes the one `AccessDecision`, with the implementation that an application installs, or with
  `AccessGrants.None`.
- **The stats framework (#10) and the plugins (#11 to #15)** declare an access for each command, as #111 has it. Each
  can refuse in its own words with a `Denial`.
- **Published test fixtures (#17).** This change adds nothing to core's test fixtures. An application can test an
  `AccessGrants` of its own without them, because `AccessRequest` has a public constructor.
- **The `mapFailure` helper (#134)** gets a third place that it can serve: the decision makes a `GrantUnknown` of what
  kept the grants from answering.
- **#58** asks that imports be grouped as the organisation's Commenting page sets out; the new files group theirs that
  way.
- **#16, #18, #108, MagicBot and WebTools** take nothing from this change.

---

## 5. Known gaps

- **Nothing asks the decision yet.** Until #120, no handler runs outside the tests. Until #121, the roles and the
  permissions that it is given are those a test states, and no real member's
  ([plan §8.6](plan.md#86-what-to-run-r-1025)).
- **Nothing logs a failing implementation of the grants** until #120. The failure is the cause of the refusal
  ([plan §5.12](plan.md#512-logging)).
- **An implementation that looks at the path alone hands out the reach over other members' values** with a command it
  grants. The documentation of both types says so, and nothing enforces it
  ([plan §9](plan.md#9-risks-and-edge-cases)).
- **An implementation that waits holds up the answer,** because no time limit is set
  ([plan §9](plan.md#9-risks-and-edge-cases)).
- **A question that fails is not asked again,** so a store that fails for a moment refuses everyone who needs a grant
  at that moment. The person can try again, and an implementation can try again by itself.
- **What the decision is given is not checked.** Permissions of a channel, or a value of another server given as one of
  this server, lead to a wrong answer and to no error ([plan §9](plan.md#9-risks-and-edge-cases)). `@everyone` among the
  roles reaches the grants as one more role.
- **The text of an `AccessRequest` holds ids that identify people,** and nothing keeps it out of a log
  ([plan §9](plan.md#9-risks-and-edge-cases)).
- **A command that needs a level is refused in a direct message,** also to a person who has the permission in a server
  ([plan §4](plan.md#4-non-goals)).
- **The text of a plugin's own refusal has one language.** A bot that speaks another can word the library's kinds by
  their type, and a plugin's only where it knows the type ([plan §9](plan.md#9-risks-and-edge-cases)).
- **How the texts, the API reference and the other documents read** is not tested.

**The plan's assumption** ([plan §3](plan.md#3-assumptions)), as the build left it:

| Assumption | Outcome |
|---|---|
| The permission system of #131 looks at `valueOwner` | Left to #131: a test of its own that grants a command and then asks about another member's value settles it. The documentation of `AccessGrants` asks an implementation to, and its example does |

**The phase design's assumptions** ([architecture §3](../architecture.md#3-assumptions)): none bears on this unit.

---

## 6. Follow-ups

**Left by this change** ([plan §4](plan.md#4-non-goals) and [§12](plan.md#12-sequencing-and-follow-ups)), each with its
owner:

- **What asks the decision, says who asks, words a refusal or installs an implementation:** the units and the issue that
  [plan §4](plan.md#4-non-goals) names.
- **The log of a failing implementation,** as a named event with its row in `docs/logging-events.md`: #120.
- **The file of the checks, in the registry of systems.** `docs/dashboards/systems.json` tells that the checks of #115 are
  still to come by a file that is not there yet, `command/check/Precondition.kt`, because their package came with this
  change. #115 confirms the name, or changes it there: #115.
- **What stands for a path** in a menu's entry: #127. In a route: #128.
- **The grants of a server, stored,** with the three points that the phase leaves to them
  ([its consequences, §6](../consequences.md#6-follow-ups)), and the end of the Experimental tier for `AccessGrants` and
  `AccessRequest`: #131.
- **A move of JDA** can rename a permission. `DenialTextsDeterministicTest` then fails, and the texts are read again.
  The owner is #7, which moves JDA ([the phase's consequences, §6](../consequences.md#6-follow-ups)).
- **A person's permissions in a server, resolved from a direct message:** the change that needs it. No issue holds it.

**Other units' follow-ups that this change does not touch** stay with their owners, as
[#113's consequences, §6](../113-command-registration/consequences.md#6-follow-ups) list them.
