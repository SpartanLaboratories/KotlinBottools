# Configuration reader for `bottools-core`: declared keys, name mapping, unknown keys, parsers, `Secret`, `BotConfig`

Read 2026-12-06. External sources are pinned to the tag, commit or date given with each finding.

## 1. Question

What shape should the public configuration reader take in `bottools-core`, so that applications and the library read
their settings through one machinery?

The reader gives typed lookups over environment variables and an optional properties file, the `_FILE` form for
secrets wrapped in a masking `Secret`, and every problem collected into one `Result` failure. It uses the JDK and the
Kotlin standard library only (no configuration library, no `kotlin-reflect`, no compiler plugin). The environment and
the file contents are inputs, so tests need neither the process environment nor a file. The environment wins over the
file. The key prefix is a parameter. An application declares its own keys under its own prefix and receives one problem
list covering its keys and the library's. Unknown keys under the prefix are logged as warnings, not returned. No public
read returns `T?`, and nothing that must evolve is a `data class`. `BotConfig` carries every field of the parent design
(§7.2) and is built both in code and by `BotConfig.load`, with one validation. The reader is Experimental behind
`@ExperimentalBotToolsApi`.

The answer has to settle: the design (declared keys or a reading session), the exact name mapping, unknown-key
detection across separately declared keys, the typed parsers and how an application adds one, optional keys without
`T?`, the `Secret` type, the `java.util.Properties` facts, and `BotConfig`'s shape.

The fields, the `_FILE` rules, the start-up validations and the rejection of Hoplite and Lightbend Config for core are
settled in [`../../research/bot-runtime-design.md`](../../research/bot-runtime-design.md) §3 F5 and §6, and are used
here, not researched again.

## 2. Bottom line

- **Declared keys, resolved in one pass.** A `ConfigKey<T>` carries a canonical name, a parser, and whether it is
  required, defaulted or secret. Keys of the library and of an application are gathered into one `ConfigSchema`, and one
  `schema.read(inputs)` returns `Result<ConfigValues>` whose failure lists every problem. A reading session loses on
  this class of problem: it cannot know the full key set before it reads (so unknown-key detection and collision
  detection suffer), and it needs non-local exits to carry on past a failed value, which Arrow solves with a
  `Raise` receiver DSL that is itself still opt-in. Binding onto a constructor needs reflection
  or a compiler plugin and is out.
- **Names map forward only, from the declared key.** A key is dotted lowercase kebab segments (`sharding.total`,
  `shutdown.cancel-timeout`). Its environment form is the prefix, then the key with `.` and `-` replaced by `_`, in upper
  case: `MAGICBOT_SHARDING_TOTAL`. Its properties form carries the prefix in lower case: `magicbot.sharding.total`. The
  secret `token` reads `MAGICBOT_TOKEN_FILE` then `MAGICBOT_TOKEN`, and has no properties form. Nothing is relaxed:
  camelCase is not a key grammar, and no reverse mapping from an environment name to a key is attempted, because the
  mapping is not invertible. Two declared keys with the same environment form are a programming error, thrown when the
  schema is assembled.
- **Unknown keys are the names under the prefix that no declared key accounts for**, computed from the combined schema of
  one `read` call. Environment names are compared by the upper-case prefix, case-insensitively, so a lower-case variant
  is reported; file keys by the lower-case prefix. Each is logged as one warning, never returned, never with a value.
  One `read` per prefix, or the second schema's keys are reported as unknown by the first.
- **Parsers are a `fun interface ConfigParser<T> { fun parse(text: String): Result<T> }`** with factories for text, whole
  numbers with ranges, booleans (`true|false|yes|no|on|off|1|0`, any other spelling is a problem), durations
  (`kotlin.time.Duration.parse` formats, range-checked, never `Infinity`), `first-last` shard ranges, comma lists with
  `\,` and `\\` escapes, and names checked against a known set. An application passes its own lambda or maps a built-in.
  Absence is a domain value reached through a default (`ShardTotal.Recommended` for an absent total), never `T?`.
- **`Secret` is a final class holding a `String`**, `toString()` constant, `equals` by constant-time byte comparison,
  `hashCode` constant, the value read only through `expose()`, no `data class`, no `component1`, no `copy`. A `CharArray`
  gains nothing: JDA takes a `String` token and `System.getenv()` hands out `String`s.
- **`BotConfig` is a final class with a private constructor and a `Builder`**, not a `data class` and not a constructor of
  defaults. Fields are added to both in feature releases. `Builder.build()` and `BotConfig.load` run the same rule
  functions, so construction in code and loading share one validation. The stable members' signatures use no Experimental
  type, which keeps `BotConfig.load` Stable Core while the reader stays Experimental.

## 3. Findings

### F1. Declared names are the unit that mature configuration libraries validate; a name-lookup API alone is what they leave behind

**Tier: common practice.**

- Spring Boot binds a declared prefix onto a typed target: `@ConfigurationProperties` documents "The prefix of the
  properties that are valid to bind to this object" (Spring Boot v4.2.0, `ConfigurationProperties.java`).
- SmallRye Config declares `@ConfigMapping(prefix = …)` interfaces (SmallRye Config 4.3.0, `ConfigMapping.java`).
- Konf declares keys as typed objects: `val tcpPort by required<Int>()` read as `config[ServerSpec.tcpPort]`
  (Konf v1.1.2, README; last release 2021-04-08, last push 2023-05-17).
- Ktor's `ApplicationConfig` is the contrast: it looks up by string path, `property(path)` throws and
  `propertyOrNull(path)` returns `ApplicationConfigValue?`, so nothing declares the key set and nothing can report
  unknown or colliding keys (Ktor 3.6.2, `ApplicationConfig.kt`).
- Hoplite derives the declared set from a data class by reflection (`kotlin-reflect`, per
  [`bot-runtime-design.md`](../../research/bot-runtime-design.md) F5), which this library cannot ship.

Declared keys give the reader, before it reads anything: the full key set (unknown-key detection), each key's secrecy
(never echoed), its environment and file forms (collision detection), and the list for the `config.loaded` event.

### F2. A reading session fits dependent reads, and costs everything the declared set gives

**Tier: one design's trade-offs, read from source.**

Arrow 2.3.0.1 is the session design in its purest form. `RaiseAccumulate<Error>` offers `accumulating { }`, whose result is read through a delegate
(`val x by accumulating { … }`), `ensureOrAccumulate` and `mapOrAccumulate`, entered through
`Raise<NonEmptyList<Error>>.accumulate(block)`. All of it sits behind `@ExperimentalRaiseAccumulateApi`, a
`RequiresOptIn(level = WARNING)` marker that says "This API is work-in-progress and is subject to change."
(`RaiseAccumulate.kt`). `zipOrAccumulate` exists with arities up to 10 value actions (`A` to `J`), while `BotConfig` has
more than ten fields, so a large type needs nesting or the experimental block. The design depends on `Raise` receivers and non-local exits, and a failed
value is carried as a deferred error that raises when read. A session records which keys were touched and calls the
rest unknown at close. That misses keys read only on some paths (jobs keys read only when jobs are enabled would be
reported as unknown).

