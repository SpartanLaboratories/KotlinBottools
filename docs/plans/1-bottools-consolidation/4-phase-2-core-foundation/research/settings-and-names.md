# Typed settings, their codecs and the open names the ports use

Read 2026-12-06. Sources are pinned in each finding.

## 1. Question

How should `bottools-core` model typed guild settings (`Setting<T>` and its codec), and the open string-keyed names that the
storage ports use (subscription kinds, game ids, account kinds, plugin ids, job ids, and the keys of settings themselves)?

An answer must meet these requirements, all facts about the work:

- Storage holds encoded text, so a new setting needs no migration. A setting may have no default (the default role of a
  reaction-role message has none).
- No public read returns `T?`. Expected failures return `kotlin.Result`.
- No public `reified` or `inline` factory reaches a non-public declaration, and no `data class` is API that must evolve.
- A key's and a name's stored form is a contract: stable across releases.
- Values that identify a person are ids, never names. The library is JDA-free.
- Two consumers use a setting's codec: the command model's typed get and set (`property<T>()`, parent design §7.1, rebuilding
  the legacy `PropertyCommand`) and the admin plugin (§7.6), which reads and sets settings as text for a guild administrator.
- Reaction roles' `Setting<RoleId>` and `Setting<String>` have no default, so an unset one reads as a "not configured" failure
  (`architecture.md:1032`).

## 2. Bottom line

- **Codec: a library-owned interface, not `KSerializer`.** `TextCodec<T : Any>` has two abstract members, `encode(T): String`
  (the stored form: canonical, deterministic, a contract) and `decode(String): Result<T>` (reads the stored form, strict). It
  also has two defaulted members for the administrator's side: `parse(String): Result<T>` (lenient; what an administrator
  types; defaults to `decode(input.trim())`) and `format(T): String` (what an administrator sees; defaults to `encode`). The
  stored and displayed forms are therefore separate by construction and coincide only where they should. Failure is a typed,
  stackless `BotToolsException` subclass. `KSerializer` would put kotlinx-serialization on core's API, reports malformed input
  by exceptions, and has no notion of a lenient typed form.
- **Default: one `Setting<T : Any>` with an optional default; the read is always `Result<T>`.** It fails with `NotFound` only
  when nothing is stored and there is no default. Because every read is already a `Result` (storage can fail), a second type
  that "always yields a value" saves only the `NotFound` branch and splits every registry, helper and `property<T>()` overload
  in two. A default given at the read (the DataStore pattern) scatters the default across call sites, is invisible to the admin
  plugin, and in DataStore's own shape returns `T?`. The default is exposed as `hasDefault` and `defaultValue(): Result<T>`,
  never as `T?`.
- **Supplied codecs now:** text (bounded length), `Int`, `Long`, `Boolean`, enums by `Enum.entries` (a plain function taking
  `List<E>`, no `reified`), and the five id types. **Not now:** `Duration` (its type waits on the time-types finding; the stored
  form is ISO-8601 whichever type wins) and lists (no setting in the parent design needs one; the escaping rule is given below
  so the form is fixed once if it ships).
- **Names: one `@JvmInline value class` per kind, over a validated string, sharing one grammar.** Dot-separated segments, each
  `[a-z][a-z0-9]*(_[a-z0-9]+)*`, at most 64 characters in all. A public constructor with `init { require }` is the path for
  literals in code (it throws `IllegalArgumentException`, a programmer error, as the ids, WebTools' `CacheKey` and Ktor's
  `AttributeKey` do). `Name.parse(text): Result<Name>` is the only path for data (storage rows, administrator input, an
  importer). `toString()` is the bare text; equality is the string's. Parsing is strict: it never lower-cases.
- **A constant for a name a later module owns is defined in that module**, as an extension property on the name's companion
  (`val GameId.Companion.Dota2: GameId`). Core defines the types and no one else's constants. A test in the owning module
  touches every constant, because an invalid literal fails at class initialisation.

## 3. Findings

### F1. The two consumers need four operations, and two of them are not the stored form

Evidence tier: **repository facts** plus **established practice** (F6).

- The legacy `PropertyCommand` held `KMutableProperty<String?>` read and written by reflection, took `valueType: String` only as
  a label for help text, replied `value ?: ""` for an unset property (an unset and an empty value look the same), and echoed the
  raw typed string on set (`legacy/src/main/kotlin/bottools/commands/PropertyCommand.kt:6-30`). `TargetablePropertyCommand`
  added an optional target user (`:31`), so the same value type is read per user as well as per guild.
- The typed replacement is `property<T>(setting)` adding a `get<name>`/`set<name>` pair (`architecture.md:659-661`, `:1428`),
  and the admin plugin "writes through `GuildSettingStore` with each `Setting<T>`'s codec" (`architecture.md:1035`).
- Both consumers therefore need: encode for storage, decode from storage, parse what a person typed, format what a person sees.
  The first two are the stored contract. The last two are user-interface behaviour that will be improved over time (accept
  mentions, accept `15m`, print `1h 30m`). If one function served both, an improvement to the typed grammar or the display
  would change the stored form, and any comparison of stored text (an idempotent upsert, a compare-and-set in `update`) would
  see a different value for the same setting.
