# Ids and validated names: as built

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#66](https://github.com/SpartanLaboratories/KotlinBottools/issues/66),
  *"Phase 2 · 3 — Ids and validated names"*, a sub-issue of
  [#4](https://github.com/SpartanLaboratories/KotlinBottools/issues/4).
- **Plan:** [`plan.md`](plan.md). **Parent design:** unit `ids-and-names` of [`../architecture.md`](../architecture.md)
  (§13.1, row 3), with the systems it implements in [§7.3](../architecture.md#73-ids-and-names) and that section's dated
  note of 2026-12-22, on an id's refusal of `0` and on when an owner constant fails.
- **Consequences:** [`consequences.md`](consequences.md) holds what the change leaves behind: the known gaps, the outcome
  of the assumptions, and the follow-ups.
- **Research:** the phase's [`../research/README.md`](../research/README.md), with its findings on the names,
  [`../research/settings-and-names.md`](../research/settings-and-names.md), and on the binary surface,
  [`../research/implementation-opt-in-and-binary-surface.md`](../research/implementation-opt-in-and-binary-surface.md).
- **What this document is:** what the change built and what it measured on its branch,
  `feat/issue-66-ids-and-validated-names`, before the landing. Each part names the plan sections it is built to.

---

## 1. What was built

Everything below is at version `1.0.0-SNAPSHOT`, in `bottools-core`, package `com.spartanlabs.bottools.id`. Nothing is
published, tagged or released, and no other module changes.

- **The grammar** ([plan §6.3](plan.md#63-the-grammar)),
  `bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/NameSyntax.kt`: `internal object NameSyntax` with
  `NAME_MAX_LENGTH` (`64`), `isValid`, `expected`, `requireValid` and the inline `parse`, with the plan's signatures.
  `isValid` compares the length with the bound before it reads a character, then folds the text through four states,
  `SegmentStart`, `InSegment`, `AfterUnderscore` and `Rejected`, of which `InSegment` alone accepts; it admits the ASCII
  ranges `a` to `z` and `0` to `9`, `_` and `.`, and nothing else. `expected` is the plan's phrase with the bound in it,
  `requireValid` throws `IllegalArgumentException` with `The name is not valid: expected <phrase>`, and `parse` gives
  `Result.success(make(text))` or `Result.failure(ValueFormatException(expected(maxLength)))`. The object's KDoc states
  the grammar as `[a-z][a-z0-9]*(_[a-z0-9]+)*` joined by `.`, and every member, the private ones included, has KDoc.
- **The five ids** ([plan §6.1](plan.md#61-the-five-ids)), `GuildId.kt`, `UserId.kt`, `ChannelId.kt`, `RoleId.kt` and
  `MessageId.kt`: each `@JvmInline public value class X(public val value: Long)` whose `init` throws
  `IllegalArgumentException` for `0` with the message `A GuildId is never 0`, each naming its own type, and whose
  `toString()` is `value.toULong().toString()`. No id has a companion, a `parse` or a natural order. Each class KDoc names
  its own JDA call (`Guild.getIdLong()`, `User.getIdLong()`, `Channel.getIdLong()`, `Role.getIdLong()`,
  `Message.getIdLong()`) and its conversion both ways, such as `GuildId(guild.idLong)` and `guildId.value`.
- **The six names** ([plan §6.2](plan.md#62-the-six-names), [§6.4](plan.md#64-the-constructor-and-parse)),
  `SubscriptionKind.kt`, `GameId.kt`, `AccountKind.kt`, `PluginId.kt`, `JobId.kt` and `SettingKey.kt`: each
  `@JvmInline public value class X(public val value: String) : Comparable<X>` whose `init` calls
  `NameSyntax.requireValid(value, NameSyntax.NAME_MAX_LENGTH)`, with `compareTo` as `value.compareTo(other.value)`,
  `toString()` as `value`, and a `public companion object` holding
  `public fun parse(text: String): Result<X> = NameSyntax.parse(text, NameSyntax.NAME_MAX_LENGTH) { X(it) }`. Their KDoc
  examples are, in that order, `dota2.matches`, `dota2`, `steam`, `reactionroles`, `dota2.poll_matches` and
  `reactionroles.default_role`, and each companion's sample constant is the matching one (`Dota2Matches`, `Dota2`, `Steam`,
  `ReactionRoles`, `Dota2PollMatches`, `DefaultRole`). The KDoc's wording is in
  [§4.3](#43-the-documentation-comments-are-worded-beyond-the-plans-text).
- **The dump** ([plan §6.6](plan.md#66-the-abi-dump-and-the-version)), `bottools-core/api/bottools-core.api`, regenerated
  by `apiDump`: 202 lines added and none removed, between the `failure` and the `result` entries. They hold the eleven
  classes, each `public final`, and the six classes `X$Companion`:
  - each id has the value class's members over `J` (`box-impl`, `unbox-impl`, `constructor-impl`, the three `equals`, the
    two `hashCode`, the two `toString` and `getValue ()J`), and no `Companion` field and no `parse`;
  - each name implements `java/lang/Comparable` and has the same members over `Ljava/lang/String;`, a `Companion` field,
    the bridge `compareTo (Ljava/lang/Object;)I` and a mangled `compareTo`, instance and static, whose suffix is the
    class's own (`compareTo-VPrk5Yo` for `GameId`, `compareTo-dZz2_k4` for `AccountKind`);
  - each companion holds `parse-IoAF18A (Ljava/lang/String;)Ljava/lang/Object;`, with the same suffix in all six.

  No line names `NameSyntax`.
- **The tests** ([plan §8](plan.md#8-the-tests)), under `bottools-core/src/test/kotlin/com/spartanlabs/testing/`, each in
  the package of its set and in a folder `bottools/id/`:
  - the shared tables `IdKind` and `NameKind`, in `com.spartanlabs.testing.support.bottools.id`, each with the plan's
    constructor parameters and an `ALL` that names every type of its family once
    ([§4.2](#42-the-shared-tables-print-their-types-name));
  - gating: `IdsGatingTest` and `NamesGatingTest`;
  - component: `IdsTest`, `NameConstructorTest`, `NameParseTest`, `NameComparisonTest` and `NameConstantTest`;
  - deterministic: `NameSyntaxDeterministicTest`, which reads the nine tables of plan §8.2 through the validator,
    `NamesDeterministicTest` and `IdsDeterministicTest`;
  - integration: `IdsJdaIntegrationTest`, against JDA 6.7.0's `ISnowflake`
    ([§4.1](#41-the-integration-test-builds-its-isnowflake-as-a-lambda));
  - nonfunctional: `NamesNonFunctionalTest`, whose companion holds the plan's six constants (`BATCH` 10,000,
    `WARM_UP_ROUNDS` 20, `MEASURED_ROUNDS` 30, `MAX_RATIO` 20, `BOUNDARY` 65, `HUGE` 1,000,000) and three more for the
    plan's other figures, `MAX_MESSAGE_LENGTH` 300, `THREADS` 8 and `CALLS_PER_THREAD` 10,000.
- **The documents** ([plan §6.5](plan.md#65-readme-changelog-and-contributing)): `README.md`'s sentence on what
  `bottools-core` holds today ends with the five snowflake ids and the six validated names; `CHANGELOG.md` has one bullet
  under `[Unreleased]`, Added, after the test-fixtures bullet; `CONTRIBUTING.md`'s `bottools-core` row reads "the
  stability markers; the failure base and the `Result` helpers; the snowflake ids and the validated names".
- **The commits:** the plan's three ([plan §10](plan.md#10-version-control)) are made as it sets them out, in its order:
  `feat(core): add the snowflake ids and the validated names`, with the plan;
  `test(core): pin the robustness of the names' parse`; and
  `docs: record the ids and names in the README, CHANGELOG and CONTRIBUTING`, with this folder's two other documents.
  The documentation comments as [§4.3](#43-the-documentation-comments-are-worded-beyond-the-plans-text) gives them, and
  the line comments and region markers of the test classes, were last edited after the three and are in none of them;
  they change no signature, no behaviour and no assertion.

---

## 2. Acceptance

| Acceptance criterion ([plan §1](plan.md#1-requirements)) | Result |
|---|---|
| `./gradlew :bottools-core:check` passes: detekt (`MagicNumber` in main sources and `MaxLineLength` 120 for code lines included), `apiCheck` against the regenerated dump, and Dokka with `reportUndocumented` and `failOnWarning` | Met on the final tree ([§3.1](#31-the-verification-runs)) |
| Each of the eleven types is exercised by name in the gating, component and deterministic sets (the ids in the integration set too, the names in the nonfunctional set), and each set's own task runs its new classes | Met: in each of those sets the classes of the ids and of the names iterate `IdKind.ALL` or `NameKind.ALL`, which name every type once, and the component test `NameConstantTest` names the six companions itself; each set's task wrote a result file for each of its new classes ([§3.2](#32-the-tests-that-ran)) |
| Every id rejects `0` and accepts `Long.MIN_VALUE`, `-1`, `1` and `Long.MAX_VALUE`; an id's `toString()` equals the `getId()` of a JDA `ISnowflake` holding the same `Long` | Met: the component test `IdsTest` and the deterministic test `IdsDeterministicTest` for the values, and the integration test `IdsJdaIntegrationTest` for the print, over `1`, a real snowflake, `Long.MAX_VALUE`, `Long.MIN_VALUE`, `-1` and `-2` |
| Every name accepts the grammar's text and fails `parse` with `ValueFormatException` for everything else, with one `expected` phrase across the six, and no message, `expected` or `toString()` of any failure holds the input | Met: the component tests `NameParseTest` and `NameConstructorTest`, the deterministic test `NamesDeterministicTest`, and the nonfunctional test `NamesNonFunctionalTest`, whose sentinel inputs appear in no message, `expected` or `toString()`, in either case |
| The grammar's table of boundaries (64 and 65 characters with the dots counted, empty text, empty segments, a leading digit, underscores, upper case, non-ASCII look-alikes, whitespace) is pinned through the internal validator | Met: the deterministic test `NameSyntaxDeterministicTest`, one case for each table of plan §8.2, whitespace in its table of other ASCII |

---

## 3. Measurements

### 3.1 The verification runs

The commands of [plan §8.7](plan.md#87-what-to-run-r-1025), run on the branch. Every one passed.

| Command | Result |
|---|---|
| `./gradlew :bottools-core:check` | passes on the final tree: `bottools-core`'s `test` task ran 139 tests in 29 classes, the 49 tests of the twelve new classes among them, with no failure and no skip; `apiCheck`; `detekt`, `detektMain` and `detektTest`; Dokka; and the four checks of what is published |
| `./gradlew :bottools-core:apiDump`, then `git diff bottools-core/api/` | the dump of [§1](#1-what-was-built); on the final tree the dump `apiCheck` generates equals the committed one |
| `./gradlew :bottools-core:gatingTest :bottools-core:componentTest :bottools-core:deterministicTest :bottools-core:integrationTest :bottools-core:nonfunctionalTest` | passes; each set's results hold a file for each of its new classes: gating 2, component 5, deterministic 3, integration 1, nonfunctional 1 ([§3.2](#32-the-tests-that-ran)) |
| `./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate` | passes: the umbrella's sources jar holds the 18 source files of `bottools-core`, the twelve new ones among them, and its javadoc jar the module's pages; the root aggregate has the `id` package page |
| `./gradlew :bottools-data-sqlite:compileTestKotlin :bottools-stats:compileTestKotlin` | passes |

The documentation comments of [§4.3](#43-the-documentation-comments-are-worded-beyond-the-plans-text) and the comments of
the test classes were last edited after the set tasks, the umbrella's checks and the two compilations; they add no file
and change no signature. `check` and the root aggregate ran on the final tree.

Not run, as plan §8.7 sets out: the tests of `bottools-data-sqlite` and `bottools-stats`, and `build-logic`'s tests.

### 3.2 The tests that ran

Every test of every class below passed, and none was skipped. The number of tests each class's result file reports is
given, and it equals the number the class declares. Each set's own task ran its classes, and the final `check` ran all
twelve again in `bottools-core`'s `test` task, which runs every set.

| Set | Classes |
|---|---|
| gating | `IdsGatingTest` (1), `NamesGatingTest` (1) |
| component | `IdsTest` (6), `NameConstructorTest` (5), `NameParseTest` (7), `NameComparisonTest` (5), `NameConstantTest` (1) |
| deterministic | `NameSyntaxDeterministicTest` (12), `NamesDeterministicTest` (3), `IdsDeterministicTest` (3) |
| integration | `IdsJdaIntegrationTest` (1) |
| nonfunctional | `NamesNonFunctionalTest` (4) |

### 3.3 The cost of an oversized input

The nonfunctional case `an oversized input costs the same as one just past the bound` passed in both runs: for each of
the six names, the minimum of 30 measured rounds of 10,000 `parse` calls on a text of 1,000,000 characters was at most 20
times the minimum on a text of 65. The case took 0.25 seconds in its set's task and 0.27 in the final `check`, and the
class 0.47 and 0.45. A passing run prints no figure: the two minima and their ratio are in the failure message alone.

### 3.4 The API reference

In `bottools-core`'s own reference and in the root aggregate, both generated from the final tree:

- the package `com.spartanlabs.bottools.id` has its page beside `annotation`, `failure` and `result`, with a page for each
  of the eleven classes and one for each of the six companions;
- each companion's page holds the KDoc's sample, the constant with a getter and its use, as one Kotlin code block
  (`public val GameId.Companion.Dota2: GameId get() = GameId("dota2")` and `GameId.Dota2`, and the matching constant of
  each of the other five);
- Dokka reports no undocumented declaration and no broken link: the module's `dokkaGeneratePublicationHtml` is part of
  `check`, and neither the module's log nor the aggregate's holds a warning.

---

## 4. Deviations from the plan

### 4.1 The integration test builds its `ISnowflake` as a lambda

- **Departs from:** [`plan.md` §8.4](plan.md#84-integration-set), `IdsJdaIntegrationTest`, which implements JDA's
  `ISnowflake` with one method, `override fun getIdLong(): Long`.
- **As built:** the test builds each snowflake as `ISnowflake { idLong }`, a SAM conversion that implements the same one
  method. `getId()` and `getTimeCreated()` stay JDA's own defaults, and the test asserts the plan's equalities.
- **Reasoning:** `ISnowflake` is a Java interface with one abstract method, and detekt's `ObjectLiteralToLambda`, active by
  default and in test sources too, reports an object literal that implements such an interface. The lambda is the same
  implementation in the form the rule accepts.
- **What that part of the plan was based on:** JDA 6.7.0's `ISnowflake`, whose one abstract method is `getIdLong()` and
  whose `getId()` is `Long.toUnsignedString(getIdLong())`
  ([plan §2.2](plan.md#22-outside-world-facts-this-unit-rests-on), from
  [`ISnowflake.java`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/entities/ISnowflake.java)
  at `v6.7.0`).

### 4.2 The shared tables print their type's name

- **Departs from:** [`plan.md` §8](plan.md#8-the-tests), Shared support, which gives `IdKind` and `NameKind` their
  constructor parameters and `ALL`, and no other member.
- **As built:** each also overrides `toString()` to return `typeName`.
- **Reasoning:** the tests that iterate `ALL` put the row in their assertion messages, as `"$kind of $idLong"` does, so a
  failing assertion names the type its row belongs to.
- **What that part of the plan was based on:** nothing outside the plan: the two tables are its own way of covering every
  type by name.

### 4.3 The documentation comments are worded beyond the plan's text

- **Departs from:** [`plan.md` §6.1](plan.md#61-the-five-ids) and [§6.2](plan.md#62-the-six-names), which give the KDoc
  of `GuildId` and `GameId` as the pattern of the five ids and the six names and say who gives each name its values; and
  [§6.3](plan.md#63-the-grammar), which gives one line of KDoc for each member of `NameSyntax`.
- **As built:**
  - the ids' last paragraph is one sentence, "code that turns text or stored data into an id maps a `0` to the absence it
    stands for before it constructs one", where the plan adds that a value class's check runs only through its
    constructor;
  - the names' paragraph on the two ways in says that data "enters only through [parse]" and that "The grammar is
    guaranteed for values made by those two; one made around them, by reflection, a mock or generated code, is
    unchecked", where the plan says how reflection, a mock or generated code skips the check;
  - the names' grammar paragraph ends at "never tighten"; the reason, that a stored name that no longer parses is
    unreadable, is in `NameSyntax`'s KDoc alone;
  - who gives a name its values is said as a role: "Whichever module keeps stats by game gives games their values", by
    account for `AccountKind`, the module that hosts plugins for `PluginId` and the one that schedules jobs for `JobId`,
    where the plan names the stats framework, the plugin host and the job runner. Each companion's KDoc opens "The owner
    of a GameId defines its constants here", its own type named, and puts a constant "in the module that owns the value";
  - the `@property value` of `SubscriptionKind`, `JobId` and `SettingKey` calls the owner prefix "a convention of the
    owning modules that the grammar does not check", where the plan has "a convention the runtime's registry can check
    and the grammar does not";
  - `compareTo`'s KDoc says that for the grammar's text the order "is also the order of the text's UTF-8 bytes, so a
    store that sorts names by their bytes sorts them the same way", where the plan names the storage ports;
  - `parse`'s KDoc says "The call is pure: it holds no state and may be called from any thread concurrently." in place of
    the plan's comparison with the standard library's `parse`, which throws; its first line still says that it returns a
    `Result` and never throws;
  - `NAME_MAX_LENGTH` is "the bound of the six names of this package and of any caller that passes it", and the object's
    KDoc names its callers the same way, where the plan names `EventName`;
  - every function's KDoc carries its `@param`, `@return` and `@throws` lines beside the plan's first line, the ids' and
    the names' `toString` and the names' `compareTo` included.
- **Reasoning:** a type's reference states what the type guarantees in this release. The stats framework, the plugin
  host, the job runner, the registry, the storage ports and `EventName` come with later units and phases, so each part
  they play is said as a role a module takes, or as what the order and the call give any caller. The two ways in are
  worded as the guarantee they carry, with a value made around them named as unchecked; that `parse` is safe from any
  thread is part of its contract; and why the grammar never tightens is a fact of the grammar, stated once beside it.
  The tags are the level-1 documentation's that [plan §7](plan.md#7-documentation-impact) lists, carried to every
  function.
- **What that part of the plan was based on:** the phase design's [§7.3](../architecture.md#73-ids-and-names), which gives
  the two ways in and names the stats framework, the plugin host and the job runner as the modules that give `GameId`,
  `AccountKind`, `PluginId` and `JobId` their values; and the phase research on the names
  ([`settings-and-names.md` F4](../research/settings-and-names.md#f4-names-value-classes-over-validated-text)), on the
  check a value made around the constructor skips, on the owner prefix the registry can verify, and on the first line of
  `parse`'s KDoc.
