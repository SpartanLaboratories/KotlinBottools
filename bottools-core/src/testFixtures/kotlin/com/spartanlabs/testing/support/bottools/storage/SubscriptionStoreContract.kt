package com.spartanlabs.testing.support.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.SubscriptionKind
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.bottools.storage.DataSetName
import com.spartanlabs.bottools.storage.DuePosition
import com.spartanlabs.bottools.storage.MAX_PAGE_LIMIT
import com.spartanlabs.bottools.storage.RecordedTime
import com.spartanlabs.bottools.storage.Subscription
import com.spartanlabs.bottools.storage.SubscriptionHealth
import com.spartanlabs.bottools.storage.SubscriptionKey
import com.spartanlabs.bottools.storage.SubscriptionStore
import com.spartanlabs.bottools.storage.SubscriptionSubject
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration.Companion.hours
import kotlin.time.Duration.Companion.milliseconds
import kotlin.time.Duration.Companion.nanoseconds
import kotlin.time.Instant
// 3.2.2 Kotlinx extensions
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.async
import kotlinx.coroutines.awaitAll
import kotlinx.coroutines.withContext
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertTrue
import kotlinx.coroutines.test.runTest
import org.junit.jupiter.api.Test
//endregion

/**
 * The contract of [SubscriptionStore], as tests that every implementation passes: a subscription is made once, read and
 * removed under its guild, channel, kind and target; each recorded poll, pause and resume changes what it says it does
 * and nothing else, and none makes a subscription that is not there; failures recorded at once are each counted; a time
 * is kept in whole milliseconds; texts come back as they were given, and one that a store could change is refused; the
 * two scans return their rows in order, page by page; and a cancelled caller changes nothing.
 *
 * An implementation runs it with a subclass that overrides [openStore]. Each test opens its own store and none waits
 * for time to pass. The subclass closes what it opened.
 */
abstract class SubscriptionStoreContract {

    /**
     * Opens the store under test, empty. Each test calls it once.
     *
     * @return a store that holds nothing.
     */
    protected abstract suspend fun openStore(): SubscriptionStore

    //region subscribe, read and unsubscribe
    @Test
    fun `a new subscription is stored as it was given, with nothing recorded yet`() = runTest {
        val store = openStore()
        val expected = row(neverPolled(T1), "cursor")

        assertEquals(Result.success(expected), store.subscribe(KEY, ALICE, T1, "cursor"))
        assertEquals(Result.success(expected), store.read(KEY))
    }

    @Test
    fun `a subscription has no cursor and no person unless it is given one`() = runTest {
        val store = openStore()
        val expected = Subscription(KEY, SubscriptionSubject.Nobody, "", neverPolled(T1))

        assertEquals(Result.success(expected), store.subscribe(KEY, SubscriptionSubject.Nobody, T1))
        assertEquals(Result.success(expected), store.read(KEY))
    }

    @Test
    fun `subscribing again returns the row that is there and changes nothing of it`() = runTest {
        val store = openStore()
        val expected = row(SubscriptionHealth(at(T2), at(T1), T3, 1, "error", paused = true), "cursor")
        store.add(KEY, cursor = "before")
        store.recordSuccess(KEY, T1, T2, "cursor").getOrThrow()
        assertTrue(store.recordFailure(KEY, T2, T3, "error", pauseAfter = 1).isSuccess)

        assertEquals(Result.success(expected), store.subscribe(KEY, SubscriptionSubject.Nobody, T5, "other"))
        assertEquals(Result.success(expected), store.read(KEY))
    }

    @Test
    fun `one target under each guild, channel and kind is a subscription of its own`() = runTest {
        val store = openStore()
        val keys = listOf(KEY) + othersThan()
        keys.forEachIndexed { index, key -> store.add(key, cursor = "cursor $index") }

        keys.forEachIndexed { index, key -> assertEquals("cursor $index", store.read(key).getOrThrow().cursor) }
    }

