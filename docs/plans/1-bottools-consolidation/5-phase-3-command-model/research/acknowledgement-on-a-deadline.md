# Acknowledging on a deadline, and what each reply becomes

## 1. Question

How does the command dispatcher acknowledge an interaction on a deadline without a race, and what do `reply`,
`defer`, `edit` and `followUp` each do in every state, for the slash and the typed form?

An answer must meet these requirements:

- A leaf is `Automatic` (the default: defer with the declared visibility when the handler has not answered by a
  deadline of about 2 seconds), `Manual` or `Immediate`. The deadline counts from the moment the command arrives.
- In `Automatic` and `Immediate` the interaction is acknowledged within Discord's 3 seconds whatever the handler does.
  The handler and the timer never both acknowledge, and no reply is lost.
- The deadline is a parameter, with a bot default and a value per leaf.
- The timer is proven on virtual time with `kotlinx-coroutines-test` 1.11.0.
- The context is free of JDA except for its accessor of the native event, no blocking call runs on a gateway or
  handler thread, and a private reply never reaches a channel.
- JDA 6.7.0, moving to 6.8.0 or later with the bot runtime.

## 2. Bottom line

- **Timer-driven deferral has working precedent.** Five frameworks defer after a delay: Tanjun 2.0 s and hikari-arc
  2 s (both on by default), slash-create 2,000 ms (on by default), interactions.py 1.5 s (opt-in) and MeoCord 1,500 ms
  (opt-in, never later than 2.5 s after creation). None of them is on the JVM.
- **Shape:** a coroutine that `delay`s for what is left of the deadline since a monotonic arrival mark, on a
  dispatcher the handlers cannot fill. It and every reply operation go through one `kotlinx.coroutines.sync.Mutex`
  around a sealed state. The Discord call runs inside `withContext(NonCancellable)`. No `select`, no `withTimeout`,
  no JDK scheduled task.
- **One rule keeps the race invisible:** what a person ends up seeing, and who can see it, is the same whether the
  timer or the handler won. So the first answer after a deferral edits the loading message, and a first answer whose
  visibility differs from the deferred one completes the loading message with a short note and goes out as a
  follow-up. It is never written into the deferred message when that would show private content.
- **JDA's own acknowledgement flag is not a state to build on.** In 6.7.0 it is set before the request is built and
  stays set when the request fails or is cancelled, and `jda-ktx`'s `await` cancels the request when the coroutine is
  cancelled. A failed acknowledgement kills the hook with `InteractionFailureException`, which is a
  `CancellationException`.
- **The 3 seconds cannot be guaranteed against late delivery.** Discord's documentation says "3 seconds of receiving
  the event" and no source found says which instant its servers count from. A 2 s deadline counted from arrival
  leaves 1 s for delivery, queueing and the deferral's round trip.

## 3. Findings

Tiers: **Established** = a specification, official documentation or the library's own source; **Practice** = what
mature libraries visibly do; **Opinion** = one source; **Unestablished** = no source settles it.

### F1. Discord's rules

