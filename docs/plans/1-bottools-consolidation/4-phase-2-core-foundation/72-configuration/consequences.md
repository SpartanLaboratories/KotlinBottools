# Configuration reader, Secret and BotConfig: consequences

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#72](https://github.com/SpartanLaboratories/KotlinBottools/issues/72),
  *"Phase 2 · 9 — Configuration reader, Secret and BotConfig"*, a sub-issue of
  [#4](https://github.com/SpartanLaboratories/KotlinBottools/issues/4).
- **What this document is:** what the change does to its surroundings and what it leaves behind:
  - the published artifacts;
  - the blast radius in this repository, on GitHub and in the documents;
  - adoption;
  - the sibling units and the neighbouring issues;
  - the known gaps, and the outcome of the plan's assumptions;
  - the follow-ups.

  It is written with the plan and brought up to date once the change is built.
- **Related:**
  - [`plan.md`](plan.md): the change, file by file;
  - [`final-implementation.md`](final-implementation.md): the change as built, and what it measured;
  - the phase design, [`../architecture.md`](../architecture.md#79-configuration), §7.9 and §7.10, unit `configuration`
    ([§13.1](../architecture.md#131-the-units), row 9);
  - the phase's findings on the reader, [`../research/configuration-reader.md`](../research/configuration-reader.md);
  - the consequences of the two units this change builds on,
    [`../67-text-codecs/consequences.md`](../67-text-codecs/consequences.md) and
    [`../68-logging-events/consequences.md`](../68-logging-events/consequences.md);
  - the phase's [`../consequences.md`](../consequences.md).

---

## 1. Published artifacts

None. Nothing is published and no version moves: the modules stay at `1.0.0-SNAPSHOT`.

- **`bottools-core`'s public API** gains a package, `com.spartanlabs.bottools.config`, in two tiers
  ([plan §5.1](plan.md#51-shape)). `Secret`, the failure, `BotConfig` with its builder and `load`, and its value types are
  Stable Core. The reader below them is behind `@ExperimentalBotToolsApi`, and so is `CoreEvents`, which joins the package
  `logging`. The ABI dump, `bottools-core/api/bottools-core.api`, grows from 631 to 769 lines, and no line of it changes. It
  holds the Stable part alone ([plan §6.15](plan.md#615-the-abi-dump-and-the-version)).
- **What the artifact asks of a consumer.** No new dependency. `BotConfig.load` needs no opt-in; an application that
  declares keys of its own opts in to the reader.
- **The other artifacts are unchanged,** except the umbrella's sources and javadoc jars, which gain the new files and
  declarations.
- **What is fixed for good from the first release** ([plan §9](plan.md#9-risks-and-edge-cases)): the twelve keys, how a key's
  name becomes a variable and a property, which place wins, the problems that `load` reports, and the names of the package
  and of its Stable classes. The cases of `ShardTotal`, `ShardSelection` and `CommandRegistration` belong to it: a new case
  breaks a `when` that lists them all.

---

## 2. Blast radius

### 2.1 This repository

- **`bottools-core`** ([plan §6](plan.md#6-file-by-file-changes)):
  - 24 new main files, 23 in the new package and `CoreEvents.kt` in `logging`. No main file that exists changes;
  - the regenerated dump;
  - 15 new test classes, one support file, and one changed test class, `LoggingSurfaceTest`, whose list of types gains
    `CoreEvents`.
- **The library logs its first events.** A read of a configuration writes one record at INFO and one at WARN for each
  unknown name ([plan §5.10](plan.md#510-events-and-the-operators-table)), from the logger
  `com.spartanlabs.bottools.config.ConfigSchema`. So the first line that kotlin-logging prints to standard output, which the
  README describes, appears when a bot reads its configuration.
- **What `:bottools-core:check` gains:** the cases of those classes, none of them heavy.
  [`final-implementation.md` §3](final-implementation.md#3-measurements) has the number of tests before and after, and what
  the new ones cost.
- **The module's test tasks take three things they did not** ([plan §6.11](plan.md#611-the-build-file)): the root folder as a
  system property, `docs/logging-events.md` as an input, and a variable in the tests' environment. An edit of the table
  therefore runs core's tests again.
- **The rest of the build is unchanged:** no dependency, catalog entry or detekt configuration moves. `build-logic` does not
  change either, but its `RootScriptsAgreementGatingTest` reads the changed build file, so it runs with this change
  ([plan §8.8](plan.md#88-what-to-run)).
- **A new event in `CoreEvents` brings two things with it,** its row in `docs/logging-events.md` and a record of it in
  `LoggingEventsTableGatingTest`. Without either, that test fails. CONTRIBUTING names the table and the test.
- **No other module changes.** The root API reference gains the page of the package `config`.
- **Documentation:** the new `docs/logging-events.md`; `README.md` (a section on configuring a bot, what `bottools-core`
  holds, and the logging section, which no longer says that the library logs nothing); `CHANGELOG.md` (`[Unreleased]`, two
  bullets under Added); `CONTRIBUTING.md` (the rule on named events and the `bottools-core` row of the module table), as
  [plan §6.13](plan.md#613-readme-changelog-and-contributing) sets out.

### 2.2 GitHub

- **CI.** The jobs are the same. The build job's `./gradlew build` runs the new tests and the dump check, and the Dokka job
  renders the page of the new package.
- **The project site.** Its next deployment, on the merge to `main`, carries that page in the aggregated reference. The
  table of events is not part of the site. It is read on GitHub, where the README links it.
- **What stops waiting.** This is the last of the nine sub-issues of #4, and it meets the second of that issue's two
  acceptance criteria. The bot runtime (#7) then waits for the command model (#5) only.
- Nothing else on GitHub changes: no workflow, label, setting or release.

### 2.3 Documents and boards

- **The phase design's [§7.9](../architecture.md#79-configuration) carries a dated note of 2026-12-25**
  ([plan §6.14](plan.md#614-the-dated-note-in-the-phase-design)) on ten points. On nine the configuration settles more than
  the section says, or, for the range of the four timeouts, something narrower. On the tenth it leaves something out: the
  section has the KDoc of `Secret` name its comparison, and the KDoc does not
  ([as built](final-implementation.md#the-kdoc-says-more-than-the-plans-text)).
- **The consequences of #67 and #68** each carry a dated note of 2026-12-25 at the follow-up they left to this change
  ([#67, §6](../67-text-codecs/consequences.md#6-follow-ups), [#68, §6](../68-logging-events/consequences.md#6-follow-ups)).
- **The phase's own [`consequences.md`](../consequences.md#4-sibling-units-and-neighbouring-issues)** links this document in
  its §4.
- **The phase research on the reader** stays as written.
- **The state boards** under `docs/dashboards/` are regenerated from the code when the work lands.
- **The work boards** of this issue and of the issues above it (#4, #1) record the change; they are generated.

---

## 3. Adoption

- **In scope, with this change:** nothing. No built module reads a configuration, a token or a variable of its environment
  in main code ([architecture §9.2](../architecture.md#92-adoption-verdicts)).
- **A follow-up for a file under the unbuilt `legacy/`,** as the phase design's §9.2 gives it: `Bot.kt` reads its token from
  `key.txt` (`legacy/src/main/kotlin/bottools/main/Bot.kt:65`). The bot runtime (#7) takes a `BotConfig` in its place. The
  file does not change; it leaves with the folder in Phase 17 (#16).
- **Later adopters** are the bot runtime and the applications ([§4](#4-sibling-units-and-neighbouring-issues)).

---

## 4. Sibling units and neighbouring issues

What the change takes from other units, and what it provides to them, is in
[plan §11](plan.md#11-interfaces-with-sibling-units), signature by signature.

**The units of this phase** that this change meets ([architecture §13.1](../architecture.md#131-the-units)), all landed:

- **#64 `failure-foundations`.** `ConfigFailure` extends its `BotToolsException`, and a parser's `ValueFormatException` gives
  a problem its wording. The reader turns a failure into a problem and passes none on inside another, so it is not the
  second call site that `mapFailure` waits for
  ([its consequences, §6](../64-failure-foundations/consequences.md#6-follow-ups)).
- **#66 `ids-and-names`.** The registration in one guild holds a `GuildId`.
- **#67 `text-codecs`.** A key holds a `TextParser`, so a key and a setting of one type read the same spellings. What
  [its consequences, §4](../67-text-codecs/consequences.md#4-sibling-units-and-neighbouring-issues) leave to the reader is
  built as they say: a parser that throws becomes a problem of its key, and an unset or blank value never reaches a parser.
- **#68 `logging-events`.** `CoreEvents` is the first catalogue that holds names, and the reader is the first main code that
  logs through `EventLog`. With it come the table of events, the test that compares the table with the code and the privacy
  test, which [its consequences, §4](../68-logging-events/consequences.md#4-sibling-units-and-neighbouring-issues) leave to
  this unit.
- **#65 `test-fixtures-packaging`, #69 `storage-keyed-stores`, #70 `typed-settings`** and
  **#71 `storage-subscriptions-and-erasure`** provide nothing to this change. It regenerates the ABI dump and edits
  `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` on top of theirs.

**Neighbouring issues:**

- **The phase (#4)** has no unit left after this one.
- **The bot runtime (#7)** is the first code that uses a `BotConfig`. It also measures the four timeouts, and adds its own
  events to `CoreEvents`, each with what [§2.1](#21-this-repository) says a new event brings.
- **MagicBot's skeleton (MagicBot#2)** is the first application expected to build against the reader. It waits for the
  storage (#6), the runtime (#7) and the HTTP call surface (#8) as well.
- **The command model (#5)** and **the SQLite storage (#6)** need nothing from this change.
- **The release (#16)** is where the keys and the rules that [§1](#1-published-artifacts) lists become fixed.
- **Published test fixtures (#17).** This change adds nothing to core's test fixtures.
- **The list codec's defect (#91)** does no harm to a configuration. It shows when a parsed list is encoded, and the reader
  encodes nothing.

  > **Dated note, 2026-12-27.** Closed by `list-codec` (#91), fixed on the branch `fix/issue-91-list-codec`
  > ([its as-built record](../67-text-codecs/91-list-codec/final-implementation.md#the-code)). The list codec's `parse`
  > now fails an item that its element codec stores as the empty text or refuses to encode, so a key read through such a
  > list codec has a problem for that text where it took a value.
- **#58** asks that imports be grouped as the organisation's Commenting page sets out; the new files group theirs that way.
- **WebTools** is unchanged.

---

## 5. Known gaps

- **A name under the prefix is logged as it was found.** If an operator glues a value to a mistyped name, the value is in
  the log ([plan §9](plan.md#9-risks-and-edge-cases)).
- **An application can still show its own secret.** A parser that puts the text in its phrase, or a type of its own that
  prints what it holds, is outside what `Secret` protects. The KDoc says so and nothing checks it.
- **A secret stays in memory** until its `Secret` is collected, and a secret file is read whole, whatever its size
  ([plan §4](plan.md#no-limit-on-a-secret-file-and-no-wiping)).
- **An application's key can meet a key that a later release adds.** The README and the KDoc advise a namespace of the
  application's own, and nothing enforces it ([plan §9](plan.md#9-risks-and-edge-cases)).
- **A process that reads one prefix with two schemas** is warned, in each read, of the keys of the other. `BotConfig.load`
  beside a schema of the application's own is such a case. The README shows the one read that avoids it.
- **On Windows a variable counts letter for letter,** although Windows itself ignores case. A variable set in lower case is
  reported as missing, and a warning names the spelling that was found ([plan §9](plan.md#9-risks-and-edge-cases)).
- **A list in `config.loaded` ends at 4096 code points,** so a very large schema is not listed whole.
- **The table of events is held to the code for its names, levels and fields only.** When an event is logged and what a
  field means are prose, which no test reads.
- **How the README, the table and the API reference read** is not tested
  ([plan §8.9](plan.md#89-what-is-not-automated)), and no test compiles their code examples. The examples compiled once, by
  hand ([`final-implementation.md` §3.3](final-implementation.md#33-what-was-tried-by-hand)).

**The plan's assumptions** ([plan §3](plan.md#3-assumptions)), as the build left them, each with what settles it:

| Assumption | Outcome |
|---|---|
| The timeouts' defaults suit a bot until the runtime measures them | Open until the bot runtime (#7) measures them |
| No bot needs a timeout below 1 ms or above 1 day | Open: no bot reads a configuration yet. It is settled as the first ones do |
| A secret file is small UTF-8 text that the process can read when it starts | Open: no bot is deployed on the library yet. It is settled as MagicBot is |
| A process reads one prefix once, with one schema | Open until an application reads keys of its own (MagicBot#2) |
| An application builds against the reader before `1.0.0` | Open until MagicBot#2 builds against it. If none does, the reader ships Experimental |

**The phase design's assumptions** ([architecture §3](../architecture.md#3-assumptions)): three bear on this unit. Two are
the first and the last of the table above. The third is that KT-92303's trigger is limited to `suspend inline` functions
that return `Result` and that the library publishes none. The change publishes none: no function of it is `suspend`, and no
public one is `inline`.

---

## 6. Follow-ups

**Left by this change** ([plan §4](plan.md#4-non-goals) and [§12](plan.md#12-sequencing-and-follow-ups)), each open, with
its owner:

- **What a bot does with its configuration,** and the measuring of the four timeouts: the bot runtime (#7).
- **Printing the problems and choosing the exit code:** each application, MagicBot#2 first.
- **The graduation of the reader and of the events** from Experimental, recorded in the changelog: a follow-up of
  [the phase](../consequences.md#6-follow-ups). It adds the reader and `CoreEvents` to the ABI dump.
- **Three that other units left stay open.** This change meets none of their conditions:
  - the uniqueness test of event names, as [#68 leaves it](../68-logging-events/consequences.md#6-follow-ups): the unit that
    adds the second catalogue;
  - the move of the event-capture helper to core's test fixtures, as
    [#68 leaves it](../68-logging-events/consequences.md#6-follow-ups): the first module outside core that asserts an event;
  - `mapFailure`, as [#64 leaves it](../64-failure-foundations/consequences.md#6-follow-ups): the change that brings the
    second call site.
- **The dump on Kotlin 2.5.0.** It is regenerated if the move changes a generated name. The move is a follow-up of
  [the build skeleton](../../3-phase-1-build-skeleton/consequences.md#6-follow-ups), due before the first release.
