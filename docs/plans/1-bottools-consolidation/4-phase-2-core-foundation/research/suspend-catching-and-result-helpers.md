# `suspendCatching`, the `Result` helpers beside it, and the stackless failure base

All sources were read on 2026-12-06. Versions are pinned where a source has one: kotlinx.coroutines 1.11.0, detekt
2.0.0-alpha.6, kotlin-result 2.3.1, Arrow 2.3.0.1, Kotlin stdlib 2.4.0 and 2.5.0, WebTools at commit `3cbbd37`
(2026-11-30), MyGameTools at commit `a8589e9` (2026-11-30).

## 1. Question

What exactly should the public `suspendCatching` of `bottools-core` do with cancellation, with an `Exception` that is
not a cancellation, and with an `Error`; in which form (inline or not) should it be published; which `Result` helpers
sit beside it; and how should `BotToolsException` and its stackless subclasses be shaped so those helpers can narrow
to it?

An answer must meet these requirements:

- A caller's own cancellation is never turned into a value.
- The implementation passes detekt 2.0.0-alpha.6's `SuspendFunSwallowedCancellation` without a suppression.
- Failures stay `kotlin.Result` carrying stackless subclasses of one open `BotToolsException`.
- A public `inline` function never needs `@PublishedApi` on a non-public declaration.
- It works on kotlinx.coroutines 1.11.0 at language and API version 2.5, and component tests can prove it.

## 2. Bottom line

- **Contract (recommended): the `ensureActive` idiom, catching `Exception` only.** `suspendCatching` returns
  `Result.success(value)`; it returns `Result.failure(e)` for any `Exception` the block throws; when the exception is a
  `CancellationException` it first calls `currentCoroutineContext().ensureActive()`, so the caller's own cancellation
  propagates and any other `CancellationException` (an inner `withTimeout`, the `await` of a cancelled `Deferred`, user
  code) becomes the failure value, unchanged. It never catches an `Error`. This is the pattern kotlinx.coroutines'
  own 1.11.0 KDoc recommends in three places, and it is the shape detekt's rule is written to accept.
- **Form (recommended): a plain, non-inline `public suspend fun <T> suspendCatching(block: suspend () -> T): Result<T>`,
  with no receiver form.** Its `try`/`catch` is then actually inspected by the detekt rule (an inline function with a
  non-suspend block gives the rule nothing to inspect), a later fix to its policy reaches already-compiled consumers,
  and no inline body is frozen into consumers. The cost is one lambda and one continuation per call, which is
  negligible beside the I/O the ports and providers do.
- **Tier: Stable Core is supported by the evidence.** The part every source agrees on (the caller's own cancellation
  always propagates) is established consensus. The part that is still disputed upstream (what to do with a
  `CancellationException` that is not the caller's: #1814 and #3658 are both open) does not move the contract, because
  the contract defines the capture in terms of the *caller's* job state, not in terms of what `await` or `withTimeout`
  throw. Two documented limits go into the KDoc: do not wrap `emit` of a downstream `Flow` collector, and a captured
  foreign `CancellationException` must not be rethrown blindly.
- **Helpers: four, all in one file, none needing a non-public declaration.** `suspendCatching`; `foldFailure`
  (public `inline`, narrows to `BotToolsException`, rethrows any other failure); `flatMap` (public `inline`, chaining; the
  stdlib has none and WebTools hand-copies one in three modules); `recoverFailure<reified F>` (public `inline`, the one
  helper that is `reified`, recovers one failure kind and passes every other failure through as a value). A
  `mapFailure` is not recommended yet. Do not use the stdlib's `mapCatching` or `recoverCatching` with a suspending
  lambda: both call `runCatching`, and detekt's rule does not see them.
- **Failure base: `BotToolsException` is an `abstract` (open for extension) `Exception` subclass whose supertype call is
  the protected four-argument constructor `Exception(message, cause, true, false)`.** Suppression stays on; only the
  stack trace is off. A `cause` keeps its own trace, so a wrapped SQL or HTTP exception stays diagnosable. This is
  preferred to the organisation's `override fun fillInStackTrace() = this` because it leaves no initialisation-order
  trap and no extra public member in the ABI dump.
- **detekt: both the rethrow-first shape and the `ensureActive`-first shape pass, by the rule's source and tests.** Only
  the first `catch` clause whose parameter is `CancellationException` or a supertype is inspected; braces around the
  `ensureActive` statement, a different receiver text, or any statement before it make the clause a finding. Nothing here
  was run: the rule's first real run on the recommended body is the implementation's `check`.

## 3. Findings

### F1. What detekt 2.0.0-alpha.6 accepts (established: rule source and its tests at the tag)

Source: [`SuspendFunSwallowedCancellation.kt`](https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-rules-coroutines/src/main/kotlin/dev/detekt/rules/coroutines/SuspendFunSwallowedCancellation.kt)
and its [spec](https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-rules-coroutines/src/test/kotlin/dev/detekt/rules/coroutines/SuspendFunSwallowedCancellationSpec.kt),
both at tag `v2.0.0-alpha.6`. This repository's earlier notes (`docs/plans/1-bottools-consolidation/3-phase-1-build-skeleton/research/detekt-on-the-toolchain.md:224`,
F10) are consistent with what follows and are not repeated.

`visitTryExpression` reports a `try` only when all of these hold:

1. The nearest enclosing function (`getParentOfType<KtFunction>(strict = true)`) is a `suspend` named function, or a
   lambda whose expected type is a suspend function type. A `try` in a plain function, including a non-suspend `inline`
   function, is never inspected, however it is written (spec: `doesnt report if the try-catch block is not in a
   suspending context`).
2. The `try` block contains a suspend call. This includes the invocation of a suspend-typed value: the spec reports
   `val suspendBlock = suspend { }` followed by `runCatching { suspendBlock() }`
   (`does report when suspend function is invoked`), so `block()` with `block: suspend () -> T` counts. A non-suspend
   lambda parameter of an inline function is invoked through a non-suspend `invoke`, so `block()` with
   `block: () -> T` does not count (inference from the same code path).

