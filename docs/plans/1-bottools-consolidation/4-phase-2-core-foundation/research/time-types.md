# Time types for core's public signatures on Kotlin 2.5

Read 2026-12-06. Kotlin sources are pinned at `v2.5.0-RC` (the repository's compiler) and checked identical at `v2.5.0`, which
Maven Central lists as the release (`lastUpdated` 2026-12-02).

## 1. Question

Which time types should `bottools-core`'s public signatures use (port timestamps and `now` parameters, an injected clock,
configuration durations, codec durations) at language and API version 2.5 on JDK 21, and does the parent design's "Clocks
are `java.time` (`InstantSource`), injected" stand?

An answer has to meet these requirements:

- One injected clock drives the jobs, the HTTP cache and the call budget, and tests run on virtual time with
  `kotlinx-coroutines-test` 1.11.0.
- No public signature of a stable tier needs an opt-in.
- Conversions to JDA's `java.time.OffsetDateTime` and WebTools' epoch-millisecond `WallClock` are cheap and lossless at
  millisecond precision.
- A duration in configuration text reads naturally (`10s` or ISO-8601), and one that does not parse is a problem like any
  other.
- The runtime's daily schedule needs a time of day and a zone, which the standard library does not have.

## 2. Bottom line

- **Use `kotlin.time` for everything on the time line: `Instant`, `Clock`, `Duration`. Keep `java.time` for calendar types
  only (`LocalTime`, `ZoneId`) and for the JDA edge.** The premise of the earlier finding (not stable on 2.2) is gone:
  `Instant` and `Clock` are `@SinceKotlin("2.3")` with the experimental marker retired, and at API version 2.5 no signature
  needs an opt-in. The parent design's sentence should be amended; it does not stand as written. (Established: Kotlin source
  and release notes.)
- **The decisive argument is the seam the library already has to meet, not fashion.** WebTools' cache and budget are driven by
  `kotlin.time.TimeSource` and `kotlin.time.Duration`, and `kotlinx-coroutines-test`'s stable `TestCoroutineScheduler.timeSource`
  is a `TimeSource`. `InstantSource` has no monotonic counterpart, so it cannot be "the one clock" for the cache ticker; the
  injected thing is a pair, a wall `Clock` and a monotonic `TimeSource`, and both are `kotlin.time` types. A fake wall clock is
  then one stdlib call: `testScheduler.timeSource.asClock(start)`.
- **Core itself needs no clock type.** Ports take an explicit `now: Instant` and carry `Instant` fields; `Duration` is the type
  of configuration and codec durations. Wherever a clock is injected (runtime, adapter, `InMemoryStorage` if it needs one) its
  type is `kotlin.time.Clock`, with `Clock.System` as the supplied default; no wrapper interface.
- **Conversions are stable, lossless and in `kotlin-stdlib` itself** (not a separate artifact; `kotlin-stdlib-jdk8` is an empty
  shim): `Instant.toJavaInstant()`, `java.time.Instant.toKotlinInstant()` (since 2.3), `Duration.toJavaDuration()`,
  `java.time.Duration.toKotlinDuration()` (since 1.6), package `kotlin.time`. The two `Instant` ranges are identical
  (`-1000000000-01-01` to `+1000000000-12-31`). There is no stdlib conversion between `Clock` and `InstantSource`/`java.time.Clock`;
  the bridge is one line at the edge that needs it.
- **Configuration durations: `Duration.parseOrNull`**, which accepts `10s`, `1h 30m` and ISO-8601 (`PT1H30M`), never throws, and
  so fits "collect every problem". Reject non-positive and infinite values in the validation, because `Duration.parse` also
  accepts `Infinity` and signs. `java.time.Duration.parse` is ISO-8601 only, has no non-throwing form, and reads worse in a
  properties file.
- **kotlinx-datetime is not needed** and should not be a dependency: the instant and duration arithmetic lives in the standard
  library, and the two calendar types the runtime needs are already on JDK 21. Mixing the families costs two conversion calls
  in one internal helper and three same-named types (`Instant`, `Clock`, `Duration`) that an IDE can import from the wrong
  package; a forbidden-import rule on the `java.time` ones in core removes the second cost.

## 3. Findings

### F1. `kotlin.time.Instant` and `Clock` are stable since 2.3; only two declarations in `kotlin.time` still need `@ExperimentalTime`, and neither matters here

