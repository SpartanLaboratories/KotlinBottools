# Failure foundations: research

This file holds the question this unit's plan rests on that needs evidence from outside this repository, and the earlier
findings that already answer the others. The new question is answered by its own findings file in this folder. The
verification of the claims those findings rest on, and the summary of what they establish, follow below.

**What is already established and not asked again.** The following findings are current: the versions they name are the
ones this build pins (Kotlin 2.5.0-RC at language and API version 2.5, kotlinx.coroutines 1.11.0, detekt 2.0.0-alpha.6,
the binary-compatibility validator 0.18.2), and nothing newer contradicts them. They are cited instead of researched
again.

| What the plan needs | Answered by |
|---|---|
| The body of `suspendCatching`: `catch (e: Exception)` whose first statement is `if (e is CancellationException) currentCoroutineContext().ensureActive()`; its contract case by case; the shape detekt's `SuspendFunSwallowedCancellation` accepts and the variants it reports | [`../../research/suspend-catching-and-result-helpers.md`](../../research/suspend-catching-and-result-helpers.md) §6.1–§6.3, §6.6; [`../../research/result-helpers-on-the-toolchain.md`](../../research/result-helpers-on-the-toolchain.md) F4, F5 |
| The signatures and bodies of `foldFailure`, `flatMap` and `recoverFailure`, and why KT-92303 does not reach a non-suspend `inline` helper | [`../../research/suspend-catching-and-result-helpers.md`](../../research/suspend-catching-and-result-helpers.md) §6.4; [`../../research/result-helpers-on-the-toolchain.md`](../../research/result-helpers-on-the-toolchain.md) F1–F3 |
| The cross-module test: the shapes it calls, on `runBlocking` and on `runTest`, and why a test inside `bottools-core` cannot see the defect | [`../../research/result-helpers-on-the-toolchain.md`](../../research/result-helpers-on-the-toolchain.md) F1–F3 |
| A stackless failure from the protected four-argument `Exception` constructor, with a cause that keeps its own frames | [`../../research/result-helpers-on-the-toolchain.md`](../../research/result-helpers-on-the-toolchain.md) F6; [`../../research/suspend-catching-and-result-helpers.md`](../../research/suspend-catching-and-result-helpers.md) F9, §6.5 |
| `mapCatching` and `recoverCatching` both call `runCatching`, and `SuspendFunSwallowedCancellation` does not see them | [`../../research/suspend-catching-and-result-helpers.md`](../../research/suspend-catching-and-result-helpers.md) F8 |
| The inheritance marker's shape (`@RequiresOptIn` at `ERROR`, binary retention, `@MustBeDocumented`, an empty `@Target()`), and the validator keeping a gated interface in the dump while its non-public markers match by name prefix | [`../../research/implementation-opt-in-and-binary-surface.md`](../../research/implementation-opt-in-and-binary-surface.md) F1–F3, §6 |
| `kotlin.time.Instant`, `Clock` and `Duration` need no opt-in at API version 2.5; the `java.time` types that share their simple names are `java.time.Instant`, `java.time.Clock` and `java.time.Duration` | [`../../research/time-types.md`](../../research/time-types.md) F1, F2, F7, §5 |

---

## The questions

### 1. How do detekt 2.0.0-alpha.6's `ForbiddenMethodCall` and `ForbiddenImport` enforce the two source guards in this build?

The build runs detekt 2.0.0-alpha.6 through the library convention on every library module: one type-resolving task per
compilation (`detektMain`, `detektTest`, and `detektTestFixtures` once a module has test fixtures), each joined to
`check`, and the plain `detekt` task, which runs with no classpath and is also part of `check`. One configuration file,
`config/detekt/detekt.yml`, serves every module and builds on detekt's defaults. Two guards go into it:

- no source detekt reads in the library modules calls the standard library's `mapCatching` or `recoverCatching`, the
  `inline` extension functions on `kotlin.Result` declared at the top level of package `kotlin`;