- Spring makes the same split: `Converter<S, T>` is a one-way conversion that "throws IllegalArgumentException if the source
  cannot be converted", while `Formatter<T>` is "both a Printer and a Parser" taking a `Locale`, used for display and typed
  input (F6, Spring). No comparable bot library stores display text.

### F2. The codec: a library-owned interface

Evidence tier: **common practice** for the contrast cases; **inference** for the quoting behaviour of JSON.

- `KSerializer<T>` lives in `kotlinx-serialization-core` and is the unit of the format-neutral design: it describes a type to
  an `Encoder`/`Decoder`. Its documented error contract is exceptions: implementations "are allowed to throw any subtype of
  IllegalArgumentException" (kotlinx.serialization 1.13.0). A `Result`-returning, typed-failure `decode` cannot be expressed on
  it without wrapping every call in `runCatching`.
- Exposing it makes kotlinx-serialization-core part of core's public API: every consumer needs it on its compile classpath, and
  core's ABI dump names `KSerializer`. The format would also have to be chosen: kotlinx-serialization ships structured formats
  (JSON and others), not a bare-token text format. **Inference, not sourced here:** `Json.encodeToString` of a `String` or an
  enum yields a quoted JSON string (`"RED"`), which is neither what an administrator types nor a pleasant stored form, so a
  custom string format would have to be written anyway, which is a codec by another name.
- Stability of the dependency is also uneven: kotlinx.serialization 1.12.0 changed how `Json` wraps serializer exceptions
  and 1.13.0 (2026-11-11) rolled that back after the impact was "underestimated". The exception contract of the surface a codec
  would sit on has moved in the last two releases.
- Kord Extensions is the nearest bot-library example and it does use `KSerializer`: `StorageUnit<T : Data>` carries
  `val serializer: KSerializer<T>`, its `get()` returns `T?`, and its data types are `@Serializable` classes marked `Data`
  (Kord Extensions API reference, read 2026-12-06). It stores whole structured objects per unit, which is a different problem
  from a typed scalar under a string key, and it returns `T?`.
