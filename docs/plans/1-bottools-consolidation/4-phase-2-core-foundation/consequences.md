# Phase 2 — Core foundation: consequences

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#4](https://github.com/SpartanLaboratories/KotlinBottools/issues/4),
  *"Phase 2 — Core foundation: ids, failures, settings, storage ports and configuration"*, a sub-issue of
  [#1](https://github.com/SpartanLaboratories/KotlinBottools/issues/1).
- **What this document is:** what the phase does to its surroundings and what it leaves behind, at the level of its systems:
  - the published artifacts;
  - the blast radius in this repository, on GitHub and in the documents;
  - adoption;
  - the units, the later phases and the neighbouring issues;
  - the known gaps;
  - the follow-ups.

  It is written with the design and brought up to date as the units land. Each unit's own consequences hold the detail of
  its change.
- **Related:**
  - [`architecture.md`](architecture.md): the systems design and its units (§13);
  - [`research/README.md`](research/README.md): the evidence;
  - the parent design, [`../architecture.md`](../architecture.md#14-decomposition), unit `core-foundation` (§14, unit 2), with
    its dated notes of 2026-12-06; the roadmap, [`../roadmap.md`](../roadmap.md#phase-2--core-foundation), with its note under
    Phase 2;
  - the parent [`../consequences.md`](../consequences.md).

---

## 1. Published artifacts

None. Nothing is published and no version moves: the modules stay at `1.0.0-SNAPSHOT`
([architecture §1.1](architecture.md#11-what-the-unit-must-achieve)).

- **`bottools-core`'s public API grows with each unit,** and its ABI dump, `bottools-core/api/bottools-core.api`, with it.
  Declarations behind `@ExperimentalBotToolsApi` stay out of the dump; the gated ports stay in it
  ([architecture §9.1](architecture.md#91-what-the-new-systems-attach-to)).
- **What the artifact asks of a consumer.** `bottools-core` gains two `implementation` dependencies, kotlin-logging 8.0.7
  (`io.github.oshai:kotlin-logging-jvm`) and slf4j-api 2.0.19, which reach a consumer's runtime classpath and never its compile
  classpath. No logging backend is published. Under logback, an event's name shows in the default layout, and in a custom
  pattern only with `%kvp`, which the README says.
- **The test fixtures stay unpublished.** `bottools-core` applies `java-test-fixtures` for the port contract suite. The
  published-library convention skips the three test-fixtures variants, and a check fails when one reaches a generated `.module`
  file. Publishing them is Phase 18 (#17).
- **Names fixed for good.** Nothing is released, but later versions and operators read these names, so they are fixed before any
  release ([architecture §14](architecture.md#14-risks-at-the-systems-level)):
  - the packages and names of the five ids, which the JVM name of every port method that takes an id embeds;
  - the six stored names and their grammar, which can loosen in a later release and never tighten;
  - the setting keys, such as `reactionroles.default_role`, and the dataset names of erasure reports, such as
    `core.account_links` and `kv.<pluginId>`;
  - `BotConfig`'s twelve configuration keys and the names they map to, such as `MAGICBOT_SHUTDOWN_CANCEL_TIMEOUT` and
    `magicbot.shutdown.cancel-timeout`.

  The logging events, the event-name key `event.name` among them, are Experimental and can still change
  ([architecture §10](architecture.md#10-extension-and-stability)).

---

## 2. Blast radius

### 2.1 This repository

- **`bottools-core`.**
  - Main code in the `annotation` package, which gains the third marker, and in eight new packages: `failure`, `result`, `id`,
    `text`, `setting`, `storage`, `config` and `logging`.
  - A `testFixtures` source set holding the contract suite, in `com.spartanlabs.testing.support.bottools.storage`, a package
    no test-set task selects.
  - Tests by set and package, under `com.spartanlabs.testing.<set>.bottools`.
- **`bottools-data-sqlite`** gains its first test source: the cross-module guard of the `Result` helpers and
  `suspendCatching`, in its integration set. Its main code stays empty until Phase 4 (#6).
- **`build-logic`:**
  - `bottools.published-library` skips the test-fixtures variants and gains the check on generated `.module` files, joined to
    `check`, each proved on a sample project as the existing gates are;
  - `bottools.kotlin-library` declares logback as `testImplementation` instead of `testRuntimeOnly`;
  - the detekt convention's integration test gains the `ensureActive`-first shape `suspendCatching` ships, as an accepted
    fixture, and a broken variant, as a reported one.
- **`config/detekt/detekt.yml`** excludes `testFixtures` sources from the rules test code trips, and holds the two source
  guards where detekt 2.0.0-alpha.6 offers the rules; otherwise the guards are tests over the sources
  ([architecture §3](architecture.md#3-assumptions)):
  - the `java.time` types that share a name with a `kotlin.time` type stay out of core's imports;
  - library code never calls `mapCatching` or `recoverCatching`.
- **`gradle/libs.versions.toml`** gains three entries: `kotlinx-coroutines-test` on the coroutines version, kotlin-logging and
  slf4j-api.
- **`docs/`** gains the operator's table of logging events, which a drift test keeps equal to the code.
- **`README.md` and `CHANGELOG.md`.** Each unit records what it adds, and the README gains the `%kvp` note.
- **New guards,** which every later change meets:
  - the component test that reads each gated type's class bytes for its gate, which the ABI dump does not record;
  - the cross-module guard, on every change of Kotlin version;
  - the uniqueness test of event names across catalogues, and the drift test of the operator's table;
  - the canary test, which fails when a configuration's secret reaches a captured log record;
  - the check that no test-fixtures variant reaches a publication;
  - the two source guards.

### 2.2 GitHub

- **Nine sub-issues of #4,** in the landing order of §4, each with its "blocked by" links
  ([architecture §13.1](architecture.md#131-the-units)).
- **#5, #6, #7 and #8** are blocked by the units [architecture §13.2](architecture.md#132-what-the-later-phases-need) names
  instead of by #4 as a whole. #16 stays blocked by #4.
- **#4's body** has its plan-folder line, which still reads `2-<slug>`, corrected to `4-phase-2-core-foundation`, as the
  Phase 0 consequences ([§2.6](../2-phase-0-history-rewrite/consequences.md#26-documents)) ask for each phase's issue.

### 2.3 Documents and boards

- **This folder:** the design, the research and this document. Each unit's plan, as-built record and consequences go in a
  folder of its own under this one, named for its sub-issue.
- **The parent architecture** takes twelve dated notes of 2026-12-06, in §5.1, §5.3, §5.4, §7.2, §7.3, §7.5, §7.6, §7.7, §8,
  §9, §12 and §14 ([architecture §11.1](architecture.md#111-the-parent-architecture)).
- **The roadmap** takes one, under Phase 2, which also covers what Phases 3, 4, 5 and 6a wait for.
- **The earlier research** takes five: three in [`../research/bot-runtime-design.md`](../research/bot-runtime-design.md) and two in
  [`../research/sqlite-persistence-stack.md`](../research/sqlite-persistence-stack.md)
  ([architecture §11.3](architecture.md#113-the-earlier-research)).
- **The build skeleton's consequences** take one, on the §6 line that names MockK.
- **The parent consequences** gain, in §3.2, the line that links §4 here.
- **The systems registry** (`docs/dashboards/systems.json`) lists this phase under `storage` and `bot-runtime`. The design's
  other systems, the stability markers, the failure model and its helpers, the ids and names, the text codecs, the settings
  and the logging events, are parts of `bottools-core` with no entry of their own.
- **The boards** are regenerated from these documents: this issue's board, #1's tracking board and the repository's boards.

---

## 3. Adoption

The verdicts of [architecture §9.2](architecture.md#92-adoption-verdicts), for every existing file that uses a mechanism the new
systems replace or sit beside:

- **In scope, with `failure-foundations`:**
  - the detekt convention's integration test gains the `ensureActive`-first shape and a broken variant;
  - the marker tests gain a third of their kind, for `ExperimentalForInheritanceBotToolsApi`.
- **No change:** the two linkage tests. Neither catches an exception around a suspend call nor logs; the cross-module guard
  follows their package and set.
- **Follow-ups in later phases,** for files under the unbuilt `legacy/`, which leave with it in Phase 17 (#16):
  - `Bot.kt`'s token from `key.txt`: the bot runtime (#7) uses `BotConfig` and `Secret` when it replaces `Bot`;
  - `KotGDP`'s XML data access: the ports take its role, and MagicBot's legacy import
    ([SpartanLaboratories/MagicBot#4](https://github.com/SpartanLaboratories/MagicBot/issues/4)) reads the data, not the code,
    once;
  - `PropertyCommand` and `TargetablePropertyCommand`: the command model (#5) builds `property<T>(setting)` on `Setting<T>`,
    `readFormatted` and `writeParsed`, and the per-user variant on `PluginKvStore` with the same `TextCodec`.
- **No built module** holds a call site that could adopt a new system today: the four other feature modules have no main code.
- **MagicBot** ([SpartanLaboratories/MagicBot#2](https://github.com/SpartanLaboratories/MagicBot/issues/2), its skeleton)
  reads its configuration through the reader: it declares its own keys in a `ConfigSchema`, combines it with
  `BotConfig.keys` and reads both under the prefix `MAGICBOT` in one pass. It is the application expected to build against
  the reader first.

> **Dated note, 2026-12-28 — the command model** ([`../5-phase-3-command-model/architecture.md`](../5-phase-3-command-model/architecture.md#113-the-phase-before-this-one-and-the-roadmap-of-bottools-and-magicbot)).
> **Here:** The command model's `property<T>(setting)`. **Now:** The command model's form is `PropertyCommand<T>` and
> the five verbs. `PersonalSetting<T>` and typed access to `PluginKvStore` stand beside the four functions.

---

## 4. Sibling units and neighbouring issues

**The units of this phase,** sub-issues of #4 in landing order ([architecture §13.1](architecture.md#131-the-units)):

1. `failure-foundations`: the failure base, `ValueFormatException`, the `Result` helpers, `suspendCatching`, the inheritance
   marker, the cross-module guard and the two source guards. Blocked by none.
2. `test-fixtures-packaging`: the conventions for unpublished test fixtures, in build configuration only. Blocked by none.
3. `ids-and-names`: the five ids and the six names with their one grammar. Blocked by `failure-foundations`.
4. `text-codecs`: `TextParser`, `TextCodec` and `TextCodecs`. Blocked by `ids-and-names`.
5. `logging-events`: `EventName`, `EventCatalogue`, `EventLog` and `EventFields`, with kotlin-logging and slf4j-api on
   `bottools-core`. Blocked by `ids-and-names`.
6. `storage-keyed-stores`: the failure kinds, the settings, key-value, job-state and account-link ports, `InMemoryStorage` over
   them and their contract suite. Blocked by `test-fixtures-packaging` and `ids-and-names`.
7. `typed-settings`: `Setting<T>` and typed access to `GuildSettingStore`. Blocked by `text-codecs` and
   `storage-keyed-stores`.
8. `storage-subscriptions-and-erasure`: `SubscriptionStore`, `UserDataEraser`, the `Flow` page helpers and the completed contract
   suite. Blocked by `storage-keyed-stores`. It meets the first acceptance criterion.
9. `configuration`: `Secret`, the reader, `BotConfig`, `CoreEvents` with its two names, the operator's table of events and the
   canary test. Blocked by `text-codecs` and `logging-events`. It meets the second acceptance criterion.

`test-fixtures-packaging` proceeds alongside `failure-foundations` and `ids-and-names`. Units 4, 5 and 6 can proceed side by
side, as can 7, 8 and 9. Two units that touch `bottools-core`'s ABI dump land one after the other, the later one regenerating
it. As each unit lands, a line here links what it leaves for the units after it.

`failure-foundations` (#64) has landed; what it leaves for the units after it is in
[its consequences, §4](64-failure-foundations/consequences.md#4-sibling-units-and-neighbouring-issues), with its known gaps,
the outcome of the design's assumptions that concern it, and its follow-ups in §5 and §6 there.

`test-fixtures-packaging` (#65) has landed; what it leaves for the units after it is in
[its consequences, §4](65-test-fixtures-packaging/consequences.md#4-sibling-units-and-neighbouring-issues), with its known
gaps, the outcome of its plan's assumptions, and its follow-ups in §5 and §6 there.

`ids-and-names` (#66) has landed; what it leaves for the units after it is in
[its consequences, §4](66-ids-and-names/consequences.md#4-sibling-units-and-neighbouring-issues), with its known gaps, the
outcome of its plan's assumptions and of the design's assumption that concerns it, and its follow-ups in §5 and §6 there.

`text-codecs` (#67) has landed; what it leaves for the units after it is in
[its consequences, §4](67-text-codecs/consequences.md#4-sibling-units-and-neighbouring-issues), with its known gaps, the
outcome of its plan's assumptions and of the design's assumption that concerns it, and its follow-ups in §5 and §6 there.

`logging-events` (#68) has landed; what it leaves for the units after it is in
[its consequences, §4](68-logging-events/consequences.md#4-sibling-units-and-neighbouring-issues), with its known gaps, the
outcome of its plan's assumptions and of the design's assumption that concerns it, and its follow-ups in §5 and §6 there.

`storage-keyed-stores` (#69) has landed; what it leaves for the units after it is in
[its consequences, §4](69-storage-keyed-stores/consequences.md#4-sibling-units-and-neighbouring-issues), with its known
gaps, the outcome of its plan's assumptions and of the design's assumption that concerns it, and its follow-ups in §5 and
§6 there.

`storage-subscriptions-and-erasure` (#71) has landed; what it leaves for the units after it is in
[its consequences, §4](71-storage-subscriptions-and-erasure/consequences.md#4-sibling-units-and-neighbouring-issues), with
its known gaps, the outcome of its plan's assumptions and of the design's assumption that concerns it, and its follow-ups
in §5 and §6 there.

`typed-settings` (#70) has landed; what it leaves for the units after it is in
[its consequences, §4](70-typed-settings/consequences.md#4-sibling-units-and-neighbouring-issues), with its known gaps, the
outcome of its plan's assumptions and of the design's assumption that concerns it, and its follow-ups in §5 and §6 there.

`configuration` (#72), the last of the nine, has landed; what it leaves for the later phases is in
[its consequences, §4](72-configuration/consequences.md#4-sibling-units-and-neighbouring-issues), with its known gaps, the
outcome of its plan's assumptions and of the design's assumptions that concern it, and its follow-ups in §5 and §6 there.

**What the later phases take from this phase** ([architecture §13.2](architecture.md#132-what-the-later-phases-need)):

- **The command model (#5),** blocked by `typed-settings` and `logging-events`:
  - `Setting<T>`, with `readFormatted` and `writeParsed` for `property<T>(setting)` and the prefix setting;
  - `TextCodec`, the settings and key-value ports, and `InMemoryStorage` for its tests;
  - the emitter, for the dispatcher's events;
  - the marker, which gates implementing `CommandContext`.
- **SQLite storage (#6),** blocked by `storage-subscriptions-and-erasure` and `logging-events`:
  - it implements the six ports with `@OptIn` on its class;
  - it runs the contract suite through `testImplementation(testFixtures(project(":bottools-core")))` in its integration set;
  - it raises and tests the kinds `InMemoryStorage` cannot reach: `Conflict`, `Busy`, `SchemaTooNew` and `Unexpected`;
  - it meets what the ports pin: a stored `next_poll_at` with its due index, each row's subject, text ordered by its UTF-8
    bytes, times in whole milliseconds, and erasure counts by dataset name.
- **The bot runtime (#7),** blocked by `configuration`, `storage-subscriptions-and-erasure` and `typed-settings`, and by #5:
  - `BotConfig`, whose intent names it maps to `GatewayIntent` constants, and whose bare prefix in servers without
    `MESSAGE_CONTENT` allowed it turns into a start-up warning and a fall back to mention mode;
  - its nine event names, which join `CoreEvents` with the code that emits them;
  - an injected wall `Clock` and monotonic `TimeSource`;
  - the registry of settings, which rejects a duplicate key;
  - job state through `recordStart`, `recordSuccess` and `recordFailure`.
- **The HTTP call surface (#8),** blocked by `failure-foundations` and `test-fixtures-packaging`:
  - `HttpFailure` extends `BotToolsException`;
  - the marker gates implementing `ApiClient`;
  - `FakeApiClient` sits in `bottools-http`'s test fixtures under the conventions `test-fixtures-packaging` lands.
- **The stats provider framework (#10)** takes `AccountKind` and `GameId` from core and keeps `AccountRef` and
  `AccountRefParser`. Its `MatchFeed` and `GameNews` helpers build keys over `(kind, target)`, and its account links are keyed
  by user and game, with `link` an upsert.
- **The reaction-roles plugin (#11)** stores its settings under `reactionroles.default_role` and
  `reactionroles.welcome_message`.
- **The admin plugin (#13)** reads and writes any `Setting<*>` in a person's text through `readFormatted` and `writeParsed`.
- **The feeds plugin (#15)** owns the `Feed` helper and its kind's constant. A denied URL is `pause`; a poll records
  `recordSuccess` or `recordFailure`.
- **The release (#16)** stays blocked by #4 as a whole.
- **Published test fixtures (#17).** Core's test fixtures hold the port contract suite, so publishing them also publishes the
  suite.
- **MagicBot's skeleton (MagicBot#2)** reads its configuration through the reader (§3).
- **MagicBot's legacy import (MagicBot#4):**
  - it writes the legacy `defaultRole` and `welcomeMessage` values under the new setting keys;
  - it builds each subscription's key through the helpers of the module that owns its kind, and stores the person the row
    is about as its subject;
  - it builds every name from data through `parse`;
  - it carries every legacy account link, two members who recorded one account included;
  - a rerun resets no cursor, because `subscribe` keeps a live row.

> **Dated note, 2026-12-26 — who takes it**
> ([the roadmap of #94, section 4](../../94-bottools-and-magicbot/architecture.md#4-non-goals-and-follow-ups)). Each
> phase takes its part when it is planned. MagicBot#2's part goes to MagicBot#1's design first. The rules for the legacy
> import are MagicBot#4's, which ends at an importer proven on made-up data.

> **Dated note, 2026-12-28 — the command model** ([`../5-phase-3-command-model/architecture.md`](../5-phase-3-command-model/architecture.md#113-the-phase-before-this-one-and-the-roadmap-of-bottools-and-magicbot)).
> **Here:** The command model's `property<T>(setting)`. **Now:** The command model's form is `PropertyCommand<T>` and
> the five verbs. `PersonalSetting<T>` and typed access to `PluginKvStore` stand beside the four functions.

**Neighbouring issues:**

- **#1** stays open; this phase is its unit 2.
- **#56** asks that the library log through kotlin-logging. `logging-events` brings the first code that logs, through
  kotlin-logging 8.0.7 behind core's emitter; the old call sites leave with `legacy/` in Phase 17 (#16).
- **#58** asks that imports be grouped as the organisation's Commenting page sets out. Each unit's new Kotlin files group
  their imports that way; #58 covers the rest.
- **#9, the WebTools adapter,** may be the first module outside core to assert a logging event (§6).
- **WebTools** is unchanged by this phase.
  [WebTools#115](https://github.com/SpartanLaboratories/WebTools/issues/115), filed during this phase's research, asks that
  its HTTP facade return a transport's `CancellationException` as a failure while the calling coroutine is still active,
  the contract `suspendCatching` takes here (§7.2 of the design).

---

## 5. Known gaps

- **The contract suite runs only inside this build** until Phase 18 (#17) publishes core's test fixtures. An implementation of
  the ports outside this repository cannot run it before then.
- **The gate is invisible to the ABI dump.** The validator records nothing of `@SubclassOptInRequired`, so the class-bytes test
  alone notices a gate removed ([architecture §7.1](architecture.md#71-stability-markers)).
- **`Secret`'s comparison** goes through `MessageDigest.isEqual`, and `Secret` promises no timing property of its own
  ([architecture §7.9](architecture.md#79-configuration)).
- **The uniqueness test of event names** sees only the catalogues on its test classpath (§6).
- **KT-92303 is open with no fix version.** The library publishes no `suspend inline` function that returns `Result`, and the
  cross-module guard runs on every change of Kotlin version ([architecture §14](architecture.md#14-risks-at-the-systems-level)).
- **`InMemoryStorage` serialises every call on one lock.** It is the reference implementation and the store of a bot that needs
  no durability; the SQLite storage is the durable one.
- **The build skeleton's accepted gaps stand:** detekt's reduced accuracy on language features that exist only from Kotlin 2.5,
  and Dokka 2.3.0's regression 4620, which the design avoids by keeping loggers top-level `private val`s and `EventCatalogue`
  free of members whose type comes from an `implementation` dependency
  ([the build skeleton's consequences, §5](../3-phase-1-build-skeleton/consequences.md#5-known-gaps)).
- **The design's assumptions** ([architecture §3](architecture.md#3-assumptions)) stay open until the unit each concerns is
  built; that unit's consequences record the outcome.

---

## 6. Follow-ups

**Left by this design,** each with its owner:

- **MockK,** at 1.14.13 or newer, is declared by the first later unit whose tests mock a collaborator. In the parent's order
  that is the command model (#5); a unit that needs no mock passes it on under the same rule. The build skeleton's
  consequences record the hand-over in a dated note on their §6.

  > **Dated note, 2026-12-26.** #5 declares it
  > ([the roadmap of #94, section 4](../../94-bottools-and-magicbot/architecture.md#4-non-goals-and-follow-ups)).
- **The event-capture helper** moves from core's test sources to core's test fixtures with the first module outside core that
  asserts an event: the SQLite storage (#6) or the WebTools adapter (#9).

  > **Dated note, 2026-12-26.** #6 moves it: it is the first module outside core that logs
  > ([the roadmap of #94, section 4](../../94-bottools-and-magicbot/architecture.md#4-non-goals-and-follow-ups)).
- **The runtime's event names** (`plugin.installed`, `intents.resolved`, `shard.ready`, `bot.ready`, `commands.registered`,
  `job.degraded`, `job.recovered`, `bot.stopped`, `bot.failed`) join `CoreEvents` with the code that emits them (#7).
- **Each module that adds an event catalogue** joins the uniqueness test and the drift test of the operator's table.

  > **Dated note, 2026-12-26.** #6 is the first of them
  > ([the roadmap of #94, section 4](../../94-bottools-and-magicbot/architecture.md#4-non-goals-and-follow-ups)).
- **Graduations,** each recorded in the changelog:
  - implementing the ports, to `@SupportedExtension`, once the SQLite storage and an application have built against them;
  - the configuration reader, once an application has built against it;
  - the logging events, once a consumer has built against them;
  - the `Flow` page helpers, once the match tracker and the feed poll use them.

  > **Dated note, 2026-12-26.** All four graduate in `ready-for-1-0-0`, once #6, #10, #15 and MagicBot#2 have built
  > against them
  > ([the roadmap of #94, section 8](../../94-bottools-and-magicbot/architecture.md#8-extension-and-stability)).
- **The Kotlin, Dokka and detekt pins** stay the build skeleton's follow-ups
  ([its consequences, §6](../3-phase-1-build-skeleton/consequences.md#6-follow-ups)).

  > **Dated note, 2026-12-26.** #89 takes them up
  > ([the roadmap of #94, section 4](../../94-bottools-and-magicbot/architecture.md#4-non-goals-and-follow-ups)).

  > **Dated note, 2026-12-27.** `library-on-the-framework` (#89) closes the first two: the build framework brings Kotlin
  > 2.5.0, and Dokka 2.3.1 with the fix of regression 4620. The tests that this phase's units name for such a move have
  > run on the new versions. detekt has moved to 2.0.0-alpha.7, and its follow-up stays open
  > ([the consequences of #89, section 6](../../89-library-on-the-framework/consequences.md#6-follow-ups)).

> **Dated note, 2026-12-26 — two follow-ups of a storage unit**
> ([the roadmap of #94, section 4](../../94-bottools-and-magicbot/architecture.md#4-non-goals-and-follow-ups)). No issue
> holds a warning for an ignored `Result` or Mermaid on the API pages, which
> [the keyed stores leave](69-storage-keyed-stores/consequences.md#6-follow-ups). Each can come in a later release
> without a break.

> **Dated note, 2026-12-28 — the command model** ([`../5-phase-3-command-model/architecture.md`](../5-phase-3-command-model/architecture.md#113-the-phase-before-this-one-and-the-roadmap-of-bottools-and-magicbot)).
> **Here:** The command model's `property<T>(setting)`. **Now:** The command model's form is `PropertyCommand<T>` and
> the five verbs. `PersonalSetting<T>` and typed access to `PluginKvStore` stand beside the four functions.
