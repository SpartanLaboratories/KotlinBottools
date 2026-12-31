# Who may run a command: the decision, the lock and the grants seam

## Association

- **Covers:**
  [SpartanLaboratories/KotlinBottools#114](https://github.com/SpartanLaboratories/KotlinBottools/issues/114),
  *"Phase 3 · 5 — Who may run a command: the decision, the lock and the grants seam"*, a sub-issue of
  [#5](https://github.com/SpartanLaboratories/KotlinBottools/issues/5), *"Phase 3 — Command model: definitions,
  validation, typed invocation, dispatch and help"*, which is a sub-issue of
  [#1](https://github.com/SpartanLaboratories/KotlinBottools/issues/1).
- **Architecture:** [`../architecture.md`](../architecture.md), unit `command-access`
  ([§13.1](../architecture.md#131-the-units), row 5), with the system it implements in
  [§7.5](../architecture.md#75-access), the refusal as data in [§7.6](../architecture.md#76-checks-and-messages), the
  packages in [§5.1](../architecture.md#51-packages), the contracts with the other units in
  [§13.2](../architecture.md#132-the-contracts-between-the-units) and the route in
  [§13.5](../architecture.md#135-the-route). [§13.3](../architecture.md#133-which-unit-meets-which-criterion) assigns
  this unit no criterion of the phase; it answers what [§1.1](../architecture.md#11-what-the-work-must-achieve) asks
  about who may run a command.
- **Research:** [`../research/command-access.md`](../research/command-access.md), above all its
  [pitfalls](../research/command-access.md#5-pitfalls--regrets) and its
  [recommendation](../research/command-access.md#6-recommendation-for-this-repo).
- **Branch:** `feat/issue-114-command-access`, cut from `main`; this plan is committed on it with the work it describes
  ([§10](#10-version-control)).
- **What this plans:** in `bottools-core`, the one internal decision of who may run a command and who may act on another
  person's value; the question to a server's grants, `AccessGrants` with `AccessRequest`; the refusal as data, `Denial`
  with four kinds; and the one mapping from a level to Discord's permission.
- **Status:** planning only.
- **Version:** unchanged, `1.0.0-SNAPSHOT`; nothing is published and no module gains a dependency.

---

## 1. Requirements

**Goals.**

1. **One place decides** who may run a command, the same in every form, from the command's access, the place, and what
   the member holds in the server. The first line that applies holds:
   1. the level is Everyone, locked or not: the command passes, anywhere;
   2. outside a server: refused, because a level exists in a server alone; the refusal names no level;
   3. the member holds Administrator: passes;
   4. the member holds the level's permission: passes;
   5. the command is locked: refused, with the level;
   6. the server's grants are asked: yes passes; no is refused with the level; a failure or an exception is refused as
      "could not be checked".
2. **What can be replaced is one question, and it only adds.** No implementation can shut an administrator out, open a
   locked command, or open anything outside a server. It is asked only about a member below the level that is asked of
   them, on a command that is not locked. The default grants nothing.
3. **A refusal carries one English text for the person refused,** a sentence or two. The exception's message is the same
   text, so a log that prints the refusal shows what the person read. An application that words refusals in another way
   or language does it by the kind's type and properties. What only an operator should read goes in the cause or in a
   property of the kind. A plugin adds kinds of its own.
4. **"Could not be checked" is a kind of its own,** apart from "not granted". It names the level needed and has the
   failure as its cause.
5. **Another person's value** is a second question ([§5.8](#58-another-persons-value)).
6. **What is registered with Discord stays exactly as it is.**

**Not part of this decision.** A server-only command that everyone may run passes it, because being server-only is a
check of its own ([#115](https://github.com/SpartanLaboratories/KotlinBottools/issues/115),
[#120](https://github.com/SpartanLaboratories/KotlinBottools/issues/120)). The bot's owner has no special pass. Nothing
is logged, nothing is sent to Discord, and no time limit is set.

**Acceptance criteria.**

- The behaviour is that of [§5](#5-design), and each part of it has a test in [§8](#8-the-tests).
- Three implementations of `AccessGrants`, one that fails, one that grants everything and one that refuses everything,
  show that none shuts an administrator out, opens a locked command or opens anything in a direct message.
- `./gradlew :bottools-core:check :bottools-data-sqlite:check` passes, and the ABI dump gains exactly the lines of
  [§6.6](#66-bottools-coreapibottools-coreapi).
- The landed `CommandProjectionTest`, `RegistrationJsonDeterministicTest` and `RegistrationGatingTest` pass unchanged.
- `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` carry the text of [§6.18](#618-contributingmd) to
  [§6.20](#620-changelogmd).

---

## 2. Current state

### 2.1 Baseline

The baseline is `main` at `573d959`, with [#110](https://github.com/SpartanLaboratories/KotlinBottools/issues/110) to
[#113](https://github.com/SpartanLaboratories/KotlinBottools/issues/113) landed. `bottools-core`'s `test` task runs
1077 tests in 153 classes: gating 84, component 755, deterministic 175, integration 28, nonfunctional 35
([#113 as built](../113-command-registration/final-implementation.md#31-the-verification-runs)). The ABI dump has 1129
lines. The module has no package `command.check`, and nothing in it decides who may run a command: a definition declares
an access, and the registration alone reads its level.

**What this unit consumes, as built.** Paths are under `bottools-core/src/main/kotlin/com/spartanlabs/bottools/`.

- `command/access/Access.kt`: `Access` (`:21`), a final class with the internal `level` and `isLocked`, `locked()`
  (`:28`) and the internal `combinedWith` (`:36`), which takes the stricter level and is locked when either is; the
  internal `AccessLevel` (`:81`), declared in order of strictness, with a `word` alone.
- `command/definition/CommandNode.kt`: `path` (`:30`) and `access` (`:45`) of a node, the latter already combined with
  those of the groups above it.
- `command/CommandPath.kt:14` and `command/InvocationLocation.kt`: `CommandPath`, and `InvocationLocation.Guild`
  (`:28`), whose equality, hash and text `AccessRequest` follows.
- `command/registration/CommandProjection.kt:82-87`: `defaultPermission` maps each level to a permission of JDA's with a
  `when` of its own; `:91` compares levels for the contexts.
- `result/Results.kt:135` `suspendCatching`, `failure/BotToolsException.kt:23`, and the ids `UserId` and `RoleId`.
- Landed forms this unit repeats: the refusal of a blank reason (`storage/StorageException.kt:64`), an unmodifiable copy
  of a set (`config/BotConfig.kt:60`), a suppressed rule with its reason (`logging/EventFields.kt:66-67`), the marker on
  the companion of a marked type (`config/ConfigKey.kt:54`), and `@SupportedExtension` read from a class file
  (`TextParserTest.kt:62`).

**What it sits beside.** `legacy/` is not built and has no check of who may run a command. It only reports what the bot
itself lacks. No file there changes. Paths here are under `legacy/src/main/kotlin/bottools/`.

| Existing file | What it does | Verdict |
|---|---|---|
| `main/Bot.kt:156-158` | answers "Insufficient permissions" when JDA finds that the bot lacks a permission | no check of who may run a command; nothing is replaced |
| `botactions/BotAction.kt:87-90` | refuses to send into a channel the bot cannot talk in | the same |
| `plugins/reactionroles/AddReactionRole.kt`, `CreateMainWelcomeMessage.kt` | commands that change what a server holds and check no permission | the reaction-roles plugin ([#11](https://github.com/SpartanLaboratories/KotlinBottools/issues/11)) writes them on the open classes, with their access declared |

No built module has a caller for the decision. In built code, the one place that adopts something of this unit is
`CommandProjection.kt`, in this change ([§5.9](#59-the-permission-of-a-level)).

### 2.2 Outside-world facts this unit rests on

| Fact | Source |
|---|---|
| `Permission.getName()` is "the readable name as used in the Discord client". In JDA 6.7.0 it is `Manage Server` for `MANAGE_SERVER` and `Administrator` for `ADMINISTRATOR` | [`Permission.java`, 6.7.0](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/Permission.java), lines 32, 95 and 118 to 124 |
| `PermissionUtil.getEffectivePermission(Member)` gives every permission to a server's owner and to a holder of Administrator, and takes Manage Server from a member in a time-out. The decision does not rely on the first: Administrator alone passes every level | [`PermissionUtil.java`, 6.7.0](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/utils/PermissionUtil.java), lines 356 to 382 |

### 2.3 What has been compiled

In a copy of the repository at this baseline, with its own build:

- **The main code of [§6.1](#61-commandaccessaccessrequestkt) to [§6.8](#68-commandcheckaccessdecisionkt) is built and
  passes** `./gradlew :bottools-core:check`: the 1077 landed tests as they stand, detekt, Dokka and `apiCheck`. It has
  the KDoc and the examples that [§7](#7-documentation-impact) gives `AccessGrants`, `AccessRequest` and `Denial`. The
  dump gains the 24 lines of [§6.6](#66-bottools-coreapibottools-coreapi) and no other. `:bottools-data-sqlite:check`,
  the umbrella's jars and the aggregated reference pass too.
- **The design holds when it runs:** the table of
  [who may run a command](#accessdecisiondeterministictest-1-case-s3), with grants that refuse everything, that grant
  everything and that fail; each row of [§5.7](#57-when-the-grants-cannot-answer); and each row of
  [§5.8](#58-another-persons-value) for each of the six accesses.
- **A lambda implements `AccessGrants`,** whose one function suspends and returns a `Result`. Its yes, its no and its
  failure come back as it returned them, at once and after it has waited.
- **In Kotlin, `Permission.MANAGE_SERVER.getName()` is `Manage Server`,** and `Permission.MANAGE_SERVER.name` is
  `MANAGE_SERVER`.
- **What is refused:** the compiler takes no `@SubclassOptInRequired` on a `fun interface`, and detekt no constructor of
  seven parameters without the suppression of [§6.1](#61-commandaccessaccessrequestkt). Without the marker on its
  companion, `AccessGrants` puts four lines into the dump.

The test classes of [§8](#8-the-tests) are not part of that build.

---

## 3. Assumptions

| Assumption | If it turns out false |
|---|---|
| The permission system of [#131](https://github.com/SpartanLaboratories/KotlinBottools/issues/131) looks at `valueOwner` | Granting a command also opens other members' values in it |

---

## 4. Non-goals

Each with its owner, where it has one:

- **What asks the decision:** the context's access question
  ([#119](https://github.com/SpartanLaboratories/KotlinBottools/issues/119)), the dispatcher
  ([#120](https://github.com/SpartanLaboratories/KotlinBottools/issues/120)), help
  ([#123](https://github.com/SpartanLaboratories/KotlinBottools/issues/123)), suggestions
  ([#126](https://github.com/SpartanLaboratories/KotlinBottools/issues/126)) and component routes
  ([#128](https://github.com/SpartanLaboratories/KotlinBottools/issues/128)).
- **Logging a failing implementation:** [#120](https://github.com/SpartanLaboratories/KotlinBottools/issues/120).
- **`Precondition`, `CheckContext`, the four other kinds of refusal and the cooldown:**
  [#115](https://github.com/SpartanLaboratories/KotlinBottools/issues/115).
- **Wording a refusal in an application's own way:** `CommandMessages`,
  [#119](https://github.com/SpartanLaboratories/KotlinBottools/issues/119).
- **Reading a member's roles and permissions from JDA:**
  [#121](https://github.com/SpartanLaboratories/KotlinBottools/issues/121).
- **Installing an implementation of the grants:** the bot runtime,
  [#7](https://github.com/SpartanLaboratories/KotlinBottools/issues/7).
- **Storing grants, narrowing, another Discord permission as an access, and handing others the reach over members'
  values:** [#131](https://github.com/SpartanLaboratories/KotlinBottools/issues/131).
- **A person's settings and their commands:**
  [#118](https://github.com/SpartanLaboratories/KotlinBottools/issues/118) and
  [#125](https://github.com/SpartanLaboratories/KotlinBottools/issues/125).
- **What stands for a path** in a menu entry
  ([#127](https://github.com/SpartanLaboratories/KotlinBottools/issues/127)) and in a route
  ([#128](https://github.com/SpartanLaboratories/KotlinBottools/issues/128)).
- **A person's permissions in a server, resolved from a direct message.** No owner: a command that needs a level is
  refused there.
- **A public reading of an access's level or lock.** No owner, and none is needed: an implementation of the grants is
  asked about an unlocked `Manager` or `Administrator` alone, so `==` tells it everything. On a node,
  `node.access.locked() == Access.Manager.locked()` gives the level, and `node.access == node.access.locked()` the lock.
  Accessors can be added later without a break.

---

## 5. Design

### 5.1 Shape

```mermaid
flowchart LR
    caller["a caller in the module"] -- "path, access, invoker" --> decision["AccessDecision<br/>command.check"]
    node["Access<br/>command.access"] --> decision
    decision -- "AccessRequest" --> grants["AccessGrants<br/>command.access"]
    grants -- "yes, no or a failure" --> decision
    decision -- "success or a Denial" --> caller
```

| Where | What it holds |
|---|---|
| `command.access` | `Access`; `AccessGrants` with its default; `AccessRequest` |
| `command.check` | `Denial` and its four kinds; the internal `Invoker`, who asks and from where; the internal `AccessDecision` with `PersonalValue` |
| `command.registration` | the projection, which reads the permission of a level from `AccessLevel` |

`command.check` uses `command.access`, and `command.access` never uses `command.check`, not even in a KDoc link.

### 5.2 The order of the decision

`AccessDecision.mayRun` takes a command's path, its access as the tree holds it, and the invoker.

| Order | Case | Result |
|---|---|---|
| 1 | The level is Everyone, locked or not | passes |
| 2 | The place is not a server's channel | `Denial.GuildOnly` |
| 3 | The permissions hold `ADMINISTRATOR` | passes |
| 4 | The permissions hold the level's permission | passes |
| 5 | The access is locked | `Denial.LevelNotMet` |
| 6 | The grants are asked | yes passes; no is `Denial.LevelNotMet`; a failure is `Denial.GrantUnknown` |

- The permissions are those of the invoker in the server, never those in a channel.
- The roles decide nothing by themselves. They travel to the grants.
- Steps 3 to 5 stand outside the replaceable part, so no implementation changes them.
- `mayRun` is the one internal function of the phase design's
  [§13.2](../architecture.md#132-the-contracts-between-the-units), from an access, a place and a member's roles and
  permissions to a pass or a `Denial`. It also takes the path and the member, because the question to the grants carries
  both. `mayRead` and `mayChange` are the second question of its [§7.5](../architecture.md#75-access), and they end in
  this same order.

### 5.3 Where the decision stands

The decision stands in `command.check`, beside `Denial`. `Denial` carries an `Access`, and the decision returns a
`Denial`. With the decision in `command.access` the two packages would use each other, which the phase design's
[§5.2](../architecture.md#52-dependency-direction) rules out ("There are no cycles"). So `command.access` holds
`Access`, `AccessGrants` and `AccessRequest`. The phase design's [§5.1](../architecture.md#51-packages) and
[§6](../architecture.md#6-system-inventory) list the decision under `command.access`.

### 5.4 What a refusal says

`reason` is the text for the person refused, and `message` is the same text. `reason` is there beside `message` because
an exception's `message` may be `null`; `reason` is never missing and never blank.

| Kind | Text |
|---|---|
| `LevelNotMet`, Manager | You need the Manage Server permission to do this. |
| `LevelNotMet`, Administrator | You need the Administrator permission to do this. |
| `GrantUnknown`, Manager | It could not be checked whether you may do this. It needs the Manage Server permission. |
| `GrantUnknown`, Administrator | It could not be checked whether you may do this. It needs the Administrator permission. |
| `GuildOnly` | This can be used only in a server. |
| `OwnValueOnly` | Only the person whose value it is can do this. |

The name of the permission in a text is JDA's `getName()` of the level's permission, so a text names it as Discord's
client does.

### 5.5 The kinds of refusal

- **`Denial` is an open, stackless failure,** a `BotToolsException`. A plugin adds kinds of its own by extending it. It
  can also be used directly, so the simplest refusal needs no class of its own.
- **The library's four kinds are final,** with public constructors: a plugin can return them, and an application can
  test its own wording of them. They are classes and not objects, because an exception can gather suppressed ones.
- **`LevelNotMet` and `GrantUnknown` keep the level without its lock.** They refuse `Access.Everyone`, locked or not,
  because everyone meets it.
- **A refusal names a level only where holding it would let the person in.** The phase design's
  [§7.5](../architecture.md#75-access) says that a refusal carries the level needed. `LevelNotMet` and `GrantUnknown`
  do. `GuildOnly` and `OwnValueOnly` name none, because no level would let the person in.
- **Of the six kinds that the phase design's [§7.6](../architecture.md#76-checks-and-messages) lists,** `LevelNotMet`
  and `GuildOnly` are "the level" and "the server". The other four come with
  [#115](https://github.com/SpartanLaboratories/KotlinBottools/issues/115). `GrantUnknown` and `OwnValueOnly` are
  additions to that list.
- **The phase design's [§7.5](../architecture.md#75-access) asks that a failure of the grants be "refused and logged as
  a named event".** It is refused here, and logged by the dispatcher.

### 5.6 The question to a server's grants

- **`AccessGrants` is a `fun interface`** with one suspending function, from an `AccessRequest` to a `Result<Boolean>`.
  `AccessGrants.None` answers no to everything, and is what a bot without a permission system runs with.
- **It is asked** only in a server, about a member who holds neither Administrator nor the permission of the level that
  is asked of them, on an access that is not locked. For a command that level is the command's own; for another person's
  value it is Administrator.
- **The request** for a command carries the access as declared, which is never locked at that point, and no
  `valueOwner`. The request for another person's value carries `Access.Administrator` and that person.
- **It carries no JDA object but the permissions, and not the form of the invocation,** so the answer is the same in
  every form.

### 5.7 When the grants cannot answer

The call is `suspendCatching { grants.isGranted(request).getOrThrow() }`, so a thrown exception and a returned failure
count the same.

| The implementation | The decision |
|---|---|
| returns `true` | passes |
| returns `false` | `LevelNotMet` |
| returns a failure, or throws an exception | `GrantUnknown`, with it as the cause |
| runs into a time limit of its own, or returns a captured cancellation, while the caller is active | the same |
| is cancelled with the caller | the caller's cancellation is thrown |
| throws an `Error`, or returns a failure that holds one | the `Error` passes through |

### 5.8 Another person's value

`mayRead` and `mayChange` are asked for a command that the person may run; they do not ask its level again. The first
line that applies holds:

1. the value belongs to a server and the place is none: `GuildOnly`, whoever asks;
2. it is the person's own: passes;
3. reading a value that is not hidden: passes;
4. it holds in every server: `OwnValueOnly`, before the grants, so no grant and no administrator reaches it;
5. otherwise the decision of [§5.2](#52-the-order-of-the-decision), with `access.combinedWith(Access.Administrator)` and
   the person as `valueOwner`, so it is locked where the command is locked.

| Value | Asked by | Read, shown | Read, hidden | Change |
|---|---|---|---|---|
| own, of this server or everywhere | anyone | passes | passes | passes |
| another's, of this server | an administrator | passes | passes | passes |
| another's, of this server | any other member | passes | as Administrator | as Administrator |
| another's, everywhere | anyone, administrators included | passes | `OwnValueOnly` | `OwnValueOnly` |
| of a server, asked in a direct message | anyone | `GuildOnly` | `GuildOnly` | `GuildOnly` |

- **It is settled before anything is read,** so a refusal does not show whether a value exists.
- **The other person need not still be in the server.**
- **`PersonalValue` cannot state** a value of some other server, or one that belongs to no person.

### 5.9 The permission of a level

`AccessLevel` gets the permission of each level: none for Everyone, `MANAGE_SERVER` for Manager and `ADMINISTRATOR` for
Administrator. It is the one mapping, and serves the decision, the texts of a refusal and the default permission of the
registration. `defaultPermission` reads it in place of its own `when`. What is registered is the same, which the landed
`CommandProjectionTest`, `RegistrationJsonDeterministicTest` and `RegistrationGatingTest` hold.

### 5.10 Tiers and linkage

| Surface | Tier |
|---|---|
| `Denial` | Supported Extension, with `@SupportedExtension` |
| `Denial.LevelNotMet`, `GrantUnknown`, `GuildOnly`, `OwnValueOnly` | Stable Core: final, since an application branches on them |
| `AccessGrants`, `AccessRequest` | Experimental, behind `@ExperimentalBotToolsApi`, until the permission system is built against them |
| `Invoker`, `PersonalValue`, `AccessDecision`, `AccessLevel`, `unlocked()` | internal |

- **Fixed for good at the first release:** `Denial`, `reason`, the four kinds and their properties. A further kind, or a
  further member, can be added later, so a caller branches on kinds with an `else`.
- **No landed public signature changes.** The ABI dump only gains lines, and nothing Experimental appears in it.

### 5.11 Stages

A stage is done when its KDoc ([§7](#7-documentation-impact)) and its tests are written and its own check, in the second
table, passes. Each ends compiling. Each stage needs the ones before it.

| id | name | brief | kind | steps |
|---|---|---|---|---|
| s1 | The question to a server's grants | What can be replaced is one question, has this server granted this command to this member, and by default the answer is no | work | request: what the question carries; grants: the question and its default; tests: copies, equality, the default and an implementation by a lambda |
| s2 | What a refusal says | A refusal is a failure with one text for the person refused, and its kinds say what was missing | work | level: the Discord permission of each level, read by the registration too; refusal: the open class and its text; kinds: a level, a grant that could not be checked, a server, an own value; dump: the API dump with them; tests: what a refusal carries, and the exact texts |
| s3 | Who may run a command | One place decides from the command's access, the place and what the member holds there, for running a command and for another person's value | work | invoker: who asks, and where; run: the order of the decision; value: reading and changing another person's value; table: every case of both; grants: one that grants all, one that refuses all and one that fails; smoke: the gating cases; contributing: the module table |
| s4 | Proof | The two modules the change reaches, the API reference and the umbrella's jars pass with it | check | modules: check bottools-core and bottools-data-sqlite; reference: the umbrella's jars and the aggregated reference |

| Stage | Files | Test classes | Cases | Its own check |
|---|---|---|---|---|
| s1 | [§6.1](#61-commandaccessaccessrequestkt), [§6.2](#62-commandaccessaccessgrantskt) | `AccessRequestTest` 4, `AccessGrantsTest` 3 | 7 | `./gradlew :bottools-core:check` with the dump unchanged, which also shows that both types and the companion carry the Experimental marker |
| s2 | [§6.3](#63-commandaccessaccesskt) to [§6.6](#66-bottools-coreapibottools-coreapi) | `DenialTest` 7, `DenialTextsDeterministicTest` 4 | 11 | `./gradlew :bottools-core:apiDump`, a review of the dump, then `./gradlew :bottools-core:check :bottools-data-sqlite:check` |
| s3 | [§6.7](#67-commandcheckinvokerkt), [§6.8](#68-commandcheckaccessdecisionkt), `CONTRIBUTING.md` | `AccessDecisionTest` 12, `AccessDecisionDeterministicTest` 1, `PersonalValueDeterministicTest` 5, `AccessGatingTest` 3 | 21 | `./gradlew :bottools-core:check` with the dump unchanged since s2 |
| s4 | none | none | — | the runs of [§8.6](#86-what-to-run-r-1025) |

`README.md` and `CHANGELOG.md` are in no stage and are written after s4.

### 5.12 Logging

Nothing here logs, and no event name is added. A failing implementation of the grants travels as the cause of
`GrantUnknown`. [#120](https://github.com/SpartanLaboratories/KotlinBottools/issues/120) logs it as a named event and
adds its row to `CoreEvents` and `docs/logging-events.md`.

### 5.13 Error handling, signature by signature

A refusal is an expected outcome and is the failure of a `Result`. An argument that no caller can rightly give is a
programmer error and throws. Everything that is made here is immutable. The decision holds nothing but its grants, runs
on the caller's coroutine, and can be asked from any thread.

| Signature | On failure | Expected failures | Programmer errors |
|---|---|---|---|
| `AccessRequest(…)`, `equals`, `hashCode`, `toString` | cannot fail; nothing is checked | — | — |
| `AccessGrants.isGranted(request)` | a failed `Result`, or a thrown exception, which `AccessDecision` alone unwraps, as [§5.7](#57-when-the-grants-cannot-answer) says | whatever the implementation cannot answer, such as a failing store | — |
| `AccessGrants.None` | cannot fail | — | — |
| `Access.unlocked()`, `AccessLevel.permission` | cannot fail | — | — |
| `Denial(reason, cause)` | throws | — | `IllegalArgumentException` for a blank reason |
| `Denial.LevelNotMet(level)`, `Denial.GrantUnknown(level, cause)` | throws | — | `IllegalArgumentException` for `Access.Everyone`, locked or not |
| `Denial.GuildOnly()`, `Denial.OwnValueOnly()` | cannot fail | — | — |
| `AccessDecision.mayRun`, `mayRead`, `mayChange` | a failed `Result` whose exception is always a `Denial` | each refusal, "could not be checked" included | none of their own. The caller's cancellation and an `Error` pass through |
| `CommandTree.toCommandData()` | as before | — | — |

---

## 6. File-by-file changes

Main paths are under `bottools-core/src/main/kotlin/com/spartanlabs/bottools/`, and test paths under
`bottools-core/src/test/kotlin/com/spartanlabs/testing/`, unless they name a module or a file of the root. No module
gains a dependency. Source files carry the repository's `//region` import layout. The tests are specified in
[§8](#8-the-tests).

| File | Change | Stage |
|---|---|---|
| [`command/access/AccessRequest.kt`](#61-commandaccessaccessrequestkt) ([BLUF, stage 1](bluf-files/src/stage-1/1-AccessRequest.md)) | new | s1 |
| [`command/access/AccessGrants.kt`](#62-commandaccessaccessgrantskt) ([BLUF, stage 1](bluf-files/src/stage-1/1-AccessGrants.md)) | new | s1 |
| [`command/access/Access.kt`](#63-commandaccessaccesskt) ([BLUF, stage 2](bluf-files/src/stage-2/2-Access.md)) | the permission of a level, and `unlocked()` | s2 |
| [`command/registration/CommandProjection.kt`](#64-commandregistrationcommandprojectionkt) ([BLUF, stage 2](bluf-files/src/stage-2/2-CommandProjection.md)) | reads the permission of a level | s2 |
| [`command/check/Denial.kt`](#65-commandcheckdenialkt) ([BLUF, stage 2](bluf-files/src/stage-2/2-Denial.md)) | new, in a new package | s2 |
| [`bottools-core/api/bottools-core.api`](#66-bottools-coreapibottools-coreapi) ([BLUF, stage 2](bluf-files/src/stage-2/2-bottools-core.api.md)) | 24 lines more | s2 |
| [`command/check/Invoker.kt`](#67-commandcheckinvokerkt) ([BLUF, stage 3](bluf-files/src/stage-3/3-Invoker.md)) | new | s3 |
| [`command/check/AccessDecision.kt`](#68-commandcheckaccessdecisionkt) ([BLUF, stage 3](bluf-files/src/stage-3/3-AccessDecision.md)) | new | s3 |
| [`component/bottools/command/access/AccessRequestTest.kt`](#69-componentbottoolscommandaccessaccessrequesttestkt) ([BLUF, stage 1](bluf-files/test/stage-1/1-AccessRequestTest.md)) | new | s1 |
| [`component/bottools/command/access/AccessGrantsTest.kt`](#610-componentbottoolscommandaccessaccessgrantstestkt) ([BLUF, stage 1](bluf-files/test/stage-1/1-AccessGrantsTest.md)) | new | s1 |
| [`component/bottools/command/check/DenialTest.kt`](#611-componentbottoolscommandcheckdenialtestkt) ([BLUF, stage 2](bluf-files/test/stage-2/2-DenialTest.md)) | new | s2 |
| [`deterministic/bottools/command/check/DenialTextsDeterministicTest.kt`](#612-deterministicbottoolscommandcheckdenialtextsdeterministictestkt) ([BLUF, stage 2](bluf-files/test/stage-2/2-DenialTextsDeterministicTest.md)) | new | s2 |
| [`support/bottools/command/check/Invokers.kt`](#613-supportbottoolscommandcheckinvokerskt) ([BLUF, stage 3](bluf-files/test/stage-3/3-Invokers.md)) | new | s3 |
| [`component/bottools/command/check/AccessDecisionTest.kt`](#614-componentbottoolscommandcheckaccessdecisiontestkt) ([BLUF, stage 3](bluf-files/test/stage-3/3-AccessDecisionTest.md)) | new | s3 |
| [`deterministic/bottools/command/check/AccessDecisionDeterministicTest.kt`](#615-deterministicbottoolscommandcheckaccessdecisiondeterministictestkt) ([BLUF, stage 3](bluf-files/test/stage-3/3-AccessDecisionDeterministicTest.md)) | new | s3 |
| [`deterministic/bottools/command/check/PersonalValueDeterministicTest.kt`](#616-deterministicbottoolscommandcheckpersonalvaluedeterministictestkt) ([BLUF, stage 3](bluf-files/test/stage-3/3-PersonalValueDeterministicTest.md)) | new | s3 |
| [`gating/bottools/command/check/AccessGatingTest.kt`](#617-gatingbottoolscommandcheckaccessgatingtestkt) ([BLUF, stage 3](bluf-files/test/stage-3/3-AccessGatingTest.md)) | new | s3 |
| [`CONTRIBUTING.md`](#618-contributingmd) ([BLUF, stage 3](bluf-files/src/stage-3/3-CONTRIBUTING.md)) | the module table | s3 |
| [`README.md`](#619-readmemd) ([BLUF, stage 3](bluf-files/src/stage-3/3-README.md)) | three sentences | after s4 |
| [`CHANGELOG.md`](#620-changelogmd) ([BLUF, stage 3](bluf-files/src/stage-3/3-CHANGELOG.md)) | one entry | after s4 |

### 6.1 `command/access/AccessRequest.kt`

New. What the grants are asked, as one value.

```kotlin
// The constructor takes the values of one question, each of them a property of it.
@Suppress("LongParameterList")
@ExperimentalBotToolsApi
public class AccessRequest(
    public val path: CommandPath,
    public val access: Access,
    public val location: InvocationLocation.Guild,
    public val member: UserId,
    roles: Set<RoleId>,
    permissions: Set<Permission>,          // net.dv8tion.jda.api.Permission
    public val valueOwner: UserId? = null,
) {
    public val roles: Set<RoleId>
    public val permissions: Set<Permission>
    // equals, hashCode and toString over all seven
}
```

- `roles` and `permissions` are `Collections.unmodifiableSet(<the parameter>.toSet())`: a later change of the given set
  does not reach the request, and a write through the property throws `UnsupportedOperationException`.
- `equals` is `true` for another `AccessRequest` whose seven properties are all equal. `hashCode` is `Objects.hash` over
  the seven, in the order of the constructor.
- `toString` is, on one line,
  `AccessRequest(path=<path>, access=<access>, location=<location>, member=<member>, roles=<roles>, permissions=<permissions>, valueOwner=<valueOwner>)`,
  each value by its own `toString`, and `null` where there is no `valueOwner`. A request of the path `movie search`
  reads, for example,
  `AccessRequest(path=movie search, access=Access(Manager), location=Guild(guild=1, channel=2), member=42, roles=[5], permissions=[MESSAGE_SEND], valueOwner=null)`.
- It logs nothing.

### 6.2 `command/access/AccessGrants.kt`

New. The one question that can be replaced.

```kotlin
@ExperimentalBotToolsApi
public fun interface AccessGrants {
    public suspend fun isGranted(request: AccessRequest): Result<Boolean>

    @ExperimentalBotToolsApi
    public companion object {
        public val None: AccessGrants          // AccessGrants { Result.success(false) }
    }
}
```

- **The marker stands on the companion too,** because the dump reads each class's own annotations: without it
  `AccessGrants$Companion` would appear there.
- **The interface is not gated against implementing:** `@SubclassOptInRequired` cannot stand on a `fun interface`, and
  the marker on the type already asks for the opt-in. It keeps one abstract function.

### 6.3 `command/access/Access.kt`

Internal changes alone; no public declaration and no public KDoc changes.

```kotlin
internal enum class AccessLevel(val word: String, val permission: Permission?)   // null, MANAGE_SERVER, ADMINISTRATOR

internal fun unlocked(): Access                // a member of Access: the same level without the lock
```

- `EVERYONE` has `permission = null`, `MANAGER` `Permission.MANAGE_SERVER` and `ADMINISTRATOR`
  `Permission.ADMINISTRATOR`. The order of the entries stays.
- `unlocked()` returns a new `Access` of the same level with `isLocked` false. The one it is called on stays as it is.
- The file gains the import of `net.dv8tion.jda.api.Permission`.

### 6.4 `command/registration/CommandProjection.kt`

`defaultPermission` (`:82-87`) takes the permission of the least strict level among the leaves: where the level has
none, `DefaultMemberPermissions.ENABLED`, and otherwise `DefaultMemberPermissions.enabledFor` of it. The import of
`Permission` (`:14`) goes. The import of `AccessLevel` stays, since `contexts` uses it (`:91`). The comment above the
function stays.

### 6.5 `command/check/Denial.kt`

New, in the new package `command.check`.

```kotlin
@SupportedExtension
public open class Denial(public val reason: String, cause: Throwable? = null) : BotToolsException(reason, cause) {
    public class LevelNotMet(level: Access) : Denial(/* text */) { public val level: Access }
    public class GrantUnknown(level: Access, cause: Throwable) : Denial(/* text */, cause) { public val level: Access }
    public class GuildOnly : Denial(/* text */)
    public class OwnValueOnly : Denial(/* text */)
}
```

- `Denial`'s `init` requires `reason.isNotBlank()`, with the message `The reason must not be blank`.
- `level` of the two kinds that have one is `level.unlocked()`.
- **The texts** of [§5.4](#54-what-a-refusal-says) are those of the file: the two fixed ones as private constants, and
  the two with a permission from private top-level functions, since a text is made before the class's own `init` runs.
- **The check against Everyone stands there too,** in the one private top-level function that gives the name of a
  level's permission: it is a `requireNotNull` of `level.level.permission` with the message
  `Everyone meets this level, so it refuses nobody`, followed by `getName()`.
- **`getName()` is called as a function.** `Permission` is a Java enum, so in Kotlin `permission.name` is the
  constant's own name, `MANAGE_SERVER`, and not JDA's readable one.
- The file logs nothing.

### 6.6 `bottools-core/api/bottools-core.api`

Regenerated by `apiDump`. It gains exactly these lines, the blank ones included, after the block of
`Access$Companion`: 24 lines, so 1129 becomes 1153. Nothing Experimental appears in it.

```
public class com/spartanlabs/bottools/command/check/Denial : com/spartanlabs/bottools/failure/BotToolsException {
	public fun <init> (Ljava/lang/String;Ljava/lang/Throwable;)V
	public synthetic fun <init> (Ljava/lang/String;Ljava/lang/Throwable;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
	public final fun getReason ()Ljava/lang/String;
}

public final class com/spartanlabs/bottools/command/check/Denial$GrantUnknown : com/spartanlabs/bottools/command/check/Denial {
	public fun <init> (Lcom/spartanlabs/bottools/command/access/Access;Ljava/lang/Throwable;)V
	public final fun getLevel ()Lcom/spartanlabs/bottools/command/access/Access;
}

public final class com/spartanlabs/bottools/command/check/Denial$GuildOnly : com/spartanlabs/bottools/command/check/Denial {
	public fun <init> ()V
}

public final class com/spartanlabs/bottools/command/check/Denial$LevelNotMet : com/spartanlabs/bottools/command/check/Denial {
	public fun <init> (Lcom/spartanlabs/bottools/command/access/Access;)V
	public final fun getLevel ()Lcom/spartanlabs/bottools/command/access/Access;
}

public final class com/spartanlabs/bottools/command/check/Denial$OwnValueOnly : com/spartanlabs/bottools/command/check/Denial {
	public fun <init> ()V
}

```

### 6.7 `command/check/Invoker.kt`

New. Who asks, and from where.

```kotlin
internal class Invoker(
    val user: UserId,
    val location: InvocationLocation,
    val roles: Set<RoleId>,
    val permissions: Set<Permission>,      // both sets are empty in a direct message
)
```

It checks and copies nothing. Whoever makes it gives sets that it does not change afterwards. The decision reads the
permissions in a server alone, so it does not depend on the two sets being empty elsewhere. It has no equality of its
own.

### 6.8 `command/check/AccessDecision.kt`

New. The one place that decides.

```kotlin
internal class PersonalValue(val person: UserId, val holdsEverywhere: Boolean, val isHidden: Boolean)

@OptIn(ExperimentalBotToolsApi::class)
internal class AccessDecision(private val grants: AccessGrants) {
    suspend fun mayRun(path: CommandPath, access: Access, invoker: Invoker): Result<Unit>
    suspend fun mayRead(path: CommandPath, access: Access, invoker: Invoker, value: PersonalValue): Result<Unit>
    suspend fun mayChange(path: CommandPath, access: Access, invoker: Invoker, value: PersonalValue): Result<Unit>
}
```

- **`mayRun`** follows [§5.2](#52-the-order-of-the-decision), through one private function that also takes the
  `valueOwner`, `null` here. That function builds the `AccessRequest` at step 6 alone, from the path, the access it was
  given, the invoker's place, `user`, roles and permissions, and the `valueOwner`.
- **The call of the grants** is one private function of the request alone. The level of its refusal is the request's
  `access`, and the call is that of [§5.7](#57-when-the-grants-cannot-answer).
- **`mayChange`** follows [§5.8](#58-another-persons-value) without its step 3, and at step 5 calls the private function
  of `mayRun` with the combined access and `value.person`.
- **`mayRead`** passes a value that is not hidden and has its place, which is one that holds in every server or a place
  in a server. In every other case it is `mayChange`.
- **Each refusal is a new instance,** since an exception can gather suppressed ones.
- The class keeps no state besides `grants`, and logs nothing.

### 6.9 `component/bottools/command/access/AccessRequestTest.kt`

New: the properties, equality, copies and text of a request
([4 cases](#accessrequesttest-4-cases-s1)).

### 6.10 `component/bottools/command/access/AccessGrantsTest.kt`

New: the default, and an implementation written as a lambda
([3 cases](#accessgrantstest-3-cases-s1)).

### 6.11 `component/bottools/command/check/DenialTest.kt`

New: what a refusal carries, and what it refuses to be made of
([7 cases](#denialtest-7-cases-s2)).

### 6.12 `deterministic/bottools/command/check/DenialTextsDeterministicTest.kt`

New: the six exact texts ([4 cases](#denialtextsdeterministictest-4-cases-s2)).

### 6.13 `support/bottools/command/check/Invokers.kt`

New: the invokers, accesses, values and grants that the tests of stage s3 share
([§8.1](#81-shared-support)).

### 6.14 `component/bottools/command/check/AccessDecisionTest.kt`

New: the decision with implementations of the grants, and what each is asked
([12 cases](#accessdecisiontest-12-cases-s3)).

### 6.15 `deterministic/bottools/command/check/AccessDecisionDeterministicTest.kt`

New: the table of who may run, written by hand
([1 case](#accessdecisiondeterministictest-1-case-s3)).

### 6.16 `deterministic/bottools/command/check/PersonalValueDeterministicTest.kt`

New: the table of another person's value
([5 cases](#personalvaluedeterministictest-5-cases-s3)).

### 6.17 `gating/bottools/command/check/AccessGatingTest.kt`

New: the smoke cases ([3 cases](#82-gating-set)).

### 6.18 `CONTRIBUTING.md`

In the row of `bottools-core` of the module table (`:63`), the "Contents today" cell ends:

> …, the freeze, Discord's rules, the tree and the data that registers it; who may run a command, the question to a
> server's grants, and what a refusal says

In the file the cell stays on its one line.

### 6.19 `README.md`

After "…which receives a `CommandContext`, or a `GuildCommandContext` in a server-only leaf." (`:41`) and before "A seam
an application may implement…":

> `com.spartanlabs.bottools.command.check` holds `Denial`, an open failure that says why someone may not do something, in
> a text for the person refused. `AccessGrants`, in `com.spartanlabs.bottools.command.access`, asks whether a server has
> granted a command to a member who does not meet its level, and can only add to who may run it. It is Experimental, and
> nothing asks it yet.

### 6.20 `CHANGELOG.md`

The last entry of `[Unreleased]`, `### Added`, after the entry on Discord's rules:

> - Who may run a command in `bottools-core`, the fourth part of the command model, which nothing asks yet. A command
>   with `Access.Manager` or `Access.Administrator` is for a member of a server with Discord's Manage Server or
>   Administrator permission, an administrator passing every level. A member below the level passes only where
>   `AccessGrants` grants the command, which a locked access forbids and which the default never does. `AccessGrants`,
>   with the `AccessRequest` it answers, is Experimental and can only add: it cannot shut an administrator out, open a
>   locked command or open anything outside a server. Changing another member's value of a server, or reading it where it
>   is hidden, takes what `Access.Administrator` takes, and a value that holds in every server is its person's alone. A
>   refusal is a `Denial` of `com.spartanlabs.bottools.command.check`, a Supported Extension that a plugin adds kinds to,
>   with one English text for the person refused. Its kinds here are `LevelNotMet`, `GrantUnknown` for grants that could
>   not be checked, `GuildOnly` and `OwnValueOnly`.

---

## 7. Documentation impact

**Level 1.** KDoc on every new or changed declaration that is not private, with `@param`, `@property`, `@return` and
`@throws` where they apply; private code gets line comments that say why. No KDoc names a later unit or links a
declaration of a later stage, on which Dokka fails, and `command.access` never links into `command.check`.

**`AccessGrants`** (s1):

```text
The one part of the decision of who may run a command that an application can replace: whether a server has granted
something to a member who does not meet its level.

It only adds. Whatever it answers, an administrator passes, a locked command stays closed to a member below its level,
and nothing opens outside a server.

It is asked in a server alone, about a member who has neither Discord's Administrator permission nor the permission of
the level asked for, where the access is not locked. For running a command that level is the command's own. For reading
a hidden value of another member of the server, or changing one of their values, it is Administrator. It is never asked
about running a command that everyone may run, nor about a value that holds in every server.

`true` lets the member in and `false` refuses. A failure, returned or thrown, refuses too, as one that could not be
checked. The caller's own cancellation passes through. No time limit is set, so an implementation sets its own where it
needs one.

It can be called from several threads at once. A help page asks it once for each command that a person does not meet, so
an implementation over a store wants a cache for each server.

An implementation that looks at the path alone also hands out the reach over other people's values: a member whom it
grants a command may then change other members' values in it. So look at [AccessRequest.valueOwner].

It is Experimental: it may change incompatibly in a feature release until it graduates.
```

It ends with this example:

```kotlin
// One role hosts the polls of its server, and reaches no other member's values.
@OptIn(ExperimentalBotToolsApi::class)
fun pollHosts(hosts: RoleId): AccessGrants = AccessGrants { request ->
    Result.success(request.valueOwner == null && request.path == CommandPath("poll") && hosts in request.roles)
}
```

`isGranted`: "Whether the server has granted this. It has no side effect." `@param request` "who asks, where, and about
what." `@return` "`true` to let the member in, `false` to refuse, or a failure where it cannot be told."
The companion: "Holds the default, [None]." `None`: "Grants nothing: only a level is met."

**`AccessRequest`** (s1):

```text
What a server's grants are asked: may this member have this, although they do not meet its level?

The constructor is public, so that an application can test its own [AccessGrants], and checks nothing. Equality is by all
seven properties, and a request is immutable.

Look at [valueOwner] before answering. Where it is not `null`, a yes lets the member read a hidden value of another
member, or change one of their values, and not merely run a command.

It is Experimental: it may change incompatibly in a feature release until it graduates.
```

| Name | Its text |
|---|---|
| `path` | the canonical path of the command, the same in every form it is invoked in |
| `access` | the access asked for. The library asks with an unlocked `Manager` or `Administrator`: the command's own for running it, and `Administrator` for a question about another person's value, whatever the command's own |
| `location` | the server and the channel |
| `member` | who asks |
| `roles` | the member's roles, in a set that cannot be changed. `@everyone`, whose id is the server's, is not among them |
| `permissions` | the member's permissions in the server, not those in the channel, in a set that cannot be changed |
| `valueOwner` | the person whose value the member asks to read or change, or `null` for a question about running the command. An implementation that does not look at it hands out the reach over other people's values with the command |

**`Denial`** (s2):

```text
Why someone may not do something: a refusal, carried as the failure of a [Result].

[reason] is what the person refused reads. It is also the exception's message, so a log that prints a refusal shows what
they read. A reason is one or two whole English sentences. It holds nothing secret and nothing a person typed. What only
an operator should read goes in the [cause], or in a property of the kind.

The library's kinds are [LevelNotMet], [GrantUnknown], [GuildOnly] and [OwnValueOnly]. An application that words a
refusal in its own way, or in another language, does so by the kind's type and properties. A caller branches with an
`else`, because kinds can be added.

A plugin adds kinds of its own by extending this class. Where nobody has to tell its refusal apart, it uses the class as
it is.
```

It ends with this example:

```kotlin
class SlowMode(val seconds: Long) : Denial("This channel is in slow mode. Try again in $seconds seconds.")

val closed: Result<Unit> = Result.failure(Denial("The shop is closed for the season."))
```

| Declaration | Its text |
|---|---|
| `Denial`, `@param cause` | what led to the refusal, for an operator, or `null` |
| `Denial`, `@property reason` and `@throws` | what the person refused reads; `IllegalArgumentException` if it is blank |
| `LevelNotMet` | The member does not have what the level asks, and nothing granted it. `@throws IllegalArgumentException` if the level is `Everyone`, locked or not, which everyone meets |
| `LevelNotMet.level`, `GrantUnknown.level` | the level needed, without its lock |
| `GrantUnknown` | It could not be checked whether the member was granted this, which is not the same as not granted: trying again can pass. `@param cause` what kept the grants from answering. `@throws` as for `LevelNotMet` |
| `GuildOnly` | It can be used only in a server |
| `OwnValueOnly` | Only the person whose value it is can do this: a value that holds in every server is theirs alone to change, and to read where it is hidden |

**The internal declarations** (s2, s3):

| Declaration | What its KDoc states |
|---|---|
| `AccessLevel`, `@property permission` | the permission of Discord's that the level stands for, or `null` for Everyone, which asks none |
| `Access.unlocked` | the same level without the lock; this value stays as it is; `@return` |
| `Invoker` | who asks and from where; roles and permissions are those in the server, and empty in a direct message; `@property` each |
| `PersonalValue` | a value that belongs to a person: of the invocation's server, or of every server. `@property` each |
| `AccessDecision` | the one place that decides who may run a command and act on another person's value; nothing is logged or sent; any thread can ask it |
| `mayRun` | the order of [§5.2](#52-the-order-of-the-decision); `@param`; `@return` a success, or a failure with a [Denial]; `@throws CancellationException` the caller's own |
| `mayRead` | whether the invoker may read the value through a command they may run: the command's own level is not asked again; the order of [§5.8](#58-another-persons-value); it is settled before the value is read; `@param`, `@return`, `@throws` |
| `mayChange` | the same for changing, hidden or not |

**Level 2.** The API reference gains the package `command.check`, with `Denial` and its kinds, and in `command.access`
the pages of `AccessGrants` and `AccessRequest`.

**Level 3.** `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` ([§6.18](#618-contributingmd) to
[§6.20](#620-changelogmd)), and this plan.

**Level 4.** The boards are generated; none is edited by hand.

---

## 8. The tests

- JUnit 5 through `kotlin.test`, with hand-written fakes and no mock. What suspends runs in `runTest`.
- Each class has a KDoc of the repository's form, such as "Component tests - …"; inside it, line comments only. Imports
  follow the repository's region layout.
- A class that uses an Experimental type carries `@OptIn(ExperimentalBotToolsApi::class)`.

### 8.1 Shared support

`support/bottools/command/check/Invokers.kt` (s3) holds what follows, all of it internal and with KDoc. It uses `HERE`
and `INVOKER` of the landed support.

| Name | What it is |
|---|---|
| `OTHER` | another person, `UserId(7)` |
| `ROLE` | `RoleId(5)`, the role a member of the tests holds |
| `PATH` | `CommandPath("movie", "search")` |
| `member(vararg permissions: Permission): Invoker` | `INVOKER` in `HERE`, with `ROLE` and these permissions |
| `inDirectMessage(): Invoker` | `INVOKER` in the direct message of `ChannelId(3)`, with no role and no permission |
| `ACCESSES` | the six accesses by the names `E`, `EL`, `M`, `ML`, `A`, `AL` |
| `INVOKERS` | five invokers by the names `nothing` (no permission), `every other` (every permission but `MANAGE_SERVER` and `ADMINISTRATOR`), `manage server`, `administrator` (that permission alone) and `direct message` |
| `Result<Unit>.outcome()` | `passes`; for `LevelNotMet` the word `Manager` or `Administrator`, only where its level equals that unlocked access, and the level's own text otherwise; for `GrantUnknown` the same after `unknown `; `server` for `GuildOnly`; `own value` for `OwnValueOnly`; anything else fails the test |
| `AccessDecision.runOutcomes()` | the outcome of `mayRun` for `PATH`, for each access and invoker, by the pair of their names: 30 cells |
| `value(person, everywhere = false, hidden = false)` | a `PersonalValue` |
| `RecordingGrants(answer: Result<Boolean>)` | an `AccessGrants` that records each request in `asked` and returns `answer` |

### 8.2 Gating set

`gating/bottools/command/check/AccessGatingTest.kt` (s3, 3 cases). KDoc: "Gating tests - the smoke cases of who may run
a command, and who may act on another person's value."

| Case | Does | Asserts |
|---|---|---|
| `a manager runs a manager's command, and a member is refused with the level` | the default grants, `Access.Manager` | a member with Manage Server passes; one with nothing gets `LevelNotMet` of `Manager` |
| `a grant lets a member in, and never into a locked command` | grants that say yes | a member with nothing passes `Access.Manager` and is refused `Access.Manager.locked()` |
| `a person changes their own value, and an administrator a member's` | the default grants, `Access.Everyone`, values of this server | a member changes their own value and not `OTHER`'s; an administrator changes `OTHER`'s |

### 8.3 Component set

#### `AccessRequestTest` (4 cases, s1)

`component/bottools/command/access/AccessRequestTest.kt`.

| Case | Holds |
|---|---|
| `a request holds what it was made with, and no other person by default` | the seven properties, `valueOwner` `null` |
| `requests are equal by all seven values` | two made alike are equal and have one hash; a request that differs in any one of the seven is not equal; nor is a value of another type |
| `the roles and the permissions are copies that cannot be changed` | a later change of the given sets does not show; adding through either property throws `UnsupportedOperationException` |
| `a request prints all seven` | the exact text of [§6.1](#61-commandaccessaccessrequestkt), without another person and with one |

#### `AccessGrantsTest` (3 cases, s1)

`component/bottools/command/access/AccessGrantsTest.kt`.

| Case | Holds |
|---|---|
| `the default grants nothing` | `None` answers `false` to a request for a command and to one for another person's value, with every permission in either |
| `a lambda is an implementation, and its yes and its no come back` | both values, from the request it was given |
| `a lambda's failure comes back as it returned it` | the same exception instance |

#### `DenialTest` (7 cases, s2)

`component/bottools/command/check/DenialTest.kt`.

| Case | Holds |
|---|---|
| `a denial carries its reason as its message, and the cause it was given` | `reason`, `message`, `cause`, and no cause where none is given |
| `a blank reason is refused` | an empty text and one of a space: `IllegalArgumentException` with its message |
| `a plugin adds a kind of its own` | a private subclass is a `Denial` and a `BotToolsException`, and carries its reason and its own property |
| `a denial is stackless` | an empty stack trace for the class itself and each of the four kinds |
| `a level is kept without its lock` | both kinds made from `Access.Manager.locked()` have `Access.Manager` |
| `neither kind that names a level takes Everyone, locked or not` | `IllegalArgumentException` four times |
| `its class file carries SupportedExtension` | read with `classFileText`, as `TextParserTest.kt:62` does |

#### `AccessDecisionTest` (12 cases, s3)

`component/bottools/command/check/AccessDecisionTest.kt`. KDoc: "Component tests - the decision with implementations of
the grants: what each can change, and what it is asked." The five cells in which the grants are asked are `M` with
`nothing` and `every other`, and `A` with `nothing`, `every other` and `manage server`. A case that names no access and
no invoker asks `mayRun` with `Access.Manager` for `member()`.

| Case | Holds |
|---|---|
| `an implementation that refuses everything answers as the default does` | `runOutcomes()` of both are equal |
| `an implementation that grants everything changes the five cells in which it is asked` | those five, and no other, differ from the default's and pass. So it opens no locked command and nothing in a direct message |
| `an implementation that fails turns the same five cells into a grant that could not be checked` | `unknown Manager` or `unknown Administrator` in those five alone, the failure as the cause |
| `an implementation that throws counts as one that fails` | `GrantUnknown` with the thrown exception |
| `a cancellation that the implementation returns as a failure is a failure` | `GrantUnknown`, the caller still active |
| `a time limit of the implementation's own that runs out is a failure` | a lambda that waits under `withTimeout`: `GrantUnknown` with the timeout's exception, on virtual time |
| `the caller's own cancellation passes through` | a call in a child coroutine, with grants that wait, is cancelled: it returns nothing and the coroutine ends cancelled |
| `the grants are asked about nobody else` | over the whole table with `RecordingGrants`, exactly the five cells are asked, so never for Everyone, outside a server, for an administrator, for a holder of the level's permission or for a locked command |
| `a request about a command carries the command, the place and the member` | equals a request of `PATH`, the declared access, `HERE`, `INVOKER`, the role and the permissions, with no `valueOwner` |
| `a request about another person's value asks for Administrator and names the person` | a command with `Access.Manager` and a member with Manage Server: a change and a hidden read each ask with `Access.Administrator` and `valueOwner = OTHER` |
| `with everything granted, another member's value changes on an unlocked command and not on a locked one` | a member with nothing and `OTHER`'s value of this server: passes for `E`, `M`, `A`; `Administrator` for `EL`, `ML`, `AL`; with grants that fail, `unknown Administrator` for the unlocked three |
| `a value that holds in every server is never asked about` | with grants that say yes, a member and an administrator get `own value` for a change and a hidden read, and nothing is recorded |

### 8.4 Deterministic set

#### `DenialTextsDeterministicTest` (4 cases, s2)

`deterministic/bottools/command/check/DenialTextsDeterministicTest.kt`. KDoc: "Deterministic tests - the exact text of
each refusal." Each case asserts `reason` and `message`.

| Case | Holds |
|---|---|
| `a level that is not met names the permission it needs` | the two texts of `LevelNotMet`, the same for a locked level |
| `a grant that could not be checked names the permission it needs` | the two of `GrantUnknown`, the same for a locked level |
| `a refusal outside a server names the server` | that of `GuildOnly` |
| `another person's value says who can act on it` | that of `OwnValueOnly` |

#### `AccessDecisionDeterministicTest` (1 case, s3)

`deterministic/bottools/command/check/AccessDecisionDeterministicTest.kt`. KDoc: "Deterministic tests - who may run a
command with the default grants." The class holds this table by hand, in the manner of
`AccessCombinationDeterministicTest`, with a comment that E, M and A are the levels and L a lock. Its one case,
`every access meets every invoker as the table says`, asserts that `runOutcomes()` is the table:

| | nothing | every other | manage server | administrator | direct message |
|---|---|---|---|---|---|
| E, EL | passes | passes | passes | passes | passes |
| M, ML | Manager | Manager | passes | passes | server |
| A, AL | Administrator | Administrator | Administrator | passes | server |

#### `PersonalValueDeterministicTest` (5 cases, s3)

`deterministic/bottools/command/check/PersonalValueDeterministicTest.kt`. KDoc: "Deterministic tests - who may read and
change another person's value with the default grants." Each case runs a row of
[§5.8](#58-another-persons-value) for each of the six accesses, since the answer is the same whatever the command's own.

| Case | Holds |
|---|---|
| `a person reads and changes their own value` | a member and an administrator: shown read, hidden read and change pass, for a value of this server and of every server, and for the latter in a direct message |
| `an administrator reads and changes another member's value of this server` | all three pass |
| `another member reads a shown value of this server, and is held to Administrator for the rest` | with `nothing`, `every other` and `manage server`: shown read passes; hidden read and change give `Administrator` |
| `a value that holds in every server is changed by its person alone` | another's: shown read passes; hidden read and change give `own value`, for a member, an administrator and in a direct message |
| `a value of a server is refused in a direct message, whoever asks` | own and another's, shown and hidden: all three give `server` |

### 8.5 Sets this change does not use, and the count

- **Integration:** nothing here meets JDA or a store beyond JDA's enum of permissions, which the texts and the
  registration hold.
- **Nonfunctional:** everything is immutable, and nothing runs for long.
- **End-to-end and user acceptance:** nothing asks the decision yet.

`bottools-core` gains 39 cases and eight classes: gating 3, component 26, deterministic 10. Its `test` task then runs
1116 tests in 161 classes: gating 87, component 781, deterministic 185, integration 28, nonfunctional 35. It runs 1084
after s1, 1095 after s2 and 1116 after s3.

### 8.6 What to run (R-1025)

| Run | Why |
|---|---|
| `./gradlew :bottools-core:check` | the tests, `apiCheck` against the dump, detekt with type resolution, Dokka with its warnings as failures |
| `./gradlew :bottools-core:gatingTest :bottools-core:componentTest :bottools-core:deterministicTest` | each new class has a result file under its own set, which catches a class in the wrong package |
| `./gradlew :bottools-data-sqlite:check` | its `CommandClassesLinkageTest` builds a tree through the freeze, which combines accesses, and so runs over the levels that this change touches |
| `./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar dokkaGeneratePublicationHtml verifyDocsAggregate` | the new package folds into the umbrella's jars, and every link of the aggregated reference resolves |

**Not run, and why.** The one test of `bottools-stats` checks a serializer and meets nothing of this change. The other
modules have no test. Nothing in `build-logic` changes.

**Not automated.**

- That the permissions of a real member are what the decision is given, which the adapters of
  [#121](https://github.com/SpartanLaboratories/KotlinBottools/issues/121) read.
- How the texts and the documents read to a person.

---

## 9. Risks and edge cases

- **An implementation that looks at the path alone** hands out the reach over other members' values with a command it
  grants. The KDoc of `AccessGrants` and of `AccessRequest` says so, and the example looks at `valueOwner`.
- **Names fixed at the first release:** `Denial`, `reason`, the four kinds and their properties.
- **A slow implementation holds up an answer.** No time limit is set here; the implementation sets its own.
- **A help page asks once for each command a person does not meet,** so a store behind the grants wants a cache for each
  server.
- **A plugin's `reason` is English,** also in a bot of another language. An application words the library's kinds by
  type; a plugin's kind it can word only if it knows the type.
- **The text of an `AccessRequest` holds ids that identify people,** so an implementation that logs a request logs data
  about them.
- **JDA could rename a permission.** The exact texts then fail when JDA's version moves.
- **An `Error` of an implementation passes through,** as through `suspendCatching` everywhere.
- **`Invoker` and `PersonalValue` are taken as given.** A maker that hands in channel permissions, or a value of another
  server as one of this server, gets a wrong answer and no error ([§11](#11-interfaces-with-sibling-units)).
- **Compatibility:** no landed public signature changes, nothing stored and nothing on the wire changes, and no other
  repository is affected.
- **Performance:** nothing but the one call of the grants does more than compare.

---

## 10. Version control

- **Branch:** `feat/issue-114-command-access`, cut from `main`. No commit sequence is proposed here.
- **What lands together as one coherent unit each:**
  - `feat(core)`: s1 to s3, with their tests, the dump and `CONTRIBUTING.md`.
  - `docs`: `README.md`, `CHANGELOG.md` and this plan, with the other documents of the issue.
- **The route:** the unit lands on the default branch by itself, as the phase design's
  [§13.5](../architecture.md#135-the-route) has it, and leaves it with no breaking intermediate state.
- **Not carried into this unit of change:** generated board files, which are never edited by hand.
- **Trailers:** each commit message ends with the attribution trailer in force when it is made.

---

## 11. Interfaces with sibling units

**Consumed, as built:**

| From | What |
|---|---|
| [#111](https://github.com/SpartanLaboratories/KotlinBottools/issues/111) `command-definition` | `Access`, `Access.combinedWith(other: Access): Access`, `AccessLevel`, `CommandPath`, `InvocationLocation` |
| [#113](https://github.com/SpartanLaboratories/KotlinBottools/issues/113) `command-registration` | `defaultPermission`, which now reads `AccessLevel.permission` |
| Core | `BotToolsException`, `suspendCatching`, `UserId`, `RoleId` |

**Provided publicly,** under `com.spartanlabs.bottools.command`:

| Signature | Package | Tier |
|---|---|---|
| `AccessRequest(path: CommandPath, access: Access, location: InvocationLocation.Guild, member: UserId, roles: Set<RoleId>, permissions: Set<Permission>, valueOwner: UserId? = null)` | `access` | Experimental |
| `fun interface AccessGrants { suspend fun isGranted(request: AccessRequest): Result<Boolean> }` | `access` | Experimental |
| `AccessGrants.None: AccessGrants` | `access` | Experimental |
| `open class Denial(reason: String, cause: Throwable? = null) : BotToolsException`, with `val reason: String` | `check` | Supported Extension |
| `Denial.LevelNotMet(level: Access)`, with `val level: Access` | `check` | Stable Core |
| `Denial.GrantUnknown(level: Access, cause: Throwable)`, with `val level: Access` | `check` | Stable Core |
| `Denial.GuildOnly()`, `Denial.OwnValueOnly()` | `check` | Stable Core |

**Provided to the module alone:**

| Signature | Package |
|---|---|
| `AccessLevel.permission: Permission?` and `Access.unlocked(): Access` | `access` |
| `Invoker(user: UserId, location: InvocationLocation, roles: Set<RoleId>, permissions: Set<Permission>)` | `check` |
| `PersonalValue(person: UserId, holdsEverywhere: Boolean, isHidden: Boolean)` | `check` |
| `AccessDecision(grants: AccessGrants)` | `check` |
| `suspend fun mayRun(path: CommandPath, access: Access, invoker: Invoker): Result<Unit>` | `check` |
| `suspend fun mayRead(path: CommandPath, access: Access, invoker: Invoker, value: PersonalValue): Result<Unit>` | `check` |
| `suspend fun mayChange(path: CommandPath, access: Access, invoker: Invoker, value: PersonalValue): Result<Unit>` | `check` |

**Provided to the module's tests:** what [§8.1](#81-shared-support) lists.

What each unit takes:

- **[#115](https://github.com/SpartanLaboratories/KotlinBottools/issues/115) `command-checks`:** returns `Denial` from
  its checks, returns `Denial.GuildOnly` from its check `GuildOnly`, adds its four kinds in `Denial`, and can build
  `CheckContext` on `Invoker`.
- **[#119](https://github.com/SpartanLaboratories/KotlinBottools/issues/119) `command-context`:** asks `mayRead` and
  `mayChange`, refuses a value of a server other than the invocation's before asking, words the kinds by type, and shows
  `reason` for one it does not know.
- **[#120](https://github.com/SpartanLaboratories/KotlinBottools/issues/120) `command-dispatcher`:** asks `mayRun`
  before options are bound, and logs a `GrantUnknown` with its cause.
- **[#121](https://github.com/SpartanLaboratories/KotlinBottools/issues/121) `jda-adapters`:** makes the `Invoker` from
  the server-wide `member.permissions`, never the explicit ones or a channel's, and the role ids.
- **[#122](https://github.com/SpartanLaboratories/KotlinBottools/issues/122) `fake-context`:** makes the `Invoker` from
  what a test states.
- **[#123](https://github.com/SpartanLaboratories/KotlinBottools/issues/123) `command-help` and
  [#126](https://github.com/SpartanLaboratories/KotlinBottools/issues/126) `command-suggestions`:** ask `mayRun` for
  each command.
- **[#125](https://github.com/SpartanLaboratories/KotlinBottools/issues/125) `personal-setting-commands`:** makes the
  `PersonalValue`.
- **[#127](https://github.com/SpartanLaboratories/KotlinBottools/issues/127) `context-menus` and
  [#128](https://github.com/SpartanLaboratories/KotlinBottools/issues/128) `component-routes`:** settle what stands for
  a path.
- **[#131](https://github.com/SpartanLaboratories/KotlinBottools/issues/131), the permission system:** implements
  `AccessGrants`, has to look at `valueOwner`, and takes the seam out of the Experimental tier.
- **[#7](https://github.com/SpartanLaboratories/KotlinBottools/issues/7), the bot runtime:** makes one `AccessDecision`
  with the installed implementation.
- **The rest take nothing.**
- **The shared files,** the ABI dump, `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md`, are changed by one unit after
  the other; this one follows #113.

---

## 12. Sequencing and follow-ups

The stages run in the order of [§5.11](#511-stages). [`consequences.md`](consequences.md) holds what the change does to
its surroundings and leaves behind; it is written with this plan and brought up to date once the change is built. The
as-built record is written with the work.

[#115](https://github.com/SpartanLaboratories/KotlinBottools/issues/115) and
[#119](https://github.com/SpartanLaboratories/KotlinBottools/issues/119) wait for this unit.

Left for later, beside what [§4](#4-non-goals) names with its owner: a person's permissions in a server, resolved from a
direct message.
