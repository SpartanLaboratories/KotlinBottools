# Which opt-in marker gates implementing a core interface, and how the published interfaces behave at the binary level on Kotlin 2.5

## 1. Question

Which opt-in marker makes implementing a `bottools-core` port (and the other core interfaces the library extends in feature
releases) a compile error until the implementer opts in, while calling the port stays Stable Core? How are the gated
interfaces declared (`interface` or `fun interface`)? And are value-class ids and `kotlin.Result` in `suspend` interface
methods safe on Kotlin 2.5, in the API dump, across modules, and under test (does this unit need MockK)?

An answer has to meet these requirements:

- the gated interfaces stay in the binary-compatibility-validator 0.18.2 dump, stable to call;
- Dokka 2.3.0 with `reportUndocumented` and `failOnWarning` renders the marker and the gated interfaces with no warning;
- an implementer in another module of this library (`bottools-data-sqlite`), the in-module implementer (`InMemoryStorage`)
  and a test fake each have a one-line way to opt in;
- the marker's tier statement agrees with the organisation's three stability tiers (Stable Core, Supported Extension,
  Experimental).

Everything marked **measured** below was run on 2026-12-06 in throwaway projects outside the repository: the Kotlin
compiler `kotlin-compiler-embeddable` 2.5.0-RC (the compiler this build pins) at `-language-version 2.5 -api-version 2.5`
with kotlinx-coroutines 1.11.0; and a Gradle 9.7.1 project with Kotlin Gradle plugin 2.5.0-RC, Dokka 2.3.0,
binary-compatibility-validator 0.18.2, `explicitApi()`, a JDK 21 toolchain, MockK 1.14.13, JUnit 5.11.4 and
kotlinx-coroutines-test 1.11.0. The probe sources are described in the findings; nothing in this repository was changed.

## 2. Bottom line

- **Use a dedicated inheritance marker, `ExperimentalForInheritanceBotToolsApi`, as the argument of
  `@SubclassOptInRequired` on every gated interface.** Shape it exactly like WebTools' `ExperimentalForInheritanceWebToolsApi`:
  `@RequiresOptIn(level = ERROR)`, `@Retention(BINARY)`, `@MustBeDocumented`, empty `@Target()`, Stable Core, never removed.
  Reusing `ExperimentalBotToolsApi` as the argument also leaves the interfaces in the dump (measured, and by the validator's
  source), but it merges two different promises ("this may change" and "implementing this may break") so that one module-wide
  `-opt-in` of the first silently grants the second. A Supported Extension with no opt-in cannot be reconciled with adding
  abstract members to ports in feature releases, because the tier carries the Stable Core semver promise.
- **`@SubclassOptInRequired` is stable on Kotlin 2.5.** It is `@SinceKotlin("2.1")` and `@WasExperimental(ExperimentalSubclassOptIn::class)`;
  it compiled with no further opt-in on 2.5.0-RC. It takes several markers (`vararg markerClass`), and every one is then required
  (measured). It is **not applicable to a `fun interface`** (compile error, measured), so a gated seam is a plain `interface`.
  A `fun interface` that extends a gated interface cannot be declared by a consumer without the opt-in, but a lambda
  conversion of one the library declares carries no gate (measured), so a seam that must stay lambda-implementable cannot also be gated.
- **The gate bites exactly where an implementer is written:** a class (same module included, so `InMemoryStorage` needs
  `@OptIn`), an anonymous `object :`, `by` delegation, a sub-interface, an abstract-class subclass. It does not propagate: a
  sub-interface needs its own `@SubclassOptInRequired` to stay gated, and nested classes are not covered. Calling, passing, and
  `mockk<Port>()` need nothing (all measured on 2.5.0-RC).
- **Validator 0.18.2: `nonPublicMarkers` matches the annotation's own class name, never its arguments.** An interface annotated
  `@SubclassOptInRequired(ExperimentalBotToolsApi::class)` or `@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)`
  stays in the dump in both cases (source read and measured). The marker class itself is listed in the dump as a public
  annotation class (measured). The dump records nothing of `@SubclassOptInRequired`, so removing a gate would pass `apiCheck`;
  the annotation is in the class file as `RuntimeInvisibleAnnotations`, so a small test can guard it. Dokka 2.3.0 renders
  `@SubclassOptInRequired(markerClass = [ExperimentalForInheritanceBotToolsApi::class])` in the signature and the
  empty-`@Target()` marker as `@Target annotation class …`, with no warning (measured).
- **Value-class ids and `Result` in non-inline `suspend` interface methods are safe on 2.5.0-RC**: overridden across modules,
  with real suspension, through `by` delegation, in generic keyed stores with a value-class type argument, as default methods,
  and in the dump (mangled names such as `get-QhCfeAc`). Two avoidances: no `suspend inline` function returning `Result`
  that crosses a module boundary (KT-92303, a 2.5.0 regression, reproduced here on 2.5.0-RC), and no `-jvm-default=disable` (KT-78303).
