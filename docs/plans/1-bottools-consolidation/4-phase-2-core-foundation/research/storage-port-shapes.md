# Storage port shapes: paging, `update`, subscription keys, failure kinds, the erasure report and `InMemoryStorage`'s concurrency

Read 2026-12-06. Libraries are pinned where they are cited: kotlinx.coroutines 1.11.0, Kotlin compiler `v2.5.0-RC2`, Ktor 3.6.2,
Red-DiscordBot 3.5.24, spring-data-commons 4.2.0, spring-framework v7.0.11, Exposed 1.6.1, JDK 21 Javadoc.

## 1. Question

What contract should the storage ports carry where the earlier storage findings left it open, so that one contract suite
passes against `InMemoryStorage` now and against `SqliteStorage` later?

The open points: the paged reads of `subscriptionsDue(kind, now, after, limit)` and of the plugin key-value scans; what
`update(key, transform)` promises; how an open set of subscription kinds is keyed and how a subscription records the user it is
about; whether the `StorageException` kinds are sealed; what the erasure report is keyed by and how reports merge; and how
`InMemoryStorage` makes a port call, an erasure and a paged read atomic or consistent under concurrent coroutines.

An answer must meet these requirements:

- Every port method is one complete unit of work. Nothing exposes a transaction, connection or cursor, and no transaction
  spans a suspension point.
- Parameters and results are value-class ids and immutable data. Returns are `Result<T>`; a miss is `Result.failure(NotFound)`;
  a list query returns an empty list on success.
- SQLite runs one writer on `Dispatchers.IO.limitedParallelism(1)` plus a few read-only connections, and the contract holds for
  both implementations.
- The ports cover the tracker tick, the feed poll and delete-my-data (parent design §8.3–§8.5).
- Open by default; sealed only where the closed set is the contract; the library adds port methods in feature releases.

The ports' shape constraints (`../../research/sqlite-persistence-stack.md` §6, constraints 1–8, and §3 F5) and the job state's
fields (`../../research/bot-runtime-design.md` §3 F4) are taken as given and cited, not argued again.

## 2. Bottom line

- **Paging.** A port read returns `Result<List<T>>` and takes `after` and `limit`. `after` is a position built from the last
  returned element, not an opaque token. For a due read it is `(nextPollAt, key)`, so the most overdue rows come first and a row
  recorded mid-scan drops out of the due set without shifting the others. For a per-guild subscription list and the key-value
  scans it is the element's full key. Order is pinned: ascending, ids by their stored integer, text by UTF-8 byte order. A
  caller iterates until a page is shorter than `limit`. Offer a cold `Flow` of pages as extension functions over the ports, so
  that the position is always taken from the page as read; ship it Experimental until the tracker and the feed poll have used
  it.
- **`update`.** `update(key, transform: (String?) -> String): Result<String>` runs the non-suspending transform exactly once
  per call that returns, never more than once, and never retries it. A throwing transform propagates unchanged, writes nothing
  and leaves the store usable; it does not become `Unexpected`. The return value is the stored new value. A call that ends in
  `CancellationException` may or may not have been applied.
- **`InMemoryStorage`.** One class implements all six ports over mutable sorted maps guarded by one JVM lock
  (`synchronized`), with no suspension inside. The Kotlin compiler rejects a suspension point inside a `synchronized` or
  `withLock` block, so "no suspension while holding the lock" is enforced at compile time. A port call, an erasure across every
  store and a page read are each one critical section. Compare-and-set on an immutable state value breaks "transform at most
  once" and needs a persistent sorted map the JDK lacks; a `Mutex` allows a suspension inside; a single-lane dispatcher is
  documented as not a mutex.
- **Subscriptions.** The store key is `(guild, channel, kind, target)`, with `kind` a validated-name value class and `target`
  text. The user a row is about is a separate stored field, never inside `target` or `kind`, so erasure needs no registry of
  kinds. Typed kinds live in the modules that poll them as thin helpers that build and read keys; core holds no list of kinds.
- **Failures.** `StorageException` is an abstract, open class. The six kinds are public open classes, not a sealed set. Every
  failure an implementation raises is one of the six or a subclass of one, so callers branch on the six with an `else`. A kind
  carries the dataset name and what its handling needs, never the key text (a feed URL may hold a secret). `Unexpected` carries
  the cause.
- **Erasure report.** An immutable `ErasureReport` of counts keyed by a logical dataset name (`core.subscriptions`,
  `kv.<pluginId>`), not table names. Reports merge with `operator plus` (sum per key; commutative, associative, an `Empty`
  identity). A store's fixed datasets always appear, with zeros.

## 3. Findings

Tiers: **consensus** (several independent sources or a specification), **common practice** (what mature libraries visibly
do), **inference** (derived here from sources plus the repository's design), **opinion** (one source).

### F1. Offset paging skips rows when the scan itself changes the filter; keyset paging does not (consensus, with an inference for this case)

- SQLite documents the cost and the alternative: "What really happens with "LIMIT x OFFSET y" is that SQLite computes the query
  as "LIMIT x+y" and discards the first y values without returning them to the application." and "A more efficient approach is
  to remember the last entry currently displayed and then use a row value comparison in the WHERE clause" (SQLite, *Row Values*,
  section 3.1; row values need 3.15.0, far under the 3.51.3 floor). Winand: "Most tools offer pagination based on `offset`,
  but don't offer any convenient way to use keyset pagination." and offset pagination yields "duplicates in case there were new
  rows inserted between fetching two pages".
- **Inference for this repository.** A due scan has a property general paging advice does not mention: the caller's own work
  changes the filter. After a tick records a poll, that row is no longer due. With offset paging, page two would begin after
  rows that have just left the result, and skip the next rows. A keyset position on the last row read is immune: rows already
  returned cannot move ahead of it.
- Row-value comparison `(a, b, c) > (?, ?, ?)` is available for a composite key and a due position (SQLite 3.15.0).

### F2. Spring Data's keyset scrolling hands the caller a typed position built from the last element, with an explicit "initial" value and a `hasNext` flag (common practice)