A session is genuinely better for reads that depend on earlier reads. Declared keys cover that with a `check` that names
the keys it depends on and runs only when they all resolved (see the recommendation), so every determinable problem is
still returned in the one pass.

### F3. Accumulation in comparable libraries is a list of problems, assembled by a first pass that never throws on the first

**Tier: common practice.**

- Hoplite: `typealias ConfigResult<A> = Validated<ConfigFailure, A>` (v3.0.7, `fp.kt`), with `ConfigFailure` a sealed
  interface whose `description()` is human-readable; `ConfigException` wraps it when `loadConfigOrThrow` is used.
- SmallRye: `ConfigValidationException(final Problem[] problems)` whose message is "Configuration validation failed:"
  followed by one tab-indented line per problem (4.3.0).
- Spring Boot lists every *validation* error with property, rejected value, origin and reason
  (`BindValidationFailureAnalyzer`: "Binding to target %s failed:%n", then `Property:`, `Value:`, `Origin:`, `Reason:` for
  each error). A *binding* failure is one `BindException` naming a single `ConfigurationPropertyName`, so type errors stop at
  the first failing property unless `ignoreInvalidFields` is set (v4.2.0). Its report prints `Value:` verbatim. A secret
  key's value must therefore never reach a problem message here.

The library's own shape is already settled: `kotlin.Result` carrying a stackless `BotToolsException` subclass,
`ConfigFailure`, which carries the list of problems (`key`, `message`).

### F4. Name mapping runs from the declared key to the source forms, never the other way

**Tier: established consensus on direction, common practice on the exact rules.**

- MicroProfile Config's environment source looks up three names: "Exact match (i.e. `com.ACME.size`)", then "Replace
  each character that is neither alphanumeric nor `_` with `_`", then the same followed by upper-casing (MicroProfile
  Config spec, `configsources.asciidoc`, main branch read 2026-12-06). SmallRye implements it.
- Spring Boot's environment rule from the canonical name: "Replace dots (`.`) with underscores (`_`)", "Remove any
  dashes (`-`)", "Convert to uppercase", giving `SPRING_MAIN_LOGSTARTUPINFO` for `spring.main.log-startup-info`. Its
  `SystemEnvironmentPropertyMapper.map(ConfigurationPropertyName)` returns up to four candidate environment names per key
  (canonical and legacy, with and without dashes), because the dash-removal rule loses information.
- SmallRye states the limit of the reverse direction: "Because an environment variable name may only be represented by a
  subset of characters, it is not possible to represent exactly a dotted version name from an environment variable
  name" (`EnvConfigSource`, 4.3.0). Its `ConfigUnknownReporter` adds that "A name provided by an {@link EnvConfigSource}
  is never reported, because an environment variable name cannot be matched reliably to a configuration name."
- Hoplite resolves case and separators by normalising both sides: `PathNormalizer` removes `-` and `_` and lower-cases every
  path element, and documents the cost: "parameters with the same name but different case will be considered the same,
  and assigned the same value". It splits environment names on the single delimiter `_` (`EnvironmentVariablesPropertySource.DELIMITER`).

Consequences for a declared-key reader: the forward mapping with `-` and `.` both becoming `_` is the MicroProfile and
SmallRye rule, so an operator who knows either finds nothing new; the mapping is not injective across keys, which the
schema checks at assembly (a declared set can be checked; an arbitrary environment cannot); and relaxed binding is not
needed, because the reader never has to guess a key from an environment name. Spring's dash removal is not adopted: with
it `a.b-c` and `a.bc` collide, and `SHUTDOWN_CANCELTIMEOUT` reads worse to an operator than `SHUTDOWN_CANCEL_TIMEOUT`.

### F5. Unknown-key detection works under a prefix, and the comparable libraries default to different severities

**Tier: common practice.**

- Spring Boot: `ignoreUnknownFields() default true`, documented as "An unknown field could be a sign of a mistake in the
  Properties" (v4.2.0).
- SmallRye: `withValidateUnknown` is enabled by default and a failing validation is the default mode;
  `ConfigUnknownReporter.WARN` "sets the regular validation to log a warning for each unknown name, instead of failing"
  (4.3.0). Environment names are exempt, as quoted in F4.
- Hoplite: `strict()` turns unused values into `ConfigFailure.UnusedPath` failures.

A reader that owns a prefix can do what SmallRye cannot for the environment: every name that starts with `PREFIX_` is
this reader's namespace, so a name outside the declared set is a typo or a stale variable. The cost is the namespace
claim: an application whose second tool uses `MAGICBOT_ADMIN_*` collides with the prefix `MAGICBOT`.

### F6. `java.util.Properties` facts

**Tier: established (specified in the javadoc and the JDK source), with behaviour measured on JDK 23.0.2.**

- `load(InputStream)` "is assumed to use the ISO 8859-1 character encoding", with other characters written as Unicode
  escapes; `load(Reader)` takes characters. Measured: a UTF-8 file containing `café` read through `load(InputStream)`
  gives a five-character value (`cafÃ©`); read through an `InputStreamReader` with UTF-8 it gives `café`.
- A natural line's key runs to the first unescaped `=`, `:` or white space; leading white space is skipped; there is
  no inline comment (`k=abc # x` keeps `abc # x`); `#` and `!` start a comment only as the first non-white-space
  character of a line.
- **Trailing white space of a value is kept** (`t=val  ` gives `val` plus two spaces). The javadoc is silent on it.
- **Duplicate keys: the later line wins**, silently. `load0` calls `put(key, value)` for each logical line
  (OpenJDK `Properties.java` at `jdk-21+35`), and the javadoc says nothing about duplicates.
- **A backslash before an ordinary character is dropped, and `\t`, `\n`, `\r`, `\f` become control characters.** Measured:
  `C:\secrets\tok` loads as `C:secrets` followed by a tab and `ok`; `D:\data\file` loads as `D:data`, a form feed and
  `ile`; `C:\\x` loads as `C:\x`. A Windows path in a properties file needs `/` or doubled backslashes.
- A malformed `\uxxxx` escape throws `IllegalArgumentException("Malformed \\uxxxx encoding.")`, not `IOException`
  (measured and in the source), so a caller catching only `IOException` is defeated by a bad file.
- A leading byte-order mark is not stripped by `load(Reader)`: measured, `"\uFEFFk=v"` yields a key of two characters.
- A key with no value (`noeq`) and `empty=` both load as the empty string.
- `loadFromXML` is UTF-8 by default and irrelevant here.