- no source file of `bottools-core`, main, test or test fixtures, imports `java.time.Instant`, `java.time.Clock` or
  `java.time.Duration`. Other `java.time` types (`OffsetDateTime`, `LocalTime`, `ZoneId`) stay allowed, and other modules
  are not covered.

Both rules ship in detekt 2.0.0-alpha.6's default configuration, inactive and with no default `excludes`:
`ForbiddenImport` is configured by `forbiddenImports` and `allowedImports`, and `ForbiddenMethodCall` by a `methods`
list whose entries carry a `value` and a `reason`, with five defaults (`kotlin.io.print`, `kotlin.io.println`, the two
`BigDecimal` constructors and `kotlin.system.measureTimeMillis`).

- **Options worth comparing.**
  - For the call ban: `ForbiddenMethodCall` with the two functions in `methods`, each with a reason, in whichever form of
    the name matches a top-level extension function of package `kotlin` (the bare qualified name, or the name with its
    parameter types).
  - For the import guard: `ForbiddenImport` with the three names in `forbiddenImports`, limited to `bottools-core` by the
    rule's path filters (`includes`); or by a second configuration file that only `bottools-core`'s detekt tasks read on
    top of the shared one; or applied to every module.
  - Either guard as a test over the sources instead, where the rule cannot match what it must.
- **Requirements an answer must meet.**
  - The guards run in the tasks `check` already runs, on detekt 2.0.0-alpha.6, with no change of detekt version and no
    new plugin.
  - A call to either function is reported in every source set the type-resolving tasks read; the uses the rule cannot
    see are named (a function reference such as `Result<Int>::mapCatching`, a call through a type alias or a wrapper).
  - An import of any of the three names is reported in every source set of `bottools-core` and in no other module; the
    import forms the rule cannot see are named (an aliased import such as `import java.time.Instant as JavaInstant`, a
    star import `import java.time.*`, a fully qualified name in code with no import).
  - The plain `detekt` task, with no classpath, neither fails nor reports where the type-resolving tasks pass, and the
    answer says whether `ForbiddenMethodCall` runs there at all.
  - Setting `methods` either replaces detekt's five defaults or adds to them, and the answer says which, so the
    configuration states exactly the calls it bans.
  - How `includes` and `excludes` patterns are matched at this version (against the absolute path, a path relative to the
    project or to detekt's base path), so that a pattern names one module's sources and nothing else, on Windows and on
    Linux.
  - Each finding can be asserted by a nested Gradle build that reads detekt's console output, as the build's existing
    seeded-violation test does for `SuspendFunSwallowedCancellation`: the text that names the rule, the file and the
    banned name.
- **Evidence that would settle it.** The two rules' sources and tests at the `v2.0.0-alpha.6` tag (how a call's
  resolved callable is compared with a `value`, which callable kinds and signature forms match, how import directives and
  aliases are read, and whether the rule needs the analysis session); detekt's path-filter code and the Gradle plugin's
  base-path handling at that tag; the default configuration and the configuration-merge rules for list values at that tag;
  the rules' documentation pages; the changelog from 2.0.0-alpha.1 to 2.0.0-alpha.6 for renamed keys and for rules that
  moved to the analysis API; detekt issues on matching extension functions and top-level standard-library functions.
- **Findings file:** [`detekt-forbidden-rules.md`](detekt-forbidden-rules.md).

---

## Verification results

