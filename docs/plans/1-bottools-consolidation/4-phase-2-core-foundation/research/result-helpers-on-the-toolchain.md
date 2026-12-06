# The `Result` helpers, `suspendCatching`, the failure base and the parser seam, run on this build's toolchain

All probes were compiled and run on 2026-12-06: Gradle 9.7.1 (the repository's wrapper), Temurin JDK 21.0.9, kotlinx-coroutines
1.11.0 (and `kotlinx-coroutines-test` 1.11.0 for `runTest`), `explicitApi()` with `languageVersion` and `apiVersion` 2.5 and
`allWarningsAsErrors` in both modules, once with both modules on Kotlin 2.5.0 (final; Maven Central lists it as the release)
and once with both on 2.5.0-RC, the version this build pins. The detekt probes ran detekt 2.0.0-alpha.6 on Kotlin 2.5.0-RC.
Sources read: KT-92303 on YouTrack, `SuspendFunSwallowedCancellation.kt` and `default-detekt-config.yml` at detekt
`v2.0.0-alpha.6`, kotlin-result 2.3.1, Arrow 2.3.0.1.

## 1. Question

Do the public `inline` `Result` helpers (`foldFailure`, `flatMap`, `recoverFailure`), the non-inline `suspendCatching`, the
failure base `BotToolsException`, the parser seam (`TextParser` and `TextCodec`) and `Duration.parseOrNull` behave correctly
when declared in one module and used from another, on Kotlin 2.5.0 and on 2.5.0-RC? An answer must meet these requirements:

- A helper called from another module, with a lambda that really suspends, returns the value or failure it would return in
  its own module, on both Kotlin versions.
- The `ensureActive`-first body of `suspendCatching` passes detekt 2.0.0-alpha.6's `SuspendFunSwallowedCancellation` in a
  real run with type resolution, and a variant that breaks the rule's accepted shape is reported, so the run is known to
  inspect the body.
- `BotToolsException`'s supertype call to the protected four-argument `Exception` constructor compiles in explicit API mode
  at language and API version 2.5; an instance has an empty stack trace; its cause keeps its own.
- A non-suspend `fun interface` method returning `Result`, implemented by a lambda in another module, returns its value with
  no second wrapping.
- `Duration.parseOrNull` reads `10s`, `1h 30m`, `PT1H30M` and returns null, without throwing, for the forms it rejects; the
  `kotlin.time` types in a public signature need no opt-in at API version 2.5.

## 2. Bottom line

- **The three helpers can stay public `inline`.** Observed on 2.5.0 and on 2.5.0-RC: 29 probe shapes (`flatMap`,
  `recoverFailure<F>`, `foldFailure` with a plain `R` and with `R = Result<…>`; lambdas that `delay(1)`, `yield()` on
  `Dispatchers.Default`, or call a `suspend fun` returning `Result`; used afterwards with `.map {}`, `getOrThrow()` and
  equality), each in `runBlocking(Dispatchers.Default)` and in `runTest`, all return the value they return in their own
  module. KT-92303's own two-module sample fails in the same run (`ClassCastException`, and `Success(Success(data))` on
  equality), so the harness does see the defect. The defect needs a `suspend inline` function with a reified type parameter
  and a lambda in its body (observed); the helpers are not `suspend`.
- **KT-92303 is still open.** It is `Submitted`, unresolved, no fix version, last updated 2026-12-03; 2.5.0 is the newest
  release. A same-module test cannot see it (the issue says it works when both functions share a module), so the guard is a
  call from a second module; and no public `suspend inline` function that returns `Result` should be published.