`Window<T>` holds the items, `hasNext()`, and `positionAt(index)`, which returns a `ScrollPosition`; the window "is less opinionated
about the actual data retrieval, whether the query has used index/offset, keyset-based pagination or cursor resume tokens".
`KeysetScrollPosition` is "based on the last seen key set" and "must be associated with a well-defined sort". The initial
position is an object (`ScrollPosition.keyset()`), not `null`. Source: spring-data-commons 4.2.0, `Window`, `ScrollPosition`,
`KeysetScrollPosition`. What carries over: the position is derived from a returned element, and the sort must be total. What does
not: Spring hides the position behind an interface because its stores differ in how they page; here two implementations of one
contract share one position type, so a plain value is enough. `hasNext` costs a `limit + 1` read per page; here a short page
is the end signal (see F5).

### F3. Every comparable read-modify-write API propagates the caller's exception and leaves the data unchanged (common practice); whether the function may run more than once differs (consensus that the two are different contracts)

| API (version) | Function may run more than once? | Throwing function | Return |
|---|---|---|---|
| `ConcurrentHashMap.compute` (JDK 21) | no: "invoked exactly once per invocation" | rethrown, "the mapping is unchanged" | the new value |
| `MutableStateFlow.update` / `updateAndGet` (kotlinx.coroutines 1.11.0) | yes: "may be evaluated multiple times, if value is being concurrently updated" | propagates (not documented; plain loop) | `update`: nothing; `updateAndGet`: the new value |
| Jetpack `DataStore.updateData` (Android reference, read 2026-12-06) | no (operations are "serialized") | "the transaction is aborted and an exception is thrown" | "the snapshot returned by the transform" |
| `Result.map` / `mapCatching` (Kotlin stdlib, `v2.5.0-RC2`) | n/a | `map` "rethrows any Throwable exception thrown by transform"; `mapCatching` "encapsulates exceptions" | |

The stdlib shows both behaviours as separate named functions. Neither is wrong; the contract has to name one. A store that
returns `Result` for its own failures but wraps a caller's exception in `Unexpected` would label a bug in the caller's code a
storage fault and make `is Unexpected` mean two things. A `Result`-returning port whose callers already use `foldFailure` is
exactly where a re-thrown caller exception is visible and unambiguous.

### F4. `limitedParallelism(1)` serialises code between suspension points; it is not a mutex (consensus: the library's own KDoc)

"`limitedParallelism` limits how many threads can execute some code in parallel, but does not limit how many coroutines execute
concurrently!" and "coroutines are not guaranteed to run to completion before the dispatcher starts executing code from another
coroutine" (kotlinx.coroutines 1.11.0, `CoroutineDispatcher.limitedParallelism`). It guarantees "sections of code between
suspensions are executed sequentially and that a happens-before relation is established between them". A single lane is
therefore atomic per call only for bodies that never suspend. The Kotlin guide describes the trade-off: "Each individual
increment switches ... using withContext(counterContext) block" is "very slowly" fine-grained confinement; confinement "in large
chunks" is fast.

### F5. A short page ends a keyset scan; the cost of the extra empty page is one indexed read (inference)

Items returned fewer than `limit` can only mean no row satisfied the filter beyond `after` at read time. A page of exactly
`limit` makes the caller read once more and receive an empty list. That costs at most one cheap read per scan and removes a
page type (`Window`) from the API. `Result<List<T>>` is also what the earlier constraints already say a list query returns.

### F6. The compiler enforces "no suspension while holding a JVM lock" (consensus: compiler source)

The K2 checker `FirJvmSuspensionPointInsideMutexLockChecker` reports `SUSPENSION_POINT_INSIDE_CRITICAL_SECTION` for a suspend
call lexically inside `kotlin.synchronized { }` or `kotlin.concurrent.withLock { }` in a suspend function; the message is "The
''{0}'' suspension point is inside a critical section." (Kotlin `v2.5.0-RC2`). A `Mutex.withLock` body has no such restriction:
its `action` is an ordinary inline lambda, so `delay()` inside it compiles and holds the lock across the suspension. `Mutex` "is
**non-reentrant**, that is invoking lock even from the same thread/coroutine that currently holds the lock still suspends the
invoker", so a nested call on the same mutex hangs.

### F7. Cancellation of a port call: a pre-cancelled call applies nothing; a call cancelled in flight may still have been applied (consensus: library KDoc, with an inference about SQLite)

`withContext`: "If the resulting CoroutineScope.coroutineContext is cancelled before the block starts running, block will
immediately finish with a CancellationException". The result is "dispatched into the original context in a cancellable way with a
prompt cancellation guarantee, which means that if the original currentCoroutineContext ... is cancelled by the time its
dispatcher starts to execute the code, it discards the result of withContext and throws a CancellationException" (1.11.0).
`Mutex.lock`: "Note that this function does not check for cancellation when it is not suspended." Inference: a SQLite call that
hops onto the writer lane with `withContext` can commit and still throw `CancellationException` to a caller cancelled meanwhile.
The contract can promise only that a call that ends in `CancellationException` may or may not have been applied. An in-memory
store whose critical section does not suspend is stricter than that, which the contract does not pin.

### F8. A sealed set cannot be extended from another module, and a new subclass breaks exhaustive `when` (consensus: Kotlin documentation)

"No other subclasses may appear outside the module and package within which the sealed class is defined." and the `when` over a
sealed type needs no `else` because "all the cases are covered". A kind added later (`Unavailable`, `ReadOnly`, `DiskFull`) would
break every consumer's `when` at compile time, in a minor release of a Stable Core type. The binary-compatibility validator does
not see source breaks of that kind.

### F9. Data-access libraries classify failures by what a caller does next, in an open hierarchy, and keep the original cause (common practice)