Every load-bearing claim of [`detekt-forbidden-rules.md`](detekt-forbidden-rules.md#7-load-bearing-claims) was re-read
at the version it names: detekt `v2.0.0-alpha.6`, Kotlin `v2.3.0`, `v2.5.0-RC` and `v2.5.0`. All twenty-three hold, and so
does one added claim on the 2.5 standard library. None fails and none is unclear.

| Claims | What they establish | Result |
|---|---|---|
| 1–3 | `ForbiddenMethodCall` needs the analysis API; the Gradle plugin runs a task with an empty classpath in light mode, where the rule is dropped and only a debug-level line records it | hold |
| 4–7 | A `value` with no parentheses matches the callable's fully qualified name, so a top-level function of package `kotlin` matches as `kotlin.<name>`; detekt's own test bans the `inline`, generic `kotlin.runCatching` overloads; the receiver is the first parameter only in the signature form; callable references go through the same check | hold |
| 8, and the added claim | `mapCatching` and `recoverCatching` are each declared once, in package `kotlin`, as `@InlineOnly` `inline` extension functions on `Result` whose bodies call `runCatching`; the declarations are identical at `v2.3.0`, `v2.5.0-RC` and `v2.5.0` | hold |
| 9, 10 | A list in the repository's configuration replaces detekt's default list for the same key; the repository's file is read first under `buildUponDefaultConfig`. The maintainers' statement dates from 2023 (issue 6053, still open), and the code at the tag agrees | hold |
| 11–14 | `ForbiddenImport` needs no type resolution and matches anchored globs against the imported name, the alias left out; at alpha.6 a star import is matched without its star (issue 9564, fixed by PR 9673, merged on 2026-08-30, 26 days after the alpha.6 release of 2026-08-04, and listed in alpha.7); `WildcardImport` is active by default | hold |
| 15 | The default entries of the four rules concerned; the file at the tag is identical to the one inside the cached `detekt-core-2.0.0-alpha.6.jar` | hold |
| 16–19 | Path filters test `./` plus the file's path relative to the base path, as globs; `excludes` win over `includes`; the base path defaults to the root project directory; a later configuration file wins per key | hold |
| 20, 21 | The console line of the default `LiteIssuesReport` is `e: <absolute path>:<line>:<column> <message> [<rule id>]`, untruncated; the messages name the banned call or import and the reason. The 80-character truncation belongs only to `IssuesReport` and `FileBasedIssuesReport`, which the default configuration leaves off the console | hold |
| 22 | One finding at severity `Error` fails the task by default, with "Analysis failed with N issues." | holds |
| 23 | alpha.2 renamed `ForbiddenImport`'s options; alpha.7 (2026-11-29) matches star imports with their star and allows function types with a receiver in signatures | holds |

The findings' statements about this repository hold in the code: the library convention sets no detekt base path
(`build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts`, the `detekt` block); the existing seeded-violation
test asserts a console line that holds the rule's id and the fixture's file name (`reportsRuleIn` in
`DetektSuspendFunSwallowedCancellationIntegrationTest`); and the sample projects write a copy of the configuration of
their own (`SampleProject.DETEKT_CONFIG`).

**Did not hold in the build:** the dump claim of
[`implementation-opt-in-and-binary-surface.md`](../../research/implementation-opt-in-and-binary-surface.md) F5, that a
function returning `Result`, suspend or not, has a mangled JVM name in the dump, does not hold for the top-level
functions of `bottools-core`'s `ResultsKt`, each of which takes or returns `kotlin.Result`. The dump the validator
generates for them holds `flatMap`, `foldFailure` and `suspendCatching` under their own names, and no line for
`recoverFailure`, which the compiler marks synthetic as an `inline` function with a reified type parameter; `javap`
lists all four under their own names. The dump lines F5 quotes are those of interface methods, most of them taking a
value class. What the build found is recorded in
[`../final-implementation.md`](../final-implementation.md#34-the-compiled-facade) §3.4 and §4.13, and the plan's
description of the dump follows it ([`../plan.md` §6.10](../plan.md#610-the-abi-dump-and-the-version)).

---

## Summary

### The two source guards

detekt 2.0.0-alpha.6, the version the build pins, carries both guards, so neither needs a test over the sources. That
test would read names, not resolved calls: it would flag a function of the same name in another package and miss an
aliased import. Both guards go into the one shared `config/detekt/detekt.yml`, under `style:`, beside the existing
`coroutines:` block ([findings §6](detekt-forbidden-rules.md#6-recommendation-for-this-repo)).

- **The call ban** is `ForbiddenMethodCall`, active, with a `methods` list of two entries, `kotlin.mapCatching` and
  `kotlin.recoverCatching`, each with a reason that names `suspendCatching` as what to use. The plain name matches the one
  declaration of each in package `kotlin` through the resolved call, however the call is written. The signature form
  (`kotlin.mapCatching(kotlin.Result, kotlin.Function1)`) adds no precision and depends on how detekt spells function
  types, which alpha.7 changes. The list replaces detekt's five default entries, which are inactive today, so the list is
  exactly what the build bans. The rule has no default `excludes`, so it reads every source set the type-resolving tasks
  read: main, test and test fixtures, in every library module.
- **The import guard** is `ForbiddenImport`, active, with `forbiddenImports` naming `java.time.Instant`,
  `java.time.Clock` and `java.time.Duration` one by one, each with a reason that names the `kotlin.time` type of the same
  name, and `includes: ['**/bottools-core/**']`. A `java.time.*` entry would also ban `OffsetDateTime`, `LocalTime` and
  `ZoneId`, which stay allowed. The filter tests `./` plus the path relative to the root project directory, the same
  mechanism as detekt's default `**/test/**` excludes, so it names `bottools-core`'s sources in every source set and
  nothing in another module. A second configuration file read only by `bottools-core` would also work, but it splits the
  configuration and needs a build-script line of its own.
- **Where each runs.** `ForbiddenMethodCall` needs type resolution: `detektMain`, `detektTest` and `detektTestFixtures`
  run it, and the plain `detekt` task drops it without an error. `ForbiddenImport` reads import directives only, so it
  runs in the plain task as well, and one finding can appear twice in one build's output.
- **What a finding looks like.** The console prints `e: <absolute path>:<line>:<column> <message> [<rule id>]`, with the
  message ``The method `kotlin.mapCatching` has been forbidden: <reason>`` or ``The import `java.time.Instant` has been
  forbidden: <reason>``. One finding fails the task. A nested build that seeds a violation can therefore assert the rule
  id and the file name on one line, as the build's existing test of `SuspendFunSwallowedCancellation` does.
- **What the guards do not see.** A name written in full in code (`java.time.Instant.now()`) has no import directive; a
  typealias declared elsewhere hides the name; `@Suppress` silences either rule. A star import `import java.time.*` is not
  matched at alpha.6, and detekt's default `WildcardImport`, active in this build, fails it instead, which still holds
  after alpha.7 changes the matching. Whether an unbound reference such as `Result<Int>::mapCatching` is reported is not
  proven by any detekt test; it carries no cancellation risk, because a lambda passed through a reference is not inlined
  and cannot hold a suspend call.
- **What proves them.** A nested build per guard, beside the existing seeded-violation test: the seeded calls fail
  `check` at the type-resolving tasks while the plain task passes; the seeded imports fail in `bottools-core` and pass in
  a sibling module; an allowed `java.time` import passes; a star import fails through `WildcardImport`. The existing
  assertion that no detekt output holds "compiler errors found during analysis" stays in each, because an unresolved call
  reports nothing. The nested builds read the configuration the sample projects write, so that copy must stay equal to the
  repository's file, or the builds prove the copy and not the file.

### Where the sources disagree

They do not, on anything the guards rest on. The one apparent conflict, an 80-character limit on messages, applies to
console reports the default configuration leaves off.

### What does not fit

- **The signature form of a `value`**: fragile, and its spelling of function types changes in alpha.7.
- **A `java.time` or `java.time.*` entry for star imports**: the first matches only because of alpha.6's star-import
  defect and stops matching in alpha.7; the second never matches a star import at alpha.6 and would ban the allowed
  `java.time` types.
- **The import guard on every module**: the guard keeps the clashing names out of `bottools-core`, where the `kotlin.time`
  types are the contract; other modules meet `java.time` types at their own edges.
- **Tests over the sources**: name matching cannot tell a banned call from a same-named function elsewhere, and misses
  aliases.
