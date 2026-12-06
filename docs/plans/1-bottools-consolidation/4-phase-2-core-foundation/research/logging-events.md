# Logging events: emission through kotlin-logging and the list of event names

## 1. Question

How does library code in `bottools-core` emit named logging events through kotlin-logging 8.0.7 (on slf4j-api 2.0.19, with logback 1.6.7 as the
tests' backend only), where does the event name travel with the record, what form does the list of names take so that later modules can add their
own at the Experimental tier, and how do component tests assert an emitted event with its key-values? An answer must meet these requirements:

- kotlin-logging and slf4j stay out of every public signature, inline body, supertype and default argument;
- the names are documented and stable enough for an operator's log queries while the list grows;
- component-set tests assert an event and its key-values with no logging backend in any published runtime;
- logback's default text output shows the event name;
- a value that identifies a person is an id, never a name; a secret is never logged; the first failure of a job logs at WARN and repeats at DEBUG;
- loggers are top-level `private val`s.

Facts are as of 2026-12-06.

## 2. Bottom line

- **Emit with `atInfo { message = …; payload = mapOf(…); cause = … }` (and `atWarn`, `atDebug`, `atError`).** In kotlin-logging 8.0.7 a non-null
  `payload` takes the slf4j fluent path: `underlyingLogger.atLevel(level)`, one `addKeyValue(key, value)` per map entry in iteration order, `setCause`,
  `log(message)`. The key-values arrive as `org.slf4j.event.KeyValuePair`s on the record; logback 1.6.7 copies them onto its own event. A top-level
  `private val logger = KotlinLogging.logger {}` is named after its file's facade class with the `Kt` ending removed
  (`com.spartanlabs.bottools.core.config.BotConfigKt` becomes `com.spartanlabs.bottools.core.config.BotConfig`).
- **Carry the event name as one key-value, `event.name`, and put nothing else in that role.** logback's zero-configuration layout prints it
  (`-%kvp-` is in the fixed layout it falls back to), `%kvp` prints it in any pattern that asks, and logstash's key-value provider writes it as a
  flat JSON field. A `Marker` is a possible second carrier and can be added later without breaking anything; the message text and the logger name are
  not suitable carriers. Operators who write their own text pattern must add `%kvp`, and the README says so.
- **The list is a validated value class, `EventName`, with its constants held in one `object` per module that extends a small `EventCatalogue`
  base.** The base validates each literal, rejects a duplicate, and records the name, so the module's complete list is data a test and the
  documentation can both read. An enum per module cannot be extended from another module without an interface that restates this design; a sealed
  hierarchy cannot be extended at all; bare `const val` strings are unvalidated and not enumerable. The catalogue an operator queries is the KDoc on
  each constant (the API reference) plus a table in `docs/`, kept equal to the code by a drift test.
- **Test with logback's `ListAppender`, with `logback-classic` moved from `testRuntimeOnly` to `testImplementation` in the library convention plugin.**
  Neither configuration reaches a published runtime classpath, which is what the backend check reads. The same capture helper is in use in two
  WebTools modules. A test-only backend would be a second slf4j provider beside logback, and a library-side sink would add a logging parameter to every
  component while leaving the kotlin-logging to slf4j mapping untested.
- **Make the person-id and secret rules hard to break at the one place values enter.** A public Experimental emitter in core takes typed fields
  (ids, counts, flags, durations, bounded text), has no overload that accepts `Any`, `Secret` or a JDA entity, and renders ids as strings. Component
  tests carry a canary check that no emitted record contains a sentinel secret. The "first failure at WARN, repeats at DEBUG" rule is a function of the
  job's persisted `consecutiveFailures`, read in the same atomic update that records the failure; the runtime unit owns it, and core holds no
  state for it.

## 3. Findings

### F1. The event builder and how its payload reaches slf4j 2's fluent API

*Evidence tier: established (read from source). kotlin-logging 8.0.7, tag `8.0.7`, commit `4996228c21f5b53d002440aa5d95234815198b91`; slf4j-api
2.0.19, tag `v_2.0.19`; logback 1.6.7, tag `v_1.6.7`, commit `8b97c2fe6dd0cfa298ed3c3dd4f500b942edc63a`. Read 2026-12-06.*

- `KLoggingEventBuilder` is a plain class with `var message: String?`, `var cause: Throwable?`, `var payload: Map<String, Any?>?` and an `arguments`
  array documented as "API stability is not guaranteed". `KLogger` has `atTrace`, `atDebug`, `atInfo`, `atWarn`, `atError` (each with and without a
  `Marker?`) and `at(level, marker, block)`. The block runs only when the level is enabled, so the message and the payload map are built lazily.
- The slf4j implementation (`LocationAwareKLogger`, used when the slf4j logger is location-aware, which logback's is; `LocationIgnorantKLogger`
  otherwise) branches on the payload: `if (payload != null) logWithPayload(...) else logWithoutPayload(...)`. `logWithPayload` is the fluent chain:
  `underlyingLogger.atLevel(level.toSlf4j())`, `addMarker` if a marker was given, `payload.forEach { (key, value) -> builder.addKeyValue(key, value) }`,
  `setCause`, and `log(message)`. `LocationAwareKLogger` also sets the caller boundary. Without a payload the call goes through the classic
  `log(marker, fqcn, level, message, arguments, cause)`, so an event with no key-values carries nothing the fluent API adds. An event always has a
  payload (it carries the name), so every event takes the fluent path.
- logback's `Logger` implements `LoggingEventAware`; its `log(org.slf4j.event.LoggingEvent)` copies the key-values with
  `lle.setKeyValuePairs(slf4jEvent.getKeyValuePairs())`, so `ILoggingEvent.getKeyValuePairs()` returns them in insertion order.
- A backend that does not implement the fluent API loses nothing silently: slf4j's `DefaultLoggingEventBuilder` merges markers and key-values into
  the message text (`key=value ` per pair, prefixed) before calling the plain API. The library therefore never emits an event that is invisible on
  a different backend; it only emits one whose name is part of the text rather than a field.
- Dead ends in the API: `KLoggingEvent` (the data class with `level`, `marker`, `loggerName`, `message`, `cause`, `payload`, `timestamp`) is what
  kotlin-logging's own direct and JUL backends consume; it is not an input to the slf4j path and is not used here.

### F2. How a top-level `KotlinLogging.logger {}` is named

*Evidence tier: established from source and kotlin-logging's own README; not run (see Gaps). 8.0.7.*

- `KotlinLogging.logger(func: () -> Unit)` calls `logger(KLoggerNameResolver.name(func))`. On the JVM the resolver takes `func::class.java.name` and cuts
  it at the first occurrence of `"Kt$"`, or failing that of `"$"` (`classNameEndings = listOf("Kt$", "$")`). The lambda in
  `private val logger = KotlinLogging.logger {}` is compiled into the file's facade class, whether as a nested lambda class (`FileKt$logger$1`) or an
  invokedynamic hidden class (`FileKt$$Lambda…`), and both contain `Kt$`. The name is therefore the package plus the file name: for
  `bottools-core/.../config/BotConfig.kt` it is `com.spartanlabs.bottools.core.config.BotConfig`, with no `Kt`.
- The README's FAQ states the nested-class rule ("strips everything from the first `$` in the binary class name"), and its test file
  `KLoggerNameResolverTest` covers classes, companions and nested objects, not a top-level lambda; the top-level case rests on the code and the README
  example ("Place definition above class declaration to make field static").
- Loggers named by file make the package the natural filtering level: an operator enabling DEBUG for `com.spartanlabs.bottools.runtime` gets every
  runtime file. Two loggers in one package are two names; a file whose name equals a class in it shares the class's name, which is harmless.

### F3. Where the event name travels: key-value, marker, message text, logger name

*Evidence tier: established for what logback and the encoders do (source); the weighing is an assessment.*

| Carrier | Visible in logback zero-config text | Visible in a custom text pattern | JSON encoders | Filterable before the record exists | Drawback |
|---|---|---|---|---|---|
| Key-value `event.name` | yes (`-event.name="config.loaded"-`) | only with `%kvp` | logback `JsonEncoder`: in the `kvpList` array; logstash: flat field | no (turbo filters see markers, not key-values) | pattern must include `%kvp` |
| slf4j `Marker` | no (`%marker` is not in the fixed layout) | only with `%marker` | markers are separate and sparse | yes, by `MarkerFilter` | a name only; no key; second-class in structured output |
| Message text | yes | yes | in `message` only | no | a query parses prose; every wording change is a breaking change |
| Logger name | yes | yes (`%logger`) | yes | yes, per-event levels in `logback.xml` | one logger per event name loses the file name that locates the code; names are never released |

- **Zero-configuration layout.** When logback finds no configuration it runs `BasicConfigurator`, which installs `TTLLLayout`; that layout's documented
  equivalent pattern is `%d{HH:mm:ss.SSS} [%thread] %-5level %logger{36} -%kvp- %msg%n`, and its `doLayout` writes each pair as `key="value"` between
  the dashes. This is what the component tests print, and it satisfies "default text output shows the event name". Any pattern a consumer writes
  needs `%kvp` (`KeyValuePairConverter`, registered as `kvp`, prints `k1="v1" k2="v2"`, with quoting selectable by option).
- **JSON.** logback's own `JsonEncoder` writes key-values as an array of one-pair objects under `kvpList` (`"kvpList": [{"event.name":"config.loaded"}, …]`),
  on by default (`withKVPList`). logstash-logback-encoder 8.1's `KeyValuePairsJsonProvider` writes "key value pairs added from slf4j's fluent api",
  inline as top-level fields unless a field name is configured, and skips a pair whose value is null.
- **Marker.** A kotlin-logging `Marker` converts to an slf4j marker by name (`MarkerFactory.getMarker(getName())`). Its one advantage is pre-creation
  filtering by a `MarkerFilter`. Adding a marker later, beside the key-value, is additive, so it does not have to be settled now.
- **MDC** is a fifth carrier, thread-bound, and loses its content when a coroutine resumes on another thread unless a context element carries it; it
  is not suitable for a per-record name.

### F4. Naming conventions for the key

*Evidence tier: common practice from two published conventions that disagree; one maintained appender for each.*

- **OpenTelemetry.** The semantic-convention attribute `event.name` is marked deprecated: "The value of this attribute MUST now be set as the value of
  the EventName field on the LogRecord". The events conventions (status Development) say "An event MUST have an event name that uniquely identifies the
  event structure" and "Event names MUST NOT include dynamic values", with `http.client.request.exception` as the example form. For applications that
  log through an existing library, semconv-java defines `otel.event.name` (added in semconv-java 1.41.0): "This attribute MAY be used by applications
  using existing logging libraries so that it can be used to set the `EventName` field by Collector or SDK components." OpenTelemetry Java
  instrumentation 2.34.0's logback appender (`LoggingEventMapper`) reads exactly that key from the slf4j key-values and calls
  `builder.setEventName(...)`, "extracted independently of attribute capture".
- **Elastic Common Schema.** `event.action` is a core field: "The action captured by the event … Examples are `group-add`, `process-started`,
  `file-created`. The value is normally defined by the implementer." Our names (`shard.ready`, `job.degraded`) fit that description. A search of
  `elastic/ecs-logging-java` for `getKeyValuePairs` returned no hit, so its logback encoder is not evidenced to read slf4j key-values on its own;
  an Elastic pipeline would map a key by configuration.
- **Consequence.** No key serves every pipeline. `otel.event.name` is the only one an existing maintained appender maps without configuration;
  `event.action` is the ECS name; the bare key `event` is avoided because ECS defines `event` as an object (a flat string field of that name collides
  with `event.*` fields when both reach one Elasticsearch index; this is stated from ECS's field layout, not from a mapping test). The recommended
  key, `event.name`, is the OpenTelemetry attribute that collectors already carry mapping rules for, is not an ECS-defined field, and reads naturally
  in text. It lives in one constant, so a later move to `otel.event.name` is a one-line change at the Experimental tier.

### F5. The list's form

*Evidence tier: assessment from Kotlin language rules and the repository's own constraints, with one comparable-library data point (Section 4).*

| Form | Extensible by a later module | Validated | Enumerable (for a test and the documentation) | Fit |
|---|---|---|---|---|
| Enum per module | only through a shared interface the enums implement | by construction (identifier), name string separate | yes (`entries`) | adds an interface to say what the value class already says; ordinals and `when` exhaustiveness are source-compatibility traps when entries are added |
| Value class over a validated name, constants per module | yes | at creation | with a recording base (below), yes | matches how the library models every other open name; no JVM object per name once unboxed |
| `const val` strings | yes | no | no (reflection) | compile-time inlined; a typo is a new event; the emitter would take `String` |
| Sealed hierarchy | no (same module and package only) | by construction | yes | closes the set; opposite of the requirement |

- The Kotlin coding conventions name constants in objects `SCREAMING_SNAKE_CASE` ("top-level or object `val` properties with no custom `get` function that
  hold deeply immutable data"), so the constants read `CoreEvents.CONFIG_LOADED`.
- A `@JvmInline value class` whose constructor is private and whose factories validate is the shape the other open names in this unit take
  (subscription kinds, plugin ids, job ids). If the settings-and-names design settles a generic validated-name type, `EventName` follows its rule
  with a stricter pattern rather than inventing a second.
- Names follow the existing list: `domain.pastParticiple` in lowercase (`config.loaded`, `shard.ready`, `job.degraded`). The rule that fits all of them
  and OpenTelemetry's "no dynamic values" is two or three lowercase segments, `[a-z][a-z0-9]*` each, joined by dots, 64 characters at most; a
  plugin's id, a guild or a job id is a field, never part of the name.

### F6. Asserting an emitted event

*Evidence tier: common practice (two organisation libraries and the logback test API); thread-safety facts from source.*

- `ch.qos.logback.core.read.ListAppender` has `public List<E> list = new ArrayList<E>()` and appends in `append`; `AppenderBase.doAppend` is
  `synchronized`, so appends are serialised, but the list is a plain `ArrayList`: a test reads it only after the code under test, and any coroutines it
  started, have finished. WebTools' `captureTransportLogs` takes the snapshot with `appender.list.toList()` after the block returns.
- The capture attaches the appender to a parent logger (`com.spartanlabs.bottools`) at DEBUG, runs the block, and in `finally` detaches the appender and
  restores the previous level. DEBUG matters here: the repeat-failure events are DEBUG, and a logger at INFO drops them before the appender sees them.
  An event's key-values are `event.keyValuePairs` (`KeyValuePair.key`, `.value`), its level `event.level`, its throwable `event.throwableProxy`.
- `ListAppender`, `Logger` and `ILoggingEvent` are logback classes, so the test source set needs logback-classic on its compile classpath. The library
  convention plugin declares it `testRuntimeOnly` (`build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts:67`). The published modules'
  no-backend check reads each module's `runtimeClasspath` (`build-logic/src/main/kotlin/bottools.published-library.gradle.kts:99`), which a test
  configuration never feeds; the build-skeleton findings already record that `testImplementation` "puts logback's API on the test compile classpath
  for programmatic configuration; neither reaches the main runtime classpath"
  ([`logging-backend-check.md`](../../3-phase-1-build-skeleton/research/logging-backend-check.md), section 5).
- **Test-only backend.** A second slf4j provider (a recording provider) beside logback puts two providers on the test classpath, which slf4j reports as
  "Class path contains multiple SLF4J providers" and resolves by taking the first it finds (same findings, section 5). Dropping logback to use it
  would leave the tests without the real renderer, so the zero-configuration text and JSON output could not be checked. Not recommended.
- **Library-side sink.** An injected sink interface lets a test record events without any backend, but every component that emits then takes a sink
  parameter, the sink becomes public API, and the part most likely to break (the kotlin-logging to slf4j mapping, the key names, the `kvp` rendering)
  is exactly what the recording sink skips. `KotlinLoggingConfiguration.loggerFactory` is a `@Volatile var` that could be swapped, but a top-level
  `private val logger` is created when its file class initialises, so a swap races class loading and is global to the JVM. Not recommended.

### F7. The rules on values

*Evidence tier: design assessment; the mechanisms it relies on (stackless exceptions, `Secret`'s masking `toString`) are the parent design's.*

- **Ids, never names; no secrets.** Nothing in the type system forbids passing a JDA `User` or a `String` that happens to be a username to
  `payload: Map<String, Any?>`. The defence is to make the typed route the easy route and the untyped route absent. The core emitter takes typed fields
  (`guild(GuildId)`, `user(UserId)`, `channel(ChannelId)`, counts, flags, durations, a short bounded `text(key, value)` for keys, versions and
  reasons) and has no `Any` overload. `Secret` has no field type; an attempt to pass one does not compile. Two further guards: a component test per
  event with a sentinel secret in the configuration asserts that no captured record contains it in any key, value, message or exception text; and
  the exception rule that a `ConfigFailure` message names keys, never values.
- **Id rendering.** Ids are written as strings (the unsigned decimal the id classes print). Discord's snowflakes exceed 2^53, so a JSON consumer on
  doubles would corrupt a numeric field, and a string is what Discord's own API uses.
- **Value types in general.** Key-values are `Object` on the record and each backend renders them its own way (logback text and `JsonEncoder` via
  `String.valueOf`; logstash via `generator.writeObject`). Only `String`, `Long`, `Int`, `Boolean` and `Double` are emitted, never a value class
  instance or a collection, and never `null` (logback prints `null`; logstash drops the field). That the logstash path would serialise a boxed value
  class wrongly is an inference from `writeObject`, not a test.
- **First failure at WARN, repeats at DEBUG.** The state is the job's persisted `consecutiveFailures` (a field of the job state per the parent design),
  not the logger and not a log filter: a logback duplicate filter is a consumer's configuration and counts messages, not jobs. The rule is a pure
  function of the count before a failure is recorded: 0 gives WARN `job.degraded`, any other count DEBUG `job.degraded`; a success with a count above
  0 gives INFO `job.recovered`. Because the level and the recorded count must agree, the count comes back from the same atomic `JobStateStore.update`
  that increments it, not from a separate read. Jobs run in one sequential loop each, so there is no race between two level calls about one job. One
  consequence the runtime unit must weigh: a process that restarts mid-outage has a persisted count above 0, so its first failure is DEBUG; if the
  operator needs a WARN per process, the runtime keeps a small in-memory "announced" set beside the persisted count. Core carries neither.
- **A cause that is stackless** (the `BotToolsException` family) renders as one line without a trace; an unexpected `Throwable` keeps its stack.

## 4. How comparable projects do it

- **kotlin-logging 8.0.7 itself.** `LocationAwareKLogger.at` is the reference for the payload path (F1); its own test `LogbackLoggerWrapperTest` renders
  `payload` through a pattern encoder and a logstash `LoggingEventCompositeJsonEncoder`, so key-values through both text and JSON are tested upstream.
  `KLoggingEventBuilder.arguments` is marked unstable; this design does not use it.
- **WebTools** (organisation). Its `BudgetEvent` and `BudgetObserver` in `webtools-http` are a typed observer stream, not a log-name list:
  `BudgetEvent` is an `abstract class` gated by `@SubclassOptInRequired(ExperimentalForInheritanceWebToolsApi::class)` with seven final leaves, and its KDoc says
  "The set grows in feature releases: match the leaves you care about and keep an `else`. No leaf prints a header value, a body, a credential or a
  store exception's message." That is the same stance on growth and on secrets as here, applied to a callback seam. Logging itself is plain text
  lines (`created: parser=…`, `fetch: target=…`) asserted by `FeedFetcherLoggingComponentTest` through `captureFeedLogs`, "a logback `ListAppender` on that
  logger", modelled on `captureTransportLogs` in `webtools-http` (and `captureLogsOf` in `webtools-udp`), each attaching to a module-level logger
  name, setting DEBUG, and detaching in `finally`. WebTools has no event-name list and no key-value usage in the files read.
- **MyGameTools** (organisation). It does not log through kotlin-logging yet (issue "Log through kotlin-logging instead of slf4j directly" is open
  on its boards), and no event-name catalogue was found; there is no precedent to follow or avoid there.
- **Hibernate ORM.** Messages carry numeric ids (`HHH000…`) declared in a logger interface (`CoreMessageLogger`) whose Javadoc is the catalogue for a
  version, with reserved id ranges per logger. The pattern that transfers is "a stable identifier per message, a per-module namespace, and the
  catalogue generated from the declaring source". Evidence: web search results, not read in depth; one source.
- **Keycloak.** Events are an `EventType` enum with a documented list, written by a logging listener to the `org.keycloak.events` category with
  per-event-type levels. It shows a closed enum is workable when one module owns the list; it does not speak to cross-module growth. Evidence: web
  search results; one source.
- **OpenTelemetry Java's logback appender** (instrumentation 2.34.0) is the consumer-side counterpart: it turns an slf4j key-value into a typed
  `EventName` (F4), which is the reason the key lives in one constant.

## 5. Pitfalls and regrets

- **`%kvp` is not in anyone's custom pattern.** The name is visible in logback's zero-configuration output only. An application with its own
  `logback.xml` pattern loses the key-values unless it adds `%kvp`; the README gives the one-line pattern. Do not copy the name into the message to
  compensate: two sources of one fact drift, and the message becomes a pseudo-key.
- **logback's `JsonEncoder` nests key-values** under `kvpList` as an array of one-pair objects, which is awkward to query; logstash's provider is flat.
  Documentation for operators states both.
- **Null and non-primitive values.** `null` is printed as `null` by logback and dropped by logstash; a boxed value class or a collection is serialised
  by whatever the backend does. Emit strings and primitives only.
- **A dynamic name.** Putting a plugin id or guild id into the name multiplies the catalogue and breaks "names must not include dynamic values"; the
  validation pattern excludes it only if ids are not allowed to look like segments, so the plugin id is always a field (`plugin.id`).
- **Renaming a Kotlin identifier must not rename the stored name.** The string is the contract; the constant's identifier is not. A drift test pins
  each constant's string.
- **Duplicates across modules.** Each module's catalogue rejects a duplicate within itself; nothing in core can see another module's catalogue. Name
  uniqueness across modules is a test in the umbrella (or the runtime) that reads every catalogue.
- **The kotlin-logging startup `println`** (a line to stdout on first use) is unchanged by anything here and is already recorded in the build-skeleton
  findings; the library does not set the switch.
- **Putting the emitter's logger in a class.** Dokka 2.3.0's regression 4620 concerns a documented class inheriting a private member typed from another
  module's `implementation` dependency. The emitter holds its `KLogger` privately; keep it a class that no other module extends, or hold the logger
  in a top-level `private val` of the emitter's file.
- **An inline emitter.** A public `inline` function that touches `KLogger` would put kotlin-logging in an inline body. Every public emission function
  is an ordinary function.

## 6. Recommendation for this repository

**Emission and key.** Keep the module's own diagnostic logging as plain `logger.debug { … }` lines with a top-level `private val logger = KotlinLogging.logger {}`.
Events go through one public, Experimental emitter in core that hides kotlin-logging, because the typed fields that enforce the id and secret rules
must be shared by every module and no kotlin-logging type may cross a module boundary. The logger name stays file-based, by taking the same `() -> Unit`
lambda that `KotlinLogging.logger {}` takes and handing it to kotlin-logging inside core. Illustrative shape (not final signatures):

```kotlin
// com.spartanlabs.bottools.logging (bottools-core), all @ExperimentalBotToolsApi
@JvmInline public value class EventName private constructor(public val value: String) {
    public companion object {
        public fun parse(text: String): Result<EventName>   // stored or typed data
        public fun of(literal: String): EventName            // constants in code; throws IllegalArgumentException
    }
}
public abstract class EventCatalogue {
    public val events: List<EventName>                       // registration order, for the drift test and the docs
    protected fun event(name: String): EventName             // validates, rejects a duplicate, records
}
public object CoreEvents : EventCatalogue() {
    /** INFO. Configuration was read. Fields: `config.keys`, `config.sources`. Never a value. */
    public val CONFIG_LOADED: EventName = event("config.loaded")
    /** WARN, then DEBUG for repeats. A job's run failed. Fields: `job.id`, `job.failures`, `error.kind`. */
    public val JOB_DEGRADED: EventName = event("job.degraded")
}
public class EventLog /* created from the file's own lambda */ {
    public fun info(event: EventName, message: String, fields: EventFields = EventFields.NONE)
    public fun warn(event: EventName, message: String, fields: EventFields = EventFields.NONE, cause: Throwable? = null)
    // debug, error likewise
}
public class EventFields   // built with guild(GuildId), user(UserId), channel(ChannelId), count/flag/duration/text; no Any overload
```

Inside, each call is `logger.atInfo { this.message = message; payload = linkedMapOf<String, Any?>("event.name" to event.value) + fields.map; this.cause = cause }`, with the
`event.name` entry first. No kotlin-logging or slf4j type is in any signature above, no function is `inline`, and the logger is a top-level `private val`
of the emitter's file. The emitter is not an interface with a swappable default: nothing needs another implementation, and a consumer's backend is the
swap point.

**The list.** `EventName` as above, one `EventCatalogue` object per module that owns names (`CoreEvents` here; the runtime, storage and plugin modules
define their own and may be added without touching core), constants in `SCREAMING_SNAKE_CASE`, each with KDoc stating its level, when it fires and its
fields. A component test per catalogue asserts: every name matches the pattern, none repeats, `events` is complete (each constant was registered by
construction), and the set equals the table in `docs/logging-events.md`; an umbrella-level test asserts uniqueness across catalogues. The operator
catalogue is that table plus the Dokka page of each `*Events` object; the table lists name, level, fields, since-version. Because the module is
Experimental, a name or key may change in a minor release, and graduation to Stable Core is recorded in the changelog with the table.

**Tests.** In the library convention plugin change `testRuntimeOnly("ch.qos.logback:logback-classic:…")` to `testImplementation`; the version stays
1.6.7 and the backend check is unaffected. Declare in `bottools-core`: `implementation("io.github.oshai:kotlin-logging-jvm:8.0.7")` and
`implementation("org.slf4j:slf4j-api:2.0.19")` with the first code that logs (the emitter and `BotConfig.load`). Add a small `captureEvents(level = DEBUG, block)`
helper to core's test source, modelled on `captureTransportLogs`, returning the block's value and the captured `ILoggingEvent`s, with `ILoggingEvent.fields()`
mapping `keyValuePairs` to a map. Whether other modules reuse it through the contract suite's test-fixtures source set is a packaging question for that
unit; one helper is about twenty lines and copying it is acceptable until then. No new test dependency is needed for events: kotlin-test and JUnit 5 are
already there.

**Rejected.** An enum per module (needs an interface to be open, and enum growth is a source-compatibility trap), a sealed hierarchy (cannot be extended by
another module), `const val` strings (no validation, no list), a test-only backend and a library-side sink (F6), the message or the logger name as the carrier
(F3), and a duplicated name in the message.

**For the runtime unit.** `job.degraded` and `job.recovered` derive their level from the persisted `consecutiveFailures` returned by the same atomic
update that records the failure; decide separately whether a restart re-announces (an in-memory set beside the persisted count).

## 7. Load-bearing claims

1. **A non-null payload takes slf4j's fluent API with one `addKeyValue` per entry.** Quote (`LocationAwareKLogger.logWithPayload`):
   `kLoggingEventBuilder.payload?.forEach { (key, value) -> builder.addKeyValue(key, value) }`; and in `at`: `if (payload != null) { logWithPayload(this, level, marker) } else { logWithoutPayload(this, level, marker) }`.
   <https://github.com/oshai/kotlin-logging/blob/8.0.7/src/javaMain/kotlin/io/github/oshai/kotlinlogging/slf4j/internal/LocationAwareKLogger.kt>; 8.0.7, commit `4996228c`, read 2026-12-06.
2. **The builder's fields and the `at*` entry points.** Quote (`KLoggingEventBuilder`): `public var message: String? = null public var cause: Throwable? = null public var payload: Map<String, Any?>? = null`; and `KLogger`: `public fun atInfo(block: KLoggingEventBuilder.() -> Unit): Unit = at(Level.INFO, null, block)`.
   <https://github.com/oshai/kotlin-logging/blob/8.0.7/src/commonMain/kotlin/io/github/oshai/kotlinlogging/KLoggingEventBuilder.kt> and `.../KLogger.kt`; 8.0.7, read 2026-12-06.
3. **A top-level logger is named by the file facade, cut at the first `Kt$` or `$`.** Quote (JVM `KLoggerNameResolver`): `private val classNameEndings = listOf("Kt$", "$")`; README: "On JVM and Android, logger name resolution strips everything from the first `$` in the binary class name".
   <https://github.com/oshai/kotlin-logging/blob/8.0.7/src/javaMain/kotlin/io/github/oshai/kotlinlogging/internal/KLoggerNameResolver.kt> and `.../README.md`; 8.0.7, read 2026-12-06.
4. **logback 1.6.7 copies the key-values onto its event.** Quote (`ch.qos.logback.classic.Logger.log(org.slf4j.event.LoggingEvent)`): `lle.setKeyValuePairs(slf4jEvent.getKeyValuePairs());`.
   <https://github.com/qos-ch/logback/blob/v_1.6.7/logback-classic/src/main/java/ch/qos/logback/classic/Logger.java>; v_1.6.7, commit `8b97c2fe`, read 2026-12-06.
5. **logback's zero-configuration layout includes the key-values.** Quote (`TTLLLayout` Javadoc): "The output is equivalent to that produced by PatternLayout with the pattern: `%d{HH:mm:ss.SSS} [%thread] %-5level %logger{36} -%kvp- %msg%n`"; and `BasicConfigurator.configure` constructs `TTLLLayout layout = new TTLLLayout();`.
   <https://github.com/qos-ch/logback/blob/v_1.6.7/logback-classic/src/main/java/ch/qos/logback/classic/layout/TTLLLayout.java> and `.../BasicConfigurator.java`; v_1.6.7, read 2026-12-06.
6. **`%kvp` prints `k1=v1 k2=v2` and is a registered conversion word.** Quote (`KeyValuePairConverter`): "Assuming the list contains the list {k1, v1}, {k2, v2}, the String output will be "k1=v1 k2=v2", without the quotes."; `PatternLayout`: `DEFAULT_CONVERTER_SUPPLIER_MAP.put("kvp", KeyValuePairConverter::new);`.
   <https://github.com/qos-ch/logback/blob/v_1.6.7/logback-classic/src/main/java/ch/qos/logback/classic/pattern/KeyValuePairConverter.java> and `.../PatternLayout.java`; v_1.6.7, read 2026-12-06.
7. **logback's `JsonEncoder` nests key-values under `kvpList`.** Quote: `public static final String KEY_VALUE_PAIRS_ATTR_NAME = "kvpList";` and `appendKeyValuePairs` writes `OPEN_ARRAY` then, per pair, `OPEN_OBJ … CLOSE_OBJ`.
   <https://github.com/qos-ch/logback/blob/v_1.6.7/logback-classic/src/main/java/ch/qos/logback/classic/encoder/JsonEncoder.java>; v_1.6.7, read 2026-12-06.
8. **logstash-logback-encoder writes key-values flat and skips nulls.** Quote (`KeyValuePairsJsonProvider`): "Includes key value pairs added from slf4j's fluent api in the output according to includeKeyNames and excludeKeyNames."; "If the fieldName is set, then the pairs will be written to that field as a subobject. Otherwise, the pairs are written inline."; and the condition `keyValuePair.key != null && keyValuePair.value != null`.
   <https://github.com/logfellow/logstash-logback-encoder/blob/logstash-logback-encoder-8.1/src/main/java/net/logstash/logback/composite/loggingevent/KeyValuePairsJsonProvider.java>; tag `logstash-logback-encoder-8.1`, read 2026-12-06.
9. **A backend without fluent-API support still gets the key-values, in the message.** Quote (slf4j `DefaultLoggingEventBuilder.mergeKeyValuePairs`): `sb.append(kvp.key); sb.append('='); … sb.append(' ');`, called from `mergeMarkersAndKeyValuePairsAndMessage`; manual: "The default implementation currently in the org.slf4j.Logger class prefixes key-value pairs to the message." (the manual line was relayed through a summarising fetch).
   <https://github.com/qos-ch/slf4j/blob/v_2.0.19/slf4j-api/src/main/java/org/slf4j/spi/DefaultLoggingEventBuilder.java> and <https://www.slf4j.org/manual.html>; slf4j 2.0.19 source, manual read 2026-12-06.
10. **`ListAppender` and `AppenderBase` threading.** Quote: `public List<E> list = new ArrayList<E>();` (`ListAppender`); "It is coarsely synchronized in its {@link #doAppend(E)} method." (`AppenderBase`).
    <https://github.com/qos-ch/logback/blob/v_1.6.7/logback-core/src/main/java/ch/qos/logback/core/read/ListAppender.java> and `.../AppenderBase.java`; v_1.6.7, read 2026-12-06.
11. **OpenTelemetry deprecates the `event.name` attribute in favour of the `EventName` field.** Quote: "The value of this attribute MUST now be set as the value of the EventName field on the LogRecord" (relayed through a summarising fetch of the registry entry).
    <https://opentelemetry.io/docs/specs/semconv/registry/attributes/event/>; read 2026-12-06 (the page shows no version).
12. **OpenTelemetry's rules on event names.** Quote: "An event MUST have an event name that uniquely identifies the event structure." and "Event names MUST NOT include dynamic values." (relayed through a summarising fetch; page status "Development").
    <https://opentelemetry.io/docs/specs/semconv/general/events/>; read 2026-12-06.
13. **`otel.event.name` is the key for applications on existing logging libraries.** Quote (`OtelAttributes.OTEL_EVENT_NAME` Javadoc): "This attribute MAY be used by applications using existing logging libraries so that it can be used to set the `EventName` field by Collector or SDK components."; the field is `stringKey("otel.event.name")`, added in semconv-java 1.41.0 per `docs/apidiffs/1.41.0_vs_1.40.0`.
    <https://github.com/open-telemetry/semantic-conventions-java/blob/main/semconv/src/main/java/io/opentelemetry/semconv/OtelAttributes.java>; default branch, read 2026-12-06.
14. **OpenTelemetry's logback appender maps that key-value to the event name.** Quote (`LoggingEventMapper`): `if (OTEL_EVENT_NAME.getKey().equals(keyValuePair.key) && keyValuePair.value != null) { builder.setEventName(keyValuePair.value.toString());` and the comment "otel.event.name is extracted independently of attribute capture."
    <https://github.com/open-telemetry/opentelemetry-java-instrumentation/blob/v2.34.0/instrumentation/logback/logback-appender-1.0/library/src/main/java/io/opentelemetry/instrumentation/logback/appender/v1_0/internal/LoggingEventMapper.java>; v2.34.0 (released 2026-11-18), read 2026-12-06.
15. **ECS `event.action`.** Quote (`schemas/event.yml`): "The action captured by the event. This describes the information in the event. It is more specific than `event.category`. Examples are `group-add`, `process-started`, `file-created`. The value is normally defined by the implementer."
    <https://github.com/elastic/ecs/blob/main/schemas/event.yml>; default branch read 2026-12-06 (latest ECS release then v9.5.0).
16. **Kotlin constant naming.** Quote: "Names of constants (properties marked with `const`, or top-level or object `val` properties with no custom `get` function that hold deeply immutable data) should use all uppercase, underscore-separated names following the screaming snake case convention".
    <https://kotlinlang.org/docs/coding-conventions.html>; page as read 2026-12-06 (no version shown).
17. **WebTools captures logs with a logback `ListAppender`.** Quote (`captureTransportLogs` KDoc): "Runs [block] with a logback `ListAppender` attached to the module's logger at [level], and restores the previous level and detaches the appender in `finally`."
    <https://github.com/SpartanLaboratories/WebTools/blob/3cbbd37a02df530beffb0455ce4c2ee53fc6e2dc/webtools-http/src/jvmTest/kotlin/com/spartanlabs/testing/support/webtools/http/LogCapture.kt>; `master` at `3cbbd37a`, read 2026-12-06.
18. **WebTools' growth and secrecy stance on `BudgetEvent`.** Quote: "The set grows in feature releases: match the leaves you care about and keep an `else`. No leaf prints a header value, a body, a credential or a store exception's message."
    <https://github.com/SpartanLaboratories/WebTools/blob/3cbbd37a02df530beffb0455ce4c2ee53fc6e2dc/webtools-http/src/commonMain/kotlin/com/spartanlabs/webtools/http/BudgetEvent.kt>; `master` at `3cbbd37a`, read 2026-12-06.
19. **The organisation's logging policy.** Quote: "A library publishes no logging backend among its dependencies. logback is the backend for tests." and "It is an internal dependency and never appears in a library's public API."
    <https://github.com/SpartanLaboratories/.github/blob/main/policy/logging/README.md>; `main`, read 2026-12-06 through the organisation's rule fetch script (R-30).
20. **Two slf4j providers on one classpath.** Quote (earlier findings, citing slf4j): "With more than one provider on a classpath, slf4j uses the first found and warns".
    [`logging-backend-check.md`](../../3-phase-1-build-skeleton/research/logging-backend-check.md) section 5, from the slf4j manual; read 2026-11-22 there.

## 8. Gaps

- **No compile or run.** None of this was compiled against Kotlin 2.5.0-RC or run. The top-level logger name (F2) is derived from the resolver source;
  kotlin-logging's tests do not cover a top-level lambda, and I did not check what JDK 21 and Kotlin 2.5's invokedynamic lambdas are named at run time.
  A first component test that captures a record and asserts `loggerName` closes this.
- **Value-class serialisation under logstash** is an inference from `generator.writeObject(value)`, not a test; the recommendation (strings and primitives
  only) holds either way.
- **ECS and `ecs-logging-java`.** A code search for `getKeyValuePairs` in that repository returned nothing, and I did not read its logback encoder in full;
  whether Elastic's encoder maps slf4j key-values is not established. The ECS documentation page timed out, so ECS is cited from its schema file.
  The "bare `event` collides with ECS's `event` object" point is reasoned from the schema, not tested in an index.
- **OpenTelemetry pages** (claims 11 and 12) were read through a summarising fetch; their quotes are the fetch's rendering of the page text, not raw HTML.
  Their stability label is "Development", and `event.name`'s deprecation could move again.
- **Hibernate and Keycloak** precedents are from web search results only, one source each, not read from source; neither carries weight in the recommendation.
- **No organisation precedent for an event catalogue.** WebTools logs prose lines and has an observer type; MyGameTools has not moved to kotlin-logging. No
  published library with a machine-readable catalogue of its log events in this design's shape was found; the table-plus-drift-test approach is
  this design's, drawn from the parent design's treatment of other boundary documents, not from a library.
- **Settings-and-names interaction.** Whether a generic validated-name type exists for the other open names is that design's call; `EventName` is
  written to follow it, and the exact pattern (`[a-z][a-z0-9]*` segments, 2–3 of them, 64 characters) is a proposal.
- **`config.key.unknown`** (the name of the unknown-key warning) and the field keys (`config.keys`, `job.failures`, `error.kind`) are illustrative; the
  parent design lists the other names but not this one.
- **Restart behaviour of the WARN rule** (F7) depends on how the runtime unit persists and reads `consecutiveFailures`; whether the operator wants a
  WARN per process is not established.
- **A `Marker` alongside the key-value** was weighed but not adopted; whether pre-creation filtering by event name is wanted by operators is open.