### F7. Booleans: the comparable sets differ, and one of them silently reads typos as `false`

**Tier: common practice, with the sets read from source.**

- Spring Framework v7.0.0 `StringToBooleanConverter`: true values `true`, `on`, `yes`, `1`; false values `false`, `off`,
  `no`, `0`; matched after `trim()` and lower-casing; anything else throws `IllegalArgumentException("Invalid boolean
  value '…'")`; a blank string is null.
- MicroProfile Config: values for `true` are "true", "1", "YES", "Y", "ON" (case insensitive); everything else is `false`,
  so `MAGICBOT_JOBS_ENABLED=treu` silently disables jobs.

### F8. Durations: Kotlin's own grammar is adequate, and it accepts `Infinity`

**Tier: established (standard library documentation and source), Kotlin v2.4.0.**

`Duration.parse` accepts "ISO-8601 Duration format, e.g. `P1DT2H3M4.058S`" and "the format of string returned by the
default `Duration.toString` … e.g. `10s`, `1h 30m` or `-(1h 30m)`" and throws `IllegalArgumentException` otherwise;
`parseOrNull` returns null. The default format includes `Infinity` and `-Infinity`, and the parser matches them
case-insensitively (`INFINITY_STRING`). A configured timeout therefore needs an explicit finite, positive range check.
`Duration` converts to and from `java.time.Duration` (`toJavaDuration`, `toKotlinDuration`), so the grammar can be offered
whichever duration type the public signatures use.

### F9. Lists: comma, with a backslash escape

**Tier: common practice** (MicroProfile Config converters; Spring splits on commas as well).

MicroProfile Config: "The delimiter for the config value is ','." and "The escape character is '\'.", with the example
`myPets=dog,cat,dog\,cat` giving three elements, the third `dog,cat`. The spec does not say whether `\\` is an escaped
backslash; a reader that supports the escape has to say so. In a properties file a backslash is itself consumed by
`Properties` (F6), so a list item with a literal comma is written `\\,` there and `\,` in the environment.

### F10. `_FILE` convention

**Tier: common practice, documented by the Docker official images** (the convention itself is cited in
[`bot-runtime-design.md`](../../research/bot-runtime-design.md) F5, claim 24).

The docker-library entrypoint helper `file_env` treats the two forms as exclusive:
`error: both %s and %s are set (but are exclusive)`, and reads the file with `$(< file)`, which strips trailing
newlines (docker-library/postgres, `docker-entrypoint.sh`, master at `d01214e`, read 2026-12-06). The earlier finding
settles "if `…_TOKEN_FILE` is set, read it; otherwise `…_TOKEN`". Whether both set is a problem is open (Considerations).

### F11. `Secret` prior art

**Tier: common practice, three independent sources.**

- Hoplite 3.0.7: `typealias Masked = Secret` and `data class Secret(val value: String) { override fun toString(): String =
  "****" }`. The value is a public property, and `data class` generates value `equals`, `hashCode` from the secret,
  `component1()` and `copy`.
- Rust `secrecy` (`SecretBox`): `Debug` prints `SecretBox<…>([REDACTED])`; the value is reachable only through
  `expose_secret(&self) -> &S`, a named call that is easy to search for; no `PartialEq` is implemented.