- MyGameTools (the organisation's own library) uses `KSerializer` for ids on the wire (`EntityIdSerializer`); that is a wire
  format for network snapshots. Settings here are text under a key, with no wire protocol.
- A `KSerializer`-backed codec can be added later without touching core: because `TextCodec` is an open interface, a separate
  artifact can supply `TextCodecs.json(serializer)` for a structured setting. Nothing in this unit needs it.
- Hoplite's `Decoder<T>` is a third shape: `decode(node, type: KType, context): ConfigResult<T>`, chosen by
  `supports(KType)` from a registry with priorities (Hoplite v3.0.7). It returns a typed, accumulating result (the same instinct
  as `Result` with a typed failure), but it finds the decoder by reflecting on the target type. A setting names its codec
  directly, so there is no lookup and no `KType`.

### F3. Defaults: one type, optional default

Evidence tier: **common practice** (three libraries, three different answers) and **inference** from the requirements.

| Library | Where the default lives | Unset read |
|---|---|---|
| Red-DiscordBot `Config` | registered once per scope: `register_guild(**defaults)`; the read "will include registered defaults for values which have not yet been set" | the default; `None` for an unregistered key unless `force_registration` is set, which raises |
| Jetpack DataStore `Preferences.Key<T>` | none: the key is a name and a phantom type | `T?` ("If the key is not set, returns null"); every caller writes `?: default` |
| Kord Extensions `StorageUnit` | none | `get(): T?` |
| Ktor `Attributes` | none | `get` throws `IllegalStateException`, `getOrNull` returns `T?` |

- Red is the only one of the four that keeps the default with the key, and it is the one whose users never write a fallback at
  a call site. It also copies defaults on every access (`return pickle.loads(pickle.dumps(self._defaults, -1))`), because a
  mutable default shared across reads is a bug source. A `Setting<T>` default is therefore documented as an immutable value,
  and the supplied codecs only yield immutable types.
- A default at the read (`store.read(guild, setting, default)`) is DataStore's `?: default` made explicit. It lets two call
  sites of one setting disagree, hides the default from the admin plugin (which must show "default: X" in `admin get`), and the
  `Result` still needs the `NotFound` branch for settings with no default. It is rejected.
- Two types (`Setting<T>` and `DefaultedSetting<T>`) would remove the `NotFound` branch for the second. It does not make the
  read infallible: reading storage still returns `Result<T>` for `Busy`, `Corrupt` and `Unexpected`. The registry, the admin
  plugin and `property<T>()` would handle both types, and a plugin that later gives a defaulted setting no default (or the
  reverse) would change a type, which breaks binary compatibility. One type absorbs that change as a source-compatible one.
- The default is exposed without `T?`: `hasDefault: Boolean` and `defaultValue(): Result<T>` (failure `NotFound`). Inside the
  class the default is held as a nullable field, which is possible because `T : Any`; that field is private.

### F4. Names: value classes over validated text

Evidence tier: **established consensus** on the mechanics (Kotlin documentation, stdlib), **common practice** on the grammar.

- Kotlin documents that a value class may have an `init` block and secondary constructors, with `require` in them, and that
  "inline classes are boxed whenever they are used as another type" (Kotlin 2.x docs, read 2026-12-06). A `Result<SubscriptionKind>`
  or a `List<GameId>` boxes one small object each, which is irrelevant at handler rates (the same argument as for ids,
  `idiomatic-kotlin-api-shape.md` F4).
- The `init` check runs on the generated constructor path only. A caller that reaches the underlying `String` by Java, by
  reflection, by a mock or by a serialization plugin skips it; Spring Framework hit exactly this and filed
  "`constructor-impl` of Kotlin `value class` is not called" (issue #32324, 2024-02-24). A private constructor does not close
  that hole (the boxing entry point is public in the bytecode; **not verified here**, see Gaps). What closes it is that data
  always enters through `parse`, and that no module hands the library unvalidated text.
- The stdlib's own shape for text-to-value is `Duration.parse(value)` throwing `IllegalArgumentException` beside
  `Duration.parseOrNull`, and `Uuid.parse` beside `Uuid.parseOrNull` (Kotlin 2.4.10 stdlib). This repository's rule replaces
  `parseOrNull` with `Result`, so `parse` returns `Result<Name>`. The mismatch with stdlib `parse` is a naming risk: a reader who
  expects `Name.parse` to throw. The KDoc states it at the first line.
- **Grammar (common practice, three independent conventions agree on lowercase, dot-delimited, no spaces):**
  OpenTelemetry's semantic conventions say "Names SHOULD be lowercase", "Delimit the namespaces using a dot character" and
  "separate the words by underscores (i.e. use snake_case)". Minecraft's resource locations allow only digits, lowercase
  letters, underscore, hyphen and dot, and have rejected uppercase since Java Edition 1.11 (the migration cost is why it is
  stricter now). Red-DiscordBot's `Config` rejects a key that is not a Python identifier (`'{}' is an invalid config key.`).
  The existing storage research already uses `dota2.matches`, `news.steam`, `feed.atom` (`sqlite-persistence-stack.md:96`).
- **Case is a stored-form hazard.** SQLite compares text bytewise by default, so `Dota2.Matches` and `dota2.matches` would be two
  subscription kinds. A lowercase-only grammar, with parsing that rejects instead of folding, removes the class. Folding in
  `parse` would silently map two inputs to one value and make a typo write a different row than the one read.
- **Length.** OpenTelemetry sets no maximum. 64 is a judgement: the longest name in the design is `dota2.matches` (13), the
  limit bounds an index key, and a name embedded in a Discord component `custom_id` (a string of 1 to 100 characters) still
  leaves 36 characters. It can be raised later, never lowered, because a stored name that no longer parses is unreadable.
- **A grammar can only ever loosen.** An old reader of a newer database fails to parse a name the newer grammar allowed. That is
  the same forward-compatibility rule as `SchemaTooNew`, and a store that meets an unparsable stored name returns
  `Corrupt`, never skips it silently.
- **Segments counts.** One shared grammar (one segment minimum) is simpler to document and test than a per-type minimum. An
  owner prefix on setting keys, kinds and job ids (`reactionroles.default_role`, `dota2.matches`) is a convention that the
  runtime's registry can verify against the owning `PluginId` at install; the grammar cannot.
- **Setting keys are names too.** `guild_setting(guild_id, key, value)` is keyed by text, and a port that took a raw `String`
  there would reintroduce the open string the other ports avoid. `SettingKey` joins the family. The parent design's illustrative
  `defaultRole` and `welcomeMessage` (`architecture.md:1032`) become `reactionroles.default_role` and
  `reactionroles.welcome_message`. Since the key is the stored contract, the spelling is fixed now.
- **Plugin key-value keys are not in this family.** A plugin's keys inside `PluginKvStore` may embed ids or message numbers
  (a reaction-role welcome record per message), so they are free-form bounded text, owned by the storage-port shapes.

### F5. How a name owned by a later module gets its constant

Evidence tier: **common practice** with **inference** on which form fits.

- Ktor defines `HttpMethod.Get` and friends as members of the class's companion in the owning module; kotlinx-coroutines puts
  `Dispatchers.Default` on an object. Both place the constants in the module that owns the type. Here the type is in core and
  the owner is a later module (`bottools-stats` owns `GameId("dota2")`, `AccountKind("steam")` and the kinds `dota2.matches`),
  so the constants cannot be members.
- Core cannot name the constants, because it would learn every game. The three workable forms are: (a) a public `object` in
  the owning module (`StatsNames.Dota2`); (b) top-level `public val`s in the owning module; (c) extension properties on the
  name's companion, `public val GameId.Companion.Dota2: GameId`. (c) reads at the call site as `GameId.Dota2`, shows beside the
  type's own members in completion (after an import), needs no core change, and adds no ABI to core beyond the companion that
  holds `parse` anyway. (a) and (b) are equally sound; (c) is recommended for discoverability.
- An invalid literal throws in a static initialiser (`ExceptionInInitializerError` on the holder, then `NoClassDefFoundError` on
  later touches). Since constants are literals, one test per owning module that reads every public constant catches this at
  build time.
- A name derived from another (`<game>.matches` from a `GameId`) must use `parse`, because the combined length can exceed 64
  even when both parts are valid. The owning module either registers game ids at most 32 characters, or handles the `Result`.

### F6. Typed-key prior art in brief

Evidence tier: **common practice**. Details are in section 4.

- A typed key carries a name and a phantom type; none of DataStore, Ktor or WebTools' `CacheKey` carries a codec, because their
  values are in memory. DataStore and Ktor equality ignore or half-ignore the type, so two keys with one name and two types
  produce a `ClassCastException`; WebTools states this in `CacheKey`'s KDoc. A `Setting<T>` that carries a codec has the
  extra failure of one key stored by two codecs that both happen to parse the text (an `Int` and a `Long` setting under one
  key). Registry-level duplicate-key rejection is the control; equality on the key alone would hide the mistake.
- Ktor's public `inline fun <reified T : Any> AttributeKey(name)` records a `TypeInfo`; it is the shape the requirements
  prohibit, and it exists there to print and compare types. Nothing in a codec needs the type at run time, so no `reified`
  factory is needed.

### F7. Enum codec without `reified`

Evidence tier: **established consensus** (Kotlin documentation).

- `Enum.entries` is a stable synthetic member of every enum class and is "a specialized `List`" (Kotlin docs, read
  2026-12-06). A factory `fun <E : Enum<E>> enumeration(entries: List<E>): TextCodec<E>` called as
  `TextCodecs.enumeration(Units.entries)` needs no `reified`, no reflection, and no `kotlin-reflect`; the call site names the
  type once, and the compiler infers `E`. The generic `enumEntries<T>()` the same docs mark as recommended is the `reified`
  alternative this avoids.
- The constructor of the codec takes a snapshot of the list and builds two maps. It requires the lower-cased names to be unique
  (a programmer error otherwise, thrown at declaration), so that case-insensitive `parse` is unambiguous.
- Stored form: `Enum.name`. Renaming a constant is then a stored-form break. A second factory takes an explicit wire name
  per constant, for enums whose constants may be renamed. Both are shown in section 6.

## 4. How comparable projects do it

| Project, version | Shape | What it teaches here |
|---|---|---|
| Jetpack DataStore Preferences, `androidx` main at `01267a8` | `Preferences.Key<T> internal constructor(public val name: String)`; `T` limited to "Boolean, Int, Long, Float, String, Set<String>, Double, ByteArray"; equality on `name` only; `operator fun <T> get(key: Key<T>): T?` | A closed set of value types is why it needs no codec. Equality ignores `T`. The read returns `T?` and the default lives at every call site |
| Ktor 3.6.0 `AttributeKey<T : Any>` (`ktor-utils/.../Attributes.kt`) | `data class AttributeKey<T>(name, private val type: TypeInfo)` with `init { require(name.isNotBlank()) }`, plus a public `inline fun <reified T> AttributeKey(name)`; `get` throws, `getOrNull` returns `T?` | A throwing constructor for a literal name is normal; the `reified` public factory is the pattern to avoid; the name is "for diagnostic purposes" |
| Red-DiscordBot 3.5.24 `Config` | `register_guild(**defaults)`; reading returns the registered default; `force_registration` turns an unregistered key into an error; defaults copied on access; key names validated | Defaults belong with the key at registration; typo protection by a registry; defensive copying of defaults |
| Kord Extensions, API reference read 2026-12-06 | `StorageUnit<T : Data>(storageType, namespace, identifier, dataType: KClass<T>)`; `serializer: KSerializer<T>`; `get(): T?`; `namespace` is "Plugin or extension ID" | Open string namespaces per plugin exist in the field, unvalidated; `KSerializer` is used for structured data, and the read is nullable |
| Hoplite v3.0.7 `Decoder<T>` | `supports(KType)`, `priority()`, `decode(Node, KType, DecoderContext): ConfigResult<T>` | A typed, accumulating failure result is the accepted shape; discovery by `KType` is what a `Setting` avoids by holding its codec |
| Spring Framework 7.0.11 `Converter<S,T>`, `Formatter<T>` | `T convert(S)` one way; `Formatter` = `Printer.print(T, Locale)` + `Parser.parse(String, Locale)` | Conversion for the machine and formatting for the person are different interfaces |
| Kotlin 2.4.10 stdlib `Duration`, `Uuid` | `Duration.parse` throws `IllegalArgumentException`, `parseOrNull` returns null; `Duration.parse` accepts ISO-8601 and `10s`, `1h 30m` | The text-to-value convention, and one parser accepting two textual forms |
| WebTools `CacheKey<V : Any>` (the organisation's library, read 2026-12-06) | a final class, not a `data class`; throwing constructor (`require(endpointId.isNotBlank())`); equality excludes the phantom `V`; documents a wrong second type as a programming error | The organisation's precedent for a typed key: final class, KDoc states the tier, equality and throw |

Hoplite and Spring are not dependencies and are not copied; they show the shapes that independent designers reach for the same
two jobs.

## 5. Pitfalls and regrets

- **`T?` reads and call-site defaults** (DataStore, Kord Extensions): the unset case is invisible to the type system, and every
  caller restates the default.
- **Equality by key with a phantom type** (DataStore; WebTools' own `CacheKey` documents it): two types under one key fail at
  use, not at declaration. Here the failure is worse because two codecs may both accept the text. `Setting` keeps default
  identity equality, and the runtime registry rejects a duplicate key. This unit cannot enforce it (the registry is the
  runtime's); the KDoc says so.
- **Stored text that cannot be decoded.** Falling back to the default silently would turn a corrupt or newer-version value into
  a quiet change of behaviour (a setting that disables a feature would re-enable it). The typed read returns
  `StorageException.Corrupt` with the codec's failure as its cause. The admin plugin must be able to read the raw text and to
  clear or overwrite the value, so the store's text operations stay on the port next to the typed helpers.
- **Writing text the codec cannot read.** A caller that builds a value outside its codec's range (a bounded `Int` codec given
  an out-of-range `Int`) would encode it. The typed write checks that `decode(encode(value))` succeeds before it stores, and
  a `Setting`'s constructor does the same for its default.
- **Changing `encode` output.** Prettier output is a stored-form change. The separation of `format` from `encode` exists to keep
  presentation changes away from this.
- **An enum constant renamed or removed.** The stored `name` is the contract. Removal makes stored text undecodable; the
  recovery is the admin plugin's clear. The explicit wire-name factory decouples the two.
- **Mentions of ids.** A typed `<@&123>` is a different string from the stored `123`. `parse` accepts both and the id codecs
  reject `0`, because storage uses `0` for "no owner" and snowflakes are never `0` (`sqlite-persistence-stack.md:95`, `:99`).
  Existence of the role or channel is not syntax; the codec cannot check it, so a stale id read back is the caller's to handle.
- **A public `reified` factory** (Ktor's `AttributeKey`): avoided; nothing here needs the type at run time.
- **`@JvmInline` bypass.** Java, reflection, mocks and serialization plugins can build a name without running `init`
  (Spring #32324). Every storage adapter and the importer must use `parse`.
- **Locale.** Spring's `Formatter` takes a `Locale`; `TextCodec.format` does not. Guild administrators on Discord have a
  locale, but formatting for it is not in this unit. A later `format(value, locale)` overload with a default delegating to
  `format(value)` is source- and binary-compatible, so leaving it out costs nothing.
- **A stored name's grammar can only loosen** (F4); a stricter grammar later makes stored rows unreadable.

## 6. Recommendation for this repository

Place all of this in `bottools-core`, JDA-free, with the tiers below. Signatures are illustrative; the names are not fixed.

**Failure.** One typed failure, open and stackless, a `BotToolsException` subclass:

```kotlin
public open class ValueFormatException(message: String, public val expected: String) : BotToolsException(message)
```

`expected` is a phrase for an administrator ("a role mention or id", "a whole number from 1 to 10"). A typed failure from a
decode of stored text is wrapped as `StorageException.Corrupt` by the typed read; a failure of `parse` stays a
`ValueFormatException` for the caller to show.

**The codec** (Supported Extension: consumers may implement it, new members arrive only with defaults):

```kotlin
public interface TextCodec<T : Any> {
    public fun encode(value: T): String                      // stored form: canonical, deterministic, contract
    public fun decode(text: String): Result<T>               // reads the stored form only, strict
    public fun parse(input: String): Result<T> = decode(input.trim())   // what an administrator types
    public fun format(value: T): String = encode(value)      // what an administrator sees
    public val expects: String get() = "a value"             // phrase for help and errors
}
```

Contract in the KDoc and in a generic round-trip test: implementations are pure and thread-safe; `decode` and `parse` return
failure for every bad input and never throw; `decode(encode(v)) == v` for every `v` the codec can hold; `encode` output never
changes for an existing value.

**Supplied codecs** in a `TextCodecs` object (an object, as the interface-plus-supplied-default rule asks; no `reified`):

- `text(maxLength: Int)`; no unbounded form, because settings reach storage. `parse` trims; `decode` does not.
- `int(range: IntRange)` and `long(range: LongRange)`. Stored: canonical decimal. `parse`: also accepts a leading `+`.
- `boolean`. Stored: `true` or `false`, exactly. `parse`: also `yes/no/on/off/enable(d)/disable(d)`, case-insensitive.
- `enumeration(entries: List<E>)` and `enumeration(entries: List<E>, wireName: (E) -> String)`, called as
  `TextCodecs.enumeration(Units.entries)`. Stored: `name` (or the wire name). `parse`: case-insensitive. `format`: lower case.
  The failure's `expected` lists the allowed values.
- `guildId`, `userId`, `channelId`, `roleId`, `messageId`. Stored: unsigned decimal, as the ids print. `parse`: the same, or the
  matching mention (`<@&…>`, `<#…>`, `<@…>`, `<@!…>`). `0` is rejected.
- **Deferred, add-only later:** `duration` (the stored form is ISO-8601 whichever duration type the time finding settles;
  `parse` accepts `10s` and `1h 30m` as well); `list(element)` (if shipped, stored as the element encodings joined by `,` with
  `\` escaping `,` and `\`, so any element codec including text is safe; `parse` splits on unescaped commas and trims).
  A setting's stored form is independent of every other setting's, so adding a codec later never migrates anything.

**The setting:**

```kotlin
public class Setting<T : Any> {
    public constructor(key: SettingKey, codec: TextCodec<T>)                 // no default
    public constructor(key: SettingKey, codec: TextCodec<T>, default: T)     // requires decode(encode(default)) to succeed
    public val key: SettingKey
    public val codec: TextCodec<T>
    public val hasDefault: Boolean
    public fun defaultValue(): Result<T>                                      // failure NotFound when none
    override fun toString(): String                                           // "Setting(reactionroles.default_role)"
}
```

A final class, not a `data class`; no `equals` override (identity), because key equality with a phantom type hides the two-codecs
mistake. Descriptions and the "who may change it" policy belong to the runtime's registry entry, which pairs a `Setting<*>` with
that text, so `Setting` stays three fields and can gain members. Tier: Stable Core.

**Typed access** (extensions on `GuildSettingStore`; the port stays text-in, text-out, with raw read and clear operations the
storage-port shapes define):

```kotlin
public suspend fun <T : Any> GuildSettingStore.read(guild: GuildId, setting: Setting<T>): Result<T>
public suspend fun <T : Any> GuildSettingStore.write(guild: GuildId, setting: Setting<T>, value: T): Result<Unit>
public suspend fun GuildSettingStore.readFormatted(guild: GuildId, setting: Setting<*>): Result<String>
public suspend fun GuildSettingStore.writeParsed(guild: GuildId, setting: Setting<*>, input: String): Result<String>
```

`read`: stored text decodes, or the default, or `NotFound`; undecodable stored text is `Corrupt`. `write` checks the round trip
first. The last two erase `T` so that the admin plugin handles `Setting<*>` entries and the command model's `property<T>()`
formats and parses through one path each: `get` is `readFormatted`, `set` is `writeParsed`, which returns the text to echo
(`format` of the parsed value). The target-user variant of the legacy `TargetablePropertyCommand` stores per-user values in
plugin key-value rows; the codec is independent of `Setting`, so the same `TextCodec` serves them.

**Names:** `SubscriptionKind`, `GameId`, `AccountKind`, `PluginId`, `JobId`, `SettingKey`, all Stable Core, in one package with
the ids.

```kotlin
@JvmInline
public value class SubscriptionKind(public val value: String) : Comparable<SubscriptionKind> {
    init { require(NameSyntax.isValid(value)) { NameSyntax.describe(value) } }   // throws IllegalArgumentException
    override fun compareTo(other: SubscriptionKind): Int = value.compareTo(other.value)
    override fun toString(): String = value
    public companion object {
        public fun parse(text: String): Result<SubscriptionKind>                // ValueFormatException; never throws
    }
}
```

`NameSyntax` is `internal` and shared by the six types, so there is one grammar, one test and one message. Documented grammar:
one or more segments joined by `.`; each segment `[a-z][a-z0-9]*(_[a-z0-9]+)*`; the whole at most 64 characters. `parse` does not
trim or fold case. Code that takes human text (the admin plugin looking up a setting key) trims and lower-cases first, then calls
`parse`. Round trip: `Name.parse(name.toString())` equals `name`.

- The public constructor is for literals, constants and tests. Data (database rows, administrator input, the importer, a
  derived name) always uses `parse`. A private constructor with a throwing `of` would add no safety, since both throw, and it
  would differ from the ids' `GuildId(123)` shape.
- Constants a later module owns live in that module: `public val GameId.Companion.Dota2: GameId = GameId("dota2")`, and one test
  reads every such constant. Core ships none. The test source set of core defines its own fixtures.
- `AccountRef` (stats) stays open and holds `kind: AccountKind` and `value` text, as the parent design says
  (`architecture.md:980`); nothing here changes it.

**What is rejected and why:** `KSerializer` as the codec (F2); a second `DefaultedSetting` type and a default at the read (F3);
`reified` factories (F6, F7); equality on the key (Pitfalls); case-folding in `parse` (F4); a private constructor with a throwing
`of` (above); and sealed name sets in core, because the set grows with every module and core cannot name another module's games.

## 7. Load-bearing claims

1. **`Preferences.Key` has an internal constructor, a closed list of value types, name-only equality and a nullable read.**
   "Key for values stored in Preferences. Type T is the type of the value associated with the Key. T must be one of the
   following: Boolean, Int, Long, Float, String, Set<String>, Double, ByteArray." and "Get a preference with a key. If the key is
   not set, returns null." Source:
   <https://github.com/androidx/androidx/blob/01267a8da2c36a80e594f8e61732af1571253088/datastore/datastore-preferences-core/src/commonMain/kotlin/androidx/datastore/preferences/core/Preferences.kt>,
   file's last change at commit `01267a8` on `androidx-main`, read 2026-12-06.
2. **Ktor's `AttributeKey` records a type through a public `reified` factory, validates its name in `init`, and its name is only
   diagnostic.** "public inline fun <reified T : Any> AttributeKey(name: String): AttributeKey<T> = AttributeKey(name,
   typeInfo<T>())" and "@param name is a name of the attribute for diagnostic purposes. Can't be blank". Source:
   <https://github.com/ktorio/ktor/blob/3.6.2/ktor-utils/common/src/io/ktor/util/Attributes.kt>, tag 3.6.2 (the page names the
   latest 3.6.x release as read on 2026-12-06).
3. **Red-DiscordBot's `Config` keeps defaults with registered keys, returns them for unset values and can reject unregistered
   keys.** "The return value of this method will include registered defaults for values which have not yet been set." and "When
   this is set to True (as shown in this document), attempting to read from or write to any key that isn't registered will raise
   an AttributeError." Source: <https://docs.discord.red/en/stable/framework_config.html>, read 2026-12-06. In
   `redbot/core/config.py` at tag 3.5.24: `return pickle.loads(pickle.dumps(self._defaults, -1))` and
   `raise RuntimeError("'{}' is an invalid config key.".format(k))`:
   <https://github.com/Cog-Creators/Red-DiscordBot/blob/3.5.24/redbot/core/config.py>.
4. **Kord Extensions' `StorageUnit` uses `KSerializer`, open string namespaces and a nullable `get`.** "Storage units represent
   specific, single units of data, and explain how to store, retrieve and serialize that data." Members `val serializer:
   KSerializer<T>`, `suspend fun get(): T?`, `open val namespace: String` ("Plugin or extension ID"). Source:
   <https://kord-extensions.pages.dev/kord-extensions/dev.kordex.core.storage/-storage-unit/>, read 2026-12-06 (the page does
   not state a release).
5. **Hoplite's `Decoder<T>` selects by `KType` and returns a typed result.** "A typeclass for decoding a [Node] into a specified
   type." and `fun decode(node: Node, type: KType, context: DecoderContext): ConfigResult<T>`. Source:
   <https://github.com/sksamuel/hoplite/blob/v3.0.7/hoplite-core/src/main/kotlin/com/sksamuel/hoplite/decoder/Decoder.kt>, tag v3.0.7.
6. **Spring separates conversion from formatting.** "A Formatter is both a Printer <i>and</i> a Parser for an object type." with
   `String print(T object, Locale locale)` and `T parse(String text, Locale locale) throws ParseException`; for `Converter`:
   "@throws IllegalArgumentException if the source cannot be converted to the desired target type". Sources:
   <https://github.com/spring-projects/spring-framework/blob/v7.0.11/spring-context/src/main/java/org/springframework/format/Formatter.java>,
   `.../format/Printer.java`, `.../format/Parser.java`, and
   <https://github.com/spring-projects/spring-framework/blob/v7.0.11/spring-core/src/main/java/org/springframework/core/convert/converter/Converter.java>,
   tag v7.0.11.
7. **`KSerializer` reports errors by exceptions and sits in `kotlinx-serialization-core`.** "Implementations of serialize and
   deserialize methods are allowed to throw any subtype of IllegalArgumentException in order to indicate serialization and
   deserialization errors." Source:
   <https://kotlinlang.org/api/kotlinx.serialization/kotlinx-serialization-core/kotlinx.serialization/-k-serializer/>, version
   1.13.0, read 2026-12-06.
8. **kotlinx.serialization 1.12.0 changed exception wrapping and 1.13.0 reverted it.** "In 1.12.0, Json format started
   intercepting almost all exceptions thrown by serializers during serialization and deserialization, and wrapping them into a
   JsonException" and "The impact of the change was underestimated" (the release then reverts it). Source:
   <https://github.com/Kotlin/kotlinx.serialization/releases/tag/v1.13.0>, published 2026-11-11 (the release says it is "based on
   Kotlin 2.4.10").
9. **Value classes allow `init` validation, and are boxed when used as another type.** The documentation's example puts
   `init { require(fullName.isNotEmpty()) { "Full name shouldn't be empty" } }` in a `@JvmInline value class Person`, and states
   "As a rule of thumb, inline classes are boxed whenever they are used as another type." Source:
   <https://kotlinlang.org/docs/inline-classes.html>, read 2026-12-06.
10. **Constructing a value class by Java reflection can skip its `init`.** Issue title "`constructor-impl` of Kotlin `value class`
    is not called"; "there is no evidence that constructor-impl is called in the spring-framework, and only box-impl seems to be
    called." Source: <https://github.com/spring-projects/spring-framework/issues/32324>, opened 2024-02-24.
11. **The stdlib's text-to-value pair is a throwing `parse` and a null-returning `parseOrNull`; `Duration.parse` accepts ISO-8601
    and `10s`/`1h 30m`.** "@throws IllegalArgumentException if the string doesn't represent a duration in any of the supported
    formats." and "ISO-8601 Duration format, e.g. `P1DT2H3M4.058S`" and "`10s`, `1h 30m` or `-(1h 30m)`". Source:
    <https://github.com/JetBrains/kotlin/blob/v2.4.10/libraries/stdlib/src/kotlin/time/Duration.kt>, tag v2.4.10.
12. **`Enum.entries` is a `List`.** "Since `entries` is a specialized `List`, you can use standard collection APIs with it." and
    the generic form is `enumEntries<T>()`: "(Recommended) Returns all enum entries of the enum type `T`. Every call returns the
    same list." Source: <https://kotlinlang.org/docs/enum-classes.html>, read 2026-12-06. (The page does not give the release
    that stabilised `entries`; see Gaps.)
13. **OpenTelemetry naming.** "Names SHOULD be lowercase." "Delimit the namespaces using a dot character." "separate the words
    by underscores (i.e. use snake_case)." Source: <https://opentelemetry.io/docs/specs/semconv/general/naming/>, read 2026-12-06.
14. **Minecraft identifiers.** "The namespace and the path of an identifier should only contain the following symbols:" digits,
    lowercase letters, underscore, hyphen and dot (Java Edition); "Disallowed uppercase characters in resource locations."
    (Java Edition 1.11). Source: <https://minecraft.wiki/w/Resource_location>, read 2026-12-06.
15. **Discord mention syntax and the `custom_id` limit.** Role `<@&ROLE_ID>`, channel `<#CHANNEL_ID>`, user `<@USER_ID>`, and
    `<@!USER_ID>` as a deprecated user form; `custom_id` is "a string of 1 to 100 characters". Sources:
    <https://docs.discord.com/developers/reference> (message formatting) and
    <https://docs.discord.com/developers/components/reference>, read 2026-12-06.
16. **WebTools' `CacheKey` is the organisation's typed-key precedent.** "the type parameter [V] is a phantom, so one endpoint id
    serves one value type and a second type under the same id is a programming error (the consumer's use of the value fails with a
    `ClassCastException`)". Source: `SpartanLaboratories/WebTools`, `webtools-http/src/commonMain/kotlin/com/spartanlabs/webtools/http/CacheKey.kt`,
    read from the local checkout on 2026-12-06 (no tag pinned; see Gaps).

Claims about this repository (not outside-world claims): `legacy/src/main/kotlin/bottools/commands/PropertyCommand.kt:6-31`;
`docs/plans/1-bottools-consolidation/architecture.md:659-661, 980, 1032, 1035, 1428`;
`docs/plans/1-bottools-consolidation/research/sqlite-persistence-stack.md:95-99, 153`;
`docs/plans/1-bottools-consolidation/research/idiomatic-kotlin-api-shape.md` F4.

## 8. Gaps

- **JSON quoting of a plain `String` or enum** (F2) is stated from knowledge of kotlinx.serialization and not from a fetched
  source. The recommendation does not depend on it: the exception contract and the dependency exposure are sourced.
- **Private value-class constructors and the JVM.** I did not verify whether a private primary constructor of a `@JvmInline`
  value class leaves a callable `constructor-impl` or `box-impl` in the bytecode. The recommendation uses a public constructor
  with `init`, so it does not depend on this. A Kotlin issue (KT-81995) that the stdlib's `Duration` constructor comments cite
  for a "temporary workaround" is a Kotlin/Native linking regression in 2.3.0-Beta2 (read through the YouTrack REST API); I did
  not establish whether it bears on private constructors of value classes in a JVM-only library, and I do not rely on it.
- **`Enum.entries` stability version.** The Kotlin page read does not name the release; I believe 1.9.0 and did not source it.
  It is stable on any toolchain this build can use (language 2.5).
- **Tier placement.** Stable Core for `Setting`, the name types and the typed helpers matches the parent design's table;
  `TextCodec` as Supported Extension is my reading of R-131 (a likely extension point that consumers implement). If the tier
  is to be an implement-only-with-opt-in interface, it would use `@SubclassOptInRequired`; that is the opt-in finding's call,
  not established here.
- **The registry and its duplicate-key rule belong to the runtime** and are not designed here. This unit's `Setting` relies on
  them to catch two settings that share a key.
- **How the command model maps a `Setting<T>` onto Discord's option types** (a role picker for `Setting<RoleId>` rather than a
  string that the codec parses) is the command model's. `TextCodec.parse` has the shape `(String) -> Result<T>` and can serve as
  the string-option converter; a richer mapping can be added to the interface as a defaulted member later.
- **Duration type and the maximum length of stored setting text** wait on the time-types finding and the storage-port shapes.
- **No Kord Extensions release number**: the API reference pages carry none, and the repository is not mirrored on GitHub under
  the name the tools reached.
- **WebTools is read from a local checkout without a pinned tag** (claim 16); the file is the organisation's own and public, but
  the claim should be re-checked at a tag before the design cites it as a published API.
- **Locale-aware formatting, a per-guild default, and a validation hook (does this role exist?)** are non-goals of this unit.