When both hold, the rule walks the `catch` clauses in order and analyses only the first clause whose parameter type is
`CancellationException` or one of its supertypes (`IllegalStateException`, `RuntimeException`, `Exception`,
`Throwable`); it returns after that clause (source comment: "Only need to analyse the first CancellationException
superclass instance"). That clause is accepted iff one of these holds:

- **Rethrown at the start.** The clause body's first element is `throw <the clause's own parameter>` with nothing before
  it. Any work before the `throw` (a call, a `suspend` call, a log) is a finding (specs: `...rethrown after a
  suspending call`, `...after a non-suspending call`, `...after doing some other work`). A `throw` of a different
  exception that shadows the name is a finding. The clause must come before any supertype clause: `catch
  (e: IllegalStateException) {…} catch (e: CancellationException) { throw e }` is reported at the first clause
  (`does report if CancellationException is caught after a supertype exception`), while an unrelated clause before it
  is fine (`doesnt report ... after an unrelated exception type`).
- **`ensureActive` at the start.** The clause body's first child is an `if` whose condition is `<param> is
  CancellationException` (the `kotlinx.coroutines` alias, which is the same type as
  `kotlin.coroutines.cancellation.CancellationException` and `java.util.concurrent.CancellationException`; the spec
  runs both spellings) and whose `then` is exactly a dot-qualified expression with receiver text
  `currentCoroutineContext()` and selector text `ensureActive()`. Hence: `if (e is CancellationException)
  currentCoroutineContext().ensureActive()` passes; the same with braces around the call fails (`then` is a block, not a
  dot-qualified expression); `coroutineContext.ensureActive()`, a bare `ensureActive()` or `currentCoroutineContext().job.ensureActive()`
  fail; a check against another type fails (`report when using checking for some other exception type`); the check
  not being the first statement fails (`report when ensureActive is not the first thing inside catch`). Statements
  after the `if` are not examined.

The `runCatching` branch of the rule matches the callable id `kotlin.runCatching` only
(`RUN_CATCHING_CALLABLE_ID`). `Result.mapCatching` and `Result.recoverCatching` are not matched (see F8).

**Does the recommended implementation pass?** For the non-inline form, by reading: the function is a `suspend` named
function, the `try` block contains `block()` (a suspend invocation, possibly nested in `Result.success(...)`, which is
an inline call whose value argument is traversed), and the first `catch` clause has parameter type `Exception`, a
supertype of `CancellationException`, and starts with the accepted `if`. The rule's own spec case
`does not report when using ensureActive approach to handle cancellation` is this shape with `delay(1000L)` in place of
`block()`. The rethrow-first alternative also passes, and it is the only shape this repository has seen pass a real
`check` run: `build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektSuspendFunSwallowedCancellationIntegrationTest.kt:236`
(`COMPLIANT_FIXTURE`) runs `catch (e: CancellationException) { throw e } catch (e: IllegalStateException)` through
`check`. The `ensureActive` shape has the rule's own spec as evidence, not a run in this build.

For the inline form with a non-suspend block (`suspend inline fun <T> suspendCatching(block: () -> T)`), the rule never
inspects the `try` (condition 2 fails), so it passes vacuously and gives no protection against a later edit that
breaks the clause. That is a property of the rule, not a defect of the function.

### F2. The caller's own cancellation is settled; it is the one point every source shares (established consensus)

- kotlinx.coroutines 1.11.0's own documentation recommends the same idiom in three places: `Deferred.await`
  ([`Deferred.kt`](https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-core/common/src/Deferred.kt)),
  `launch` ([`Builders.common.kt`](https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-core/common/src/Builders.common.kt)),
  and `CoroutineExceptionHandler`
  ([`CoroutineExceptionHandler.kt`](https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-core/common/src/CoroutineExceptionHandler.kt)):
  `catch (e: Throwable) { if (e is CancellationException) ensureActive() … }`. `launch`'s KDoc calls the rogue-exception
  behaviour "a legacy behavior that cannot be changed in a backward-compatible way".
- Maintainer statements: the pattern with the `if (e is CancellationException)` guard is the recommended one
  ([#3658, 2024-02-14](https://github.com/Kotlin/kotlinx.coroutines/issues/3658)); the maintainer adds that the
  unconditional `ensureActive()` "isn't in line with the **prompt cancellation guarantee**", whose rule is that
  cancellation "takes precedence over normal values, but not over exceptions", which is why the conditional form and not
  an unconditional `ensureActive()` is the idiom. The maintainers asked in 2022 why anyone wants a catching helper that
  ignores `CancellationException` rather than one "that catches all, but invokes `ensureActive` right after"
  ([#1814, 2022-10-07](https://github.com/Kotlin/kotlinx.coroutines/issues/1814)).
- Every comparable helper rethrows or `ensureActive`s the caller's cancellation (F5, F6).

### F3. Everything beyond that is not converged upstream (common practice split; two issues still open)

- Issue [#1814](https://github.com/Kotlin/kotlinx.coroutines/issues/1814) ("Provide a `runCatching` that does not
  handle a `CancellationException` but re-throws it instead", opened 2020-02-18) and
  [#3658](https://github.com/Kotlin/kotlinx.coroutines/issues/3658) ("CancellationException can be thrown not only to
  indicate cancellation", opened 2023-03-06) are both OPEN as read on 2026-12-06 (last updated 2025-10-13 and
  2026-06-14). The 1.11.0 changelog ([`CHANGES.md`](https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/CHANGES.md))
  has no entry on `runCatching`, `ensureActive` or catching; no catching helper exists in 1.11.0 (searched, absence
  not quoted: see Gaps).
- The maintainers' reasons for not shipping one: no concise accurate name, uncertainty about "catch and ignore
  arbitrary cancellation exception" (2022-10-07), and, in 2024-02-14, "there's no version of `runCatching` that
  *correctly* supports what the coroutines library currently has" because a `CancellationException` does not always mean
  the current coroutine was cancelled.
- Two cases show why one rule cannot serve every block, from the same maintainer comment: a `CancellationException`
  from `Deferred.await` can be a stored foreign one (capture it after `ensureActive`), while one from a `Flow`'s
  `emit` can be the completion signal of a downstream operator, with the current coroutine not cancelled (rethrow every
  `CancellationException`). The 1.11.0 sources show the second is the internal `AbortFlowException : CancellationException`
  ([`FlowExceptions.kt`](https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-core/jvm/src/flow/internal/FlowExceptions.kt)).
- Dissent exists: a commenter argues the `ensureActive` pattern "is bad because intermediate try-catch layers will believe
  there is an error instead of controlled backtracking" and wants fixed upstream APIs instead (#3658, 2023-04-28). A
  maintainer's reply is that fixing it in the library is "hopeless" for binary-compatibility reasons until a 2.0
  (#3658, 2024-02-14).

**Verdict: converged on the caller's cancellation; not converged on library-wide handling of foreign
cancellations.** The contract recommended below is expressed only in the first terms, so the open part does not make
it provisional (see §6).

### F4. What `suspendCatching` catches: `Exception`, not `Throwable`, not "non-fatal" (common practice, split)

| Source | Catches | `CancellationException` |
|---|---|---|
| stdlib `runCatching` (2.5.0) | `Throwable` | captured |
| kotlin-result 2.3.1 `runSuspendCatching` | `Throwable` | all rethrown |
| Arrow 2.3.0.1 `Either.catch`, `raise.catch` | `Throwable` minus `NonFatal` | all rethrown (part of `NonFatal`) |
| Now in Android `suspendRunCatching` (main, 2026-10-20) | `Exception` | all rethrown |
| WebTools `catchNonFatal` (`3cbbd37`) | `Exception` | all rethrown |
| this design (recommended) | `Exception` | rethrown only when the caller is cancelled |

Arrow's `NonFatal` on the JVM is `VirtualMachineError`, `ThreadDeath`, `InterruptedException`, `LinkageError` and
`CancellationException` (all rethrown); everything else, including `AssertionError` and `NotImplementedError`, is
captured. Catching `Exception` is a stricter, simpler rule: no `Error` is ever captured, so `OutOfMemoryError`,
`StackOverflowError` (both `VirtualMachineError`) and every `LinkageError` pass, as do `AssertionError` (so assertions
inside a block still fail a test) and `NotImplementedError` (`TODO()`). The parent design already has job iterations
catch `Exception` (`docs/plans/1-bottools-consolidation/architecture.md:809`-`814`, "job iterations catch `Exception`").
Participants in #1814 object to capturing `Throwable` because it includes `OutOfMemoryError` and its kin.

The one place practice splits inside "`Exception`" is `InterruptedException`: Arrow and Scala's `NonFatal` rethrow it,
kotlin-result, Now in Android and WebTools capture it. See Considerations in §6.

### F5. Inline or not (common practice leans inline; the source of the trade is binary compatibility)

- kotlin-result and Arrow publish inline, non-suspend helpers (`public inline fun <V> runSuspendCatching(block: () -> V)`;
  `public inline fun <R> catch(f: () -> R)`). Now in Android, which has no cross-module consumers, wrote the helper
  non-inline with a `suspend` block. WebTools' helper is `internal inline`.
- Kotlin's own statement on a public inline function: it "is inlined at such call sites as well", which "imposes
  certain risks of binary incompatibility caused by changes in the module that declares an inline function in case the
  calling module is not re-compiled after the change", and it may not use non-public declarations (`@PublishedApi` is
  the escape) ([Kotlin docs: inline functions](https://kotlinlang.org/docs/inline-functions.html)). The recommended
  body uses only public declarations (`Result`, `CancellationException`, `currentCoroutineContext` and
  `CoroutineContext.ensureActive` of kotlinx.coroutines, itself `public suspend inline`), so inlining would not need
  `@PublishedApi`; the issue is different, below.

What each form commits the library to:

| | non-inline `suspend fun … (block: suspend () -> T)` | `suspend inline fun … (block: () -> T)` |
|---|---|---|
| The policy (what is caught, the cancellation rule) lives in | one method in the library jar | a copy in every consumer's bytecode |
| A later fix to the policy (for example the `InterruptedException` rule) | reaches every consumer on a library upgrade | reaches a consumer only when it is recompiled; old binaries keep the old behaviour |
| detekt's rule inspects the clause | yes (F1) | no (vacuous), so only the unit tests guard the shape |
| Cost per call | one lambda object and a continuation | none beyond the call site's own state machine |
| Stack trace | one extra `suspendCatching` frame | none extra |
| `return` from the block, `val` initialised in the block | not allowed | allowed |
| Seen from Java | callable (with a `Continuation`) | the inline body is not available as such; a plain method exists |

The ports and providers wrap I/O (SQLite, HTTP, JDA), so the per-call lambda is noise (no benchmark was run). A
published, tier-Stable contract is easier to keep when it is one method that can be fixed in a patch release. The
inline form's advantages (non-local return, no allocation) are not what this library needs from it.

### F6. How comparable libraries treat the six cases (see the table in §6)

kotlin-result's `runSuspendCatching` is `runCatching(block).throwIf { it is CancellationException }`; Arrow's `catch`
is `try { block() } catch (t: Throwable) { catch(t.nonFatalOrThrow()) }`; both rethrow every `CancellationException`.
Both therefore turn the "inner `withTimeout` fires" and "cancelled `Deferred`" cases into a `CancellationException`
propagating out of the caller, which ends a `launch`ed coroutine as cancelled without any failure being reported (the
"silent killer" of #3658). The organisation's own WebTools hit this: its `catchNonFatal` rethrows, and the one place
that needs to tell the runner's own cancellation from a loader's (`runLoader`, awaiting another caller's loader) had to
add a separate `currentCoroutineContext().ensureActive()` and convert the foreign exception into an
`IllegalStateException` that carries it as cause. kotlinx.coroutines' own `launch` KDoc shows the same conversion.

### F7. The helper set (common practice; the standard library's gap is documented in its source)

- The stdlib 2.5.0 `Result` has `map`, `mapCatching`, `recover`, `recoverCatching`, `fold`, `getOrElse`, `getOrDefault`,
  `getOrThrow`, `onSuccess`, `onFailure`, `runCatching`. It has no `flatMap`/`andThen` (the list in
  [`Result.kt` at v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/stdlib/src/kotlin/util/Result.kt)
  has none).
- kotlin-result's own `Result<V, E>` carries `andThen`, `flatMap`, `mapError`, `recover`, `recoverIf`, `recoverUnless`,
  `andThenRecover*`, `mapBoth`, `zip` and more
  ([`kotlin-result/src/commonMain/.../result/`](https://github.com/michaelbull/kotlin-result/tree/2.3.1/kotlin-result/src/commonMain/kotlin/com/github/michaelbull/result)).
  That surface is what "keep the set small" argues against; the two-parameter type it serves is excluded here.
- Arrow's typed narrowing is `catch<reified T : Throwable>(block, catch: (T) -> A)`, which handles one exception type
  and rethrows the rest, and `Either.catchOrThrow<reified T, R>`.
- The organisation already hand-copies `Result<T>.flatMap(transform: (T) -> Result<R>)` as an `internal` function in
  `webtools-http`, `webtools-udp` and `webtools-scraping`, with a comment that it is "Deliberately duplicated" because
  `internal` stops at the Gradle module and "a shared artifact for two lines would add public API". A public one in
  `bottools-core` removes that need for the modules of this library.
- `foldFailure` and `recoverFailure` have to be inline because callers put suspend calls inside their lambdas (the
  tracker tick calls the messenger and `recordPoll` in the branches of one result; architecture §8.3), and only an
  inline function lets a lambda call suspend functions of its caller. This is the same reason every stdlib `Result`
  operator is inline.
- Only `recoverFailure` needs `reified`.

### F8. `mapCatching` and `recoverCatching` are the same trap, and the lint rule does not see them (established: source)

Stdlib `mapCatching` is `isSuccess -> runCatching { transform(value as T) }` and `recoverCatching` ends in
`else -> runCatching { transform(exception) }`
([`Result.kt` at v2.4.0](https://github.com/JetBrains/kotlin/blob/v2.4.0/libraries/stdlib/src/kotlin/util/Result.kt); the
v2.5.0 file declares the same signatures). A suspending lambda inside either swallows cancellation, and
`SuspendFunSwallowedCancellation` matches only `kotlin.runCatching` (F1), so it stays silent. detekt 2.0.0-alpha.6 ships
`ForbiddenMethodCall` (inactive by default, driven by a `methods:` list), which could ban the two functions; whether it
can match those exact callable ids was not tried (see Gaps).

### F9. Stackless failures: the four-argument constructor against `fillInStackTrace` (established: JDK documentation)

- The protected `Throwable(message, cause, enableSuppression, writableStackTrace)`: "If the writable stack trace is
  false, this constructor will not call `fillInStackTrace()`, a `null` will be written to the `stackTrace` field, and
  subsequent calls to `fillInStackTrace` and `setStackTrace(StackTraceElement[])` will not set the stack trace. If the
  writable stack trace is false, `getStackTrace()` will return a zero length array." The Javadoc names the use case:
  "Circumstances where a given exception object is repeatedly caught and rethrown, such as to implement control flow
  between two sub-systems, is another situation where immutable throwable objects would be appropriate", and says
  disabling suppression "should only occur in exceptional circumstances" ([JDK 21 `Throwable`](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Throwable.html)).
  A Kotlin subclass calls it in the supertype initialiser (other Kotlin projects do, from a secondary constructor, for
  example `ReadYouApp/ReadYou` `BusinessException`).
- Cost: stack-trace filling "is the dominating performance effect" and "is proportional to stack depth"; in the
  measurements, an exception built 1024 frames deep cost about 82.8 µs against about 6.1 µs with stack traces off
  ([Shipilev, 2014, updated 2016](https://shipilev.net/blog/2014/exceptional-performance/)). Coroutine stacks are deep,
  and a miss (`NotFound`) is a normal outcome, so the saving is real for hot polling paths; no figure for this library
  was measured.
- The override route is what MyGameTools uses (`override fun fillInStackTrace(): Throwable = this`, with the comment
  "Throwable's constructor calls this before `entityId` is assigned, so it must read nothing") and what
  kotlinx.coroutines uses for `AbortFlowException`, but with a debug switch (`if (DEBUG) return super.fillInStackTrace()`).
  Differences: the override puts a public member in the ABI dump of the base and is invoked from `Throwable`'s
  constructor before subclass fields exist (the trap its comment names); the constructor route has neither, but the
  trace is permanently off with no debug switch.
- A cause keeps its own trace: stack traces are per `Throwable`, and `printStackTrace()` prints a cause's backtrace
  with the outer one ("The backtrace for a throwable with an initialized, non-null cause should generally include the
  backtrace for the cause"). A stackless `StorageException.Unexpected(cause = SQLException(…))` therefore still prints the
  SQL exception's full trace.
- Diagnosis cost, stated plainly: for a stackless failure with no cause, the log shows the type and message only, not
  where it was created. That is enough when the type and the named fields identify the event (`NotFound(key)`,
  `Conflict`, `Busy`, `SchemaTooNew(found, supported)`), and it is why `Unexpected` and any failure wrapping lower-level
  behaviour must carry the cause.
- A related effect (inference from the JDK text above and kotlinx.coroutines' `recoverStackTrace`, which writes
  `result.stackTrace = …`): when the library's debug mode is on (`-ea`, as in Gradle test runs) and a stackless failure
  is rethrown across a suspension (`getOrThrow()`), coroutine stack-trace recovery's copy cannot be given frames. It does
  not affect failures that are only carried as values.
- WebTools' own `HttpFailure` is **not** stackless (it extends `Exception` with the plain two-argument constructors),
  so it is no precedent for the stackless half of this base; MyGameTools is.

### F10. The organisation's precedent (common practice, in-repo)

- WebTools `catchNonFatal`: `internal inline fun <T> catchNonFatal(block: () -> T): Result<T>`, catching `Exception`,
  rethrowing `CancellationException`, not catching `Error`, duplicated per module, with tests for value, failure
  identity, rethrown cancellation, a timeout around a suspend call inside, and an `Error` propagating
  (`CatchNonFatalComponentTest`). The semantics match option A′ below; the recommended design differs from it exactly in
  the capture of a foreign `CancellationException`, and WebTools needed that difference in `LoaderRunner` already.
- WebTools' marker for subclassing `HttpFailure` is `@SubclassOptInRequired(ExperimentalForInheritanceWebToolsApi::class)`.
  `BotToolsException` is meant to be extended by other modules and by plugins, so it carries no such gate (the port
  marker is a separate question).
- MyGameTools' stackless leaves are `NoSuchElementException` subclasses that return `Result.failure` and are thrown only
  when a caller unwraps; their test asserts empty `stackTrace`, still empty after a throw/catch, and `fillInStackTrace()`
  returning the same instance.

## 4. How comparable projects do it

| Project, version | Symbol | Shape |
|---|---|---|
| kotlin-result 2.3.1 | `RunSuspendCatching.kt`, `runSuspendCatching` | `public inline fun <V> runSuspendCatching(block: () -> V): Result<V, Throwable>` plus `public inline infix fun <T, V> T.runSuspendCatching(block: T.() -> V)`; `runCatching(block).throwIf { it is CancellationException }` |
| Arrow 2.3.0.1 | `Either.catch`, `arrow.core.raise.catch`, `Throwable.nonFatalOrThrow`, `NonFatal` | `public inline fun <R> catch(f: () -> R): Either<Throwable, R>`; `try { block() } catch (t: Throwable) { catch(t.nonFatalOrThrow()) }`; `NonFatal` excludes `VirtualMachineError`, `ThreadDeath`, `InterruptedException`, `LinkageError`, `CancellationException` |
| Now in Android (main, 2026-10-20) | `SyncUtilities.kt`, `suspendRunCatching` | `private suspend fun <T> suspendRunCatching(block: suspend () -> T): Result<T>`; `catch (cancellationException: CancellationException) { throw cancellationException } catch (exception: Exception) {…}` |
| WebTools `3cbbd37` | `catchNonFatal`; `runLoader`; `Result.flatMap` | `internal inline`; Exception only; rethrow `CancellationException`; `runLoader` adds `currentCoroutineContext().ensureActive()` and wraps a foreign one |
| kotlinx.coroutines 1.11.0 | `Deferred.await`, `launch`, `CoroutineExceptionHandler` KDoc | the `ensureActive` idiom; `launch` also shows wrapping a foreign cancellation in `IllegalStateException("deferred was cancelled", e)` |
| detekt 2.0.0-alpha.6 | `SuspendFunSwallowedCancellation` | accepts rethrow-first and `ensureActive`-first (F1) |
| Kotlin stdlib 2.5.0 | `Result` | no `flatMap`; `mapCatching`/`recoverCatching` wrap `runCatching` |

## 5. Pitfalls and regrets

- **The silent coroutine.** A `CancellationException` that escapes a `launch` body ends it as cancelled, with nothing
  logged. A design that rethrows every `CancellationException` (kotlin-result, Arrow, Now in Android, WebTools'
  `catchNonFatal`) does this for an inner `withTimeout` and for `await` on someone else's cancelled `Deferred`. Both are
  common in a library with caching and shared loaders.
- **A captured foreign `CancellationException` is a booby trap on the way out.** In a `Result`, it behaves like any
  failure until `getOrThrow()` (or `foldFailure`'s rethrow of "anything else") throws it into a coroutine that is not
  cancelled, which then dies silently. Ports and providers therefore map such a value to one of their own kinds
  (`StorageException.Unexpected(cause)`, a timeout kind) rather than passing it up.
- **Wrapping `emit`.** The `ensureActive` design captures `AbortFlowException` thrown by `emit` when a downstream
  operator (`take`, `first`) is done, which makes an upstream `flow { … }` continue after it was aborted. The rule for
  `emit` is "rethrow every `CancellationException`" (#1814, 2024-02-14). `suspendCatching` must not wrap `emit` or a
  collector body; its KDoc says so.
- **`ensureActive` is conditional on purpose.** An unconditional `ensureActive()` in the clause would replace every real
  exception, not just cancellations, with the caller's cancellation, contrary to the prompt cancellation guarantee. The
  conditional form also happens to be the only one detekt accepts.
- **A block that fails with a non-cancellation exception while the caller is cancelled** returns `Result.failure`.
  This is by design (cancellation does not take precedence over exceptions) and the caller's cancellation surfaces at
  its next suspension point. A cancelled caller may therefore log a spurious failure; callers that care check
  `isActive` before reporting.
- **Normal return while cancelled** returns the success. `suspendCatching` is not itself a suspension point; the
  prompt-cancellation guarantee belongs to the suspending operations inside the block.
- **Brace or receiver drift trips the lint.** Writing the clause as `if (e is CancellationException) { currentCoroutineContext().ensureActive() }`
  or `coroutineContext.ensureActive()` is reported by the rule even though it behaves the same (F1).
- **The rule is vacuous for the inline form** (F1, F5), and silent about `mapCatching`/`recoverCatching` (F8).
- **`Result` and mocks.** MockK's handling of `suspend … : Result<T>` is the earlier findings' concern
  (`docs/plans/1-bottools-consolidation/research/idiomatic-kotlin-api-shape.md` §3 F6, which recommends hand-written
  fakes); nothing here changes it.
- **Public `inline` + `reified` helpers are unavailable to Java** and are compiled into consumers. Both properties are
  acceptable for a Kotlin-first library; they are the price of `recoverFailure`.

## 6. Recommendation for this repo

### 6.1 The contract and its form

```kotlin
// bottools-core, package com.spartanlabs.bottools.result (file Results.kt), Stable Core
public suspend fun <T> suspendCatching(block: suspend () -> T): Result<T> =
    try {
        Result.success(block())
    } catch (e: Exception) {
        if (e is CancellationException) currentCoroutineContext().ensureActive()
        Result.failure(e)
    }
```

(`CancellationException` is `kotlin.coroutines.cancellation.CancellationException`, the stdlib type, as in WebTools and the
build's compliant fixture.) The KDoc states, in this order:

1. A value is returned as `Result.success`.
2. An `Exception` is returned as `Result.failure`, the same instance.
3. A `CancellationException` while the calling coroutine is no longer active is rethrown as the caller's own
   cancellation; the instance thrown may differ from the one the block threw.
4. A `CancellationException` while the caller is still active is returned as `Result.failure`, unchanged. Examples: the
   `TimeoutCancellationException` of a `withTimeout` inside the block; the exception `await` rethrows from a cancelled
   `Deferred`; one thrown by code that is not cancelling anyone.
5. An `Error` is never caught.
6. A normal return, or a non-cancellation exception, while the caller is cancelled is returned as a value; the
   cancellation is seen at the caller's next suspension point.
7. Do not wrap `emit` of a `Flow`. Do not rethrow a captured `CancellationException` without
   `ensureActive()`; map it to a failure kind instead.

No receiver form: `T.suspendCatching` adds an extension on every type for no gain over `suspendCatching { x.foo() }`.

### 6.2 Behaviour table

Designs: **R** stdlib `runCatching` (baseline, never used). **A** kotlin-result: rethrow every `CancellationException`,
capture `Throwable`. **A′** WebTools / Now in Android: rethrow every `CancellationException`, capture `Exception`.
**D** Arrow: rethrow `CancellationException` and the fatal set, capture the rest. **B** recommended: `ensureActive`
idiom, capture `Exception`. **C** B plus "rethrow any foreign `CancellationException` other than a timeout".

| Case | R | A | A′ | D | B (recommended) | C |
|---|---|---|---|---|---|---|
| 1. Caller cancelled while the block runs (block throws its `CancellationException`) | captured as failure; the caller carries on (violates the requirement) | rethrown | rethrown | rethrown | `ensureActive` throws the caller's cancellation | same as B |
| 2. Block's inner `withTimeout` fires, caller active (`TimeoutCancellationException`) | failure | rethrown: the caller is cancelled silently (the timeout trap) | same as A | same as A | failure(`TimeoutCancellationException`), unchanged | same as B |
| 3. Block awaits a cancelled `Deferred`, caller active | failure | rethrown: caller ends cancelled | same as A | same as A | failure(the `CancellationException`), unchanged | rethrown, as A |
| 4. Ordinary exception (`IOException`, `IllegalStateException`) | failure | failure | failure | failure | failure | failure |
| 5. `Error` | `OutOfMemoryError`, `StackOverflowError`, `LinkageError`: all captured | all captured | all propagate | `VirtualMachineError` (both), `LinkageError`, `ThreadDeath` propagate; `AssertionError`, `NotImplementedError` captured | all propagate | all propagate |
| 6. User code throws a `CancellationException` with nothing cancelled | failure | rethrown: caller ends cancelled | same as A | same as A | failure, unchanged | rethrown (a timeout would be captured) |
| 7. (added) A downstream operator aborts `emit` inside the block | captured (wrong) | rethrown (right) | rethrown (right) | rethrown (right) | captured (wrong; documented limit) | rethrown (right) |

Reading the table: A, A′ and D protect case 7 and lose cases 2, 3 and 6; B protects 2, 3 and 6 and loses case 7, which
the maintainers' guidance itself assigns to "rethrow everything"; C protects 2 and 7 and loses 3 and 6. This library's
blocks await shared loaders and cache fills (case 3, which WebTools already had to patch by hand) and almost never wrap
`emit`, which is why B is recommended. Case 5 for B/C follows from catching `Exception`.

### 6.3 Tier, and why the evidence settles it

State plainly: **Stable Core.** The behaviour that matters most (cases 1, 4, 5) is established consensus across the
maintainers, the library's KDoc, the lint rule and every comparable helper. The disputed area is what the
*coroutines library* should do with a stored foreign cancellation. `suspendCatching`'s contract avoids depending on it:
it says "anything that is not the caller's own cancellation is returned", and tests pin that. If kotlinx.coroutines
later makes `await` throw a different exception for a cancelled `Deferred`, case 3's value changes class, and the
documented contract (a captured exception that is not the caller's cancellation) stays true. What would force a change
is an upstream mechanism that makes `ensureActive` wrong for the caller's own cancellation; nothing in the sources
points to one. Experimental would also be defensible, but would put an opt-in on every module that calls it
for a behaviour the sources agree on.

### 6.4 The other helpers

```kotlin
public inline fun <T, R> Result<T>.foldFailure(
    onSuccess: (T) -> R,
    onFailure: (BotToolsException) -> R,
): R = fold(onSuccess, { e -> if (e is BotToolsException) onFailure(e) else throw e })

public inline fun <T, R> Result<T>.flatMap(transform: (T) -> Result<R>): Result<R> =
    fold({ transform(it) }, { Result.failure(it) })

public inline fun <reified F : BotToolsException, T> Result<T>.recoverFailure(transform: (F) -> T): Result<T> =
    fold({ Result.success(it) }, { e -> if (e is F) Result.success(transform(e)) else Result.failure(e) })
```

- All three use only public declarations, so none needs `@PublishedApi`. Only `recoverFailure` is `reified`.
- `foldFailure` ends the chain, so a failure that is not a `BotToolsException` has nowhere to go and is rethrown (a
  programming error or a foreign `Throwable` that should not be in a port's result). `recoverFailure` returns a `Result`,
  so it passes unmatched failures through as values. Document the asymmetry.
- `flatMap` takes the organisation's existing name (the three internal copies in WebTools) and Arrow's, over
  kotlin-result's `andThen`.
- Mapping one failure kind to another is `fold(onSuccess = …, onFailure = { Result.failure(Mapped(it)) })` (WebTools'
  `CallDispatch` writes exactly that once). A `mapFailure` is not recommended until a second call site exists; adding
  it later is source- and binary-compatible.
- If the set must shrink, drop `recoverFailure` first: it has the least evidence and callers can write the `when` over
  a `foldFailure`.
- Callers must not use `mapCatching` or `recoverCatching` with a suspending lambda; the detekt configuration could ban
  both through `ForbiddenMethodCall` (to be tried when the build next changes).

### 6.5 The failure base

```kotlin
public abstract class BotToolsException protected constructor(
    message: String?,
    cause: Throwable? = null,
) : Exception(message, cause, true, false)
```

- `abstract` is still open for extension by other modules and plugins; `StorageException` and `ConfigFailure` extend it,
  and `NotFound`, `Conflict`, `Busy`, `SchemaTooNew`, `Corrupt`, `Unexpected` extend `StorageException`. The parent
  design says "open"; a bare `BotToolsException` has no meaning, as WebTools' `abstract class HttpFailure` shows, so
  `abstract` is a refinement, to be kept only if it does not conflict with a type listed as open in the parent design.
- `enableSuppression` stays `true`; only `writableStackTrace` is `false`. Each failure is a fresh instance, not a shared
  singleton, so nothing argues for disabling suppression, and `use {}` close failures then still attach.
- Every kind that wraps lower-level behaviour takes the `cause`. Messages carry the type's constant text plus named,
  non-sensitive fields (WebTools' `HttpFailure` rule), never a secret.
- Tests, in the component set: `stackTrace` is empty before and after a throw/catch; `fillInStackTrace()` leaves it
  empty; a subclass built with a cause prints the cause's frames; `suspendCatching` satisfies the table cases below.

### 6.6 What the component tests prove for `suspendCatching`

With `kotlinx-coroutines-test` `runTest`: (1) a value; (2) an `IOException` returns the same instance; (3) a `launch`
that is cancelled while the block is in `delay` never runs the code after `suspendCatching` and the job completes as
cancelled; (4) the same under an outer `withTimeout`, which surfaces as `TimeoutCancellationException` from the outer
call; (5) an inner `withTimeout` returns `Result.failure` holding a `TimeoutCancellationException` while the caller
stays active; (6) `await` of a cancelled `Deferred` returns a failure; (7) a `CancellationException` thrown by the block
with no cancellation returns a failure and the caller continues; (8) `OutOfMemoryError`, `StackOverflowError`,
`NoClassDefFoundError` and `AssertionError` propagate, using `assertFailsWith`; (9) a cancelled caller whose block
throws an `IOException` receives the failure and is cancelled at its next `yield()`. Test code that uses `try`/`catch`
around suspend calls is itself checked by `detektTest` and must follow the same shapes.

### 6.7 Considerations

- **`InterruptedException`.** Recommended: captured like any other `Exception`. Arrow and Scala's `NonFatal` rethrow it;
  kotlin-result, Now in Android and WebTools capture it. Coroutines translate interruption through `runInterruptible`
  into a `CancellationException` already, and the other path (an `ExecutorService` shutdown interrupting a blocked
  thread) does not reach coroutine code in this library. If it is changed to "rethrown" later it is a behaviour change,
  so choose before publishing.
- **Wrapping a foreign `CancellationException` into a library failure** (kotlinx's own `launch` KDoc idiom) instead of
  returning it unchanged. Not recommended: it makes the primitive's return type depend on the exception class, and ports
  already map unknown exceptions to `Unexpected`. The cost of leaving it unchanged is the booby trap in §5.
- **Rethrow-first shape (A′) instead of B** if the plan prefers the simplest contract ("every `CancellationException`
  propagates"). It passes detekt and has the only real build run in this repository behind it. It keeps the silent
  coroutine pitfall (cases 2, 3, 6) and WebTools' `runLoader` workaround.

## 7. Load-bearing claims

Each claim has a verbatim quote from its source.

1. **The rule inspects only the first clause whose parameter is `CancellationException` or a supertype.** Quote: "`return // Only need to analyse the first CancellationException superclass instance`". Source: [`SuspendFunSwallowedCancellation.kt` at v2.0.0-alpha.6](https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-rules-coroutines/src/main/kotlin/dev/detekt/rules/coroutines/SuspendFunSwallowedCancellation.kt). Applies to 2.0.0-alpha.6.
2. **A `try` is inspected only inside a suspend function and only when its block has a suspend call.** Quote: "`if (function?.isSuspend != true || !expression.tryBlock.hasSuspendCalls()) {`" followed by "`return`". Same source and version.
3. **An immediate rethrow is accepted; other work first is not.** Quote: "`val wasRethrownAtStart = catchClause.exceptionWasRethrown(parameter) &&`" and "`!catchClause.doesAnythingElseBeforeRethrowing()`". Same source and version.
4. **The `ensureActive` form must be the first statement, a one-line `if`, with the exact receiver and selector text.** Quote: "`val ensureActiveExpression = ifAtStart.then as? KtDotQualifiedExpression ?: return false`" and "`ensureActiveExpression.receiverExpression.text == "currentCoroutineContext()" &&`" / "`ensureActiveExpression.selectorExpression?.text == "ensureActive()"`". Same source and version.
5. **The spec accepts the `ensureActive` shape with either `CancellationException` spelling and rejects the variants named in F1.** Quote: "`fun `does not report when using ensureActive approach to handle cancellation`(cancellationException: String)`" and "`fun `report when ensureActive is not the first thing inside catch`()`" and "`fun `report when using checking for some other exception type`()`". Source: [`SuspendFunSwallowedCancellationSpec.kt` at v2.0.0-alpha.6](https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-rules-coroutines/src/test/kotlin/dev/detekt/rules/coroutines/SuspendFunSwallowedCancellationSpec.kt). Applies to 2.0.0-alpha.6.
6. **Invoking a suspend-typed value counts as a suspend call; a try in a non-suspend function is not inspected.** Quote: "`fun `does report when suspend function is invoked`()`" (body: "`val suspendBlock = suspend { }`", "`runCatching {`", "`suspendBlock()`") and "`fun `doesnt report if the try-catch block is not in a suspending context`()`". Same spec and version.
7. **The rule matches only `kotlin.runCatching`.** Quote: "`private val RUN_CATCHING_CALLABLE_ID = CallableId(`" with "`packageName = FqName("kotlin"),`" and "`callableName = Name.identifier("runCatching")`"; and "`if (callableId != RUN_CATCHING_CALLABLE_ID) return`". Same source and version.
8. **kotlinx.coroutines documents the idiom for `Deferred.await`.** Quote: "`} catch (e: CancellationException) {`" "`currentCoroutineContext().ensureActive() // throws if the current coroutine was cancelled`" "`processException(e) // if this line executes, the exception is the result of `await` itself`". Source: [`Deferred.kt` at 1.11.0](https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-core/common/src/Deferred.kt). Applies to 1.11.0.
9. **`await` can throw `CancellationException` for two reasons.** Quote: "This means that [await] can throw [CancellationException] in two cases: - if the coroutine in which [await] was called got cancelled, - or if the [Deferred] itself got completed with a [CancellationException]." Same source and version.
10. **`launch`'s KDoc calls the behaviour legacy and shows both the idiom and the wrapping.** Quote: "This is a legacy behavior that cannot be changed in a backward-compatible way. Use [ensureActive] and [isActive] to distinguish between cancellation and failure". Source: [`Builders.common.kt` at 1.11.0](https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-core/common/src/Builders.common.kt). Applies to 1.11.0.
11. **`CoroutineExceptionHandler`'s KDoc uses the same idiom.** Quote: "`if (e is CancellationException) ensureActive()`". Source: [`CoroutineExceptionHandler.kt` at 1.11.0](https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-core/common/src/CoroutineExceptionHandler.kt). Applies to 1.11.0.
12. **`ensureActive` and `currentCoroutineContext` are public and stable at 1.11.0.** Quote: "`public fun CoroutineContext.ensureActive() {`" ([`Job.kt`](https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-core/common/src/Job.kt)) and "`public suspend inline fun currentCoroutineContext(): CoroutineContext = coroutineContext`" ([`CoroutineScope.kt`](https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-core/common/src/CoroutineScope.kt)). Applies to 1.11.0.
13. **The maintainers' recommended pattern and the reason for the conditional.** Quote: "The pattern without `if (e is CancellationException)` isn't in line with the **prompt cancellation guarantee** that a lot of our functions give. In essence, **prompt cancellation** states that cancellation of the calling coroutine takes precedence over normal values, but not over exceptions." Source: [kotlinx.coroutines #3658, comment of 2024-02-14](https://github.com/Kotlin/kotlinx.coroutines/issues/3658). Read 2026-12-06.
14. **The `emit` exception.** Quote: "It's also *not* correct to assume that a `CancellationException` is safe to ignore if the current coroutine was not cancelled. For example, `Flow` can throw `CancellationException` from `emit` to signal completion, but the current coroutine is not cancelled." Source: [kotlinx.coroutines #1814, comment of 2024-02-14](https://github.com/Kotlin/kotlinx.coroutines/issues/1814). Read 2026-12-06.
15. **No version of `runCatching` fits the library as it is, per a maintainer.** Quote: "Bad news: there's no version of `runCatching` that *correctly* supports what the coroutines library currently has." Same issue, same comment.
16. **The maintainers' question on `ensureActive`.** Quote: "why do you prefer `runCatching` that ignores `CancalletionException` instead of `runCatching` that catches all, but invokes `ensureActive` right after?" Source: [#1814, comment of 2022-10-07](https://github.com/Kotlin/kotlinx.coroutines/issues/1814). Read 2026-12-06.
17. **#1814 and #3658 are open.** Quote (titles): "Provide a `runCatching` that does not handle a `CancellationException` but re-throws it instead." and "CancellationException can be thrown not only to indicate cancellation". State OPEN, `gh issue view`, read 2026-12-06.
18. **`AbortFlowException` is a `CancellationException` that `emit` can throw.** Quote: "`) : CancellationException("Flow was aborted, no more elements needed") {`". Source: [`FlowExceptions.kt` at 1.11.0](https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-core/jvm/src/flow/internal/FlowExceptions.kt). Applies to 1.11.0.
19. **kotlin-result rethrows every `CancellationException` and captures `Throwable`.** Quote: "`return runCatching(block).throwIf {`" "`it is CancellationException`". Source: [`RunSuspendCatching.kt` at 2.3.1](https://github.com/michaelbull/kotlin-result/blob/2.3.1/kotlin-result-coroutines/src/commonMain/kotlin/com/github/michaelbull/result/coroutines/RunSuspendCatching.kt). Applies to 2.3.1.
20. **Arrow's fatal set includes `CancellationException`.** Quote: "`is VirtualMachineError, is ThreadDeath, is InterruptedException, is LinkageError, is CancellationException -> false`". Source: [`NonFatal.kt` (androidAndJvmMain) at 2.3.0.1](https://github.com/arrow-kt/arrow/blob/2.3.0.1/arrow-libs/core/arrow-exception-utils/src/androidAndJvmMain/kotlin/arrow/core/NonFatal.kt). Applies to 2.3.0.1.
21. **Arrow's `catch` rethrows through `nonFatalOrThrow`.** Quote: "`} catch (t: Throwable) {`" "`catch(t.nonFatalOrThrow())`". Source: [`Raise.kt` at 2.3.0.1](https://github.com/arrow-kt/arrow/blob/2.3.0.1/arrow-libs/core/arrow-core/src/commonMain/kotlin/arrow/core/raise/Raise.kt). Applies to 2.3.0.1.
22. **Now in Android's helper is non-inline with a suspend block.** Quote: "`private suspend fun <T> suspendRunCatching(block: suspend () -> T): Result<T> = try {`" and "`} catch (cancellationException: CancellationException) {`". Source: [`SyncUtilities.kt` on main, commit date 2026-10-20](https://github.com/android/nowinandroid/blob/main/core/data/src/main/kotlin/com/google/samples/apps/nowinandroid/core/data/SyncUtilities.kt).
23. **The stdlib `Result` has no `flatMap`, and `mapCatching` and `recoverCatching` use `runCatching`.** Quote: "`isSuccess -> runCatching { transform(value as T) }`" and "`else -> runCatching { transform(exception) }`". Source: [`Result.kt` at v2.4.0](https://github.com/JetBrains/kotlin/blob/v2.4.0/libraries/stdlib/src/kotlin/util/Result.kt); the v2.5.0 file declares "`public inline fun <R, T> Result<T>.mapCatching(transform: (value: T) -> R): Result<R> {`" and no `flatMap`. Applies to Kotlin 2.4.0 and 2.5.0.
24. **Public inline functions are compiled into consumers and may not use non-public declarations.** Quote: "This imposes certain risks of binary incompatibility caused by changes in the module that declares an inline function in case the calling module is not re-compiled after the change." and "public API inline functions are not allowed to use non-public-API declarations". Source: [Kotlin docs, inline functions](https://kotlinlang.org/docs/inline-functions.html). Read 2026-12-06.
25. **The protected four-argument `Throwable` constructor disables the stack trace.** Quote: "If the writable stack trace is false, this constructor will not call `fillInStackTrace()`, a `null` will be written to the `stackTrace` field, and subsequent calls to `fillInStackTrace` and `setStackTrace(StackTraceElement[])` will not set the stack trace. If the writable stack trace is false, `getStackTrace()` will return a zero length array." Source: [JDK 21 `Throwable`](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Throwable.html). Applies to JDK 21.
26. **A cause's backtrace is part of the outer exception's printout.** Quote: "The backtrace for a throwable with an initialized, non-null cause should generally include the backtrace for the cause." Same source.
27. **Suppression should normally stay on.** Quote: "Disabling of suppression should only occur in exceptional circumstances where special requirements exist". Same source.
28. **Stack trace filling dominates exception cost.** Quote: "Thus, we conclude that the dominating performance effect is the filling in of the stack trace." Source: [Shipilev, "The Exceptional Performance of Lil' Exception"](https://shipilev.net/blog/2014/exceptional-performance/), last updated 2016-02-02.
29. **WebTools' `catchNonFatal` and its tests.** Quote: "`internal inline fun <T> catchNonFatal(block: () -> T): Result<T> =`" and "`} catch (e: CancellationException) {`" "`throw e`". Source: [`NonFatal.kt` in `webtools-http` at `3cbbd37`](https://github.com/SpartanLaboratories/WebTools/blob/3cbbd37a02df530beffb0455ce4c2ee53fc6e2dc/webtools-http/src/commonMain/kotlin/com/spartanlabs/webtools/http/NonFatal.kt).
30. **WebTools needed the `ensureActive` discrimination for loaders.** Quote: "`// catchNonFatal rethrows a cancellation; this is the one place that tells the runner's own from the loader's.`" and "`currentCoroutineContext().ensureActive()   // rethrows when this coroutine itself is cancelled`". Source: [`LoaderRunner.kt` at `3cbbd37`](https://github.com/SpartanLaboratories/WebTools/blob/3cbbd37a02df530beffb0455ce4c2ee53fc6e2dc/webtools-http/src/commonMain/kotlin/com/spartanlabs/webtools/http/LoaderRunner.kt).
31. **WebTools hand-copies `flatMap` per module.** Quote: "`// Deliberately duplicated: webtools-udp/src/main/kotlin/com/spartanlabs/webtools/udp/ResultExtensions.kt and`" and "`internal inline fun <T, R> Result<T>.flatMap(transform: (T) -> Result<R>): Result<R> =`". Source: [`ResultExtensions.kt` in `webtools-http` at `3cbbd37`](https://github.com/SpartanLaboratories/WebTools/blob/3cbbd37a02df530beffb0455ce4c2ee53fc6e2dc/webtools-http/src/commonMain/kotlin/com/spartanlabs/webtools/http/ResultExtensions.kt).
32. **MyGameTools' stackless precedent.** Quote: "**Stackless by design**: no stack trace is recorded, so a miss costs two small objects" and "`override fun fillInStackTrace(): Throwable = this`". Source: [`UnzonedEntityException.kt` at `a8589e9`](https://github.com/SpartanLabsGaming/MyGameTools/blob/a8589e9d28becad0841a06b7ca778fc6fbaaf600/gametools-world/src/main/kotlin/com/spartanlabs/gaming/world/zone/UnzonedEntityException.kt).
33. **kotlinx.coroutines' own stackless exceptions use the override with a debug switch.** Quote: "`override fun fillInStackTrace(): Throwable {`" "`if (DEBUG) return super.fillInStackTrace()`". Source: `FlowExceptions.kt` at 1.11.0 (claim 18's link).
34. **detekt 2.0.0-alpha.6 ships `ForbiddenMethodCall`, inactive by default.** Quote: "`ForbiddenMethodCall:`" "`active: false`" "`methods:`". Source: [`default-detekt-config.yml` at v2.0.0-alpha.6](https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-core/src/main/resources/default-detekt-config.yml).
35. **Catching `CancellationException` breaks propagation (documentation page).** Quote: "Catching `CancellationException` can break the cancellation propagation. If you must catch it, rethrow it to let the cancellation propagate correctly through the coroutine hierarchy." Source: [`docs/topics/cancellation-and-timeouts.md` at 1.11.0](https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/docs/topics/cancellation-and-timeouts.md).

Repository facts (not claims above): the parent design states the intent at `docs/plans/1-bottools-consolidation/architecture.md:1311`-`1319` and
that "job iterations catch `Exception`" at `:809`-`:814`; the detekt configuration switches the rule on in `config/detekt/detekt.yml`;
the current `bottools-core` main sources hold only the two marker annotations.

## 8. Gaps

- **Nothing was executed.** The detekt acceptance of the recommended body is established by reading the rule and its
  spec, not by running detekt 2.0.0-alpha.6 on it. The `ensureActive`-first shape has no run in this repository (only
  the rethrow-first shape does, in `DetektSuspendFunSwallowedCancellationIntegrationTest`). That `block()` is seen as a
  suspend call, and so the clause is inspected, is inferred from the spec's `suspendBlock()` case.
- **A Kotlin subclass calling the protected four-argument `Exception` constructor in its primary supertype call** was
  seen in other projects only through a secondary constructor's `super(...)`; the primary form should compile
  identically but was not compiled here. The unit's stackless test will show it.
- **The absence of a catching helper in kotlinx.coroutines 1.11.0** rests on a search of `CHANGES.md` and issue search
  (no hit), not a quotation.
- **The mangled JVM name and ABI-dump line of a `suspend` function returning `Result`** are not established here; that
  belongs to the question on the binary surface.
- **Whether `ForbiddenMethodCall` can match `kotlin.Result.mapCatching` and `kotlin.recoverCatching` under type
  resolution** was not tried.
- **`InterruptedException`**: practice is split (Arrow and Scala against kotlin-result, Now in Android, WebTools) with no
  maintainer statement either way; the recommendation (capture) is a judgement, flagged as a Consideration.
- **The effect of coroutine stack-trace recovery on stackless failures that are rethrown** is inferred from the JDK
  Javadoc and `recoverStackTrace`'s source, not run.
- **Performance of the non-inline form** is argued, not measured. No benchmark exists for this library, and the ports'
  I/O dominates by orders of magnitude.
- **Whether `abstract` conflicts with the parent design's "open"** for `BotToolsException` depends on whether any
  type needs to instantiate the base directly; no such need was found.