- .NET `SecureString`, the in-memory-hardened wrapper, carries the guidance "Don't use `SecureString` for new code": it
  "just makes the window getting the plain text shorter; it doesn't fully prevent it as .NET still has to convert the
  string to a plain text representation". The same holds here: JDA's `DefaultShardManagerBuilder.setToken(@Nonnull String
  token)` and `createDefault(@Nullable String token)` (v6.7.0) take a `String`, and `System.getenv()` returns
  immutable `String`s, so a `CharArray` copy would be a second, wipeable copy beside the unwipeable one.
- `MessageDigest.isEqual(byte[], byte[])`: "The calculation time depends only on the length of `digesta`. It does not
  depend on the length of `digestb` or the contents of `digesta` and `digestb`." (OpenJDK `jdk-21+35`.)

### F12. A class that gains fields in feature releases: a builder, or defaults with `@IntroducedAt`

**Tier: established (Kotlin's library guidelines), with one newly stable alternative.**

Kotlin's API guidelines: a data class "would break binary compatibility in two ways. Firstly, the generated constructor
will have a different signature. Additionally, the signature of the generated `copy` method changes."; "even adding
default arguments can break compatibility", and "The `@JvmOverloads` annotation doesn't preserve binary compatibility for
Kotlin callers." The remedy the guide names is `@IntroducedAt("1.1")` on each new optional parameter. The Kotlin 2.5
release notes list `@IntroducedAt` among the features that became Stable in 2.5; the 2.4 documentation page still
describes it as Experimental. A class with a constructor of defaults annotated `@IntroducedAt` is therefore possible on
this build; its interaction with the binary-compatibility validator 0.18.2's dump was not checked.

### F13. Shard selection in JDA

**Tier: established (JDA v6.7.0 source).**

`DefaultShardManagerBuilder` has `setShards(int minShardId, int maxShardId)`, `setShards(int... shardIds)` and
`setShards(Collection<Integer>)`, and every one "does not have any effect if the total shard count is set to -1". The
min/max form covers a contiguous block per process, which is what the earlier findings use (F6 there).

### F14. Environment names on Windows

**Tier: measured on one machine (Windows 11, JDK 23.0.2); not a source.**

`System.getenv()` returns a case-sensitive map there (`env.get("Path")` and `env.get("path")` were absent while
`env.get("PATH")` was present), while `System.getenv("path")` finds it. A reader over a `Map<String, String>` matches
names exactly, so a variable set as `MagicBot_Token` is not found as `MAGICBOT_TOKEN`.

## 4. How comparable projects do it

| Project, version | Declares keys | Source forms | Accumulates | Unknown keys | Secret |
|---|---|---|---|---|---|
| Hoplite 3.0.7 | by data class, via `kotlin-reflect` | `ParameterMapper`s and `PathNormalizer` (collapses case, `-`, `_`) | `ConfigResult<A> = Validated<ConfigFailure, A>` | `strict()` makes unused paths failures | `data class Secret(val value: String)`, `toString` `"****"` |
| Spring Boot 4.2.0 | `@ConfigurationProperties(prefix)` on a class | `SystemEnvironmentPropertyMapper` (up to 4 candidates per key); properties accept camel, kebab, underscore | validation errors all listed; a binding error is one `BindException` | `ignoreUnknownFields` default `true` | none in the binder; values are printed in the report |
| SmallRye Config 4.3.0 | `@ConfigMapping(prefix, namingStrategy = KEBAB_CASE)` interfaces | MicroProfile three-step lookup; reverse mapping documented as inexact | `ConfigValidationException(Problem[])` | `validateUnknown` on; `ConfigUnknownReporter.WARN`; environment names never reported | none |
| Ktor 3.6.2 | none; `property(path)` | HOCON/YAML path | first failure throws | none | none |
| Konf 1.1.2 | `ConfigSpec` objects with `required<T>()`, `optional(default)` | per source | per key on access | `validateRequired` | none |
| Arrow 2.3.0.1 | not a configuration library; session via `Raise` | not applicable | `zipOrAccumulate` (arity 10), `accumulate` (experimental) | not applicable | not applicable |

Real signatures read:

- Hoplite: `typealias ConfigResult<A> = Validated<ConfigFailure, A>`;
  `class EnvironmentVariablesPropertySource(private val environmentVariableMap: () -> Map<String, String> = { System.getenv() },
  private val prefix: String? = null)` (the prefix "is stripped before processing"; the environment is an injected function,
  the same testability seam this reader needs).
- Spring Boot: `boolean ignoreUnknownFields() default true;`
  `public ConfigurationPropertyName getName()` on `BindException` (one name per failure).
- SmallRye: `ConfigUnknownReporter.mode()` defaulting to `Mode.ERROR`; `ConfigMapping.prefix()`.
- Ktor: `public fun property(path: String): ApplicationConfigValue` (throws) and
  `public fun propertyOrNull(path: String): ApplicationConfigValue?`.
- Arrow: `@ExperimentalRaiseAccumulateApi public inline fun <Error, A> Raise<NonEmptyList<Error>>.accumulate(block: RaiseAccumulate<Error>.() -> A): A`.
- Konf: `object ServerSpec : ConfigSpec() { val host by optional("0.0.0.0"); val tcpPort by required<Int>() }`.

The organisation's own precedent for the injected environment is WebTools `RecordingGate.evaluate(env: Map<String, String> =
System.getenv())` in `webtools-http`'s test fixtures: the environment is a defaulted parameter, never read inside.

## 5. Pitfalls & regrets

1. **A reverse mapping from environment names to keys.** SmallRye documents that it cannot be exact and exempts
   environment names from unknown-key reports; Hoplite's normalisation merges names that differ only by case or
   separator. This reader maps forward only and checks the declared set for collisions.
2. **Echoing rejected values.** Spring's failure report prints `Value:` for each error. A reader that echoes the offending
   text must never do so for a secret key, and a parser must never put its input in a failure message; the reader, not
   the parser, adds the offending text, and only for non-secret keys.
3. **`Properties` surprises.** Latin-1 for `load(InputStream)`, a kept trailing space, consumed backslashes, silent duplicate
   keys, a retained byte-order mark, and an `IllegalArgumentException` from a malformed escape (F6). The file helper reads
   UTF-8 through a `Reader`, strips a leading byte-order mark and turns both exception types into a problem.
4. **Booleans that read a typo as `false`** (MicroProfile). A closed spelling set with a problem for the rest.
5. **`Duration.parse("Infinity")` succeeds** (F8). Every duration key needs an explicit finite range.
6. **Prefix overlap.** A prefix is a namespace claim. `MAGICBOT` claims `MAGICBOT_ADMIN_*`, so a second tool with that name
   is reported as unknown unless the schema reserves it.
7. **Two `read` calls under one prefix.** The first reports the second's keys as unknown. The one-pass contract and the
   combined schema are the point of the design.
8. **Named property delegates for key names.** `val port by key(...)` that takes the name from the Kotlin property makes a
   rename of a property a rename of an operator-facing key. Key names are string literals.
9. **A public `inline reified` key factory.** It would force `@PublishedApi` over non-public declarations and gains
   nothing, since the parser already fixes the type.
10. **Windows environment names** (F14): exact matching on a case-sensitive map misses mixed-case names; the
    case-insensitive prefix scan turns that into a warning that names the variable.
11. **The 11th `zipOrAccumulate` argument.** A `BotConfig` with more than ten fields cannot be built by one Arrow call.

## 6. Recommendation for this repo

Build the reader as declared keys over plain maps, in `bottools-core`, Experimental behind `@ExperimentalBotToolsApi`.
Reject the reading session, because the declared set is what makes unknown-key detection, collision detection and the
secrecy rule possible before any value is read, and reject reflection binding because the build has no `kotlin-reflect`.

All signatures below are illustrative, explicit-API style, with no context parameters and no `data class`.

### 6.1 Types and tiers

| Type | Tier | Why |
|---|---|---|
| `ConfigProblem(key, message)`, `ConfigFailure : BotToolsException` carrying `problems: List<ConfigProblem>` | Stable Core | Appear in the signature of `BotConfig.load`. |
| `Secret`, `BotConfig`, `BotConfig.Builder`, `BotConfig.load`, `BotConfig.build` | Stable Core (as the parent design's table lists them) | Their signatures use no Experimental type. |
| `ConfigKey`, `ConfigParser`, `ConfigParsers`, `ConfigSchema`, `ConfigInputs`, `ConfigValues`, `ConfigReport`, `ConfigProperties`, `BotConfig.keys`, `BotConfig.from` | Experimental | The machinery, until an application has built against it. |

`ConfigProblem` and `ConfigFailure` are small value-shaped classes with hand-written `equals`, `hashCode` and `toString`.
`ConfigFailure.message` lists the problems, one per line.

### 6.2 Keys, parsers, schema, inputs

```kotlin
@ExperimentalBotToolsApi
public fun interface ConfigParser<out T> {
    /** [text] is trimmed and not blank. A failure message must not contain [text]. */
    public fun parse(text: String): Result<T>
}
public fun <T, R> ConfigParser<T>.map(transform: (T) -> R): ConfigParser<R>

@ExperimentalBotToolsApi
public class ConfigKey<out T> private constructor(/* name, parser, kind */) {
    public val name: String                       // canonical, "sharding.total"
    public companion object {
        public fun <T> required(name: String, parser: ConfigParser<T>): ConfigKey<T>
        public fun <T> withDefault(name: String, parser: ConfigParser<T>, default: T): ConfigKey<T>
        public fun secret(name: String): ConfigKey<Secret>   // required; environment only: NAME_FILE, then NAME
    }
}

@ExperimentalBotToolsApi
public class ConfigSchema private constructor(/* keys, checks, reserved */) {
    public operator fun plus(other: ConfigSchema): ConfigSchema          // IllegalArgumentException on a collision
    public fun check(vararg keys: ConfigKey<*>, rule: (ConfigValues, ConfigReport) -> Unit): ConfigSchema
    public fun reserving(namespace: String): ConfigSchema                // names another tool owns under the prefix
    public fun read(inputs: ConfigInputs): Result<ConfigValues>          // failure is a ConfigFailure with every problem
    public companion object { public fun of(vararg keys: ConfigKey<*>): ConfigSchema }
}