**Established consensus.** Kotlin 2.3.0 release notes: "Kotlin 2.3.0 stabilizes the new time tracking functionality,
[`kotlin.time.Clock` and `kotlin.time.Instant`]". In the standard library source at `v2.5.0-RC`, `Clock`, `Instant`,
`isDistantPast`, `isDistantFuture` and `TimeSource.asClock` carry `@SinceKotlin("2.3")` with `@WasExperimental(ExperimentalTime::class)`:
the marker applies only to callers whose API version is below 2.3. A scan of every file in `libraries/stdlib/src/kotlin/time` and
`libraries/stdlib/jvm/src/kotlin/time` finds `@ExperimentalTime` still on exactly two declarations: `Duration.convert(Double, DurationUnit, DurationUnit)`
and the error-level-deprecated `AbstractDoubleTimeSource`. `Duration` itself is `@SinceKotlin("1.6")` and `TimeSource`,
`TimeSource.Monotonic`, `ComparableTimeMark` and `AbstractLongTimeSource` are `@SinceKotlin("1.9")` with `@WasExperimental`.
The 2.4 and 2.5 "What's new" pages contain no change to these APIs. I did not compile a probe; the "no opt-in" statement rests on
the declarations above (see Gaps).
Sources: <https://kotlinlang.org/docs/whatsnew23.html>; `Clock`, `Instant`, `Clocks.kt`, `ExperimentalTime.kt`, `Duration.kt`, `TimeSource.kt`,
`TimeSources.kt` under <https://github.com/JetBrains/kotlin/tree/v2.5.0-RC/libraries/stdlib/src/kotlin/time>. Applies to Kotlin 2.3.0 and later.

### F2. The `java.time` conversions are stable and live in `kotlin-stdlib`

**Established (read from source and from the released jar).**

| Conversion | Since | Where |
|---|---|---|
| `kotlin.time.Instant.toJavaInstant()`, `java.time.Instant.toKotlinInstant()` | 2.3 (`@WasExperimental(ExperimentalTime::class)`) | `kotlin/time/jdk8/InstantConversionsJDK8Kt` in `kotlin-stdlib` |
| `Duration.toJavaDuration()`, `java.time.Duration.toKotlinDuration()` | 1.6 | `kotlin/time/jdk8/DurationConversionsJDK8Kt` in `kotlin-stdlib` |
| `Clock` to or from `java.time.Clock` / `InstantSource` | none | does not exist in the stdlib or in kotlinx-datetime's JVM converters |
| `TimeSource.asClock(origin: Instant): Clock` | 2.3 | `kotlin-stdlib`, `ClocksKt` |
| `Clock` to `TimeSource` | none | kotlinx-datetime deprecated its `Clock.asTimeSource` in 0.6.2 |

The source files sit under `libraries/stdlib/jdk8/`, but since Kotlin 1.8 that source set is compiled into the main jar:
`kotlin-stdlib-2.5.0.jar` and `-2.5.0-RC.jar` both list `kotlin/time/jdk8/InstantConversionsJDK8Kt.class` and
`kotlin/time/jdk8/DurationConversionsJDK8Kt.class`, and `kotlin-stdlib-jdk8` 2.5.0-RC is a POM depending on `kotlin-stdlib`
and `kotlin-stdlib-jdk7`. A library at 2.5 needs no extra artifact. Accuracy: `toKotlinInstant` is
`Instant.fromEpochSeconds(epochSecond, nano)` and `toJavaInstant` is `java.time.Instant.ofEpochSecond(epochSeconds, nanosecondsOfSecond.toLong())`:
exact, nanosecond precision. The ranges match: Kotlin's `MIN_SECOND = -31557014167219200L // -1000000000-01-01T00:00:00Z` and
`MAX_SECOND = 31556889864403199L // +1000000000-12-31T23:59:59` are `java.time.Instant.MIN`/`MAX`'s bounds, so no value is clamped by
the conversion. `toJavaDuration()` maps an infinite duration to `Long.MAX_VALUE` or `Long.MIN_VALUE` seconds; `toKotlinDuration()` is exact within about
+/-146 years and saturates to infinite beyond about 146 million years.
Sources: <https://github.com/JetBrains/kotlin/blob/v2.5.0-RC/libraries/stdlib/jdk8/src/kotlin/time/InstantConversions.kt>, `DurationConversions.kt` in the same directory,
`Clocks.kt`, `Instant.kt`; jar listings of <https://repo1.maven.org/maven2/org/jetbrains/kotlin/kotlin-stdlib/2.5.0/> and `.../2.5.0-RC/` (downloaded and listed 2026-12-06);
<https://repo1.maven.org/maven2/org/jetbrains/kotlin/kotlin-stdlib-jdk8/2.5.0-RC/kotlin-stdlib-jdk8-2.5.0-RC.pom>;
kotlinx-datetime `core/jvm/src/Converters.kt` at `v0.8.0` (no `Instant` or `Clock` converter) and release `v0.6.2` notes.

### F3. Kotlin `Instant` arithmetic saturates where `java.time` throws; `Instant.now()` is a compile error

**Established (source).** `Instant.plus(Duration)`: "The return value is clamped to the boundaries of [Instant] if the result exceeds them." So
`now + Duration.INFINITE` yields a far-future instant, not an `ArithmeticException`/`DateTimeException` as `java.time.Instant.plus` would on overflow
(read from the Kotlin side only; I did not run the Java side). `Instant.Companion.now()` is `@Deprecated(... "Use Clock.System.now() instead" ..., level = DeprecationLevel.ERROR)`,
so porting code cannot reach for a static clock by accident, which suits an injected clock. The stdlib has `Clock.System` but no `Clock.fixed(...)`
(Kord writes its own, see section 4). `Clock`'s KDoc: "It is not recommended to use [Clock.System] directly in the implementation. Instead, you can pass a [Clock] explicitly".

### F4. `Duration.parse` and `java.time.Duration.parse`

**Established (source and Javadoc).**