    @Test
    fun `a target is returned as it was given`() = runTest {
        val store = openStore()

        // The pair is one character of two UTF-16 units, so this is the longest target: 4096 units.
        (STORABLE_TEXTS + PAIR.repeat(2048)).forEach { target ->
            val row = store.subscribe(key(target = target), ALICE, T1).getOrThrow()

            assertEquals(target, row.key.target)
            assertEquals(Result.success(row), store.read(row.key))
            assertEquals(Result.success(listOf(row)), store.subscriptionsOf(GUILD, limit = 2))
            assertEquals(Result.success(listOf(row)), store.subscriptionsDue(KIND, T1, limit = 2))
            assertEquals(Result.success(true), store.unsubscribe(row.key))
        }
    }

    @Test
    fun `reading a subscription that is not there is NotFound`() = runTest {
        val store = openStore()
        store.add(KEY)

        othersThan().forEach { assertNotFound(DataSetName.Subscriptions, store.read(it)) }
    }

    @Test
    fun `unsubscribe says whether there was a subscription and leaves every other one`() = runTest {
        val store = openStore()
        (othersThan() + KEY).forEach { store.add(it) }

        assertEquals(Result.success(true), store.unsubscribe(KEY))
        assertEquals(Result.success(false), store.unsubscribe(KEY))
        assertNotFound(DataSetName.Subscriptions, store.read(KEY))
        othersThan().forEach { assertTrue(store.read(it).isSuccess) }
    }

    @Test
    fun `unsubscribe in a guild that never had a subscription removes nothing`() = runTest {
        assertEquals(Result.success(false), openStore().unsubscribe(KEY))
    }

    @Test
    fun `a subscription made again after it was removed starts from nothing`() = runTest {
        val store = openStore()
        val expected = row(neverPolled(T3))
        assertTrue(store.subscribe(KEY, SubscriptionSubject.Nobody, T1, "before").isSuccess)
        assertTrue(store.recordFailure(KEY, T1, T2, "error", pauseAfter = 1).isSuccess)
        assertEquals(Result.success(true), store.unsubscribe(KEY))

        assertEquals(Result.success(expected), store.subscribe(KEY, ALICE, T3))
        assertEquals(Result.success(expected), store.read(KEY))
    }
    //endregion

    //region recording, pausing and resuming
    @Test
    fun `a success stores its times and its cursor, and ends the failures`() = runTest {
        val store = openStore()
        val expected = row(SubscriptionHealth(at(T2), at(T2), T3, 0, "", paused = false), "after")
        store.add(KEY, cursor = "before")
        assertTrue(store.recordFailure(KEY, T1, T2, "error", pauseAfter = 2).isSuccess)

        assertEquals(Result.success(Unit), store.recordSuccess(KEY, T2, T3, "after"))
        assertEquals(Result.success(expected), store.read(KEY))
    }

    @Test
    fun `each failure adds one, stores its times and its error, and returns the row`() = runTest {
        val store = openStore()
        val first = row(SubscriptionHealth(at(T2), at(T1), T3, 1, "first", paused = false), "cursor")
        val second = row(SubscriptionHealth(at(T3), at(T1), T4, 2, "second", paused = false), "cursor")
        store.add(KEY)
        store.recordSuccess(KEY, T1, T2, "cursor").getOrThrow()

        assertEquals(Result.success(first), store.recordFailure(KEY, T2, T3, "first", pauseAfter = 3))
        assertEquals(Result.success(second), store.recordFailure(KEY, T3, T4, "second", pauseAfter = 3))
        assertEquals(Result.success(second), store.read(KEY))
    }

    @Test
    fun `a failure pauses the row when its count reaches the threshold, and also past it`() = runTest {
        val store = openStore()
        store.add(KEY)

        val paused = listOf(3, 3, 3).map { store.fail(it).paused }
        store.resume(KEY, T1).getOrThrow()
        val past = listOf(3, 1).map { store.fail(it).paused }

        assertEquals(listOf(false, false, true), paused)
        assertEquals(listOf(false, true), past)
        assertEquals(emptyList(), store.due(T5))
    }

