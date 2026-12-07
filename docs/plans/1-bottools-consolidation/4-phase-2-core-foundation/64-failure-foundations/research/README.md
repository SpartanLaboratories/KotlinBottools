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
