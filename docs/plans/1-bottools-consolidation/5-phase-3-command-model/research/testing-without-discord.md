# Testing the context, the dispatcher and the JDA-facing parts without Discord

Evidence as of 2026-12-28. Sources are read at the tags and commits named in each finding. No build was run for this
file: whatever is said about how code would behave is read from sources and is marked as inference where nothing
states it outright.

## 1. Question

How are the command context, the dispatcher and the code that meets JDA proven without a gateway, on JUnit 5,
`kotlin-test`, `kotlinx-coroutines-test` 1.11.0 and MockK 1.14.13 or newer, with Kotlin 2.5.0 and Java 21, so that each
test sits in the package of its set and none reaches Discord; the fake context sits in the unpublished test fixtures;
a `suspend … : Result<T>` port is faked by hand or mocked only in a shape MockK handles; and the comparison of the
registration with JDA's JSON does not fail on a change Discord would not see?

## 2. Bottom line

- **Draw three layers.** Pure functions with no test double; the context and the dispatcher on a thin `internal`
  reply port, faked by hand; two small JDA adapters (interaction and message) tested with strict MockK mocks. Only the
  adapters and the event-to-invocation mapping ever see a mocked JDA type.
- **Build the fake context from the real context over a recording port,** not as a second implementation of
  `CommandContext`. The reply rules then exist once and cannot drift; only Discord's side is faked.
- **Compare the registration after a round trip through JDA.** Parse the expected JSON with `Commands.fromList`, render
  both sides with `toData().toPrettyString()`, and compare them keyed by command type and name. Object key order,
  command order and JDA's defaults stop mattering; option and choice order still do.
- **Prove non-interference by forcing overlap,** not by hoping for it: every invocation of one definition parks in its
  handler until all have arrived, then each must report only its own mark. Keep a deliberately faulty command that the
  same test catches. Lincheck is not needed for this and is not worth adding yet.
- **Declare MockK 1.14.13** (the newest release) as `testImplementation` in `bottools-core`. Never mock values, JDA
  builders and data, or a method whose return is a type parameter; never use a relaxed mock of a JDA event or action.
  MockK issue #1073 is fixed upstream but in no release, so 1.14.13 still has it.

## 3. Findings

### F1. JDA's command JSON has no stable key order, and its pretty form sorts keys

**Established (source, JDA `v6.7.0`; inference for the consequence).** `DataObject.empty()` is backed by a `HashMap`, so
`toData().toString()` writes keys in hash order, not in the order they were put.
[`DataObject.toPrettyString`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/utils/data/DataObject.java)
goes through a writer that enables `ORDER_MAP_ENTRIES_BY_KEYS`
([`SerializationUtil.getObjectWriter`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/utils/SerializationUtil.java)).
`DataObject.equals` compares the maps, so it ignores key order too, but it compares number classes: a value parsed
from text is an `Integer` where the builder holds a `Long`. Arrays keep their order in both forms.

[`CommandDataImpl.toData`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/interactions/CommandDataImpl.java)
always writes `nsfw`, `options`, `contexts`, `integration_types`, `default_member_permissions` (`null` when everyone may
use the command) and both localization maps, empty or not. `contexts`, `integration_types` and `channel_types` are
`EnumSet`s, so their array order is fixed.

### F2. JDA parses its own JSON back, filling its defaults

**Established (source, JDA `v6.7.0`).** [`Commands.fromList`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/interactions/commands/build/Commands.java)
and `CommandData.fromData` are documented as the reverse of `toData()`. An absent `contexts`, `integration_types`,
`nsfw`, `required` or `autocomplete` becomes JDA's default, and the parsed object writes it again
([`SlashCommandData.fromData`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/interactions/commands/build/SlashCommandData.java),
`OptionData.fromData`).