- **`suspendCatching`'s cancellation behaviour is settled by observation, and it matches the recommended contract.** Six
  cases ran identically on both versions: the caller's cancellation is rethrown, as the context's own
  `JobCancellationException` (not the block's exception); a `CancellationException` thrown while the caller is active
  (manual, or `TimeoutCancellationException` from `withTimeout`) comes back as `Result.failure`; a block that converts the
  cancellation into another `Exception`, or finishes normally under `NonCancellable`, comes back as a value. That supports
  Stable Core.
- **The `ensureActive`-first body passes `SuspendFunSwallowedCancellation` with no suppression, and the run inspects the
  body, but the same body fails `detektMain` on `TooGenericExceptionCaught`.** With the repository's `detekt.yml` and
  `buildUponDefaultConfig = true`, the recommended body gives one finding, `TooGenericExceptionCaught` at `catch (e:
  Exception)`; the braces variant, the statement-first variant and a no-`ensureActive` variant each add a
  `SuspendFunSwallowedCancellation` finding. A `@Suppress("TooGenericExceptionCaught")` on the function, or a rule-scoped
  `excludes` in `detekt.yml`, gives a clean run (observed). The rethrow-first alternative has the same finding.
- **The failure base, the parser seam and the durations behave as recommended.** `BotToolsException` with open subclasses in
  both modules compiles; `stackTrace` is empty before the throw, after the catch and after `fillInStackTrace()`; the cause's
  frames print. A lambda `TextParser<Int>` and `TextParser<V>` (`V` a `@JvmInline value class` over `Long`) and a
  `TextCodec` object, called through `a`, return their value with no second wrapping, from plain and suspend callers.
  `Duration.parseOrNull` returns the expected values and `null` (no throw) for `10`, ` 10s `, `10 s` and the empty string;
  it accepts `Infinity`, `1.5h` and `PT-1S`. `kotlin.time.Instant` and `Clock` in public signatures compile with warnings as
  errors.

## 3. Findings

### F1. The helpers, called across modules with suspending lambdas, return what they return in their own module (observed)

**Applies to:** Kotlin 2.5.0 and 2.5.0-RC, JDK 21.0.9, coroutines 1.11.0.

Module `a` holds the declarations from the brief verbatim (package `probe.a`); module `b` depends on it and calls them
inside suspend functions. `probe(name, expected) { … }` catches `Throwable` and compares the value to the expectation with
`==`. Per context there are 68 probes: 65 `PASS` and 3 `FAIL`; the same on both versions; the three failures are the
controls in F2. Both contexts, `runBlocking(Dispatchers.Default)` and `runTest`, give the same lines.

| Shape (module `b`, all after a real suspension) | Both versions |
|---|---|
| `ok.flatMap { delay(1); Result.success(it + 1) }` then `getOrThrow()`, `.map {}`, `== Result.success(5)` | PASS |
| `flatMap { yield(); … }` inside `withContext(Dispatchers.Default)`; two chained suspending `flatMap`s | PASS |
| `flatMap { realSuspendInt(it) }` (a `suspend fun` in `b` returning `Result<Int>`), then `.map {}` | PASS |
| `flatMap { suspendCatching { delay(1); it + 1 } }` (the `a` function inside the lambda); `suspendCatching { … }.flatMap {}` | PASS |
| `flatMap` on a failure skips the lambda and returns the failure; a lambda that returns `Result.failure` | PASS |
| `recoverFailure<BFailure, Int> { delay(1); 99 }` on a `BFailure` (`getOrThrow()`, `== Result.success(99)`, `.map {}`) | PASS |
| `recoverFailure<AFailure, …>` on an `AFailure` (declared in `a`); on a `BFailure` it returns the failure untouched; on a success it keeps the value | PASS |
| `recoverFailure<BotToolsException, Int> { yield(); 99 }`; `T = Result<Int>` with a `suspend fun` in the lambda | PASS |
| `foldFailure` with a plain `R = Int` and `R = String`, suspending in either lambda or calling a `suspend fun` | PASS |
| `foldFailure` with `R = Result<Int>`: `{ delay(1); Result.success(it + 1) }` (equality, `getOrThrow()`, `.map {}`); `{ realSuspendInt(it) }` then `.map {}`; the failure branch suspending | PASS |
| `foldFailure` on a non-`BotToolsException` failure rethrows it (`IllegalStateException`) | PASS |

Why this shape does not share KT-92303: the suspension happens in the lambda bodies, which are compiled in `b`; the inlined
helper bodies of `a` contain no suspension point and no call to a suspend function.

Source form: `ok = Result.success(4)`, `bad = Result.failure(BFailure("bad"))`; each line of the table is one
`probe("…", expected) { … }` call in a `suspend fun`, run by `runBlocking(Dispatchers.Default) { all() }` and by
`runTest { all() }`.

### F2. KT-92303's sample fails here; the shape that triggers it is narrow (observed; the issue is an established source)

**Applies to:** 2.5.0 and 2.5.0-RC (both fail; the issue reports 2.5.0).

`Client` is the issue's class in module `a`, called from `b` as `Client().get<String>().map { it.length }.getOrThrow()`:

```
[runTest] ISSUE control: Client.get<String>().map{length}: FAIL(throw) ClassCastException: class kotlin.Result cannot be cast to class java.lang.String
[runTest] ISSUE control: Client.get<String>() equality: FAIL(value) got=Success(Success(data)) (kotlin.Result) expected=Success(data)
[runTest] ISSUE control: non-inline Client.get{}.map: PASS
```

Narrowing, in module `a` as top-level `suspend inline` functions over a non-inline `suspend fun rawLambda(transform:
suspend (String) -> T): Result<T>` that really suspends:

| `suspend inline` body | Result in `b` after `.map {}` |
|---|---|
| `rawString().map { it as T }` (reified `T`, no lambda passed on) | PASS |
| `rawLambda { s -> s.length }` (a lambda passed on, no reified `T`) | PASS |
| `rawString()` (a plain call) | PASS |
| `suspendCatching(block)` with a `noinline` block (`catchingInline`) | PASS |
| `suspend inline fun <T, R> Result<T>.flatMapSuspendInline(transform: suspend (T) -> Result<R>)` with `fold` | PASS |
| `rawLambda { s -> s as T }` with `reified T` (reified type parameter and a lambda in the body) | FAIL, `ClassCastException` |

What the evidence shows: the defect needs the combination in the last row, in a `suspend inline` function. It is observed on
one reproducer family, not exhaustively; read it as "avoid `suspend inline` returning `Result`" and not as "these five shapes
are safe". YouTrack state on 2026-12-06: `Submitted`, `resolved: null`, no fix or planned version, last updated
2026-12-03T07:41Z, no linked issues, no comments; no newer Kotlin than 2.5.0 is on Maven Central.

### F3. Forms that pass when a helper must itself accept a `suspend` lambda (observed)

Not needed for the three helpers, which accept suspending lambdas through `inline`, but each was probed in case a non-inline
form is wanted later. All PASS on both versions, after real suspension, with `.map {}`, `getOrThrow()` and equality:

- `public suspend fun <T, R> Result<T>.flatMapSuspend(transform: suspend (T) -> Result<R>): Result<R> = fold({ transform(it) }, { Result.failure(it) })`
- `public suspend fun <T, R> Result<T>.foldSuspend(onSuccess: suspend (T) -> R, onFailure: suspend (BotToolsException) -> R): R`
  with `R = Result<Int>`.
- `public suspend inline fun <T, R> Result<T>.flatMapSuspendInline(…)` (above) also passed, but publishing a `suspend inline`
  that returns `Result` puts the module in the issue's family for no gain.

A non-inline `fold` body with `fold({ onSuccess(it) }, …)` is required: passing the `suspend` parameter itself to `fold`
does not compile (`Argument type mismatch`).

### F4. `suspendCatching` across modules and its six cancellation cases (observed)

Non-inline `suspendCatching` from `a`, used in `b`: `suspendCatching { delay(1); 5 }` with `getOrThrow()` and `.map {}`; a
block returning `Result.success(5)` gives `Success(Success(5))` (no flattening); a block that calls a suspend function
returning `Result`; a failure from `error("boom")`. All PASS on both versions and both contexts.

Cancellation cases (`Dispatchers.Default`, a child coroutine cancelled once the block has started; identical output on both
versions):

```
[cancel] 1 cancelled while block suspended in awaitCancellation -> propagated JobCancellationException
[cancel] 2 block throws CancellationException, job active -> isFailure=true CancellationException
[cancel] 3 withTimeout inside block, job active -> isFailure=true TimeoutCancellationException
[cancel] 4 cancelled, block turns the CancellationException into IllegalStateException -> returned isSuccess=false value/exception=IllegalStateException
[cancel] 5 cancelled, block finishes normally under NonCancellable -> returned isSuccess=true value/exception=7
[cancel] 6 cancelled, block rethrows its CancellationException with another message -> propagated JobCancellationException
```

Case 6 shows the exception thrown to the caller is the context's own cancellation, not the block's instance. Cases 4 and 5 show a
cancelled caller still gets a value or failure back, and sees the cancellation at its next suspension point. All six match the
contract's seven items in `suspend-catching-and-result-helpers.md` §6.1.

### F5. detekt 2.0.0-alpha.6, type-resolving `detektMain`, on Kotlin 2.5.0-RC (observed)

Project: `kotlin("jvm") 2.5.0-RC`, `id("dev.detekt") 2.0.0-alpha.6`, `explicitApi()`, language and API 2.5, coroutines 1.11.0;
`detekt { buildUponDefaultConfig = true; config.setFrom(config/detekt/detekt.yml); debug = true }` with a copy of the
repository's file (`coroutines: SuspendFunSwallowedCancellation: active: true`). The task's own command line shows
`--analysis-mode full`, `--classpath` with the compiled classes and the coroutines and stdlib jars, `--api-version 2.5
--language-version 2.5`; none of the debug output has the line `compiler errors found during analysis`. One file `Body.kt`
holds one variant per run; the findings are the lines of the console report.

| Variant of the `suspendCatching` body | `detektMain` findings |
|---|---|
| Recommended: `if (e is CancellationException) currentCoroutineContext().ensureActive()` first in the catch | `TooGenericExceptionCaught` at `catch (e: Exception)` only; no `SuspendFunSwallowedCancellation` |
| Braces: `if (e is CancellationException) { currentCoroutineContext().ensureActive() }` | `SuspendFunSwallowedCancellation` at the catch clause, and `TooGenericExceptionCaught` |
| A statement before it: `println("caught")` first in the catch | `SuspendFunSwallowedCancellation`, and `TooGenericExceptionCaught` |
| No cancellation handling in the catch | `SuspendFunSwallowedCancellation`, and `TooGenericExceptionCaught` |
| Rethrow-first: `catch (e: CancellationException) { throw e } catch (e: Exception) { … }` | `TooGenericExceptionCaught` only |
| `runCatching { block() }` | `SuspendFunSwallowedCancellation` ("The `runCatching` has suspend call inside"), no other |
| Recommended body plus `@Suppress("TooGenericExceptionCaught")` on the function | `BUILD SUCCESSFUL`, no findings |
| Recommended body, `detekt.yml` with `exceptions: TooGenericExceptionCaught: excludes: ['**/Body.kt']` added | `BUILD SUCCESSFUL`, no findings |
| Braces body under that same `excludes` | `SuspendFunSwallowedCancellation` still reported |

The seeded variants prove the run reads the body, `block()` (a call of a `suspend () -> T` parameter) counts as a suspend call,
and the exact one-line shape is required. `TooGenericExceptionCaught` is `active: true` in detekt's default configuration
with `exceptionNames` including `Exception` and `Throwable`, and an `excludes` list of test paths that a rule-level
`excludes` in `detekt.yml` replaces, so a configuration route must restate that list.

### F6. The failure base compiles and is stackless; the cause keeps its frames (observed)

`public abstract class BotToolsException protected constructor(message: String?, cause: Throwable? = null) : Exception(message,
cause, true, false)` compiled in `a` with `explicitApi()`, language and API 2.5, warnings as errors; `public open class
AFailure` in `a` and `public open class BFailure` in `b` extend it; `BFailure` and `AFailure` instances were built in `b`.
Identical on both versions:

```
[sync] BFailure compiles; stackTrace.size before throw = 0
[sync] after throw+catch size=0
[sync] after fillInStackTrace size=0
[sync] AFailure size=0
probe.b.BFailure: x
Caused by: java.lang.IllegalStateException: boom
	at probe.b.MainKt.probesFailureBase(Main.kt:106)
[sync] cause has frames=true; printed 'Caused by' = true; cause frame printed = true
[sync] enableSuppression: addSuppressed works -> 1
```

`recoverFailure<AFailure, …>` and `recoverFailure<BFailure, …>` (reified `F`) match instances of the subclass declared in
either module (F1).

### F7. The parser seam returns its value with no second wrapping (observed)

`public fun interface TextParser<out T : Any> { public fun parse(input: String): Result<T> }` and `TextCodec<T : Any> :
TextParser<T>` with the default `override fun parse(input) = decode(input.trim())` compiled in `a`; `public fun <T : Any>
parseWith(parser: TextParser<T>, input: String): Result<T> = parser.parse(input)` and a `suspend` twin that `delay(1)`s first.
In `b`: `TextParser<Int> { Result.success(it.toInt()) }`, `TextParser<V> { Result.success(V(it.toLong())) }` with
`@JvmInline public value class V(public val raw: Long)`, `object IntCodec : TextCodec<Int>`, and an anonymous `TextCodec<V>`.
PASS on both versions and both contexts for: equality with `Result.success(5)` and `Result.success(V(7))`, `getOrThrow()`,
`.map {}` (`it.raw + 1` for `V`), the failure message, the suspend caller, a direct call in `b`, and the codec's default
`parse` trimming (`" 12 "` gives 12, and `" 9 "` gives `V(9)`). The default interface method needs nothing in the build
beyond the repository's settings.

### F8. `Duration.parseOrNull` (observed; the documented formats are established)

Identical on both versions, no call threw:

| Input | Result |
|---|---|
| `10s` | `10s` |
| `1h 30m` | `1h 30m` |
| `1h30m` | `1h 30m` |
| `PT1H30M` | `1h 30m` |
| `90s` | `1m 30s` |
| `-5s` | `-5s` |
| `Infinity` | `Infinity` |
| `10` | `null` |
| ` 10s ` (spaces around) | `null` |
| `10 s` | `null` |
| `1.5h` | `1h 30m` |
| `PT-1S` | `-1s` |
| empty string | `null` |

A string with surrounding spaces is rejected, so a reader trims first (as `TextCodec.parse` does). `Infinity` is accepted and
needs a separate finiteness check if configuration must not allow it. `public fun now(clock: kotlin.time.Clock):
kotlin.time.Instant` and `public fun epoch(): kotlin.time.Instant` compiled in explicit API mode at API 2.5 with
`allWarningsAsErrors` and no opt-in.

## 4. How comparable projects do it

- **kotlin-result 2.3.1** (2026-03-14): `Result<V, E>` is its own `@JvmInline value class`; its helpers are `inline`
  (`mapBoth`, `fold`, `flatMapBoth`). Its coroutines module has `public inline fun <V> runSuspendCatching(block: () -> V):
  Result<V, Throwable>` over a non-suspend, inlined `block`, which rethrows every `CancellationException`. Same shape as the
  helpers here: `inline`, non-suspend, suspending lambdas accepted by inlining. A search of GitHub issues for `KT-92303` found
  no reaction from it.
  [`RunSuspendCatching.kt`](https://github.com/michaelbull/kotlin-result/blob/master/kotlin-result-coroutines/src/commonMain/kotlin/com/github/michaelbull/result/coroutines/RunSuspendCatching.kt).
- **Arrow 2.3.0.1** (2026-10-27): `Either.catch` is `public inline fun <R> catch(f: () -> R): Either<Throwable, R>`: also
  `inline` and non-suspend. No reaction to KT-92303 found.
  [`Either.kt` at 2.3.0.1](https://github.com/arrow-kt/arrow/blob/2.3.0.1/arrow-libs/core/arrow-core/src/commonMain/kotlin/arrow/core/Either.kt).
- **detekt's own rule** documents the `ensureActive` form as compliant and recommends "a `coRunCatching` utility function
  which immediately re-throws `CancellationException`": [`SuspendFunSwallowedCancellation.kt` at
  v2.0.0-alpha.6](https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-rules-coroutines/src/main/kotlin/dev/detekt/rules/coroutines/SuspendFunSwallowedCancellation.kt).

Neither library changed its inline helpers in response to the defect; the shape they share is the one probed in F1.

## 5. Pitfalls

- **The shape that crashes is easy to write.** A public `suspend inline fun <reified T> f(): Result<T> = g { … as T }` that
  forwards a lambda to a suspend function is a natural convenience wrapper, and it fails only when the call really suspends
  and only from another module: a same-module test passes.
- **A same-module test hides the defect.** The component tests of the module that declares the helpers cannot show it. The
  call has to come from a second module on the same compiler.
- **The `ensureActive` body is not clean under default detekt.** `TooGenericExceptionCaught` fires on `catch (e: Exception)`;
  catching `Throwable` is also in its `exceptionNames`. Either the function carries `@Suppress("TooGenericExceptionCaught")`
  or the configuration scopes an exclusion. A per-rule `excludes` replaces the default list of test paths, so it must restate
  them.
- **The accepted `ensureActive` shape is textual.** Braces, a statement first, or a different receiver text reports the
  catch clause. A later formatter or refactor that adds braces breaks `check`.
- **A block that converts a `CancellationException` into another exception defeats the guard** (case 4): the result is a
  `Result.failure`, with the cancellation seen at the next suspension point.
- **`parseOrNull` is strict about spaces and lenient about `Infinity` and fractions.** A reader that does not trim rejects
  ` 10s `; one that must reject `Infinity` has to test `isFinite()`.

## 6. Recommendation for this repository

- Keep `foldFailure`, `flatMap` and `recoverFailure` public and `inline`, as declared. The probes show no defect for them on
  2.5.0 or 2.5.0-RC, and a non-inline form would need a `suspend` and a plain twin for no gain. Do not add a `suspend inline`
  helper that returns `Result` (above all one with a reified type parameter and a lambda in its body); where a helper must be
  `suspend`, make it non-inline (`flatMapSuspend` in F3 passes).
- Add a cross-module test: a small consumer module (or a nested build with two modules, as the repository's integration tests
  already do) that calls each helper from a suspend function with a lambda that `delay(1)`s, then uses the result with
  `.map {}`, `getOrThrow()` and equality, and calls `suspendCatching` the same way. Run it on the pinned Kotlin version, and
  on each Kotlin bump, so the issue is caught if it ever reaches these shapes. Include the issue's sample as a control that
  is expected to fail only while the defect stands, or leave it out and cite the issue.
- Publish `suspendCatching` with the `ensureActive`-first body as written, in Stable Core: its behaviour on cancellation is
  fixed by the six observed cases (F4) and by the rule's own source. Resolve the `TooGenericExceptionCaught` finding with
  `@Suppress("TooGenericExceptionCaught")` on the function and a one-line reason, or with a rule-scoped
  `excludes` for the one file; the second route keeps the cancellation rule active on the file (F5, last row) and keeps the
  body free of any suppression, at the price of restating the default test-path list.
- Keep `BotToolsException`, `TextParser` and `TextCodec` as declared; they compile and behave as required. Keep the parser's
  input trimmed in the codec's `parse` and have configuration readers check `isFinite()` where infinity is not meaningful.
- The rejected option is "document the defect's shapes and leave the helpers `inline`": it is unnecessary, since the helpers'
  own shape does not trigger it; the cross-module test above is the cheaper guard.

## 7. Load-bearing claims

1. **KT-92303: a cross-module `suspend inline` function returning `Result` hands the caller a boxed `Result` when the call
   suspends; it works in one module.** Quote: "When a `suspend inline` function declared in another module returns
   `kotlin.Result<T>` and the call actually suspends, the caller compiled with Kotlin 2.5.0 receives the boxed `Result` instead
   of its underlying value." and "It also works with 2.5.0 when both functions are in the same module." Source:
   [KT-92303](https://youtrack.jetbrains.com/issue/KT-92303), read through the REST API on 2026-12-06 (state `Submitted`,
   `resolved: null`, last updated 2026-12-03). Version: Kotlin 2.5.0.
2. **The sample fails on 2.5.0 and on 2.5.0-RC, and a suspending lambda through the inline non-suspend helpers does not.**
   Observed: `ISSUE control: Client.get<String>().map{length}: FAIL(throw) ClassCastException` against `flatMap delay, map:
   PASS`, on both versions. Source: the probe in F1 and F2. Observed.
3. **The detekt rule accepts the `ensureActive` form as compliant.** Quote: "Alternative way of handling cancellation, to work
   around https://github.com/Kotlin/kotlinx.coroutines/issues/3658" followed by "`if (e is CancellationException)
   currentCoroutineContext().ensureActive()`". Source: [`SuspendFunSwallowedCancellation.kt` at
   v2.0.0-alpha.6](https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-rules-coroutines/src/main/kotlin/dev/detekt/rules/coroutines/SuspendFunSwallowedCancellation.kt).
4. **The accepted form is a one-line `if` with an exact receiver and selector text.** Quote: "`val ensureActiveExpression =
   ifAtStart.then as? KtDotQualifiedExpression ?: return false`". Same source and version.
5. **The detekt run reports the body variants and the recommended body passes the rule.** Observed in the table of F5, detekt
   2.0.0-alpha.6 on Kotlin 2.5.0-RC.
6. **`TooGenericExceptionCaught` is active by default and lists `Exception`.** Quote: "`TooGenericExceptionCaught:`" with
   "`active: true`" and "`- 'Exception'`" in `exceptionNames`. Source: [`default-detekt-config.yml` at
   v2.0.0-alpha.6](https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-core/src/main/resources/default-detekt-config.yml).
   The finding itself is observed (F5).
7. **`SuspendFunSwallowedCancellation` is inactive by default.** Quote: "`SuspendFunSwallowedCancellation:`" followed by
   "`active: false`". Same source and version.
8. **Kotlin 2.5.0 is released and on Maven Central.** Quote: "`<release>2.5.0</release>`". Source:
   [`kotlin-stdlib/maven-metadata.xml`](https://repo.maven.apache.org/maven2/org/jetbrains/kotlin/kotlin-stdlib/maven-metadata.xml),
   read on 2026-12-06; the same file lists `2.5.0-RC` and `2.5.0-RC2`.
9. **`Duration.parseOrNull` returns `null` for strings outside its formats, and accepts `10s` and `1h 30m` and the ISO form.**
   Quote: "Parses a string that represents a duration and returns the parsed Duration value, or `null` if the string doesn't
   represent a duration in any of the supported formats." Source:
   [`Duration.parseOrNull`](https://kotlinlang.org/api/core/kotlin-stdlib/kotlin.time/-duration/-companion/parse-or-null.html),
   since Kotlin 1.6; the table in F8 is observed on 2.5.0 and 2.5.0-RC.
10. **The protected four-argument `Exception` constructor exists.** Quote: "Constructs a new exception with the specified detail
    message, cause, suppression enabled or disabled, and writable stack trace enabled or disabled." Source:
    [`java.lang.Exception`, Java SE 21](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Exception.html).
    That the stack trace stays empty, and that the cause's frames print, is observed (F6).
11. **kotlin-result's `runSuspendCatching` is `inline` over a non-suspend block and rethrows `CancellationException`.** Quote:
    "`public inline fun <V> runSuspendCatching(block: () -> V): Result<V, Throwable> {`". Source:
    [`RunSuspendCatching.kt`](https://github.com/michaelbull/kotlin-result/blob/master/kotlin-result-coroutines/src/commonMain/kotlin/com/github/michaelbull/result/coroutines/RunSuspendCatching.kt),
    library release 2.3.1 (2026-03-14).
12. **Arrow's `Either.catch` is `inline` over a non-suspend function.** Quote: "`public inline fun <R> catch(f: () -> R):
    Either<Throwable, R> {`". Source: [`Either.kt` at
    2.3.0.1](https://github.com/arrow-kt/arrow/blob/2.3.0.1/arrow-libs/core/arrow-core/src/commonMain/kotlin/arrow/core/Either.kt).
13. **`suspendCatching`'s six cancellation cases, the parser seam and the failure base behave as reported.** Observed, F4, F6
    and F7, on 2.5.0 and 2.5.0-RC; no outside source.

## 8. Gaps

- **Same Kotlin version for both modules only.** A library built on one Kotlin version and consumed by an application on
  another (for example `bottools-core` built on 2.5.0-RC and an application on 2.5.0) was not probed. The helper bodies carry
  no suspension point, so there is no reason to expect a difference, but it was not run.
- **The trigger of KT-92303 is narrowed, not explained.** F2 isolates one failing combination among six `suspend inline`
  bodies. The compiler cause (the issue names a `nop` where 2.4.21 emits `Result.unbox-impl`) is read from the issue, not
  checked in bytecode here. Another `suspend inline` shape could fail; no fix version exists to check against.
- **The detekt `excludes` route was tried on a scratch path** (`**/Body.kt`), not on the real file of `bottools-core`. The
  `@Suppress` route was run on the function. The repository's own `check` (with `apiCheck`, the other rules and the other
  files) was not run, and no repository file was built.
- **No run on Android, Kotlin/JS, Wasm or native.** Every probe is JVM, JDK 21.
- **The effect of the failure base on kotlinx.coroutines' stack-trace recovery was not probed** (recovery copies exceptions
  through their constructors in debug mode; the subclass constructors are public, the base's protected). Whether a
  stackless exception loses anything there is open.
- **kotlin-result and Arrow: their trackers were searched for the issue key only;** neither may have noticed the defect yet,
  which is not the same as having decided the shape is safe.
- **The Java documentation does not state what `writableStackTrace = false` does,** so the empty stack trace rests on the
  observation in F6, not on a quoted sentence.