@ExperimentalBotToolsApi
public class ConfigInputs(
    public val prefix: String,                                   // "MAGICBOT"
    public val environment: Map<String, String> = System.getenv(),
    public val properties: Map<String, String> = emptyMap(),
    public val secretFiles: (path: String) -> Result<String> = ::readSecretFileUtf8,
)

@ExperimentalBotToolsApi public class ConfigValues { public operator fun <T> get(key: ConfigKey<T>): T }
@ExperimentalBotToolsApi public class ConfigReport { public fun problem(key: ConfigKey<*>, message: String) }
@ExperimentalBotToolsApi public object ConfigProperties { public fun parse(reader: java.io.Reader): Result<Map<String, String>> }
```

Behaviour:

- **Keys.** The name grammar is dotted segments, each `[a-z][a-z0-9]*(-[a-z0-9]+)*`, checked with `require` at
  construction. `ConfigValues.get` finds the key by identity and throws `IllegalArgumentException` for a key that is not in
  the schema read (a programming error), so no read is `T?`.
- **Absence.** `required` reports a missing key as a problem. `withDefault` takes a value of the domain type. A key whose
  absence means something is given a default that says so: an absent `sharding.total` is `ShardTotal.Recommended`
  (the text `auto` parses to the same value, so an operator can write it), an absent registration scope is
  `CommandRegistration.Global`, an absent list is `emptyList()`. There is no generic `optional` kind. The types that model
  absence are sealed where the closed set is the contract (`Recommended | Fixed(n)`).
- **Resolution of one key.** The environment form first, then the properties form, then the default or a missing-key
  problem. A blank value (empty after trimming) in either source is treated as not set, so an unset Compose variable
  (`MAGICBOT_X=`) falls through. Values are trimmed before parsing; secrets read from `_FILE` lose trailing line
  terminators only, and a secret read from the environment is used as is.
- **Checks.** `check(keys) { values, report -> … }` runs only when every named key resolved without a problem, so the rule
  body may read them freely and every cross-field problem that can be determined is returned in the same pass. Problems
  come back in schema order, then check order, deterministic for tests.
- **Failure is one `ConfigFailure`.** A parser that throws an `Exception` is turned into a problem for that key; `Error`s
  are not caught. The reader never throws on input, only on a schema that is itself wrong.

### 6.3 Name mapping

For prefix `P` (one or more upper-case words, `[A-Z][A-Z0-9]*`) and key `k`:

| Form | Rule | `P = MAGICBOT`, `k = sharding.total` | `k = shutdown.cancel-timeout` |
|---|---|---|---|
| Environment | `P` + `_` + `k` with `.` and `-` replaced by `_`, upper case | `MAGICBOT_SHARDING_TOTAL` | `MAGICBOT_SHUTDOWN_CANCEL_TIMEOUT` |
| Properties | `P` lower case + `.` + `k` | `magicbot.sharding.total` | `magicbot.shutdown.cancel-timeout` |
| Secret, file | environment form + `_FILE` | `MAGICBOT_TOKEN_FILE` | |
| Secret, value | environment form | `MAGICBOT_TOKEN` | |

- **The properties file carries the prefix.** The file then holds the same names as the environment in another case and
  separator, one mental model; the file may be shared with another tool, whose keys are outside the prefix and are never
  looked at; and the unknown-key rule has a namespace to apply to. A file with unprefixed keys would put every line of the
  file in the reader's namespace.
- **CamelCase is not a key grammar.** `shutdown.cancelTimeout` is rejected at declaration. A camelCase-to-words conversion
  is lossy for acronyms (Hoplite's mapper documents `URLConfig` and `myURL` as special cases), and accepting both
  `a.b-c` and `a.bC` doubles the names to collide and to report. The parent design's camelCase proposals for the shutdown
  timeouts become `shutdown.grace`, `shutdown.cancel-timeout`, `shutdown.jda-timeout`; `sharding.total`, `sharding.range` and
  `jobs.enabled` are unchanged.
- **Collisions.** At schema assembly the reader computes every key's environment form (and the `_FILE` form of secrets)
  and throws `IllegalArgumentException` naming both keys when two are equal: `a.b-c` against `a-b.c`, a key `token.file`
  against the secret `token`, an application key equal to a library key. This is deterministic and independent of
  the operator's input, so it is a programming error caught on the first run, not a problem in the `Result`.
- **Case.** Environment lookup is exact, upper case. File lookup is exact, lower case.

### 6.4 Unknown keys

The reader computes, from the combined schema of the one `read` call:

- environment names that start with `P_` compared case-insensitively and are not in the set of declared environment forms
  (plus `_FILE` forms of secrets);
- file keys that start with `p.` (lower-case prefix) and are not a declared properties form, including a declared secret's
  name, which gets its own message ("secrets are read from the environment only").

Names under a namespace from `reserving` are skipped. Each unknown name is one warning that names the key, with the
nearest declared name when one is within two edits, and, for a name that differs only by case, a hint that names are
matched in upper case. No value is ever logged. The function that computes the list is `internal` and tested directly;
the public `read` logs it with the `config.loaded` event, which lists keys and where each came from (environment, file,
secret file, default), never values. File keys outside the prefix are never reported.

### 6.5 Parsers (`ConfigParsers`)

| Parser | Accepts | Notes |
|---|---|---|
| `text()` | any non-blank text | `text(maxLength)`, and `text { predicate }` through `map`-style helpers. |
| `int(range)`, `long(range)` | `[+-]?[0-9]+`, ASCII digits | The range is part of the parser; the message names it ("a whole number from 1 to 1000000"). |
| `boolean()` | `true`, `on`, `yes`, `1`, `false`, `off`, `no`, `0`, case-insensitive | Anything else is a problem. |
| `duration(range)` | `Duration.parse` formats: `10s`, `1h 30m`, `PT10S` | A bare number is rejected (no unit). `range` is required and finite, so `Infinity` and negatives fail. |
| `shardRange()` | `first-last` inclusive, or a single `n` | `first <= last`, both `>= 0`. The upper bound against the total is a `check` over both keys. A comma list is not accepted; it can be added later. |
| `list(item, separator = ',')` | items separated by the separator, trimmed | `\,` is a literal separator, `\\` a backslash, any other `\x` a problem; an empty item (`a,,b`, a trailing comma) is a problem; the whole value empty is "not set" and the key's default applies. |
| `oneOf(known: Collection<String>)` | one name, matched ignoring ASCII case, returned in its canonical spelling | The message lists the known names. For enums: `oneOf(entries.map { it.name })` with the caller's `Enum.entries`, no `reified`. |
| `guildId()` | what the id type's own parser accepts | Built on the id type of this unit. |

An application adds a parser by writing a lambda, `ConfigParser { text -> parsePort(text) }`, or by mapping a built-in,
`ConfigParsers.int(1..65535).map(::Port)`. A parser never sees a blank string, never returns the value through
`Result.success(null)`, and never repeats `text` in a failure.

### 6.6 `Secret`

```kotlin
public class Secret(private val value: String) {
    public fun expose(): String = value
    override fun toString(): String = "Secret(redacted)"
    override fun equals(other: Any?): Boolean =
        other is Secret && MessageDigest.isEqual(value.toByteArray(UTF_8), other.value.toByteArray(UTF_8))
    override fun hashCode(): Int = Secret::class.hashCode()
}
```

- `toString` is constant: it does not show a length, a prefix or a hash, so string templates, slf4j `{}` placeholders and a
  `BotConfig.toString()` are safe.
- `equals` is by value, so two `BotConfig`s are comparable in tests, using a time-stable byte comparison; `hashCode` is a
  constant (legal beside value `equals`) so no bit of the value reaches a hash table. A `Secret` is not `Serializable`, not
  a `CharSequence`, and has no `component1`, `copy` or public property named `value`.
- The value is read through the named call `expose()`, which is searchable in review. The type holds a `String` because
  every consumer needs one (F11).
- A parser for a secret key is a plain validity check (no whitespace, for the token) whose failure message states what is
  wrong without the value. The message of a missing token names both forms and says that the properties file is not read
  for secrets.

### 6.7 `BotConfig`

```kotlin
public class BotConfig private constructor(builder: Builder) {
    public val token: Secret
    public val shardTotal: ShardTotal                    // Recommended | Fixed(n)
    public val shardRange: ShardSelection                // All | Range(first, last)
    public val allowedPrivilegedIntents: Set<String>     // names, no JDA type
    public val registration: CommandRegistration         // Global | Guild(GuildId)
    public val shutdownGrace: Duration                   // and the other timeouts; the type follows the time-types question
    public val jobsEnabled: Boolean
    public val eraseOnGuildLeave: Boolean
    public fun toBuilder(): Builder
    // hand-written equals, hashCode, toString over every field; toString shows Secret(redacted)