- Spring: `DataAccessException` is an `abstract` runtime exception whose hierarchy "aims to let user code find and handle the
  kind of error encountered without knowing the details of the particular data access API in use". Its two roots are
  `NonTransientDataAccessException` ("where a retry of the same operation would fail unless the cause of the Exception is
  corrected") and `TransientDataAccessException` ("where a previously failed operation might be able to succeed when the
  operation is retried"), both `@since 2.5`; the package holds 26 exception classes at v7.0.11, root included, among them the catch-all
  `UncategorizedDataAccessException`, and the classes are non-final.
- Exposed 1.6.1: one wrapper, `ExposedSQLException(cause, contexts, transaction) : SQLException`, carrying the executed
  statements. No kinds.
- Room's SQLite layer (`androidx.sqlite`): one class, `SQLiteException : RuntimeException`, "an exception that indicates that
  something has gone wrong and a error code was produced"; the caller reads the code.

Three styles: an open hierarchy classified by recoverability (Spring), one wrapper with the engine's code (Exposed, Room), and
none of them sealed. Callers rarely branch on the exact class; they ask "may I retry" (`Busy`) or "does it exist" (`NotFound`).

### F10. Ktor and Red-DiscordBot show the two other ways to keep two implementations honest (common practice)

- Ktor 3.6.2 `SessionStorage` has three suspend methods (`write`, `read`, `invalidate`); `read` and `invalidate` "@throws
  NoSuchElementException when a session id is not found". `SessionStorageMemory` is a `ConcurrentMap<String, String>` and is
  documented "intended for development only". No `update`, no paging, no cross-key atomicity. Among the files matching
  `SessionStorage` only `DirectorySessionStorageTest` is a storage-specific test; no shared contract suite shows in the file
  listing.
- Red-DiscordBot 3.5.24 `BaseDriver` has `get`, `set`, `clear` over an `IdentifierData` path, with JSON and Postgres drivers.
  The tests are the same `tests/core/test_config.py` run once per backend: `tests/conftest.py` selects the driver with
  `if os.getenv("RED_STORAGE_TYPE") == "postgres"`, and `tox.ini` has an environment that sets
  `RED_STORAGE_TYPE=postgres`. Atomicity lives above the driver, in a per-value `asyncio.Lock` cache, and the lock is **held
  across awaits**: `test_config_value_atomicity` does `async with config.foo.get_lock(): ... await asyncio.sleep(0.1)`, and the
  context-manager form `async with config.foo() as foo:` holds the lock while the caller's body runs. That works because
  asyncio is single-threaded and the lock is FIFO; it makes any caller body that touches the same value a deadlock. The shape
  here (a transform that cannot suspend) removes that hazard.

### F11. Text order differs between Kotlin and SQLite, and so does what "the same order" means (consensus: both documents)

`String.compareTo` "is based on the Unicode value of each character" (UTF-16 code units, so a supplementary character, which is
two surrogates in the `0xD800` range, sorts before a BMP character above `0xE000`). SQLite's default collation compares "using
memcmp(), regardless of text encoding" (BINARY), which for a UTF-8 file is code-point order. A feed URL used as `target` can hold
such characters. SQLite's file encoding is not fixed: it "defaults to one determined by the API used to open the connection"
until `PRAGMA encoding` sets it. Consequence: the page order the contract pins has to be one both can produce: UTF-8 byte
order, which the in-memory store gets with a code-point comparator.

### F12. Earlier findings the shapes rely on (cited, not redone)

- The key `(guild_id, channel_id, kind, target)`, `kind` an open string, `user_id` "the user the subscription is about" and `0`
  otherwise, erasure deleting rows with `user_id = ?`: `../../research/sqlite-persistence-stack.md` §3 F5 (line 96).
- Plugin key-value rows with `guild_id` and `user_id` owner columns, `0` when absent: same file, line 95.
- The due read "by `(kind, last_polled_at)`" and the indexes: same file, line 96 and line 140.
- Shape constraints 1–8: same file, lines 148–155.
- A job's persisted state: `nextDueAt`, `lastStartedAt`, `lastSucceededAt`, `consecutiveFailures`, an optional cursor:
  `../../research/bot-runtime-design.md` line 107.
- Snowflakes fit a signed `Long` today: `../../research/sqlite-persistence-stack.md` line 99.

## 4. How comparable projects do it

| Project (version) | Symbol | What it shows |
|---|---|---|
| Ktor 3.6.2 | `io.ktor.server.sessions.SessionStorage`, `SessionStorageMemory` | Minimal port; memory store is a `ConcurrentMap`; misses throw `NoSuchElementException`. |
| Red-DiscordBot 3.5.24 | `redbot.core._drivers.base.BaseDriver`; `tests/conftest.py`; `tests/core/test_config.py`; `tox.ini` | One test file per backend, selected by environment; lock held across awaits above the driver. |
| spring-data-commons 4.2.0 | `Window`, `ScrollPosition`, `KeysetScrollPosition` | Typed position from the last element; explicit initial position; `hasNext`. |
| Jetpack DataStore | `DataStore.updateData(transform: suspend (T) -> T): T` | Serialised read-modify-write; transform exception aborts and is thrown; returns what the transform returned. |
| JDK 21 | `ConcurrentHashMap.compute` | Exactly once; unchanged on exception. |
| kotlinx.coroutines 1.11.0 | `MutableStateFlow.update`; `Mutex`; `CoroutineDispatcher.limitedParallelism`; `withContext` | The retry-on-contention contract; the non-reentrant fair mutex; "it is not a mutex"; prompt cancellation. |
| Spring Framework v7.0.11 | `DataAccessException`, `TransientDataAccessException`, `NonTransientDataAccessException`, `UncategorizedDataAccessException` | Open hierarchy classified by retry; catch-all kind. |
| Exposed 1.6.1 | `ExposedSQLException` | One wrapper, the statement context attached. |
| `androidx.sqlite` | `SQLiteException` | One class plus an engine code. |

Illustrative shapes that the findings produce follow in section 6.

## 5. Pitfalls and regrets

1. **Offset paging over a filter the loop changes.** Skips rows (F1). A due scan is the worst case, because every processed row
   leaves the due set.
2. **Ordering by a mutable column without a tiebreaker.** The due position must be `(nextPollAt, key)`: equal due instants are
   common (a page of followers of one account is recorded with one `nextPollAt`).
3. **Taking the next `after` from a row after it was recorded.** The position must come from the page as read. A caller who
   re-reads the row after `recordSuccess` gets a later `nextPollAt` and resumes past unread rows. This is the main reason for
   the `Flow` helper: it makes the mistake impossible.
4. **A transform that is allowed to retry.** Callers write side effects in it; under a contended CAS they run twice. Do not
   promise "may retry" unless some implementation needs it; neither of the two here does.
5. **A lock held across a suspension.** A `Mutex` body can contain `delay()`; the next caller then waits a network round trip
   (Red's lock-across-await pattern, F10). The compiler stops this for `synchronized` (F6).
6. **A transform that calls the store.** The transform cannot suspend, so it cannot call a port directly; a `runBlocking` inside
   it would deadlock the writer lane or the monitor holder. Document it as unsupported.
7. **Wrapping a caller's exception in a storage failure** (F3): `Unexpected` stops meaning "the storage broke".
8. **Sealing the failure kinds** (F8): the first new kind breaks every consumer's `when`.
9. **Putting the user inside `target` or the kind.** Erasure then needs to know every kind's encoding; a plugin that is no longer
   installed leaves rows nobody can erase. A stored `subject` column is the only form erasure can rely on.
10. **A secret in a failure message.** `target` may be a feed URL with credentials in its query; `ExposedSQLException` shows the
    other end, carrying executed statements. A storage failure names the dataset and the operation, never the key text or SQL
    arguments.
11. **Cancellation read as failure.** A call that ends in `CancellationException` must not be mapped to `Unexpected` (F7); the
    contract states the "may or may not have been applied" case so that callers re-read before retrying.
12. **Text order that depends on the engine** (F11). Test with a non-BMP character in a `target`.
13. **A big critical section.** `InMemoryStorage` holds one lock; an erase over a very large map blocks readers. At the scale
    of a bot this is milliseconds. A secondary index (user to keys) removes the scan if it ever matters.
14. **A tick cut short under a key-ordered scan.** Per parent design §8.3 the tick ends with `RetryAfter` on a rate limit
    (`architecture.md` line 1245). With a key-ordered due read the same low keys are served first on every tick and the high
    keys starve. Most-overdue-first ordering avoids it. This is an inference from the flow, not a measured effect.

## 6. Recommendation for this repo

### 6.1 Paging

Return `Result<List<T>>`; take `after` and `limit`; end the scan on a page shorter than `limit`. No page type, no opaque token.

```kotlin
// bottools-core: illustrative, KDoc omitted
@SubclassOptInRequired(/* the inheritance-only marker */)
public interface SubscriptionStore {
    public suspend fun subscriptionsDue(
        kind: SubscriptionKind, now: Instant, after: DuePosition? = null, limit: Int,
    ): Result<List<Subscription>>

    public suspend fun subscriptionsOf(
        guild: GuildId, after: SubscriptionKey? = null, limit: Int,
    ): Result<List<Subscription>>
    // subscribe, unsubscribe, get, recordSuccess, recordFailure, pause, resume: see 6.4
}

public class DuePosition(public val dueAt: Instant, public val key: SubscriptionKey)  // plain class: equals, hashCode, toString
public val Subscription.position: DuePosition

public interface PluginKvStore {
    public suspend fun entriesOfPlugin(plugin: PluginId, after: KvKey? = null, limit: Int): Result<List<KvEntry>>
    public suspend fun entriesOfGuild(plugin: PluginId, guild: GuildId, after: KvKey? = null, limit: Int): Result<List<KvEntry>>
}
```

Contract, pinned by the suite:

- **Order.** A due read is ascending by `(nextPollAt, guild, channel, target)` for the one `kind` asked, a row being due when it
  is not paused and `nextPollAt <= now`. A per-guild list is ascending by `(channel, kind, target)`. A plugin scan is ascending
  by `(guild, user, key)`; a guild scan by `(user, key)`. Ids compare as their stored `Long` (equal to unsigned order for every
  id Discord issues, since snowflakes fit a signed `Long`); instants by epoch milliseconds; text by UTF-8 byte order (F11).
- **`after` is exclusive.** `after = null` starts at the beginning. It is a value built from an element the caller received
  (`subscription.position`, `entry.key`): no encoding, no signature, usable after a restart.
- **Guarantee.** Within one scan, a row is returned at most once, and a row that stays in the filter for the whole scan and sorts
  after the first `after` is returned once. A row inserted behind the position, or leaving the filter, is not guaranteed
  either way. Pages are not a snapshot of each other; each page is one consistent read.
- **`limit`.** `1..MaxPageSize` (suggest 1000); outside it, `IllegalArgumentException`, a precondition violation, not a
  `Result`. Both implementations repeat a one-line `require`.
- **Termination.** A page shorter than `limit` is the last. An empty list is a success.
- **Bounded reads stay unpaged.** `GuildSettingStore` rows of one guild are bounded by the settings registry;
  `AccountLinkStore.linksOf(user)` by the games a user can link; the batched `linksFor(users, accountKind)` by its input.

A `Flow` helper, as extension functions, never as interface members, so that implementers cannot diverge and no abstract member
is added:

```kotlin
@ExperimentalBotToolsApi
public fun SubscriptionStore.dueSubscriptionPages(kind: SubscriptionKind, now: Instant, pageSize: Int = 100): Flow<Result<List<Subscription>>>
@ExperimentalBotToolsApi
public fun PluginKvStore.guildEntryPages(plugin: PluginId, guild: GuildId, pageSize: Int = 100): Flow<Result<List<KvEntry>>>
```

Each collection starts at the beginning (cold flow). It emits each non-empty page as a success, derives the next position from
the page it just emitted, and on a failure emits one `Result.failure` and completes. Cancellation of the collector propagates
as usual. Tier: Experimental until the tracker and the feed poll have built against it; it is additive, and removing a
published helper costs more than adding it later.

### 6.2 `update`

```kotlin
public interface PluginKvStore {
    public suspend fun update(plugin: PluginId, owner: KvOwner, key: String, transform: (current: String?) -> String): Result<String>
}
```

Contract:

- `transform` receives the stored value, or `null` if the entry does not exist (an input state, not a read), and returns the
  new value. It is not `suspend`; it must be quick and free of side effects.
- **At most once, exactly once on success.** The store never retries a transform. No other write to the same entry is applied
  between the read the transform saw and the write of its result.
- **A throwing transform** propagates to the caller unchanged, writes nothing, releases the lock or rolls back, and leaves the
  store usable. This includes a `CancellationException` thrown by the transform: the store does not interpret it.
- **Return.** `Result.success(newValue)`, the value as stored. A deletion is `remove`, not a transform that returns `null`.
  A caller that needs to refuse a change (a balance that would go negative) throws its own exception from the transform, or
  returns the current value and compares.
- **Cancellation.** A call from an already-cancelled coroutine throws `CancellationException` and applies nothing (both
  implementations check at entry: `withContext` does, and the in-memory store calls `ensureActive()`). A call cancelled in
  flight may or may not have been applied.
- **Re-entrance.** The transform must not call the store; it cannot suspend into a port, and blocking bridges are
  unsupported.

How both implementations honour it:

- **SQLite**: `withContext(writerLane) { BEGIN IMMEDIATE; select; transform; upsert; COMMIT }`, with `ROLLBACK` in a `catch` that
  rethrows. `BEGIN IMMEDIATE` is taken before the read (`sqlite-persistence-stack.md` pitfall 1), and a busy wait happens there, so
  the transform runs after the write lock is held and runs once. A `SQLITE_BUSY` before it becomes `Busy` without having run the
  transform.
- **In-memory**: inside the one critical section, read, call, write.

`JobStateStore` needs no `update`: its operations are the named transitions (`recordStart`, `recordSuccess`,
`recordFailure`), as for subscriptions. `GuildSettingStore` needs none: `set` of encoded text is a plain upsert.

### 6.3 `InMemoryStorage`

One public class implements all six ports, so that one lock covers every store, which is what makes `eraseUser` and
`eraseGuild` atomic across stores.

| Design | Atomic port call | Erasure atomic across stores | Consistent paged read | Deadlock and cancellation | Verdict |
|---|---|---|---|---|---|
| Compare-and-set on one immutable state value | yes, per swap | yes, one swap | yes, a read is a snapshot, lock-free | none | A transform is re-run when the swap loses a race, which breaks "at most once". Keeping it at most once means serialising writers, which is a lock plus snapshot reads. The state needs a persistent sorted map (the JDK has none), or copies the whole map on each write: O(n) per write. |
| Coroutine `Mutex` | yes, if no suspension is inside | yes | yes | Fair FIFO, non-reentrant; waiting is cancellable; the body may suspend by mistake and nothing stops it | Works; the guard is a convention. |
| JVM lock, no suspension inside | yes | yes | yes, a page is read inside the section | The compiler rejects a suspension point inside `synchronized`/`withLock` (F6); a monitor wait is bounded by microseconds of non-suspending work | **Recommended.** |
| Single-lane dispatcher | only for bodies that do not suspend (F4) | same | same | No lock to deadlock; each call pays a thread hop; with `runTest` a lane built from `Dispatchers.Default` leaves virtual time unless injected; a `newSingleThreadContext` needs closing | It mirrors the SQLite writer, which is its only advantage; the reference store gains nothing from the hop. |

Shape:

- State is mutable sorted maps (`TreeMap` with an explicit comparator that implements the contract order), one per store,
  plus a per-kind sorted due index `(nextPollAt, key)`. Page reads use `tailMap(after, false)` (`NavigableMap`: "keys greater
  than ... `fromKey`"); no live view leaves the lock, only immutable copies.
- One `private suspend inline fun <T> atomically(block: State.() -> T): T` does `currentCoroutineContext().ensureActive()`, then
  `synchronized(lock) { state.block() }`. The lambda is not `suspend`.
- `eraseUser` first collects the keys to remove from every store, then removes them, then builds the report, all inside one
  section. A failure before the removals leaves the state untouched.
- Reads of different ports are not atomic with each other: a caller cannot read two ports as one unit. The contract does not
  promise it, and SQLite does not provide it either (separate read connections).
- A `Mutex` is the right tool if a future port method must suspend while holding exclusive access. That is a signal to redesign
  the method (the parent design forbids a transaction across a suspension point), not to add a suspension.

### 6.4 Subscription kinds, keys and the user a row is about

```kotlin
@JvmInline public value class SubscriptionKind /* a validated name; the name type is shared with plugin ids and job ids */
public class SubscriptionKey(public val guild: GuildId, public val channel: ChannelId, public val kind: SubscriptionKind, public val target: String) : Comparable<SubscriptionKey>
public class Subscription  /* key, subject, cursor, health */
public sealed class SubscriptionSubject { public object Nobody; public class User(public val id: UserId) }
public class SubscriptionHealth /* lastPolledAt, lastSuccessAt, nextPollAt, consecutiveFailures, lastError, paused */
```

- **Kind.** A value class over a validated name, with constants defined by the module that polls the kind (for example
  `dota2.matches`, `news.steam`, `feed.atom`). Core has no registry and no list of kinds: a poller asks for its own kind, and
  rows of a kind nobody polls any more stay inert. An open class hierarchy or a sealed type in core would make core know every
  game's kinds, the dependency the parent design avoids. How the name type is built from a literal and from stored text is the
  shared name type's concern, not this contract's. The contract needs only its stored form (stable) and a total order.
- **Target.** Plain text identifying the source: an account's user id, an app id, a feed URL. Non-empty, with a documented
  length bound that both implementations enforce (suggest 2048). The store gives it no meaning.
- **Typed kinds are helpers in the owning module**, not core types: a function that builds the key for a guild, channel and
  user, and one that reads the user back. The parent design's `MatchFeed(game, userId)`, `GameNews(game)` and `Feed(url)` are
  exactly such helpers over `(kind, target)`.
- **For a per-user kind, `target` holds the owner's user id in decimal.** The account is resolved through
  `AccountLinkStore.linksFor(users, accountKind)` at tick time, so a re-link takes effect without touching subscriptions, and
  an unlink shows as a missing link. The alternative, the account value as `target`, groups a page by account without a
  lookup but goes stale on a re-link. The store is indifferent: both are `(kind, target)`.
- **The subject.** Stored as the `user_id` column, with `0` for none (as in `sqlite-persistence-stack.md`). In the API it is a
  two-case sealed type, not `UserId?` and not a `UserId(0)` sentinel: the set is exactly what the column can hold (nobody, or
  one user), and `when` over it is total. Erasure deletes every row whose subject is the user, whatever its kind.
  This is the one sealed type here, and the closed set is the stored form.
- **Cursor.** Opaque text owned by the poller; empty text means "nothing seen yet" (no `String?`).

The operations the flows need:

| Flow (parent design) | Port calls |
|---|---|
| §8.3 tracker tick | `subscriptionsDue` pages (via `dueSubscriptionPages`); `AccountLinkStore.linksFor(users of the page, accountKind)` and a distinct-by-account step in the tracker; per follower after the post `recordSuccess(key, cursor, at, nextPollAt)`; on `MissingAccess`, `UnknownChannel` or `MissingPermissions` `recordFailure(key, error, at, nextPollAt, pauseAfter)` |
| §8.4 feed poll | `subscriptionsDue(kind = feed)`; a denied URL: `pause(key, reason)`; a 200 or a 304: `recordSuccess` with the new validators in the cursor; a failure: `recordFailure(..., pauseAfter)`, which increments `consecutiveFailures`, stores `lastError`, and sets `paused` in the same unit of work when the count reaches `pauseAfter` |
| §8.5 delete-my-data | `UserDataEraser.eraseUser(user)`, then each plugin's report, merged with `+` |
| Guild leave | `UserDataEraser.eraseGuild(guild)` |
| `feeds list`, `feeds unsubscribe`, `track on|off` | `subscriptionsOf`, `unsubscribe`, `subscribe` |
| Importer | `subscribe` is insert-or-keep and returns the stored row, so a rerun cannot reset a live cursor or health; `link` and `set` are upserts |

`recordFailure` returns the updated `Subscription` as `Result`, so that the caller logs `job.degraded` on the first failure and
at the threshold, and anything quieter later, without a second read. `resume(key)` clears `paused` and `consecutiveFailures`.
`subscriptionsDue` excludes paused rows. A due read needs a stored `nextPollAt`: with only `now` as the time argument the store
can decide "due" only from an instant the caller stored. This changes the index named in the earlier findings from
`(kind, last_polled_at)` to `(kind, paused, next_poll_at, guild_id, channel_id, target)`; the earlier findings' columns
otherwise stand.

### 6.5 Failure kinds

```kotlin
public abstract class StorageException(message: String, cause: Throwable? = null) : BotToolsException(message, cause) {
    public open class NotFound(public val dataSet: DataSetName)
    public open class Conflict(public val dataSet: DataSetName, reason: String)
    public open class Busy(public val waited: Duration)
    public open class SchemaTooNew(public val found: Int, public val supported: Int)
    public open class Corrupt(detail: String)
    public open class Unexpected(cause: Throwable)
}
```

(Illustrative: the constructors, nesting and how `BotToolsException` fixes stacklessness belong to the exception base.)

- Open, not sealed (F8, F9, R-132). The set of backend failures is not a protocol the library exhausts; other modules add
  stores. The contract: an implementation raises one of the six or a subclass of one, never a bare `StorageException`. A
  third-party kind extends the nearest of the six (`class DiskFull : Unexpected(...)`; a transient network error extends `Busy`),
  so a caller branching on the six and ending in `else` stays correct.
- `Busy` is the one transient kind (Spring's transient/non-transient split reduced to what a caller does). No `isRetryable`
  property.
- Carried: the dataset name for `NotFound` and `Conflict` (which of the six stores); `Busy.waited`; the two versions for
  `SchemaTooNew`; a detail for `Corrupt`; the cause for `Unexpected`. Not carried: the key text or SQL arguments (pitfall 10).
  The engine's own exception, with its result code, is the `cause` wherever there is one.
- The contract suite pins the kinds reachable on both implementations: `NotFound` for a miss, `Conflict` for a violated
  uniqueness rule (an account linked to a second user, if the design keeps one). `Busy`, `SchemaTooNew`, `Corrupt` and
  `Unexpected` are tested in the SQLite module.

### 6.6 The erasure report

```kotlin
public class ErasureReport private constructor(public val counts: Map<DataSetName, Int>) {
    public val total: Int
    public operator fun plus(other: ErasureReport): ErasureReport   // sum per key; neither input changes
    public companion object { public val Empty: ErasureReport; public fun of(vararg counts: Pair<DataSetName, Int>): ErasureReport }
}
```

- **Keys are logical dataset names**, not table names: `core.account_links`, `core.subscriptions`, `core.guild_settings`, and
  `kv.<pluginId>` for plugin key-value rows. An in-memory store has no tables, and a name the user sees in a confirmation reply
  must not change when a table is renamed in a migration. The final spelling follows the shared name type.
- **Fixed datasets always appear, with zeros.** `eraseUser` reports `core.account_links` and `core.subscriptions` even when
  nothing was found; `eraseGuild` reports `core.subscriptions` and `core.guild_settings`. A report with a fixed key missing
  means a store was not covered, so the suite asserts the key set. Plugin key-value entries appear only for plugins that had rows.
- **Merging.** `plus` sums counts for equal keys; it is commutative and associative, with `Empty` as identity, so
  `reports.fold(ErasureReport.Empty, ErasureReport::plus)` merges the store's report with each plugin's. A plugin that keeps data
  elsewhere returns keys under its own plugin id.
- **Counts are `Int`** (rows removed or cleared), the type `executeUpdate` returns.
- The in-memory and SQLite stores report the same keys and the same counts for the same seeded data; the suite compares them.

### 6.7 What the contract suite pins (beyond the happy paths)

1. Ordering with ids and text, including a non-BMP character in a `target` (F11).
2. A scan that records each row as it goes returns every initially due row once (the offset-paging failure).
3. A page boundary at an exact multiple of `limit` ends with an empty page; `limit` out of range throws `IllegalArgumentException`.
4. `update`: counted transform runs once per call; 100 concurrent increments end at 100; a throwing transform writes nothing,
   rethrows the same instance, and the next call succeeds; a call from a cancelled coroutine applies nothing.
5. Atomic erasure: while `eraseUser` runs on one thread, a reader that reads the user's account link and then the user's
   subscriptions never sees "link gone, subscription present". This needs real threads (`Dispatchers.Default` inside the test),
   because `runTest` on one thread cannot interleave a non-suspending section.
6. Report parity: key set and counts equal on both implementations.

### 6.8 Considerations

- **Due order: most overdue first (recommended) against key order.** Key order makes `after` the plain key everywhere and the
  in-memory store one `TreeMap`; it starves high keys when a tick ends early (pitfall 14). Most-overdue-first needs `DuePosition`
  and a due index. Recommended: most-overdue-first, because the earlier findings already index due reads by time and the design's
  tick can end early on a rate limit. If the due index is dropped, only the type of `after` and the index change.
- **The `Flow` helpers' tier.** Experimental (recommended) or Stable Core. They are additive sugar over a settled contract.
- **Absent times.** `lastPolledAt` and `lastSuccessAt` of a never-polled row need a modelled state; epoch (stored as `0`)
  avoids a nullable and matches the column. The time-type question owns the type.
- **The shape of the owner of a key-value row** (global, guild, user, member): a closed four-case value, stored as
  `(guild_id, user_id)` with `0` for absent, like the subscription subject. Illustrated as `KvOwner`; not elaborated here.

## 7. Load-bearing claims

Quotes are verbatim, with line wrapping collapsed. Sources were read 2026-12-06.

1. **`Mutex` is non-reentrant, fair, and does not check cancellation when it does not suspend.** "It is **non-reentrant**, that is
   invoking [lock] even from the same thread/coroutine that currently holds the lock still suspends the invoker." and "Note that
   this function does not check for cancellation when it is not suspended." and "This function is fair; suspended callers are
   resumed in first-in-first-out order." Source: kotlinx.coroutines 1.11.0,
   https://raw.githubusercontent.com/Kotlin/kotlinx.coroutines/1.11.0/kotlinx-coroutines-core/common/src/sync/Mutex.kt
2. **`limitedParallelism` is not a mutex.** "**Pitfall**: [limitedParallelism] limits how many threads can execute some code in
   parallel, but does not limit how many coroutines execute concurrently!" and "This means that coroutines are not guaranteed to
   run to completion before the dispatcher starts executing code from another coroutine." and "sections of code between
   suspensions are executed sequentially and that a happens-before relation is established between them". Source: kotlinx.coroutines
   1.11.0,
   https://raw.githubusercontent.com/Kotlin/kotlinx.coroutines/1.11.0/kotlinx-coroutines-core/common/src/CoroutineDispatcher.kt
3. **`withContext` cancellation.** "If the resulting [CoroutineScope.coroutineContext] is cancelled before the [block] starts
   running, [block] will immediately finish with a [CancellationException], possibly without even being scheduled for
   execution." and "the result of a [withContext] invocation is dispatched into the original context in a cancellable way with a
   **prompt cancellation guarantee**, which means that if the original [currentCoroutineContext] in which [withContext] was
   invoked is cancelled by the time its dispatcher starts to execute the code, it discards the result of [withContext] and
   throws a [CancellationException]." Source: kotlinx.coroutines 1.11.0,
   https://raw.githubusercontent.com/Kotlin/kotlinx.coroutines/1.11.0/kotlinx-coroutines-core/common/src/Builders.common.kt
4. **A suspension point inside `synchronized` or `withLock` is a compile error.** Checker source: `private val synchronizedCallableId
   = CallableId(FqName("kotlin"), Name.identifier("synchronized"))` and `private val withLockCallableId =
   CallableId(FqName("kotlin.concurrent"), Name.identifier("withLock"))`, reporting `FirJvmErrors.SUSPENSION_POINT_INSIDE_CRITICAL_SECTION`;
   message: "The ''{0}'' suspension point is inside a critical section." Source: JetBrains/kotlin tag `v2.5.0-RC2`,
   https://github.com/JetBrains/kotlin/blob/v2.5.0-RC2/compiler/fir/checkers/checkers.jvm/src/org/jetbrains/kotlin/fir/analysis/jvm/checkers/expression/FirJvmSuspensionPointInsideMutexLockChecker.kt
   and `.../analysis/diagnostics/jvm/FirJvmErrorsDefaultMessages.kt`. Corroboration for the older compiler: "The 'delay'
   suspension point is inside a critical section" (https://blog.danlew.net/2020/01/28/coroutines-and-java-synchronization-dont-mix/,
   read 2026-12-06).
5. **`MutableStateFlow.update` may re-run its function.** "[function] may be evaluated multiple times, if [value] is being
   concurrently updated." Source: kotlinx.coroutines 1.11.0,
   https://raw.githubusercontent.com/Kotlin/kotlinx.coroutines/1.11.0/kotlinx-coroutines-core/common/src/flow/StateFlow.kt
6. **`ConcurrentHashMap.compute` runs the function exactly once and leaves the mapping unchanged on an exception.** "The entire
   method invocation is performed atomically. The supplied function is invoked exactly once per invocation of this method." and
   "Some attempted update operations on this map by other threads may be blocked while computation is in progress, so the
   computation should be short and simple." and, for a thrown `RuntimeException`, "in which case the mapping is unchanged".
   Source: JDK 21 Javadoc,
   https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ConcurrentHashMap.html
7. **`DataStore.updateData`.** "Updates the data transactionally in an atomic read-modify-write operation. All operations are
   serialized" and "If the transform or write to disk fails, the transaction is aborted and an exception is thrown." and returns
   "the snapshot returned by the transform". Source: https://developer.android.com/reference/kotlin/androidx/datastore/core/DataStore
8. **`Result.map` rethrows, `mapCatching` catches.** "Note, that this function rethrows any [Throwable] exception thrown by
   [transform] function. See [mapCatching] for an alternative that encapsulates exceptions." Source: Kotlin tag `v2.5.0-RC2`,
   https://github.com/JetBrains/kotlin/blob/v2.5.0-RC2/libraries/stdlib/src/kotlin/util/Result.kt
9. **A sealed class's subclasses cannot be added from another module; a `when` over it is exhaustive without `else`.** "No other
   subclasses may appear outside the module and package within which the sealed class is defined." and "The `when` expression,
   used with a sealed class, allows the Kotlin compiler to check exhaustively that all possible cases are covered." Source:
   https://kotlinlang.org/docs/sealed-classes.html
10. **Spring's data-access hierarchy is abstract, open and classified by retry.** "This exception hierarchy aims to let user
    code find and handle the kind of error encountered without knowing the details of the particular data access API in use."
    and "Root of the hierarchy of data access exceptions that are considered non-transient - where a retry of the same operation
    would fail unless the cause of the Exception is corrected." and "...that are considered transient - where a previously
    failed operation might be able to succeed when the operation is retried without any intervention by application-level
    functionality." Source: spring-framework v7.0.11, `spring-tx/src/main/java/org/springframework/dao/`
    (`DataAccessException.java`, `NonTransientDataAccessException.java`, `TransientDataAccessException.java`),
    https://github.com/spring-projects/spring-framework/tree/v7.0.11/spring-tx/src/main/java/org/springframework/dao
11. **Exposed and androidx.sqlite wrap into one type.** "An exception that provides information about a database access error,
    within the [contexts] of the executed statements that caused the exception." (`class ExposedSQLException(cause: Throwable?,
    val contexts: List<StatementContext>, private val transaction: Transaction) : SQLException(cause)`, Exposed 1.6.1,
    https://github.com/JetBrains/Exposed/blob/1.6.1/exposed-core/src/main/kotlin/org/jetbrains/exposed/v1/core/Exceptions.kt).
    "An exception that indicates that something has gone wrong and a error code was produced." (`class SQLiteException :
    RuntimeException`, https://developer.android.com/reference/kotlin/androidx/sqlite/SQLiteException).
12. **Spring Data's keyset window.** "A {@link ScrollPosition} based on the last seen key set. Keyset scrolling must be associated
    with a {@link Sort well-defined sort} to be able to extract the key set when resuming scrolling within the sorted result set."
    and "Returns if there is a next window." (`hasNext`). Source: spring-data-commons 4.2.0,
    https://github.com/spring-projects/spring-data-commons/tree/4.2.0/src/main/java/org/springframework/data/domain
    (`KeysetScrollPosition.java`, `Window.java`).
13. **SQLite offset cost and the row-value alternative.** "What really happens with "LIMIT x OFFSET y" is that SQLite computes the
    query as "LIMIT x+y" and discards the first y values without returning them to the application." and "Two row values are
    compared by looking at the constituent scalar values from left to right." and "Row values were added to SQLite version 3.15.0
    (2016-10-14)." Source: https://www.sqlite.org/rowvalue.html (read 2026-12-06).
14. **Drift under offset paging.** "you'll get duplicates in case there were new rows inserted between fetching two pages" and
    "Most tools offer pagination based on `offset`, but don't offer any convenient way to use keyset pagination." Source:
    https://use-the-index-luke.com/no-offset (read 2026-12-06; both are quoted as the fetch returned them).
15. **Text order.** SQLite: "BINARY - Compares string data using memcmp(), regardless of text encoding." and "If no collating
    function is explicitly defined, then the collating function defaults to BINARY." (https://www.sqlite.org/datatype3.html).
    Java: "Compares two strings lexicographically. The comparison is based on the Unicode value of each character in the strings."
    (JDK 21 `String.compareTo`,
    https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html). SQLite encoding: "If no encoding is first
    set with this pragma, then the encoding with which the main database will be created defaults to one determined by the API
    used to open the connection." (https://www.sqlite.org/pragma.html). All read 2026-12-06.
16. **`NavigableMap.tailMap`.** "Returns a view of the portion of this map whose keys are greater than (or equal to, if
    `inclusive` is true) `fromKey`." Source: JDK 21 Javadoc,
    https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/NavigableMap.html
17. **Ktor's session storage.** `@throws NoSuchElementException when a session [id] is not found.` on `read`; `private val
    sessions = ConcurrentMap<String, String>()` and "Note that [SessionStorageMemory] is intended for development only."
    Source: Ktor 3.6.2,
    https://github.com/ktorio/ktor/tree/3.6.2/ktor-server/ktor-server-plugins/ktor-server-sessions/common/src/io/ktor/server/sessions
    (`SessionStorage.kt`, `SessionStorageMemory.kt`).
18. **Red-DiscordBot runs one test file per backend and holds locks across awaits.** `def _get_backend_type(): if
    os.getenv("RED_STORAGE_TYPE") == "postgres": return _drivers.BackendType.POSTGRES` (`tests/conftest.py`); `async with
    config.foo.get_lock(): foo = await config.foo(); foo.append(0); await asyncio.sleep(0.1); await config.foo.set(foo)`
    (`tests/core/test_config.py::test_config_value_atomicity`); `RED_STORAGE_TYPE=postgres` in an environment of `tox.ini`. Source:
    https://github.com/Cog-Creators/Red-DiscordBot/tree/3.5.24
19. **Thread confinement in large chunks is fast; fine-grained is slow; `Mutex.lock` does not block a thread.** "The key
    difference is that `Mutex.lock()` is a suspending function. It does not block a thread." and "This code works very slowly,
    because it does fine-grained thread-confinement." Source: https://kotlinlang.org/docs/shared-mutable-state-and-concurrency.html
    (read 2026-12-06).

## 8. Gaps

- **Most-overdue-first ordering rests on an inference** (pitfall 14): that a tick ends early on a rate limit and that a
  key-ordered scan then starves high keys. §8.3 of the parent design shows `RetryAfter` ending a tick, but no measurement or
  external source backs the starvation. If it is wrong, key order is simpler and `after` becomes a plain key.
- **SQLite file encoding.** The page-order contract assumes the file is UTF-8 (`memcmp` over UTF-8 is code-point order). The
  SQLite documentation says the default depends on the opening API. I did not read what sqlite-jdbc 3.53.x does; the SQLite
  module should create files with `PRAGMA encoding = 'UTF-8'` before the first table and the suite should seed a non-BMP
  `target` to show it.
- **The in-flight cancellation case for SQLite** is an inference from `withContext`'s documented behaviour (F7), not from a test
  against a real writer lane.
- **Ktor's test coverage.** The statement that Ktor has no shared contract suite rests on a file-name listing of the sessions
  module, not on reading its tests.
- **Red's Postgres driver** was not read; only how its tests select it.
- **Room's own error mapping** (the Android `SQLiteConstraintException` family) was not read; only the multiplatform
  `androidx.sqlite.SQLiteException`.
- **Suggested numbers are design suggestions, not evidence:** `MaxPageSize` 1000, a `target` bound of 2048, default page size
  100, and the dataset-name spellings.
- **Open interface points outside this question:** the shared name type's construction (for `SubscriptionKind`, `PluginId`,
  `DataSetName`); the type of an absent time; the inheritance-only marker's name; the exact `Plugin.eraseUser` default, since the
  store already erases every plugin's key-value rows in the same call (the parent design's §7.2 and §8.5 both describe it). None
  changes these shapes; each changes spelling.
- **Kotlin 2.5.0 final** was not checked; the compiler source read is `v2.5.0-RC2`, the release candidate the build uses.