JDA 6.8.0, released 2026-12-15 and now the newest, changes neither `CommandDataImpl` nor the command builders
([compare](https://github.com/discord-jda/JDA/compare/v6.7.0...v6.8.0)).

### F3. How JDA's own suite captures and compares a request

**Common practice (JDA `v6.7.0`).** [`IntegrationTest`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/test/java/net/dv8tion/jda/test/IntegrationTest.java)
mocks `JDAImpl` and `Requester` with Mockito, keeps a real `EntityBuilder`, and captures each `Request` a real
`RestAction` sends. [`RestActionAssertions.hasBodyEqualTo`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/test/java/net/dv8tion/jda/test/assertions/restaction/RestActionAssertions.java)
compares `toPrettyString()` of the two bodies. Snapshot files live under `src/test/resources` and are rewritten only
when the `updateSnapshots` system property is set. No test in that tree builds an interaction.
[`CommandDataTest`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/test/java/net/dv8tion/jda/test/interactions/CommandDataTest.java)
compares `toData()` with a hand-built `DataObject`.

### F4. JDA's interfaces cannot be implemented by hand in a useful way

**Established (source, JDA `v6.7.0`).** The default method
[`IReplyCallback.reply(MessageCreateData)`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/interactions/callbacks/IReplyCallback.java)
casts the result of `deferReply()` to the internal `ReplyCallbackActionImpl`, and `MessageChannel`'s send methods build
`MessageCreateActionImpl` themselves. A hand-written stand-in for these interfaces breaks on such casts or has to
reimplement JDA. A test double at this level is therefore a mocking library's mock, and the hand-written fake belongs
one step inside, at an interface the library owns.

### F5. JDA enforces one acknowledgement locally, and 6.8.0 changes when it counts

**Established (source and release notes).** In 6.7.0 `queue` and `submit` of a callback action mark the interaction
acknowledged before the request is built; a second attempt fails with `IllegalStateException` and sends nothing
([`InteractionCallbackImpl.tryAck`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/requests/restaction/interactions/InteractionCallbackImpl.java)).
6.8.0 marks it only once the request was validated and queued
([release notes](https://github.com/discord-jda/JDA/releases/tag/v6.8.0), PR #3170). A fake that mirrors JDA's rule
mirrors a rule that differs between the two versions.

### F6. jda-ktx's `await` is `submit().await()`

**Established (source, jda-ktx 0.15.0, commit
[`4fc12afb`](https://github.com/MinnDevelopment/jda-ktx/blob/4fc12afb5da25f2229bb10ef631633dd648c1283/src/main/kotlin/dev/minn/jda/ktx/coroutines/coroutines.kt)).**
A mocked action is awaited by stubbing `submit()` with a completed `CompletableFuture`. No static mocking of jda-ktx is
needed.

### F7. MockK: 1.14.13 is the newest release, and several fixes wait unreleased

**Established (Maven Central, tracker).** [Maven metadata](https://repo1.maven.org/maven2/io/mockk/mockk/maven-metadata.xml)
names 1.14.13 (2026-12-01) as the newest release. Fixed on the default branch after it, so present in 1.14.13:

- [#1073](https://github.com/mockk/mockk/issues/1073): a suspend override of a generic function that returns `Result`
  throws `ClassCastException`. Closed on 2026-12-17 by
  [PR #1695](https://github.com/mockk/mockk/pull/1695). The earlier
  [MockK finding](../../4-phase-2-core-foundation/research/implementation-opt-in-and-binary-surface.md) §3 F7 measured
  this failure on 1.14.13 and records the issue as open; the measurement stands, the state has changed.
- [#1696](https://github.com/mockk/mockk/issues/1696): a function returning a **nullable** `Result<T>?` throws
  `ClassCastException`. Closed 2026-12-18.
- [#1698](https://github.com/mockk/mockk/issues/1698): a generic `T` stubbed with a value class that wraps `null`
  (`Result.success(null)` is one) comes back as `null`. Closed 2026-12-19.

MockK's README says not to mock value classes. MockK attaches its agent at run time, which Java 21 warns about and a
later JDK is to disallow by default; its
[own note](https://github.com/mockk/mockk/blob/1.14.13/doc/md/jep451-dynamic-agent-loading.md) offers `-javaagent` or
`-XX:+EnableDynamicAgentLoading`. Its
[POM](https://repo1.maven.org/maven2/io/mockk/mockk-jvm/1.14.13/mockk-jvm-1.14.13.pom) brings `kotlin-reflect` to the
runtime classpath and is built against `kotlin-stdlib` 2.2.21.

### F8. Virtual time and concurrency tools

**Established (source, kotlinx.coroutines `1.11.0`).**
[`advanceTimeBy(Duration)`](https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-test/common/src/TestCoroutineScheduler.kt)
runs the tasks scheduled **before** the target instant, not at it; `runCurrent()` runs those at it. That `delay`
follows the virtual clock only on a coroutine of the test scheduler is in the
[time finding](../../4-phase-2-core-foundation/research/time-types.md) §3 F5.

**Lincheck (one project's own statements).** 4.0 (2026-11-27,
`org.jetbrains.lincheck:lincheck:4.0`) model-checks arbitrary blocks with
[`Lincheck.runConcurrentTest`](https://github.com/JetBrains/lincheck/blob/lincheck-4.0/README.md). It builds with
[Kotlin 2.2.0](https://github.com/JetBrains/lincheck/blob/lincheck-4.0/gradle.properties), its
[POM](https://repo1.maven.org/maven2/org/jetbrains/lincheck/lincheck/4.0/lincheck-4.0.pom) brings `kotlin-reflect`,
ASM and Byte Buddy, and no page read states support for Kotlin 2.5. It works on bytecode and has needed a fix for a new
Kotlin release before: 3.7 lists
["Fix suspend operation detection for Kotlin 2.4 bridge methods"](https://github.com/JetBrains/lincheck/releases/tag/lincheck-3.7).

## 4. How comparable projects do it

| Project | What it tests without Discord | How |
|---|---|---|
| JDA `v6.7.0` | Requests and command JSON | Mockito `JDAImpl` and `Requester`; pretty-string and snapshot comparison (F3). |
| [JDA-Commands `v5.1.1`](https://github.com/Kaktushose/jdac/tree/v5.1.1/testing) | Handlers, replies, registration, components, suggestions | A published `testing` module (below). |
| [BotCommands `v3.5.0`](https://github.com/freya022/BotCommands/blob/v3.5.0/BotCommands-core/src/test/kotlin/io/github/freya022/botcommands/commands/application/diff/JsonDiffTest.kt) | Whether two registrations differ | JSON file pairs; a reordered command list is equal, a reordered option is not. Other tests of it use MockK for single JDA objects. |
| [Sapphire](https://github.com/sapphiredev/framework/tree/2a13850b75b11ef48358ef8d470db87636989db4/src/lib/utils/application-commands/compute-differences) (commit `2a13850`) | Command differences | Field by field: an absent `required` equals `false`, `contexts` and `integration_types` are compared sorted. |
| discord.py, Kord Extensions | See the [prior-art finding](../../research/command-framework-prior-art.md) §3 F11 | A mock interaction subclass; a test bot with a real token. |

**JDA-Commands is the one JVM library found that ships a handler harness.**
[`TestScenario`](https://github.com/Kaktushose/jdac/blob/v5.1.1/testing/src/main/java/io/github/kaktushose/jdac/testing/TestScenario.java)
mocks `JDA` with Mockito, stubs `updateCommands()` to collect the registration, and pushes mocked events through the
real event manager (`scenario.slash("id button").invoke()`).
[`ReplyableInvocation`](https://github.com/Kaktushose/jdac/blob/v5.1.1/testing/src/main/java/io/github/kaktushose/jdac/testing/invocation/internal/ReplyableInvocation.java)
records a reply by stubbing `hook.sendMessage` and `editOriginal`, and then has to stub each fluent call the framework
makes on the returned action (`setSuppressedNotifications`, `setAllowedMentions`, `mention`). It is the shape that
results when the recording point is JDA itself: the harness follows every change in how the framework calls JDA. It was
not among the six frameworks of the earlier survey.

## 5. Pitfalls & regrets

- **A mock of a fluent action chain tests the chain's spelling.** `reply(data).setEphemeral(true)` and
  `deferReply(true).applyData(data)` do the same thing and need different stubs. Keep the chains in two small classes so
  that only their tests depend on the spelling.
- **A relaxed mock of a JDA action or event hides mistakes (inference).** An unstubbed fluent call returns a new child
  mock, so the configured flags are lost silently, and `await` on a child mock's `submit()` future has nothing that
  completes it. Strict mocks fail at the unexpected call.
- **A library scope on `Dispatchers.Default` does not follow virtual time.** The dispatcher has to receive its
  coroutine context and its `TimeSource` from outside.
- **A stress loop alone can pass while the fault is there.** Without a point where all invocations are inside the
  handler at once, they may run one after another.
- **`MessageRequest`'s default mentions are a JVM-wide setting.** A test that changes it affects every other test. The
  reply must set its allowed mentions itself, which a test proves with the global default left alone.
- **Rewriting expected files by a flag turns a regression into an accepted change** (opinion). JDA offers one (F3); a
  handful of hand-reviewed files does not need it.
- **Comparing with `toString()` or with a file's raw text** depends on key order and line endings (F1). Both sides must
  be rendered by the same code in the same run.
- **A mock at the test classpath's `kotlin-reflect` cannot show that the library runs without it.** MockK brings it
  (F7), so it must stay out of the fixtures' `api`, which sibling modules' tests inherit.

## 6. Recommendation for this repository

### Where the line runs

| Under test | Double | Set |
|---|---|---|
| Parser, alias tables, path tables, `custom_id` codec, registration JSON, the access decision, rendering a reply into message data, binding raw option values to typed options | none | deterministic |
| Validator, help, parser behaviour | none | component |
| Dispatcher, checks, context reply sequence, deadline on virtual time, suggestions, component routes, handlers | recording port, `InMemoryStorage` | component |
| Event-to-invocation mapping (slash, message, menu, component, suggestion) and the two reply adapters | strict MockK mocks of JDA | component |
| One interaction and one message driven through real JDA objects | MockK `JDAImpl` and `Requester`, the technique of F3 | integration |
| Overlapping invocations of one definition; the two contenders for the acknowledgement | recording port | nonfunctional |

Keep the mapping thin and the values it yields JDA-free where the model is: the adapter extracts path, raw option
values, invoker, place and permissions, and pure code does the rest.

### A thin internal port

Put one `internal` interface between the context and JDA, one instance per event, with `suspend … : Result<T>`
methods. The operations follow the reply design; the shape is:

```kotlin
internal interface ReplyPort {
    suspend fun defer(visibility: Visibility): Result<Unit>
    suspend fun reply(message: MessageCreateData, visibility: Visibility): Result<Unit>
    // edit, followUp, and what the typed form needs
}
```

- It is `internal`, so it commits to no stability tier.
- It takes finished values, not builders of actions. `MessageCreateData` is a real value that tests build without mocks,
  `MessageCreateBuilder` enforces Discord's content limit on it, and `toData()` shows `allowed_mentions`.
- The adapters do no more than one call chain per method and turn failures into `Result` with `suspendCatching`.
- The messenger for direct messages and late replies is already the runtime's port; the fake records it as well.

Mocking JDA's events everywhere is rejected: every reply test would then depend on JDA's call chains (F4, and the
JDA-Commands harness). JDA's request capture everywhere is rejected too: it needs internal classes and hand-written
gateway payloads.

### The fake context

In `bottools-core/src/testFixtures`, give a builder that makes the **library's own context** over a recording port and
`InMemoryStorage`. The fixtures are compiled as a friend of `main`
([fixtures finding](../../4-phase-2-core-foundation/research/contract-suite-packaging.md) §3 F1), so they can implement
the `internal` port, while the public face of the fake exposes only its own types.

- **It records,** in one ordered list: each acknowledgement with its visibility, each reply, edit and follow-up with its
  message and visibility, each direct message, and each set of suggestions.
- **It can be told to fail** the next operation (closed direct messages, an unknown interaction).
- **It leaves out** Discord's clock, rate limits and permission computation; permissions are inputs.
- **It refuses a second acknowledgement,** as JDA does, and it fails a follow-up sent before any acknowledgement. JDA
  does not refuse that one: its
  [`InteractionHookImpl`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/interactions/InteractionHookImpl.java)
  holds it until an acknowledgement succeeds, so a context that sends one first leaves it waiting.
- **How it stays true:** the reply rules are not copied, and the integration test above pins the port's two rules
  (one acknowledgement; flags and allowed mentions on the wire) to the JDA version on the classpath. That test is what
  notices the 6.8.0 change (F5).

### The registration comparison

```kotlin
private fun rendered(commands: List<CommandData>): Map<String, String> =
    commands.associate { "${it.type} ${it.name}" to it.toData().toPrettyString() }

val expected = Commands.fromList(DataArray.fromJson(expectedText))
assertEquals(actual.size, rendered(actual).size)          // no two commands share a type and name
assertEquals(rendered(expected), rendered(actual))
```

- The expected files are hand-reviewed JSON under `bottools-core/src/test/resources/`, renewed by hand from the
  assertion's output.
- Write `contexts`, `integration_types` and `default_member_permissions` out in them. A field left to JDA's default
  moves on both sides if JDA changes the default, so whatever the library chooses must be stated.
- Option order and choice order stay significant: they are what a person sees.

This needs no JSON-comparison library and no list of defaults to maintain.

### Non-interference

1. **Forced overlap (nonfunctional).** Start a few hundred invocations of one definition on `Dispatchers.Default`, each
   with its own invoker, channel and option value. The handler reads them, counts itself in, awaits a
   `CompletableDeferred`, reads again and replies with what it read. Release the gate when all have arrived. Each
   recording must hold its own mark and exactly one acknowledgement. Run it for a class-defined and a builder-defined
   command.
2. **A negative control.** The same harness run on a command that keeps the value in a field must report the mix-up.
   With the gate, it does so on every run.
3. **The acknowledgement.** Ordered cases on virtual time in the component set (handler before the deadline, at it,
   after it: `advanceTimeBy` then `runCurrent`), and in the nonfunctional set many rounds with the timer and the handler
   released together, each ending in exactly one acknowledgement and no lost reply.

Do not add Lincheck now. The first property is about where data is kept, which the gate proves outright; the second is
two contenders for one state, which a repeated run probes but does not exhaust. If that state becomes more than one
atomic value changed by compare-and-set, model-check that class with `Lincheck.runConcurrentTest`, after confirming it
runs on the build's Kotlin.

### MockK

```toml
mockk = { module = "io.mockk:mockk", version.ref = "mockk" }   # mockk = "1.14.13"
```

- `testImplementation(libs.mockk)` in `bottools-core`; not in the fixtures.
- Add `-XX:+EnableDynamicAgentLoading` to that module's test tasks. It is one line with no second version to keep
  aligned; `-javaagent` is the alternative MockK prefers.
- **Never mock:** the ids, `Result`, settings and other values; `MessageCreateData`, `CommandData`, `OptionData` and
  other JDA builders and data; anything whose return type is a type parameter and would carry `Result` or another value
  class (#1073, #1698); a nullable `Result<T>?` (#1696); the context itself.
- Ports with explicit `Result<T>` methods may be mocked, but the storage ports have `InMemoryStorage` and the reply port
  has its recording fake, so there is little left to mock beyond JDA.
- Use strict mocks and stub the exact overload the adapter calls.
- Move to a newer release when one appears, and drop the rules tied to #1073, #1696 and #1698 after confirming the fix.

## 7. Load-bearing claims

1. `DataObject` is `HashMap`-backed. "return new DataObject(new HashMap<>());"
   [`DataObject.java`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/utils/data/DataObject.java),
   JDA `v6.7.0`.
2. The pretty form sorts keys. ".with(SerializationFeature.ORDER_MAP_ENTRIES_BY_KEYS);"
   [`SerializationUtil.java`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/utils/SerializationUtil.java),
   `v6.7.0`.
3. Parsing is the reverse of `toData`. "Parses the provided serialization back into an CommandData instance." and "This
   is the reverse function for {@link CommandData#toData()}."
   [`Commands.java`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/interactions/commands/build/Commands.java),
   `v6.7.0`.
4. Parsing fills defaults. "command.setIntegrationTypes(Helpers.unmodifiableEnumSet(IntegrationType.GUILD_INSTALL));"
   (the branch for an absent `integration_types`)
   [`SlashCommandData.java`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/interactions/commands/build/SlashCommandData.java),
   `v6.7.0`.
5. A default reply method casts to an internal class. "ReplyCallbackActionImpl action = (ReplyCallbackActionImpl)
   deferReply();"
   [`IReplyCallback.java`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/interactions/callbacks/IReplyCallback.java),
   `v6.7.0`.
6. 6.7.0 refuses a second acknowledgement locally. "return interaction.ack() ? new IllegalStateException( \"This
   interaction has already been acknowledged or replied to. …"
   [`InteractionCallbackImpl.java`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/requests/restaction/interactions/InteractionCallbackImpl.java),
   `v6.7.0`.
7. 6.8.0 moves the moment. "Acknowledge interactions after the message request was validated and queued"
   [release notes](https://github.com/discord-jda/JDA/releases/tag/v6.8.0), 2026-12-15.
8. JDA's suite captures requests with a mocked requester. "when(jda.getRequester()).thenReturn(requester);"
   [`IntegrationTest.java`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/test/java/net/dv8tion/jda/test/IntegrationTest.java),
   `v6.7.0`.
9. `await` on a `RestAction`. "suspend fun <T> RestAction<T>.await(): T = submit().await()"
   [`coroutines.kt`](https://github.com/MinnDevelopment/jda-ktx/blob/4fc12afb5da25f2229bb10ef631633dd648c1283/src/main/kotlin/dev/minn/jda/ktx/coroutines/coroutines.kt),
   jda-ktx 0.15.0.
10. 1.14.13 is MockK's newest. "<release>1.14.13</release>"
    [Maven metadata](https://repo1.maven.org/maven2/io/mockk/mockk/maven-metadata.xml), last updated 2026-12-01.
11. #1073 is fixed only after that release. "Don't unbox a value class returned by a suspend override of a generic
    function" [PR #1695](https://github.com/mockk/mockk/pull/1695), merged 2026-12-17.
12. #1696. "1.14 regression: functions returning nullable Result<T>? throw ClassCastException (spy, stub and relaxed
    mock)" [issue title](https://github.com/mockk/mockk/issues/1696), closed 2026-12-18.
13. Agent loading. "a future JDK release will disallow dynamic agent loading by default, at which point MockK will fail
    to initialize its inline mock maker unless one of the workarounds below is applied."
    [MockK note](https://github.com/mockk/mockk/blob/1.14.13/doc/md/jep451-dynamic-agent-loading.md), 1.14.13.
14. Values are built, not mocked. "Value classes deserve the same treatment: they exist to wrap a single value with
    value-based `equals` and `hashCode` semantics for free"
    ([README](https://github.com/mockk/mockk/blob/1.14.13/README.md), heading "Don't mock value classes"), 1.14.13.
15. Virtual time stops short of the target instant. "running the tasks scheduled for
    `timeSource.markNow()..<timeSource.markNow() + delayTime`"
    [`TestCoroutineScheduler.kt`](https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-test/common/src/TestCoroutineScheduler.kt),
    1.11.0.
16. Lincheck's build Kotlin. "kotlinVersion=2.2.0"
    [`gradle.properties`](https://github.com/JetBrains/lincheck/blob/lincheck-4.0/gradle.properties), 4.0.

## 8. Gaps

- **Nothing here was compiled or run.** Unmeasured: the round-trip comparison, MockK mocks of JDA 6.7.0 event and action
  classes on Java 21, and MockK on Kotlin 2.5.0 final (the earlier measurement used 2.5.0-RC).
- **The integration test through real JDA objects may not be cheap.** It needs an interaction built from a hand-written
  payload over a mocked `JDAImpl`; JDA's own suite does this for other entities, not for interactions. If it does not
  work, the port's rules rest on reading JDA's source at each upgrade, and the adapters' MockK tests only check which
  calls are made.
- **Which `kotlin-reflect` the tests resolve is unchecked.** MockK is built against Kotlin 2.2.21. If the resolved
  version is below the build's 2.5.0, declaring `testImplementation(kotlin("reflect"))` raises it.
- **Lincheck on Kotlin 2.5.0 and coroutines 1.11.0 is unknown.**
- **The port's operations depend on the reply and acknowledgement design** (section 5 of the research plan), including
  what a failed acknowledgement leaves behind under 6.8.0.
- **The typed form's JDA calls were not traced one by one.** The same port-and-adapter shape applies.
- **That option order is what a person sees** rests on how the compared projects treat it, not on a sentence of
  Discord's documentation.