    public class Builder(public var token: Secret) {
        public var shardTotal: ShardTotal = ShardTotal.Recommended
        /* one `var` with a default per field */
        public fun build(): Result<BotConfig>            // runs every rule, returns every problem
    }

    public companion object {
        public fun build(token: Secret, block: Builder.() -> Unit = {}): Result<BotConfig>
        public fun load(
            prefix: String,
            environment: Map<String, String> = System.getenv(),
            properties: Map<String, String> = emptyMap(),
        ): Result<BotConfig>
        @ExperimentalBotToolsApi public val keys: ConfigSchema        // the library's keys and checks
        @ExperimentalBotToolsApi public fun from(values: ConfigValues): BotConfig
    }
}
```

- **Evolution.** A feature release adds a property to `BotConfig` and a `var` with a default to `Builder`, plus one key and
  one line in `from`. No constructor signature, `copy`, `componentN` or `@JvmOverloads` overload changes, so the ABI dump
  only grows. A constructor of defaults marked `@IntroducedAt` is the alternative (F12): it keeps the call-site
  ergonomics but gives `load` and code construction two paths to one validation, and its dump under validator 0.18.2 is
  unverified.
- **One validation.** The rules are `internal` functions over plain values (`shardRange(total, range)`, `positive(timeout)`,
  `intentsKnown(names)`, and the rest of the start-up validations in
  [`bot-runtime-design.md`](../../research/bot-runtime-design.md) F5). `Builder.build()` calls them over its fields and
  collects every problem. `BotConfig.keys` wires the same functions as `check(…)`s over the keys they need, so `load`
  gets them inside the one pass. `from(values)` then builds without running them a second time.
- **The application's route.** One read for everything:

  ```kotlin
  val schema = BotConfig.keys + ConfigSchema.of(portKey, databaseUrlKey)
  val values = schema.read(ConfigInputs("MAGICBOT")).getOrElse { return Result.failure(it) }
  val config = BotConfig.from(values)
  val port = values[portKey]
  ```

  `BotConfig.load(prefix)` is that sequence with the library's keys only. Both log one `config.loaded` and the unknown-key
  warnings once.
- **Files.** `ConfigProperties.parse(Reader)` returns the map for `properties`; a path overload opens the file as UTF-8.
  An explicit path that does not exist is a problem; no path means no file.

### 6.8 Considerations (trade-offs between options)

1. **Both `X` and `X_FILE` set.** The earlier finding reads `_FILE` first. The docker-library helper treats the two as
   exclusive and exits. Options: `_FILE` wins silently; both set is a problem. Recommendation: a problem naming both
   variables (no values), because a stale plain value beside a mounted secret is exactly the case the operator
   needs to hear about, and the check costs one line.
2. **Blank means not set.** Options: an empty value is a value; an empty value is not set. Recommendation: not set, for
   both sources, matching the docker-library `${!var:-}` test and Compose substitution. A text key that must be clearable
   needs a parser that accepts a sentinel; none exists today.
3. **The reader as a final class or an interface plus default.** `ConfigSchema` and `ConfigInputs` are final. The seams that
   differ between consumers are the parser, the inputs (maps and a file function) and the checks, all of which are
   parameters. There is no policy left to substitute. Recommendation: final classes; open them by interface when a second
   reader (a different source such as a mounted config tree) appears.
4. **Camel-case names for the parent design's illustrative keys.** The recommendation renames them to kebab case (6.3).

### 6.9 Assumptions

- The time-types question settles the public duration type. `ConfigParsers.duration` parses the Kotlin grammar and
  converts either way, so the key's type is the only thing that changes.
- The names of the typed-mode switches and the privileged-intent names are not fixed in the material read; the key names
  here other than `sharding.total`, `sharding.range` and `jobs.enabled` are illustrative. If the three privileged
  intents are the closed set, `oneOf` over their JDA constant names (`GUILD_MEMBERS`, `GUILD_PRESENCES`, `MESSAGE_CONTENT`)
  maps to JDA without a type in the signature.
- A `Secret` sits behind the same JVM that holds the token as a `String` elsewhere (JDA's builder keeps it). The type
  guards `toString`, logs and equality, not memory forensics.

### 6.10 Non-goals

- No reverse mapping from environment names to keys, no relaxed binding, no profile or placeholder substitution, no `.env`
  file reading (an application may build the `environment` map from one), no hot reload, no nested lists of objects.
- No `data class`, reflection binding or generated configuration classes.

## 7. Load-bearing claims

Quotes are verbatim from the source at the version stated. Pages marked (summariser) were read through a page summariser,
so their wording is as returned.

1. **Hoplite 3.0.7 accumulates into a validated result and masks with a data class.**
   `typealias ConfigResult<A> = Validated<ConfigFailure, A>` (`hoplite-core/src/main/kotlin/com/sksamuel/hoplite/fp.kt`);
   `typealias Masked = Secret` and `data class Secret(val value: String) { override fun toString(): String = "****" }`
   (`…/types.kt`). Tag `v3.0.7`: https://github.com/sksamuel/hoplite/tree/v3.0.7/hoplite-core/src/main/kotlin/com/sksamuel/hoplite
2. **Hoplite's normaliser merges differently-cased names.** "Note that with path normalization, parameters with the same
   name but different case will be considered the same, and assigned the same value." and "Removes dashes", "Removes
   underscores", "Converts to lower-case" (`transformer/PathNormalizer.kt`, `v3.0.7`, same tree). Hoplite's environment source
   takes an injected environment: `private val environmentVariableMap: () -> Map<String, String> = { System.getenv() }` and
   `const val DELIMITER = "_"` (`sources/EnvironmentVariablesPropertySource.kt`).
3. **Spring Boot 4.2.0 ignores unknown fields by default.** "Flag to indicate that when binding to this object unknown
   fields should be ignored. An unknown field could be a sign of a mistake in the Properties." and
   `boolean ignoreUnknownFields() default true;`
   (`core/spring-boot/src/main/java/org/springframework/boot/context/properties/ConfigurationProperties.java`, tag `v4.2.0`:
   https://github.com/spring-projects/spring-boot/blob/v4.2.0/core/spring-boot/src/main/java/org/springframework/boot/context/properties/ConfigurationProperties.java).
4. **Spring Boot's report lists validation errors with their values, and a bind failure names one property.**
   `String.format("Binding to target %s failed:%n", details.getTarget())`, `"%n    Property: %s"`, `"%n    Value: \"%s\""`,
   `"%n    Reason: %s%n"` (`diagnostics/analyzer/BindValidationFailureAnalyzer.java`); `message.append("Failed to bind properties");`
   with a single `private final ConfigurationPropertyName name;` (`context/properties/bind/BindException.java`). Tag `v4.2.0`,
   base https://github.com/spring-projects/spring-boot/blob/v4.2.0/core/spring-boot/src/main/java/org/springframework/boot/.
5. **Spring Boot's environment rule.** "Replace dots (`.`) with underscores (`_`)." "Remove any dashes (`-`)." "Convert to
   uppercase." and "the configuration property `spring.main.log-startup-info` would be an environment variable named
   `SPRING_MAIN_LOGSTARTUPINFO`" (summariser). https://docs.spring.io/spring-boot/reference/features/external-config.html, read 2026-12-06.
   `SystemEnvironmentPropertyMapper.map(ConfigurationPropertyName)` adds four candidates (`ToStringFormat.SYSTEM_ENVIRONMENT`
   and `LEGACY_SYSTEM_ENVIRONMENT`, each with and without the flag `true`), `v4.2.0`, same base as claim 4 under `context/properties/source/`.
6. **SmallRye Config 4.3.0.** "Because an environment variable name may only be represented by a subset of characters, it
   is not possible to represent exactly a dotted version name from an environment variable name, so consumers must be aware
   of such limitations." (`implementation/src/main/java/io/smallrye/config/EnvConfigSource.java`); "A name provided by an
   {@link EnvConfigSource} is never reported, because an environment variable name cannot be matched reliably to a
   configuration name." and "A reporter that does not handle any configuration name, and sets the regular validation to log
   a warning for each unknown name, instead of failing the {@link SmallRyeConfig} creation." (`ConfigUnknownReporter.java`); `public ConfigValidationException(final Problem[] problems)` (`ConfigValidationException.java`).
   Tag `4.3.0`, commit `3a250fb732bc12e7708bd42b819878cf997aa46c`: https://github.com/smallrye/smallrye-config/tree/4.3.0/implementation/src/main/java/io/smallrye/config
7. **MicroProfile Config's environment lookup, lists and booleans.** "Exact match (i.e. `com.ACME.size`)", "Replace each
   character that is neither alphanumeric nor `_` with `_` (i.e. `com_ACME_size`)", "Replace each character that is neither
   alphanumeric nor `_` with `_`; then convert the name to upper case" (summariser; https://raw.githubusercontent.com/eclipse/microprofile-config/main/spec/src/main/asciidoc/configsources.asciidoc).
   "The delimiter for the config value is ","." and "The escape character is "\"." (summariser;
   https://raw.githubusercontent.com/eclipse/microprofile-config/main/spec/src/main/asciidoc/converters.asciidoc). `boolean` values for `true` (case insensitive) "true", "1", "YES", "Y" "ON". Main branch, read 2026-12-06.
8. **Spring Framework 7.0.0 boolean sets.** `private static final Set<String> trueValues = Set.of("true", "on", "yes", "1");`
   and `private static final Set<String> falseValues = Set.of("false", "off", "no", "0");` and
   `throw new IllegalArgumentException("Invalid boolean value '" + source + "'");`
   (`spring-core/src/main/java/org/springframework/core/convert/support/StringToBooleanConverter.java`, tag `v7.0.0`:
   https://github.com/spring-projects/spring-framework/blob/v7.0.0/spring-core/src/main/java/org/springframework/core/convert/support/StringToBooleanConverter.java).
9. **Ktor 3.6.2 `ApplicationConfig`.** `public fun property(path: String): ApplicationConfigValue` with "@throws
   ApplicationConfigurationException", and `public fun propertyOrNull(path: String): ApplicationConfigValue?`
   (`ktor-server/ktor-server-core/common/src/io/ktor/server/config/ApplicationConfig.kt`, tag `3.6.2`:
   https://github.com/ktorio/ktor/blob/3.6.2/ktor-server/ktor-server-core/common/src/io/ktor/server/config/ApplicationConfig.kt).
10. **Arrow 2.3.0.1.** `@RequiresOptIn(level = RequiresOptIn.Level.WARNING, message = "This API is work-in-progress and is
    subject to change.")` on `ExperimentalRaiseAccumulateApi`; `@ExperimentalRaiseAccumulateApi public inline fun <Error, A>
    Raise<NonEmptyList<Error>>.accumulate(block: RaiseAccumulate<Error>.() -> A): A`; `public inline fun <A> accumulating(block: RaiseAccumulate<Error>.() -> A): Value<A>`;
    `public inline fun <Error, A, B, C, D, E, F, G, H, I, J> Raise<NonEmptyList<Error>>.zipOrAccumulate(` is the highest arity
    (`arrow-libs/core/arrow-core/src/commonMain/kotlin/arrow/core/raise/RaiseAccumulate.kt`, tag `2.3.0.1`:
    https://github.com/arrow-kt/arrow/blob/2.3.0.1/arrow-libs/core/arrow-core/src/commonMain/kotlin/arrow/core/raise/RaiseAccumulate.kt).
11. **Konf declares typed keys.** `val tcpPort by required<Int>()` (README, https://github.com/uchuhimo/konf/blob/8aa88358b89f7ef2b124ee608b852a18a43aac7f/README.md; latest release `v1.1.2`, 2021-04-08).
12. **`java.util.Properties`.** "The input stream is in a simple line-oriented format as specified in load(Reader) and is assumed
    to use the ISO 8859-1 character encoding; that is each byte is one Latin1 character." (summariser,
    https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Properties.html); "A comment line has an ASCII '#' or '!'
    as its first non-whitespace character"; `put(key, value);` in `load0` and `"Malformed \\uxxxx encoding."`
    (OpenJDK `src/java.base/share/classes/java/util/Properties.java` at `jdk-21+35`:
    https://github.com/openjdk/jdk/blob/jdk-21+35/src/java.base/share/classes/java/util/Properties.java). The measured
    behaviours in F6 were run on JDK 23.0.2 and the `loadConvert` method is identical at `jdk-23+37`.
13. **Kotlin `Duration.parse`.** "The following formats are accepted: ISO-8601 Duration format, e.g. `P1DT2H3M4.058S`" and
    "The format of string returned by the default [Duration.toString] and `toString` in a specific unit, e.g. `10s`, `1h 30m` or
    `-(1h 30m)`." and `private const val INFINITY_STRING = "Infinity"`
    (`libraries/stdlib/src/kotlin/time/Duration.kt`, tag `v2.4.0`:
    https://github.com/JetBrains/kotlin/blob/v2.4.0/libraries/stdlib/src/kotlin/time/Duration.kt).
14. **The `_FILE` helper treats the two forms as exclusive.** `printf >&2 'error: both %s and %s are set (but are exclusive)\n'
    "$var" "$fileVar"` and `val="$(< "${!fileVar}")"` (docker-library/postgres `docker-entrypoint.sh`, `master` at
    `d01214e73b32f5c9795c54fc70ee169fbb9ea03d`, read 2026-12-06:
    https://github.com/docker-library/postgres/blob/d01214e73b32f5c9795c54fc70ee169fbb9ea03d/18/trixie/docker-entrypoint.sh).
15. **Secret prior art.** Rust `secrecy`: `write!(f, "SecretBox<{}>([REDACTED])", any::type_name::<S>())` and
    `fn expose_secret(&self) -> &S` (https://github.com/iqlusioninc/crates/blob/d4994d154abc40b90df5d1bde29ad58280e886f3/secrecy/src/lib.rs).
    .NET: "Don't use [`SecureString`][SecureString] for new code." and "It just makes the window getting the plain text shorter;
    it doesn't fully prevent it as .NET still has to convert the string to a plain text representation."
    (https://github.com/dotnet/platform-compat/blob/master/docs/DE0001.md, read 2026-12-06).
16. **`MessageDigest.isEqual` is time-stable.** "All bytes in {@code digesta} are examined to determine equality. The calculation
    time depends only on the length of {@code digesta}. It does not depend on the length of {@code digestb} or the contents of
    {@code digesta} and {@code digestb}." (OpenJDK `jdk-21+35`, `java/security/MessageDigest.java`:
    https://github.com/openjdk/jdk/blob/jdk-21+35/src/java.base/share/classes/java/security/MessageDigest.java).
17. **JDA takes a `String` token and a shard set.** `public DefaultShardManagerBuilder setToken(@Nonnull String token)`,
    `public static DefaultShardManagerBuilder createDefault(@Nullable String token)`,
    `public DefaultShardManagerBuilder setShards(int minShardId, int maxShardId)`, and "This does not have any effect if the
    total shard count is set to {@code -1} (get recommended shards from discord)."
    (`src/main/java/net/dv8tion/jda/api/sharding/DefaultShardManagerBuilder.java`, tag `v6.7.0`:
    https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/sharding/DefaultShardManagerBuilder.java).
18. **Kotlin's library guidelines on data classes and defaults, and `@IntroducedAt`.** "This would break binary
    compatibility in two ways. Firstly, the generated constructor will have a different signature. Additionally, the signature
    of the generated `copy` method changes." and "The `@JvmOverloads` annotation doesn't preserve binary compatibility for
    Kotlin callers." (summariser, https://kotlinlang.org/docs/api-guidelines-backward-compatibility.html, read 2026-12-06).
    Kotlin 2.5: "Kotlin 2.3.0–2.4.0 introduced several language features as Experimental. We're happy to announce that the
    following features are now Stable in this release:" with "The `@IntroducedAt` annotation, which generates version-based
    overloads for optional parameters." (summariser, https://kotlinlang.org/docs/whatsnew25.html, read 2026-12-06).

## 8. Gaps

- **Blocks nothing, but not established:** whether `@IntroducedAt` works with binary-compatibility-validator 0.18.2 (the
  hidden overloads' presence in the dump) and whether it is Stable at the 2.5.0-RC compiler this build uses (the release notes
  page read says Stable in 2.5; the 2.4 page says Experimental). The recommendation does not depend on it.
- **Summariser-read pages** (Spring reference, MicroProfile spec, Kotlin guidelines, Kotlin 2.5 release notes, Oracle javadoc): quotes are as returned by
  the summariser, not copied from the raw page. Where a raw source existed (JDK, Spring, Hoplite, SmallRye, Arrow, Ktor, Kotlin
  stdlib) the quote is from source.
- **Spring Boot's binder stops at the first conversion failure** is inferred from `BindException` carrying one name and from
  the analyzer being written for validation errors; the `Binder` and `JavaBeanBinder` control flow was not read.
- **Not read:** Kord Extensions' `env()` beyond the earlier finding; kotlin-logging's event API (the logging-events question);
  whether the binary-compatibility validator drops an Experimental-marked member of a Stable class from the dump (the
  recommendation relies on the marker being in `nonPublicMarkers`, as the build states, and the opt-in question has its own
  findings).
- **Duplicate keys in a properties file are not detected** by the recommended design. A `Properties` subclass overriding `put`
  would see them because `load0` calls `put`, but that is an implementation detail of the JDK, not specified, and is not
  relied on.
- **Windows environment behaviour (F14) was measured on one machine** (Windows 11, JDK 23.0.2), not sourced. It is stated
  only as a reason for the case-insensitive prefix scan.
- **The `BotConfig` fields beyond the token, sharding, jobs and the timeouts** (the typed-mode switches, and the exact
  intent names) are not specified in the material read, so their key names are placeholders.
- **Digit handling:** the `[+-]?[0-9]+` grammar for whole numbers is a design rule; whether Kotlin's `toIntOrNull` accepts
  non-ASCII digits was not checked, which is why the grammar is applied explicitly.
- **Not verified by running Kotlin:** the signatures in 6.2, 6.6 and 6.7 were not compiled; they are illustrative of the
  shape, and the interplay of `@SubclassOptInRequired`, explicit API mode and Dokka's `reportUndocumented` on them is for the
  build.