| | `kotlin.time.Duration` | `java.time.Duration` |
|---|---|---|
| Accepted | `10s`, `1h 30m`, `1.5s`, `-(1h 30m)`, `Infinity`, ISO-8601 (`PT1H30M`, `P1DT2H`); components in descending order, a unit is required | ISO-8601 `PnDTnHnMn.nS` only, optional sign, upper or lower case |
| Throwing form | `Duration.parse` throws `IllegalArgumentException("Invalid duration string format: '$value'.")` | `Duration.parse` throws `DateTimeParseException` |
| Non-throwing form | `Duration.parseOrNull`; strict ISO: `parseIsoString`, `parseIsoStringOrNull` | none |
| Bare `10` | rejected (the unit is required) | rejected (`P` is required) |
| Days | exactly 24 hours | exactly 24 hours |
| Weeks, months, years | not accepted in ISO form | not accepted |

Observations from the Kotlin source: `parseDuration` accepts a leading `+` or `-` and the word `Infinity` (case-insensitive); the default format rejects a
larger unit after a smaller one ("Unexpected order of duration components"); a fraction is allowed only in the last component.
For a properties file, `shutdown.timeout=30s` and `ready.timeout=1m 30s` read as plain English, `PT30S` is the only form Java accepts, and both
`Duration.parse` and `toString()` round-trip in Kotlin (`toString()` gives `1h 30m`, `toIsoString()` gives `PT1H30M`). Because a value that
does not parse yields `null` from `parseOrNull`, a configuration reader maps it to a problem entry without an exception on the happy-path
loop; with Java's parser each value needs a `runCatching` around `DateTimeParseException`. Both parsers accept values a timeout must refuse
(negative, zero, and for Kotlin `Infinity`), so the range check belongs to the configuration validation either way.
Sources: <https://github.com/JetBrains/kotlin/blob/v2.5.0-RC/libraries/stdlib/src/kotlin/time/Duration.kt> (`Duration.Companion.parse`, `parseOrNull`, `parseIsoString`, `parseDuration`,
`parseDefaultStringFormat`); <https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/Duration.html> (JDK 21, read 2026-12-06).

### F5. `kotlinx-coroutines-test` 1.11.0 keeps virtual time apart from a wall clock; the stable surface is `timeSource` and `advanceTimeBy(Duration)`