    @Test
    fun `failures recorded at once are each counted, and each call returns its own count`() = runTest {
        val store = openStore()
        store.add(KEY)

        val health = withContext(Dispatchers.Default) {
            List(FAILURES) { async { store.fail(FAILURES / 2) } }.awaitAll()
        }.sortedBy { it.consecutiveFailures }

        assertEquals((1..FAILURES).toList(), health.map { it.consecutiveFailures })
        assertEquals((1..FAILURES).map { it >= FAILURES / 2 }, health.map { it.paused })
        assertEquals(health.last(), store.read(KEY).getOrThrow().health)
    }

    @Test
    fun `a pause keeps its reason as the last error and changes nothing else`() = runTest {
        val store = openStore()
        val expected = row(SubscriptionHealth(at(T2), at(T1), T3, 1, "reason", paused = true), "cursor")
        store.add(KEY)
        store.recordSuccess(KEY, T1, T2, "cursor").getOrThrow()
        assertTrue(store.recordFailure(KEY, T2, T3, "error", pauseAfter = 2).isSuccess)

        assertEquals(Result.success(Unit), store.pause(KEY, "before"))
        assertEquals(Result.success(Unit), store.pause(KEY, "reason"))
        assertEquals(Result.success(expected), store.read(KEY))
    }

    @Test
    fun `a success or a failure recorded for a paused row leaves it paused`() = runTest {
        val store = openStore()
        val succeeded = row(SubscriptionHealth(at(T1), at(T1), T2, 0, "", paused = true), "cursor")
        val failed = row(SubscriptionHealth(at(T2), at(T1), T3, 1, "error", paused = true), "cursor")
        store.add(KEY)
        store.pause(KEY, "reason").getOrThrow()

        store.recordSuccess(KEY, T1, T2, "cursor").getOrThrow()
        assertEquals(Result.success(succeeded), store.read(KEY))
        assertEquals(Result.success(failed), store.recordFailure(KEY, T2, T3, "error", pauseAfter = 5))
    }

    @Test
    fun `a resume ends the pause, the failures and the error, and sets the next poll`() = runTest {
        val store = openStore()
        val expected = row(SubscriptionHealth(at(T2), at(T1), T4, 0, "", paused = false), "cursor")
        store.add(KEY)
        store.recordSuccess(KEY, T1, T2, "cursor").getOrThrow()

        // The second time the row is not paused, and the same is done to it.
        listOf(1, 2).forEach { pauseAfter ->
            assertTrue(store.recordFailure(KEY, T2, T3, "error", pauseAfter).isSuccess)

            assertEquals(Result.success(Unit), store.resume(KEY, T4))
            assertEquals(Result.success(expected), store.read(KEY))
        }
    }

    @Test
    fun `a change to a subscription that is not there is NotFound and makes none`() = runTest {
        val store = openStore()
        val changes = listOf<suspend () -> Result<*>>(
            { store.recordSuccess(KEY, T1, T2, "") },
            { store.recordFailure(KEY, T1, T2, "", pauseAfter = 1) },
            { store.pause(KEY, "") },
            { store.resume(KEY, T2) },
        )

        changes.forEach { change ->
            assertNotFound(DataSetName.Subscriptions, change())
            assertNotFound(DataSetName.Subscriptions, store.read(KEY))
        }
    }

    @Test
    fun `a change to one subscription changes no other`() = runTest {
        val store = openStore()
        (othersThan() + KEY).forEach { store.add(it) }

        store.recordSuccess(KEY, T2, T3, "cursor").getOrThrow()
        store.pause(KEY, "reason").getOrThrow()
        store.resume(KEY, T4).getOrThrow()
        assertTrue(store.recordFailure(KEY, T4, T5, "error", pauseAfter = 1).isSuccess)

        othersThan().forEach { assertEquals(neverPolled(T1), store.read(it).getOrThrow().health) }
    }

    @Test
    fun `a time is stored in whole milliseconds`() = runTest {
        val store = openStore()
        // The most that can stand below a millisecond, so a store that rounds it up is a millisecond off.
        val finer = 999_999.nanoseconds
        val succeeded = SubscriptionHealth(at(T2), at(T2), T3, 0, "", paused = false)
        val failed = SubscriptionHealth(at(T3), at(T2), T4, 1, "", paused = false)

        assertEquals(neverPolled(T1), store.subscribe(KEY, ALICE, T1 + finer).getOrThrow().health)
        store.recordSuccess(KEY, T2 + finer, T3 + finer, "").getOrThrow()
        assertEquals(succeeded, store.read(KEY).getOrThrow().health)
        assertEquals(failed, store.recordFailure(KEY, T3 + finer, T4 + finer, "", pauseAfter = 2).getOrThrow().health)
        store.resume(KEY, T5 + finer).getOrThrow()
        assertEquals(T5, store.read(KEY).getOrThrow().health.nextPollAt)
    }