- **This unit's tests do not need MockK.** The contract suite runs against the real `InMemoryStorage`, and configuration
  tests take their inputs as values, so nothing here is a mock. MockK 1.14.13 (2026-12-01) handles an explicit
  `suspend fun …: Result<T>` port correctly (12 of 13 probe shapes, including the shapes of its issues #1639 and #1336) and still fails the
  type-parameter shape of #1073 (`Action<P, R>` with `R = Result<String>`). Declare MockK in the first later unit that
  mocks something, and keep `Result` out of type arguments of suspend returns where that unit mocks the concrete class.

## 3. Findings

### F1. `@SubclassOptInRequired` is stable at Kotlin 2.5; it was experimental until 2.1.0 (established consensus, stdlib source at v2.5.0-RC)

- Declaration at `v2.5.0-RC`: `@Target(CLASS) @Retention(BINARY) @MustBeDocumented @SinceKotlin("2.1")
  @WasExperimental(ExperimentalSubclassOptIn::class) public annotation class SubclassOptInRequired(vararg val markerClass: KClass<out Annotation>)`.
  Its KDoc limits it: "Uses of this annotation are limited to open and abstract classes, and non-`fun` interfaces. Any other uses
  allowed by `CLASS` annotation target yield a compilation error." ([`OptIn.kt` at v2.5.0-RC](https://github.com/JetBrains/kotlin/blob/v2.5.0-RC/libraries/stdlib/src/kotlin/annotations/OptIn.kt)).
- Before it, the language feature was gated by `ExperimentalSubclassOptIn` (`@SinceKotlin("1.8")`, itself `@RequiresOptIn`,
  "This annotation marks the experimental preview of the language feature"). `@WasExperimental` ties the stable form to that
  marker, so code compiled against a 2.0 toolchain needed `@OptIn(ExperimentalSubclassOptIn::class)`. kotlinx.coroutines 1.11.0
  still carries that `@OptIn` on `SharedFlow` for its own older language floor. This build is at language and API version 2.5,
  so no `ExperimentalSubclassOptIn` opt-in is needed (measured: nothing of the kind appears in any probe).
- Kotlin 2.1.0's release notes introduce it among the ordinary language updates, not the preview list
  ([What's new in 2.1.0](https://kotlinlang.org/docs/whatsnew21.html)).
- Several markers: the parameter is a `vararg`. Measured: with `@SubclassOptInRequired(A::class, B::class)` an implementer that
  opts in to `A` only is rejected with B's message, so all listed markers are required.

### F2. Behaviour of the gate on each implementer shape (measured, Kotlin 2.5.0-RC, `-language-version 2.5`)

Probe: a library module with a gated multi-method interface `Port` (suspend methods taking a value-class id, returning
`Result<…>`), consumed from a second module; error text "this class or interface requires opt-in to be implemented".

| Shape | Result |
|---|---|
| `class N1 : Port` in another module | compile error |
| `object : Port { … }` in another module | compile error |
| `class N3(p: Port) : Port by p` (delegation) | compile error |
| `interface N4 : Port` in another module | compile error; opting in with `@OptIn` makes the declaration legal, and the sub-interface is then **not** gated (no propagation) unless it carries its own `@SubclassOptInRequired(Marker)` |
| `@SubclassOptInRequired(Marker) interface Sub2 : Port` | compiles with no `@OptIn`; propagates the gate to Sub2's implementers |
| abstract class gated, `class N8 : Base()` | compile error |
| `@SubclassOptInRequired` on a `fun interface` | **compile error**: "'@SubclassOptInRequired' is not applicable to 'fun interface'." |
| a library `fun interface Hook` (not gated): `Hook { id -> Result.success(…) }` in a consumer | compiles, runs, returns `Success(hook-8)` |
| a library `fun interface FunExtendingGated : Gated1` (declared under `@OptIn`): `FunExtendingGated { 5 }` in a consumer | **compiles with no opt-in**: SAM conversion of a library-declared fun interface carries no gate |
| `fun interface N7 : Gated1` declared by a consumer | compile error (the declaration extends a gated interface) |
| implementer in the **same module** as the interface (`InMemory : Port`) | compile error without `@OptIn`; compiles with `@OptIn(Marker::class)` on the class |
| implementer in a **test** compilation of the same module (anonymous `object : Port`) | compile error without `@OptIn`; compiles with `@OptIn` on the test function or class |
| `@file:OptIn(Marker::class)`; `-opt-in=<fqn of marker>` as a compiler option | both compile and clear every case above |
| `@OptIn(Marker::class)` where `Marker` has an empty `@Target()` | accepted |
| calling `port.get(id)`, taking a `Port` parameter, `UsesPort(InMemory())`, `mockk<Port>()` | no opt-in needed |

The Kotlin documentation states that the requirement "is not propagated to any inner or nested classes" and gives the
sub-interface case only as `@SubclassOptInRequired(UnstableApi::class) interface SomeImplementation : CoreLibraryApi`
([Opt-in requirements](https://kotlinlang.org/docs/opt-in-requirements.html)); WebTools measured the same set at Kotlin 2.2.0
([`opt-in-gate.md`](https://github.com/SpartanLaboratories/WebTools/blob/3cbbd37a02df530beffb0455ce4c2ee53fc6e2dc/docs/plans/55-http-client-stack/62-http-core/research/opt-in-gate.md), F1, F10).

### F3. Binary-compatibility-validator 0.18.2 and the gate (established: source at the tag, plus measured)

- `nonPublicMarkers` is applied by `filterOutAnnotated`, which drops a class, or a member, when one of its annotations
  `refersToName` a listed marker. `refersToName` compares the annotation's own descriptor, and only that:
  `desc.startsWith('L') && desc.endsWith(';') && desc.regionMatches(1, name, 0, name.length)`. An annotation's arguments are
  never read. `@SubclassOptInRequired(X::class)` has the descriptor `Lkotlin/SubclassOptInRequired;`, so it matches no
  marker of this library, whether `X` is listed or not ([`KotlinSignaturesLoading.kt` and `AsmMetadataLoading.kt` at tag 0.18.2](https://github.com/Kotlin/binary-compatibility-validator/tree/0.18.2/src/main/kotlin/api)).
- Measured with the real plugin (0.18.2, Kotlin Gradle plugin 2.5.0-RC) and `nonPublicMarkers.add("com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi")`:
  - `DedicatedPort` (`@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)`) and `GeneralPort`
    (`@SubclassOptInRequired(ExperimentalBotToolsApi::class)`, the listed marker as the argument) both stay in `probe.api`;
  - `@ExperimentalBotToolsApi interface ExperimentalUse` is removed, and so is the `@ExperimentalBotToolsApi` member of an otherwise public class `Mixed`;
  - both marker classes, `ExperimentalBotToolsApi` and `ExperimentalForInheritanceBotToolsApi`, appear in the dump as
    `public abstract interface annotation class …`. The marker with an empty `@Target()` is dumped like any annotation class and nothing else about it is special.
- The comparison is a **prefix** match on the class name (`regionMatches` over `name.length`, with no check for the closing `;`).
  A listed `…/ExperimentalBotToolsApi` would also match an annotation named `…/ExperimentalBotToolsApiSomething`. The name
  `ExperimentalForInheritanceBotToolsApi` is not prefixed by `ExperimentalBotToolsApi` (they differ from the twelfth character),
  so the new marker is safe, and a later marker must not begin with a listed one.
- The dump has no record of `@SubclassOptInRequired`. WebTools reached the same finding on its own dump: "The dump does not
  record `@SubclassOptInRequired`, so dropping the gate from a seam would pass `apiCheck`; no automated check covers the gate"
  ([architecture §10](https://github.com/SpartanLaboratories/WebTools/blob/3cbbd37a02df530beffb0455ce4c2ee53fc6e2dc/docs/webtools-http-architecture.md)).
  The annotation is in the class file (`RuntimeInvisibleAnnotations`; measured with `javap -v`, and its constant `kotlin/SubclassOptInRequired`
  is present in `Port.class` and absent from the ungated `Hook.class`), so a test can read the class bytes of every port and assert it.

### F4. Dokka 2.3.0 with `reportUndocumented` and `failOnWarning` (measured)

- Setup mirrors this build's `bottools.published-library` convention (`dokka { dokkaPublications.configureEach { failOnWarning.set(true) }`;
  `dokkaSourceSets.configureEach { languageVersion.set("2.5"); apiVersion.set("2.5"); reportUndocumented.set(true) } }`).
- With both gated interfaces, the empty-`@Target()` marker, a marker referenced from KDoc as `[ExperimentalForInheritanceBotToolsApi]`,
  an `@OptIn`-annotated public implementer, and a default method on the gated interface, `dokkaGeneratePublicationHtml` passes with no warning.
- Rendering: the interface signature reads `@SubclassOptInRequired(markerClass = [ExperimentalForInheritanceBotToolsApi::class]) interface DedicatedPort`;
  the marker's page reads `@RequiresOptIn(level = RequiresOptIn.Level.ERROR, message = "…") @Target annotation class ExperimentalForInheritanceBotToolsApi`
  followed by its KDoc, with the `[…]` link to `@SubclassOptInRequired` resolved. `@OptIn(…)` on the implementer is not shown.
- The only warning raised in the probe was `Undocumented: …/GuildId/value/#/ (jvm)`: the `value` property of a public value
  class needs its own KDoc (`/** … */` on the constructor property) under `reportUndocumented`. This applies to every id class.

### F5. How value-class ids and `Result` appear in the dump (measured, validator 0.18.2, Kotlin 2.5.0-RC)

- A `suspend` function returning `Result<…>` is mangled, with or without parameters; so is a non-suspend function returning
  `Result`; a `suspend` function returning a value class is mangled. Lines of the real dump:

  ```text
  public abstract fun get-QhCfeAc (JLkotlin/coroutines/Continuation;)Ljava/lang/Object;      // suspend get(id: GuildId): Result<String>
  public abstract fun ids-IoAF18A (Lkotlin/coroutines/Continuation;)Ljava/lang/Object;        // suspend ids(): Result<List<GuildId>>
  public fun getTwice-QhCfeAc (JLkotlin/coroutines/Continuation;)Ljava/lang/Object;           // default body, plus a public $DefaultImpls class
  ```

  Value-class parameters are passed as their underlying `J` (long). Other probe names: `one-PYaNBl0` (suspend returning a
  value class), `plain-_PC3zNE` (non-suspend returning `Result<String>` with a value-class parameter), `dueIds-gIAlu-s` (a `Long`
  parameter and a `Result` return).
- The suffix is a hash of the signature including the **fully qualified name of each value class**: the same method shape
  produced `rFOunWM` for `lib.GuildId` and `QhCfeAc` for `com.spartanlabs.bottools.storage.GuildId`. Moving or renaming an id
  class, or changing a parameter between `Long` and a value class, changes the JVM name of every method that takes it, which
  the dump reports as a removed and an added method. The id classes' package and names are therefore part of the binary contract
  from the first release. (Kotlin documents the mechanism: "functions using inline classes are mangled by adding some stable hashcode to the function name" ([Inline value classes](https://kotlinlang.org/docs/inline-classes.html)).)
- With Kotlin's default `-jvm-default` mode, an interface method with a body is dumped twice: as a `public fun` on the interface and
  as a static in a public `$DefaultImpls` class, and an implementing class of the library lists the method too. Adding a
  defaulted method to a port is additive in the dump (WebTools measured the same shape in its dump, `opt-in-gate.md` F6).
- The mangled names matter only to Java callers and to the dump. Kotlin callers write `port.get(id)`.

### F6. Open compiler defects relevant to value classes and `Result` in suspend code (established: YouTrack read 2026-12-06)

- **KT-92303**, "JVM: ClassCastException after suspension in callers of a cross-module suspend inline function returning
  `Result` (2.5.0 regression)", Submitted, created 2026-12-02, affects 2.5.0, works on 2.4.21. A cross-module `suspend inline fun <reified T> get(): Result<T>`
  whose inlined call actually suspends hands the caller a boxed `Result`, so `.map { }` casts the inner `Result` to `T`. The
  issue says the code "works correctly with 2.5.0 when both functions are in the same module" and that the bytecode loses the
  `unbox-impl` call. **Reproduced here on 2.5.0-RC** with the issue's own two-module sample: `Failure(java.lang.ClassCastException: class kotlin.Result cannot be cast to class java.lang.String …)`.
  The non-inline `suspend fun <T> get(transform: suspend (String) -> T): Result<T>` in the same sample is correct. So a **public
  `suspend inline` function that returns `Result`** (the obvious shape for a `suspendCatching` helper called from other
  modules) is exposed; a plain `suspend` interface method or a non-inline suspend helper is not. This bears on the form of
  `suspendCatching`, which another question owns; it is recorded here because it is a defect of this build's toolchain.
- **KT-77950**, "Functional interface with suspend function returning Result gets extra Result wrapper", Open since
  2025-05-30, affects 2.1.20 (first reported on Android; a maintainer reproduced it on plain JVM). **Not reproduced on 2.5.0-RC**
  in three probes (`fun interface Foo { suspend fun foo(): Result<Int> }` with a lambda and an `object :` implementation,
  different packages, and across two modules, with and without a real suspension). It is still open, so a suite that ships any
  suspend-`Result` `fun interface` should assert single wrapping.
- **KT-78303**, Open, affects 2.1.21: `NoSuchMethodError` for value-class arguments in default implementations of suspend functions
  in a multi-module project **with `-jvm-default=disable`**. This build uses the default (enable), and the default-method probe
  across two modules ran correctly. Do not set `disable`.
- **KT-86244** (Open, performance): suspend tail-call optimisation is not applied to functions returning value classes. A cost
  of one extra continuation per call of a value-class-returning suspend method; the ports return `Result<…>` and `Unit` mostly, and the
  ports are not on a hot path.
- No open issue was found that concerns overriding a suspend interface method with a `Result` or value-class signature across
  modules, and none about a gated interface. Searches: YouTrack project KT, `#Unresolved`, terms "Result", "value class", "inline class", "suspend", "interface", "override".
- Measured, Kotlin 2.5.0-RC, JVM, two modules: ports with `suspend fun get(id: GuildId): Result<String>`, `Result<List<GuildId>>`,
  `Result<GuildId?>`, a value-class return, a generic `KeyedStore<K, V>` with `K = GuildId` and `V = String`, a default
  suspend method, an anonymous object, `by` delegation, an implementation that suspends through `withContext(Dispatchers.Default / IO)` and `delay`: every result was correct.

### F7. MockK and `suspend … : Result<T>` (established: issue tracker and releases; measured on 1.14.13)

- Newest release **1.14.13, 2026-12-01**. Release notes include "fix: capture value class arguments without double boxing" (#1595),
  "test: pin value-class unboxing behavior for nullable, unsigned and Duration returns" (#1600) and the 1.14.12 list "Fix generic value class boxed type handling" (#1541).
- **#1073** "Issue with mocking value classes with coEvery": **open**, last comment 2025-10-22 ("This is still a problem …"). Its shape: a generic
  interface `Action<Params, ReturnType> { suspend fun execute(params: Params): ReturnType }` implemented by a class with
  `ReturnType = Result<String>`, and the concrete class mocked. "class java.lang.String cannot be cast to class kotlin.Result".
  **Measured: it still fails on MockK 1.14.13 with Kotlin 2.5.0-RC** (same message). The issue says the variant where the interface declares `suspend fun execute(params: Params): Result<ReturnType>` passes.
- **#1336** "nested Result<T> in suspended function testing": open, but a maintainer wrote on 2026-11-27 "I re-checked this today and the regression is gone on current master". **#1639** (a 1.14.12 regression for a concrete class called through a generic interface) closed 2026-11-20. **#1315** (value classes, 1.13.13) is open.
- Measured on MockK 1.14.13 (Kotlin 2.5.0-RC, JDK 21): `coEvery { p.get(GuildId(1)) } returns Result.success("a")`, `returns Result.failure(…)`,
  `coAnswers`, `Result<List<GuildId>>`, `Result<GuildId?>` including `success(null)`, `suspend` returning a value class, a `Result<Long>` with
  a value-class parameter, a non-suspend `every … returns Result.success(…)`, a generic `Keyed<GuildId, String>` with `Result<V>`,
  the #1639 shape, a relaxed mock, and `coVerify(exactly = 1)`: **all passed** (12 tests). Only the #1073 shape failed.
  `mockk<GatedPort>()` needs no opt-in, so a mock of a gated port is unaffected by the gate.
- Consequence for tests: a test that mocks an explicit-`Result` port works today; a test that mocks a concrete class whose
  supertype fixes a type parameter to `Result<…>` does not. This unit has no such test (Recommendation, test strategy).

### F8. The marker options against the tiers and the precedent (common practice and one rule)

The organisation's tiers ([R-131](https://github.com/SpartanLaboratories/.github), read with `rule-fetch.js R-131`): Stable Core has "Full semver guarantee"; Supported Extension "carries the **same semver guarantee as Stable Core** — the tier marks *purpose*, not a weaker promise"; Experimental is gated "behind a Kotlin `@RequiresOptIn` marker so use is a deliberate opt-in", with KDoc saying "it may change in a minor".

| Option | Fits the tiers? | Dump and Dokka | Consumer ergonomics | Verdict |
|---|---|---|---|---|
| **A. New marker for inheritance only, `@Target()` empty** (WebTools, kotlinx.coroutines model) | Yes. Calling is Stable Core. Implementing is Experimental. | Interface stays in the dump; marker class is listed; Dokka clean | `@OptIn(Marker::class)` on the implementer; `-opt-in` for a whole module; cannot be misapplied to a declaration, so it can never mark ordinary API Experimental | **Use** |
| **B. `ExperimentalBotToolsApi` as the argument** | Partly. The marker means "may change in a feature release and is left out of the dumps"; the ports are stable to call and in the dump, so the marker's own KDoc is false for them | Interface stays in the dump (measured). Nothing else changes | An application that opts in to the Experimental configuration reader with module-wide `-opt-in=…ExperimentalBotToolsApi` is silently allowed to implement every port; an implementer who writes `@ExperimentalBotToolsApi class MyStore : Port` (the marker allows `CLASS`) makes their own class Experimental to every caller; graduating the config reader from Experimental cannot drop the gate on the ports and the reverse | Reject |
| **C. Supported Extension, no compiler opt-in** | No for ports that grow. Supported Extension has the same semver promise as Stable Core, and an abstract member added in a feature release breaks every implementer | Nothing to render or dump | None needed, none enforced | Reject for the ports; right for seams whose set of members is final (a one-method hook meant for lambdas) |

- Precedent for A: WebTools' `ExperimentalForInheritanceWebToolsApi` is `@RequiresOptIn(level = ERROR)`, `@Target()`, `@Retention(BINARY)`,
  `@MustBeDocumented`, Stable Core and "never removed"; applied only as the argument of `@SubclassOptInRequired` on `WallClock`, `BudgetStore`, `Permit`,
  `BudgetObserver`, `HttpFailure` and others, each with a KDoc line of the form "**Experimental (implement).** Implementing needs `@OptIn(…)`; calling … is Stable Core" ([commit 3cbbd37](https://github.com/SpartanLaboratories/WebTools/tree/3cbbd37a02df530beffb0455ce4c2ee53fc6e2dc/webtools-http/src/commonMain/kotlin/com/spartanlabs/webtools/http)).
  Its architecture document §10 lists the supplied implementations (`WallClock.System`, `InMemoryBudgetStore`, `BudgetObserver.None`) as Stable Core "usable without any opt-in".
  kotlinx.coroutines 1.11.0 uses a separate marker `ExperimentalForInheritanceCoroutinesApi` (`@Target(CLASS)`, level `WARNING`) on `SharedFlow`, `StateFlow`, `Job`, `Deferred`, `CompletableJob`, `CompletableDeferred`, `CancellableContinuation` and its dump keeps all of them.
- The order of severity differs: WebTools uses `ERROR`, kotlinx.coroutines `WARNING`. The library here already uses `ERROR` for `ExperimentalBotToolsApi`, and requirement of a compiler-enforced opt-in points to `ERROR`.

### F9. How implementers opt in (measured; WebTools measured the build-wiring side on KGP 2.2.0)

- Per declaration: `@OptIn(ExperimentalForInheritanceBotToolsApi::class)` on the implementing class, object expression's enclosing declaration, or file (`@file:OptIn`). It is what kotlinx.coroutines does for its own implementers, and a forgotten one is a loud compile error.
- Per module: `-opt-in=com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi` compiled with an empty-`@Target()` marker (measured with the compiler). In this repository's plain Kotlin/JVM convention, `kotlin { compilerOptions { optIn.add(…) } }` applies to **every** compilation of the module including `test`, so it would make the tests implementers-by-default and hide a missing `@OptIn` in a fake. WebTools had to wire the option to the main source sets only, and added a guard that the tests stay consumers (`opt-in-gate.md` F2, F11).
- A test fake opts in on the fake itself. The probe's anonymous `object : DedicatedPort` in `src/test` failed to compile until annotated.
- A contract suite that takes a port factory as a parameter implements nothing and needs no opt-in; only the concrete subclasses that build `InMemoryStorage` or `SqliteStorage` construct (not implement) a port.

## 4. How comparable projects do it

- **WebTools `webtools-http` (commit `3cbbd37`, organisation precedent):** marker `ExperimentalForInheritanceWebToolsApi` in
  `webtools-http/src/commonMain/kotlin/com/spartanlabs/webtools/http/ExperimentalForInheritanceWebToolsApi.kt`; `@SubclassOptInRequired(ExperimentalForInheritanceWebToolsApi::class)` on
  `WallClock` (`public interface WallClock { public fun nowEpochMillis(): Long; public object System : WallClock }`), `BudgetStore`
  (`public suspend fun load(): Result<BudgetSnapshot>`, `public suspend fun save(snapshot: BudgetSnapshot): Result<Unit>`), `Permit`, `BudgetObserver`, and on the abstract `HttpFailure : Exception`.
  The supplied defaults are final nested objects. Its dump contains mangled `execute-gIAlu-s` for a suspend `Result` method.
- **kotlinx.coroutines 1.11.0:** `@OptIn(ExperimentalSubclassOptIn::class) @SubclassOptInRequired(ExperimentalForInheritanceCoroutinesApi::class) public interface SharedFlow<out T> : Flow<T>`
  in `flow/SharedFlow.kt`; the marker and `SharedFlow` both appear in `kotlinx-coroutines-core.api`; the library hands out supplied implementations through factory functions (`MutableSharedFlow(...)`).
- **This repository:** `ExperimentalBotToolsApi` (`bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation/ExperimentalBotToolsApi.kt`) is `@RequiresOptIn(level = ERROR)`, binary retention, targets class, function, property, constructor and type alias, and its KDoc says "Declarations that carry it are left out of the published API dumps." `build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts` lists it in `apiValidation { nonPublicMarkers.add(BotToolsBuild.EXPERIMENTAL_MARKER) }`. `SupportedExtension.kt` is documentary and "needs no opt-in".

## 5. Pitfalls and regrets

- **The gate leaves no trace in the dump.** Removing or forgetting `@SubclassOptInRequired` on a port passes `apiCheck`. Guard it with a test (Recommendation).
- **A `fun interface` cannot be gated** and a lambda conversion of a library `fun interface` that extends a gated interface is not gated either. A seam that is both meant for lambdas and evolving has no compiler enforcement available; declare such a seam a gated plain `interface` with a supplied factory (`Port { … }` builders) or leave it an ungated Stable Core `fun interface` whose member set is final.
- **No propagation.** A consumer's `@OptIn`-ed sub-interface of a port is implementable by anyone. If the library wants its own sub-interfaces gated (for example a `GuildSettingStore` that extends a shared base), each declares `@SubclassOptInRequired` itself.
- **Decorators need the opt-in.** A logging or caching wrapper written with `by` delegation is an implementation to the compiler; document that in the marker's KDoc.
- **The same-module implementer needs the opt-in too**, including supplied defaults such as `InMemoryStorage` and test fakes in the same module's `test` compilation.
- **Prefix matching in `nonPublicMarkers`.** A future annotation whose name begins with `ExperimentalBotToolsApi` is silently excluded from the dump.
- **Mangled names embed the value class's fully qualified name.** Relocating an id class is a binary break of every port method; the dump shows it as a rename.
- **A public `suspend inline` returning `Result` across modules is broken on 2.5** (KT-92303, reproduced on 2.5.0-RC; Kotlin 2.5.0 final is on Maven Central as of 2026-12-02 and the report names 2.5.0). Keep inline functions that return `Result` non-suspend, or non-inline.
- **Dokka needs KDoc on the `value` property of every id class** under `reportUndocumented`.
- **MockK #1073** survives: never let a type parameter of a mocked suspend method be `Result<…>` (write `Result<T>` in the port).
- **The documented-by-name marker is public API that cannot be removed.** A consumer's `@OptIn` or `-opt-in=` of it stops compiling if it is deleted.

## 6. Recommendation for this repo

Add a second marker beside `ExperimentalBotToolsApi` in `bottools-core`'s `com.spartanlabs.bottools.annotation` package, and gate
every core interface that the library extends in feature releases with it. Reject `ExperimentalBotToolsApi` as the argument
(it fuses "may change" with "do not implement" and its `-opt-in` is routinely switched on module-wide) and reject a
no-opt-in Supported Extension for ports (the tier's promise is the Stable Core promise, which adding abstract members breaks).

```kotlin
/**
 * Marks a BotTools seam whose implementation is Experimental: the library adds members to its ports and
 * base types in feature releases, so an implementer may need to change in a minor release.
 *
 * **Stable Core.** The marker is never removed. It is applied only as the argument of `@SubclassOptInRequired`
 * on the gated types, and of `@OptIn` in code that implements, delegates to (`by`) or subclasses one of them;
 * it is never applied to a declaration directly, and it is separate from [ExperimentalBotToolsApi]: opting in
 * to one does not opt in to the other. Calling, passing and matching the gated types, and using the supplied
 * implementations (for example `InMemoryStorage`), needs no opt-in.
 *
 * Opt in at the narrowest scope: `@OptIn(ExperimentalForInheritanceBotToolsApi::class)` on the implementing
 * class, or the compiler option `-opt-in=com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi`
 * on one module's main compilation.
 */
@RequiresOptIn(
    level = RequiresOptIn.Level.ERROR,
    message = "Implementing or delegating to this BotTools seam is Experimental and may change in a minor release. " +
        "Using the supplied implementations needs no opt-in. Opt in with @OptIn(ExperimentalForInheritanceBotToolsApi::class).",
)
@Target()
@Retention(AnnotationRetention.BINARY)
@MustBeDocumented
public annotation class ExperimentalForInheritanceBotToolsApi
```

- **Declaration of gated seams.** A plain `interface`, annotated `@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)`,
  never `fun interface`. A port added in this unit (`AccountLinkStore`, `SubscriptionStore`, `GuildSettingStore`, `JobStateStore`,
  `PluginKvStore`, `UserDataEraser`) is a multi-method interface already. If a port turns out to be a single method meant for
  lambdas, it takes one of two forms: a gated `interface` with a supplied factory, or an ungated `fun interface` whose member set is final.
  Each gated KDoc states the tier in one line, in the WebTools form: "**Stable Core (call), Experimental (implement).** Implementing
  or delegating to this interface needs `@OptIn(ExperimentalForInheritanceBotToolsApi::class)`; calling it and passing it are Stable
  Core, and the supplied `InMemoryStorage` needs no opt-in." Graduation (R-131): once a consumer has built against a port (SQLite
  storage and an application), promote it to Supported Extension by removing `@SubclassOptInRequired`, adding `@SupportedExtension`,
  and recording it in the CHANGELOG; the marker stays.
- **Implementers.** `InMemoryStorage` in `bottools-core` carries `@OptIn(ExperimentalForInheritanceBotToolsApi::class)` on its class.
  `bottools-data-sqlite`'s `SqliteStorage` does the same on each class (a handful, not worth a module-wide option). A test fake carries
  `@OptIn` on the fake class or the test class. Do not add the marker to a compilation's `optIn` for `core`'s `test`, so a fake that
  forgot it fails to compile.
- **Build.** No change to `apiValidation { nonPublicMarkers … }`: the gated interfaces must stay in the dump, and they do (verified
  both with the dedicated marker and with the listed one). Keep the listed marker's name from being a prefix of any new marker.
- **Dump and ids.** Fix the id classes' package and names in this unit; the first `apiDump` records mangled names such as
  `get-<hash>`, and each hash derives from the id class's fully qualified name. KDoc the `value` property of each id class. Do not set
  `-jvm-default=disable`.
- **Result and suspend.** Declare ports as `suspend fun name(id: GuildId, …): Result<T>` with `Result<T>` written explicitly in each
  method (not through a type parameter that a subclass fixes to `Result`), and no `suspend inline` function that returns `Result` and is called from another module (KT-92303), which the
  question on `suspendCatching` must weigh when it chooses the helper's form. Add one contract-suite assertion per
  `Result`-returning suspend method that a real suspension (`yield()` or `delay` under `runTest`) does not change the returned value, and keep a
  cross-module check when `bottools-data-sqlite` lands (its suite runs the same contract against `SqliteStorage`).
- **Guard the gate.** Add a component test in `bottools-core` that reads each port's `.class` resource and asserts the constant
  `kotlin/SubclassOptInRequired` and `com/spartanlabs/bottools/annotation/ExperimentalForInheritanceBotToolsApi` are present, because neither the dump nor the compiler notices a removed gate. (The annotation is `BINARY` retention, so reflection cannot see it; the class bytes can. Probed by `grep` on a compiled interface, not yet as a test.)
- **Tests and MockK.** This unit declares no MockK: the port contract suite runs on the real `InMemoryStorage`, the
  `BotConfig`/reader tests feed environment maps and file text as values, and the `Result` helper tests need no collaborator, so the
  testing rule's "MockK for mocks" has nothing to mock here. The first later unit that mocks a port declares MockK 1.14.13 or newer, and may mock an explicit-`Result` port; it should hand-write a fake where the supertype fixes a type parameter to `Result` (#1073), and a hand-written fake with `@OptIn` is always available.

## 7. Load-bearing claims

1. `@SubclassOptInRequired` is stable from Kotlin 2.1 and was previously experimental behind `ExperimentalSubclassOptIn`, takes several marker classes, and is not allowed on a `fun interface`.
   Quote: "`@SinceKotlin("2.1")` `@WasExperimental(ExperimentalSubclassOptIn::class)` `public annotation class SubclassOptInRequired(vararg val markerClass: KClass<out Annotation>,)`" and "Uses of this annotation are limited to open and abstract classes, and non-`fun` interfaces. Any other uses allowed by `CLASS` annotation target yield a compilation error."
   Source: https://github.com/JetBrains/kotlin/blob/v2.5.0-RC/libraries/stdlib/src/kotlin/annotations/OptIn.kt (tag v2.5.0-RC, read 2026-12-06).
2. Kotlin 2.1.0 introduced the annotation as an ordinary language update.
   Quote: "Kotlin 2.1.0 introduces the @SubclassOptInRequired annotation, which allows library authors to require an explicit opt-in before users can implement experimental interfaces or extend experimental classes."
   Source: https://kotlinlang.org/docs/whatsnew21.html (read 2026-12-06).
3. The requirement is not propagated to nested classes.
   Quote: "When you use the @SubclassOptInRequired annotation to require opt-in, the requirement is not propagated to any inner or nested classes."
   Source: https://kotlinlang.org/docs/whatsnew21.html and https://kotlinlang.org/docs/opt-in-requirements.html (read 2026-12-06).
4. The validator's marker matching compares only the annotation class descriptor.
   Quote: "`internal fun AnnotationNode.refersToName(name: String) = desc.startsWith('L') && desc.endsWith(';') && desc.regionMatches(1, name, 0, name.length)`" and "`it.annotations.all { ann -> !targetAnnotations.any { ann.refersToName(it) } }`".
   Source: https://github.com/Kotlin/binary-compatibility-validator/blob/0.18.2/src/main/kotlin/api/AsmMetadataLoading.kt and `.../api/KotlinSignaturesLoading.kt`, tag 0.18.2 (commit 534b4eb256fdf5625ab1047d3091670308c84f04).
5. `nonPublicMarkers` is documented as excluding annotated API.
   Quote: "Set of annotations that exclude API from being public. Typically, it is all kinds of `@InternalApi` annotations that mark effectively private API that cannot be actually private for technical reasons."
   Source: https://github.com/Kotlin/binary-compatibility-validator/blob/0.18.2/README.md (tag 0.18.2).
6. Functions with value-class parameters are name-mangled.
   Quote: "To mitigate such issues, functions using inline classes are mangled by adding some stable hashcode to the function name."
   Source: https://kotlinlang.org/docs/inline-classes.html (read 2026-12-06).
7. kotlinx.coroutines gates `SharedFlow` with a separate inheritance marker and keeps both in its dump.
   Quote: "Marks declarations that cannot be safely inherited from." and `@SubclassOptInRequired(ExperimentalForInheritanceCoroutinesApi::class)`; dump line `public abstract interface annotation class kotlinx/coroutines/ExperimentalForInheritanceCoroutinesApi : java/lang/annotation/Annotation {`.
   Source: https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-core/common/src/Annotations.kt , `.../flow/SharedFlow.kt` and `.../kotlinx-coroutines-core/api/kotlinx-coroutines-core.api`, tag 1.11.0.
8. WebTools' marker shape and its limitation.
   Quote: "`@Target()` `@Retention(AnnotationRetention.BINARY)` `@MustBeDocumented` `public annotation class ExperimentalForInheritanceWebToolsApi`" and "The dump does not record `@SubclassOptInRequired`, so dropping the gate from a seam would pass `apiCheck`; no automated check covers the gate."
   Source: https://github.com/SpartanLaboratories/WebTools/blob/3cbbd37a02df530beffb0455ce4c2ee53fc6e2dc/webtools-http/src/commonMain/kotlin/com/spartanlabs/webtools/http/ExperimentalForInheritanceWebToolsApi.kt and `docs/webtools-http-architecture.md` §10 (commit 3cbbd37a02df530beffb0455ce4c2ee53fc6e2dc).
9. KT-92303: a cross-module `suspend inline` function returning `Result` breaks on Kotlin 2.5.0.
   Quote: "When a `suspend inline` function declared in another module returns `kotlin.Result<T>` and the call actually suspends, the caller compiled with Kotlin 2.5.0 receives the boxed `Result` instead of its underlying value." and "It also works with 2.5.0 when both functions are in the same module."
   Source: https://youtrack.jetbrains.com/issue/KT-92303 (state Submitted, created 2026-12-02, read 2026-12-06).
10. KT-77950: a `fun interface` with a suspend function returning `Result` double-wraps (open; not reproduced on 2.5.0-RC here).
    Quote: "Functional interface with suspend function returning result gets extra Result wrapper on Android" and "For some reason with the SAM it is double wrapping the value."
    Source: https://youtrack.jetbrains.com/issue/KT-77950 (state Open, affected 2.1.20, read 2026-12-06).
11. KT-78303: the value-class suspend-default failure needs `-jvm-default=disable`.
    Quote (summary): "\"NoSuchMethodError: java.lang.Object\": with value class arguments for default implementations of suspend functions in multi-module project with `jvm-default=disable`".
    Source: https://youtrack.jetbrains.com/issue/KT-78303 (state Open, read 2026-12-06).
12. MockK #1073 is open and its generic-return shape fails with a `ClassCastException`; the newest release is 1.14.13.
    Quote: "it fails with > class java.lang.String cannot be cast to class kotlin.Result when calling `resultTest.execute(Unit)`." and "This is still a problem, trying to update from 1.13.17 to 1.14.6 introduced yet another instance to the existing 20 random tests disabled in our codebase."
    Source: https://github.com/mockk/mockk/issues/1073 (state OPEN, last update 2025-10-22, read 2026-12-06); https://github.com/mockk/mockk/releases/tag/1.14.13 (published 2026-12-01).
13. MockK #1336 maintainer note and #1639 closed.
    Quote: "I re-checked this today and the regression is gone on current master — I believe this can be closed as fixed."
    Source: https://github.com/mockk/mockk/issues/1336 (comment 2026-11-27); https://github.com/mockk/mockk/issues/1639 (closed 2026-11-20).
14. Kotlin 2.5.0 final exists on Maven Central; the build pins 2.5.0-RC.
    Quote: "`<release>2.5.0</release>`" with "`<version>2.5.0-RC2</version>`", "`<lastUpdated>20261202085912`".
    Source: https://repo1.maven.org/maven2/org/jetbrains/kotlin/kotlin-stdlib/maven-metadata.xml (read 2026-12-06).
15. R-12 names MockK for JVM mocks; R-131 defines the tiers (organisation rules, cited for the wording).
    Quote: "Tests that run on the JVM use JUnit 5, and MockK for mocks." and "It carries the **same semver guarantee as Stable Core** — the tier marks *purpose*, not a weaker promise."
    Source: R-12 and R-131 of the organisation repository, read through `rule-fetch.js` 2026-12-06.

Claims about this repository: the marker and build lines are at `bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation/ExperimentalBotToolsApi.kt` (class `ExperimentalBotToolsApi`) and `build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts` (`apiValidation { nonPublicMarkers.add(BotToolsBuild.EXPERIMENTAL_MARKER) }`, `explicitApi()`, language and API version 2.5).

## 8. Gaps

- **Kotlin 2.5.0 final and 2.5.0-RC2 were not run.** All compiler results are 2.5.0-RC (this build's pin). The Maven metadata shows 2.5.0 released on 2026-12-02. KT-92303 names 2.5.0; its reproduction on 2.5.0-RC means the build as pinned has it, and a move to 2.5.0 does not clear it unless Kotlin fixes it. Whether a fix is scheduled was not found (the issue is Submitted, unassigned, with no fix version).
- **Whether `@OptIn` of an unneeded marker raises a warning** (when a gate is later removed on graduation) was not tested.
- **The class-bytes guard test is untested as a test.** The presence of `kotlin/SubclassOptInRequired` in the compiled interface and its absence from an ungated one was checked by searching the bytes; the test itself is a recommendation.
- **`-opt-in=<marker>` was measured with the command-line compiler only**, not through the Kotlin Gradle plugin. WebTools measured the plugin-level equivalent at Kotlin Gradle plugin 2.2.0 (`opt-in-gate.md` F2); the per-declaration `@OptIn` the recommendation rests on needs no wiring.
- **Dokka regression 4620 was not exercised**: the probe has no documented class that inherits a private logger from another module's class. The earlier finding on Dokka 2.3.0 stands; port implementers in this design hold no class-level logger.
- **Mangled-name hashes in this file are those of the probe's own classes.** The real dump's suffixes depend on the id classes' package and are produced by `apiDump`.
- **MockK was run on the JVM with JUnit 5 and kotlinx-coroutines-test 1.11.0 only**; MockK's JUnit 5 extension, `@MockK` annotations, spies and static mocking were not probed. #1336 and #1315 remain open on the tracker even though the 2026-11-27 comment says #1336 is fixed on master.
- **KT-77950 is open and was not reproduced**; the three probe shapes ran on JVM only, not Android, and a library that ships a suspend-`Result` `fun interface` should keep an assertion.
- **The brief named `docs/webtools-http-architecture.md` and five files by name**; all were read at the pinned commit. WebTools is multiplatform (`commonMain`); its `jvmTest` wiring differs from this repository's plain Kotlin/JVM modules, which is why the build side of the opt-in is taken from measurement here rather than copied.
- **No open YouTrack issue about gated-interface behaviour was found**, but YouTrack's search is keyword-based and a defect filed under other words would be missed.