**Established (source at tag `1.11.0`).** `TestCoroutineScheduler.timeSource: TimeSource.WithComparableMarks` ("Returns the [TimeSource] representation of the
virtual time of this scheduler") and `advanceTimeBy(delayTime: Duration)` carry no experimental annotation. `TestCoroutineScheduler.currentTime`,
`TestScope.currentTime`, `TestScope.testTimeSource` and `advanceTimeBy(Long)` are `@ExperimentalCoroutinesApi`. Virtual time starts at 0 ms and has no
relation to the calendar: the scheduler knows nothing of an `Instant`, so a fake wall clock is "a start instant plus virtual time elapsed". `delay` and
`withTimeout` take `kotlin.time.Duration` natively (`delay(duration: Duration)` in `Delay.kt`). Two behaviours from WebTools' own measured research
(Kotlin 2.2.0, coroutines 1.10.2; the 1.11.0 changes are removals of deprecated `runTest` overloads, not these): `delay` follows the virtual clock only on a
coroutine that runs on the test scheduler (a library scope on `Dispatchers.Default` took 302 ms real and 0 ms virtual inside `runTest`), and real I/O under
`runTest` turns `withTimeout` into a spurious timeout because the scheduler jumps over idle virtual time.
Sources: <https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-test/common/src/TestCoroutineScheduler.kt>, `TestScope.kt` in the same directory,
<https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-core/common/src/Delay.kt>; WebTools `docs/plans/55-http-client-stack/research/test-support-and-time.md` at `master` `3cbbd37`.

### F6. One fake under each option

**Established (derived from F1, F2, F5; not compiled).**

Kotlin options, one scheduler for everything:

```kotlin
// inside runTest { ... }
val monotonic: TimeSource.WithComparableMarks = testScheduler.timeSource          // stable
val clock: Clock = monotonic.asClock(Instant.parse("2026-01-01T00:00:00Z"))      // stdlib, stable since 2.3
// jobs: scope on StandardTestDispatcher(testScheduler); cache: timeSource = monotonic; budget: wall from `clock`
```

`java.time` option: `InstantSource` has `fixed` and `offset`, which do not move with the scheduler, so a moving fake is hand-written:
`InstantSource { start.plus(testScheduler.timeSource.markNow().elapsedNow().toJavaDuration()) }` (or the experimental `currentTime`). It
works, but the cache ticker still needs a `TimeSource`, which `InstantSource` cannot supply monotonically; the adapter would derive one from
wall readings, which is the conversion kotlinx-datetime deprecated as unsound. Either family therefore ends with a `Clock`/`InstantSource` for wall time
and a `TimeSource` for monotonic time, both moved by one `TestCoroutineScheduler`; the Kotlin family needs no glue between the two.

Driving WebTools: its `WallClock` is `fun nowEpochMillis(): Long` (epoch ms, `@SubclassOptInRequired(ExperimentalForInheritanceWebToolsApi::class)`), its cache
takes `timeSource: TimeSource`, and its budget takes a `TimeSource` and a `WallClock`. `WallClock { clock.now().toEpochMilliseconds() }` is the adapter
(it needs `@OptIn(ExperimentalForInheritanceWebToolsApi::class)` on the one class that implements the interface), lossless at millisecond precision.
WebTools' own `VirtualClock(scheduler, startEpochMillis)` builds the same trio from one scheduler; the two wall readings agree only if both are
built at the same virtual time with the same start, so the adapter should derive the `WallClock` from the injected `Clock` rather than build a second
origin.
Sources: WebTools `webtools-http/src/commonMain/kotlin/com/spartanlabs/webtools/http/WallClock.kt`, `.../jvmMain/.../CaffeineResponseCache.kt`
(`Builder.timeSource`), `.../commonMain/.../LedgerTime.kt` (`LedgerClock(timeSource, wallClock)`), `webtools-http/src/jvmTestFixtures/.../testing/VirtualClock.kt`, at `master` `3cbbd37` (2026-11-30).

### F7. Where `java.time` stays necessary, and what mixing costs

**Established for the facts, judgement for the costs.**

- A daily schedule needs `LocalTime` and `ZoneId`. The standard library has neither; kotlinx-datetime's `LocalTime` and `TimeZone` convert to `java.time` on the JVM
  (`toJavaLocalTime`, `toJavaZoneId`). Using them would add a dependency that appears in public signatures and reaches every consumer, to avoid two JDK classes
  that are already on the classpath. kotlinx-datetime 0.8.0 (2026-05-07) is current, and its README says "The `Instant` arithmetic operations that don't involve the calendar are available purely in the standard library".
- JDA 6.7.0 reports `OffsetDateTime` (`Member.getTimeJoined()`, `getTimeBoosted()`, `getTimeOutEnd()`, `ISnowflake.getTimeCreated()`) and takes `java.time.Duration` and
  `TemporalAccessor` (`Member.timeoutFor(Duration)`, `Member.timeoutUntil(TemporalAccessor)`). In: `odt.toInstant().toKotlinInstant()`. Out: `instant.toJavaInstant()` (a
  `java.time.Instant` is a `TemporalAccessor`) and `duration.toJavaDuration()`. These calls belong in the JDA adapter, not in core.
- The mix costs: (1) one internal helper that converts `Instant` to a zoned `java.time` value, computes the next occurrence, and converts back (DST gaps and overlaps are
  resolved by `java.time`'s `ZonedDateTime` rules, not by Kotlin); (2) the public `DailyAt(time: LocalTime, zone: ZoneId)` mixes a `java.time` pair with `kotlin.time` elsewhere, a
  split that follows a principled line: time-line quantities (a point, a span, a source) are `kotlin.time`, calendar quantities (a time of day, a zone) are `java.time`;
  (3) three type names (`Instant`, `Clock`, `Duration`) exist in both families, so a wrong auto-import compiles until it meets a mismatched signature; (4) files that need both
  import one family under an alias.

### F8. Duration is an inline class: its JVM names are mangled

**Established.** "functions using inline classes are _mangled_ by adding some stable hashcode to the function name", so a public `fun f(d: Duration)` and a `val timeout: Duration`
getter get suffixed JVM names and are awkward to call from Java without `@JvmName`. This is a cost of `kotlin.time.Duration`, not of `java.time.Duration`. The library already carries value-class
ids (`GuildId` and the others) and a Kotlin-first surface, and WebTools' published `webtools-http` 1.0.0 already exposes `Duration` parameters (`CaffeineResponseCache` TTLs, `VirtualClock.advanceBy`), so
the cost is accepted by every Kotlin-only module in the organisation.
Source: <https://github.com/JetBrains/kotlin-web-site/blob/master/docs/topics/inline-classes.md> (section "Mangling", read 2026-12-06).

## 4. How comparable projects do it

| Project (version) | Time types in its public surface | Note |
|---|---|---|
| **Ktor** 3.6.2 | `kotlin.time.Duration` in `GMTDate.plus/minus`; the new OIDC module takes `now: Instant` and `beforeExpiry: Duration = 30.seconds` (`OidcTokenRefreshStrategy`); `HttpTimeout` still holds `Long` milliseconds | 3.2.1 changelog: "Replace kotlinx.datetime APIs with kotlin.time (KTOR-8635)". Newer code takes an explicit `now`. |
| **Exposed** 1.6.1 | `exposed-kotlin-datetime`'s `timestamp()` accepts only `kotlin.time.Instant` since 1.0.0; `exposed-java-time` is a separate module | Both families are offered as modules; the docs call the kotlin one "recommended for new projects". Its 1.0 migration guide: the old `kotlinx.datetime.Instant` variants are deprecated with an `X` prefix. |
| **kotlinx-serialization** 1.9.0 (current 1.13.0) | serializers for `kotlin.time.Instant` (`InstantSerializer`, `InstantComponentSerializer`) in core | Release note: kotlinx-datetime 0.7.0 dropped its own. |
| **kotlinx-coroutines** 1.11.0 | `delay(Duration)`, `withTimeout(Duration)`; `TestCoroutineScheduler.timeSource` | The test scheduler speaks `TimeSource`, not `Clock`. |
| **Kord** 0.18.1 (a Discord library) | `Instant.toMessageFormat(style)` on `kotlin.time.Instant`; its tests define their own `Clock.Companion.fixed(instant)` | The stdlib has no fixed clock; Kord writes five lines. |
| **WebTools** `webtools-http` 1.0.0 | `kotlin.time.Duration`, `kotlin.time.TimeSource`, and `WallClock.nowEpochMillis(): Long` | The clock seam this library has to feed. |
| **kotlinx-datetime** 0.7.0 / 0.7.1 / 0.8.0 | `Instant` and `Clock` removed in 0.7.0 in favour of `kotlin.time`; 0.7.1 re-adds `kotlinx.datetime.Instant`/`Clock` as type aliases; 0.8.0 adds non-throwing `orNull`/`parseOrNull` forms | Migration: upgrade; if a dependency still needs the old classes, use `0.7.0-0.6.x-compat`; fix ambiguous imports by naming `kotlin.time.Instant` explicitly. |

Sources: Ktor <https://github.com/ktorio/ktor/blob/3.6.2/ktor-utils/common/src/io/ktor/util/date/Date.kt>,
`ktor-server/ktor-server-plugins/ktor-server-auth-oidc/jvm/src/io/ktor/server/auth/oidc/OidcTokenRefreshStrategy.kt`, `CHANGELOG.md` (3.2.1 entry);
Exposed <https://github.com/JetBrains/Exposed/blob/1.6.1/documentation-website/Writerside/topics/date-and-time-types.md>, `Migration-Guide-1-0-0.md`;
kotlinx-serialization <https://github.com/Kotlin/kotlinx.serialization/releases/tag/v1.9.0>; Kord <https://github.com/kordlib/kord/blob/0.18.1/common/src/commonMain/kotlin/DiscordTimestamp.kt>,
`common/src/commonTest/kotlin/FixedClock.kt`; kotlinx-datetime <https://github.com/Kotlin/kotlinx-datetime/releases> (v0.7.0, v0.7.1, v0.8.0) and `README.md` at `v0.7.0` ("Deprecation of `Instant`").

## 5. Pitfalls and regrets

1. **A static clock sneaks in.** `Clock.System.now()` in a method body defeats the fake. Make `Clock` a constructor parameter (`clock: Clock = Clock.System`) and keep `Clock.System` out of method bodies. A detekt `ForbiddenMethodCall` on `kotlin.time.Clock.System.now` outside the composition root, and a `ForbiddenImport` on `java.time.Instant`, `java.time.Clock` and `java.time.Duration` in core, make both mechanical (rules exist in detekt's style set; I did not check them against 2.0.0-alpha.6, see Gaps).
2. **One fake of three passes for the wrong reason.** WebTools measured it: a cache on `TimeSource.Monotonic` beside a virtual budget never expired in 11 virtual minutes. The fixture must move the cache ticker, the wall clock and `delay` together, and assert that.
3. **A library scope on `Dispatchers.Default` makes `delay` real inside `runTest`.** Every scope the runtime owns takes an injectable dispatcher.
4. **`advanceTimeBy` does not run tasks due exactly at the target** (its KDoc: "running the tasks scheduled for `timeSource.markNow()..<timeSource.markNow() + delayTime`"); follow it with `runCurrent()`.
5. **Two virtual origins.** `asClock` and WebTools' `VirtualClock` each take a mark at construction. Built at different virtual times they differ by the gap. Derive every wall reading from the one `Clock`.
6. **`Duration.parse` is more permissive than a timeout wants:** it accepts `Infinity`, a leading `+`/`-` and `-(1h 30m)`. Reject non-positive and infinite values in validation and say in the problem text what is accepted (`10s`, `1m 30s`, `PT1M30S`).
7. **Wrong-package imports.** `Instant`, `Clock`, `Duration` exist in both families; kotlinx-datetime's own README warns of resolution ambiguity between `kotlin.time.*` and `kotlinx.datetime.*` imports.
8. **`toEpochMilliseconds()` truncates sub-millisecond precision toward zero** ("Any fractional part of a millisecond is rounded toward zero") and saturates at `Long.MAX_VALUE`/`MIN_VALUE`. For SQLite's epoch-millisecond column a store that must round-trip should compare at millisecond precision: a test clock built on whole milliseconds does, and a `Clock.System` reading carries more digits, so a contract suite that stores `clock.now()` and compares it to what it reads back needs to truncate the expected value first.
9. **Consumers need a Kotlin 2.3+ standard library at runtime.** `kotlin.time.Instant` does not exist in older ones. This adds nothing here: a library at language and API version 2.5 already needs 2.5-era consumers.
10. **`Duration` params are mangled** (F8); the ABI dump shows suffixed names, and a later change from `Duration` to `Long` is a binary break. Treat the type as permanent.

## 6. Recommendation for this repository

**Amend the parent design's clock sentence** to: "Time-line quantities are `kotlin.time` (`Instant`, `Clock`, `Duration`, and `TimeSource` for monotonic readings), injected; `java.time` is used for calendar quantities (`LocalTime`, `ZoneId`) and at the JDA boundary." The earlier finding's premise (a Kotlin 2.2 toolchain that would put an opt-in in a public signature) no longer holds, and the argument that remains for `java.time` (JDA, JDBC, `InstantSource.fixed`) concerns edges, not core. The evidence that tips it is the seam: WebTools and `kotlinx-coroutines-test` already speak `Duration` and `TimeSource`, and `InstantSource` cannot supply the monotonic half, so the "one injected clock" is a wall `Clock` plus a `TimeSource` in either family; in the Kotlin family one stdlib call joins them. I reject the "`Duration` kotlin, instants `java.time`" hybrid: every `now + duration` would need a conversion at the boundary of the two, with no gain. I reject kotlinx-datetime: nothing in the unit needs more than the JDK already has, and it would sit in consumers' dependency graphs.

Illustrative signatures (not a design of the ports):

```kotlin
// Ports: explicit time, no clock inside the port.
public suspend fun subscriptionsDue(now: Instant, limit: Int): Result<List<Subscription>>
public data class JobState(val nextDueAt: Instant?, val lastStartedAt: Instant?, val lastSucceededAt: Instant? /* ... */)

// Configuration: Duration, parsed without exceptions.
public val shutdownTimeout: Duration            // BotConfig
internal fun parseTimeout(key: String, raw: String): Result<Duration> =
    Duration.parseOrNull(raw)?.takeIf { it.isPositive() && it.isFinite() }?.let(Result.Companion::success)
        ?: Result.failure(ConfigFailure.invalid(key, "expected a positive duration such as 10s, 1m 30s or PT1M30S"))

// Wherever a clock is injected (runtime, InMemoryStorage if it needs one):
public class InMemoryStorage(private val clock: Clock = Clock.System)

// Edges, one line each, kept out of core:
//   WebTools:  WallClock { clock.now().toEpochMilliseconds() }       (@OptIn(ExperimentalForInheritanceWebToolsApi::class))
//   JDA in:    odt.toInstant().toKotlinInstant()
//   JDA out:   instant.toJavaInstant(), duration.toJavaDuration()
//   Java SPI:  InstantSource { clock.now().toJavaInstant() }
//   Test:      testScheduler.timeSource.asClock(start)
```

Codec durations: write `Duration.toIsoString()` (locale-free, round-trips) and read with `Duration.parseOrNull`, so a hand-edited row such as `90s` also reads. Store instants as epoch milliseconds in SQLite through `toEpochMilliseconds()` and `Instant.fromEpochMilliseconds`. The contract suite should run on a clock whose readings are whole milliseconds so that both stores agree. Core exports no `Clock` wrapper: the stdlib interface is already open (implementable with no opt-in), has a supplied default (`Clock.System`), and fits the organisation's "interface plus supplied default" shape.

The build is on `2.5.0-RC`; 2.5.0 is released and its time sources are byte-identical to the RC's (same blob hashes for the five files read).

## 7. Load-bearing claims

1. **`Clock` and `Instant` are stable from Kotlin 2.3.0.** Quote: "Kotlin 2.3.0 stabilizes the new time tracking functionality, [`kotlin.time.Clock` and `kotlin.time.Instant`]". <https://kotlinlang.org/docs/whatsnew23.html>, Standard library section (page read through a summariser, wording as returned), 2026-12-06. Corroborated by `Clock.kt` at `v2.5.0-RC`: "`@SinceKotlin("2.3")` `@WasExperimental(ExperimentalTime::class)` `public interface Clock`" <https://github.com/JetBrains/kotlin/blob/v2.5.0-RC/libraries/stdlib/src/kotlin/time/Clock.kt>.
2. **Instant conversions to `java.time` are in the standard library, since 2.3.** Quote: "`@SinceKotlin("2.3")` `@WasExperimental(ExperimentalTime::class)` `public fun Instant.toJavaInstant(): java.time.Instant`" and "`public fun java.time.Instant.toKotlinInstant(): Instant`". <https://github.com/JetBrains/kotlin/blob/v2.5.0-RC/libraries/stdlib/jdk8/src/kotlin/time/InstantConversions.kt>. They ship in `kotlin-stdlib`: `kotlin-stdlib-2.5.0.jar` lists `kotlin/time/jdk8/InstantConversionsJDK8Kt.class` and `kotlin/time/jdk8/DurationConversionsJDK8Kt.class` (listing of <https://repo1.maven.org/maven2/org/jetbrains/kotlin/kotlin-stdlib/2.5.0/kotlin-stdlib-2.5.0.jar>, 2026-12-06).
3. **Duration conversions are stable since 1.6.** Quote: "`@SinceKotlin("1.6")` ... `public inline fun Duration.toJavaDuration(): java.time.Duration`" and "An infinite duration is converted to either [Long.MAX_VALUE], or [Long.MIN_VALUE] seconds, depending on its sign." <https://github.com/JetBrains/kotlin/blob/v2.5.0-RC/libraries/stdlib/jdk8/src/kotlin/time/DurationConversions.kt>.
4. **The `Instant` range equals `java.time.Instant`'s.** Quote: "`private const val MIN_SECOND = -31557014167219200L // -1000000000-01-01T00:00:00Z`" and "`private const val MAX_SECOND = 31556889864403199L // +1000000000-12-31T23:59:59`". <https://github.com/JetBrains/kotlin/blob/v2.5.0-RC/libraries/stdlib/src/kotlin/time/Instant.kt>. (That these are `java.time.Instant.MIN`/`MAX` is from my knowledge of the JDK constants, not re-read; see Gaps.)
5. **`Instant + Duration` saturates.** Quote: "The return value is clamped to the boundaries of [Instant] if the result exceeds them." <https://github.com/JetBrains/kotlin/blob/v2.5.0-RC/libraries/stdlib/src/kotlin/time/Instant.kt> (`Instant.plus`).
6. **There is a stdlib bridge from `TimeSource` to `Clock`, none the other way, and none to `InstantSource`.** Quote: "Creates a [Clock] that uses the [time mark at the moment of creation][TimeSource.markNow] to determine how [far][TimeMark.elapsedNow] the [current moment][Clock.now] is from the [origin]." <https://github.com/JetBrains/kotlin/blob/v2.5.0-RC/libraries/stdlib/src/kotlin/time/Clocks.kt> (`TimeSource.asClock`, `@SinceKotlin("2.3")`). The absence is read from the whole of `Clocks.kt` and `jdk8/src/kotlin/time` (`InstantConversions.kt`, `DurationConversions.kt`) and kotlinx-datetime `Converters.kt` at `v0.8.0`. kotlinx-datetime's `v0.6.2` notes: "Deprecate `Clock.asTimeSource` with a warning" <https://github.com/Kotlin/kotlinx-datetime/releases/tag/v0.6.2>.
7. **`Clock`'s own guidance is to inject it.** Quote: "It is not recommended to use [Clock.System] directly in the implementation. Instead, you can pass a [Clock] explicitly to the necessary functions or classes." <https://github.com/JetBrains/kotlin/blob/v2.5.0-RC/libraries/stdlib/src/kotlin/time/Clock.kt>.
8. **`Duration.parse` accepts the default string format and ISO-8601; `parseOrNull` is non-throwing.** Quote: "The format of string returned by the default [Duration.toString] and `toString` in a specific unit, e.g. `10s`, `1h 30m` or `-(1h 30m)`." and "@throws IllegalArgumentException if the string doesn't represent a duration in any of the supported formats." <https://github.com/JetBrains/kotlin/blob/v2.5.0-RC/libraries/stdlib/src/kotlin/time/Duration.kt>; `parseOrNull`: "returns `null` if the string doesn't represent a duration in any of the supported formats".
9. **`java.time.Duration.parse` is ISO-8601 only and throws.** Quote: "The formats accepted are based on the ISO-8601 duration format `PnDTnHnMn.nS` with days considered to be exactly 24 hours." and "Throws: `DateTimeParseException` - if the text cannot be parsed to a duration". <https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/Duration.html>, JDK 21, read 2026-12-06 (page read through a summariser, wording as returned).
10. **The coroutines test scheduler exposes a stable `TimeSource`; `testTimeSource` and `currentTime` are experimental.** Quote: "Returns the [TimeSource] representation of the virtual time of this scheduler." followed by `public val timeSource: TimeSource.WithComparableMarks`, with no annotation on it; and "`@ExperimentalCoroutinesApi` `public val TestScope.testTimeSource: TimeSource.WithComparableMarks`". <https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-test/common/src/TestCoroutineScheduler.kt>, `TestScope.kt` in the same directory, tag 1.11.0 (2026-05-08).
11. **`delay` takes a `kotlin.time.Duration`.** Quote: "`public suspend fun delay(duration: Duration): Unit = delay(duration.toDelayMillis())`". <https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-core/common/src/Delay.kt>.
12. **WebTools' clock seam is epoch milliseconds and its cache takes a `TimeSource`.** Quote: "A source of wall-clock time, in milliseconds since the Unix epoch (UTC)." and `public fun nowEpochMillis(): Long`; cache: "`public var timeSource: TimeSource = TimeSource.Monotonic`". `webtools-http/src/commonMain/kotlin/com/spartanlabs/webtools/http/WallClock.kt` and `.../jvmMain/kotlin/com/spartanlabs/webtools/http/CaffeineResponseCache.kt` in <https://github.com/SpartanLaboratories/WebTools> at `3cbbd37` (2026-11-30). Implementing `WallClock` needs the opt-in: "Implementing or delegating to this interface needs `@OptIn(ExperimentalForInheritanceWebToolsApi::class)`".
13. **Mixed-family behaviour of an injected `TimeSource` in WebTools' budget.** Quote: "an injected TimeSource need not be monotonic" (comment in `LedgerClock.read`), `webtools-http/src/commonMain/kotlin/com/spartanlabs/webtools/http/LedgerTime.kt` at `3cbbd37`.
14. **One fake of three can pass for the wrong reason, and `delay` is real off the test dispatcher.** Quote: "a cache built on `TimeSource.Monotonic` beside a virtual budget did **not** expire its entry after 11 virtual minutes" and "A loader `delay(300)` on `Dispatchers.Default` inside `runTest` cost 302 ms real and 0 ms virtual". WebTools `docs/plans/55-http-client-stack/research/test-support-and-time.md` F2, at `3cbbd37`.
15. **JDA 6.7.0 reports `OffsetDateTime` and takes `Duration` and `TemporalAccessor`.** Quote: "OffsetDateTime getTimeJoined();" , "default AuditableRestAction<Void> timeoutFor(@Nonnull Duration duration)" and "default AuditableRestAction<Void> timeoutUntil(@Nonnull TemporalAccessor temporal)". <https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/entities/Member.java>.
16. **`java.time.InstantSource` is Java 17 and is the JDK's injection seam.** Quote: "Best practice for applications is to pass an `InstantSource` into any method that requires the current instant." Since 17. <https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/InstantSource.html>, JDK 21, read 2026-12-06 (via summariser). It has `fixed` and `offset` factories and nothing monotonic.
17. **kotlinx-datetime moved `Instant` and `Clock` to the stdlib, and offers migration paths.** Quote: "Remove `kotlinx.datetime.Instant` and `kotlinx.datetime.Clock` in favor of `kotlin.time.Instant`" (v0.7.0); "Add `kotlinx.datetime.Instant` and `kotlinx.datetime.Clock` type aliases to, respectively, `kotlin.time.Instant` and `kotlin.time.Clock` to make migration more convenient." (v0.7.1); "Instead of the version `0.7.0`, use `0.7.0-0.6.x-compat`." (README at v0.7.0). <https://github.com/Kotlin/kotlinx-datetime/releases>; v0.8.0 published 2026-05-07 is the latest. Its README: "The `Instant` arithmetic operations that don't involve the calendar are available purely in the standard library".
18. **Ktor moved to `kotlin.time`.** Quote: "Replace kotlinx.datetime APIs with kotlin.time ([KTOR-8635](https://youtrack.jetbrains.com/issue/KTOR-8635))" under 3.2.1 (published 3 July 2025). <https://github.com/ktorio/ktor/blob/3.6.2/CHANGELOG.md>.
19. **Exposed 1.x takes `kotlin.time.Instant`.** Quote: "These now only accept `kotlin.time.Instant` values." <https://github.com/JetBrains/Exposed/blob/1.6.1/documentation-website/Writerside/topics/Migration-Guide-1-0-0.md>.
20. **kotlinx-serialization ships `kotlin.time.Instant` serializers.** Quote: "provides serializers for `kotlin.time.Instant`". <https://github.com/Kotlin/kotlinx.serialization/releases/tag/v1.9.0>.
21. **Inline-class functions are name-mangled.** Quote: "functions using inline classes are _mangled_ by adding some stable hashcode to the function name." <https://github.com/JetBrains/kotlin-web-site/blob/master/docs/topics/inline-classes.md>, read 2026-12-06.
22. **Kotlin 2.5.0 is released.** `kotlin-stdlib` `maven-metadata.xml`: "`<release>2.5.0</release>`", `lastUpdated` 20261202085912. <https://repo1.maven.org/maven2/org/jetbrains/kotlin/kotlin-stdlib/maven-metadata.xml>, read 2026-12-06.

## 8. Gaps

- **No compiled probe.** I did not compile a snippet at language and API version 2.5 to watch the absence of an opt-in diagnostic, nor run `Duration.parse` on sample strings, nor run the `asClock`-on-scheduler fake. Those statements are derived from the declarations and the parser source. A five-line probe in the first implementation task would settle them.
- **The "no `ExperimentalTime`" scan covered `kotlin.time` only.** I read the annotations in the `libraries/stdlib/src/kotlin/time` and `jvm/src/kotlin/time` files and the two `jdk8` conversion files; I did not scan every Kotlin file for experimental declarations that a time signature might drag in transitively (none is expected).
- **`java.time.Instant.MIN`/`MAX` values** (claim 4) are from my knowledge of the JDK, not from a source I opened. The Kotlin comments match the documented range of `java.time.Instant`, but the equality was not re-read in the JDK Javadoc.
- **Java-side overflow behaviour** of `java.time.Instant.plus` is stated from knowledge, not read here.
- **detekt 2.0.0-alpha.6 rule availability** (`ForbiddenImport`, `ForbiddenMethodCall`) was not checked against the alpha; both exist in the 1.x style set. If either is missing, the same guard can be a one-line test over source imports.
- **Two pages were read through a summariser** (the Kotlin 2.3 "What's new" page, and the JDK 21 Javadoc pages); the wording is as returned. The Kotlin claims also have source-level corroboration (claim 1); the JDK ones do not.
- **Hoplite and Spring** (other libraries that parse durations) were not examined; they are not needed for the recommendation.
- **The daily-schedule helper** is sketched in words, not specified; DST-gap and DST-overlap behaviour for `DailyAt` belongs to the runtime's design and test plan, and `java.time`'s rules for it were not researched here.
- **The parent design's wording about "the adapter hands the injected clock to WebTools' cache ticker and budget clock"** assumes a single object; the findings show it is a pair (wall `Clock`, monotonic `TimeSource`). How the runtime's `ApiClientFactory` receives the pair is a runtime design question this report does not settle.