    @Test
    fun `a cursor, an error and a reason are returned as they were given, whatever their length`() = runTest {
        val store = openStore()
        store.add(KEY)

        // No limit applies, so the last text is far longer than any target: 100,000 characters, 400,000 bytes in UTF-8.
        (STORABLE_TEXTS + "" + PAIR.repeat(100_000)).forEach { text ->
            store.recordSuccess(KEY, T1, T2, text).getOrThrow()
            assertEquals(text, store.read(KEY).getOrThrow().cursor)

            store.pause(KEY, text).getOrThrow()
            assertEquals(text, store.read(KEY).getOrThrow().health.lastError)

            store.resume(KEY, T2).getOrThrow()
            assertEquals(text, store.recordFailure(KEY, T1, T2, text, pauseAfter = 2).getOrThrow().health.lastError)
        }
    }

    @Test
    fun `a text that a store could change is refused, whether or not the subscription is there`() = runTest {
        val store = openStore()
        val absent = key(target = "absent")
        store.add(KEY, cursor = "before")

        UNSTORABLE_TEXTS.forEach { text ->
            listOf(KEY, absent).forEach { key ->
                assertFailsWith<IllegalArgumentException> { store.subscribe(key, ALICE, T2, text) }
                assertFailsWith<IllegalArgumentException> { store.recordSuccess(key, T2, T3, text) }
                assertFailsWith<IllegalArgumentException> { store.recordFailure(key, T2, T3, text, pauseAfter = 1) }
                assertFailsWith<IllegalArgumentException> { store.pause(key, text) }
            }
        }

        assertEquals(Result.success(row(neverPolled(T1), "before")), store.read(KEY))
        assertNotFound(DataSetName.Subscriptions, store.read(absent))
    }

    @Test
    fun `a threshold below one is refused, whether or not the subscription is there`() = runTest {
        val store = openStore()
        store.add(KEY)

        listOf(Int.MIN_VALUE, -1, 0).forEach { pauseAfter ->
            listOf(KEY, key(target = "absent")).forEach { key ->
                assertFailsWith<IllegalArgumentException> { store.recordFailure(key, T1, T2, "", pauseAfter) }
            }
        }

        assertEquals(Result.success(row(neverPolled(T1))), store.read(KEY))
    }
    //endregion

    //region the scan of the due subscriptions
    @Test
    fun `due subscriptions come most overdue first, then by guild, channel and target in UTF-8 byte order`() = runTest {
        val store = openStore()
        // An id is ordered by the signed Long it is stored as. The most overdue rows have the largest guild id.
        val overdue = keysOf(guild = 40).map { it to T1 }
        val rows = overdue + (keysOf(guild = -5) + keysOf(guild = 4)).map { it to T2 }
        rows.outOfOrder().forEach { (key, nextPollAt) -> store.add(key, nextPollAt) }

        assertEquals(rows.map { it.first }, store.due(T2))
    }

    @Test
    fun `a subscription is due from its time on, in whole milliseconds`() = runTest {
        val store = openStore()
        store.add(KEY, T2)

        listOf(T2 - 1.milliseconds, T2 - 1.nanoseconds).forEach { assertEquals(emptyList(), store.due(it)) }
        listOf(T2, T2 + 1.nanoseconds, T5).forEach { assertEquals(listOf(KEY), store.due(it)) }
    }