- **Established.** The first response must be sent "within 3 seconds of receiving the event", or the token is
  invalidated; the token then lasts 15 minutes
  ([receiving and responding](https://github.com/discord/discord-api-docs/blob/fd75e22e8c327f60c3ceaa366878c8b223043142/developers/interactions/receiving-and-responding.mdx),
  commit `fd75e22`; the same wording on the live page on 2026-12-28).
- **Established.** A follow-up sent directly after a deferral edits the loading message, ignores the ephemeral flag
  and keeps the deferral's visibility. Discord calls that behaviour deprecated and says to edit the original response
  instead (same page). A follow-up sent after the loading message is completed is a message of its own.
- **Established.** Error codes: 10062 unknown interaction, 40060 already acknowledged, 10015 unknown webhook, 50027
  invalid webhook token, 50007 cannot send to this person
  ([opcodes and status codes](https://github.com/discord/discord-api-docs/blob/fd75e22e8c327f60c3ceaa366878c8b223043142/developers/topics/opcodes-and-status-codes.mdx)).
- **Established.** A typing indicator expires after 10 seconds; Discord names a slow command as the one case where a
  bot may send it
  ([Trigger Typing Indicator](https://docs.discord.com/developers/resources/channel.md), read 2026-12-28).
- **Unestablished.** Whether the 3 seconds start when Discord creates, sends or delivers the interaction. The
  documentation's "receiving" is the only official wording, and Discord gets no receipt for a gateway event.
  Third-party guides say "from creation" without a source. interactions.py computes an unanswered interaction's
  expiry as creation plus 3 s
  ([`BaseInteractionContext.expires_at`](https://github.com/interactions-py/interactions.py/blob/6.0.0/interactions/models/internal/context.py)).
  Treating creation as the start is the safe reading.

### F2. Creation time and the two clocks

- **Established.** `Interaction` is an `ISnowflake`, so `event.timeCreated` gives the creation instant on Discord's
  clock, decoded from the id
  ([`TimeUtil.getTimeCreated`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/utils/TimeUtil.java), 6.7.0).
- **Established (arithmetic).** `hostNow - created` is delivery delay plus the host clock's offset. A deadline of
  `created + d` read on the host clock fires early by δ when the host runs δ ahead (at once when δ ≥ d) and late by δ
  when it runs behind: a host 1 s slow with d = 2 s misses the 3 seconds. A monotonic mark taken at arrival is free of
  the offset and blind to the delivery delay.
- **Established.** JDA avoids judging lateness by either clock: "Time synchronization issues prevent us from checking
  the exact nature of the issue, and storing a local Instant would be invalid in case the WS thread is blocked"
  ([`InteractionCallbackImpl`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/requests/restaction/interactions/InteractionCallbackImpl.java), 6.7.0).
- **Established.** JDA's own 15-minute test reads the host clock and cannot be injected:
  `InteractionHook.isExpired()` compares `System.currentTimeMillis()` with creation plus 15 minutes
  ([`InteractionHook`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/interactions/InteractionHook.java),
  [`InteractionHookImpl.getExpirationTimestamp`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/interactions/InteractionHookImpl.java)).

### F3. What JDA does in each state

All **Established**, from the 6.7.0 sources; 6.8.0 differences are named.

| Situation | What happens |
|---|---|
| Second `reply`/`deferReply` in this process | `IllegalStateException` ("This interaction has already been acknowledged or replied to…") handed to the failure callback or the failed future; nothing is thrown at the call and nothing is sent |
| Acknowledgement Discord refuses | `ErrorResponseException` with `UNKNOWN_INTERACTION` (10062) or `INTERACTION_ALREADY_ACKNOWLEDGED` (40060), its message rewritten and its `errorResponse` kept |
| Hook call before the acknowledgement answers | Held, and sent when the callback succeeds |
| Hook call after the callback failed | `InteractionFailureException`, which **extends `CancellationException`** |
| Hook call with no acknowledgement for 10 s | `TimeoutException` |
| Hook call past the 15 minutes | `InteractionExpiredException`, delivered as a failure by a check that runs before the request |
| `isAcknowledged` | 6.7.0: true from the moment `queue`/`submit` is called, **before** the request body is built, whatever the outcome. 6.8.0: true once the request is built and handed over, so a malformed message no longer uses up the acknowledgement; a failed or cancelled request still leaves it true |

Sources: [`InteractionImpl`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/interactions/InteractionImpl.java),
`InteractionHookImpl`, `InteractionCallbackImpl` (links above),
[`InteractionFailureException`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/exceptions/InteractionFailureException.java),
[6.8.0 `InteractionImpl.tryAcknowledgeAfter`](https://github.com/discord-jda/JDA/blob/v6.8.0/src/main/java/net/dv8tion/jda/internal/interactions/InteractionImpl.java).
6.8.0 is the newest release on Maven Central on 2026-12-28.

After a successful callback, `hook.callbackResponse.responseType` tells a deferral from a message. Interaction routes
are exempt from the global rate limit
([`Route.isInteractionBucket` documentation](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/requests/Route.java)).

**JDA retries a request once** after a socket timeout or socket error, and does so by default
([`Requester.execute`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/requests/Requester.java);
`ConfigFlag.RETRY_TIMEOUT(true)`). If the first attempt of an acknowledgement reached Discord, the retry is answered
40060, so that code can also come from the bot's own request (this last step is inference).

### F4. Coroutines around the send

- **Established.** `jda-ktx` 0.15.0 is `suspend fun <T> RestAction<T>.await(): T = submit().await()`
  ([sources jar](https://repo.maven.apache.org/maven2/club/minnced/jda-ktx/0.15.0/jda-ktx-0.15.0-sources.jar),
  `coroutines/coroutines.kt`). `CompletionStage.await` cancels the future when the coroutine is cancelled
  ([`Future.kt`](https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-core/jvm/src/future/Future.kt), 1.11.0),
  and JDA's [`RestFuture.cancel`](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/requests/RestFuture.java)
  cancels the request. So a cancelled coroutine can leave an interaction marked acknowledged that Discord never heard
  from.
- **Established.** `Mutex` is fair and non-reentrant
  ([`Mutex.kt`](https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-core/common/src/sync/Mutex.kt), 1.11.0).
  `SelectBuilder.onTimeout` is `@ExperimentalCoroutinesApi`
  ([`OnTimeout.kt`](https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-core/common/src/selects/OnTimeout.kt)).
- **Established.** Views of `Dispatchers.IO` made with `limitedParallelism` are not counted against `Dispatchers.IO`'s
  own limit ([`Dispatchers.kt`](https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-core/jvm/src/Dispatchers.kt)).
- This repository's `suspendCatching` returns a `CancellationException` thrown while the caller is active as a
  failure, so `InteractionFailureException` arrives as `Result.failure` when the call is wrapped with it.

### F5. The typed form in other libraries

**Practice.** No library shows anything private for a deferral of a typed command. discord.py's `Context.defer`
does nothing outside an interaction, and its `typing()` context manager sends the indicator again every 5 seconds
([`context_managers.py`](https://github.com/Rapptz/discord.py/blob/v2.7.1/discord/context_managers.py), v2.7.1).
DSharpPlus sends one indicator
([`TextCommandContext.DeferResponseAsync`](https://github.com/DSharpPlus/DSharpPlus/blob/880c345d6df432663938bf28e3808d1ff22aea4f/DSharpPlus.Commands/Processors/TextCommands/TextCommandContext.cs)),
and poise returns a typing handle
([`defer_or_broadcast`](https://github.com/serenity-rs/poise/blob/7f3bae065a7e2984c6cf4c9106ebb55ea6e4a441/src/structs/context.rs)).

## 4. How comparable projects do it

### Frameworks that defer after a delay

| Framework (pin) | Default | Delay counted from | How the race is settled | A first reply after the deferral |
|---|---|---|---|---|
| Tanjun v2.17.7 | on, 2.0 s | dispatch, before the checks | `asyncio.Lock` and cancelling the timer task | edits the deferred response |
| hikari-arc v2.3.2 | on, 2 s | invocation | `asyncio.Lock`, an issued flag, task cancel | follow-up, so Discord edits the loading message |
| slash-create v7.2.1 (`ca3d848`) | on, 2,000 ms | context construction | flags set synchronously, `clearTimeout` | edits the original |
| interactions.py 6.0.0 | off, 1.5 s | dispatch | no lock; flags set after the request; errors suppressed | edits the original |
| MeoCord v4.3.5 (`3fe403d`) | off (`eager`), 1,500 ms | `min(receipt + after, created + 2.5 s)` | a serial queue and a phase check | edits; a private one deletes a public deferral first |

The code that defers:

```python
# Tanjun v2.17.7: tanjun/clients.py, then tanjun/context/slash.py
self._auto_defer_after: float | None = 2.0
...
async def _auto_defer(self, countdown: int | float, /) -> None:
    await asyncio.sleep(countdown)
    await self.defer()
```

```python
# hikari-arc v2.3.2: arc/context/base.py, Context._autodefer
await asyncio.sleep(2)
async with self._response_lock:
    if self._issued_response:
        return
```

```typescript
// slash-create v7.2.1: src/structures/interfaces/commandContext.ts
if (useTimeout) this._timeout = setTimeout(() => this.defer(deferEphemeral || false), 2000);
```

```python
# interactions.py 6.0.0: interactions/models/internal/auto_defer.py
time_until_defer: float = attrs.field(repr=False, default=1.5)
...
loop.call_later(self.time_until_defer, loop.create_task, self.defer(ctx))
```

```typescript
// MeoCord v4.3.5: src/core/defer.ts, startDefer
const limit = Number.isFinite(created) ? created + AUTO_DEFER_LIMIT_MS : Infinity   // 2500
const deadline = Math.min(receivedAt + (options.after ?? AUTO_DEFER_AFTER_MS), limit)   // 1500
state.scheduleAcknowledge(Math.max(0, deadline - Date.now()), { ephemeral: options.ephemeral })
```

Files: [Tanjun `slash.py`](https://github.com/FasterSpeeding/Tanjun/blob/v2.17.7/tanjun/context/slash.py),
[`clients.py`](https://github.com/FasterSpeeding/Tanjun/blob/v2.17.7/tanjun/clients.py),
[arc `base.py`](https://github.com/hypergonial/hikari-arc/blob/v2.3.2/arc/context/base.py),
[slash-create `commandContext.ts`](https://github.com/Snazzah/slash-create/blob/v7.2.1/src/structures/interfaces/commandContext.ts),
[interactions.py `auto_defer.py`](https://github.com/interactions-py/interactions.py/blob/6.0.0/interactions/models/internal/auto_defer.py),
[MeoCord `defer.ts`](https://github.com/meocord/meocord/blob/v4.3.5/src/core/defer.ts),
[`response-state.ts`](https://github.com/meocord/meocord/blob/v4.3.5/src/common/response/response-state.ts).

### Frameworks that do not

**Practice**, by source search at the pin, which shows absence less surely than reading does.

- Defer at once, as an option: DisCatSharp (`ApplicationCommandsConfiguration.AutoDefer`, `8e1b48c`), disgo
  (`middleware.Defer`, `f875574`).
- Defer inside the reply call, blocking: JDA-Commands (`ReplyAction.reply` calls `deferReply(…).complete()`, `4f3b679`).
- No timer found: Discord.Net (`9f31bc2`), DSharpPlus (`880c345`), BotCommands (`009aa22`), NetCord (`92e737c`),
  poise (`7f3bae0`), disnake (`6741986`), Pycord (`777bc23`), hikari-lightbulb 3.2.7, hikari-crescent (`85bfe72`),
  seyfert (`20935a2`).

## 5. Pitfalls and regrets

- **A private answer written into a public loading message.** This is what a plain follow-up does (F1), and what
  Tanjun's edit of the deferred response does. MeoCord fixed it: "a private follow-up on a public deferred reply is no
  longer shown to everyone as an edit of that reply"
  ([changelog](https://github.com/meocord/meocord/blob/v4.3.5/CHANGELOG.md), 4.1.0-beta.2, #126).
- **State written after the request.** interactions.py sets `deferred`/`responded` after the HTTP call, so the timer
  and the handler can both send; its errors are swallowed
  ([issue #1804](https://github.com/interactions-py/interactions.py/issues/1804), open, filed December 2025; the same
  order is in 6.0.0). Its maintainers note that setting the flags first is wrong when the request fails.
- **A check outside the lock.** hikari-arc's `Context.defer` tests the issued flag before taking the lock and not
  after, so by reading, an explicit `defer` during the automatic one sends a second acknowledgement. Not reproduced.
- **Cancelling a timer that is already sending.** In Kotlin this cancels the request (F4) after JDA has marked the
  interaction acknowledged: nobody can then acknowledge it through that event.
- **A blocked thread.** The timer does not fire while synchronous work holds the thread it needs; MeoCord documents
  this limit for its event loop. In JVM terms: a timer resumed on a pool that handlers can fill with blocking calls
  is no guarantee.
- **A slow first reply.** While the handler's own first reply is uploading, the timer waits behind it and nothing has
  reached Discord. interactions.py defers first when the reply carries files.
- **An answer sent through the native event** bypasses the context's state. MeoCord re-reads the interaction on every
  operation and warns.
- **A handler that returns without replying** leaves "thinking…" up for 15 minutes after a deferral, and before one
  shows the invoker a failed interaction.
- **Treating 40060 as a reason to answer elsewhere.** Another process of the same bot has answered; a channel or
  direct message would answer twice.
- **`complete()`** blocks, and JDA forbids it on its callback threads.
- **A follow-up limit.** An app installed only for a person, in a server without it, gets 5 follow-ups per
  interaction ([receiving and responding](https://github.com/discord/discord-api-docs/blob/fd75e22e8c327f60c3ceaa366878c8b223043142/developers/interactions/receiving-and-responding.mdx)).
- **A channel message needs what an interaction response does not.** A late public reply needs the bot in the server
  with View Channel and Send Messages (Send Messages in Threads in a thread); JDA throws
  `InsufficientPermissionException` or `DetachedEntityException` at the call.

## 6. Recommendation for this repository

Everything here is design, not yet compiled.

### 6.1 Timer

- The runtime's listener takes `timeSource.markNow()` as its first statement and passes that mark into the
  dispatcher, which takes a `TimeSource.WithComparableMarks`. "Arrives" is then the moment the event reaches the
  process, not the moment a coroutine gets round to it.
- `Acknowledgement` is a sealed value on the leaf: `Automatic(after: Duration?)` (null means the bot default, 2 s),
  `Manual`, `Immediate`. The validator refuses a value that is not positive or is above 2.5 s.
- The timer is a coroutine of its own, beside the handler, on an injected context. In production that context is a
  view such as `Dispatchers.IO.limitedParallelism(1)`, which handlers on other dispatchers cannot starve. It only
  queues a request.
- The snowflake's creation time does not set the deadline. Log the age at arrival (injected `Clock` minus
  `timeCreated`) as a named event when it is large, so late delivery and a wrong host clock can be seen.

### 6.2 State and lock

```kotlin
private val lock = Mutex()
private var state: AnswerState = AnswerState.Open      // Open, Deferred, Answered, Dead; guarded by lock

val timer = timers.launch {
    delay(after - receivedAt.elapsedNow())             // returns at once when already past
    lock.withLock {
        if (state == AnswerState.Open) withContext(NonCancellable) { state = deferNow(declared) }
    }
}
```

- Every reply operation takes the same lock, holds it until Discord has answered, and runs its call inside
  `withContext(NonCancellable)`. Cancelling the timer then stops only its `delay` or its wait for the lock.
- A `Mutex` is preferred to a bare compare-and-set: the loser of a compare-and-set must still wait for the winner's
  outcome before it knows what to send, which a lock gives for free. It also keeps replies a handler sends from
  several coroutines in order.
- `Expired` is not a stored state. It is `receivedAt.elapsedNow() >= 15 min - margin` (10 s proposed), read at each
  operation. The mark is later than creation, so the margin and the handling of a refusal both stay necessary.
- `Immediate` takes the lock and defers before the checks run. `Manual` arms no timer.
- The context builds the whole `MessageCreateData` before it calls JDA, and never decides from `isAcknowledged`.
- A first reply that carries files is sent as a deferral and then an edit.

### 6.3 Slash form, operation by state

"Declared" is the leaf's visibility; a reply that names none uses it.

| | Open | Deferred | Answered | Past the 15 minutes |
|---|---|---|---|---|
| `reply` | initial response | same visibility: edit the original. Different: edit the original to a short note, then a follow-up with the asked visibility | follow-up | public: channel message. Private: direct message |
| `followUp` | as `reply` | as `reply` | follow-up | as `reply` |
| `defer` | deferral | nothing, success | nothing, success | failure `Expired` |
| `edit` | as `reply` | as `reply` | edit the first answer the handler gave | a message the bot itself sent late: edit it; otherwise failure `Expired` |

- `edit` with nothing to edit behaves as `reply`, not as an error: an error would depend on whether the timer had
  fired.
- "The first answer" is the message that carries the content. After a note and a follow-up it is the follow-up, so the
  context keeps that message's id.
- `followUp` never goes out directly after a deferral: it would be the deprecated edit that ignores visibility.
- The note comes from `CommandMessages`. Editing the original first is preferred to deleting it (MeoCord's way):
  once the loading message is completed, a follow-up's flags are honoured by the documented endpoint, and the person
  is not left with a vanished "thinking…". It applies both ways, so a public reply after a private deferral is public
  as asked.
- A public late reply that the channel refuses goes to the invoker by direct message. A private one never falls back
  to a channel.

**When the handler ends.** Cancel the timer. In `Automatic` and `Immediate`, a handler that returned without replying
gets a short default answer from `CommandMessages` (initial response, or an edit of the deferral) and a named log
event. A thrown failure is answered privately while `Open`, inside a private deferral, or as a private follow-up once
an answer exists; inside an unfinished public deferral it is public. In `Manual`, an unanswered end is only logged.

### 6.4 What Discord refuses

Each call is wrapped with `suspendCatching` and returns `Result<…>` with a `BotToolsException` kind.

| Cause | Kind | What the context does |
|---|---|---|
| 10062 on the first response | lost | state `Dead`; deliver as past the 15 minutes (channel if public, direct message if private); named event |
| 40060 | answered elsewhere | state `Dead`; send nothing anywhere; named event at error level. The cause is another process or JDA's own retry (F3) |
| `InteractionExpiredException`, 10015, 50027 | expired | the late path |
| `InteractionFailureException` | the earlier failure | never rethrow it as a cancellation; report the first cause |
| I/O failure on the first response | transport | state `Dead`; return the failure and do not resend, since Discord may have received it |
| `IllegalStateException` for a second acknowledgement | answered natively | send a private reply by direct message rather than through the hook, whose visibility is then unknown; named event |
| 50007 on a direct message | closed messages | the public note naming the slash command |

The late channel message and the direct message go through a port the runtime implements.

### 6.5 Typed form

There is no acknowledgement and no deadline, so the states are only unanswered and answered.

- `reply`: public is a channel message; private is a direct message plus one short public note per invocation.
- `followUp`: as `reply`. `edit`: edit the bot's first message, or `reply` when there is none.
- `defer`: send a typing indicator, again every 8 s until the first reply or the handler's end, under the same lock so
  none follows the reply. It shows that the bot is working and nothing else. A failure to send it is ignored.
- `Automatic` arms the same timer and shows typing only for a slow command; `Immediate` starts it at once.

### 6.6 Proof on virtual time

Component set, `runTest`, with `timers = StandardTestDispatcher(testScheduler)`,
`timeSource = testScheduler.timeSource` (both stable ground:
[`time-types.md` §3 F5](../../4-phase-2-core-foundation/research/time-types.md)) and a hand-written port that records
calls and can `delay` or refuse.

`advanceTimeBy` runs what is scheduled strictly before the new time, so the deadline is tested as
`advanceTimeBy(2.seconds - 1.milliseconds)` (nothing sent), `advanceTimeBy(1.milliseconds)`, `runCurrent()` (one
deferral, declared visibility).

Cases:

1. A reply before the deadline, then time run far past it: one initial response.
2. A silent handler: the deferral at the deadline, private when declared so, and a per-leaf value over the default.
3. An arrival mark already older than the deadline: deferral at once.
4. A reply while the deferral is in flight, and a deferral due while a reply is in flight: one acknowledgement, in
   order.
5. The handler's job cancelled during the deferral: the deferral still completes.
6. Each operation before and after the deadline: the same content to the same audience.
7. A handler that returns, or throws, without replying.
8. `advanceTimeBy(15.minutes)`: the late path, public and private.
9. Each row of 6.4.

Component interactions can use the same lock, state and timer with a deferred update in place of a deferred reply;
which modes they have belongs to the component routes.

## 7. Load-bearing claims

1. "you **must send an initial response within 3 seconds of receiving the event**. If the 3 second deadline is
   exceeded, the token will be invalidated."
   [receiving-and-responding, `fd75e22`](https://github.com/discord/discord-api-docs/blob/fd75e22e8c327f60c3ceaa366878c8b223043142/developers/interactions/receiving-and-responding.mdx).
2. "Interaction tokens are valid for **15 minutes**, meaning you can respond to an interaction within that amount of
   time." Same page.
3. "When using this endpoint directly after responding to an interaction with
   `DEFERRED_CHANNEL_MESSAGE_WITH_SOURCE`, this endpoint will function as [Edit Original Interaction Response] … The
   ephemeral flag will be ignored … This behavior is deprecated". Same page.
4. "| 10062 | Unknown interaction |" and "| 40060 | Interaction has already been acknowledged |".
   [opcodes-and-status-codes, `fd75e22`](https://github.com/discord/discord-api-docs/blob/fd75e22e8c327f60c3ceaa366878c8b223043142/developers/topics/opcodes-and-status-codes.mdx).
5. "This returns the creation-time of the actual entity on Discords side, not inside JDA."
   [`TimeUtil`, JDA 6.7.0](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/utils/TimeUtil.java).
6. "return System.currentTimeMillis() > getExpirationTimestamp();"
   [`InteractionHook.isExpired`, 6.7.0](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/interactions/InteractionHook.java).
7. "IllegalStateException exception = tryAck(); if (exception != null) { … future.completeExceptionally(exception);
   return future; } return super.submit(shouldQueue);" (the flag is set before the request is built).
   [`InteractionCallbackImpl.submit`, 6.7.0](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/requests/restaction/interactions/InteractionCallbackImpl.java).
8. "// Ack after the request was validated (but before it is sent) so we don't ack on malformed messages"
   [`InteractionImpl`, 6.8.0](https://github.com/discord-jda/JDA/blob/v6.8.0/src/main/java/net/dv8tion/jda/internal/interactions/InteractionImpl.java).
9. "public class InteractionFailureException extends CancellationException {"
   [6.7.0](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/exceptions/InteractionFailureException.java).
10. "// 10 second timeout for our failure"
    [`InteractionHookImpl`, 6.7.0](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/interactions/InteractionHookImpl.java).
11. "suspend fun <T> RestAction<T>.await(): T = submit().await()"
    [`jda-ktx` 0.15.0 sources](https://repo.maven.apache.org/maven2/club/minnced/jda-ktx/0.15.0/jda-ktx-0.15.0-sources.jar).
12. "This method is intended to be used with one-shot futures, so on coroutine cancellation the [CompletableFuture]
    that corresponds to this [CompletionStage] (see [CompletionStage.toCompletableFuture]) is cancelled."
    [`Future.kt`, 1.11.0](https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-core/jvm/src/future/Future.kt).
13. "if (this.request != null) { this.request.cancel(); }"
    [`RestFuture.cancel`, 6.7.0](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/api/requests/RestFuture.java).
14. "It is **non-reentrant**, that is invoking [lock] even from the same thread/coroutine that currently holds the lock
    still suspends the invoker." and "The mutex created is fair: lock is granted in first come, first served order."
    [`Mutex.kt`, 1.11.0](https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-core/common/src/sync/Mutex.kt).
15. "`Dispatchers.IO` has a unique property of elasticity: its views obtained with
    [CoroutineDispatcher.limitedParallelism] are not restricted by the `Dispatchers.IO` parallelism."
    [`Dispatchers.kt`, 1.11.0](https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-core/jvm/src/Dispatchers.kt).
16. "running the tasks scheduled for `timeSource.markNow()..<timeSource.markNow() + delayTime`"
    [`TestCoroutineScheduler.advanceTimeBy`, 1.11.0](https://github.com/Kotlin/kotlinx.coroutines/blob/1.11.0/kotlinx-coroutines-test/common/src/TestCoroutineScheduler.kt).
17. "Post a typing indicator for the specified channel, which expires after 10 seconds."
    [Channel resource](https://docs.discord.com/developers/resources/channel.md), read 2026-12-28.
18. "if (retryOnTimeout && !retried && isRetry(e)) { return execute(task, true, handleOnRatelimit); }"
    [`Requester`, 6.7.0](https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/requests/Requester.java).

## 8. Gaps

- **Where Discord's 3 seconds start** is not settled by any source found (F1). The consequence for the design: a
  deadline counted from arrival keeps the promise against anything the handler does, not against an event that reaches
  the process more than about a second late (a stalled gateway thread, a reconnect replay). The only further guard
  seen is a second bound from the creation time, as MeoCord's `created + 2.5 s`; it would be a second thing the
  deadline is measured from, and the recommendation does not include it.
- **A private follow-up after a public deferral** rests on reading the documentation's "directly after": no page says
  in so many words that a follow-up sent after the original is edited may be ephemeral. It needs one test against
  Discord before the rule in 6.3 is relied on. Deleting the original first is MeoCord's practice and is not documented
  either.
- **Errors after a public deferral** need not be public on Discord's side: the same note-then-follow-up would keep
  them private, at the price of a public message left behind. 6.3 keeps them public.
- **40060 after JDA's retry** would leave a deferral that succeeded with a hook JDA has already failed, so "thinking…"
  stays. `InteractionHook.from(jda, token)` makes a fresh hook that could complete it; whether to do so, when the same
  code also means a second process of the bot, is open.
- **The refusal for a spent token** is not documented. 10015 and 50027 are the likely codes; no source found ties
  either to the 15 minutes.
- **The margins** (2.5 s ceiling, 10 s before expiry, typing every 8 s, a 2 s default leaving 1 s) are engineering
  choices. No measurement of Discord's delivery or callback latency was found or made.
- **Nothing was compiled or run.** The sketches, the behaviour of the other frameworks and the readings of hikari-arc
  and Tanjun come from source.
- **Absence of a timer** in the frameworks listed as not having one rests on text search at one commit each, several
  of them unreleased heads. seyfert and others with a `defer` option (Carbon, CommandKit) were not read in depth.
- **The default answer for a handler that never replies** is proposed here; no requirement states what it should be.