    @Test
    fun `a due read leaves out what is paused, removed or of another kind`() = runTest {
        val store = openStore()
        val (due, paused, failed) = List(3) { key(target = "target $it") }
        val removed = key(target = "removed")
        listOf(due, paused, failed, removed, key(kind = "news")).forEach { store.add(it) }
        store.pause(paused, "reason").getOrThrow()
        assertTrue(store.recordFailure(failed, T1, T1, "error", pauseAfter = 1).isSuccess)
        assertEquals(Result.success(true), store.unsubscribe(removed))

        assertEquals(listOf(due), store.due(T5))
        store.resume(paused, T3).getOrThrow()
        assertEquals(listOf(due), store.due(T2))
        assertEquals(listOf(due, paused), store.due(T3))
    }

    @Test
    fun `the pages of a due read hold every row once, and a page shorter than the limit is the last`() = runTest {
        val store = openStore()
        val keys = store.subscribeSix()

        assertEquals(keys.chunked(4), store.duePages(limit = 4))
        // The last page is full, so only the empty one after it shows the end.
        listOf(3, 1).forEach { limit ->
            assertEquals(keys.chunked(limit) + listOf(emptyList()), store.duePages(limit))
        }
        assertEquals(listOf(keys), store.duePages(limit = MAX_PAGE_LIMIT))
    }

    @Test
    fun `a scan that records each row as it goes meets every row once`() = runTest {
        val store = openStore()
        val keys = store.subscribeSix()

        val met = pages(limit = 2, Subscription::duePosition) { after ->
            store.subscriptionsDue(KIND, T2, after, limit = 2).onSuccess { page ->
                page.firstOrNull()?.let { store.recordSuccess(it.key, T2, T3, "cursor").getOrThrow() }
                page.drop(1).forEach {
                    assertTrue(store.recordFailure(it.key, T2, T3, "error", pauseAfter = 2).isSuccess)
                }
            }
        }

        assertEquals(keys, met.keys().flatten())
        assertEquals(emptyList(), store.due(T2))
    }

    @Test
    fun `a row recorded during a scan as due already is met again`() = runTest {
        val store = openStore()
        val (first, second) = List(2) { key(target = "target $it") }
        listOf(first, second).forEach { store.add(it) }

        val page = store.subscriptionsDue(KIND, T3, limit = 1).getOrThrow()
        store.recordSuccess(first, T3, T2, "").getOrThrow()
        val rest = store.subscriptionsDue(KIND, T3, page.last().duePosition, limit = 3).getOrThrow()

        assertEquals(listOf(first), page.map { it.key })
        assertEquals(listOf(second, first), rest.map { it.key })
    }

    @Test
    fun `a due scan goes on after a row that is gone`() = runTest {
        val store = openStore()
        val keys = store.subscribeSix()

        val last = store.subscriptionsDue(KIND, T2, limit = 2).getOrThrow().last()
        assertEquals(Result.success(true), store.unsubscribe(last.key))
        val rest = store.subscriptionsDue(KIND, T2, last.duePosition, limit = 5).getOrThrow()

        assertEquals(keys.drop(2), rest.map { it.key })
    }

    @Test
    fun `a subscription made during a due scan is met when it comes after the position`() = runTest {
        val store = openStore()
        val (before, position, after) = List(3) { key(target = "target $it") }
        store.add(position, T2)

        val page = store.subscriptionsDue(KIND, T3, limit = 1).getOrThrow()
        store.add(after, T3)
        store.add(before)
        val rest = store.subscriptionsDue(KIND, T3, page.last().duePosition, limit = 2).getOrThrow()

        assertEquals(listOf(position), page.map { it.key })
        assertEquals(listOf(after), rest.map { it.key })
    }

    @Test
    fun `a due read refuses a limit out of range and a position of another kind`() = runTest {
        val store = openStore()
        val elsewhere = DuePosition(T1, key(kind = "news"))

        LIMITS_OUT_OF_RANGE.forEach { limit ->
            assertFailsWith<IllegalArgumentException> { store.subscriptionsDue(KIND, T1, limit = limit) }
        }
        assertFailsWith<IllegalArgumentException> { store.subscriptionsDue(KIND, T1, elsewhere, limit = 1) }
    }
    //endregion

    //region the scan of a guild
    @Test
    fun `a guild's subscriptions come by channel, then kind, then target in UTF-8 byte order`() = runTest {
        val store = openStore()
        // A channel id is ordered as the signed Long it is stored as, so -1 comes before 2 and 10.
        val keys = listOf(-1L, 2L, 10L).flatMap { channel ->
            listOf("a", "a.b", "a2", "a_b", "b").flatMap { kind ->
                TEXTS_IN_ORDER.map { target -> key(1, channel, kind, target) }
            }
        }
        (keys + key(guild = 2) + key(guild = -1)).outOfOrder().forEach { store.add(it) }
        // A paused row is listed too.
        store.pause(keys.first(), "reason").getOrThrow()

        val rows = store.subscriptionsOf(GUILD, limit = MAX_PAGE_LIMIT).getOrThrow()

        assertEquals(keys, rows.map { it.key })
        assertTrue(rows.first().health.paused)
    }

    @Test
    fun `a guild's pages hold every subscription once and end at the guild's last`() = runTest {
        val store = openStore()
        val keys = store.subscribeSix()
        store.add(key(guild = 2))

        assertEquals(keys.chunked(4), store.guildPages(limit = 4))
        assertEquals(keys.chunked(3) + listOf(emptyList()), store.guildPages(limit = 3))
    }

    @Test
    fun `a guild's scan goes on after a subscription that is gone`() = runTest {
        val store = openStore()
        val keys = store.subscribeSix()

        val last = store.subscriptionsOf(GUILD, limit = 2).getOrThrow().last().key
        assertEquals(Result.success(true), store.unsubscribe(last))
        val rest = store.subscriptionsOf(GUILD, last, limit = 5).getOrThrow()

        assertEquals(keys.drop(2), rest.map { it.key })
    }

    @Test
    fun `a subscription made during a guild's scan is met when it comes after the position`() = runTest {
        val store = openStore()
        val (before, position, after) = List(3) { key(target = "target $it") }
        store.add(position)

        assertEquals(listOf(position), store.subscriptionsOf(GUILD, limit = 1).getOrThrow().map { it.key })
        store.add(before)
        store.add(after)
        val rest = store.subscriptionsOf(GUILD, position, limit = 2).getOrThrow()

        assertEquals(listOf(after), rest.map { it.key })
    }

    @Test
    fun `a guild's scan refuses a limit out of range and a position of another guild`() = runTest {
        val store = openStore()

        LIMITS_OUT_OF_RANGE.forEach { limit ->
            assertFailsWith<IllegalArgumentException> { store.subscriptionsOf(GUILD, limit = limit) }
        }
        assertFailsWith<IllegalArgumentException> { store.subscriptionsOf(GUILD, key(guild = 2), limit = 1) }
    }
    //endregion

    //region pages
    @Test
    fun `a page returned before a change does not change with it`() = runTest {
        val store = openStore()
        store.add(KEY)
        val due = store.subscriptionsDue(KIND, T1, limit = 1).getOrThrow()
        val ofGuild = store.subscriptionsOf(GUILD, limit = 1).getOrThrow()

        store.recordSuccess(KEY, T1, T2, "cursor").getOrThrow()
        assertEquals(Result.success(true), store.unsubscribe(KEY))

        listOf(due, ofGuild).forEach { page -> assertEquals(listOf(row(neverPolled(T1))), page) }
    }

    @Test
    fun `a scan with nothing to return has an empty page`() = runTest {
        val store = openStore()
        val nothing = Result.success(emptyList<Subscription>())

        assertEquals(nothing, store.subscriptionsDue(KIND, T1, limit = 1))
        assertEquals(nothing, store.subscriptionsDue(KIND, T1, DuePosition(T1, KEY), limit = 1))
        assertEquals(nothing, store.subscriptionsOf(GUILD, limit = 1))
        assertEquals(nothing, store.subscriptionsOf(GUILD, KEY, limit = 1))
    }
    //endregion

    //region cancellation
    @Test
    fun `a cancelled caller reads nothing and changes nothing`() = runTest {
        val store = openStore()
        val absent = key(target = "absent")
        store.add(KEY, cursor = "cursor")

        assertCancelled { store.subscribe(absent, ALICE, T1) }
        assertCancelled { store.unsubscribe(KEY) }
        assertCancelled { store.read(KEY) }
        assertCancelled { store.subscriptionsOf(GUILD, limit = 1) }
        assertCancelled { store.subscriptionsDue(KIND, T1, limit = 1) }
        assertCancelled { store.recordSuccess(KEY, T1, T2, "") }
        assertCancelled { store.recordFailure(KEY, T1, T2, "", pauseAfter = 1) }
        assertCancelled { store.pause(KEY, "") }
        assertCancelled { store.resume(KEY, T2) }

        assertEquals(Result.success(row(neverPolled(T1), "cursor")), store.read(KEY))
        assertNotFound(DataSetName.Subscriptions, store.read(absent))
    }
    //endregion

    private companion object {
        val GUILD = GuildId(1)
        val KIND = SubscriptionKind("dota2.matches")
        val ALICE = SubscriptionSubject.User(UserId(1))
        val KEY = key()

        // Two UTF-16 units and one character.
        const val PAIR = "\uD83D\uDE00"

        // How many failures are recorded at once.
        const val FAILURES = 100

        val T1 = Instant.parse("2026-12-24T10:00:00.123Z")
        val T2 = T1 + 1.hours
        val T3 = T2 + 1.hours
        val T4 = T3 + 1.hours
        val T5 = T4 + 1.hours

        fun at(time: Instant): RecordedTime = RecordedTime.At(time)

        fun key(
            guild: Long = 1,
            channel: Long = 1,
            kind: String = "dota2.matches",
            target: String = "target",
        ): SubscriptionKey = SubscriptionKey(GuildId(guild), ChannelId(channel), SubscriptionKind(kind), target)

        // Keys that each differ from [KEY] in one part.
        fun othersThan(): List<SubscriptionKey> =
            listOf(key(guild = 2), key(channel = 2), key(kind = "news"), key(target = "other"))

        // Keys of one guild and one kind, in the order of a due read with equal times.
        fun keysOf(guild: Long): List<SubscriptionKey> =
            listOf(-1L, 2L, 10L).flatMap { channel -> TEXTS_IN_ORDER.map { key(guild, channel, target = it) } }

        fun neverPolled(nextPollAt: Instant): SubscriptionHealth =
            SubscriptionHealth(RecordedTime.NotYet, RecordedTime.NotYet, nextPollAt, 0, "", paused = false)

        fun row(health: SubscriptionHealth, cursor: String = ""): Subscription =
            Subscription(KEY, ALICE, cursor, health)

        // Subscribes where a test needs the row and not what the call returns.
        suspend fun SubscriptionStore.add(key: SubscriptionKey, nextPollAt: Instant = T1, cursor: String = "") {
            assertTrue(subscribe(key, ALICE, nextPollAt, cursor).isSuccess)
        }

        // Six rows, returned in the order of a due read at T2 and of the guild's list alike. The first four have equal
        // times, so a page of two or three ends between equal times.
        suspend fun SubscriptionStore.subscribeSix(): List<SubscriptionKey> {
            val keys = List(6) { key(target = "target $it") }
            keys.outOfOrder().forEach { add(it, if (it in keys.take(4)) T1 else T2) }
            return keys
        }

        // The health of [KEY] after one more failure.
        suspend fun SubscriptionStore.fail(pauseAfter: Int): SubscriptionHealth =
            recordFailure(KEY, T1, T2, "error", pauseAfter).getOrThrow().health

        // The keys of every row due at [now], on one page.
        suspend fun SubscriptionStore.due(now: Instant): List<SubscriptionKey> =
            subscriptionsDue(KIND, now, limit = MAX_PAGE_LIMIT).getOrThrow().map { it.key }

        // The keys on every page of the scan of what is due at T2.
        suspend fun SubscriptionStore.duePages(limit: Int): List<List<SubscriptionKey>> =
            pages(limit, Subscription::duePosition) { subscriptionsDue(KIND, T2, it, limit) }.keys()

        // The keys on every page of the scan of [GUILD].
        suspend fun SubscriptionStore.guildPages(limit: Int): List<List<SubscriptionKey>> =
            pages(limit, Subscription::key) { subscriptionsOf(GUILD, it, limit) }.keys()

        fun List<List<Subscription>>.keys(): List<List<SubscriptionKey>> = map { page -> page.map { it.key } }
    }
}
